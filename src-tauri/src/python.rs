// 本机 Python 子进程引擎：检测 / 运行 / 停止 / REPL / pip
//
// 设计要点：
// - 通过事件 "py-output" 把 stdout/stderr/完成信息流式推送给前端
// - 进程保存在全局 State 中，前端可随时调用 python_stop 强制 kill（让"停止运行"真正可用）
// - 脚本写入临时文件后以 `python -u <file>` 运行，支持超长代码，且以工作区为 cwd
use std::collections::HashMap;
use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::process::{Child, ChildStdin, Command, Stdio};
use std::sync::{Mutex, OnceLock};
use std::time::{Duration, SystemTime, UNIX_EPOCH};

use serde::{Deserialize, Serialize};
use tauri::{AppHandle, Emitter, Manager, State};

pub struct PythonState {
    // run / pip 会话进程与 REPL 会话进程分槽存放：互不干扰、可同时运行；
    // REPL 按会话名分槽（"repl" 交互页面 / "term" 输出终端第二 REPL）
    pub proc: Mutex<Option<Child>>,
    pub repl_procs: Mutex<HashMap<String, Child>>,
    // 每次拉起/停止某个 REPL 会话进程自增，旧收割线程据此退出，不再干扰新进程
    pub repl_gens: Mutex<HashMap<String, u64>>,
    pub repl_stdins: Mutex<HashMap<String, ChildStdin>>,
    // run 会话（python_run 启动的脚本）的 stdin：供 input() 交互写入
    pub run_stdin: Mutex<Option<ChildStdin>>,
    // 用户选择的解释器 id（"python" / "py" / "py-3.13" / 等），None = 自动选第一个可用
    pub selected_python: Mutex<Option<String>>,
    // 当前正在运行的 run / pip 会话（用于停止时正确通知前端收尾）
    pub current_session: Mutex<Option<String>>,
}

impl Default for PythonState {
    fn default() -> Self {
        Self {
            proc: Mutex::new(None),
            repl_procs: Mutex::new(HashMap::new()),
            repl_gens: Mutex::new(HashMap::new()),
            repl_stdins: Mutex::new(HashMap::new()),
            run_stdin: Mutex::new(None),
            selected_python: Mutex::new(None),
            current_session: Mutex::new(None),
        }
    }
}

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PythonInfo {
    available: bool,
    version: Option<String>,
    command: Option<String>,
    versions: Vec<PythonVersion>,
}

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PythonVersion {
    /// 选择器 id（前端 config.interpreter 存此值）
    id: String,
    /// 版本字符串，如 "Python 3.13.14"
    version: String,
    /// 展示名，如 "Python 3.13.14 (py -3.13)"
    label: String,
    /// 启动命令拆分（首元素为可执行文件，后续为固定参数，如 ["py", "-3.13"]）
    command: Vec<String>,
    /// 解释器可执行文件绝对路径（供选择器辨认；探测不到时为空串）
    path: String,
}

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct PyEvent {
    kind: String,
    text: String,
    session: String,
    /// true = 这段文本后面还没有换行，属于「正在写的这一行」。
    /// 前端据此把同一行的片段接起来，并把输入光标接在未结束的提示串后面。
    partial: bool,
}

// Windows 下给子进程设置 CREATE_NO_WINDOW，避免 GUI 应用每次 spawn 都闪现控制台窗口
#[cfg(windows)]
fn no_console(cmd: &mut Command) {
    use std::os::windows::process::CommandExt;
    cmd.creation_flags(0x0800_0000); // CREATE_NO_WINDOW
}

#[cfg(not(windows))]
fn no_console(_cmd: &mut Command) {}

// 探测解释器：一次调用同时取回版本号与可执行文件绝对路径（选择器里需要展示路径辨认）
fn probe_interpreter(parts: &[String]) -> Option<(String, String)> {
    use std::io::Read;

    let mut c = command_from_parts(parts);
    c.arg("-c").arg("import sys;print(sys.version.split()[0]);print(sys.executable)");
    no_console(&mut c);
    c.stdout(Stdio::piped()).stderr(Stdio::piped());
    let mut child = c.spawn().ok()?;

    // 限定等待时间（3s），防止异常 python 启动器（商店占位/杀软拦截）让引擎检测永久挂起
    let deadline = SystemTime::now() + Duration::from_millis(3000);
    let status = loop {
        match child.try_wait() {
            Ok(Some(st)) => break Some(st),
            Ok(None) => {}
            Err(_) => break None,
        }
        if SystemTime::now() >= deadline {
            break None;
        }
        std::thread::sleep(Duration::from_millis(30));
    };

    let mut buf = String::new();
    let success = status.map(|s| s.success()).unwrap_or(false);
    if success {
        if let Some(mut so) = child.stdout.take() {
            let _ = so.read_to_string(&mut buf);
        }
    }
    // 无论如何确保子进程被回收，避免残留
    let _ = child.kill();
    let _ = child.wait();
    if !success {
        return None;
    }

    let mut lines = buf.lines().map(str::trim).filter(|line| !line.is_empty());
    let version = lines.next()?.to_string();
    let path = lines.next().unwrap_or("").to_string();
    Some((version, path))
}

// 用户手动添加的解释器（持久化到应用数据目录，scan_python_versions 会并入列表）
#[derive(Clone, Serialize, Deserialize)]
struct CustomPython {
    path: String,
    version: String,
}

static CUSTOM_PYTHONS: OnceLock<Mutex<Vec<CustomPython>>> = OnceLock::new();

fn custom_pythons() -> &'static Mutex<Vec<CustomPython>> {
    CUSTOM_PYTHONS.get_or_init(|| Mutex::new(Vec::new()))
}

fn custom_store_file(app: &AppHandle) -> Option<PathBuf> {
    app.path()
        .app_data_dir()
        .ok()
        .map(|dir| dir.join("custom_interpreters.json"))
}

fn load_custom_pythons(app: &AppHandle) {
    let Some(file) = custom_store_file(app) else { return };
    let Ok(text) = std::fs::read_to_string(&file) else { return };
    if let Ok(list) = serde_json::from_str::<Vec<CustomPython>>(&text) {
        *custom_pythons().lock().unwrap() = list;
    }
}

fn save_custom_pythons(app: &AppHandle) {
    let Some(file) = custom_store_file(app) else { return };
    if let Some(dir) = file.parent() {
        let _ = std::fs::create_dir_all(dir);
    }
    if let Ok(text) = serde_json::to_string_pretty(&*custom_pythons().lock().unwrap()) {
        let _ = std::fs::write(&file, text);
    }
}

// 扫描本机所有可用 Python 解释器（python / python3 / py 启动器及其具体版本 + 用户自定义）
fn scan_python_versions() -> Vec<PythonVersion> {
    let mut out: Vec<PythonVersion> = Vec::new();
    for cmd in ["python", "python3"] {
        if let Some((ver, path)) = probe_interpreter(&[cmd.to_string()]) {
            out.push(PythonVersion {
                id: cmd.to_string(),
                version: format!("Python {ver}"),
                label: format!("Python {ver} ({cmd})"),
                command: vec![cmd.to_string()],
                path,
            });
        }
    }
    // py 启动器本身 + py -0 枚举的具体版本
    if let Some((ver, path)) = probe_interpreter(&["py".to_string()]) {
        out.push(PythonVersion {
            id: "py".to_string(),
            version: format!("Python {ver}"),
            label: format!("Python {ver} (py)"),
            command: vec!["py".to_string()],
            path,
        });
        for v in list_py_versions() {
            let parts = vec!["py".to_string(), format!("-{v}")];
            let probed = probe_interpreter(&parts);
            out.push(PythonVersion {
                id: format!("py-{v}"),
                version: format!("Python {v}"),
                label: format!("Python {v} (py -{v})"),
                command: parts,
                path: probed.map(|(_, p)| p).unwrap_or_default(),
            });
        }
    }
    // 用户手动添加的解释器
    for custom in custom_pythons().lock().unwrap().iter() {
        out.push(PythonVersion {
            id: format!("custom:{}", custom.path),
            version: custom.version.clone(),
            label: format!("{}（自定义）", custom.version),
            command: vec![custom.path.clone()],
            path: custom.path.clone(),
        });
    }
    out
}

// `py -0` 列出本机安装的所有 Python 版本（输出行形如 " -V:3.13 *"）
fn list_py_versions() -> Vec<String> {
    use std::io::Read;

    let mut c = Command::new("py");
    c.arg("-0");
    no_console(&mut c);
    c.stdout(Stdio::piped()).stderr(Stdio::piped());
    let mut child = match c.spawn() {
        Ok(ch) => ch,
        Err(_) => return Vec::new(),
    };
    let mut buf = String::new();
    if let Some(mut so) = child.stdout.take() {
        let _ = so.read_to_string(&mut buf);
    }
    let _ = child.wait();
    buf.lines()
        .filter_map(|l| {
            let v = l.trim().strip_prefix("-V:").unwrap_or(l.trim());
            let v = v.trim().trim_end_matches('*').trim();
            if v.is_empty() {
                None
            } else {
                Some(v.to_string())
            }
        })
        .collect()
}

// 解析当前应使用的解释器命令参数；按 state.selected_python 选择，未选择时用第一个可用
fn resolve_python(state: &State<PythonState>) -> Result<Vec<String>, String> {
    let all = scan_python_versions();
    if all.is_empty() {
        return Err("未检测到本机 Python 环境，请安装 Python 3.8+ 后使用本地引擎（当前将回退到 Pyodide / 演示模式）".to_string());
    }
    let selected = state.selected_python.lock().unwrap().clone();
    if let Some(id) = selected {
        if let Some(v) = all.iter().find(|v| v.id == id) {
            return Ok(v.command.clone());
        }
    }
    Ok(all[0].command.clone())
}

fn command_from_parts(parts: &[String]) -> Command {
    let mut cmd = Command::new(&parts[0]);
    if parts.len() > 1 {
        cmd.args(&parts[1..]);
    }
    // Windows 下 Python stdout/stdin/-c 默认按 ANSI 码页（GBK）编解码，
    // 与 Rust/前端 UTF-8 不一致会导致中文输出乱码/丢失 → 统一 UTF-8
    cmd.env("PYTHONUTF8", "1");
    cmd
}

// 本机 Python 的中断通道：GUI 进程没有控制台，无法向隐藏子进程投递 CTRL_C_EVENT。
// 改为子进程启动时经 sitecustomize 连回本进程的环回端口；python_interrupt 写一个 0x03，
// 子进程内的守护线程收到后调用 raise_signal(SIGINT)，在主线程序抛出真实的 KeyboardInterrupt
// （busy 循环与 time.sleep 都会被立即打断，REPL 会话与变量得以保留）。
const SITE_CUSTOMIZE: &str = r#"import os as _os
_port = _os.environ.pop('PYSTUDIO_CTRL_PORT', '')
_key = _os.environ.pop('PYSTUDIO_CTRL_KEY', '')
if _port and _key:
    try:
        import socket as _socket, signal as _signal, threading as _threading
        _sock = _socket.socket(_socket.AF_INET, _socket.SOCK_STREAM)
        _sock.settimeout(2.0)
        _sock.connect(('127.0.0.1', int(_port)))
        _sock.sendall(_key.encode('ascii') + b'\n')
        _sock.settimeout(None)
        def _pystudio_ctrl_loop():
            while True:
                try:
                    _data = _sock.recv(1)
                except OSError:
                    return
                if not _data:
                    return
                if _data == b'\x03':
                    try:
                        if _os.name == 'nt':
                            _signal.raise_signal(_signal.SIGINT)
                        else:
                            _os.kill(_os.getpid(), _signal.SIGINT)
                    except Exception:
                        pass
        _threading.Thread(target=_pystudio_ctrl_loop, daemon=True, name='pystudio-ctrl').start()
    except Exception:
        pass
"#;

static CTRL_CHANNEL: OnceLock<Option<(PathBuf, u16)>> = OnceLock::new();
// 按会话（"run" / "repl"）分别保存中断通道：run 与 REPL 两个子进程可同时存活
static CTRL_STREAMS: OnceLock<Mutex<HashMap<String, TcpStream>>> = OnceLock::new();

fn read_ctrl_key(stream: &mut TcpStream) -> Option<String> {
    stream.set_read_timeout(Some(Duration::from_secs(3))).ok()?;
    let mut key = Vec::new();
    let mut byte = [0u8; 1];
    while key.len() < 32 {
        match stream.read(&mut byte) {
            Ok(1) if byte[0] == b'\n' => break,
            Ok(1) => key.push(byte[0]),
            _ => return None,
        }
    }
    if key.is_empty() {
        return None;
    }
    stream.set_read_timeout(None).ok()?;
    String::from_utf8(key).ok()
}

fn ctrl_channel() -> Option<&'static (PathBuf, u16)> {
    CTRL_CHANNEL
        .get_or_init(|| {
            let dir = std::env::temp_dir().join("python_you_bootstrap");
            std::fs::create_dir_all(&dir).ok()?;
            std::fs::write(dir.join("sitecustomize.py"), SITE_CUSTOMIZE).ok()?;
            let listener = TcpListener::bind("127.0.0.1:0").ok()?;
            let port = listener.local_addr().ok()?.port();
            CTRL_STREAMS.get_or_init(|| Mutex::new(HashMap::new()));
            std::thread::spawn(move || {
                for stream in listener.incoming().flatten() {
                    std::thread::spawn(move || {
                        let mut s = stream;
                        if let Some(key) = read_ctrl_key(&mut s) {
                            if let Some(map) = CTRL_STREAMS.get() {
                                map.lock().unwrap().insert(key, s);
                            }
                        }
                    });
                }
            });
            Some((dir, port))
        })
        .as_ref()
}

// 给子进程注入中断通道；pythonpath 为基础 PYTHONPATH，bootstrap 目录追加在其后
fn attach_ctrl_env(cmd: &mut Command, pythonpath: Option<&str>, key: &str) {
    let Some((dir, port)) = ctrl_channel() else { return };
    cmd.env("PYSTUDIO_CTRL_PORT", port.to_string());
    cmd.env("PYSTUDIO_CTRL_KEY", key);
    if let Some(base) = pythonpath {
        let sep = if cfg!(windows) { ";" } else { ":" };
        let boot = dir.to_string_lossy();
        let joined = if base.is_empty() {
            boot.into_owned()
        } else {
            format!("{base}{sep}{boot}")
        };
        cmd.env("PYTHONPATH", joined);
    }
}

fn emit(app: &AppHandle, kind: &str, text: &str, session: &str, partial: bool) {
    let _ = app.emit(
        "py-output",
        PyEvent {
            kind: kind.to_string(),
            text: text.to_string(),
            session: session.to_string(),
            partial,
        },
    );
}

// 读取子进程输出并逐段转成 py-output 事件。
// split_cr = true 时按 \r 与 \n 双双切分：pip 下载进度条以 \r 原地刷新，
// 只按 \n 读取时进度要等整条进度条结束才到达前端，无法实时显示（FR-5.6）。
//
// 非 pip 流（脚本 / REPL）额外把「还没有终止符的尾巴」也实时送出（partial = true）：
// input() 的提示串不带换行，若攒到下一行才发，提示会出现在用户输入之后，终端交互就反了。
fn stream_reader<R: Read + Send + 'static>(
    app: AppHandle,
    mut reader: R,
    kind: &'static str,
    session: String,
    split_cr: bool,
) {
    std::thread::spawn(move || {
        let mut buf = [0u8; 4096];
        let mut pending: Vec<u8> = Vec::new();
        loop {
            match reader.read(&mut buf) {
                Ok(0) => break,
                Ok(n) => {
                    pending.extend_from_slice(&buf[..n]);
                    for (text, partial) in drain_segments(&mut pending, split_cr) {
                        emit(&app, kind, &text, &session, partial);
                    }
                }
                Err(_) => break,
            }
        }
        // 收尾：进程结束，残留的尾巴按完整片段送出
        if !pending.is_empty() {
            if let Ok(text) = std::str::from_utf8(&pending) {
                emit(&app, kind, text, &session, false);
            }
        }
    });
}

// 从缓冲区切出可发送的片段：(文本, partial)。纯函数，便于单测。
// - 终止符（\n，split_cr 时还有 \r）之前的整段以 partial = false 送出，并连终止符一起消费；
//   非 pip 流里行尾的 \r 属于 CRLF 终止符（Windows 子进程），随终止符一起剥掉；
// - 非 pip 流里还没遇到终止符的尾巴也以 partial = true 送出并消费：input() 的提示串没有换行，
//   攒到下一行才发会让提示出现在用户输入之后；
// - 跨 read 边界的多字节字符（from_utf8 报 error_len 为 None）留在缓冲区等补齐。
fn drain_segments(pending: &mut Vec<u8>, split_cr: bool) -> Vec<(String, bool)> {
    let mut out = Vec::new();
    let mut start = 0usize;
    for i in 0..pending.len() {
        let b = pending[i];
        if b == b'\n' || (split_cr && b == b'\r') {
            if i > start {
                if let Ok(text) = std::str::from_utf8(&pending[start..i]) {
                    // 非 pip 流按行切：Windows 的子进程按文本模式写出的 \r\n 里，\r 属于行尾终止符
                    // 而不是内容。不剥掉的话片段文本以裸 \r 结尾，前端的错误摘要正则 (.+)$ 匹配不到
                    // \r，整段 traceback 就只剩裸文本、无法折叠（旧按行读取用的正是 trim_end_matches('\r')）。
                    // pip 流按 \r 切分（进度条原地刷新），\r 是分隔符，行为不变。
                    let text = if split_cr { text } else { text.trim_end_matches('\r') };
                    out.push((text.to_string(), false));
                }
            } else if !split_cr {
                // 空片段也是「这一行到此结束」的信号：前面那段已经作为 partial 送出过，
                // 不补这一下前端就永远不知道行结束了（空行同理，本来就该显示成空行）
                out.push((String::new(), false));
            }
            start = i + 1;
        }
    }
    pending.drain(0..start);
    if !split_cr && !pending.is_empty() {
        match std::str::from_utf8(pending) {
            Ok(text) => {
                out.push((text.to_string(), true));
                pending.clear();
            }
            // 真的是坏字节：按替换字符送出，别让缓冲区无限增长
            Err(e) if e.error_len().is_some() => {
                out.push((String::from_utf8_lossy(pending).into_owned(), true));
                pending.clear();
            }
            Err(_) => {}
        }
    }
    out
}

// 通用：启动一个流式子进程（stdout/stderr -> 事件），并存下句柄以便 stop 强杀
fn spawn_streaming(
    app: AppHandle,
    state: &State<PythonState>,
    mut cmd: Command,
    script: Option<PathBuf>,
    session: &str,
    split_cr: bool,
    interactive_stdin: bool,
) -> Result<(), String> {
    // 先杀掉上一个进程（运行脚本 / REPL / pip 之间互斥），并通知上一个会话已终止
    let prev_session = {
        let mut g = state.current_session.lock().unwrap();
        g.take()
    };
    if let Ok(mut guard) = state.proc.lock() {
        if let Some(mut child) = guard.take() {
            let _ = child.kill();
            let _ = child.wait();
            if let Some(ps) = prev_session {
                emit(&app, "done", "-1", &ps, false);
            }
        }
    }
    state.run_stdin.lock().unwrap().take();
    *state.current_session.lock().unwrap() = Some(session.to_string());

    if interactive_stdin {
        cmd.stdout(Stdio::piped()).stderr(Stdio::piped()).stdin(Stdio::piped());
    } else {
        cmd.stdout(Stdio::piped()).stderr(Stdio::piped()).stdin(Stdio::null());
    }
    no_console(&mut cmd);
    let mut child = cmd.spawn().map_err(|e| format!("启动 Python 失败: {e}"))?;

    let stdout = child.stdout.take().expect("child stdout");
    let stderr = child.stderr.take().expect("child stderr");
    if interactive_stdin {
        *state.run_stdin.lock().unwrap() = child.stdin.take();
    }

    stream_reader(app.clone(), stdout, "stdout", session.to_string(), split_cr);
    stream_reader(app.clone(), stderr, "stderr", session.to_string(), split_cr);

    *state.proc.lock().unwrap() = Some(child);

    // 收割线程：轮询退出状态，进程结束后清理并广播 "done"
    let session_done = session.to_string();
    std::thread::spawn(move || {
        loop {
            let outcome: Option<Option<i32>> = {
                let st = app.state::<PythonState>();
                let mut guard = st.proc.lock().unwrap();
                let res = match guard.as_mut() {
                    Some(c) => match c.try_wait() {
                        Ok(Some(status)) => Some(Some(status.code().unwrap_or(-1))),
                        Ok(None) => None,
                        Err(_) => Some(Some(-1)),
                    },
                    None => Some(None),
                };
                if matches!(res, Some(_)) {
                    *guard = None;
                }
                res
            };
            match outcome {
                Some(Some(code)) => {
                    if let Some(p) = script {
                        let _ = std::fs::remove_file(p);
                    }
                    {
                        let st = app.state::<PythonState>();
                        st.run_stdin.lock().unwrap().take();
                        *st.current_session.lock().unwrap() = None;
                    }
                    emit(&app, "done", &code.to_string(), &session_done, false);
                    break;
                }
                Some(None) => break,
                None => {}
            }
            std::thread::sleep(Duration::from_millis(80));
        }
    });

    Ok(())
}

fn write_temp_script(code: &str) -> Result<PathBuf, String> {
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_nanos())
        .unwrap_or(0);
    let name = format!("python_you_{}_{}.py", std::process::id(), nanos);
    let path = std::env::temp_dir().join(name);
    std::fs::write(&path, code).map_err(|e| format!("写入临时脚本失败: {e}"))?;
    Ok(path)
}

#[tauri::command]
pub async fn python_detect(app: AppHandle, state: State<'_, PythonState>) -> Result<PythonInfo, String> {
    let selected = state.selected_python.lock().unwrap().clone();
    let detected = tauri::async_runtime::spawn_blocking(move || {
        load_custom_pythons(&app);
        let all = scan_python_versions();
        if all.is_empty() {
            return PythonInfo {
                available: false,
                version: None,
                command: None,
                versions: Vec::new(),
            };
        }
        let cur = selected
            .as_ref()
            .and_then(|id| all.iter().find(|v| v.id == *id))
            .unwrap_or(&all[0]);
        PythonInfo {
            available: true,
            version: Some(cur.version.clone()),
            command: Some(cur.command.join(" ")),
            versions: all,
        }
    })
    .await;
    Ok(detected.unwrap_or_else(|_| PythonInfo {
        available: false,
        version: None,
        command: None,
        versions: Vec::new(),
    }))
}

// 前端切换解释器（设置页 / 编辑器版本管理器）；id 为 python_detect 返回的 versions[].id
#[tauri::command]
pub fn python_select(state: State<PythonState>, id: String) -> Result<(), String> {
    if !scan_python_versions().iter().any(|v| v.id == id) {
        return Err(format!("未知的 Python 解释器: {id}"));
    }
    *state.selected_python.lock().unwrap() = Some(id);
    Ok(())
}

#[tauri::command]
pub fn python_run(
    app: AppHandle,
    state: State<PythonState>,
    code: String,
    cwd: Option<String>,
) -> Result<(), String> {
    let py_parts = resolve_python(&state)?;
    let script = write_temp_script(&code)?;
    let mut cmd = command_from_parts(&py_parts);
    cmd.arg("-u").arg(&script);
    attach_ctrl_env(&mut cmd, Some("."), "run"); // 让脚本可以 import 工作区里的兄弟模块，并注入中断通道
    if let Some(dir) = &cwd {
        crate::fs::validate_cwd(Path::new(dir))?; // 白名单校验（NFR-5.2）
        cmd.current_dir(dir);
    }
    spawn_streaming(app, &state, cmd, Some(script), "run", false, true)
}

// 只编译不执行的语法检查。没有语法错误时 stdout 为空；否则输出一行 JSON。
const CHECK_SCRIPT: &str = r##"
import json, sys
path = sys.argv[1]
try:
    with open(path, encoding="utf-8") as fh:
        source = fh.read()
    compile(source, path, "exec")
except SyntaxError as exc:
    print(json.dumps({
        "line": exc.lineno or 1,
        "col": exc.offset or 1,
        "endLine": getattr(exc, "end_lineno", None) or exc.lineno or 1,
        "endCol": getattr(exc, "end_offset", None) or ((exc.offset or 1) + 1),
        "message": exc.msg or type(exc).__name__,
    }))
except Exception as exc:
    print(json.dumps({
        "line": 1, "col": 1, "endLine": 1, "endCol": 2,
        "message": str(exc),
    }))
"##;

#[tauri::command]
pub async fn python_check(state: State<'_, PythonState>, code: String) -> Result<String, String> {
    let py_parts = resolve_python(&state)?;
    // 编译是阻塞调用（~100ms），放到阻塞线程池，别卡住 UI 线程
    tauri::async_runtime::spawn_blocking(move || run_check(&py_parts, &code))
        .await
        .map_err(|e| format!("检查任务失败: {e}"))?
}

fn run_check(py_parts: &[String], code: &str) -> Result<String, String> {
    let target = write_temp_script(code)?;
    // 检查脚本单独落一个临时文件，避免 Windows 下把带引号的 -c 脚本拼进命令行
    let checker = write_temp_script(CHECK_SCRIPT)?;
    let mut cmd = command_from_parts(py_parts);
    cmd.arg("-u").arg(&checker).arg(&target);
    no_console(&mut cmd);
    let output = cmd.output().map_err(|e| format!("启动 Python 失败: {e}"))?;
    let _ = std::fs::remove_file(&target);
    let _ = std::fs::remove_file(&checker);
    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr).trim().to_string();
        return Err(if stderr.is_empty() { "Python 检查失败".to_string() } else { stderr });
    }
    Ok(String::from_utf8_lossy(&output.stdout).trim().to_string())
}

/* ==================== B-22：静态诊断（ruff） ==================== */

// 只跑这组规则：E9 语法错 / F401 未用导入 / F811 重复定义 / F821 未定义名 / F841 未用变量。
// 不放开整份 pycodestyle（E1/E2/E5 等），否则一次编辑就能刷出上百条排版提示。
const LINT_SELECT: &str = "E9,F401,F811,F821,F841";
const MAX_LINT_ITEMS: usize = 200;

// ruff 的探测结果按解释器命令缓存：探测要起进程（PATH 探测 + `python -m ruff --version`），
// 每次编辑都付这笔开销不划算；换了解释器（命令不同）才重新探测。
static RUFF_PROBE: Mutex<Option<(String, Option<Vec<String>>)>> = Mutex::new(None);

fn command_ok(parts: &[String], extra: &[&str]) -> bool {
    let mut cmd = Command::new(&parts[0]);
    if parts.len() > 1 {
        cmd.args(&parts[1..]);
    }
    cmd.args(extra);
    cmd.env("PYTHONUTF8", "1");
    no_console(&mut cmd);
    cmd.stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null());
    matches!(cmd.status(), Ok(status) if status.success())
}

/// 可用的 ruff 启动命令：优先 PATH 上的独立可执行文件，其次 `<解释器> -m ruff`。
/// 没有本机解释器时仍可能是独立安装的 ruff（pipx / 单文件发布），所以解释器只是候选之一。
fn resolve_ruff(py_parts: Option<&[String]>) -> Option<Vec<String>> {
    let key = py_parts
        .map(|parts| parts.join("\u{1}"))
        .unwrap_or_default();
    if let Some((cached_key, cached)) = RUFF_PROBE.lock().unwrap().as_ref() {
        if *cached_key == key {
            return cached.clone();
        }
    }
    let mut candidates = vec![vec!["ruff".to_string()]];
    if let Some(parts) = py_parts {
        let mut with_module = parts.to_vec();
        with_module.extend(["-m".to_string(), "ruff".to_string()]);
        candidates.push(with_module);
    }
    let found = candidates
        .into_iter()
        .find(|candidate| command_ok(candidate, &["--version"]));
    *RUFF_PROBE.lock().unwrap() = Some((key, found.clone()));
    found
}

#[derive(serde::Serialize)]
#[serde(rename_all = "camelCase")]
struct LintItem {
    line: u32,
    col: u32,
    end_line: u32,
    end_col: u32,
    message: String,
    severity: &'static str,
    code: String,
}

/// ruff `--output-format json` 的数组元素 → 统一诊断。行列都是 1 起始的字符偏移，与前端一致。
fn ruff_items(raw: &str) -> Result<Vec<LintItem>, String> {
    let value: serde_json::Value =
        serde_json::from_str(raw).map_err(|e| format!("ruff 输出无法解析: {e}"))?;
    let list = value
        .as_array()
        .ok_or_else(|| "ruff 输出不是诊断数组".to_string())?;
    let mut items = Vec::new();
    for entry in list.iter().take(MAX_LINT_ITEMS) {
        let row_of = |node: Option<&serde_json::Value>| {
            node.and_then(|v| v.get("row"))
                .and_then(|v| v.as_u64())
                .unwrap_or(0)
        };
        let column_of = |node: Option<&serde_json::Value>| {
            node.and_then(|v| v.get("column"))
                .and_then(|v| v.as_u64())
                .unwrap_or(0)
        };
        let location = entry.get("location");
        let end_location = entry.get("end_location");
        let line = row_of(location).max(1) as u32;
        let col = column_of(location).max(1) as u32;
        let end_line = (row_of(end_location).max(line as u64)) as u32;
        let end_col = (column_of(end_location).max(col as u64 + 1)) as u32;
        let code = entry
            .get("code")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .to_string();
        let message = entry
            .get("message")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .trim()
            .to_string();
        // 语法错才按 error 报；未用导入 / 未定义名等静态问题按 warning，不抬高错误计数
        let severity = if code == "invalid-syntax" || code.starts_with("E9") {
            "error"
        } else {
            "warning"
        };
        items.push(LintItem {
            line,
            col,
            end_line,
            end_col,
            message,
            severity,
            code,
        });
    }
    Ok(items)
}

fn run_lint(ruff: &[String], code: &str) -> Result<String, String> {
    let target = write_temp_script(code)?;
    let mut cmd = Command::new(&ruff[0]);
    if ruff.len() > 1 {
        cmd.args(&ruff[1..]);
    }
    cmd.env("PYTHONUTF8", "1");
    // --isolated：不读工作区里的 pyproject.toml / ruff.toml，规则与结果不受项目配置影响（离线、可复现）
    // --no-cache：不写 .ruff_cache；临时文件在系统临时目录，退出即删
    cmd.args([
        "check",
        "--isolated",
        "--no-cache",
        "--output-format",
        "json",
        "--select",
        LINT_SELECT,
    ])
    .arg(&target);
    no_console(&mut cmd);
    cmd.stdin(Stdio::null());
    let output = cmd.output().map_err(|e| format!("启动 ruff 失败: {e}"))?;
    let _ = std::fs::remove_file(&target);
    let stdout = String::from_utf8_lossy(&output.stdout).trim().to_string();
    let stderr = String::from_utf8_lossy(&output.stderr).trim().to_string();
    // 有诊断时 ruff 退出码是 1（不是失败）；没有输出说明调用本身不成立（版本过旧、参数不支持），
    // 返回 Err 让前端退回内置词法规则，而不是把空结果当成「没有问题」
    if stdout.is_empty() {
        return Err(if stderr.is_empty() {
            "ruff 无输出".to_string()
        } else {
            stderr
        });
    }
    let items = ruff_items(&stdout)?;
    lint_payload(items)
}

/// 前端契约：`{ engine, items: [{ line, col, endLine, endCol, message, severity, code }] }`
fn lint_payload(items: Vec<LintItem>) -> Result<String, String> {
    serde_json::to_string(&serde_json::json!({ "engine": "ruff", "items": items }))
        .map_err(|e| format!("序列化诊断结果失败: {e}"))
}

#[tauri::command]
pub async fn python_lint(state: State<'_, PythonState>, code: String) -> Result<String, String> {
    // 没有本机 Python 时 ruff 仍可能独立可用；解释器命令只作为探测候选，缺了不报错
    let py_parts = resolve_python(&state).ok();
    tauri::async_runtime::spawn_blocking(move || match resolve_ruff(py_parts.as_deref()) {
        Some(parts) => run_lint(&parts, &code),
        None => Ok(r#"{"engine":"none","items":[]}"#.to_string()),
    })
    .await
    .map_err(|e| format!("诊断任务失败: {e}"))?
}

// 停止工作区运行会话（脚本 / pip）；REPL 会话独立，不受影响
#[tauri::command]
pub fn python_stop(app: AppHandle, state: State<PythonState>) -> Result<(), String> {
    let session = {
        let mut g = state.current_session.lock().unwrap();
        g.take().unwrap_or_else(|| "run".to_string())
    };
    if let Ok(mut guard) = state.proc.lock() {
        if let Some(mut child) = guard.take() {
            let _ = child.kill();
            let _ = child.wait();
        }
    }
    if let Ok(mut guard) = state.run_stdin.lock() {
        guard.take();
    }
    // 通知前端该会话已结束，让 runCode 的 Promise 正常收尾
    emit(&app, "done", "-1", &session, false);
    Ok(())
}

#[tauri::command]
pub fn python_repl_start(
    app: AppHandle,
    state: State<PythonState>,
    cwd: Option<String>,
    hook: Option<String>,
    session: Option<String>,
) -> Result<(), String> {
    let py_parts = resolve_python(&state)?;
    // 会话白名单：交互式 REPL 页面（repl）与输出终端第二 REPL（term）各占一个子进程
    let key = match session.as_deref() {
        Some("term") => "term".to_string(),
        _ => "repl".to_string(),
    };

    // 只清理该会话上一个 REPL 进程；另一个 REPL 会话与工作区运行中的脚本都不受影响
    {
        let mut gens = state.repl_gens.lock().unwrap();
        *gens.entry(key.clone()).or_insert(0) += 1;
    }
    let prev_child = state.repl_procs.lock().unwrap().remove(&key);
    if let Some(mut child) = prev_child {
        let _ = child.kill();
        let _ = child.wait();
        emit(&app, "done", "-1", &key, false);
    }
    state.repl_stdins.lock().unwrap().remove(&key);

    let mut cmd = command_from_parts(&py_parts);
    // REPL 无 tty 且 stdin 为管道（python_repl_input 写入）：help() 无参会进入
    // pydoc 交互并从 stdin 读取 → 管道无数据 → 子进程永久阻塞，REPL 卡死。
    // 启动时用 -i -c 注入安全 help 包装（先执行初始化再进入交互）：
    // help() 打印提示不读 stdin，help(obj) 惰性 import pydoc 打印文档。
    // PYTHONUTF8 由 command_from_parts 统一设置：-c 参数与管道 stdin/stdout
    // 均为 UTF-8（Windows 默认 ANSI 码页会导致中文乱码）
    const REPL_HELP_PATCH: &str = "import builtins
def _py_help(obj=None):
    if obj is None:
        print('帮助：使用 help(对象) 查看对象的文档。')
        return
    import pydoc
    # pydoc.plain 剥离 \\b 粗体/下划线格式（真实终端渲染成样式，
    # 非终端通道会变成 iinntt 式重复字符乱码）
    print(pydoc.plain(pydoc.render_doc(obj)))
builtins.help = _py_help";
    // 用户代码调用 input() 时向 stderr 写哨兵字符：前端据此进入「等待输入」状态，
    // 把提示串当输入前缀并把回车喂回 stdin（与脚本 run 路径的 partial 提示串同一套交互）
    const REPL_INPUT_PATCH: &str = r#"import builtins as _py_builtins, sys as _py_sys
_py_builtin_input = _py_builtins.input
def _py_input(prompt=''):
    _py_sys.stderr.write('\x1e')
    _py_sys.stderr.flush()
    return _py_builtin_input(str(prompt))
_py_builtins.input = _py_input"#;
    // 前端传进来的 matplotlib 出图钩子：作为交互前的初始化代码，跟 help 包装一起执行，
    // 这样 REPL 里 plt.show() 也能把图发给终端（脚本运行路径用的是同一份钩子）
    let mut parts = vec![REPL_HELP_PATCH.to_string(), REPL_INPUT_PATCH.to_string()];
    if let Some(h) = hook {
        if !h.trim().is_empty() {
            parts.push(h);
        }
    }
    let init = parts.join("\n");
    cmd.arg("-u").arg("-i").arg("-c").arg(init);
    if let Some(dir) = &cwd {
        crate::fs::validate_cwd(Path::new(dir))?; // 白名单校验（NFR-5.2）
        cmd.current_dir(dir);
    }
    attach_ctrl_env(&mut cmd, Some(""), &key);
    cmd.stdout(Stdio::piped()).stderr(Stdio::piped()).stdin(Stdio::piped());
    no_console(&mut cmd);

    let mut child = cmd.spawn().map_err(|e| format!("启动 REPL 失败: {e}"))?;
    let stdin = child.stdin.take().expect("child stdin");
    let stdout = child.stdout.take().expect("child stdout");
    let stderr = child.stderr.take().expect("child stderr");

    // 与脚本运行共用同一读取器：REPL 提示串同样是不带换行的部分行，需要实时送出
    stream_reader(app.clone(), stdout, "stdout", key.clone(), false);
    stream_reader(app.clone(), stderr, "stderr", key.clone(), false);

    state.repl_stdins.lock().unwrap().insert(key.clone(), stdin);
    state.repl_procs.lock().unwrap().insert(key.clone(), child);
    let my_gen = *state.repl_gens.lock().unwrap().get(&key).unwrap_or(&0);
    let harvest_key = key.clone();

    // 收割线程：REPL 进程意外退出时通知前端；换代后的旧线程直接退出
    std::thread::spawn(move || {
        loop {
            let outcome: Option<Option<i32>> = {
                let st = app.state::<PythonState>();
                if st.repl_gens.lock().unwrap().get(&harvest_key).copied() != Some(my_gen) {
                    break;
                }
                let mut guard = st.repl_procs.lock().unwrap();
                let res = match guard.get_mut(&harvest_key) {
                    Some(c) => match c.try_wait() {
                        Ok(Some(status)) => Some(Some(status.code().unwrap_or(-1))),
                        Ok(None) => None,
                        Err(_) => Some(Some(-1)),
                    },
                    None => Some(None),
                };
                if matches!(res, Some(_)) {
                    guard.remove(&harvest_key);
                }
                res
            };
            match outcome {
                Some(Some(code)) => {
                    {
                        let st = app.state::<PythonState>();
                        st.repl_stdins.lock().unwrap().remove(&harvest_key);
                    }
                    emit(&app, "done", &code.to_string(), &harvest_key, false);
                    break;
                }
                Some(None) => break,
                None => {}
            }
            std::thread::sleep(Duration::from_millis(80));
        }
    });

    Ok(())
}

#[tauri::command]
pub fn python_repl_input(state: State<PythonState>, line: String, session: Option<String>) -> Result<(), String> {
    let key = match session.as_deref() {
        Some("term") => "term",
        _ => "repl",
    };
    let mut guard = state.repl_stdins.lock().unwrap();
    let stdin = guard.get_mut(key).ok_or("REPL 会话尚未启动")?;
    let mut buf = line;
    if !buf.ends_with('\n') {
        buf.push('\n');
    }
    stdin.write_all(buf.as_bytes()).map_err(|e| e.to_string())?;
    stdin.flush().map_err(|e| e.to_string())?;
    Ok(())
}

// 向前端正在运行的脚本（run 会话）的 stdin 写一行：供终端内 input() 交互
#[tauri::command]
pub fn python_run_input(state: State<PythonState>, line: String) -> Result<(), String> {
    let mut guard = state.run_stdin.lock().unwrap();
    let stdin = guard.as_mut().ok_or("没有正在运行的程序")?;
    let mut buf = line;
    if !buf.ends_with('\n') {
        buf.push('\n');
    }
    stdin.write_all(buf.as_bytes()).map_err(|e| e.to_string())?;
    stdin.flush().map_err(|e| e.to_string())?;
    Ok(())
}

// 向指定会话（"run" / "repl"）的本机 Python 子进程投递 KeyboardInterrupt。
// nudge：子进程可能正阻塞在 stdin 读取（input()），信号本身唤不醒管道读，
// 补一个换行让读返回，挂起的 SIGINT 随即在该点抛出 KeyboardInterrupt。
// 返回 false 表示该会话没有可用的中断通道，调用方应回退到停止。
#[tauri::command]
pub fn python_interrupt(state: State<PythonState>, session: String, nudge: bool) -> Result<bool, String> {
    let sent = match CTRL_STREAMS.get() {
        Some(map) => {
            let mut guard = map.lock().unwrap();
            match guard.get_mut(&session) {
                Some(stream) => {
                    let ok = stream.write_all(b"\x03").is_ok() && stream.flush().is_ok();
                    if !ok {
                        guard.remove(&session);
                    }
                    ok
                }
                None => false,
            }
        }
        None => false,
    };
    if !sent {
        return Ok(false);
    }
    if nudge {
        std::thread::sleep(Duration::from_millis(30));
        if session == "run" {
            if let Ok(mut guard) = state.run_stdin.lock() {
                if let Some(stdin) = guard.as_mut() {
                    let _ = stdin.write_all(b"\n");
                    let _ = stdin.flush();
                }
            }
        } else if let Ok(mut map) = state.repl_stdins.lock() {
            if let Some(stdin) = map.get_mut(&session) {
                let _ = stdin.write_all(b"\n");
                let _ = stdin.flush();
            }
        }
    }
    Ok(true)
}

// 硬停止指定 REPL 会话（repl / term），不影响另一 REPL 会话与工作区运行中的脚本
#[tauri::command]
pub fn python_repl_stop(app: AppHandle, state: State<PythonState>, session: Option<String>) -> Result<(), String> {
    let key = match session.as_deref() {
        Some("term") => "term".to_string(),
        _ => "repl".to_string(),
    };
    {
        let mut gens = state.repl_gens.lock().unwrap();
        *gens.entry(key.clone()).or_insert(0) += 1;
    }
    let prev_child = state.repl_procs.lock().unwrap().remove(&key);
    let had_child = prev_child.is_some();
    if let Some(mut child) = prev_child {
        let _ = child.kill();
        let _ = child.wait();
    }
    state.repl_stdins.lock().unwrap().remove(&key);
    if had_child {
        emit(&app, "done", "-1", &key, false);
    }
    Ok(())
}

// 应用退出时调用：杀掉仍存活的子进程（REPL / 运行中的脚本 / pip），避免留下孤儿进程
pub fn shutdown(state: &PythonState) {
    if let Ok(mut guard) = state.proc.lock() {
        if let Some(mut child) = guard.take() {
            let _ = child.kill();
            let _ = child.wait();
        }
    }
    if let Ok(mut procs) = state.repl_procs.lock() {
        for (_, mut child) in procs.drain() {
            let _ = child.kill();
            let _ = child.wait();
        }
    }
    if let Ok(mut stdins) = state.repl_stdins.lock() {
        stdins.clear();
    }
    if let Ok(mut guard) = state.run_stdin.lock() {
        guard.take();
    }
    if let Ok(mut g) = state.current_session.lock() {
        g.take();
    }
}

// 解释器是否为虚拟环境：venv 内 pip 不支持 --user，会直接报错
fn is_venv(py_parts: &[String]) -> bool {
    let mut probe = command_from_parts(py_parts);
    probe.arg("-c").arg("import sys; print(1 if sys.prefix != sys.base_prefix else 0)");
    no_console(&mut probe);
    match probe.output() {
        Ok(out) => String::from_utf8_lossy(&out.stdout).trim() == "1",
        Err(_) => false,
    }
}

#[tauri::command]
pub fn python_pip_install(app: AppHandle, state: State<PythonState>, pkg: String) -> Result<(), String> {
    let py_parts = resolve_python(&state)?;
    let mut cmd = command_from_parts(&py_parts);
    cmd.arg("-m").arg("pip").arg("install").arg("--no-input");
    // NFR-5.3：系统解释器用 --user 装到用户目录，避免污染全局 site-packages
    if !is_venv(&py_parts) {
        cmd.arg("--user");
    }
    cmd.arg(&pkg);
    spawn_streaming(app, &state, cmd, None, "pip", true, false)
}

// 真实卸载扩展包（本机 pip）：与安装共用 pip 会话与输出通道
#[tauri::command]
pub fn python_pip_uninstall(
    app: AppHandle,
    state: State<PythonState>,
    pkg: String,
) -> Result<(), String> {
    let py_parts = resolve_python(&state)?;
    let mut cmd = command_from_parts(&py_parts);
    cmd.arg("-m").arg("pip").arg("uninstall").arg("--yes").arg(&pkg);
    spawn_streaming(app, &state, cmd, None, "pip", true, false)
}

// 添加自定义解释器：探测所选的 Python 可执行文件，成功后持久化并返回可直接使用的条目
#[tauri::command]
pub async fn python_add_interpreter(app: AppHandle, path: String) -> Result<PythonVersion, String> {
    tauri::async_runtime::spawn_blocking(move || {
        if !PathBuf::from(&path).is_file() {
            return Err("所选文件不存在".to_string());
        }
        let parts = vec![path.clone()];
        let (ver, exe) = probe_interpreter(&parts)
            .ok_or_else(|| "该文件不是可用的 Python 解释器".to_string())?;
        let exe = if exe.is_empty() { path } else { exe };
        let entry = PythonVersion {
            id: format!("custom:{exe}"),
            version: format!("Python {ver}"),
            label: format!("Python {ver}（自定义）"),
            command: vec![exe.clone()],
            path: exe.clone(),
        };

        load_custom_pythons(&app);
        {
            let mut list = custom_pythons().lock().unwrap();
            if !list.iter().any(|c| c.path == exe) {
                list.push(CustomPython { path: exe, version: entry.version.clone() });
            }
        }
        save_custom_pythons(&app);
        Ok(entry)
    })
    .await
    .map_err(|e| format!("探测任务失败: {e}"))?
}

// 本机已安装包名列表：运行前的依赖检查与包管理界面的手动扫描用。
// 必须是 async 命令：同步命令跑在主线程，pip list 的等待期间界面会完全冻结（连加载指示器都画不出来）
#[tauri::command]
pub async fn python_pip_list(state: State<'_, PythonState>) -> Result<Vec<String>, String> {
    let py_parts = resolve_python(&state)?;
    tauri::async_runtime::spawn_blocking(move || {
        let mut cmd = command_from_parts(&py_parts);
        cmd.arg("-m").arg("pip").arg("list").arg("--format=json").arg("--disable-pip-version-check");
        no_console(&mut cmd);
        let out = cmd.output().map_err(|e| format!("读取已安装包失败: {e}"))?;
        if !out.status.success() {
            return Err(String::from_utf8_lossy(&out.stderr).trim().to_string());
        }
        let list: Vec<serde_json::Value> =
            serde_json::from_slice(&out.stdout).map_err(|e| format!("解析 pip list 输出失败: {e}"))?;
        Ok(list
            .into_iter()
            .filter_map(|item| item.get("name").and_then(|n| n.as_str()).map(str::to_lowercase))
            .collect())
    })
    .await
    .map_err(|e| format!("扫描任务失败: {e}"))?
}

// 从本地文件安装扩展包（wheel / sdist）：与在线安装共用 pip 会话与输出通道
#[tauri::command]
pub fn python_pip_install_file(
    app: AppHandle,
    state: State<PythonState>,
    path: String,
) -> Result<(), String> {
    if !PathBuf::from(&path).is_file() {
        return Err("所选安装包文件不存在".to_string());
    }
    let py_parts = resolve_python(&state)?;
    let mut cmd = command_from_parts(&py_parts);
    cmd.arg("-m").arg("pip").arg("install").arg("--no-input");
    if !is_venv(&py_parts) {
        cmd.arg("--user");
    }
    cmd.arg(&path);
    spawn_streaming(app, &state, cmd, None, "pip", true, false)
}

/* ==================== 本机 Python 安装引导（解释器弹窗） ==================== */
/// 清华镜像的 Python 目录（python.org/ftp/python 的镜像）：安装包按
/// `<版本>/python-<版本>-amd64.exe` 存放
const PYTHON_MIRROR_ROOT: &str = "https://mirrors.tuna.tsinghua.edu.cn/python";
/// 版本列表拿不到时（离线 / 目录页结构变化）兜底给出的版本
const PYTHON_INSTALLER_FALLBACK: &str = "3.13.9";
/// 只列该次要版本及以后的 3.x（更老的版本对新版第三方库支持差）
const PYTHON_MINOR_FLOOR: u32 = 10;
/// 最多列出几个次要版本（每个次要版本取最新补丁，新的在前）
const PYTHON_MINOR_LIMIT: usize = 6;

fn python_installer_url(version: &str) -> String {
    format!("{PYTHON_MIRROR_ROOT}/{version}/python-{version}-amd64.exe")
}

/// 版本号必须是 x.y.z 三段纯数字：它会被拼进下载地址，防注入
fn is_valid_installer_version(version: &str) -> bool {
    let parts: Vec<&str> = version.split('.').collect();
    parts.len() == 3
        && parts
            .iter()
            .all(|p| !p.is_empty() && p.chars().all(|c| c.is_ascii_digit()))
}

/// 从镜像目录页提取「每个次要版本的最新补丁」（3.x.y，x ≥ 下限），新的在前
fn parse_installer_versions(html: &str) -> Vec<String> {
    let Ok(re) = regex::Regex::new(r#"href="(\d+)\.(\d+)\.(\d+)/""#) else {
        return Vec::new();
    };
    let mut best: std::collections::BTreeMap<(u32, u32), u32> = std::collections::BTreeMap::new();
    for caps in re.captures_iter(html) {
        let (major, minor, patch): (u32, u32, u32) = (
            caps[1].parse().unwrap_or(0),
            caps[2].parse().unwrap_or(0),
            caps[3].parse().unwrap_or(0),
        );
        if major != 3 || minor < PYTHON_MINOR_FLOOR {
            continue;
        }
        let cur = best.entry((major, minor)).or_insert(0);
        if patch > *cur {
            *cur = patch;
        }
    }
    best.into_iter()
        .rev()
        .take(PYTHON_MINOR_LIMIT)
        .map(|((major, minor), patch)| format!("{major}.{minor}.{patch}"))
        .collect()
}

/// 会话内缓存：镜像目录页不小，每次开弹窗都拉一遍不划算
static PYTHON_VERSION_CACHE: Mutex<Option<Vec<String>>> = Mutex::new(None);

async fn fetch_installer_versions() -> Option<Vec<String>> {
    let client = reqwest::Client::builder()
        .connect_timeout(crate::download::CONNECT_TIMEOUT)
        .build()
        .ok()?;
    let resp = client
        .get(format!("{PYTHON_MIRROR_ROOT}/"))
        .header("User-Agent", crate::download::USER_AGENT)
        .send()
        .await
        .ok()?;
    if !resp.status().is_success() {
        return None;
    }
    let html = resp.text().await.ok()?;

    // 目录页会列出镜像还没同步完安装包的版本（实测 3.15.0 / 3.10.22 的目录里
    // 没有 amd64 安装包），逐个确认能下才列给用户
    let mut list = Vec::new();
    for version in parse_installer_versions(&html) {
        let ok = client
            .head(python_installer_url(&version))
            .header("User-Agent", crate::download::USER_AGENT)
            .send()
            .await
            .map(|r| r.status().is_success())
            .unwrap_or(false);
        if ok {
            list.push(version);
        }
    }
    if list.is_empty() {
        None
    } else {
        Some(list)
    }
}

/// 可选的安装版本（新的在前）；网络失败 / 页面结构变化时退回内置默认版本
#[tauri::command]
pub async fn list_python_installers() -> Result<Vec<String>, String> {
    if let Ok(guard) = PYTHON_VERSION_CACHE.lock() {
        if let Some(cached) = guard.as_ref() {
            return Ok(cached.clone());
        }
    }
    let list = match fetch_installer_versions().await {
        Some(list) => list,
        None => vec![PYTHON_INSTALLER_FALLBACK.to_string()],
    };
    if let Ok(mut guard) = PYTHON_VERSION_CACHE.lock() {
        *guard = Some(list.clone());
    }
    Ok(list)
}

/// 后台下载指定版本的官方安装包到系统临时目录，返回文件路径；进度发到
/// "python-download-progress"。已下过的同版本直接复用；先下 .part 再改名，
/// 中断不会留下半个 exe 被当成完整安装包。
#[tauri::command]
pub async fn download_python_installer(app: AppHandle, version: String) -> Result<String, String> {
    let version = version.trim().to_string();
    if !is_valid_installer_version(&version) {
        return Err(format!("版本号不合法：{version}"));
    }
    let name = format!("python-{version}-amd64.exe");
    let target = std::env::temp_dir().join(&name);
    if target.is_file() {
        return Ok(target.to_string_lossy().to_string());
    }
    let part = std::env::temp_dir().join(format!("{name}.part"));
    crate::download::stream_download(
        &app,
        &python_installer_url(&version),
        &part,
        "python-download-progress",
        None,
        None,
    )
    .await?;
    std::fs::rename(&part, &target).map_err(|e| format!("安装包落盘失败：{e}"))?;
    Ok(target.to_string_lossy().to_string())
}

/// 启动官方安装程序：/passive 显示进度但不提问，装到当前用户（免管理员）并写入 PATH
/// 与 py 启动器（应用检测本机 Python 走的正是 python / py 这两条命令）。
#[tauri::command]
pub fn run_python_installer(path: String) -> Result<(), String> {
    if !PathBuf::from(&path).is_file() {
        return Err("安装包不存在，请重新下载".to_string());
    }
    Command::new(&path)
        .args([
            "/passive",
            "InstallAllUsers=0",
            "PrependPath=1",
            "Include_launcher=1",
        ])
        .spawn()
        .map(|_| ())
        .map_err(|e| format!("无法启动安装程序：{e}"))
}

#[cfg(test)]
mod tests {
    use super::{drain_segments, is_valid_installer_version, lint_payload, parse_installer_versions, ruff_items};

    #[test]
    fn ruff_json转成诊断_语法错是error其余是warning() {
        // 真实 ruff 0.15 的输出片段：F401 的位置指向导入的名字，invalid-syntax 指到文件末尾
        let raw = r#"[
          {"code":"F401","location":{"row":1,"column":8},"end_location":{"row":1,"column":10},
           "message":"`os` imported but unused","filename":"x.py"},
          {"code":"invalid-syntax","location":{"row":4,"column":1},"end_location":{"row":4,"column":1},
           "message":"unexpected EOF while parsing","filename":"x.py"}
        ]"#;
        let items = ruff_items(raw).expect("应能解析");
        assert_eq!(items.len(), 2);
        assert_eq!((items[0].line, items[0].col, items[0].end_line, items[0].end_col), (1, 8, 1, 10));
        assert_eq!((items[0].severity, items[0].code.as_str()), ("warning", "F401"));
        // end_location 与 location 相同（行尾 EOF）时，结束列要撑开一格，否则前端画不出下划线
        assert_eq!((items[1].line, items[1].col, items[1].end_line, items[1].end_col), (4, 1, 4, 2));
        assert_eq!(items[1].severity, "error");
    }

    #[test]
    fn ruff_json不是数组时按失败上报() {
        // 空输出/错误页都走这条：调用方据此退回内置词法规则，不能当成「没有问题」
        assert!(ruff_items("").is_err());
        assert!(ruff_items("not json").is_err());
        assert!(ruff_items(r#"{"items":[]}"#).is_err());
    }

    #[test]
    fn 诊断信封字段是前端用的驼峰名且带引擎标记() {
        // Rust 结构体是 snake_case，跨进程的字段名靠 serde 改名；这条守住「改了字段名前端不炸」
        let items = ruff_items(r#"[{"code":"F401","location":{"row":2,"column":3},
            "end_location":{"row":2,"column":5},"message":"unused"}]"#)
            .expect("应能解析");
        let envelope: serde_json::Value = serde_json::from_str(&lint_payload(items).unwrap()).unwrap();
        assert_eq!(envelope["engine"], "ruff");
        let item = &envelope["items"][0];
        assert_eq!(item["line"], 2);
        assert_eq!(item["col"], 3);
        assert_eq!(item["endLine"], 2);
        assert_eq!(item["endCol"], 5);
        assert_eq!(item["severity"], "warning");
        assert_eq!(item["code"], "F401");
    }

    #[test]
    fn 安装包版本号只接受三段数字() {
        assert!(is_valid_installer_version("3.13.9"));
        assert!(!is_valid_installer_version("3.13"));
        assert!(!is_valid_installer_version("v3.13.9"));
        assert!(!is_valid_installer_version("3.13.9/../x"));
        assert!(!is_valid_installer_version("3.13.9?q=1"));
        assert!(!is_valid_installer_version(""));
    }

    #[test]
    fn 目录页解析出每个次要版本的最新补丁_新的在前() {
        // 预发布目录（3.14.0a5）与 2.x 都不算；同一次要版本取最大补丁
        let html = r#"
            <a href="3.13.9/">3.13.9/</a>
            <a href="3.13.10/">3.13.10/</a>
            <a href="3.12.11/">3.12.11/</a>
            <a href="3.9.23/">3.9.23/</a>
            <a href="3.14.0a5/">3.14.0a5/</a>
            <a href="2.7.18/">2.7.18/</a>
        "#;
        assert_eq!(
            parse_installer_versions(html),
            vec!["3.13.10".to_string(), "3.12.11".to_string()]
        );
    }

    fn segs(input: &[u8], split_cr: bool) -> Vec<(String, bool)> {
        let mut buf = input.to_vec();
        drain_segments(&mut buf, split_cr)
    }

    #[test]
    fn 完整行不带_partial() {
        assert_eq!(segs(b"hello\n", false), vec![("hello".to_string(), false)]);
    }

    #[test]
    fn 无换行的尾巴实时送出并标记_partial() {
        // input("Test: ") 的提示串：没有换行也必须立刻可见
        assert_eq!(segs(b"Test: ", false), vec![("Test: ".to_string(), true)]);
    }

    #[test]
    fn 尾巴按增量送出不会重复() {
        let mut buf = b"Tes".to_vec();
        assert_eq!(drain_segments(&mut buf, false), vec![("Tes".to_string(), true)]);
        buf.extend_from_slice(b"t: ");
        assert_eq!(drain_segments(&mut buf, false), vec![("t: ".to_string(), true)]);
        buf.extend_from_slice(b"world\n");
        assert_eq!(drain_segments(&mut buf, false), vec![("world".to_string(), false)]);
        assert!(buf.is_empty());
    }

    #[test]
    fn 跨读取的半个多字节字符留在缓冲里() {
        // "中" 的 UTF-8 是 E4 B8 AD，先给前两字节
        let mut buf = vec![0xE4, 0xB8];
        assert!(drain_segments(&mut buf, false).is_empty());
        assert_eq!(buf.len(), 2);
        buf.push(0xAD);
        assert_eq!(drain_segments(&mut buf, false), vec![("中".to_string(), true)]);
    }

    #[test]
    fn 坏字节按替换字符送出并清空() {
        let mut buf = vec![0xFF, 0xFE];
        let out = drain_segments(&mut buf, false);
        assert_eq!(out.len(), 1);
        assert!(out[0].1);
        assert!(buf.is_empty());
    }

    #[test]
    fn pip_流不送_partial_且按_cr_切分() {
        // 末段没有终止符：pip 流按设计不送 partial，留在缓冲里等下一个 \r
        let mut buf = b"Downloading 45%\rDownloading 80%".to_vec();
        assert_eq!(drain_segments(&mut buf, true), vec![("Downloading 45%".to_string(), false)]);
        assert_eq!(buf, b"Downloading 80%");
        buf.push(b'\r');
        assert_eq!(drain_segments(&mut buf, true), vec![("Downloading 80%".to_string(), false)]);
    }

    #[test]
    fn 空行产生行结束信号() {
        // 空片段 = 「这一行到此结束」：空行要显示成空行，且紧跟 partial 之后的行尾
        // 也必须送这一下，否则前端不知道行结束了
        assert_eq!(
            segs(b"a\n\nb\n", false),
            vec![
                ("a".to_string(), false),
                (String::new(), false),
                ("b".to_string(), false),
            ]
        );
    }

    #[test]
    fn partial_之后的行尾会补空片段() {
        let mut buf = b"abc".to_vec();
        assert_eq!(drain_segments(&mut buf, false), vec![("abc".to_string(), true)]);
        buf.push(b'\n');
        assert_eq!(drain_segments(&mut buf, false), vec![(String::new(), false)]);
        assert!(buf.is_empty());
    }

    #[test]
    fn crlf_行尾的_r_不混进片段() {
        // Windows 子进程（脚本 / REPL）按文本模式写 \r\n：完整片段不能带裸 \r，
        // 否则前端拿到的末行以 \r 结尾，错误摘要正则 (.+)$ 匹配不到，traceback 无法折叠
        assert_eq!(
            segs(b"Traceback (most recent call last):\r\nValueError: boom\r\n", false),
            vec![
                ("Traceback (most recent call last):".to_string(), false),
                ("ValueError: boom".to_string(), false),
            ]
        );
    }

    #[test]
    fn crlf_从_r_与_n_之间断读时补空片段收尾() {
        // 读取边界正好落在 \r 与 \n 之间：先送 partial（前端拼回 \r\n），
        // \n 到达时补空片段表示这一行结束——与「partial 之后补空片段」同一套语义
        let mut buf = b"ValueError: boom\r".to_vec();
        assert_eq!(
            drain_segments(&mut buf, false),
            vec![("ValueError: boom\r".to_string(), true)]
        );
        buf.push(b'\n');
        assert_eq!(drain_segments(&mut buf, false), vec![(String::new(), false)]);
        assert!(buf.is_empty());
    }

    #[test]
    fn 只剩_rn_的片段剥_r_后按空行结束信号送出() {
        // 行尾的 \r\n 里 \r 不是内容：剥掉后与裸 \n 一样补一个空片段
        let mut buf = b"\r\n".to_vec();
        assert_eq!(drain_segments(&mut buf, false), vec![(String::new(), false)]);
    }

    #[test]
    fn pip_流的_crlf_不受影响() {
        // pip 按 \r 切分（进度条原地刷新），\r 是分隔符不是内容，不走行尾剥离
        let mut buf = b"Downloading 45%\rDownloading 100%\r\n".to_vec();
        assert_eq!(
            drain_segments(&mut buf, true),
            vec![
                ("Downloading 45%".to_string(), false),
                ("Downloading 100%".to_string(), false),
            ]
        );
    }
}

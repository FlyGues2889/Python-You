mod download;
mod fs;
mod python;
mod updater;
pub mod workspace;

use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .manage(python::PythonState::default())
        .invoke_handler(tauri::generate_handler![
            fs::fs_read_directory,
            fs::fs_list_plugin_folders,
            fs::fs_read_file,
            fs::fs_read_file_ex,
            fs::fs_read_file_chunk,
            fs::fs_write_file,
            fs::fs_stat_mtime,
            fs::fs_scan_workspace,
            fs::fs_scan_dirs,
            fs::fs_export_file,
            python::python_add_interpreter,
            python::python_pip_list,
            python::python_pip_install_file,
            fs::fs_create_file,
            fs::fs_create_dir,
            fs::fs_rename,
            fs::fs_move,
            fs::fs_delete,
            fs::fs_materialize_workspace,
            fs::ensure_default_workspace,
            fs::set_workspace_root,
            fs::ensure_plugins_dir,
            fs::open_plugin_dir,
            fs::open_local_path,
            workspace::workspace_watch_start,
            workspace::workspace_watch_stop,
            workspace::workspace_index_state,
            workspace::workspace_list_dir,
            python::python_detect,
            python::python_select,
            python::python_run,
            python::python_check,
            python::python_lint,
            python::python_stop,
            python::python_repl_start,
            python::python_repl_input,
            python::python_run_input,
            python::python_interrupt,
            python::python_repl_stop,
            python::python_pip_install,
            python::download_python_installer,
            python::list_python_installers,
            python::run_python_installer,
            python::python_pip_uninstall,
            updater::check_update,
            updater::download_update,
            updater::cancel_update_download,
            updater::replace_and_restart,
        ])
        .build(tauri::generate_context!())
        .expect("error while building tauri application")
        .run(|app, event| {
            // 应用退出时杀掉仍存活的 Python 子进程（REPL / 脚本 / pip），避免留下孤儿进程；
            // 并停掉工作区监听、清理运行期落盘的临时工作区（NFR-5.7）
            if let tauri::RunEvent::Exit = event {
                if let Some(state) = app.try_state::<python::PythonState>() {
                    python::shutdown(state.inner());
                }
                workspace::stop_watch();
                fs::cleanup_temp_workspaces();
            }
        });
}

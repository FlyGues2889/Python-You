#!/usr/bin/env python3
"""重新生成网页端 Pyodide 绘图字体子集。

字体只覆盖 src/ 里出现的字符（界面文案、教程正文、示例代码），
生成物 web/assets/PyodideCJK.ttf 随仓库提交，构建时不再依赖 fontTools。
教程新增大量新汉字后重新运行本脚本即可：

    python web/tools/build-cjk-font.py
"""
import pathlib
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / "src"
FONT = SRC / "assets" / "fonts" / "HarmonyOS_Sans_SC_Regular.ttf"
OUT = ROOT / "web" / "assets" / "PyodideCJK.ttf"

if not FONT.exists():
    sys.exit(f"找不到源字体：{FONT}")

chars = {chr(i) for i in range(32, 127)}
chars.update("，。、；：？！“”‘’《》〈〉【】（）—…·￥%℃∞≠≤≥→←↑↓√×÷±°※★☆○●■□◆◇")
for path in list(SRC.rglob("*.ts")) + list(SRC.rglob("*.vue")):
    chars.update(path.read_text(encoding="utf-8", errors="ignore"))
chars = {c for c in chars if not c.isspace() or c == " "}

OUT.parent.mkdir(parents=True, exist_ok=True)
with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as handle:
    handle.write("".join(sorted(chars)))
    text_file = handle.name

subprocess.run(
    [
        sys.executable,
        "-m",
        "fontTools.subset",
        str(FONT),
        f"--text-file={text_file}",
        f"--output-file={OUT}",
        "--layout-features=*",
        "--glyph-names",
    ],
    check=True,
)
print(f"{len(chars)} 个字符 -> {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)")

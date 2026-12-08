import { TutorialStage } from '../../tutorialData';

// 自动化系列 · 阶段一：文件与文件夹
export const autoStage1: TutorialStage = {
  id: 'auto_stage1',
  title: '文件与文件夹',
  icon: 'folder',
  topics: [
    {
      id: 'auto_what',
      title: '什么是自动化',
      stage: '自动化 > 文件与文件夹',
      summary: '自动化让程序完成重复、有规律的工作：批量改名、整理文件、定时汇总。',
      content: {
        overview: '下载文件夹里堆了几百张图，手动逐张改名耗时；每天下班前还要把日报汇总成一张表。这类重复、有规律的工作，可以写一次脚本交给电脑完成。',
        sections: [
          { heading: '自动化适合做什么', text: '自动化适合处理重复、规则明确、数量多的任务。脚本按固定流程批量处理文件和数据，不需要人工逐项操作。\n\n典型场景包括：\n• 批量重命名文件、整理到不同文件夹。\n• 批量读取几十个 `Excel/CSV` 并汇总。\n• 定时备份、定时生成报表。\n• 把重复的键盘鼠标操作写成脚本。',
            table: {
              headers: ['任务', '手工耗时', '脚本一次写好后'],
              rows: [
                ['给 200 张照片按日期改名', '约 1 小时', '几秒'],
                ['汇总 30 个日报为一个表', '约 40 分钟', '几秒'],
                ['每天备份指定文件夹', '每天手动复制', '定时自动完成']
              ]
            },
            callouts: [
              { variant: 'primary', label: '核心概念', content: '判断是否适合自动化看三点：重复做、规则明确、数量大。只做一两次的事手动反而更快，不必强行写脚本。' }
            ]
          },
        ],
        codeExample: `# 批量给一组文件名加序号\nfiles = ["照片.jpg", "报告.pdf", "笔记.txt"]\nfor i, name in enumerate(files, start=1):\n    print(f"{i:02d}_{name}")`,
        takeaways: [
          '自动化解决重复、有规律、数量大的工作',
          '典型场景：批量改名、整理文件、汇总数据、定时任务',
          'Python 标准库 `os/pathlib/shutil` 已足够',
          '写一次脚本，以后重复运行即可'
        ],
        tips: [
          '先从一个真实的小需求开始，比如整理下载文件夹。',
          '自动化脚本第一次先在副本上试运行，确认无误再动真实文件。'
        ]
      }
    },
    {
      id: 'auto_path',
      title: '用 pathlib 处理路径',
      stage: '自动化 > 文件与文件夹',
      summary: '`pathlib` 用面向对象的方式拼接和处理文件路径，比手写斜杠更可靠。',
      content: {
        overview: '任何文件操作第一步都是定位文件路径。手写 `"folder/sub/file.txt"` 容易在 Windows 和 Mac 之间出错。Python 3.4+ 内置的 `pathlib` 用面向对象方式处理路径，自动适配不同系统。',
        sections: [
          { heading: 'Path 对象的基本用法', text: '`pathlib` 会根据操作系统自动选择路径分隔符：Windows 用反斜杠，macOS 用正斜杠，因此不需要手动拼接字符串。\n\n`from pathlib import Path` 用于导入路径类，再用 `/` 运算符拼接路径：',
            code: `from pathlib import Path\n\np = Path("documents") / "report.txt"\nprint("完整路径:", p)\nprint("文件名:", p.name)\nprint("后缀:", p.suffix)`,
            callouts: [
              { variant: 'error', label: '常见错误', content: '不要手写 `"folder/sub/file.txt"` 拼接路径，Windows 和 Mac 斜杠方向不同，用 `pathlib` 的 / 运算符可自动适配操作系统。' }
            ]
          },
          {
            heading: '常用路径属性',
            text: '`Path` 对象自带很多方便的属性：\n• `.name`：完整文件名\n• `.stem`：不带后缀的文件名\n• `.suffix`：扩展名\n• `.parent`：所在文件夹',
            code: `from pathlib import Path\n\np = Path("photos/2026/trip.jpg")\nprint("文件名:", p.name)\nprint("不含后缀:", p.stem)\nprint("扩展名:", p.suffix)\nprint("上级目录:", p.parent)`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '`.stem` 取不带后缀的文件名（如 "trip"），`.suffix` 取后缀（如 `".jpg"`），改名时常用 stem 拼新后缀。' }
            ]
          },
        ],
        codeExample: `from pathlib import Path\n\np = Path("downloads") / "music" / "song.mp3"\nprint("路径:", p)\nprint("文件名:", p.name)\nprint("类型:", p.suffix)`,
        takeaways: [
          '`pathlib.Path` 是处理文件路径的现代方式',
          '用 / 运算符拼接路径，自动适配操作系统',
          '`.name` 文件名、`.stem` 不含后缀名、`.suffix` 扩展名、`.parent` 父目录',
          '比手写字符串拼接更可靠'
        ],
        tips: [
          '新项目优先用 `pathlib` 而不是 `os.path`。',
          '路径里不要手写硬编码的斜杠，交给 / 运算符。'
        ]
      }
    },
    {
      id: 'auto_listdir',
      title: '列出文件夹内容',
      stage: '自动化 > 文件与文件夹',
      summary: '用 `iterdir` 遍历文件夹，区分文件和子文件夹，是批量处理的第一步。',
      content: {
        overview: '要批量处理文件，先得能列出文件夹里有什么。`pathlib` 的 `iterdir()` 能遍历文件夹下的每一项，并用 `is_file()` / `is_dir()` 判断它是文件还是文件夹。',
        sections: [
          { heading: '遍历一个文件夹', text: '遍历目录时，需要判断每一项是文件还是文件夹，再决定处理方式。下面的例子在临时目录里建几个文件，然后逐个判断，真实项目里换成自己的目录路径即可。',
            code: `import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    (folder / "notes").mkdir()\n    (folder / "report.txt").write_text("周报", encoding="utf-8")\n    (folder / "photo.jpg").write_bytes(b"")\n\n    for item in folder.iterdir():\n        kind = "文件夹" if item.is_dir() else "文件"\n        print(kind, item.name)`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '真实目录遍历前先 `print` 每一项确认内容，避免因隐藏文件或子目录导致处理逻辑出错。' }
            ]
          },
          {
            heading: '筛选特定类型文件',
            text: '`Path.glob("*.后缀")` 能按扩展名筛选文件，比如只找 `.txt` 文件。下面在临时目录里建几个不同后缀的文件，再用 `glob` 筛出文本文件。',
            code: `import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    for name in ["note.txt", "photo.jpg", "data.txt", "song.mp3"]:\n        (folder / name).touch()\n\n    print("文本文件:")\n    for path in folder.glob("*.txt"):\n        print(" ", path.name)`,
            callouts: [
              { variant: 'primary', label: '核心概念', content: '`Path.glob("*.txt")` 按扩展名筛选文件，递归匹配用 `"**/*.txt"`，比手动 `endswith` 更灵活且能跨子目录查找。' }
            ]
          },
        ],
        codeExample: `import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    for name in ["报告.pdf", "笔记.txt", "图片.png", "账单.txt"]:\n        (folder / name).touch()\n\n    print("TXT 文件:")\n    for path in folder.glob("*.txt"):\n        print(" ", path.name)`,
        takeaways: [
          '`Path.iterdir()` 遍历文件夹下每一项',
          '`is_file()` 和 `is_dir()` 区分文件与文件夹',
          '`glob("*.后缀")` 按扩展名批量筛选',
          '这是批量整理文件的第一步'
        ],
        tips: [
          '真实目录遍历时先 `print` 一遍确认内容，再写处理逻辑。',
          '`glob("*.txt")` 直接按后缀筛选，比手动判断字符串后缀更可靠。'
        ]
      }
    },
    {
      id: 'auto_rename',
      title: '批量重命名',
      stage: '自动化 > 文件与文件夹',
      summary: '遍历文件后按规则改名，是自动化最经典的用途。先在副本上试。',
      content: {
        overview: '「把这 200 张照片按日期改名」是自动化最常见的需求。思路是：遍历每个文件、按规则生成新名字、用 rename 改名。这一课在临时目录里真实改名，规则可以直接套到自己的文件上。',
        sections: [
          { heading: '生成新文件名并改名', text: '批量改名先按规则生成新文件名，再调用 `rename()` 替换。\n\n常见规则：加序号、统一前缀、改后缀。下面的示例用 `enumerate` 加两位序号，并在临时目录里真正执行改名。',
            code: `import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    for name in ["首页.jpg", "详情.jpg", "支付.jpg"]:\n        (folder / name).touch()\n\n    for i, path in enumerate(sorted(folder.iterdir()), start=1):\n        new_path = path.with_name(f"page_{i:02d}_{path.stem}{path.suffix}")\n        path.rename(new_path)\n        print(f"{path.name}  →  {new_path.name}")`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '`enumerate(files, start=1)` 的 `start` 控制起始序号，格式 `{i:02d}` 补零让文件名长度一致，排序时不会乱序。' }
            ]
          },
          {
            heading: '批量执行前先核对',
            text: '把生成新名字和真正改名分成两步：先 `print` 新旧名字核对规则，确认无误再调用 `rename()`。rename 不可逆，批量操作前先复制一份目录做备份。'
          },
        ],
        codeExample: `import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    for name in ["草稿.txt", "终稿.txt", "备份.txt"]:\n        (folder / name).touch()\n\n    for i, path in enumerate(sorted(folder.iterdir()), start=1):\n        new_path = path.with_name(f"第{i}版_{path.name}")\n        path.rename(new_path)\n        print(new_path.name)`,
        takeaways: [
          '批量改名三步：遍历、生成新名、rename',
          '`enumerate(files, start=1)` 适合加序号',
          '`Path.rename(新名)` 执行真实改名',
          '第一次一定在副本上试，避免改错真实文件'
        ],
        tips: [
          '先 `print(old → new)` 预览，不要直接 rename。',
          '改名前可先复制一份目录做试验田。'
        ]
      }
    },
    {
      id: 'auto_readwrite',
      title: '读写文本文件',
      stage: '自动化 > 文件与文件夹',
      summary: '`open` 函数打开文件，`read` 读取、`write` 写入，`with` 语句自动关闭文件。',
      content: {
        overview: '自动化经常要读写文本：把数据存成 `.txt`、把日志写进文件。Python 用 `open()` 打开文件，配合 `with` 语句用完自动关闭，是最基础的文件操作。',
        sections: [
          { heading: '写入文件', text: '`with` 语句保证文件在读写完成后自动关闭，不需要手动调用 `close()`。读用 `read()`，写用 `write()`。\n\n`open("文件名", "w", encoding="utf-8")` 以写入模式打开，`write()` 写入内容。\n务必指定 `encoding="utf-8"`，避免中文乱码。',
            code: `content = "第一行笔记\\n第二行笔记"\n\n# with 块结束后文件自动关闭\nwith open("note.txt", "w", encoding="utf-8") as f:\n    f.write(content)\n\nprint("已写入", len(content), "个字符")`,
            callouts: [
              { variant: 'error', label: '常见错误', content: '`open` 不指定 `encoding` 时 Windows 默认用 GBK，写中文换台机器读取会乱码。永远显式写 `encoding="utf-8"`。' }
            ]
          },
          {
            heading: '读取文件',
            text: '`open("文件名", "r", encoding="utf-8")` 读取：`read()` 读全部，`readlines()` 按行读成列表。',
            code: `lines = ["苹果", "香蕉", "橙子"]\n\nwith open("fruits.txt", "w", encoding="utf-8") as f:\n    for fruit in lines:\n        f.write(fruit + "\\n")\n\n# 再读回来\nwith open("fruits.txt", "r", encoding="utf-8") as f:\n    print(f.read())`,
            callouts: [
              { variant: 'error', label: '常见错误', content: '"w" 模式会清空原文件再写入，想保留原内容追加用 "a" 模式，误用 "w" 会丢失已有数据。' }
            ]
          },
        ],
        codeExample: `with open("todo.txt", "w", encoding="utf-8") as f:\n    f.write("买牛奶\\n")\n    f.write("取快递\\n")\n\nwith open("todo.txt", "r", encoding="utf-8") as f:\n    print("待办清单:")\n    print(f.read())`,
        takeaways: [
          '`open()` 打开文件，`with` 语句用完自动关闭',
          '"w" 写入（覆盖）、"r" 读取、"a" 追加',
          '读写中文文件必须指定 `encoding="utf-8"`',
          '`write()` 写入字符串，`read()` 读取全部内容'
        ],
        tips: [
          '永远显式写 `encoding="utf-8"`，否则 Windows 默认编码可能乱码。',
          '"w" 模式会覆盖原文件，追加内容用 "a"。'
        ]
      }
    },
    {
      id: 'auto_csv',
      title: '批量处理 CSV',
      stage: '自动化 > 文件与文件夹',
      summary: '多个 CSV 报表可以用 `pandas` 批量读取、合并、汇总，是自动化数据分析的常见动作。',
      content: {
        overview: '公司里每周都会导出一堆 CSV 报表，手动复制粘贴汇总很痛苦。`pandas` 能批量读取多个 CSV、合并成一张大表、再做统计。这一课练习这个典型流程。',
        sections: [
          { heading: '读取并合并多个 CSV', text: '多个结构相同的 CSV 可以用 `pandas` 读取后合并，再统一统计。\n\n下面的例子把两份 CSV 写进临时目录，再用 `pd.read_csv` 读入，最后用 `pd.concat` 合并。',
            code: `import tempfile\nfrom pathlib import Path\nimport pandas as pd\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    (folder / "week1.csv").write_text("城市,销售额\\n上海,300\\n北京,200", encoding="utf-8")\n    (folder / "week2.csv").write_text("城市,销售额\\n上海,500\\n北京,400", encoding="utf-8")\n\n    df1 = pd.read_csv(folder / "week1.csv")\n    df2 = pd.read_csv(folder / "week2.csv")\n    all_data = pd.concat([df1, df2], ignore_index=True)\n\n    print("合并后总行数:", len(all_data))\n    print("总销售额:", all_data["销售额"].sum())`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '`pd.concat` 时加 `ignore_index=True` 让合并后行号重新连续，避免出现重复索引影响后续按位置定位。' }
            ]
          },
          {
            heading: '按城市汇总',
            text: '合并后用 `groupby` 按城市汇总，就得到每个城市两周的总业绩。',
            code: `import tempfile\nfrom pathlib import Path\nimport pandas as pd\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    (folder / "week1.csv").write_text("城市,销售额\\n上海,300\\n北京,200", encoding="utf-8")\n    (folder / "week2.csv").write_text("城市,销售额\\n上海,500\\n北京,400", encoding="utf-8")\n\n    df = pd.concat([pd.read_csv(folder / "week1.csv"), pd.read_csv(folder / "week2.csv")])\n\n    print("各城市总销售额:")\n    print(df.groupby("城市")["销售额"].sum())`,
            callouts: [
              { variant: 'primary', label: '核心概念', content: '`groupby` 是分组汇总的核心：先按某列分组，再对每组应用聚合函数（`sum/mean/count`），类似 Excel 的数据透视表。' }
            ]
          },
        ],
        codeExample: `import tempfile\nfrom pathlib import Path\nimport pandas as pd\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    (folder / "a.csv").write_text("商品,数量\\n笔,10\\n本,5", encoding="utf-8")\n    (folder / "b.csv").write_text("商品,数量\\n笔,7\\n本,9", encoding="utf-8")\n\n    df = pd.concat([pd.read_csv(folder / "a.csv"), pd.read_csv(folder / "b.csv")])\n    print("总销量:", df["数量"].sum())`,
        takeaways: [
          '`pd.concat([df1, df2])` 合并多张表',
          '批量报表读取后先合并再 `groupby` 汇总',
          '`pd.read_csv(path)` 直接读取磁盘上的 CSV 文件',
          '结果可以用 `df.to_csv(path)` 存回文件'
        ],
        tips: [
          '合并时 `ignore_index=True` 让行号重新连续。',
          '文件很多时用 `glob` 找出所有 CSV 路径再循环读取。'
        ]
      }
    }
  ]
};

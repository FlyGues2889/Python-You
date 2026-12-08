import { TutorialStage } from '../../tutorialData';

// 自动化系列 · 阶段二：定时与任务自动化
export const autoStage2: TutorialStage = {
  id: 'auto_stage2',
  title: '定时与任务自动化',
  icon: 'schedule',
  topics: [
    {
      id: 'auto_datetime',
      title: '时间计算与定时',
      stage: '自动化 > 定时任务',
      summary: '`datetime` 获取当前时间，`timedelta` 做时间推算，是定时脚本的基础。',
      content: {
        overview: '自动化脚本经常要和时间打交道：今天日期是多少、七天后是几号、程序运行了多久。标准库 `datetime` 提供日期时间的表示和计算，是定时任务的基础。',
        sections: [
          { heading: '获取当前日期', text: '`datetime` 可以获取当前日期，也能通过 `timedelta` 推算未来或过去的日期。\n\n`datetime.date.today()` 拿到今天的日期；`datetime.datetime.now()` 拿到日期加时间。下面的输出会随运行当天变化。',
            code: `from datetime import date, timedelta\n\ntoday = date.today()\nprint("今天:", today)\nprint("7 天后:", today + timedelta(days=7))\nprint("3 天前:", today - timedelta(days=3))`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '`strftime("%Y-%m-%d")` 把日期转成字符串，常用于生成带日期的文件名，如 `backup_2026-09-26.zip`。' }
            ]
          },
          {
            heading: 'timedelta 时间推算',
            text: '`timedelta(days=n)` 表示一段时间，和日期相加减就能推算未来或过去的日期。',
            code: `from datetime import date, timedelta\n\ntoday = date.today()\nfor i in range(5):\n    day = today + timedelta(days=i)\n    print(f"第{i+1}天: {day.strftime('%Y-%m-%d')}")`,
            callouts: [
              { variant: 'error', label: '常见错误', content: '`timedelta` 只能和 `date/datetime` 对象相加减，不能直接和字符串日期运算，需先用 `strptime` 把字符串转成日期。' }
            ]
          },
        ],
        codeExample: `from datetime import date, timedelta\n\nd = date.today()\nprint("30 天后:", d + timedelta(days=30))\nprint("格式化:", d.strftime("%Y 年 %m 月 %d 日"))`,
        takeaways: [
          '`datetime.date.today()` 获取当前日期',
          '`timedelta(days=n)` 表示时间差，可与日期加减',
          '`strftime("%Y-%m-%d")` 把日期格式化为字符串',
          '定时脚本常用它生成带日期的文件名'
        ],
        tips: [
          '输出随运行日期变化，写脚本时直接用 `date.today()`，不要写死日期。',
          '定时备份可把日期拼进文件名，如 `backup_2026-09-26.zip`。'
        ]
      }
    },
    {
      id: 'auto_shutil',
      title: '文件复制与移动',
      stage: '自动化 > 定时任务',
      summary: '`shutil` 模块提供复制、移动、打包文件的高级操作，备份脚本常用。',
      content: {
        overview: '`os` 负责路径，而真正「复制文件、移动文件夹、打包压缩」要靠 `shutil`（shell 工具）。它是写备份脚本的核心模块：一行代码就能复制或打包整个目录。',
        sections: [
          { heading: '常用操作', text: '`shutil` 提供文件和目录级的复制、移动与打包操作。\n\n• `shutil.copy(源, 目标)`：复制单个文件。\n• `shutil.move(源, 目标)`：移动或重命名。\n• `shutil.make_archive(名字, "zip", 目录)`：把目录打包成 `zip`。\n下面的例子建一个临时目录，写入两个文件后真实打包。',
            code: `import shutil\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    src = folder / "documents"\n    src.mkdir()\n    (src / "report.txt").write_text("季度报告", encoding="utf-8")\n    (src / "notes.txt").write_text("会议记录", encoding="utf-8")\n\n    archive = shutil.make_archive(str(folder / "backup_2026"), "zip", root_dir=src)\n    print("源目录:", src)\n    print("打包产物:", Path(archive).name)\n    print("压缩包大小:", Path(archive).stat().st_size, "字节")`,
            callouts: [
              { variant: 'error', label: '注意事项', content: '`shutil.move` 到的目标路径若已有同名文件会被覆盖，移动前先确认目标无重名，避免误删原有文件。' }
            ]
          },
        ],
        codeExample: `import shutil\nimport tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as tmp:\n    folder = Path(tmp)\n    src = folder / "data.csv"\n    src.write_text("城市,销售额\\n上海,300", encoding="utf-8")\n\n    backup = folder / "backup"\n    backup.mkdir()\n    shutil.copy(src, backup)\n    print("复制完成:", [p.name for p in backup.iterdir()])`,
        takeaways: [
          '`shutil.copy` 复制单个文件',
          '`shutil.move` 移动或重命名',
          '`shutil.make_archive` 把目录打包成 `zip`',
          '备份脚本常用它完成复制与打包'
        ],
        tips: [
          '打包压缩是定时备份的常见产物。',
          '备份前先确认目标路径和文件名，避免覆盖已有备份。'
        ]
      }
    },
    {
      id: 'auto_logging',
      title: '记录日志',
      stage: '自动化 > 定时任务',
      summary: '脚本跑完后要留下记录，`logging` 模块能把运行时间和信息写进日志文件。',
      content: {
        overview: '自动化脚本常在后台无人值守地跑，出问题时只能靠日志还原现场：程序运行时把关键信息记下来。标准库 `logging` 能自动加上时间戳写进文件。',
        sections: [
          { heading: '用 print 还是 logging', text: '日志记录程序运行过程：什么时间执行了哪一步、在哪里出错，事后可以据此排查。\n\n简单脚本用 `print` 就够；需要长期后台运行时用 `logging`，它会自动记录时间、支持分级和写入文件。',
            code: `import logging\n\nlogging.basicConfig(level=logging.INFO, format="%(message)s")\n\nlogging.info("脚本开始运行")\nlogging.info("处理了 3 个文件")\nlogging.info("脚本结束")`,
            callouts: [
              { variant: 'primary', label: '核心概念', content: '临时脚本用 `print` 即可；长期后台运行、需事后排查的脚本必须用 `logging`，它自带时间戳且能写进文件。' }
            ]
          },
          {
            heading: '日志级别',
            text: '常见级别从低到高：DEBUG（调试）、INFO（普通信息）、WARNING（警告）、ERROR（错误）。设为 INFO 后，DEBUG 就不显示。',
            code: `import logging\n\nlogging.basicConfig(level=logging.WARNING, format="%(levelname)s: %(message)s")\nlogging.debug("这条不显示")\nlogging.info("这条也不显示")\nlogging.warning("磁盘空间快满了")\nlogging.error("备份失败")`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: 'level 是阈值而非开关：设为 WARNING 后 DEBUG 和 INFO 都不输出，生产环境常设 INFO 或 WARNING 控制日志量。' }
            ]
          },
        ],
        codeExample: `import logging\n\nlogging.basicConfig(level=logging.INFO, format="%(message)s")\nlogging.info("开始汇总报表")\nlogging.info("汇总完成，共 12 行数据")`,
        takeaways: [
          '`logging` 把运行信息带时间写下来，便于事后排查',
          '级别：DEBUG < INFO < WARNING < ERROR',
          'basicConfig 设置级别和格式',
          '后台无人值守脚本应写日志'
        ],
        tips: [
          '简单临时脚本用 `print` 即可，不必强行上 `logging`。',
          '真实项目里用 FileHandler 把日志同时写进文件。'
        ]
      }
    },
    {
      id: 'auto_summary',
      title: '一个自动汇总脚本',
      stage: '自动化 > 定时任务',
      summary: '把前面学的组合起来：读数据、统计、打印结果，就是一个实用的自动化脚本。',
      content: {
        overview: '这一课把文件操作、`pandas` 统计、日志串成一个完整的小脚本：自动汇总一组销售数据并打印结果。按同样的结构替换数据源，即可改造成实际工具。',
        sections: [
          { heading: '完整脚本示例', text: '这个脚本完成三件事：读取 CSV、按城市分组汇总、打印结果和日志。',
            code: `import logging\nimport tempfile\nfrom pathlib import Path\nimport pandas as pd\n\nlogging.basicConfig(level=logging.INFO, format="%(message)s")\n\nwith tempfile.TemporaryDirectory() as tmp:\n    csv_path = Path(tmp) / "sales.csv"\n    csv_path.write_text("城市,销售额\\n上海,300\\n上海,500\\n北京,200\\n北京,400", encoding="utf-8")\n    df = pd.read_csv(csv_path)\n\n    logging.info("开始汇总，共 %d 条记录", len(df))\n    summary = df.groupby("城市")["销售额"].sum()\n    for city, amount in summary.items():\n        print(f"{city}: {amount}")\n    logging.info("汇总完成")`,
            callouts: [
              { variant: 'primary', label: '核心概念', content: '实用自动化脚本常是三段式：读取数据 → 统计处理 → 输出结果。把每步封装成函数，便于复用和单独测试。' }
            ]
          },
          {
            heading: '怎么改成自己的脚本',
            text: '改造思路：\n1. 把 `csv_path` 换成实际数据文件路径。\n2. 把 `groupby` 的列换成需要统计的维度。\n3. 把结果用 `to_csv` 保存，或用 `logging` 记录。\n改完就是一个真实可用的自动化报表脚本。',
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '先用小数据文件跑通，再换成真实大文件，逐步替换降低排错难度。' }
            ]
          },
        ],
        codeExample: `import tempfile\nfrom pathlib import Path\nimport pandas as pd\n\nwith tempfile.TemporaryDirectory() as tmp:\n    csv_path = Path(tmp) / "goods.csv"\n    csv_path.write_text("商品,数量\\n笔,10\\n笔,7\\n本,5\\n本,9", encoding="utf-8")\n    df = pd.read_csv(csv_path)\n\n    print("各商品总销量:")\n    print(df.groupby("商品")["数量"].sum())`,
        takeaways: [
          '完整自动化脚本：读取 → 统计 → 输出',
          '可把示例改成读取自己的 CSV 文件',
          '`groupby` 按维度汇总，再打印或保存',
          '配 `logging` 记录运行过程，便于排查'
        ],
        tips: [
          '替换数据源和统计维度后，即可得到可用的自动化报表脚本。',
          '先在小数据上跑通，再接到真实文件上。'
        ]
      }
    },
    {
      id: 'auto_reference',
      title: '自动化常用操作速查',
      stage: '自动化 > 定时任务 > 速查',
      kind: 'reference',
      summary: '把 `pathlib`、文件读写、`shutil`、`datetime`、`logging` 的常用操作列成表备查。',
      content: {
        overview: '这一页是查阅手册，把自动化系列用到的模块和常用操作整理成表，写脚本时忘了语法直接来查。'
        ,
        sections: [
          {
            text: '路径与文件遍历：',
            table: {
              headers: ['操作', '写法', '作用'],
              rows: [
                ['拼接路径', '`Path("a")` / "b.txt"', '用 / 拼接路径，自动适配系统'],
                ['文件名', '`p.name` / `p.stem` / `p.suffix`', '完整名 / 不含后缀 / 扩展名'],
                ['父目录', '`p.parent`', '所在文件夹'],
                ['遍历目录', '`Path("dir").iterdir()`', '列出文件夹下每一项'],
                ['按后缀筛选', '`p.glob("*.txt")`', '找出所有 txt 文件']
              ]
            }
          },
          {
            text: '文件读写与系统操作：',
            table: {
              headers: ['操作', '写法', '作用'],
              rows: [
                ['写文件', '`open(f, "w", encoding="utf-8")`', '覆盖写入文本'],
                ['读文件', '`open(f, "r", encoding="utf-8")`', '读取文本'],
                ['追加', '`open(f, "a", encoding="utf-8")`', '在末尾追加'],
                ['复制文件', '`shutil.copy(源, 目标)`', '复制单个文件'],
                ['移动文件', '`shutil.move(源, 目标)`', '移动或重命名'],
                ['打包', '`shutil.make_archive(名, "zip", 目录)`', '目录打成 zip']
              ]
            }
          },
          {
            text: '时间与日志：',
            table: {
              headers: ['操作', '写法', '作用'],
              rows: [
                ['今天日期', '`date.today()`', '获取当前日期'],
                ['时间差', '`timedelta(days=7)`', '表示 7 天，可加减'],
                ['格式化', '`d.strftime("%Y-%m-%d")`', '日期转字符串'],
                ['记日志', '`logging.info("...")`', '记录普通信息'],
                ['日志配置', '`logging.basicConfig(level=...)`', '设置输出级别与格式']
              ]
            }
          }
        ]
      }
    }
  ]
};

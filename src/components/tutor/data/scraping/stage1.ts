import { TutorialStage } from '../../tutorialData';

// 爬虫和数据分析系列 · 阶段一：用 pandas 处理数据
export const spStage1: TutorialStage = {
  id: 'sp_stage1',
  title: '用 pandas 处理数据',
  icon: 'table_chart',
  topics: [
    {
      id: 'sp_what',
      title: '什么是爬虫和数据分析',
      stage: '爬虫和数据分析 > pandas 入门',
      summary: '爬虫负责从网上收集数据，数据分析负责把一堆数字变成结论。先看全貌再动手。',
      content: {
        overview: '「爬虫和数据分析」其实是两件事：爬虫（Web Spider）自动从网页上收集数据，数据分析（Data Analysis）把收集来的杂乱数据清洗、统计，最后变成能看懂的图表和结论。先建立整体认识，知道数据是怎么从网页变成结论的。',
        sections: [
          { heading: '数据分析的完整流程', text: '以全市 20 家奶茶店的价格排名为例：手动逐家打开网页记录价格耗时且容易出错，爬虫可以自动抓取价格表格；数据分析则对抓取到的价格排序、求平均、绘制柱状图，从而看出哪家最贵。\n\n一条典型的数据分析链路是：\n1. 获取数据：从网页抓取、从 CSV 文件读取，或直接录入。\n2. 清洗数据：去掉缺失值、统一格式、修正错误。\n3. 分析统计：排序、筛选、分组、求平均与汇总。\n4. 可视化：用图表呈现结果。\n本系列先学第 3 步——用 `pandas` 做统计，这也是最核心的部分。',
            callouts: [
              { variant: 'primary', label: '核心概念', content: '清洗往往占数据分析 60% 以上的时间，别只盯着统计和画图；数据不干净，结论就是错的。' }
            ],
            table: {
              headers: ['环节', '做什么', '常用工具'],
              rows: [
                ['获取数据', '从网页或文件拿到原始数据', 'requests、BeautifulSoup、`pandas.read_csv`'],
                ['清洗数据', '处理缺失、错误、格式不一的数据', 'pandas'],
                ['统计分析', '筛选、分组、聚合、排序', 'pandas、numpy'],
                ['可视化', '把数据画成图', 'matplotlib']
              ]
            }
          },
          {
            heading: '为什么用 pandas',
            text: '`pandas` 是 Python 做数据分析最常用的库，它把数据组织成类似 Excel 的表格（`DataFrame`），「按城市分组算平均」这类操作不需要手写多层循环。`pandas` 是第三方库，首次运行会提示安装。',
            code: `import pandas as pd\n\n# 用一个字典快速造一张小表，看看 pandas 长什么样\ndf = pd.DataFrame({\n    "姓名": ["小林", "小陈", "小王"],\n    "成绩": [88, 92, 75]\n})\nprint(df)`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '`DataFrame` 打印时最左列是索引（0,1,2…），不是数据；想用自己的列做索引可用 `df.set_index("列名")`。' }
            ]
          },
        ],
        codeExample: `import pandas as pd\n\ndf = pd.DataFrame({\n    "水果": ["苹果", "香蕉", "橙子"],\n    "价格": [5.5, 3.0, 4.2]\n})\nprint(df)\nprint("平均价格:", df["价格"].mean())`,
        takeaways: [
          '爬虫自动从网页收集数据，数据分析把数据变成结论',
          '分析流程：获取 → 清洗 → 统计 → 可视化',
          '`pandas` 用 `DataFrame` 表格组织数据，比手写循环简洁得多',
          '`pandas` 是第三方库，首次运行会提示安装'
        ],
        tips: [
          '不要一上来就追求写爬虫，先把 `pandas` 统计练熟，哪怕数据是自己录入的也很有价值。',
          '`pandas` 输出的表格默认带行号（最左侧的 0、1、2），那是索引，不是数据本身。'
        ]
      }
    },
    {
      id: 'sp_series',
      title: 'Series：一维数据',
      stage: '爬虫和数据分析 > pandas 入门',
      summary: '`Series` 是带标签的一列数据，相当于 Excel 里的一列，能用平均值、求和等方法统计。',
      content: {
        overview: '`pandas` 有两个核心结构：`Series`（一列）和 `DataFrame`（一张表）。先从 `Series` 学起：它是一列带名称和索引的数据，结构类似 Excel 的单列，但自带统计方法。',
        sections: [
          { heading: '创建 Series', text: 'Excel 里的一列「成绩」：88、92、75。`Series` 就是这一列，除了保存数值，还能直接计算平均分、最高分，或筛选大于 80 的值，不需要手写循环。\n\n用 `pd.Series(列表)` 创建一列数据，可用 name 参数给这一列起名。每个值左边会自动带上编号（索引），从 0 开始。',
            code: `import pandas as pd\n\nscores = pd.Series([88, 92, 75, 81], name="成绩")\nprint(scores)`,
            callouts: [
              { variant: 'primary', label: '核心概念', content: '`Series` 的索引不等于数据：它是每个值的标签，默认从 0 递增，也可以手动指定，用于按标签定位。' }
            ]
          },
          {
            heading: '常用统计方法',
            text: '`Series` 自带很多统计方法，直接点出来用：\n• `.mean()` 平均值、`.sum()` 求和\n• `.max()` / `.min()` 最大最小值\n• `.count()` 个数、`.median()` 中位数',
            code: `import pandas as pd\n\nscores = pd.Series([88, 92, 75, 81], name="成绩")\nprint("个数:", scores.count())\nprint("总分:", scores.sum())\nprint("平均分:", scores.mean())\nprint("最高分:", scores.max())`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '`.describe()` 一行输出计数、均值、标准差、最小最大值和分位数，快速摸清一列数据的分布。' }
            ]
          },
          {
            heading: '按条件筛选',
            text: '把一个判断条件放进方括号，就能筛出满足条件的值。比如 `scores[scores > 80]` 表示「只保留大于 80 的成绩」。',
            code: `import pandas as pd\n\nscores = pd.Series([88, 92, 75, 81], name="成绩")\nprint("大于 80 的成绩：")\nprint(scores[scores > 80])`,
            callouts: [
              { variant: 'error', label: '注意', content: '布尔筛选返回的是新 `Series`，不会修改原数据；要保存结果需赋值给变量。' }
            ]
          },
        ],
        codeExample: `import pandas as pd\n\nprices = pd.Series([5.5, 3.0, 4.2, 6.8], name="价格")\nprint("平均价格:", prices.mean())\nprint("最贵:", prices.max())\nprint("4 元以上：")\nprint(prices[prices > 4])`,
        takeaways: [
          '`Series` 是一维带标签的数据列，类似 Excel 的一列',
          '`pd.Series(列表, name=)` 创建',
          '`mean/sum/max/min/count/median` 等方法直接做统计',
          '`series[series > 值]` 按条件筛选数据'
        ],
        tips: [
          '打印 `Series` 时最左侧的 0、1、2 是索引，不是数据。',
          '统计方法返回的是数字，直接放进 `print(f"...")` 里格式化即可。'
        ]
      }
    },
    {
      id: 'sp_dataframe',
      title: 'DataFrame：二维表格',
      stage: '爬虫和数据分析 > pandas 入门',
      summary: '`DataFrame` 是一张完整的表，由多列 `Series` 组成，是 `pandas` 最常用的数据结构。',
      content: {
        overview: '`Series` 是一列，`DataFrame` 就是一整张表：每列有名字，每行有索引。它对应 Excel 里的一个工作表，是 `pandas` 真正处理业务数据的主力。',
        sections: [
          { heading: '创建 DataFrame', text: 'Excel 一张表：表头是姓名、年龄、成绩，下面三行数据。`DataFrame` 就是这张表，可以用代码按成绩排序，不需要手动拖动。\n\n用 `pd.DataFrame(字典)` 创建：字典的每个 `key` 是列名，对应的列表是这一列的数据。各列长度要一致。',
            code: `import pandas as pd\n\ndf = pd.DataFrame({\n    "姓名": ["小林", "小陈", "小王"],\n    "年龄": [16, 17, 16],\n    "成绩": [88, 92, 75]\n})\nprint(df)`,
            callouts: [
              { variant: 'error', label: '常见错误', content: '各列长度必须一致，否则会报 `ValueError`；数据缺失时用 `None` 或 `numpy.nan` 占位，不要靠截断对齐。' }
            ]
          },
          {
            heading: '查看基本信息',
            text: '拿到一张表先了解它：\n• `df.head(n)` 看前 n 行\n• `df.shape` 看几行几列（返回 (行数, 列数)）\n• `df.columns` 看所有列名\n• `df["列名"]` 取出某一列（得到一个 `Series`）',
            code: `import pandas as pd\n\ndf = pd.DataFrame({\n    "姓名": ["小林", "小陈", "小王"],\n    "年龄": [16, 17, 16],\n    "成绩": [88, 92, 75]\n})\nprint("表格尺寸(行,列):", df.shape)\nprint("列名:", list(df.columns))\nprint("成绩这一列的平均:", df["成绩"].mean())`,
            callouts: [
              { variant: 'tertiary', label: '最佳实践', content: '拿到陌生数据先 `df.info()` 看每列类型和非空数量，能快速发现哪些列有缺失值、类型是否正确。' }
            ]
          },
          {
            heading: '选择列与排序',
            text: '`df.sort_values("列名")` 按某列排序，默认升序，加 `ascending=False` 变降序。',
            code: `import pandas as pd\n\ndf = pd.DataFrame({\n    "姓名": ["小林", "小陈", "小王"],\n    "成绩": [88, 92, 75]\n})\nprint("按成绩从高到低：")\nprint(df.sort_values("成绩", ascending=False))`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '`sort_values` 默认返回新表不改原表；想原地排序加 `inplace=True`，或重新赋值 `df = df.sort_values(...)`。' }
            ]
          },
        ],
        codeExample: `import pandas as pd\n\ndf = pd.DataFrame({\n    "城市": ["上海", "北京", "广州"],\n    "销售额": [300, 450, 260]\n})\nprint("共", df.shape[0], "个城市")\nprint("平均销售额:", df["销售额"].mean())\nprint(df.sort_values("销售额", ascending=False))`,
        takeaways: [
          '`DataFrame` 是二维表格，对应 Excel 的一个工作表',
          '`pd.DataFrame({"列名": 列表})` 创建，各列长度一致',
          '`df.shape` 查看行列数，`df["列名"]` 取出一列 `Series`',
          '`df.sort_values("列", ascending=False)` 按列降序'
        ],
        tips: [
          '新拿到一张表，先用 `df.shape` 和 `df.head()` 看一眼结构，再动手分析。',
          '列名建议用英文或短中文，选择列时直接写 `df["列名"]`。'
        ]
      }
    },
    {
      id: 'sp_filter',
      title: '筛选数据',
      stage: '爬虫和数据分析 > pandas 入门',
      summary: '用条件表达式筛选行，多条件用 & 和 | 组合，比写循环清晰得多。',
      content: {
        overview: '分析数据时经常只要一部分行：只要成绩大于 80 的、只要某城市的。`pandas` 用条件表达式直接筛行，不用写 `for` 循环和 `if` 判断。',
        sections: [
          { heading: '单条件筛选', text: '老师在成绩表里圈出所有 80 分以上的同学。`pandas` 的做法是给出一个条件「成绩 > 80」，它自动把符合的行挑出来。\n\n把条件写在方括号里：`df[df["成绩"] > 80]`。条件会逐行判断，只保留 `True` 的行。',
            code: `import pandas as pd\n\ndf = pd.DataFrame({\n    "姓名": ["小林", "小陈", "小王", "小赵"],\n    "成绩": [88, 92, 75, 81]\n})\nprint(df[df["成绩"] > 80])`,
            callouts: [
              { variant: 'primary', label: '核心概念', content: '`df["成绩"]` > 80 生成一列布尔值，`df[布尔列]` 只保留 `True` 的行；这就是布尔索引的原理。' }
            ]
          },
          {
            heading: '多条件组合',
            text: '多个条件用 &（且）和 |（或）组合，每个条件要用圆括号包起来。\n• & 表示同时满足\n• | 表示满足其一',
            code: `import pandas as pd\n\ndf = pd.DataFrame({\n    "姓名": ["小林", "小陈", "小王", "小赵"],\n    "城市": ["上海", "北京", "上海", "北京"],\n    "成绩": [88, 92, 75, 81]\n})\n# 上海的、且成绩大于 80 的行\nprint(df[(df["城市"] == "上海") & (df["成绩"] > 80)])`,
            notes: '多条件时每个条件必须用圆括号 ( ) 包起来，否则会报错。',
            callouts: [
              { variant: 'error', label: '常见错误', content: '用 `and/or` 代替 &/| 会报 `ValueError`；`pandas` 的布尔运算必须用 &、|、~，不能用 Python 的逻辑关键字。' }
            ]
          },
        ],
        codeExample: `import pandas as pd\n\ndf = pd.DataFrame({\n    "商品": ["铅笔", "笔记本", "钢笔", "橡皮"],\n    "价格": [2.0, 8.5, 15.0, 1.5]\n})\nprint("10 元以下的商品：")\nprint(df[df["价格"] < 10])`,
        takeaways: [
          '`df[df["列"] > 条件]` 直接筛选符合条件的行',
          '多条件用 &（且）、|（或），每个条件用圆括号包裹',
          '筛选返回的还是一个 `DataFrame`，可以继续排序、统计',
          '这比手写 `for` 循环加 `if` 判断清晰得多'
        ],
        tips: [
          '条件里判断相等用 `==`，不是 `=`。',
          '筛选后想看结果就 `print` 整个 `DataFrame`，符合条件的行会显示出来。'
        ]
      }
    },
    {
      id: 'sp_groupby',
      title: '分组聚合',
      stage: '爬虫和数据分析 > pandas 入门',
      summary: '`groupby` 按某列分组，再对每组求平均、求和，一行完成「每个城市的平均销售额」。',
      content: {
        overview: '「每个城市的平均销售额是多少？」这种问题叫分组聚合：先按城市分组，再对每组的销售额求平均。`pandas` 的 `groupby` 一行代码就能完成，数据分析里用得最频繁的操作之一。',
        sections: [
          { heading: 'groupby 基本用法', text: '全班同学按小组分成几堆，老师分别算每堆的平均分。`groupby("小组")` 就是先分组，再对每组应用 `mean()`。\n\n`df.groupby("列名")["统计列"].方法()` 的读法：先按某列分组，再对指定列做聚合。',
            code: `import pandas as pd\n\ndf = pd.DataFrame({\n    "城市": ["上海", "上海", "北京", "北京", "北京"],\n    "销售额": [300, 500, 200, 400, 600]\n})\n# 按城市分组，求每个城市的销售额总和\nprint(df.groupby("城市")["销售额"].sum())`,
            callouts: [
              { variant: 'primary', label: '核心概念', content: '`groupby` 是「拆-算-合」三步：按键拆成若干组、每组独立聚合、再拼回一张表；理解这个模式，`pandas` 就算入门了。' }
            ]
          },
          {
            heading: '分组求平均与计数',
            text: '同样的写法把方法换成 `mean()` 就是平均，换成 `count()` 就是每组有几行。',
            code: `import pandas as pd\n\ndf = pd.DataFrame({\n    "城市": ["上海", "上海", "北京", "北京", "北京"],\n    "销售额": [300, 500, 200, 400, 600]\n})\nprint("每个城市平均销售额：")\nprint(df.groupby("城市")["销售额"].mean())\nprint("每个城市记录数：")\nprint(df.groupby("城市")["销售额"].count())`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '想一次算多个指标用 `.agg(["mean", "sum", "count"])`，结果是一张多列汇总表，比逐个调用清晰。' }
            ]
          },
        ],
        codeExample: `import pandas as pd\n\ndf = pd.DataFrame({\n    "班级": ["一班", "一班", "二班", "二班"],\n    "成绩": [80, 90, 70, 85]\n})\nprint("各班平均分：")\nprint(df.groupby("班级")["成绩"].mean())`,
        takeaways: [
          '`groupby("列")` 先按该列把数据分成若干组',
          '再对目标列调用 `sum/mean/count/max` 做聚合',
          '一行代码完成「每个城市/班级/类别的统计值」',
          '这是数据分析里出现频率最高的操作之一'
        ],
        tips: [
          '`groupby` 的结果索引是分组列的值（城市名、班级名），最左侧那一列。',
          '想同时看好几个聚合指标，可换成 `.agg(["mean", "sum"])`。'
        ]
      }
    },
    {
      id: 'sp_csv',
      title: '读取与保存 CSV',
      stage: '爬虫和数据分析 > pandas 入门',
      summary: 'CSV 是最常见的表格交换格式，`pandas` 用 `read_csv` 和 `to_csv` 一行读写。',
      content: {
        overview: 'CSV（逗号分隔值）是一种纯文本表格文件，Excel、网页导出的数据几乎都是它。`pandas` 能把 CSV 直接读成 `DataFrame`，也能把处理好的表存成 CSV。下面了解它的结构和读写方式。',
        sections: [
          { heading: 'CSV 长什么样', text: 'CSV 文件用纯文本存表格：第一行是表头，每行用逗号分隔各列。用记事本打开就能看到它长什么样，Excel 也能直接打开。\n\n下面是一个 CSV 的内容，逗号分隔列，换行分隔行：',
            code: `data = "姓名,年龄,成绩\\n小林,16,88\\n小陈,17,92\\n小王,16,75"\nprint(data)`,
            callouts: [
              { variant: 'secondary', label: '补充说明', content: 'CSV 的分隔符不一定是逗号，TSV 用制表符、有的用分号；`read_csv` 有 `sep` 参数可指定。' }
            ]
          },
          {
            heading: '读取 CSV 文件',
            text: '`pandas` 用 `pd.read_csv("文件路径")` 把 CSV 读成 `DataFrame`。下面的例子把一份 CSV 写进临时文件，再读出来。',
            code: `import tempfile\nfrom pathlib import Path\nimport pandas as pd\n\nwith tempfile.TemporaryDirectory() as tmp:\n    path = Path(tmp) / "students.csv"\n    path.write_text("姓名,年龄,成绩\\n小林,16,88\\n小陈,17,92\\n小王,16,75", encoding="utf-8")\n\n    df = pd.read_csv(path)\n    print(df)\n    print("平均分:", df["成绩"].mean())`,
            callouts: [
              { variant: 'error', label: '常见错误', content: '读取中文 CSV 报错时加 `encoding="utf-8"` 或 "gbk"；Windows 下 Excel 导出的文件常是 GBK 编码。' }
            ]
          },
        ],
        codeExample: `import tempfile\nfrom pathlib import Path\nimport pandas as pd\n\nwith tempfile.TemporaryDirectory() as tmp:\n    path = Path(tmp) / "sales.csv"\n    path.write_text("城市,销售额\\n上海,300\\n北京,450\\n广州,260", encoding="utf-8")\n\n    df = pd.read_csv(path)\n    print(df)\n    print("平均销售额:", df["销售额"].mean())`,
        takeaways: [
          'CSV 是逗号分隔的纯文本表格，跨软件通用',
          '`pd.read_csv(path)` 把 CSV 读成 `DataFrame`',
          '`df.to_csv(path)` 把表格存成 CSV',
          '读文件时注意编码，中文 CSV 常用 utf-8 或 gbk'
        ],
        tips: [
          '从网上下载的 CSV 常有表头缺失或编码问题，先用记事本打开看一眼内容。',
          '保存时用 `index=False` 可以避免把行号写进 CSV。'
        ]
      }
    }
  ]
};

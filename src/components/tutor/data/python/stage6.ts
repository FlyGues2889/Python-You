import { TutorialStage } from '../../tutorialData';

export const stage6: TutorialStage = {

  id: 'stage6',
  title: 'Python 数据可视化',
  icon: 'analytics',
  subcategories: [
    {
      id: 'matplotlib_sub',
      title: 'Python Matplotlib',
      topics: [
        {
          id: 'p6_mpl_intro',
          title: 'Matplotlib 概览',
          stage: 'Python 数据可视化 > Python Matplotlib',
          summary: 'Matplotlib 是 Python 最常用的绘图库，用函数调用把数据转换为折线图、柱状图等图表。',
          content: {
            overview: 'Matplotlib 是 Python 最常用的绘图库，能把数据画成折线图、柱状图、饼图等。绘图过程不需要了解底层图形学，通过函数调用即可把数据转换为图形。',
            sections: [
              { heading: 'Matplotlib 核心优势', text: '记录一周每天的气温后，折线图能直接呈现变化趋势：哪一天升温、哪一天降温。Matplotlib 负责把数据转换为图形。\n\n1. 图表类型丰富：支持折线图、散点图、柱状图、饼图、直方图、等高线图、3D 图等几十种图表\n2. 精细可控：可针对标题、坐标轴、图例、网格、颜色进行像素级微调\n3. 生态兼容：天然适配 NumPy 数组与 Pandas `DataFrame` 数据源',
                code: `# Figure 与 Axes 面向对象初始化\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nprint("创建 Figure 画布与 Axes 坐标系:", type(fig), type(ax))`,
                notes: 'Matplotlib 图表会在输出终端里生成并显示；保存图片用 `plt.savefig()`。'
              },
              {
                heading: '四层架构模型',
                text: 'Matplotlib 采用分层设计，从下到上依次为：\n1. Figure：最外层画布，整个图片窗口\n2. Axes：坐标系/子图，一个 Figure 可以有多个 Axes\n3. Axis：坐标轴，控制刻度、标签、范围\n4. Artist：所有可见元素，如线条、文字、图例',
                table: {
                  headers: ['层级', '名称', '作用'],
                  rows: [
                    ['Figure', '画布', '最顶层容器，承载所有子图'],
                    ['Axes', '坐标系/子图', '绘图区域，一个图对应一个 Axes'],
                    ['Axis', '坐标轴', '控制刻度、标签、范围'],
                    ['Artist', '绘图元素', '线条、文字、图例等所有可见元素']
                  ]
                }
              },
              {
                heading: '两种绘图接口',
                text: '• `pyplot` 状态机接口：`plt.plot()` 这种写法，类似 MATLAB，简单易用，适合快速绘图\n• 面向对象接口：`fig, ax = plt.subplots()` 后用 ax 绘图，更灵活，适合复杂图表\n入门阶段推荐从 `pyplot` 开始，熟悉后转向面向对象接口。'
              },
            ],
            codeExample: `import matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4]\ny = [1, 4, 9, 16]\nplt.plot(x, y, marker="o")\nplt.title("平方数增长")\nplt.xlabel("n")\nplt.ylabel("n²")\nprint("已绘制 4 个数据点的折线图")`,
            tips: [
              '掌握 Matplotlib 是进行数据科学与 AI 可视化分析的核心基础。',
              '中文显示需要额外配置字体，否则会显示为方框。'
            ]
          }
        },
        {
          id: 'p6_mpl_start',
          title: 'Matplotlib 绘图',
          stage: 'Python 数据可视化 > Python Matplotlib',
          summary: '用 `pyplot` 一步步画图：准备数据、画图、加标注、显示。',
          content: {
            overview: '用 Matplotlib 画图通常按四步进行：准备数据、调用绘图函数、添加标题和坐标说明、显示或保存。常用图表都遵循这一流程。',
            sections: [
              { heading: '核心绘图 API', text: '画成绩对比：`x = ["语文", "数学", "英语"]`，`y = [85, 92, 78]`，`plt.bar(x, y)` 一根柱子一门课，再加 `plt.title("期末成绩")`，一张柱状图就完成了。\n\n• `plt.plot(x, y, label=...)`：绘制折线图\n• `plt.scatter(x, y, color=...)`：绘制散点图\n• `plt.title()`：设置图表标题\n• `plt.xlabel()` / `plt.ylabel()`：设置坐标轴标签\n• `plt.legend()`：显示图例\n• `plt.grid(True)`：显示网格\n• `plt.show()`：显示图表',
                code: `import matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4, 5, 6]\ny1 = [2, 4, 9, 16, 25, 36]\ny2 = [1, 3, 6, 10, 15, 21]\n\nplt.plot(x, y1, label="平方")\nplt.plot(x, y2, label="累加")\nplt.title("两条序列对比")\nplt.xlabel("x")\nplt.ylabel("y")\nplt.legend()\nplt.grid(True)\nprint("已绘制折线、标题、坐标轴标签、图例与网格")`
              },
              {
                heading: '样式自定义',
                text: '折线图常用样式参数：\n• color：颜色（英文名称或十六进制）\n• linestyle：线型（- 实线、-- 虚线、: 点线）\n• linewidth：线宽\n• marker：数据点标记（o 圆点、s 方块、^ 三角）\n• markersize：标记大小',
                code: `import matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4, 5, 6]\ny1 = [2, 4, 9, 16, 25, 36]\ny2 = [1, 3, 6, 10, 15, 21]\n\nplt.plot(x, y1, color="red", linestyle="--", marker="o", label="平方")\nplt.plot(x, y2, color="blue", linestyle="-", marker="s", label="累加")\nplt.legend()\nplt.grid(True, alpha=0.3)\nprint("红色虚线圆点 = 平方，蓝色实线方块 = 累加")`
              },
              {
                heading: '完整绘图流程',
                text: '标准绘图步骤：\n1. 准备数据（通常是列表或 NumPy 数组）\n2. 创建画布与子图\n3. 调用绘图函数绘制图形\n4. 设置标题、标签、图例、网格等装饰\n5. 显示或保存图表'
              },
            ],
            codeExample: `import matplotlib.pyplot as plt\n\nx_vals = [i for i in range(10)]\ny_vals = [x ** 2 for x in x_vals]\nplt.plot(x_vals, y_vals)\nplt.title("y = x²")\nprint("已绘制", len(x_vals), "个点")`,
            tips: [
              '可以在侧边栏【包管理器】中实时管理科学计算环境相关的各种扩展库。',
              '保存图片推荐用 `plt.savefig()`，分辨率更高。'
            ]
          }
        },
        {
          id: 'p6_mpl_charts',
          title: '更多常用图表',
          stage: 'Python 数据可视化 > Python Matplotlib',
          summary: '饼图看占比、直方图看分布、横向条形图和箱线图的画法。',
          content: {
            overview: '折线图和柱状图只是起点。分析数据时还常需要：看各部分占整体多少用饼图，看数据落在哪些区间用直方图，看类别排名用横向条形图，看数据离散程度和异常值用箱线图。这一节把这四种图一次讲清。',
            sections: [
              { heading: 'plt.pie() 饼图：看占比', text: '饼图适合展示「各部分占整体的比例」，比如一个月开支里吃饭、交通、娱乐各占多少。传入一组数值，Matplotlib 会自动算出每块的百分比并画成扇形。常用参数：labels 给每块加名字，autopct 自动在扇形里显示百分比（`%1.1f%%` 表示保留一位小数），startangle 让饼图从指定角度开始画。\n\n注意：类别超过五六块时饼图会挤成一团，这时应改用柱状图。',
                code: `# 饼图示例：五类支出占比（运行后图形显示在下方输出终端）\nimport matplotlib.pyplot as plt\nlabels = ['吃饭', '交通', '娱乐', '学习', '其他']\nsizes = [1200, 400, 600, 500, 300]\nplt.pie(sizes, labels=labels, autopct='%1.1f%%', startangle=90)\nplt.title('每月支出构成')\ntotal = sum(sizes)\nfor name, amount in zip(labels, sizes):\n    print(f'{name}: {amount} 元，占比 {amount / total * 100:.1f}%')`
              },
              { heading: 'plt.hist() 直方图：看分布', text: '直方图和柱状图外观接近，但含义不同：柱状图比较几个类别各自的数值，直方图把一列连续数据按区间「分桶」，统计每个桶里落了多少个数据点，用来观察数据整体分布——集中在哪、有没有长尾。传入一个一维数组，再用 bins 指定分成几个区间即可。',
                code: `# 直方图示例：全班考试分数分布（运行后图形显示在下方输出终端）\nimport matplotlib.pyplot as plt\nscores = [55, 62, 70, 72, 75, 78, 80, 82, 85, 88, 90, 92, 95, 98]\nplt.hist(scores, bins=5, edgecolor='black')\nplt.title('考试分数分布')\nprint('共', len(scores), '个分数；最低', min(scores), '最高', max(scores))\nprint('60 分以下:', sum(1 for s in scores if s < 60))\nprint('60 到 80 分:', sum(1 for s in scores if 60 <= s < 80))\nprint('80 分以上:', sum(1 for s in scores if s >= 80))`
              },
              { heading: 'plt.barh() 横向条形图', text: '`plt.bar()` 画竖条，`plt.barh()` 画横条。当类别名字很长（比如课程全名、国家名）时，横条不会互相挤压，标签更好读。参数几乎和 bar 一样，只是 x 和 y 的方向对调。',
                code: `# 横向条形图：五门课平均分（运行后图形显示在下方输出终端）\nimport matplotlib.pyplot as plt\ncourses = ['Python', '数据结构', '线性代数', '大学英语', '体育']\nscores = [88, 82, 75, 90, 95]\nplt.barh(courses, scores)\nplt.title('各科平均分')\nfor c, s in sorted(zip(courses, scores), key=lambda p: p[1]):\n    print(f'{c}: {s}')`
              },
              { heading: 'plt.boxplot() 箱线图：看离散与异常值', text: '箱线图用一条「箱子」加两根「须」概括一组数据：箱子中间的线是中位数，箱子上下沿是第 25 和第 75 百分位，须延伸到正常范围两端，须外单独画出来的点就是异常值（离群点）。对比多组数据的离散程度时特别有用，比如两个班的成绩分布。',
                code: `# 箱线图示例：两个班的成绩（运行后图形显示在下方输出终端）\nimport matplotlib.pyplot as plt\nclass_a = [70, 72, 75, 78, 80, 82, 85, 88, 90]\nclass_b = [55, 65, 78, 80, 82, 85, 88, 95, 100]\nplt.boxplot([class_a, class_b])
plt.xticks([1, 2], ['A班', 'B班'])\nplt.title('两个班成绩箱线图')\nimport statistics as st\nfor name, data in [('A班', class_a), ('B班', class_b)]:\n    print(name, '中位数:', st.median(data), '总体标准差:', round(st.pstdev(data), 1))`
              },
            ],
            codeExample: `# 四种图的调用形式汇总（每张图前先 plt.figure() 另起一张，运行后依次显示在输出终端）\nimport matplotlib.pyplot as plt\nplt.figure()\nplt.pie([3, 5, 2], labels=['甲', '乙', '丙'], autopct='%1.1f%%')\nplt.figure()\nplt.hist([1, 2, 2, 3, 3, 3, 4, 4, 5], bins=5)\nplt.figure()\nplt.barh(['A', 'B', 'C'], [10, 25, 15])\nplt.figure()\nplt.boxplot([[1, 2, 3, 4, 5], [2, 3, 4, 5, 20]])\nprint('占比用 pie，分布用 hist，长标签排名用 barh，比离散和异常值用 boxplot。')`,
            tips: [
              '占比用 pie，分布用 hist，长标签排名用 barh，比离散和异常值用 boxplot。',
              '类别太多时饼图会挤成一团，改用柱状图更清楚。'
            ]
          }
        },
        {
          id: 'p6_mpl_ticks',
          title: '刻度与坐标范围',
          stage: 'Python 数据可视化 > Python Matplotlib',
          summary: '自己控制坐标轴上的刻度位置和显示范围。',
          content: {
            overview: 'Matplotlib 会自动给坐标轴打刻度，但自动刻度不一定合心意：想在 x 轴每个整数处都标字、想让 y 轴从 0 开始、想放大某一段区间，都需要手动设置刻度和范围。',
            sections: [
              { heading: 'plt.xticks() / plt.yticks() 改刻度', text: '`xticks(ticks, labels)` 接收两个参数：ticks 是刻度放在哪些位置，labels 是每个位置上显示的文字。只传一个参数时，只改位置不改文字。画柱状图时经常用它把横排标签旋转一下，避免名字互相压住，传 `rotation=45` 即可。',
                code: `# 控制 x 轴刻度（运行后图形显示在下方输出终端）\nimport matplotlib.pyplot as plt\nyears = [2019, 2020, 2021, 2022, 2023]\nsales = [100, 130, 180, 160, 220]\nplt.plot(years, sales, marker='o')\nplt.xticks([2019, 2020, 2021, 2022, 2023], ['一九年', '二零年', '二一年', '二二年', '二三年'])\nfor y, s in zip(years, sales):\n    print(y, '年销售额:', s)`
              },
              { heading: 'plt.xlim() / plt.ylim() 改范围', text: '默认坐标范围贴着数据边缘，柱子底部被截断，长度比例会失真。用 `plt.ylim(0, 最大值)` 把纵轴下限设成 0，柱子长度才能真实反映数值差距。`plt.xlim(左, 右)` 同理控制横轴范围；只设一端可写 `plt.ylim(bottom=0)`。',
                code: `# 让纵轴从 0 开始，柱子高度才真实（运行后图形显示在下方输出终端）\nimport matplotlib.pyplot as plt\ncats = ['甲', '乙', '丙']\nvals = [90, 95, 93]\nplt.bar(cats, vals)\nplt.ylim(0, 100)\nprint('原始数据:', vals)\nprint('若纵轴从 80 开始，会夸大 90 和 95 的差距；从 0 开始才如实反映。')`
              },
            ],
            codeExample: `import matplotlib.pyplot as plt\n\nplt.plot([1, 2, 3, 4], [10, 20, 15, 30])\nplt.xticks([1, 2, 3, 4], ["一", "二", "三", "四"])\nplt.xlim(0.5, 4.5)\nplt.ylim(0, 35)\nprint("xticks 改刻度文字，xlim / ylim 改坐标范围")`,
            tips: [
              '比较柱子高低时，纵轴务必从 0 开始，否则会夸大数值差异。',
              '类别名太长就用 `plt.xticks(rotation=45)` 把标签斜过来。'
            ]
          }
        },
        {
          id: 'p6_mpl_canvas',
          title: '画布与子图',
          stage: 'Python 数据可视化 > Python Matplotlib',
          summary: '用 figure 控制画布大小，用 subplot 在一张图里摆多个小图。',
          content: {
            overview: '默认画布大小不一定合适：图太小字看不清，图太宽又留白太多。想把折线图和柱状图并排放在一张图里做对比，就需要 subplot。这一节讲怎么手动建画布、怎么用网格布局放子图。',
            sections: [
              { heading: 'plt.figure(figsize=...) 建画布', text: '`figsize=(宽, 高)` 以英寸为单位，在绘图函数之前调用，决定整张图的宽高比。同时可以传 dpi 参数（每英寸像素数）控制清晰度。日常教学幻灯片使用 `figsize=(8, 5)` 左右即可。',
                code: `# 先建画布再画图（运行后图形显示在下方输出终端）\nimport matplotlib.pyplot as plt\nplt.figure(figsize=(8, 5), dpi=100)\nplt.plot([1, 2, 3], [1, 4, 9])\nplt.title('自定义画布尺寸')\nprint('figsize=(8, 5) 表示宽 8 英寸、高 5 英寸；dpi 越大越清晰。')`
              },
              { heading: 'plt.subplot() 单子图布局', text: '`subplot(行数, 列数, 序号)` 把画布切成一个网格，然后在指定格子里画图。序号从 1 开始、从左到右、从上到下数。比如 `subplot(2, 1, 1)` 表示两行一列、画在上面那格；紧接着再调用 `subplot(2, 1, 2)` 就在下面那格继续画。它和 `plt.subplots()` 的区别是：subplot 一次只拿到一个 Axes，适合顺序逐格画；subplots 一次把所有 Axes 都建好。',
                code: `# 上下两张子图（运行后图形显示在下方输出终端）\nimport matplotlib.pyplot as plt\nplt.figure(figsize=(6, 6))\nplt.subplot(2, 1, 1)\nplt.plot([1, 2, 3], [1, 4, 9])\nplt.title('上方折线')\nplt.subplot(2, 1, 2)\nplt.bar(['A', 'B', 'C'], [3, 7, 5])\nplt.title('下方柱状')\nprint('2 行 1 列：先画第 1 格，再 subplot(2, 1, 2) 画第 2 格。')`
              },
              { heading: 'plt.savefig() 保存图片', text: '用 savefig 把图存成文件。两个常用参数：`dpi=150` 让导出的图更清晰（论文、汇报用）；`bbox_inches="tight"` 自动裁掉图四周多余的白边，否则标题或标签常被切掉。注意：必须在 `plt.show()` 之前调用 savefig，否则存出来是空白图。',
                code: `import matplotlib.pyplot as plt\nfrom pathlib import Path\n\nplt.plot([1, 2, 3], [1, 2, 3])\nplt.title("示例")\nplt.savefig("chart.png", dpi=150, bbox_inches="tight")\nprint("已保存 chart.png，大小:", Path("chart.png").stat().st_size, "字节")`
              },
            ],
            codeExample: `import matplotlib.pyplot as plt\n\nplt.figure(figsize=(8, 6))\nplt.subplot(1, 2, 1)\nplt.plot([1, 2, 3], [1, 4, 9])\nplt.title("折线")\nplt.subplot(1, 2, 2)\nplt.bar(["a", "b"], [3, 5])\nplt.title("柱状")\nplt.tight_layout()\nprint("1 行 2 列：左折线、右柱状")`,
            tips: [
              'subplot 的序号从 1 开始，不是从 0 开始。',
              'savefig 一定要放在 show 之前，否则保存到的是空图。'
            ]
          }
        },
        {
          id: 'p6_mpl_chinese',
          title: '中文乱码问题',
          stage: 'Python 数据可视化 > Python Matplotlib',
          summary: '配置字体后解决标题和坐标标签的中文方框问题。',
          content: {
            overview: '初学 Matplotlib 时最常见的问题：标题、坐标标签里写中文，结果图上全变成一个个方框。这不是代码写错了，而是 Matplotlib 默认字体不支持中文。开头加两行 rcParams 配置即可解决。',
            sections: [
              { heading: '为什么会乱码', text: 'Matplotlib 默认使用 DejaVu Sans 这类英文字体，字库里没有中文字形，遇到中文就画成方框。`axes.unicode_minus` 是另一个相关开关：负号在某些中文字体下会显示成方框，需要单独关掉。'
              },
              { heading: '两行配置', text: '在导入 `pyplot` 之后、画图之前，设置 `plt.rcParams["font.sans-serif"]` 与 `plt.rcParams["axes.unicode_minus"]` 两行配置即可。\n\n`font.sans-serif` 可以按优先级列出多个字体，Matplotlib 会依次查找当前系统里可用的那个。Windows 常用 "Microsoft YaHei"、"SimHei"，macOS 常用 "PingFang SC"，应用内置环境自带 "HarmonyOS Sans SC"。',
                code: `import matplotlib.pyplot as plt\nfrom matplotlib import font_manager\n\nnames = {font.name for font in font_manager.fontManager.ttflist}\nfor candidate in ("Microsoft YaHei", "SimHei", "HarmonyOS Sans SC", "Noto Sans CJK SC", "PingFang SC"):\n    if candidate in names:\n        plt.rcParams["font.sans-serif"] = [candidate]\n        print("使用中文字体:", candidate)\n        break\nelse:\n    print("没有找到可用中文字体")\nplt.rcParams["axes.unicode_minus"] = False\n\nplt.plot([1, 2, 3], [90, 85, 88])\nplt.title("期末成绩")\nplt.xlabel("科目")\nprint("标题与坐标标签里的中文会按上面的字体渲染")`
              },
            ],
            codeExample: `import matplotlib.pyplot as plt\n\nplt.rcParams["font.sans-serif"] = ["Microsoft YaHei", "SimHei", "HarmonyOS Sans SC", "PingFang SC"]\nplt.rcParams["axes.unicode_minus"] = False\n\nplt.plot([1, 2, 3], [-1, 0, 1])\nplt.title("中文标题示例")\nprint("负号与中文标题都已正常设置")`,
            tips: [
              '这两行要放在所有绘图调用之前，否则已经画好的图不会自动重绘。',
              '负号变方框是 `axes.unicode_minus` 没关，和中文字体是两个独立问题。'
            ]
          }
        },
        {
          id: 'p6_seaborn',
          title: 'Seaborn 概览',
          stage: 'Python 数据可视化 > Python Matplotlib',
          summary: '基于 Matplotlib 的统计绘图库，提供更简洁的接口和默认样式。',
          content: {
            overview: 'Seaborn 是基于 Matplotlib 的更高层绘图库，专门用于统计图表：一行代码即可画出带置信区间的回归线、分组箱线图、热力图，默认配色和样式比裸 Matplotlib 更精致。它不替代 Matplotlib，而是在其之上提供默认样式和快捷接口，画完仍然可以用 `plt.title()`、`plt.savefig()` 继续调整。',
            sections: [
              { heading: '什么时候用 Seaborn', text: '数据探索阶段需要快速看出分组差异或相关关系时，Seaborn 比手写 Matplotlib 省代码。它直接接收 Pandas `DataFrame`，把列名传给 x、y 参数就能画图。安装：`pip install seaborn`。',
                code: `import matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\n\ndf = pd.DataFrame({\n    "科目": ["语文", "数学", "英语"] * 2,\n    "分数": [85, 92, 78, 88, 95, 82],\n    "班级": ["一班"] * 3 + ["二班"] * 3,\n})\n\nsns.barplot(x="科目", y="分数", hue="班级", data=df)\nplt.title("分组柱状图")\nprint("Seaborn 已绘制分组柱状图")`
              },
            ],
            codeExample: `import matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\n\ndf = pd.DataFrame({"科目": ["语文", "数学", "英语"], "分数": [85, 92, 78]})\nsns.barplot(x="科目", y="分数", data=df)\nplt.title("各科成绩")\nprint("seaborn 默认样式更简洁")`,
            tips: [
              'Seaborn 依赖 Matplotlib，掌握本节的 plt 写法后再使用 Seaborn 更顺畅。'
            ]
          }
        }
      ]
    }
  ]
};

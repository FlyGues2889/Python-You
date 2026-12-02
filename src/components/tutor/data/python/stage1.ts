import { TutorialStage } from '../../tutorialData';

export const stage1: TutorialStage = {

  id: 'stage1',
  title: 'Python 基础语法',
  icon: 'auto_stories',
  topics: [
    {
      id: 'p1_home',
      title: '教程导览',
      stage: 'Python 基础语法',
      summary: '教程的阶段划分、学习顺序与示例运行方式。',
      content: {
        overview: '本教程以 Python 3 为基准，面向没有编程基础的读者，内容按语法、容器、控制流、函数与对象、标准库、数据可视化六个阶段组织。每一节包含概念说明、语法规则、可运行示例和常见错误，建议按顺序学习，并在编辑器中修改示例、观察输出变化。',
        sections: [
          {
            heading: '教程结构与学习路径',
            text: '六个阶段按知识依赖关系排列。前一阶段的内容会在后一阶段反复使用，跳过基础部分容易在后续示例中遇到无法理解的语法。',
            table: {
              headers: ['阶段', '主要内容', '学习目标'],
              rows: [
                ['阶段 1 基础语法', '解释器、变量、数据类型、字符串、运算符', '能读懂并编写简单的顺序执行程序'],
                ['阶段 2 容器', '列表、元组、集合、字典及常用操作', '能组织、查找和批量处理数据'],
                ['阶段 3 控制流', '条件判断、循环、输入输出、格式化', '能编写带分支和重复逻辑的完整脚本'],
                ['阶段 4 函数与对象', '函数、作用域、类、继承、迭代器', '能封装代码并设计简单的对象模型'],
                ['阶段 5 标准库', '模块、文件、异常、日期、正则、JSON、pip', '能使用官方模块解决实际问题'],
                ['阶段 6 数据可视化', 'Matplotlib 与 Seaborn 基础', '能把数据绘制成常见统计图表']
              ]
            }
          },
          {
            heading: '示例与运行方式',
            text: '教程中的代码块都可以载入编辑器运行。示例默认使用 Python 3 语法，包括 `print()` 函数、`f-string` 格式化和真正的除法。运行结果会显示在终端面板；出现报错时，先阅读异常类型和最后一行提示，再定位到对应代码行。\n\n阅读示例时建议先预测输出，再运行核对。修改参数、替换数据、故意制造错误，都是理解语法规则的有效方式。',
            code: `# 第一个可运行示例
language = "Python"
version = 3
print(f"{language} {version} 教程")
print("1 + 2 =", 1 + 2)`
          },
          {
            heading: '运行环境说明',
            text: '桌面端优先使用本机安装的 CPython 解释器；本机没有可用解释器时，会切换到内置的 WebAssembly 版本。两种方式都执行真实的 Python 代码，标准库的大部分功能可用。涉及本地文件、网络端口或图形界面的示例，需要本机解释器才能完整运行，教程会在相应位置说明限制。',
            callouts: [
              {
                variant: 'primary',
                label: '版本约定',
                content: '教程只讲解 Python 3。Python 2 已于 2020 年停止维护，旧教程中的 `print` 语句、`raw_input`、xrange 等写法不再适用。'
              }
            ]
          }
        ],
        codeExample: `import sys
import platform

print("解释器实现:", sys.implementation.name)
print("Python 版本:", sys.version.split()[0])
print("操作系统:", platform.system(), platform.machine())`,
        takeaways: [
          '教程按六个阶段组织，后一阶段依赖前一阶段的知识',
          '示例使用 Python 3 语法，可直接在编辑器中运行',
          '报错信息中的异常类型和行号是定位问题的首要线索',
          '修改示例并观察输出变化，比只阅读代码更容易形成记忆'
        ],
        tips: [
          '首次学习不必追求记住全部方法，先掌握语法结构和常用操作。',
          '遇到不理解的输出，可以在代码中插入 `print()` 打印中间变量。'
        ]
      }
    },
    {
      id: 'p1_intro',
      title: '认识 Python',
      stage: 'Python 基础语法',
      summary: 'Python 的语言定位、设计原则、应用领域与版本差异。',
      content: {
        overview: 'Python 是一种解释型、面向对象、动态类型的通用编程语言，由 Guido van Rossum 于 1989 年开始设计，1991 年首次发布。语言设计强调可读性和简洁性，语法接近自然语言，既适合作为编程入门语言，也广泛用于数据分析、人工智能、Web 开发、自动化运维等领域。',
        sections: [
          {
            heading: '语言定位与执行方式',
            text: 'Python 源代码由解释器读取，先编译为字节码，再由虚拟机逐条执行。这个过程对使用者是透明的，修改代码后可以直接重新运行，不需要单独的执行编译步骤。与 C、C++ 等编译型语言相比，Python 的开发周期更短，跨平台性更好，但运行速度通常较慢；计算密集的场景可以把关键部分交给用 C 或 Rust 编写的扩展模块。',
            table: {
              headers: ['对比项', '解释型语言', '编译型语言'],
              rows: [
                ['执行方式', '解释器逐条翻译并执行', '一次性编译为机器码后执行'],
                ['开发调试', '修改后立即运行，反馈快', '需要重新编译，周期较长'],
                ['运行速度', '相对较慢', '通常更快'],
                ['跨平台', '同一份源码可在多个平台运行', '通常需要针对平台分别编译'],
                ['典型语言', 'Python、JavaScript', 'C、C++、Rust']
              ]
            }
          },
          {
            heading: '设计原则与 Pythonic 风格',
            text: 'Python 的设计准则记录在 PEP 20《Python 之禅》中，执行 `import this` 可以查看完整条文。核心思想包括：优美优于丑陋，明确优于隐晦，简单优于复杂，可读性很重要。社区把符合这些原则的写法称为 Pythonic，例如用缩进表达代码块、用 `for` 遍历序列、用 `with` 管理资源，而不是手动模拟其他语言的写法。',
            code: `import this`,
            callouts: [
              {
                variant: 'primary',
                label: 'PEP 20',
                content: 'PEP 是 Python Enhancement Proposal 的缩写，即 Python 增强提案。PEP 20 是设计哲学，PEP 8 是代码风格指南，两者共同影响 Python 的日常写法。'
              }
            ]
          },
          {
            heading: '主要应用领域',
            text: 'Python 的第三方库生态覆盖了大多数常见开发需求。初学阶段不必同时接触所有方向，掌握语言基础后，再按兴趣选择一两个领域深入。',
            table: {
              headers: ['领域', '典型用途', '常用库'],
              rows: [
                ['数据分析', '数据清洗、统计、可视化', 'NumPy、pandas、Matplotlib'],
                ['人工智能', '机器学习、深度学习、自然语言处理', 'PyTorch、TensorFlow、scikit-learn'],
                ['Web 开发', '网站后端、接口服务、管理系统', 'Django、Flask、FastAPI'],
                ['自动化', '文件处理、批量任务、系统脚本', 'pathlib、os、subprocess'],
                ['网络爬虫', '网页抓取、数据采集', 'requests、BeautifulSoup、Scrapy'],
                ['科学计算', '数值模拟、符号计算、工程计算', 'SciPy、SymPy、Numba']
              ]
            }
          },
          {
            heading: '版本与兼容性',
            text: 'Python 2 与 Python 3 在字符串、整数除法、`print` 语句等方面存在不兼容的差异。Python 2 已于 2020 年 1 月 1 日停止官方维护，新项目应直接使用 Python 3。网络上仍有大量 Python 2 时代的教程，阅读时需要特别留意 `print` 语句、`raw_input`、xrange、`dict.has_key` 等旧写法，这些代码在现代解释器中无法运行或行为不同。',
            table: {
              headers: ['主题', 'Python 2 写法', 'Python 3 写法'],
              rows: [
                ['输出', 'print "hello"', '`print("hello")`'],
                ['输入', '`raw_input()`', '`input()`'],
                ['整数除法', '5 / 2 结果为 2', '5 / 2 结果为 2.5，整除用 5 // 2'],
                ['范围对象', '`xrange(10)`', '`range(10)`'],
                ['字符串', 'str 为字节串，unicode 单独存在', 'str 为 Unicode 文本，bytes 单独存在']
              ]
            },
            callouts: [
              {
                variant: 'error',
                label: '注意',
                content: '旧教程中的示例不能直接复制运行。判断一段代码是否适用于 Python 3，可以先看是否使用 `print` 语句、`raw_input`、xrange 或 `has_key`。'
              }
            ]
          }
        ],
        codeExample: `import sys
import platform

print("解释器:", sys.implementation.name)
print("版本:", sys.version.split()[0])
print("平台:", platform.system(), platform.release())
print("整数除法 5 / 2 =", 5 / 2)
print("整除 5 // 2 =", 5 // 2)`,
        takeaways: [
          'Python 是解释型、动态类型、面向对象的通用语言',
          '语法强调可读性，适合入门，也适合数据分析、Web、自动化等领域',
          'Python 2 已停止维护，新代码应使用 Python 3',
          '旧教程中的 `print` 语句、`raw_input`、xrange 等写法需要转换'
        ],
        tips: [
          '执行 `import this` 可以阅读《Python 之禅》全文。',
          '阅读第三方教程时先确认目标版本，避免照搬 Python 2 代码。'
        ]
      }
    },
    {
      id: 'p1_setup',
      title: '第一个程序',
      stage: 'Python 基础语法',
      summary: '解释器执行流程、第一个程序与常见启动错误。',
      content: {
        overview: '编写 Python 程序需要一个解释器和一个保存代码的文件。Python You 已内置解释器，打开编辑器即可编写和运行代码，不需要单独安装环境。本节说明解释器如何执行代码、第一个程序的结构，以及交互式与脚本式两种运行方式的区别。',
        sections: [
          {
            heading: '解释器与执行流程',
            text: 'Python 程序以 `.py` 文件保存，运行时由解释器读取源码，经过词法分析、语法分析生成抽象语法树，再编译为字节码，最后由 Python 虚拟机执行。字节码可能缓存为 `__pycache__` 目录下的 `.pyc` 文件，以加快后续加载。理解这条链路有助于解释两类常见现象：语法错误在运行前就会被发现，而名称错误、类型错误只有在执行到对应语句时才会出现。',
            table: {
              headers: ['阶段', '处理内容', '典型错误'],
              rows: [
                ['词法与语法分析', '检查括号、引号、缩进、语句结构', 'SyntaxError、IndentationError'],
                ['编译为字节码', '生成虚拟机指令', '通常不直接暴露给使用者'],
                ['执行字节码', '按顺序执行语句、创建对象、调用函数', 'NameError、TypeError、ValueError'],
                ['输出结果', '写入标准输出或标准错误', '由终端面板显示']
              ]
            }
          },
          {
            heading: '第一个程序',
            text: '新建一个 `.py` 文件，写入下面三行代码并运行。`print()` 是输出函数，括号中的内容会显示在终端；以 # 开头的是注释，解释器会忽略。字符串可以用单引号或双引号包裹，两种写法等价。',
            code: `# 第一个 Python 程序
print("Hello, Python!")
print("1 + 2 =", 1 + 2)`,
            notes: 'Python 3 中 `print` 是函数，必须写成 `print(...)`。写成 `print` "hello" 会触发 `SyntaxError`。'
          },
          {
            heading: '交互式与脚本式',
            text: '交互式模式逐条输入、逐条执行，适合验证语法和查看对象内容；脚本模式把代码保存在文件中，按顺序执行到文件结束，适合编写完整程序。Python You 的编辑器属于脚本模式，终端面板可以观察输出；交互终端页面则提供逐条执行的 REPL 环境。两种方式共享同一套语法，区别只在执行单元。',
            table: {
              headers: ['方式', '入口', '适用场景', '结束条件'],
              rows: [
                ['交互式', '终端提示符 >>>', '试验表达式、查看变量、学习语法', '输入 `exit()` 或关闭终端'],
                ['脚本式', '运行 .py 文件', '完整程序、批量任务、项目代码', '文件执行完毕或遇到未捕获异常']
              ]
            }
          },
          {
            heading: '常见启动错误',
            text: '程序无法运行时，错误信息通常已经指出原因。先看最后一行的异常类型，再向上找到文件名和行号。缩进错误、名称拼写错误和模块缺失是初学阶段最常见的三类问题。',
            table: {
              headers: ['错误类型', '常见原因', '处理方式'],
              rows: [
                ['SyntaxError', '括号不匹配、缺少冒号、使用 Python 2 语法', '检查报错行及其上一行'],
                ['IndentationError', '代码块缩进不一致或缺少缩进', '统一使用 4 个空格'],
                ['NameError', '变量或函数名拼写错误、使用前未赋值', '检查名称拼写和赋值顺序'],
                ['ModuleNotFoundError', '模块未安装或名称错误', '确认模块名，必要时用 pip 安装'],
                ['TypeError', '对不兼容的类型执行操作', '检查参与运算的对象类型']
              ]
            },
            callouts: [
              {
                variant: 'tertiary',
                label: '调试建议',
                content: '报错行号指向的是解释器发现问题的位置，真正的原因有时在上一行，例如上一行缺少右括号或引号。'
              }
            ]
          }
        ],
        codeExample: `# 计算并输出直角三角形判断结果
a, b, c = 3, 4, 5
is_right = a ** 2 + b ** 2 == c ** 2
print(f"边长 {a}、{b}、{c} 是否构成直角三角形: {is_right}")`,
        takeaways: [
          'Python 源码先编译为字节码，再由虚拟机执行',
          '`print()` 是 Python 3 的输出函数，字符串可以用单引号或双引号',
          '交互式适合试验，脚本式适合完整程序',
          '`SyntaxError`、`IndentationError`、`NameError` 是最常见的入门错误'
        ],
        tips: ['运行前先保存文件，编辑器标题栏的圆点表示存在未保存修改。', '错误信息从最后一行开始读，再结合行号定位。']
      }
    },
    {
      id: 'p1_syntax',
      title: '语法与缩进',
      stage: 'Python 基础语法',
      summary: '标识符、关键字、缩进、续行与代码组规则。',
      content: {
        overview: 'Python 的语法规则决定了代码如何被解释器解析。标识符用于命名，关键字有固定含义，缩进表示代码块，换行表示语句结束。掌握这些规则后，代码的可读性和排错效率都会明显提高。',
        sections: [
          {
            heading: '标识符与关键字',
            text: '标识符是变量、函数、类、模块等对象的名字，由字母、数字和下划线组成，不能以数字开头，区分大小写。以下划线开头的名字有约定含义：单下划线开头表示内部使用，双下划线开头表示名称改写，双下划线开头和结尾表示特殊方法。关键字是语言保留的单词，不能用作标识符。',
            table: {
              headers: ['类别', '示例', '说明'],
              rows: [
                ['合法标识符', 'user_name、_count、MAX_SIZE', '字母、数字、下划线，不能以数字开头'],
                ['非法标识符', '2name、user-name、class', '数字开头、包含减号、使用关键字'],
                ['单下划线开头', '_internal', '约定为内部名称，from module import * 不会导入'],
                ['双下划线开头', '__private', '在类中触发名称改写'],
                ['双下划线包围', '__init__、__str__', '特殊方法或属性']
              ]
            },
            code: `# 合法与非法标识符示例
user_name = "Alice"
_user_id = 1001
MAX_SIZE = 100

print(user_name, _user_id, MAX_SIZE)`,
            notes: 'Python 3 的完整关键字列表可以通过 `keyword.kwlist` 查看。软关键字（如 `match`、`case`、`type`）只在特定语法位置有特殊含义，仍可作为普通名字使用。'
          },
          {
            heading: '缩进与代码块',
            text: 'Python 不使用大括号划分代码块，而是用行首缩进。同一代码块中的语句必须保持相同的缩进量；缩进增加表示进入子代码块，缩进减少表示退出。PEP 8 建议每级缩进使用 4 个空格，不要在同一文件中混用 Tab 和空格。缩进不一致会触发 `IndentationError`，而不是逻辑错误。',
            code: `score = 85

if score >= 60:
    print("及格")
    if score >= 90:
        print("优秀")
else:
    print("不及格")`,
            callouts: [
              {
                variant: 'error',
                label: '常见错误',
                content: '`if`、`for`、`while`、`def`、`class` 等复合语句末尾必须有冒号，下一行必须缩进。缺少冒号或缩进都会导致程序无法运行。'
              }
            ]
          },
          {
            heading: '多行语句与引号',
            text: 'Python 通常以换行结束一条语句。表达式过长时，可以用圆括号、方括号或花括号包裹换行，解释器会自动把括号内的内容视为同一条语句。反斜杠也可以续行，但反斜杠后不能有空格或注释，可读性不如括号。字符串可以使用单引号、双引号或三引号；三引号保留换行，常用于多行文本和文档字符串。',
            code: `# 括号内换行
total = (
    1 + 2 + 3 +
    4 + 5 + 6
)
print("total =", total)

# 反斜杠续行
total2 = 1 + 2 + 3 + \\
         4 + 5 + 6
print("total2 =", total2)

# 三引号保留换行
text = """第一行
第二行"""
print(text)`,
            notes: '字符串的起始引号与结束引号必须一致。三引号本身是字符串字面量，不是注释语法。'
          },
          {
            heading: '空行、分号与代码组',
            text: '空行不是语法要求，但用于分隔函数、类和逻辑段落，能显著改善可读性。分号可以把多条简单语句写在同一行，但除了交互式输入和少数紧凑写法，不建议在正式代码中使用。由 `if`、`for`、`while`、`def`、`class` 等复合语句引导的代码块称为代码组，首行以关键字开始、以冒号结束，后续缩进部分构成子句。',
            code: `# 分号分隔多条语句（不推荐在正式代码中大量使用）
a = 1; b = 2; c = a + b
print(c)

# 代码组
if c > 2:
    print("c 大于 2")
else:
    print("c 不大于 2")`
          }
        ],
        codeExample: `# 缩进决定代码归属
def classify(score):
    if score >= 90:
        return "优秀"
    elif score >= 60:
        return "及格"
    else:
        return "不及格"

for value in (95, 72, 40):
    print(value, classify(value))`,
        takeaways: [
          '标识符由字母、数字、下划线组成，不能以数字开头，区分大小写',
          '关键字不能用作变量名或函数名',
          '缩进是 Python 的语法规则，同一代码块必须保持一致',
          '长表达式优先用括号换行，三引号用于多行字符串'
        ],
        tips: [
          '把编辑器设置为 Tab 转 4 个空格，可以从源头避免大部分缩进错误。',
          '复合语句的冒号容易遗漏，写完 `if`、`for`、`def` 后先补冒号再写代码块。'
        ]
      }
    },
    {
      id: 'p1_comments',
      title: '注释',
      stage: 'Python 基础语法',
      summary: '单行注释、块注释、文档字符串与注释原则。',
      content: {
        overview: '注释是写给人看的说明，解释器会忽略其内容。注释用于说明设计意图、记录注意事项、临时屏蔽代码，也可以生成函数和类的文档。合理使用注释能降低维护成本，过多或重复代码的注释反而会增加阅读负担。',
        sections: [
          {
            heading: '单行注释与块注释',
            text: '单行注释以 # 开头，可以独占一行，也可以写在语句末尾。从 # 到行尾的内容都会被忽略。连续多行 # 可以组成块注释，用于说明一段代码的整体目的。注释应解释为什么这样做，而不是复述代码正在做什么。',
            code: `# 计算订单折扣
price = 199.0
is_member = True

# 会员且满 100 元减 20 元
discount = 20 if is_member and price >= 100 else 0
final_price = price - discount
print("应付金额:", final_price)`,
            notes: '行末注释与代码之间至少留两个空格，便于区分代码和说明。'
          },
          {
            heading: '文档字符串',
            text: '文档字符串（docstring）是写在模块、函数、类或方法第一条语句位置的字符串，通常使用三引号。它不是普通注释，而是会保存在对象的 `__doc__` 属性中，可以被 `help()`、IDE 和文档生成工具读取。PEP 257 建议首行写一句话摘要，空一行后补充参数、返回值和异常说明。',
            code: `def calculate_bmi(weight, height):
    """计算身体质量指数。

    参数:
        weight: 体重，单位为千克。
        height: 身高，单位为米。

    返回:
        体重除以身高平方的结果。
    """
    return weight / (height ** 2)

print(calculate_bmi.__doc__)
print("BMI =", round(calculate_bmi(70, 1.75), 2))`,
            callouts: [
              {
                variant: 'primary',
                label: '约定',
                content: '模块、公开函数、类和方法的文档字符串会出现在 `help()` 输出中。内部辅助函数可以省略，但参数含义不直观时仍建议补充。'
              }
            ]
          },
          {
            heading: '注释的使用原则',
            text: '注释的价值在于补充代码无法直接表达的信息：业务规则、边界条件、性能取舍、临时方案和已知缺陷。变量名和函数名已经能说明的内容不需要重复注释。修改代码时应同步修改注释，过时的注释比没有注释更容易误导。调试时可以用注释临时屏蔽代码，但提交前应删除或改为正式说明。',
            table: {
              headers: ['场景', '推荐做法', '不推荐做法'],
              rows: [
                ['解释业务规则', '说明为什么采用该规则', '重复描述 if 判断的字面含义'],
                ['记录边界条件', '注明特殊值的来源和影响', '只写“特殊情况处理”'],
                ['临时屏蔽代码', '调试结束后删除或恢复', '长期保留大段注释代码'],
                ['函数接口', '使用文档字符串说明参数和返回值', '在函数内部逐行写注释']
              ]
            }
          }
        ],
        codeExample: `# 用注释说明浮点数比较的容差来源
EPSILON = 1e-9

def is_close(a, b):
    """判断两个浮点数在给定容差内是否相等。"""
    return abs(a - b) < EPSILON

print(is_close(0.1 + 0.2, 0.3))`,
        takeaways: [
          '# 开头的是单行注释，连续多行 # 可以组成块注释',
          '文档字符串保存在 `__doc__` 中，可被 `help()` 读取',
          '注释应解释原因和约束，而不是复述代码',
          '修改代码时同步更新注释，避免文档与实现不一致'
        ],
        tips: ['公开函数优先写文档字符串，内部逻辑用少量行内注释补充关键决策。', '注释中的代码示例也应保持可运行，避免复制后报错。']
      }
    },
    {
      id: 'p1_variables',
      title: '变量',
      stage: 'Python 基础语法',
      summary: '变量绑定、命名规则、多重赋值与 `del` 语句。',
      content: {
        overview: '变量是绑定到对象的名称。Python 不需要提前声明变量，第一次赋值时创建名称与对象的绑定关系，后续赋值可以把同一个名称重新绑定到另一个对象。变量本身没有类型，类型属于它当前引用的对象。',
        sections: [
          {
            heading: '赋值与动态类型',
            text: '赋值语句使用等号，右侧表达式先求值，再把结果绑定到左侧名称。同一个名称可以先后引用不同类型的对象，这就是动态类型。`id()` 返回对象在内存中的标识，重新赋值后 `id` 变化，说明名称已经指向了另一个对象；如果两个名称引用同一个对象，修改可变对象时双方都会看到变化。',
            code: `value = 100
print("value =", value, "id =", id(value))

value = "Python"
print("value =", value, "id =", id(value))

# 两个名称引用同一个列表
a = [1, 2, 3]
b = a
b.append(4)
print("a =", a)
print("b =", b)`,
            callouts: [
              {
                variant: 'primary',
                label: '核心概念',
                content: '变量是名称，不是装数据的盒子。赋值改变的是名称与对象的绑定关系，不会复制对象本身。'
              }
            ]
          },
          {
            heading: '命名规则',
            text: '变量名由字母、数字和下划线组成，不能以数字开头，区分大小写，不能使用关键字。PEP 8 建议变量和函数使用小写加下划线的蛇形命名法，类名使用大驼峰命名法，常量使用全大写。名称应表达用途，避免 a、b、tmp 这类无法说明含义的短名，除非作用范围很小且上下文清晰。',
            table: {
              headers: ['名称', '是否合法', '说明'],
              rows: [
                ['user_name', '合法', '蛇形命名，含义清晰'],
                ['_count', '合法', '单下划线开头，约定为内部使用'],
                ['MAX_SIZE', '合法', '全大写，约定为常量'],
                ['2name', '非法', '不能以数字开头'],
                ['user-name', '非法', '不能包含减号'],
                ['class', '非法', '属于关键字']
              ]
            }
          },
          {
            heading: '多重赋值与解包',
            text: 'Python 支持链式赋值、元组解包、星号解包和交换赋值。链式赋值让多个名称指向同一个对象；元组解包要求左右两侧元素数量一致；星号解包用一个名称接收剩余元素；交换赋值依靠右侧先构造元组、再依次绑定，不需要临时变量。',
            code: `# 链式赋值
a = b = c = 100
print(a, b, c)

# 元组解包
x, y, z = 10, 20, 30
print(x, y, z)

# 星号解包
first, *middle, last = [1, 2, 3, 4, 5]
print(first, middle, last)

# 交换两个变量
x, y = y, x
print("交换后:", x, y)`,
            notes: '解包时左右数量不一致会触发 `ValueError`。星号名称只能出现一次，且接收结果始终是列表。'
          },
          {
            heading: 'del 语句与对象生命周期',
            text: '`del` 语句删除名称与对象的绑定关系，而不是直接释放对象内存。对象没有任何名称引用时，由垃圾回收机制回收。删除后再次访问该名称会触发 `NameError`。对于列表等容器，`del` 还可以按索引或切片删除元素，这类操作会直接修改容器本身。',
            code: `book = "Python 入门"
print(book)

del book
try:
    print(book)
except NameError:
    print("book 已被删除")

numbers = [1, 2, 3, 4, 5]
del numbers[1:3]
print("删除切片后:", numbers)`
          }
        ],
        codeExample: `# 观察名称重新绑定与可变对象的共享引用
items = [1, 2]
alias = items
alias.append(3)
print("items =", items)
print("alias =", alias)

items = [9, 9]
print("重新赋值后 items =", items)
print("alias 仍指向原对象 =", alias)`,
        takeaways: [
          '变量是名称，赋值建立名称与对象的绑定',
          'Python 是动态类型语言，变量可以先后引用不同类型的对象',
          '命名应使用小写蛇形法，常量使用全大写',
          '`del` 删除名称绑定，不保证立即释放对象内存'
        ],
        tips: [
          '需要复制列表时使用 `items.copy()` 或 `list(items)`，直接赋值只会得到同一个对象的另一个名称。',
          '变量名尽量使用完整单词，缩写只在含义明确时使用。'
        ]
      }
    },
    {
      id: 'p1_input',
      title: '输入 input()',
      stage: 'Python 基础语法',
      summary: '`input()` 的返回值、数字转换、多值读取与输入校验。',
      content: {
        overview: '`input()` 从标准输入读取一行文本，返回字符串类型。程序可以用它接收用户输入，再通过类型转换和校验把文本变成需要的数据。读取到的内容不包含行尾换行符，提示文字会先输出到终端。',
        sections: [
          {
            heading: 'input() 的基本行为',
            text: '调用 `input()` 时，解释器暂停当前程序，等待用户输入一行并按下回车。括号中的字符串作为提示显示，返回值始终是 `str`。即使输入的是数字，得到的也是文本，参与算术运算前必须用 `int()` 或 `float()` 转换。输入结束时（例如标准输入被关闭）会触发 `EOFError`。',
            code: `# 在终端输入一行内容后继续执行
name = input("请输入姓名: ")
print("读取到的类型:", type(name).__name__)
print("读取到的内容:", name)`,
            notes: 'Python You 的终端面板会在程序等待输入时显示输入行。Pyodide 模式下输入通过重放机制实现，交互终端页面不支持 `input()`。'
          },
          {
            heading: '读取数字',
            text: '把输入转换为数字使用 `int()` 或 `float()`。用户输入的内容不受程序控制，格式错误会触发 `ValueError`，因此实际程序通常配合 `try/except` 处理。转换前可以先去除首尾空白，避免多余空格导致转换失败。',
            code: `raw = " 18 "
age = int(raw.strip())
print("年龄:", age, "明年:", age + 1)

raw_price = "19.90"
price = float(raw_price)
print("价格:", price, "两件总价:", price * 2)`,
            callouts: [
              {
                variant: 'error',
                label: '常见错误',
                content: '`input()` 返回字符串，直接写 `input()` + 1 会触发 `TypeError`。必须先用 `int()` 或 `float()` 转换。'
              }
            ]
          },
          {
            heading: '一次读取多个值',
            text: '需要在一行中输入多个值时，可以先用 `split()` 拆分，再用 `map()` 批量转换。`map()` 返回迭代器，通常用 `list()` 或元组解包接收。输入格式与拆分规则必须一致，否则会出现数量不匹配或转换失败。',
            code: `line = "10 20 30"
parts = line.split()
numbers = list(map(int, parts))
print("拆分结果:", parts)
print("转换结果:", numbers)
print("总和:", sum(numbers))

# 固定数量时可以直接解包
a, b = map(int, "3 5".split())
print("a + b =", a + b)`
          },
          {
            heading: '输入校验与异常处理',
            text: '实际程序不能假设用户一定输入合法内容。常见的处理方式是循环读取，直到得到合法值；或者在转换失败时给出提示并允许重试。下面的示例用固定字符串模拟输入，便于在教程中直接运行；真实程序把 raw 换成 `input()` 即可。',
            code: `def read_int(raw):
    try:
        return int(raw)
    except ValueError:
        return None

for raw in ("18", "abc", " 42 "):
    value = read_int(raw)
    if value is None:
        print(f"{raw!r} 不是合法整数")
    else:
        print(f"{raw!r} 转换结果: {value}")`
          }
        ],
        codeExample: `# 模拟一行输入并计算平均值
raw = "80 92 75"
scores = list(map(int, raw.split()))
average = sum(scores) / len(scores)
print("成绩:", scores)
print(f"平均分: {average:.1f}")`,
        takeaways: [
          '`input()` 返回字符串，提示文字会先显示',
          '数字输入必须用 `int()` 或 `float()` 转换',
          '非法输入会触发 `ValueError`，应配合异常处理',
          '一次读取多个值可以先用 `split()` 拆分再用 `map()` 转换'
        ],
        tips: [
          '读取数字前先用 `strip()` 去除首尾空白，可以减少格式问题。',
          '交互终端页面不支持 `input()`，需要输入的程序请在编辑器或终端面板中运行。'
        ]
      }
    },
    {
      id: 'p1_datatypes',
      title: '数据类型',
      stage: 'Python 基础语法',
      summary: '内置类型的分类、类型判断以及可变与不可变的区别。',
      content: {
        overview: 'Python 中的每个值都有类型，类型决定了值支持哪些操作、能否修改、能否作为字典的键。常用内置类型包括整数、浮点数、复数、布尔值、字符串、列表、元组、字典、集合和 `None`。理解可变与不可变的区别，是后续学习函数传参和容器操作的基础。',
        sections: [
          {
            heading: '标准数据类型',
            text: '内置类型可以分为数值、序列、映射、集合和特殊值几类。序列支持索引和切片，映射以键值对组织数据，集合用于去重和成员判断。`None` 表示空值，类型为 `NoneType`，通常用作函数的默认返回值或占位符。',
            table: {
              headers: ['类型', '示例', '可变性', '典型用途'],
              rows: [
                ['int', '42、0b1010、0xFF', '不可变', '整数计数、索引、编号'],
                ['float', '3.14、1.5e3', '不可变', '小数、科学计算'],
                ['complex', '3 + 4j', '不可变', '复数运算'],
                ['bool', 'True、False', '不可变', '条件判断'],
                ['str', '"Python"', '不可变', '文本处理'],
                ['list', '[1, 2, 3]', '可变', '有序可变序列'],
                ['tuple', '(1, 2, 3)', '不可变', '固定结构的数据'],
                ['dict', '{"name": "Alice"}', '可变', '键值映射'],
                ['set', '{1, 2, 3}', '可变', '去重、集合运算'],
                ['NoneType', 'None', '不可变', '空值占位']
              ]
            }
          },
          {
            heading: '类型判断',
            text: '`type()` 返回对象的精确类型，`isinstance()` 判断对象是否属于某个类型或其子类。涉及继承时优先使用 `isinstance()`，因为它能正确处理子类。`bool` 是 `int` 的子类，`True` 和 `False` 分别等于 1 和 0，因此 `isinstance(True, int)` 返回 `True`。',
            code: `values = [42, 3.14, "text", [1, 2], {"k": 1}, True, None]
for value in values:
    print(f"{str(value):<12} {type(value).__name__}")

print("bool 是 int 的子类:", isinstance(True, int))
print("True == 1:", True == 1)`
          },
          {
            heading: '可变类型与不可变类型',
            text: '不可变对象创建后内容不能修改，任何看似修改的操作都会生成新对象；可变对象可以原位修改，`id` 保持不变。字符串拼接、整数加法都会产生新对象；列表的 `append`、字典的 update 则直接修改原对象。可变对象不能作为字典的键或集合的元素，因为内容变化会破坏哈希值。',
            code: `s = "hello"
print("修改前:", id(s))
s = s.upper()
print("修改后:", id(s))

items = [1, 2, 3]
print("修改前:", id(items))
items.append(4)
print("修改后:", id(items))

# 可变对象不能作为字典键
try:
    mapping = {[1, 2]: "value"}
except TypeError as exc:
    print("TypeError:", exc)`,
            callouts: [
              {
                variant: 'primary',
                label: '核心区别',
                content: '不可变类型的修改会生成新对象，可变类型的修改在原对象上进行。函数传参时，修改可变参数会影响调用方看到的数据。'
              }
            ]
          },
          {
            heading: '类型转换',
            text: '内置函数可以在常见类型之间转换：`int()`、`float()`、`str()`、`bool()` 用于标量转换，`list()`、`tuple()`、`set()`、`dict()` 用于容器转换。转换失败会抛出 `ValueError` 或 `TypeError`。类型转换的详细规则在下一节展开。',
            code: `print(int("42"), float("3.14"), str(100), bool(0))
print(list("abc"))
print(tuple([1, 2, 3]))
print(set([1, 2, 2, 3]))
print(dict([("a", 1), ("b", 2)]))`
          }
        ],
        codeExample: `# 查看不同类型的基本信息
samples = [100, 3.14, 2 + 3j, "Python", [1, 2], (3, 4), {"k": "v"}, {5, 6}, True, None]
for item in samples:
    print(f"{repr(item):<16} -> {type(item).__name__}")`,
        takeaways: [
          '每个值都有类型，类型决定支持的操作和是否可变',
          '`type()` 返回精确类型，`isinstance()` 支持继承判断',
          '不可变对象修改后生成新对象，可变对象原位修改',
          '可变对象不能作为字典键或集合元素'
        ],
        tips: [
          '判断类型时优先使用 `isinstance()`，尤其是需要兼容子类的场景。',
          '不确定对象是否可变时，可以观察修改前后 `id()` 是否变化。'
        ]
      }
    },
    {
      id: 'p1_numbers',
      title: '数字',
      stage: 'Python 基础语法',
      summary: '整数、浮点数、复数、算术运算与浮点精度。',
      content: {
        overview: 'Python 的数值类型包括整数、浮点数、复数和布尔值。整数精度只受内存限制，浮点数遵循 IEEE 754 双精度标准，复数由实部和虚部组成。数值类型支持加减乘除、整除、取余、幂运算以及丰富的数学函数。',
        sections: [
          {
            heading: '数值类型与字面量',
            text: '整数可以写成十进制、二进制、八进制或十六进制，使用下划线分隔数字可以提高可读性。浮点数支持小数点和科学计数法。复数的虚部以 j 结尾。布尔值是整数的子类，`True` 等于 1，`False` 等于 0，但布尔值主要用于条件判断。',
            code: `decimal = 1_000_000
binary = 0b1010
octal = 0o17
hexadecimal = 0xFF
float_value = 1.5e3
complex_value = 3 + 4j

print(decimal, binary, octal, hexadecimal)
print(float_value, complex_value)
print("实部:", complex_value.real, "虚部:", complex_value.imag)`
          },
          {
            heading: '算术运算',
            text: '除法运算符 / 始终返回浮点数，整除运算符 `//` 返回向下取整的结果，取余运算符 `%` 的结果符号与除数一致，幂运算符 `**` 表示乘方。`divmod()` 同时返回商和余数，适合分页、时间换算等场景。混合运算时，整数会自动提升为浮点数。',
            table: {
              headers: ['运算符', '含义', '示例', '结果'],
              rows: [
                ['+', '加法', '7 + 3', '10'],
                ['-', '减法', '7 - 3', '4'],
                ['*', '乘法', '7 * 3', '21'],
                ['/', '除法', '7 / 3', '2.3333333333333335'],
                ['//', '整除', '7 // 3', '2'],
                ['%', '取余', '7 % 3', '1'],
                ['**', '幂运算', '2 ** 10', '1024'],
                ['`divmod()`', '商和余数', '`divmod(7, 3)`', '(2, 1)']
              ]
            },
            code: `print("7 / 3 =", 7 / 3)
print("7 // 3 =", 7 // 3)
print("-7 // 3 =", -7 // 3)
print("7 % 3 =", 7 % 3)
print("2 ** 10 =", 2 ** 10)
print("divmod(7, 3) =", divmod(7, 3))`
          },
          {
            heading: '浮点精度与 Decimal',
            text: '二进制无法精确表示大多数十进制小数，因此 0.1 + 0.2 的结果不是 0.3，而是 0.30000000000000004。这是 IEEE 754 浮点标准的特性，不是 Python 的缺陷。比较浮点数时应判断差值是否小于容差，涉及金额计算时使用 `decimal.Decimal`。',
            code: `print("0.1 + 0.2 =", 0.1 + 0.2)
print("是否等于 0.3:", 0.1 + 0.2 == 0.3)
print("差值小于 1e-9:", abs((0.1 + 0.2) - 0.3) < 1e-9)

from decimal import Decimal
print("Decimal:", Decimal("0.1") + Decimal("0.2"))`,
            callouts: [
              {
                variant: 'error',
                label: '注意',
                content: '不要用 `==` 直接比较两个浮点数。需要精确十进制运算时使用 `Decimal`，构造时传入字符串而不是浮点数。'
              }
            ]
          },
          {
            heading: '常用数值函数',
            text: '内置函数 `abs()`、`round()`、`pow()`、`min()`、`max()`、`sum()` 可以直接使用。`math` 模块提供平方根、三角函数、对数、常量等函数，`random` 模块用于生成随机数和随机选择。`round()` 采用银行家舍入，遇到 .5 时向最近的偶数取整。',
            table: {
              headers: ['函数', '示例', '结果', '说明'],
              rows: [
                ['`abs()`', '`abs(-7.5)`', '7.5', '绝对值'],
                ['`round()`', '`round(3.14159, 2)`', '3.14', '保留两位小数'],
                ['`round()`', '`round(2.5)`', '2', '银行家舍入'],
                ['`pow()`', '`pow(2, 10)`', '1024', '幂运算'],
                ['`pow()` 三参数', '`pow(2, 10, 100)`', '24', '幂运算后取余'],
                ['`math.sqrt()`', '`math.sqrt(16)`', '4.0', '平方根'],
                ['`math.floor()`', '`math.floor(3.9)`', '3', '向下取整'],
                ['`math.ceil()`', '`math.ceil(3.1)`', '4', '向上取整']
              ]
            },
            code: `import math
import random

print(abs(-7.5))
print(round(3.14159, 2))
print(pow(2, 10))
print(math.sqrt(16))
print(math.floor(3.9), math.ceil(3.1))
print("圆周率:", math.pi)
print("随机整数:", random.randint(1, 10))`
          }
        ],
        codeExample: `from decimal import Decimal

price = Decimal("19.90")
quantity = 3
total = price * quantity
print("单价:", price)
print("数量:", quantity)
print("总价:", total)`,
        takeaways: [
          '整数精度只受内存限制，浮点数遵循 IEEE 754 标准',
          '/ 返回浮点数，`//` 返回向下取整的商，`%` 的符号与除数一致',
          '浮点数不能直接用 `==` 比较，金额计算使用 `Decimal`',
          '`math` 模块提供数学函数和常量，`random` 模块用于随机数'
        ],
        tips: [
          '大整数可以用下划线分组，例如 1_000_000，不影响数值。',
          '需要同时得到商和余数时使用 `divmod()`，比分别计算更清晰。'
        ]
      }
    },
    {
      id: 'p1_casting',
      title: '类型转换',
      stage: 'Python 基础语法',
      summary: '标量转换、容器转换、进制转换与异常处理。',
      content: {
        overview: '类型转换是把一个值从一种类型变为另一种类型。Python 提供 `int()`、`float()`、`str()`、`bool()` 等标量转换函数，以及 `list()`、`tuple()`、`set()`、`dict()` 等容器转换函数。转换可以是显式的，也可以在混合运算中由解释器隐式完成。',
        sections: [
          {
            heading: '常用转换函数',
            text: '`int()` 可以把数字字符串或浮点数转换为整数，浮点数转换时直接截断小数部分；`float()` 把字符串或整数转换为浮点数；`str()` 把任意对象转换为文本表示；`bool()` 按真值规则转换。容器转换函数接收可迭代对象，返回新的列表、元组或集合。',
            table: {
              headers: ['函数', '输入', '输出', '说明'],
              rows: [
                ['`int()`', '数字、数字字符串', 'int', '浮点数截断小数，字符串可指定进制'],
                ['`float()`', '数字、数字字符串', 'float', '支持科学计数法'],
                ['`str()`', '任意对象', 'str', '调用对象的 __str__ 方法'],
                ['`bool()`', '任意对象', 'bool', '空值、零值为 False'],
                ['`list()`', '可迭代对象', 'list', '字符串会被拆成字符'],
                ['`tuple()`', '可迭代对象', 'tuple', '返回不可变序列'],
                ['`set()`', '可迭代对象', 'set', '自动去重，顺序不保证'],
                ['`dict()`', '键值对序列或映射', 'dict', '接收二元组序列或关键字参数']
              ]
            },
            code: `print(int("42"))
print(int(3.99))
print(float("3.14"))
print(str(100))
print(bool(0), bool(""), bool([1]))
print(list("abc"))
print(tuple([1, 2, 3]))
print(set([1, 2, 2, 3]))
print(dict([("a", 1), ("b", 2)]))`
          },
          {
            heading: '进制转换',
            text: '`int()` 的第二个参数指定字符串的进制，省略时按十进制解析。`bin()`、`oct()`、`hex()` 把整数转换为带前缀的二进制、八进制和十六进制字符串。格式化字符串也可以直接输出进制形式。',
            code: `print(int("1010", 2))
print(int("17", 8))
print(int("FF", 16))

number = 255
print(bin(number))
print(oct(number))
print(hex(number))
print(f"{number:b} {number:o} {number:x}")`
          },
          {
            heading: '隐式转换与显式转换',
            text: '整数与浮点数混合运算时，整数会隐式转换为浮点数，结果也是浮点数。字符串与数字之间不会隐式转换，必须显式调用转换函数。隐式转换只发生在数值类型之间，目的是保持精度；显式转换由程序员控制，可能丢失信息，例如浮点数转整数会截断小数。',
            code: `print(1 + 2.5)
print(type(1 + 2.5).__name__)

try:
    print("1" + 2)
except TypeError as exc:
    print("TypeError:", exc)

print(int(2.9))
print(round(2.9))`
          },
          {
            heading: '转换失败与安全处理',
            text: '不是所有值都能转换为目标类型。非数字字符串转 `int()` 或 `float()` 会触发 `ValueError`，对 `None` 调用 `int()` 会触发 `TypeError`。处理外部输入时，应捕获异常并给出明确提示，而不是让程序直接退出。',
            code: `def to_int(value):
    try:
        return int(value)
    except (ValueError, TypeError):
        return None

for value in ("42", "3.14", "abc", None):
    print(repr(value), "->", to_int(value))`,
            callouts: [
              {
                variant: 'error',
                label: '常见错误',
                content: '`int("3.14")` 会触发 `ValueError`，因为字符串不是合法的整数格式。需要先转 `float()` 再转 `int()`，或者直接使用 `float()`。'
              }
            ]
          }
        ],
        codeExample: `raw_values = ["10", "3.5", "True"]
number = int(raw_values[0])
pi = float(raw_values[1])
flag = raw_values[2] == "True"
print(number + pi)
print(flag, type(flag).__name__)`,
        takeaways: [
          '`int()` 转换浮点数时截断小数，不进行四舍五入',
          '`int()` 的第二个参数可以指定字符串进制',
          '数值混合运算会隐式提升为浮点数，字符串与数字不会隐式转换',
          '外部输入转换应捕获 `ValueError` 和 `TypeError`'
        ],
        tips: ['需要四舍五入时使用 `round()`，不要依赖 `int()` 的截断行为。', '容器转换会创建新对象，原对象不会被修改。']
      }
    },
    {
      id: 'p1_strings',
      title: '字符串',
      stage: 'Python 基础语法',
      summary: '字符串的创建、切片、格式化、常用方法与编码。',
      content: {
        overview: '字符串是不可变的 Unicode 字符序列，用于表示文本。字符串支持索引、切片、拼接、重复、成员判断和大量查找替换方法。Python 3 中 `str` 表示文本，`bytes` 表示字节序列，两者在编码和解码时相互转换。',
        sections: [
          {
            heading: '创建字符串与转义字符',
            text: '字符串可以用单引号、双引号或三引号创建。单引号和双引号等价，内容包含引号时可以用另一种引号包裹，或使用反斜杠转义。三引号保留换行和缩进，常用于多行文本和文档字符串。字符串前加 r 表示原始字符串，反斜杠不再具有转义含义，适合表示路径和正则表达式。',
            table: {
              headers: ['写法', '含义', '示例'],
              rows: [
                ['\\n', '换行', '"第一行\\n第二行"'],
                ['\\t', '制表符', '"姓名\\t年龄"'],
                ['\\\\', '反斜杠本身', '"C:\\\\Users"'],
                ['\\"', '双引号', '"他说：\\"你好\\""'],
                ['\\\'', '单引号', '\'It\\\'s fine\''],
                ['r"..."', '原始字符串', 'r"C:\\Users\\name"']
              ]
            },
            code: `single = 'Python'
double = "Python"
triple = """第一行
第二行"""
raw = r"C:\\Users\\name"

print(single, double)
print(triple)
print(raw)
print("制表符:\\t结束")`
          },
          {
            heading: '索引与切片',
            text: '字符串按字符编号，索引从 0 开始，负数索引从末尾计数，-1 表示最后一个字符。切片语法为 `sequence[start:stop:step]`，区间左闭右开，省略 `start` 表示从头开始，省略 `stop` 表示到末尾，`step` 为负数时从右向左取。切片不会修改原字符串，而是返回新字符串。',
            table: {
              headers: ['写法', '含义', '示例 s = "abcdef"', '结果'],
              rows: [
                ['`s[0]`', '第一个字符', '`s[0]`', 'a'],
                ['`s[-1]`', '最后一个字符', '`s[-1]`', 'f'],
                ['`s[1:4]`', '索引 1 到 3', '`s[1:4]`', 'bcd'],
                ['`s[:3]`', '前三个字符', '`s[:3]`', 'abc'],
                ['`s[3:]`', '从索引 3 到末尾', '`s[3:]`', 'def'],
                ['`s[::2]`', '每隔一个取一个', '`s[::2]`', 'ace'],
                ['`s[::-1]`', '反转字符串', '`s[::-1]`', 'fedcba']
              ]
            },
            code: `s = "abcdef"
print(s[0], s[-1])
print(s[1:4])
print(s[:3], s[3:])
print(s[::2])
print(s[::-1])`
          },
          {
            heading: '字符串运算',
            text: '加号用于拼接两个字符串，星号用于重复字符串，`in` 用于判断子串是否存在，`len()` 返回字符数量。字符串是不可变对象，拼接和重复都会生成新字符串。大量拼接时使用 `join()` 比反复使用加号更高效。',
            code: `first = "Hello"
second = "Python"
print(first + ", " + second)
print("-" * 20)
print("Py" in second)
print(len(second))

words = ["Python", "is", "readable"]
print(" ".join(words))`
          },
          {
            heading: '格式化输出',
            text: 'Python 3 支持三种主要格式化方式：`f-string`、`str.format()` 和 `%` 运算符。`f-string` 在字符串前加 f，用花括号嵌入表达式，可读性最好；`format()` 使用位置或关键字占位符；`%` 运算符沿用 C 语言风格，常见于旧代码。格式说明符可以控制小数位数、对齐、千分位和百分比。',
            table: {
              headers: ['写法', '示例', '输出', '用途'],
              rows: [
                ['f-string', 'f"{name} {age}"', 'Alice 18', '直接嵌入变量'],
                ['`format()`', '"{} {}".format(name, age)', 'Alice 18', '位置占位'],
                ['%', '"%s %d" % (name, age)', 'Alice 18', '旧式格式化'],
                ['小数位', 'f"{3.14159:.2f}"', '3.14', '保留两位小数'],
                ['千分位', 'f"{1234567.89:,.2f}"', '1,234,567.89', '金额显示'],
                ['百分比', 'f"{0.856:.1%}"', '85.6%', '比例显示'],
                ['对齐', 'f"{text:>10}"', '    Python', '右对齐宽度 10']
              ]
            },
            code: `name = "Alice"
age = 18
price = 1234567.89
rate = 0.856

print(f"{name} 今年 {age} 岁")
print("{} 今年 {} 岁".format(name, age))
print("%s 今年 %d 岁" % (name, age))
print(f"金额: {price:,.2f}")
print(f"比例: {rate:.1%}")
print(f"右对齐: [{name:>10}]")`
          },
          {
            heading: '常用字符串方法',
            text: '字符串方法按功能可以分为大小写转换、查找替换、拆分连接、空白清理、内容判断和编码转换几类。所有修改类方法都返回新字符串，原字符串保持不变。方法名可以通过 `dir(str)` 查看，具体签名和说明可以使用 `help(str.method)` 查询。',
            table: {
              headers: ['方法', '作用', '示例'],
              rows: [
                ['`upper()` / `lower()`', '转大写 / 小写', '"Py".lower() -> "py"'],
                ['`strip()`', '去除首尾空白', '"  x  ".strip() -> "x"'],
                ['`split(sep)`', '按分隔符拆分', '"a,b".split(",") -> ["a", "b"]'],
                ['`join(iterable)`', '用字符串连接序列', '"-".join(["a", "b"]) -> "a-b"'],
                ['`replace(old, new)`', '替换子串', '"aba".replace("a", "c") -> "cbc"'],
                ['`find(sub)`', '查找子串，找不到返回 -1', '"abc".find("b") -> 1'],
                ['`index(sub)`', '查找子串，找不到抛异常', '"abc".index("b") -> 1'],
                ['`startswith(prefix)`', '判断前缀', '"abc".startswith("ab") -> True'],
                ['`endswith(suffix)`', '判断后缀', '"abc".endswith("bc") -> True'],
                ['`isdigit()`', '是否全部为数字', '"123".isdigit() -> True'],
                ['`count(sub)`', '统计子串出现次数', '"aba".count("a") -> 2']
              ]
            },
            code: `text = "  Python You Python IDE  "
clean = text.strip()
print(clean)
print(clean.lower())
print(clean.replace("Python", "Java"))
print(clean.split())
print("-".join(clean.split()))
print(clean.startswith("Python"))
print(clean.count("Python"))`
          },
          {
            heading: '编码与字节串',
            text: 'Python 3 的 `str` 是 Unicode 文本，`bytes` 是 0 到 255 的字节序列。文本写入文件或通过网络传输时，需要按指定编码转换为字节；读取时再解码为文本。UTF-8 是默认推荐编码，`encode()` 把 `str` 转为 `bytes`，`decode()` 把 `bytes` 转为 `str`。编码和解码使用的字符集必须一致，否则会出现乱码或 `UnicodeDecodeError`。',
            code: `text = "中文"
data = text.encode("utf-8")
print(data)
print(data.decode("utf-8"))
print(len(text), len(data))

print(ord("A"), chr(65))`,
            callouts: [
              {
                variant: 'error',
                label: '注意',
                content: 'Python 3 中 `str` 与 `bytes` 不能直接拼接或比较。文件读写时应在 `open()` 中明确 `encoding="utf-8"`，避免依赖系统默认编码。'
              }
            ]
          }
        ],
        codeExample: `title = "Python 字符串"
print("长度:", len(title))
print("前 6 个字符:", title[:6])
print("反转:", title[::-1])
print(f"格式化: {title!r}")`,
        takeaways: [
          '字符串是不可变的 Unicode 序列，支持索引、切片和大量方法',
          '切片区间左闭右开，负步长可以从右向左取',
          '`f-string` 是 Python 3 推荐的格式化方式',
          '`str` 与 `bytes` 通过 `encode()`、`decode()` 转换，编码必须一致'
        ],
        tips: ['修改类方法都返回新字符串，忘记接收返回值是常见错误。', '大量字符串拼接优先使用 `join()`，避免在循环中反复使用加号。']
      }
    },
    {
      id: 'p1_booleans',
      title: '布尔值与真假',
      stage: 'Python 基础语法',
      summary: '布尔值、真值判定、短路求值与身份比较。',
      content: {
        overview: '布尔类型只有 `True` 和 `False` 两个值，用于表示条件成立与否。`bool` 是 `int` 的子类，`True` 等于 1，`False` 等于 0。在条件语句中，任何对象都会被转换为布尔值，空值、零值和空容器判定为 `False`，其余判定为 `True`。',
        sections: [
          {
            heading: '布尔值与转换',
            text: '`bool()` 可以把任意对象转换为布尔值。数值 0、0.0、0j，空字符串、空列表、空元组、空字典、空集合，以及 `None`，都会转换为 `False`；非零数值、非空容器和其他对象转换为 `True`。布尔值参与算术运算时按 1 和 0 处理，但正式代码不应依赖这种写法。',
            code: `print(bool(0), bool(1), bool(-1))
print(bool(""), bool("0"))
print(bool([]), bool([0]))
print(bool(None))
print(True + 1, False + 1)`
          },
          {
            heading: '真值判定',
            text: '条件语句直接使用对象本身即可判断是否为空或非零，不需要写成 `len(x)` > 0 或 `x != 0`。这种写法更简洁，也更符合 Python 习惯。需要区分 `None` 与空容器时，应使用 `is None` 单独判断。',
            table: {
              headers: ['对象', '`bool()` 结果', '说明'],
              rows: [
                ['None', 'False', '空值'],
                ['0、0.0、0j', 'False', '数值零'],
                ['""', 'False', '空字符串'],
                ['[]、()、{}、`set()`', 'False', '空容器'],
                ['"0"', 'True', '非空字符串'],
                ['[0]', 'True', '包含元素的列表'],
                ['-1', 'True', '非零数值']
              ]
            },
            code: `names = []
if names:
    print("列表非空")
else:
    print("列表为空")

value = None
if value is None:
    print("value 是 None")

if not names:
    print("not names 为 True")`
          },
          {
            heading: '逻辑运算与短路求值',
            text: '`and`、`or`、`not` 是逻辑运算符。`and` 要求两侧都为真，`or` 要求至少一侧为真，`not` 取反。`and` 和 `or` 具有短路特性：`and` 遇到第一个假值就停止，`or` 遇到第一个真值就停止，并返回决定结果的那个操作数，而不是强制返回布尔值。这一特性常用于设置默认值。',
            table: {
              headers: ['表达式', '结果', '说明'],
              rows: [
                ['0 and 100', '0', '左侧为假，直接返回 0'],
                ['"hello" and "world"', '"world"', '左侧为真，返回右侧'],
                ['"" or "default"', '"default"', '左侧为假，返回右侧'],
                ['10 or 20', '10', '左侧为真，直接返回 10'],
                ['not 0', 'True', '取反']
              ]
            },
            code: `name = ""
active_name = name or "Anonymous"
print(active_name)

user = {"name": "Alice"}
display = user and user.get("name")
print(display)

print(0 and 100)
print("hello" and "world")
print(not 0)`
          },
          {
            heading: '比较运算与身份判断',
            text: '比较运算符返回布尔值，支持链式写法，例如 `0 <= score <= 100` 等价于两个比较同时成立。`==` 比较值是否相等，`is` 比较两个名称是否引用同一个对象。判断 `None`、`True`、`False` 时应使用 `is`，避免自定义类型重写 `__eq__` 导致意外结果。',
            code: `score = 85
print(0 <= score <= 100)

value = None
print(value is None)
print(value == None)

a = [1, 2]
b = [1, 2]
print("a == b:", a == b)
print("a is b:", a is b)`
          }
        ],
        codeExample: `# 短路求值与默认值
username = ""
fallback = "guest"
print("显示名称:", username or fallback)

items = [0, 1, 2]
if items:
    print("元素个数:", len(items))`,
        takeaways: [
          '`bool` 是 `int` 的子类，`True` 等于 1，`False` 等于 0',
          '空值、零值和空容器判定为 `False`，其余为 `True`',
          '`and` 和 `or` 返回操作数本身，并具有短路特性',
          '判断 `None` 使用 `is`，比较值使用 `==`'
        ],
        tips: [
          '条件判断直接写 `if items:`，比 `if len(items) > 0:` 更简洁。',
          '利用 `value or default` 设置默认值时，注意 0 和空字符串也会触发默认值。'
        ]
      }
    },
    {
      id: 'p1_operators',
      title: '运算符',
      stage: 'Python 基础语法',
      summary: '算术、比较、逻辑、成员、身份、位运算与优先级。',
      content: {
        overview: '运算符是对数据进行计算的符号或关键字。Python 的运算符分为算术、比较、赋值、逻辑、成员、身份和位运算七类。不同运算符的优先级和结合性不同，表达式复杂时应使用括号明确计算顺序。',
        sections: [
          {
            heading: '算术运算符与赋值运算符',
            text: '算术运算符用于数值计算，包括加、减、乘、除、整除、取余和幂运算。赋值运算符把右侧结果绑定到左侧名称，复合赋值运算符（+=、-=、*= 等）在赋值的同时完成运算。海象运算符 `:=` 可以在表达式内部赋值，常用于循环条件。',
            table: {
              headers: ['运算符', '含义', '示例', '结果'],
              rows: [
                ['+', '加', '7 + 3', '10'],
                ['-', '减', '7 - 3', '4'],
                ['*', '乘', '7 * 3', '21'],
                ['/', '除', '7 / 3', '2.3333'],
                ['//', '整除', '7 // 3', '2'],
                ['%', '取余', '7 % 3', '1'],
                ['**', '幂', '2 ** 10', '1024'],
                ['+=', '加并赋值', 'x += 3', 'x = x + 3']
              ]
            },
            code: `x = 10
x += 5
print(x)
x *= 2
print(x)
print(divmod(17, 5))

if (n := 10) > 5:
    print("n =", n)`
          },
          {
            heading: '比较、逻辑、成员与身份运算符',
            text: '比较运算符返回布尔值，支持链式比较。逻辑运算符 `and`、`or`、`not` 具有短路特性。成员运算符 `in`、`not in` 判断元素是否存在于序列、集合或字典的键中。身份运算符 `is`、`is not` 判断两个名称是否引用同一个对象。`==` 比较值，`is` 比较身份，两者不能混用。',
            table: {
              headers: ['类别', '运算符', '示例', '说明'],
              rows: [
                ['比较', '==、!=、>、<、>=、<=', '`5 >= 2`', '返回布尔值'],
                ['逻辑', 'and、or、not', 'True and False', '短路求值'],
                ['成员', 'in、not in', '"Py" in "Python"', '判断是否包含'],
                ['身份', 'is、is not', 'a is b', '判断是否同一对象']
              ]
            },
            code: `print(1 < 2 < 3)
print("Py" in "Python")
print(3 not in [1, 2])

a = [1, 2]
b = a
print(a is b)
print(a is not b)`
          },
          {
            heading: '位运算符',
            text: '位运算符直接操作整数的二进制位。& 按位与，| 按位或，^ 按位异或，~ 按位取反，<< 左移，>> 右移。位运算常用于权限标志、掩码、哈希和底层协议处理。负数在内存中以补码形式表示，位移和取反的结果需要结合补码理解。',
            table: {
              headers: ['运算符', '含义', '示例', '结果'],
              rows: [
                ['&', '按位与', '6 & 3', '2'],
                ['|', '按位或', '6 | 3', '7'],
                ['^', '按位异或', '6 ^ 3', '5'],
                ['~', '按位取反', '~6', '-7'],
                ['<<', '左移', '3 << 1', '6'],
                ['>>', '右移', '6 >> 1', '3']
              ]
            },
            code: `print(6 & 3)
print(6 | 3)
print(6 ^ 3)
print(~6)
print(3 << 1)
print(6 >> 1)
print(bin(6), bin(3))`
          },
          {
            heading: '优先级与结合性',
            text: '表达式按优先级从高到低计算：括号、幂、正负号、乘除取余、加减、位移、位运算、比较、身份与成员、逻辑、赋值。同一优先级的运算符按结合性计算，大多数从左到右，幂运算从右到左。优先级记不清时，直接加括号是最可靠的做法。',
            table: {
              headers: ['优先级', '运算符', '结合性'],
              rows: [
                ['1', '()', '从左到右'],
                ['2', '**', '从右到左'],
                ['3', '+x、-x、~x', '从右到左'],
                ['4', '*、/、//、%', '从左到右'],
                ['5', '+、-', '从左到右'],
                ['6', '<<、>>', '从左到右'],
                ['7', '&', '从左到右'],
                ['8', '^', '从左到右'],
                ['9', '|', '从左到右'],
                ['10', '比较、in、is', '从左到右'],
                ['11', 'not', '从右到左'],
                ['12', 'and', '从左到右'],
                ['13', 'or', '从左到右'],
                ['14', '=、+=、-= 等', '从右到左']
              ]
            },
            code: `print(2 + 3 * 4 ** 2)
print((2 + 3) * 4 ** 2)
print(2 ** 3 ** 2)
print((2 ** 3) ** 2)
print(not True or True)
print(not (True or True))`
          }
        ],
        codeExample: `# 综合运算：计算购物总价并判断是否满减
unit_price = 19.9
quantity = 6
total = unit_price * quantity
discount = 20 if total >= 100 else 0
payable = total - discount
print(f"总价: {total:.2f}")
print(f"优惠: {discount:.2f}")
print(f"应付: {payable:.2f}")`,
        takeaways: [
          '运算符分为算术、比较、赋值、逻辑、成员、身份和位运算',
          '/ 返回浮点数，`//` 返回整除结果，`%` 的符号与除数一致',
          '`and` 和 `or` 返回操作数本身，并具有短路特性',
          '优先级不确定时使用括号，既安全又易读'
        ],
        tips: [
          '不要用 `is` 比较数值或字符串，`is` 只适合判断 `None` 和单例对象。',
          '复合赋值运算符会先计算右侧，再与左侧当前值运算。'
        ]
      }
    }
  ]
};

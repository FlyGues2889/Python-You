import { TutorialStage } from '../../tutorialData';

export const stage3: TutorialStage = {

  id: 'stage3',
  title: 'Python 控制流',
  icon: 'alt_route',
  topics: [
    {
      id: 'p3_ifelse',
      title: '条件判断 if / else',
      stage: 'Python 控制流',
      summary: '`if`、`elif`、`else` 的分支结构、条件表达式与模式匹配。',
      content: {
        overview: '条件判断让程序根据表达式的真假选择执行路径。`if` 语句检查一个条件，条件成立时执行对应代码块；`elif` 提供额外分支；`else` 处理所有条件都不成立的情况。多个分支互斥，只有第一个成立的分支会被执行。',
        sections: [
          {
            heading: '基本语法与执行顺序',
            text: '`if`、`elif`、`else` 后面必须写冒号，子代码块通过缩进划分。解释器自上而下依次判断条件，遇到第一个为真的分支就执行该分支，并跳过其余分支。`elif` 可以出现多次，`else` 最多一次且必须放在最后。条件表达式可以是比较运算、逻辑运算，也可以直接使用对象本身。',
            code: `score = 88

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "D"

print(f"分数 {score}，等级 {grade}")`,
            notes: '缩进不一致会触发 `IndentationError`。同一代码块内必须使用相同的缩进量，PEP 8 建议每级 4 个空格。'
          },
          {
            heading: '条件表达式与真值',
            text: '比较运算符返回布尔值，`and`、`or`、`not` 用于组合条件。条件位置可以直接放对象，解释器会按真值规则判断：`None`、数值零、空字符串和空容器为假，其余为真。判断对象是否为空时，直接写 `if items:` 比 `if len(items) > 0:` 更简洁。',
            table: {
              headers: ['写法', '含义', '说明'],
              rows: [
                ['`score >= 60`', '比较运算', '返回 True 或 False'],
                ['`0 <= score <= 100`', '链式比较', '两个条件同时成立'],
                ['is_member and `score >= 80`', '逻辑与', '两侧都为真才成立'],
                ['not items', '逻辑非', '容器为空时为 True'],
                ['`if value is None:`', '身份判断', '判断空值应使用 is']
              ]
            },
            code: `items = []
value = None

if not items:
    print("列表为空")

if value is None:
    print("value 是 None")

age = 25
if 18 <= age < 60:
    print("处于劳动年龄范围")`
          },
          {
            heading: '条件表达式（三元运算）',
            text: '简单的二选一赋值可以用条件表达式写成一行，语法为「值1 `if` 条件 `else` 值2」。条件成立返回前面的值，否则返回后面的值。嵌套条件表达式可以继续叠加，但超过两层后应改为 `if` 语句，避免阅读困难。',
            code: `score = 72
status = "及格" if score >= 60 else "不及格"
print(status)

level = "优秀" if score >= 90 else "及格" if score >= 60 else "不及格"
print(level)`
          },
          {
            heading: 'match-case 模式匹配',
            text: 'Python 3.10 引入 `match-case`，用于按结构或值匹配。`case` 后可以写字面量、多个用竖线分隔的选项、序列模式、映射模式和守卫条件。下划线 _ 是通配模式，匹配任何值。`match-case` 适合分支较多且需要解构数据的场景，普通范围判断仍以 `if-elif` 为主。',
            code: `command = ("move", 10, 20)

match command:
    case ("move", x, y):
        print(f"移动到 ({x}, {y})")
    case ("quit",):
        print("退出")
    case _:
        print("未知命令")`
          },
          {
            heading: '常见错误',
            text: '条件判断中最常见的错误包括把赋值号 `=` 当成比较号 `==`、用 `==` 直接比较浮点数、以及分支顺序不合理导致某些条件永远无法到达。浮点数受二进制表示限制，比较时应判断差值是否小于容差。范围判断应从范围小到范围大排列，或使用互不重叠的条件。',
            code: `a = 0.1 + 0.2
b = 0.3
print("直接比较:", a == b)
print("容差比较:", abs(a - b) < 1e-9)

# 下面这行把 == 写成 =，会触发 SyntaxError
# if value = 5:
#     print("无法运行")`,
            callouts: [
              {
                variant: 'error',
                label: '注意',
                content: '`if` 语句的条件末尾必须写冒号。把 `==` 写成 `=` 不会得到布尔值，而是触发 `SyntaxError`。'
              }
            ]
          }
        ],
        codeExample: `def classify(number):
    if number > 0:
        return "正数"
    if number < 0:
        return "负数"
    return "零"

for value in (12, -5, 0):
    print(value, classify(value))`,
        takeaways: [
          '`if`、`elif`、`else` 互斥，只执行第一个成立的分支',
          '条件可以直接使用对象，空值和零值按假处理',
          '简单二选一可以用条件表达式，复杂分支仍用 `if` 语句',
          '`match-case` 适合结构化匹配，普通范围判断用 `if-elif`'
        ],
        tips: ['范围判断按从窄到宽排列，避免前面的条件覆盖后面的情况。', '嵌套层级过深时，把不满足条件的情况提前返回，可以减少缩进。']
      }
    },
    {
      id: 'p3_while',
      title: 'while 循环',
      stage: 'Python 控制流',
      summary: '`while` 循环的语法、`break`、`continue`、`else` 与死循环防范。',
      content: {
        overview: '`while` 循环在条件为真时反复执行同一段代码，适合循环次数无法预先确定的场景。循环变量需要在进入循环前初始化，并在循环体内更新，否则条件永远成立，形成死循环。',
        sections: [
          {
            heading: '基本语法与执行流程',
            text: '`while` 后写条件表达式和冒号，缩进部分为循环体。每轮循环开始前重新判断条件，为真则执行循环体，为假则退出。循环体必须改变影响条件的变量，或者通过 `break` 主动结束。计数循环、状态循环和交互式读取都适合用 `while` 实现。',
            code: `count = 1
total = 0

while count <= 5:
    total += count
    print(f"第 {count} 轮，累计 {total}")
    count += 1

print("最终结果:", total)`
          },
          {
            heading: 'break、continue 与 else',
            text: '`break` 立即结束整个循环，`continue` 跳过本轮剩余语句并进入下一轮条件判断。`while` 的 `else` 子句在循环因条件为假而自然结束时执行，被 `break` 中断时不会执行。这一结构适合「循环结束后判断是否找到目标」的场景。',
            code: `number = 1
while number <= 10:
    if number == 6:
        print("找到 6，提前结束")
        break
    number += 1
else:
    print("没有找到 6")

print("循环结束后的 number:", number)`,
            callouts: [
              {
                variant: 'primary',
                label: '执行规则',
                content: '`else` 是否执行只取决于循环是否被 `break` 中断，与循环体内部是否出现异常无关。'
              }
            ]
          },
          {
            heading: '死循环的识别与避免',
            text: '条件恒为真、循环体内没有 `break`，或者循环变量没有更新，都会导致死循环。编写时应确认三点：循环变量有初值，循环体内会改变该变量，条件最终会变为假。需要人为构造无限循环时，使用 `while True` 并在明确位置 `break`，便于阅读。',
            code: `# 安全的计数循环
count = 0
while count < 3:
    print("第", count + 1, "次")
    count += 1

# 有意为之的无限循环，由 break 退出
attempt = 0
while True:
    attempt += 1
    if attempt >= 3:
        print("达到最大尝试次数")
        break`
          },
          {
            heading: '常见应用',
            text: '`while` 常用于按位拆分数字、读取不定长输入、重试操作和状态机。与 `for` 相比，`while` 更关注「条件是否仍然成立」，不依赖可迭代对象。循环次数已知或需要遍历序列时，`for` 更清晰。',
            code: `number = 12345
digits = []

while number > 0:
    digits.append(number % 10)
    number //= 10

print("各位数字:", digits)
print("数字之和:", sum(digits))`
          }
        ],
        codeExample: `balance = 1000
rate = 0.03
years = 0

while balance < 2000:
    balance *= 1 + rate
    years += 1

print(f"{years} 年后余额为 {balance:.2f}")`,
        takeaways: [
          '`while` 在条件为真时重复执行，适合次数不确定的场景',
          '循环变量必须有初值，并在循环体内更新',
          '`break` 立即退出，`continue` 跳过本轮剩余语句',
          '`while-else` 的 `else` 只在循环自然结束时执行'
        ],
        tips: ['循环次数已知时优先使用 `for`，减少死循环的可能。', '写 `while True` 时，确保循环体内存在可达的 `break`。']
      }
    },
    {
      id: 'p3_for',
      title: 'for 循环',
      stage: 'Python 控制流',
      summary: '`for` 遍历、`range` 参数、嵌套循环与 `for-else`。',
      content: {
        overview: '`for` 循环遍历可迭代对象中的元素，按顺序取出每一项执行循环体。列表、元组、字符串、字典、集合、文件和 `range()` 都可以作为遍历对象。`for` 不需要手动维护索引，也不依赖循环条件。',
        sections: [
          {
            heading: '遍历可迭代对象',
            text: '`for` 语句由循环变量和可迭代对象组成，每轮取出一个元素绑定到循环变量。遍历字符串得到单个字符，遍历字典得到键，遍历文件得到行。循环次数由可迭代对象的长度决定，循环体不能直接改变遍历顺序。',
            code: `languages = ["Python", "Java", "C"]
for language in languages:
    print(language, len(language))

text = "abc"
for char in text:
    print(char)

user = {"name": "Alice", "age": 18}
for key in user:
    print(key, user[key])`
          },
          {
            heading: 'range() 的三种形式',
            text: '`range()` 生成整数序列，不直接创建列表。`range(stop)` 从 0 开始，`range(start, stop)` 指定起点，`range(start, stop, step)` 指定步长。区间左闭右开，`stop` 本身不包含在内。`step` 为负数时从大到小生成。',
            table: {
              headers: ['写法', '生成范围', '示例结果'],
              rows: [
                ['`range(5)`', '0 到 4', '0, 1, 2, 3, 4'],
                ['`range(2, 6)`', '2 到 5', '2, 3, 4, 5'],
                ['`range(0, 10, 3)`', '0 到 9，步长 3', '0, 3, 6, 9'],
                ['`range(5, 0, -1)`', '5 到 1，步长 -1', '5, 4, 3, 2, 1'],
                ['list(range(3))', '转换为列表', '[0, 1, 2]']
              ]
            },
            code: `for i in range(5):
    print(i, end=" ")
print()

for i in range(2, 6):
    print(i, end=" ")
print()

for i in range(10, 0, -3):
    print(i, end=" ")
print()`
          },
          {
            heading: '嵌套循环',
            text: '`for` 可以嵌套，外层每执行一次，内层完整执行一轮。嵌套常用于处理二维数据、生成组合和打印图形。内外层循环变量应使用不同名称，避免相互覆盖。嵌套层数较多时，应把内层逻辑提取为函数。',
            code: `for row in range(1, 4):
    for col in range(1, 4):
        print(f"{row * col:3d}", end="")
    print()

matrix = [[1, 2], [3, 4]]
for row in matrix:
    for value in row:
        print(value, end=" ")
    print()`
          },
          {
            heading: 'for-else 与提前退出',
            text: '`for` 循环同样支持 `else` 子句，循环自然结束才执行，被 `break` 中断则跳过。这个结构适合查找场景：找到目标时 `break`，`else` 中处理未找到的情况。也可以用标志变量或函数返回值替代，选择可读性更好的写法。',
            code: `target = 7
numbers = [1, 3, 5, 7, 9]

for number in numbers:
    if number == target:
        print("找到目标:", number)
        break
else:
    print("未找到目标")`
          }
        ],
        codeExample: `scores = [88, 92, 79, 95, 67]
total = 0
for score in scores:
    total += score

print("总分:", total)
print("平均分:", round(total / len(scores), 1))`,
        takeaways: [
          '`for` 遍历可迭代对象，不需要手动维护索引',
          '`range()` 区间左闭右开，第三个参数控制步长',
          '嵌套循环中外层执行一次，内层完整执行一轮',
          '`for-else` 的 `else` 只在循环未被 `break` 中断时执行'
        ],
        tips: [
          '需要同时取得索引和元素时使用 `enumerate()`，不要手写计数器。',
          '遍历字典需要键和值时使用 `items()`，直接遍历只得到键。'
        ]
      }
    },
    {
      id: 'p3_input',
      title: '交互输入 input()',
      stage: 'Python 控制流',
      summary: '`input()` 的返回值、数字转换、多值读取与输入校验。',
      content: {
        overview: '`input()` 从标准输入读取一行文本，并把内容作为字符串返回。程序可以用它接收用户输入，再通过类型转换和校验得到需要的数据。读取过程中解释器会暂停，直到用户按下回车或输入流结束。',
        sections: [
          {
            heading: '返回值与提示文字',
            text: '`input()` 的参数会作为提示输出到终端，末尾不加换行。返回值始终是 `str`，不包含行尾换行符。即使输入的是数字，得到的也是文本，参与算术运算前必须转换。标准输入被关闭时，`input()` 会触发 `EOFError`。',
            code: `# 在终端中运行时可交互输入
name = input("请输入姓名: ")
print("类型:", type(name).__name__)
print("内容:", name)`,
            notes: '本项目的交互终端页面不支持 `input()`，需要输入的程序请在编辑器或终端面板中运行。教程示例为便于直接运行，常使用字符串模拟输入内容。'
          },
          {
            heading: '转换为数字',
            text: '整数使用 `int()`，小数使用 `float()`。转换前可以先调用 `strip()` 去除首尾空白，避免多余空格导致失败。用户输入的内容无法预知，格式错误会触发 `ValueError`，实际程序应捕获异常并提示重新输入。',
            code: `raw = " 18 "
age = int(raw.strip())
print("年龄:", age, "明年:", age + 1)

raw_price = "19.90"
price = float(raw_price)
print("两件总价:", price * 2)

try:
    int("abc")
except ValueError as exc:
    print("ValueError:", exc)`
          },
          {
            heading: '一次读取多个值',
            text: '一行中输入多个值时，先用 `split()` 按空白或指定分隔符拆分，再用 `map()` 批量转换。`map()` 返回迭代器，可以用 `list()` 接收，也可以直接解包。拆分后的数量必须与接收变量一致，否则触发 `ValueError`。',
            code: `line = "10 20 30"
parts = line.split()
numbers = list(map(int, parts))
print("拆分:", parts)
print("转换:", numbers)
print("总和:", sum(numbers))

a, b = map(int, "3 5".split())
print("a + b =", a + b)`
          },
          {
            heading: '输入校验与重试',
            text: '需要确保输入合法时，通常使用循环反复读取，直到转换成功。把读取和校验封装成函数，可以让主流程更清晰。校验失败时给出具体原因，而不是只提示「输入错误」。',
            code: `def read_int(prompt):
    while True:
        raw = input(prompt)
        try:
            return int(raw)
        except ValueError:
            print("请输入整数")

# 下面用固定值模拟交互过程
for raw in ("abc", "18"):
    try:
        value = int(raw)
    except ValueError:
        print(f"{raw!r} 不是整数，重新输入")
    else:
        print("读取成功:", value)
        break`
          }
        ],
        codeExample: `# 模拟一行输入并计算平均分
raw = "80 92 75"
scores = list(map(int, raw.split()))
print("成绩:", scores)
print(f"平均分: {sum(scores) / len(scores):.1f}")`,
        takeaways: [
          '`input()` 返回字符串，提示文字会先输出',
          '数字输入必须用 `int()` 或 `float()` 转换',
          '非法输入触发 `ValueError`，应捕获并提示重试',
          '多个值先用 `split()` 拆分，再用 `map()` 转换'
        ],
        tips: [
          '读取数字前先 `strip()`，可以避免首尾空格导致的转换失败。',
          '交互终端页面不支持 `input()`，需要输入的程序在编辑器或终端面板中运行。'
        ]
      }
    },
    {
      id: 'p3_formatting',
      title: '字符串格式化',
      stage: 'Python 控制流',
      summary: '`f-string`、格式说明符、对齐、精度与 `str.format`。',
      content: {
        overview: '字符串格式化把变量和表达式嵌入文本，生成可读的输出。Python 3 提供 `f-string`、`str.format()` 和 `%` 运算符三种方式，其中 `f-string` 语法最直接，也是新代码的推荐写法。格式说明符可以控制宽度、对齐、精度、进制和千分位。',
        sections: [
          {
            heading: 'f-string 基本用法',
            text: '`f-string` 在字符串前加 f 或 F，花括号中可以直接写变量、运算表达式、函数调用和属性访问。花括号内不能出现反斜杠，需要换行时使用三引号。输出字面量花括号时写成双花括号。',
            code: `name = "Alice"
age = 18
price = 19.9

print(f"{name} 今年 {age} 岁")
print(f"明年 {age + 1} 岁")
print(f"姓名长度: {len(name)}")
print(f"价格: {price:.2f}")
print(f"字面量花括号: {{name}}")`
          },
          {
            heading: '格式说明符',
            text: '格式说明符写在冒号之后，语法为 [[填充]对齐][符号][宽度][,][.精度][类型]。对齐字符 <、>、^ 分别表示左对齐、右对齐和居中。类型 d 表示整数，f 表示定点小数，e 表示科学计数法，`%` 表示百分比，b、o、x 表示二进制、八进制和十六进制。',
            table: {
              headers: ['写法', '含义', '示例输出'],
              rows: [
                ['{value:.2f}', '保留两位小数', '3.14'],
                ['{value:>8}', '右对齐，宽度 8', '   Python'],
                ['{value:<8}', '左对齐，宽度 8', 'Python  '],
                ['{value:^8}', '居中，宽度 8', ' Python '],
                ['{value:08d}', '补零，宽度 8', '00000042'],
                ['{value:,}', '千分位分隔', '1,234,567'],
                ['{value:.1%}', '百分比，一位小数', '85.6%'],
                ['{value:x}', '十六进制小写', 'ff'],
                ['{`value=}`', '输出表达式和值', '`value=42`']
              ]
            },
            code: `value = 42
ratio = 0.856
amount = 1234567.89

print(f"[{value:>8}]")
print(f"[{value:<8}]")
print(f"[{value:^8}]")
print(f"{value:08d}")
print(f"{amount:,.2f}")
print(f"{ratio:.1%}")
print(f"{value:x}")
print(f"{value=}")
print(f"{value:b}")`
          },
          {
            heading: 'str.format() 与 % 运算符',
            text: '`str.format()` 使用花括号占位，可以按位置、关键字或属性访问。% 运算符沿用 C 语言风格，常见于旧代码和日志模块。三种方式都能完成格式化，同一项目中应保持统一，新代码优先使用 `f-string`。',
            code: `name = "Alice"
age = 18

print("{} 今年 {} 岁".format(name, age))
print("{0} {1} {0}".format("A", "B"))
print("{name} 今年 {age} 岁".format(name=name, age=age))
print("%s 今年 %d 岁" % (name, age))
print("%.2f" % 3.14159)`
          },
          {
            heading: '常见问题',
            text: '`f-string` 中花括号必须成对，缺少右花括号会触发 `SyntaxError`。格式说明符与值类型不匹配会触发 `ValueError`，例如对字符串使用 d。宽度设置过小时内容不会被截断，而是完整输出。需要输出百分号本身时写成 `%%`。',
            code: `value = 3.14159
print(f"{value:.2f}")
print(f"{value:10.2f}")
print(f"{value:<10.2f}")

print(f"完成度 {0.75:.0%}")
print("字面量百分号: 100%%")`
          }
        ],
        codeExample: `items = [("apple", 3, 4.5), ("banana", 12, 2.0), ("orange", 5, 6.8)]

print(f"{'商品':<8}{'数量':>6}{'单价':>8}{'小计':>10}")
for name, count, price in items:
    print(f"{name:<8}{count:>6}{price:>8.2f}{count * price:>10.2f}")`,
        takeaways: [
          '`f-string` 在字符串前加 f，花括号中嵌入表达式',
          '格式说明符控制宽度、对齐、精度、进制和千分位',
          '`str.format()` 和 `%` 运算符仍常见于旧代码',
          '新代码优先使用 `f-string`，同一项目保持风格统一'
        ],
        tips: ['调试时使用 f"{`value=}"`，可以同时输出变量名和值。', '表格输出使用等宽字体，并给每列设置固定宽度，才能对齐。']
      }
    },
    {
      id: 'p3_pass',
      title: 'pass 占位语句',
      stage: 'Python 控制流',
      summary: '`pass` 的占位作用、与注释和省略号的区别。',
      content: {
        overview: '`pass` 是空语句，执行时不做任何操作。它用于满足语法对代码块非空的要求，常见于尚未实现的函数、类和分支，也用于临时占位。`pass` 与注释不同，它是真实语句，会被解释器执行。',
        sections: [
          {
            heading: '语法作用',
            text: 'Python 要求复合语句的代码块至少包含一条语句。函数体、类体、`if` 分支、循环体暂时没有内容时，写入 `pass` 可以保持语法完整。`pass` 不改变程序状态，也不产生输出。',
            code: `def not_implemented():
    pass

class Empty:
    pass

if True:
    pass

for _ in range(3):
    pass

print("程序正常结束")`
          },
          {
            heading: '占位与后续实现',
            text: '开发初期可以先用 `pass` 搭出函数和类的结构，再逐步补充实现。占位处应配合 TODO 注释说明待完成的内容，避免长期遗留空实现。`pass` 只解决语法问题，不提供任何默认行为。',
            code: `def load_config(path):
    # TODO: 读取并解析配置文件
    pass

class Plugin:
    # TODO: 定义插件接口
    pass

print("占位结构创建完成")`
          },
          {
            heading: 'pass、注释与省略号',
            text: '注释会被解释器忽略，不能充当代码块中的语句。省略号 ... 是 Ellipsis 对象，也是合法表达式，可以作为占位，但语义上更偏向「有意省略」。`pass` 明确表示「这里暂时什么都不做」，是最常用的占位写法。',
            table: {
              headers: ['写法', '是否为语句', '典型用途'],
              rows: [
                ['pass', '是', '空函数、空类、空分支占位'],
                ['# 注释', '否', '说明文字，不能填充空代码块'],
                ['...', '是', '类型存根、抽象接口中有意省略'],
                ['return None', '是', '函数提前结束并返回空值']
              ]
            },
            code: `def with_pass():
    pass

def with_ellipsis():
    ...

print(with_pass())
print(with_ellipsis())
print(type(...).__name__)`
          },
          {
            heading: '常见误用',
            text: '`pass` 不应被用来吞掉异常或掩盖未完成的逻辑。在 `except` 块中只写 `pass` 会让错误静默消失，增加排查难度；在循环中写 `pass` 则可能让循环空转。需要忽略异常时，至少记录日志或注明原因。',
            code: `try:
    value = int("abc")
except ValueError:
    print("转换失败，已记录")

# 不推荐：异常被静默吞掉
# try:
#     value = int("abc")
# except ValueError:
#     pass`
          }
        ],
        codeExample: `def process(items):
    for item in items:
        if item is None:
            pass
        else:
            print("处理:", item)

process([1, None, 3])`,
        takeaways: [
          '`pass` 是空语句，执行时不产生任何操作',
          '函数、类、分支暂时没有内容时用 `pass` 保持语法完整',
          '注释不能填充空代码块，省略号是另一种合法占位',
          '不要用 `pass` 静默吞掉异常'
        ],
        tips: ['占位处配合 TODO 注释，方便后续搜索和补充。', '空实现较多的模块，应尽早补齐或删除，避免遗留死代码。']
      }
    },
    {
      id: 'p3_nested_break',
      title: '嵌套循环中的 break 与 continue',
      stage: 'Python 控制流',
      summary: '嵌套循环中 `break` 与 `continue` 的作用范围和多层退出。',
      content: {
        overview: '`break` 和 `continue` 只作用于当前所在的最近一层循环。嵌套循环中，内层的 `break` 不会跳出外层，内层的 `continue` 也只跳过内层本轮。需要一次退出多层时，可以使用标志变量、函数返回或循环 `else` 结构。',
        sections: [
          {
            heading: '作用范围',
            text: '`break` 结束最近一层的循环，程序继续执行该循环之后的语句。`continue` 跳过最近一层循环的剩余部分，进入下一轮。外层循环不受内层控制语句影响，仍会按自己的条件继续执行。',
            code: `for i in range(1, 4):
    print("外层", i)
    for j in range(1, 4):
        if j == 2:
            break
        print("  内层", j)

print("循环结束")`
          },
          {
            heading: '用标志变量退出多层',
            text: '需要在内层满足条件时退出所有循环，可以设置一个布尔标志，每层循环都检查该标志。标志变量应在进入循环前初始化，退出后根据标志判断结果。这种写法直观，但层数多时判断语句会重复。',
            code: `found = False

for i in range(3):
    for j in range(3):
        if i * j == 2:
            found = True
            break
    if found:
        break

print("找到组合:", found)`
          },
          {
            heading: '封装为函数',
            text: '把嵌套循环放进函数，找到目标后直接 `return`，可以一次退出所有层级，是最清晰的写法。函数还能把查找逻辑与调用方分离，便于复用和测试。返回值可以携带找到的元素或索引。',
            code: `def find_pair(matrix, target):
    for row in range(len(matrix)):
        for col in range(len(matrix[row])):
            if matrix[row][col] == target:
                return row, col
    return None

matrix = [[1, 2], [3, 4]]
print(find_pair(matrix, 4))
print(find_pair(matrix, 9))`
          },
          {
            heading: 'continue 与循环 else',
            text: '`continue` 适合跳过不满足条件的元素，让主逻辑保持在较浅的缩进层级。循环的 `else` 子句只在没有 `break` 时执行，可以与 `break` 配合表达「找到即停止，否则执行兜底逻辑」。',
            code: `numbers = [1, 2, 3, 4, 5, 6]

for number in numbers:
    if number % 2:
        continue
    print("偶数:", number)

for number in numbers:
    if number > 10:
        print("找到大于 10 的数")
        break
else:
    print("没有大于 10 的数")`
          }
        ],
        codeExample: `target = 6

def find_product(target):
    for a in range(1, 10):
        for b in range(1, 10):
            if a * b == target:
                return a, b
    return None

result = find_product(target)
print("找到组合:", result)`,
        takeaways: [
          '`break` 和 `continue` 只影响最近一层循环',
          '标志变量可以让外层循环感知内层结果',
          '封装为函数并用 `return` 退出，是多层退出的清晰写法',
          '循环 `else` 适合表达「找到就停，否则兜底」'
        ],
        tips: [
          '嵌套超过两层时，优先考虑拆分函数或使用 `itertools.product`。',
          '标志变量命名应表达含义，例如 found、matched，而不是 flag。'
        ]
      }
    },
    {
      id: 'p3_builtins',
      title: '内置函数 min、max、sum',
      stage: 'Python 控制流',
      summary: '`min`、`max`、`sum` 的参数、`key` 与空序列处理。',
      content: {
        overview: '`min()`、`max()` 和 `sum()` 是对序列做聚合计算的常用内置函数。`min()` 和 `max()` 返回最小值和最大值，`sum()` 返回元素总和。三者都接受可迭代对象，`min()` 和 `max()` 还支持 `key` 参数，`sum()` 支持起始值。',
        sections: [
          {
            heading: '基本用法',
            text: '`min()` 和 `max()` 可以接收多个位置参数，也可以接收一个可迭代对象。`sum()` 只接收一个可迭代对象，第二个参数为起始值，默认为 0。传入空序列时，`min()` 和 `max()` 会触发 `ValueError`，`sum()` 返回起始值。',
            code: `numbers = [7, 3, 9, 1]
print(min(numbers))
print(max(numbers))
print(sum(numbers))
print(sum(numbers, 100))

print(min(7, 3, 9, 1))
print(max("apple", "banana", key=len))

print(sum([], 10))

try:
    min([])
except ValueError as exc:
    print("ValueError:", exc)`
          },
          {
            heading: 'key 参数',
            text: '`min()` 和 `max()` 的 `key` 接收一个函数，元素先传给该函数，再按返回值比较。返回的是原元素，而不是 `key` 的结果。`key` 适合按字符串长度、字典字段或自定义规则比较。多个元素 `key` 相同时，返回最先出现的那个。',
            code: `words = ["Python", "C", "JavaScript", "Go"]
print(max(words, key=len))
print(min(words, key=len))

students = [
    {"name": "Alice", "score": 88},
    {"name": "Bob", "score": 95},
    {"name": "Cara", "score": 79},
]
best = max(students, key=lambda item: item["score"])
print(best)
print(best["name"])`
          },
          {
            heading: 'default 与生成器',
            text: '`min()` 和 `max()` 支持 `default` 参数，序列为空时返回默认值而不是抛出异常。三者都可以接收生成器表达式，避免创建中间列表。`sum()` 对布尔序列求和可以得到 `True` 的个数。',
            code: `values = []
print(min(values, default=None))
print(max(values, default=0))

print(sum(x ** 2 for x in range(5)))

flags = [True, False, True, True]
print("True 的个数:", sum(flags))

print(min((x for x in range(10) if x % 3 == 0), default=-1))`
          },
          {
            heading: '常见错误',
            text: '对空序列调用 `min()` 或 `max()` 而不提供 `default` 会触发 `ValueError`。`sum()` 不能直接对字符串列表求和，字符串拼接应使用 `join()`。对字典直接调用 `sum()` 会累加键而不是值，需要明确遍历 `values()`。',
            code: `try:
    print(max([]))
except ValueError as exc:
    print("ValueError:", exc)

try:
    print(sum(["a", "b"]))
except TypeError as exc:
    print("TypeError:", exc)

scores = {1: 88, 2: 95}
print("键之和:", sum(scores))
print("值之和:", sum(scores.values()))`
          }
        ],
        codeExample: `scores = [88, 92, 79, 95, 67]
print("最低分:", min(scores))
print("最高分:", max(scores))
print("总分:", sum(scores))
print("平均分:", round(sum(scores) / len(scores), 1))`,
        takeaways: [
          '`min`、`max`、`sum` 接收可迭代对象，`min` 和 `max` 也接收多个位置参数',
          '`key` 参数决定比较依据，返回的仍是原元素',
          '空序列调用 `min` 或 `max` 时使用 `default` 避免异常',
          '`sum` 用于数值求和，字符串拼接使用 `join`'
        ],
        tips: [
          '需要同时得到最小值和最大值时，分别调用 `min` 和 `max` 即可，数据量很大时再考虑单次遍历。',
          '`sum` 的起始值可以用于累加非零初始值，例如 `sum(values, 100)`。'
        ]
      }
    },
    {
      id: 'p3_loop_else',
      title: 'while-else 与 for-else 应用场景',
      stage: 'Python 控制流',
      summary: '`for-else` 与 `while-else` 的执行规则和适用场景。',
      content: {
        overview: '`for` 和 `while` 都可以带 `else` 子句。`else` 在循环自然结束时执行，被 `break` 中断时跳过。这个结构适合表达「查找成功就停止，否则执行兜底逻辑」，但理解成本较高，团队代码中应谨慎使用。',
        sections: [
          {
            heading: '执行规则',
            text: '循环正常结束包括条件变为假、可迭代对象耗尽两种情况。只要循环体内执行了 `break`，`else` 就不会运行。`continue` 不影响 `else`，异常退出也不会执行 `else`。`else` 与循环体同级缩进，不属于循环体。',
            code: `for number in [1, 3, 5]:
    if number == 3:
        print("找到 3")
        break
else:
    print("没有找到 3")

for number in [1, 3, 5]:
    if number == 4:
        print("找到 4")
        break
else:
    print("没有找到 4")`
          },
          {
            heading: '查找场景',
            text: '循环 `else` 最常见的用途是查找：找到目标时 `break`，`else` 处理未找到。相比标志变量，这种写法少一个变量，但要求读者理解 `else` 的语义。返回值需要区分「找到」和「未找到」时，封装为函数通常更清晰。',
            code: `def find_index(items, target):
    for index, item in enumerate(items):
        if item == target:
            return index
    return -1

numbers = [10, 20, 30]
print(find_index(numbers, 20))
print(find_index(numbers, 99))

for index, item in enumerate(numbers):
    if item == 30:
        print("索引:", index)
        break
else:
    print("未找到")`
          },
          {
            heading: 'while-else',
            text: '`while` 的 `else` 在条件变为假时执行，被 `break` 中断时跳过。它适合「循环直到满足某个条件，超时则兜底」的场景。循环条件本身已经表达了结束原因时，`else` 可能并不是最直观的写法。',
            code: `count = 0
while count < 3:
    print("尝试", count + 1)
    count += 1
else:
    print("尝试次数用尽")

count = 0
while count < 5:
    if count == 2:
        print("提前成功")
        break
    count += 1
else:
    print("未成功")`
          },
          {
            heading: '可读性取舍',
            text: '循环 `else` 不属于常见语法，阅读者容易误以为 `else` 在循环条件不成立时总会执行。团队代码中，如果 `else` 能让逻辑更短且团队成员熟悉该语法，可以使用；否则用标志变量或函数返回更稳妥。',
            table: {
              headers: ['写法', '优点', '缺点'],
              rows: [
                ['for-else', '少一个标志变量', '语义不直观，容易误解'],
                ['标志变量', '逻辑显式，容易调试', '多一个变量和判断'],
                ['函数返回', '结构清晰，可复用', '需要额外定义函数'],
                ['`any()` / `all()`', '表达力强，代码短', '只适合布尔判断场景']
              ]
            },
            code: `numbers = [2, 4, 6]
has_odd = any(number % 2 for number in numbers)
print("是否存在奇数:", has_odd)

all_positive = all(number > 0 for number in numbers)
print("是否全部为正:", all_positive)`
          }
        ],
        codeExample: `def is_prime(number):
    if number < 2:
        return False
    for divisor in range(2, int(number ** 0.5) + 1):
        if number % divisor == 0:
            return False
    return True

for value in (2, 9, 17):
    print(value, is_prime(value))`,
        takeaways: [
          '循环 `else` 在自然结束时执行，被 `break` 中断时跳过',
          '`for-else` 适合表达查找成功与未找到两种结果',
          '`while-else` 适合条件驱动并需要兜底的场景',
          '可读性优先，必要时改用标志变量或函数返回'
        ],
        tips: ['`else` 与循环体同级缩进，不要误写进循环体内部。', '团队不熟悉该语法时，用函数封装查找逻辑更稳妥。']
      }
    },
    {
      id: 'p3_iter_tools',
      title: 'enumerate 与 zip 正式教学',
      stage: 'Python 控制流',
      summary: '`enumerate` 与 `zip` 的配对遍历、解压和长度处理。',
      content: {
        overview: '`enumerate()` 在遍历时同时提供索引和元素，`zip()` 把多个可迭代对象按位置配对。两者都返回迭代器，适合在 `for` 循环中直接使用，可以避免手写计数器或按下标访问多个序列。',
        sections: [
          {
            heading: 'enumerate()',
            text: '`enumerate(iterable, start=0)` 返回 (索引, 元素) 二元组。`start` 指定索引起始值，默认为 0。索引由 `enumerate` 生成，不受元素内容影响。需要同时输出序号和内容时，比 `range(len(...))` 更直接。',
            code: `languages = ["Python", "Java", "C"]

for index, language in enumerate(languages):
    print(index, language)

for rank, language in enumerate(languages, start=1):
    print(f"第 {rank} 名: {language}")

pairs = list(enumerate(languages))
print(pairs)`
          },
          {
            heading: 'zip()',
            text: '`zip(*iterables)` 从每个可迭代对象中依次取出一个元素，组成元组。结果长度等于最短的输入长度，多余元素被忽略。Python 3.10 起可以使用 `strict=True`，长度不一致时抛出 `ValueError`。`zip()` 返回迭代器，遍历一次后耗尽。',
            code: `names = ["Alice", "Bob", "Cara"]
scores = [88, 95, 79]

for name, score in zip(names, scores):
    print(name, score)

print(list(zip(names, scores)))

pairs = [("a", 1), ("b", 2)]
print(dict(pairs))
print(dict(zip(names, scores)))`
          },
          {
            heading: '解压与矩阵转置',
            text: '`zip(*matrix)` 可以把二维结构的行转成列，实现矩阵转置。星号把矩阵解包为多个参数传给 `zip`。转置结果是元组组成的迭代器，需要列表时再转换。输入行长度不一致时，结果按最短行截断。',
            code: `matrix = [
    [1, 2, 3],
    [4, 5, 6],
]

transposed = list(zip(*matrix))
print(transposed)

for column in zip(*matrix):
    print(column, sum(column))`
          },
          {
            heading: '常见问题',
            text: '`zip()` 默认按最短序列截断，数据长度不一致时可能静默丢失内容。需要严格校验时使用 `strict=True`。`enumerate()` 的索引是生成值，不能用来修改原序列；需要修改元素时通过索引赋值或生成新序列。',
            code: `names = ["Alice", "Bob", "Cara"]
scores = [88, 95]

print(list(zip(names, scores)))

try:
    print(list(zip(names, scores, strict=True)))
except ValueError as exc:
    print("ValueError:", exc)

for index, value in enumerate([10, 20]):
    print(index, value)`
          }
        ],
        codeExample: `names = ["Alice", "Bob", "Cara"]
scores = [88, 95, 79]

for rank, (name, score) in enumerate(zip(names, scores), start=1):
    print(f"{rank}. {name}: {score}")`,
        takeaways: [
          '`enumerate` 同时提供索引和元素，`start` 控制索引起点',
          '`zip` 按位置配对多个序列，长度默认取最短',
          '`zip(*matrix)` 可以实现矩阵转置',
          '长度不一致时使用 `strict=True` 让错误显式暴露'
        ],
        tips: ['遍历多个序列时优先使用 `zip`，避免用同一个下标访问多个列表。', '`zip` 返回迭代器，需要重复使用时先转换为列表。']
      }
    },
    {
      id: 'p3_func_tools',
      title: 'map、filter 与 sorted',
      stage: 'Python 控制流',
      summary: '`map`、`filter`、`sorted` 的用法及与推导式的取舍。',
      content: {
        overview: '`map()`、`filter()` 和 `sorted()` 是常用的函数式工具。`map()` 对每个元素应用函数并返回结果，`filter()` 保留使函数返回真的元素，`sorted()` 按指定键生成排序后的新列表。三者都可以与 `lambda` 表达式配合使用。',
        sections: [
          {
            heading: 'map()',
            text: '`map(function, iterable, ...)` 把函数依次应用到每个元素，返回迭代器。传入多个可迭代对象时，函数接收对应位置的多个参数，结果长度取最短。`map()` 是惰性的，只有迭代时才计算。需要列表时用 `list()` 转换。',
            code: `numbers = ["1", "2", "3"]
converted = map(int, numbers)
print(list(converted))

values = [1, 2, 3]
squares = map(lambda x: x ** 2, values)
print(list(squares))

sums = map(lambda a, b: a + b, [1, 2], [10, 20])
print(list(sums))`
          },
          {
            heading: 'filter()',
            text: '`filter(function, iterable)` 保留 function 返回真的元素。function 为 `None` 时，按元素本身的真值过滤，等价于筛选非空、非零值。`filter()` 同样返回迭代器。筛选条件复杂时，使用生成器表达式或列表推导式通常更易读。',
            code: `numbers = [0, 1, 2, 3, 4, 5]
evens = filter(lambda x: x % 2 == 0, numbers)
print(list(evens))

truthy = filter(None, [0, "", "a", [], [1], None])
print(list(truthy))

words = ["Python", "", "Java", ""]
print(list(filter(None, words)))`
          },
          {
            heading: 'sorted()',
            text: '`sorted(iterable, key=None, reverse=False)` 返回新列表，不修改原对象。`key` 接收一个函数，按返回值排序；`reverse=True` 表示降序。排序是稳定的，相等元素的相对顺序保持不变。需要原位排序列表时使用 `list.sort()`。',
            code: `words = ["Python", "java", "C", "javascript"]
print(sorted(words))
print(sorted(words, key=str.lower))
print(sorted(words, key=len, reverse=True))

records = [("Alice", 88), ("Bob", 95), ("Cara", 79)]
print(sorted(records, key=lambda item: item[1], reverse=True))

print("原列表:", words)`
          },
          {
            heading: '与推导式的取舍',
            text: '`map()` 和 `filter()` 适合直接复用已有函数，例如 `int`、`str.strip`、`abs`。需要复杂表达式或条件分支时，列表推导式更直观。`sorted()` 没有直接替代品，排序场景优先使用它。Python 3 中 `map()` 和 `filter()` 返回迭代器，不再返回列表。',
            table: {
              headers: ['需求', '推荐写法', '说明'],
              rows: [
                ['批量转换类型', 'list(map(int, values))', '直接复用内置函数'],
                ['按条件筛选', '`[x for x in values if x > 0]`', '条件清晰'],
                ['同时转换和筛选', '`[f(x) for x in values if cond(x)]`', '一次完成'],
                ['排序', '`sorted(values, key=...)`', '返回新列表']
              ]
            },
            code: `values = [" 1 ", " 2 ", " 3 "]
print(list(map(int, values)))
print([int(value) for value in values])

numbers = range(-3, 4)
print(list(filter(lambda x: x > 0, numbers)))
print([x for x in numbers if x > 0])`
          }
        ],
        codeExample: `records = [("Alice", 88), ("Bob", 95), ("Cara", 79)]
passed = filter(lambda item: item[1] >= 80, records)
ranked = sorted(passed, key=lambda item: item[1], reverse=True)
for name, score in ranked:
    print(f"{name}: {score}")`,
        takeaways: [
          '`map` 对每个元素应用函数，返回惰性迭代器',
          '`filter` 保留使函数返回真的元素，function 为 `None` 时按真值过滤',
          '`sorted` 返回新列表，`key` 决定排序依据，`reverse` 控制升降序',
          '复杂表达式优先使用列表推导式，可读性更好'
        ],
        tips: [
          '`map` 和 `filter` 返回迭代器，遍历一次后耗尽，需要重复使用时转成列表。',
          '排序键需要多次计算时，先构造包含键的元组再排序。'
        ]
      }
    },
    {
      id: 'p3_percent_fmt',
      title: '% 格式化详细用法',
      stage: 'Python 控制流',
      summary: '百分号格式化的占位符、宽度、精度与旧代码阅读。',
      content: {
        overview: '百分号格式化是 Python 早期的字符串格式化方式，语法沿用 C 语言的 printf。虽然新代码推荐 `f-string`，但标准库日志、旧项目和大量现有代码仍在使用这种写法，阅读和维护时需要掌握基本规则。',
        sections: [
          {
            heading: '常用占位符',
            text: '百分号后跟转换类型，常见的有 `%s` 字符串、`%d` 整数、`%f` 浮点数、`%r` `repr` 表示、`%x` 十六进制。右侧可以是单个值，也可以是元组；多个占位符必须用元组提供对应数量的值。类型不匹配会触发 `TypeError`。',
            table: {
              headers: ['占位符', '含义', '示例'],
              rows: [
                ['%s', '字符串', '"%s" % "abc"'],
                ['%d', '十进制整数', '"%d" % 42'],
                ['%f', '浮点数，默认 6 位小数', '"%f" % 3.14'],
                ['%.2f', '保留两位小数', '"%.2f" % 3.14159'],
                ['%r', 'repr 表示', '"%r" % "abc"'],
                ['%x', '十六进制小写', '"%x" % 255'],
                ['%%', '字面量百分号', '"100%%"']
              ]
            },
            code: `name = "Alice"
age = 18
price = 19.9

print("%s 今年 %d 岁" % (name, age))
print("价格: %.2f" % price)
print("十六进制: %x" % 255)
print("repr: %r" % name)
print("完成度: %d%%" % 85)`
          },
          {
            heading: '宽度、精度与对齐',
            text: '百分号格式化支持宽度和精度，写法为 %[标志][宽度][.精度]类型。宽度不足时默认右对齐，减号表示左对齐，0 表示补零。精度对浮点数表示小数位数，对字符串表示最大长度。',
            code: `value = 42
ratio = 0.856

print("[%8d]" % value)
print("[%-8d]" % value)
print("[%08d]" % value)
print("[%8.2f]" % 3.14159)
print("[%-8.2f]" % 3.14159)
print("[%.1f%%]" % (ratio * 100))`
          },
          {
            heading: '映射占位符',
            text: '占位符可以写成 `%(name)s`，右侧传入字典，按名称取值。这种写法在旧代码的模板和日志中较常见。字典缺少对应键时触发 `KeyError`。映射写法可读性优于位置元组，但仍不如 `f-string` 直接。',
            code: `user = {"name": "Alice", "age": 18}
print("%(name)s 今年 %(age)d 岁" % user)

config = {"host": "localhost", "port": 8000}
print("服务地址: %(host)s:%(port)d" % config)`
          },
          {
            heading: '与 f-string 的对比',
            text: '百分号格式化的占位符与值分离，阅读时需要来回对照；`f-string` 把表达式直接写在文本中，更直观，也支持任意表达式和格式说明符。维护旧代码时保留原有风格即可，新增代码优先使用 `f-string`。日志模块使用惰性格式化，应继续使用 `%s` 占位符，把参数作为额外参数传入。',
            code: `import logging

logging.basicConfig(level=logging.INFO)
name = "Alice"
logging.info("用户 %s 登录", name)

print(f"用户 {name} 登录")
print("%s 的长度是 %d" % (name, len(name)))`
          }
        ],
        codeExample: `items = [("apple", 3, 4.5), ("banana", 12, 2.0)]
for name, count, price in items:
    print("%-8s %6d %8.2f %10.2f" % (name, count, price, count * price))`,
        takeaways: [
          '`%s`、`%d`、`%f` 是最常用的占位符，多个值必须用元组传入',
          '宽度、精度和对齐标志写在百分号与类型之间',
          '映射占位符 `%(name)s` 接收字典',
          '新代码优先使用 `f-string`，日志模块保留惰性 `%s` 写法'
        ],
        tips: ['只有一个占位符时右侧可以省略元组，多个占位符必须使用元组。', '输出字面量百分号要写成 `%%`，否则会被当作占位符。']
      }
    },
    {
      id: 'p3_float',
      title: 'float() 类型转换',
      stage: 'Python 控制流',
      summary: '`float()` 的转换规则、浮点精度、特殊值与取整区别。',
      content: {
        overview: '`float()` 把整数、数字字符串或支持 `__float__` 的对象转换为浮点数。浮点数遵循 IEEE 754 双精度标准，能表示小数和科学计数法，但无法精确表示大多数十进制小数。类型转换失败会触发 `ValueError` 或 `TypeError`。',
        sections: [
          {
            heading: '基本转换',
            text: '`float()` 接收整数、浮点数、数字字符串和实现了 `__float__` 的对象。字符串可以包含正负号、小数点、指数部分和首尾空白，但不能包含千分位逗号或单位。转换结果始终是 `float`，整数部分会补上 .0。',
            code: `print(float(3))
print(float("3.14"))
print(float("-2.5e3"))
print(float("  10  "))
print(float(True))

try:
    float("1,000")
except ValueError as exc:
    print("ValueError:", exc)

try:
    float(None)
except TypeError as exc:
    print("TypeError:", exc)`
          },
          {
            heading: '精度与比较',
            text: '二进制浮点数无法精确表示 0.1、0.2 等十进制小数，运算结果可能出现微小误差。判断两个浮点数是否相等时，应比较差值的绝对值是否小于容差。涉及金额等需要精确十进制的场景，使用 `decimal.Decimal`。',
            code: `a = 0.1 + 0.2
b = 0.3
print(a)
print(a == b)
print(abs(a - b) < 1e-9)

from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2"))
print(Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))`
          },
          {
            heading: '特殊值与边界',
            text: '`float()` 可以解析 inf、-inf 和 nan，分别表示正无穷、负无穷和非数字。nan 与任何值比较都为 `False`，包括自身，判断时应使用 `math.isnan()`。浮点数的取值范围很大，但超过上限会得到 inf，运算结果不合法时也会产生 nan。',
            code: `import math

positive = float("inf")
negative = float("-inf")
not_a_number = float("nan")

print(positive, negative)
print(math.isinf(positive))
print(math.isnan(not_a_number))
print(not_a_number == not_a_number)
print(positive > 1e308)`
          },
          {
            heading: '与 int、round 的区别',
            text: '`int()` 转换浮点数时直接截断小数部分，不进行四舍五入；`round()` 按银行家舍入返回整数或指定精度的小数。`float()` 只负责类型转换，不改变数值精度。需要格式化输出时使用 `f-string` 的格式说明符，而不是先转换再拼接。',
            table: {
              headers: ['函数', '输入 3.7', '输入 2.5', '说明'],
              rows: [
                ['`int()`', '3', '2', '截断小数部分'],
                ['`round()`', '4', '2', '银行家舍入'],
                ['`float()`', '3.7', '2.5', '保持原值，仅改变类型'],
                ['f"{x:.0f}"', '4', '2', '格式化输出，同样采用银行家舍入']
              ]
            },
            code: `value = 3.7
print(int(value))
print(round(value))
print(float(value))
print(f"{value:.0f}")

print(int(2.5), round(2.5))
print(int(-2.5), round(-2.5))`
          }
        ],
        codeExample: `raw_values = ["3.14", " 2.5 ", "1e3"]
total = 0.0
for raw in raw_values:
    value = float(raw)
    total += value
    print(f"{raw!r} -> {value}")
print("总和:", total)`,
        takeaways: [
          '`float()` 接收整数、数字字符串和实现了 `__float__` 的对象',
          '浮点数不能精确表示大多数十进制小数，比较时使用容差',
          'inf 表示无穷，nan 表示非数字，判断 nan 使用 `math.isnan`',
          '`int` 截断小数，`round` 使用银行家舍入，`float` 只转换类型'
        ],
        tips: [
          '金额计算使用 `Decimal`，并在构造时传入字符串。',
          '格式化浮点数时直接使用 `f-string`，不要先 `round` 再拼接。'
        ]
      }
    },
    {
      id: 'p3_is_vs_eq',
      title: 'is 与 == 的区别',
      stage: 'Python 控制流',
      summary: '`==` 与 `is` 的区别、单例判断和自定义相等。',
      content: {
        overview: '`==` 比较两个对象的值是否相等，`is` 比较两个名称是否引用同一个对象。值相等的对象不一定是同一个对象，同一个对象的值一定相等。判断 `None`、`True`、`False` 等单例时应使用 `is`，其余比较使用 `==`。',
        sections: [
          {
            heading: '值相等与身份相同',
            text: '`==` 调用对象的 `__eq__` 方法，比较内容；`is` 比较对象的 `id`，判断是否为同一块内存。两个列表内容相同但分别创建时，`==` 为 `True`，`is` 为 `False`。同一个列表赋给两个名称时，两者都指向同一对象，`is` 为 `True`。',
            code: `a = [1, 2, 3]
b = [1, 2, 3]
c = a

print("a == b:", a == b)
print("a is b:", a is b)
print("a is c:", a is c)
print("id(a):", id(a))
print("id(b):", id(b))
print("id(c):", id(c))`
          },
          {
            heading: 'None 与单例判断',
            text: '`None`、`True`、`False` 在程序中是单例对象，判断时应使用 `is` 或 `is not`。使用 `==` 判断 `None` 可能被自定义的 `__eq__` 方法干扰，产生意外结果。PEP 8 明确建议用 `is None` 而不是 `== None`。',
            code: `value = None
print(value is None)
print(value is not None)

flag = True
print(flag is True)

class AlwaysEqual:
    def __eq__(self, other):
        return True

item = AlwaysEqual()
print("item == None:", item == None)
print("item is None:", item is None)`
          },
          {
            heading: '小整数与字符串驻留',
            text: 'CPython 会缓存一定范围内的小整数，并驻留部分字符串常量，因此某些用 `is` 比较的结果可能恰好为 `True`。这种行为属于实现细节，不应在代码中依赖。需要比较值时始终使用 `==`，需要判断同一对象时使用 `is`。',
            code: `x = int("256")
y = int("256")
print("256 is 256:", x is y)

a = int("257")
b = int("257")
print("257 is 257:", a is b)
print("257 == 257:", a == b)

s1 = "hello"
s2 = "hello"
print("字符串 is:", s1 is s2)
print("字符串 ==:", s1 == s2)`
          },
          {
            heading: '可变对象与自定义相等',
            text: '可变对象的内容变化后，`==` 的结果会随之变化，但 `is` 始终判断是否为同一对象。自定义类可以重写 `__eq__` 定义相等规则，此时应同时实现 `__hash__`，否则实例不能作为字典键或集合元素。',
            code: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)

    def __hash__(self):
        return hash((self.x, self.y))

p1 = Point(1, 2)
p2 = Point(1, 2)
print("p1 == p2:", p1 == p2)
print("p1 is p2:", p1 is p2)
print("集合去重:", len({p1, p2}))`
          }
        ],
        codeExample: `a = [1, 2]
b = [1, 2]
c = a

print("a == b:", a == b)
print("a is b:", a is b)
print("a is c:", a is c)

value = None
print("value is None:", value is None)`,
        takeaways: [
          '`==` 比较值，`is` 比较是否为同一个对象',
          '判断 `None`、`True`、`False` 使用 `is`',
          '小整数缓存和字符串驻留属于实现细节，不能依赖',
          '重写 `__eq__` 时应同时考虑 `__hash__`'
        ],
        tips: [
          '不要用 `is` 比较数值或字符串，结果依赖解释器实现。',
          '判断容器是否为空使用 `if not items:`，不要与 `None` 混用。'
        ]
      }
    }
  ]
};

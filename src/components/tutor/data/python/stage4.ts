import { TutorialStage } from '../../tutorialData';

export const stage4: TutorialStage = {

  id: 'stage4',
  title: 'Python 函数与对象',
  icon: 'code_off',
  topics: [
    {
      id: 'p4_functions',
      title: '函数定义',
      stage: 'Python 函数与对象',
      summary: '函数的定义、参数类型、参数传递、默认值与返回值。',
      content: {
        overview: '函数是把一段完成特定任务的代码封装起来的结构。定义一次后可以在不同位置反复调用，通过参数接收输入，通过返回值输出结果。函数让程序可以拆分、复用和单独测试，是组织代码的基本单位。',
        sections: [
          {
            heading: '定义与调用',
            text: '函数以 `def` 开头，后接函数名、圆括号和冒号，函数体缩进。函数名应使用小写加下划线的动词或动宾短语。函数第一行的字符串是文档字符串，可以通过 `__doc__` 或 `help()` 查看。`return` 结束函数并返回结果，没有 `return` 或 `return` 后没有表达式时返回 `None`。',
            code: `def greet(name):
    """返回带问候语的字符串。"""
    return f"Hello, {name}!"

message = greet("Alice")
print(message)
print(greet.__doc__)
print(greet("Bob"))

def log(message):
    print("[LOG]", message)

result = log("启动完成")
print("返回值:", result)`
          },
          {
            heading: '参数类型',
            text: '函数参数分为位置参数、关键字参数、默认参数、可变位置参数和可变关键字参数。调用时位置参数按顺序匹配，关键字参数按名称匹配。默认参数必须在非默认参数之后。星号参数收集多余的位置参数为元组，双星号参数收集多余的关键字参数为字典。',
            table: {
              headers: ['形式', '名称', '调用方式', '接收内容'],
              rows: [
                ['def `f(a, b)`', '位置参数', '`f(1, 2)`', '按顺序绑定'],
                ['def `f(a, b=2)`', '默认参数', '`f(1)`', '省略时使用默认值'],
                ['def `f(*args)`', '可变位置参数', '`f(1, 2, 3)`', '元组 (1, 2, 3)'],
                ['def `f(**kwargs)`', '可变关键字参数', '`f(x=1, y=2)`', '字典 {"x": 1, "y": 2}'],
                ['def `f(a, *, b)`', '仅关键字参数', '`f(1, b=2)`', 'b 必须用关键字传入']
              ]
            },
            code: `def describe(name, age=18, *hobbies, city="Beijing", **extra):
    print("姓名:", name)
    print("年龄:", age)
    print("爱好:", hobbies)
    print("城市:", city)
    print("其他:", extra)

describe("Alice", 20, "reading", "cycling", city="Shanghai", email="a@example.com")
describe("Bob")

def total(*numbers):
    return sum(numbers)

print(total(1, 2, 3))
print(total(*[4, 5, 6]))`
          },
          {
            heading: '参数传递与可变对象',
            text: 'Python 的参数传递是对象引用的传递。函数内部重新赋值只是让局部名称指向新对象，不会影响调用方的名称；修改传入的可变对象则会直接影响调用方看到的数据。需要避免副作用时，在函数内部创建副本，或在文档中明确说明会修改参数。',
            code: `def rebind(value):
    value = 100

number = 1
rebind(number)
print("重新赋值后:", number)

def append_item(items):
    items.append(4)

values = [1, 2, 3]
append_item(values)
print("修改可变对象后:", values)

def append_safe(items):
    result = items.copy()
    result.append(4)
    return result

print("安全版本:", append_safe(values))
print("原列表:", values)`
          },
          {
            heading: '默认参数的陷阱',
            text: '默认参数在函数定义时求值一次，之后每次调用共享同一个对象。使用列表、字典等可变对象作为默认值，会在多次调用之间累积修改。正确做法是把默认值设为 `None`，在函数体内判断并创建新对象。',
            code: `def bad_append(item, items=[]):
    items.append(item)
    return items

print(bad_append(1))
print(bad_append(2))

def good_append(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(good_append(1))
print(good_append(2))`
          },
          {
            heading: '返回值与文档',
            text: '函数可以返回单个值，也可以返回元组、列表或字典。返回多个值时通常写成 `return a, b`，调用方可以直接解包。文档字符串应说明参数含义、返回值类型和可能抛出的异常，公开函数尤其需要。',
            code: `def divide(a, b):
    """返回 a 除以 b 的商和余数。

    参数:
        a: 被除数。
        b: 除数，不能为 0。

    返回:
        (商, 余数) 元组。
    """
    if b == 0:
        raise ValueError("除数不能为 0")
    return a // b, a % b

q, r = divide(17, 5)
print(f"17 = 5 * {q} + {r}")

print(divide(10, 3))

try:
    divide(1, 0)
except ValueError as exc:
    print("ValueError:", exc)`
          }
        ],
        codeExample: `def summarize(scores):
    """返回成绩的统计结果。"""
    if not scores:
        return {"count": 0, "average": None}
    return {
        "count": len(scores),
        "average": round(sum(scores) / len(scores), 1),
        "max": max(scores),
        "min": min(scores),
    }

print(summarize([88, 92, 79]))
print(summarize([]))`,
        takeaways: [
          '函数用 `def` 定义，通过 `return` 返回结果，没有返回值时为 `None`',
          '参数分为位置、关键字、默认、可变位置和可变关键字几类',
          '重新赋值参数不影响调用方，修改可变参数会影响调用方',
          '可变对象不能直接作为默认值，应使用 `None` 并在函数内创建'
        ],
        tips: ['函数只做一件事，名称使用动词短语，参数不宜过多。', '公开函数写文档字符串，说明参数、返回值和异常。']
      }
    },
    {
      id: 'p4_first_class',
      title: '函数是一等对象',
      stage: 'Python 函数与对象',
      summary: '函数作为对象、高阶函数、分发表与装饰器基础。',
      content: {
        overview: 'Python 中的函数是一等对象，可以赋值给变量、存入容器、作为参数传递、作为返回值返回。这种特性让函数可以像普通数据一样被组合和传递，是回调、装饰器和高阶函数的基础。',
        sections: [
          {
            heading: '函数是对象',
            text: '定义函数后，函数名只是绑定到函数对象的名称。函数对象有类型、`id`、`__name__` 和 `__doc__` 等属性，也可以赋给其他名称。把函数赋给变量不会调用它，调用需要加圆括号。',
            code: `def greet(name):
    return f"Hello, {name}"

print(type(greet).__name__)
print(greet.__name__)
print(id(greet))

alias = greet
print(alias("Alice"))
print(alias is greet)

functions = {"greet": greet}
print(functions["greet"]("Bob"))`
          },
          {
            heading: '作为参数与返回值',
            text: '接收函数作为参数的函数称为高阶函数。`sorted()` 的 `key`、`map()` 的函数参数都是这种用法。函数也可以返回另一个函数，返回的是函数对象本身，调用返回结果时需要再加一对圆括号。',
            code: `def apply_twice(function, value):
    return function(function(value))

def double(x):
    return x * 2

print(apply_twice(double, 3))

words = ["Python", "C", "JavaScript"]
print(sorted(words, key=len))

from functools import partial

def power(base, exponent):
    return base ** exponent

square = partial(power, exponent=2)
print(square(5))
print(square(9))`
          },
          {
            heading: '函数作为数据结构',
            text: '函数可以存入列表、字典和元组，用来实现分发表或命令表。相比一长串 `if-elif`，用字典把名称映射到函数，新增命令时只需注册一项，结构更清晰。',
            code: `def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

operations = {
    "add": add,
    "sub": subtract,
    "mul": multiply,
}

for name in ("add", "sub", "mul"):
    print(name, operations[name](6, 3))

unknown = operations.get("div")
print("未知操作:", unknown)`
          },
          {
            heading: '内省与装饰器基础',
            text: '函数对象保存了参数签名、注解和闭包信息，可以通过 inspect 模块查看。装饰器本质上是接收函数并返回新函数的高阶函数，调用时用 @ 语法把原函数替换为包装后的版本。理解函数是一等对象，是理解装饰器的前提。',
            code: `import inspect

def greet(name: str, times: int = 1) -> str:
    return f"Hello, {name}" * times

print(inspect.signature(greet))
print(greet.__annotations__)

def trace(function):
    def wrapper(*args, **kwargs):
        print("调用:", function.__name__, args, kwargs)
        return function(*args, **kwargs)
    return wrapper

@trace
def add(a, b):
    return a + b

print(add(1, 2))`
          }
        ],
        codeExample: `def make_formatter(prefix):
    def formatter(text):
        return f"{prefix}: {text}"
    return formatter

info = make_formatter("INFO")
warning = make_formatter("WARN")

print(info("启动完成"))
print(warning("磁盘空间不足"))
print(type(info).__name__)`,
        takeaways: [
          '函数是一等对象，可以赋值、传参、返回和存入容器',
          '函数名只是绑定，调用需要加圆括号',
          '高阶函数接收或返回函数，`sorted` 的 `key` 就是典型用法',
          '装饰器建立在函数是一等对象的基础上'
        ],
        tips: ['回调函数尽量保持短小，复杂逻辑封装成具名函数。', '用字典分发命令比长串 `if-elif` 更容易扩展。']
      }
    },
    {
      id: 'p4_lambda',
      title: 'lambda 匿名函数',
      stage: 'Python 函数与对象',
      summary: '`lambda` 的语法、排序筛选用法、延迟绑定与取舍。',
      content: {
        overview: '`lambda` 用于创建简短的匿名函数，语法为 `lambda` 参数: 表达式。它只能包含一个表达式，不能写语句或注解，适合作为排序键、过滤条件和简单的回调。复杂逻辑应使用 `def` 定义具名函数。',
        sections: [
          {
            heading: '语法与限制',
            text: '`lambda` 的参数规则与 `def` 类似，支持位置参数、默认参数和可变参数，但函数体只能是一个表达式，表达式的结果就是返回值。`lambda` 不能包含赋值语句、循环、`try` 或多个语句。给它命名并不会改变它是匿名函数的本质，反而降低可读性。',
            code: `add = lambda a, b: a + b
print(add(2, 3))

square = lambda x: x ** 2
print(square(5))

print((lambda x, y=10: x + y)(5))
print((lambda *args: sum(args))(1, 2, 3))

print(add.__name__)`
          },
          {
            heading: '排序与筛选',
            text: '`lambda` 最常见的用途是给 `sorted()`、`min()`、`max()` 提供 `key`，或给 `filter()` 提供判断条件。`key` 函数只负责返回比较依据，不改变原元素。条件简单时也可以使用 `operator` 模块中的 `itemgetter`、`attrgetter`，性能更好。',
            code: `records = [
    {"name": "Alice", "score": 88},
    {"name": "Bob", "score": 95},
    {"name": "Cara", "score": 79},
]

ranked = sorted(records, key=lambda item: item["score"], reverse=True)
for item in ranked:
    print(item["name"], item["score"])

from operator import itemgetter
print(sorted(records, key=itemgetter("score")))

numbers = [1, 2, 3, 4, 5, 6]
print(list(filter(lambda x: x % 2 == 0, numbers)))`
          },
          {
            heading: '闭包中的延迟绑定',
            text: '`lambda` 在定义时不会立即计算表达式，而是在调用时查找变量。在循环中创建多个 `lambda` 并引用循环变量，所有函数最终都会看到循环结束后的值。需要固定当前值时，可以通过默认参数在定义时绑定。',
            code: `functions = []
for i in range(3):
    functions.append(lambda: i)

print([f() for f in functions])

fixed = []
for i in range(3):
    fixed.append(lambda i=i: i)

print([f() for f in fixed])`
          },
          {
            heading: '使用建议',
            text: '`lambda` 适合一行能表达清楚的简单逻辑。赋值给变量、包含复杂条件或需要文档字符串时，应改用 `def`。团队代码中，`lambda` 主要用于调用点的 `key` 和回调，不宜嵌套过深。',
            table: {
              headers: ['场景', '推荐写法', '原因'],
              rows: [
                ['排序键', '`key=lambda` x: `x[1]`', '短小，调用点清晰'],
                ['简单过滤', 'filter(lambda x: `x > 0`, xs)', '条件只有一个表达式'],
                ['复杂逻辑', 'def 定义函数', '可读、可测试、可写文档'],
                ['复用函数', 'def 定义函数', 'lambda 命名后失去匿名优势']
              ]
            },
            code: `numbers = [-3, 1, 4, -1, 5]

print(sorted(numbers, key=abs))
print(sorted(numbers, key=lambda x: (x < 0, abs(x))))

def is_positive(value):
    return value > 0

print(list(filter(is_positive, numbers)))`
          }
        ],
        codeExample: `students = [("Alice", 88), ("Bob", 95), ("Cara", 79)]
ranked = sorted(students, key=lambda item: item[1], reverse=True)
for name, score in ranked:
    print(f"{name}: {score}")`,
        takeaways: [
          '`lambda` 只能包含一个表达式，表达式结果就是返回值',
          '`lambda` 适合排序键、简单过滤和短回调',
          '循环中创建的 `lambda` 会延迟绑定，必要时用默认参数固定值',
          '复杂逻辑使用 `def`，可读性和可维护性更好'
        ],
        tips: [
          '不要把 `lambda` 赋值给变量后到处复用，直接定义具名函数更清晰。',
          '排序键只是取字段时，`operator.itemgetter` 比 `lambda` 更快。'
        ]
      }
    },
    {
      id: 'p4_closure',
      title: '闭包',
      stage: 'Python 函数与对象',
      summary: '闭包的形成、`nonlocal`、循环绑定与常见用途。',
      content: {
        overview: '闭包是引用了外层函数变量的内层函数。外层函数返回后，内层函数仍然保留对这些变量的访问能力。闭包用于封装状态、生成配置化函数和实现装饰器，修改外层变量需要使用 `nonlocal`。',
        sections: [
          {
            heading: '闭包的形成',
            text: '内层函数引用外层函数的局部变量，并且外层函数把内层函数作为返回值返回时，就形成了闭包。外层函数的局部变量不会随函数返回而消失，而是保存在内层函数的 `__closure__` 属性中。每次调用外层函数都会创建一套独立的变量。',
            code: `def make_multiplier(factor):
    def multiply(value):
        return value * factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(10))
print(triple(10))
print(double.__closure__)
print(double.__closure__[0].cell_contents)`
          },
          {
            heading: 'nonlocal 与状态',
            text: '内层函数读取外层变量不需要声明；重新赋值时，Python 会把它当作内层局部变量，除非使用 `nonlocal` 声明。`nonlocal` 让内层函数修改最近一层外层函数中的变量。使用列表或字典等可变对象保存状态，可以避免 `nonlocal`，但语义不如显式声明清晰。',
            code: `def make_counter():
    count = 0

    def increment():
        nonlocal count
        count += 1
        return count

    return increment

counter = make_counter()
print(counter())
print(counter())
print(counter())

other = make_counter()
print(other())
print(counter())`
          },
          {
            heading: '循环中的闭包',
            text: '闭包捕获的是变量本身，不是变量在某一时刻的值。在循环中创建多个闭包并引用循环变量，所有闭包最终都会看到循环结束后的值。需要为每个闭包固定一个值时，可以通过默认参数传入，或再套一层工厂函数。',
            code: `functions = []
for i in range(3):
    functions.append(lambda: i)
print([f() for f in functions])

def make_function(value):
    return lambda: value

fixed = [make_function(i) for i in range(3)]
print([f() for f in fixed])`
          },
          {
            heading: '常见用途',
            text: '闭包常用于生成带配置的函数、实现计数器、缓存和装饰器。与类相比，闭包更轻量，适合只保存少量状态且不需要多个方法的场景。状态较多或需要继承时，使用类更合适。',
            code: `def make_logger(prefix):
    def log(message):
        print(f"[{prefix}] {message}")
    return log

info = make_logger("INFO")
error = make_logger("ERROR")
info("启动完成")
error("连接失败")

def cache(function):
    store = {}

    def wrapper(*args):
        if args not in store:
            store[args] = function(*args)
        return store[args]

    return wrapper

@cache
def slow_square(value):
    print("计算", value)
    return value ** 2

print(slow_square(4))
print(slow_square(4))`
          }
        ],
        codeExample: `def make_account(balance):
    def deposit(amount):
        nonlocal balance
        balance += amount
        return balance
    return deposit

account = make_account(100)
print(account(50))
print(account(25))`,
        takeaways: [
          '闭包是引用外层变量的内层函数，外层返回后变量仍然保留',
          '修改外层变量需要 `nonlocal` 声明',
          '闭包捕获变量本身，循环中创建闭包要固定当前值',
          '闭包适合轻量状态，复杂状态使用类'
        ],
        tips: ['闭包状态过多时改用类，属性和方法更清晰。', '调试闭包时可以查看 `__closure__` 中的 `cell_contents`。']
      }
    },
    {
      id: 'p4_array',
      title: 'array 紧凑数组',
      stage: 'Python 函数与对象',
      summary: '`array` 的类型码、常用操作、内存对比与适用场景。',
      content: {
        overview: '`array` 模块提供只能存放同一种数值类型的紧凑数组。与列表相比，`array` 按固定字节宽度存储元素，内存占用更小，适合保存大量数字。代价是元素类型受限，操作不如列表灵活。',
        sections: [
          {
            heading: '创建与类型码',
            text: '`array(typecode, initializer)` 的第一个参数是类型码，决定元素的存储格式和字节宽度。常用类型码包括 b 有符号字符、i 有符号整数、l 长整数、f 单精度浮点、d 双精度浮点。初始化时传入可迭代对象，元素必须能转换为对应类型。',
            table: {
              headers: ['类型码', 'C 类型', '字节数', '取值范围或说明'],
              rows: [
                ['b', 'signed char', '1', '-128 到 127'],
                ['B', 'unsigned char', '1', '0 到 255'],
                ['i', 'signed int', '通常 4', '平台相关'],
                ['l', 'signed long', '通常 8', '平台相关'],
                ['f', 'float', '4', '单精度浮点'],
                ['d', 'double', '8', '双精度浮点']
              ]
            },
            code: `from array import array

numbers = array("i", [1, 2, 3, 4])
print(numbers)
print("类型码:", numbers.typecode)
print("元素字节数:", numbers.itemsize)
print("总字节数:", len(numbers) * numbers.itemsize)

floats = array("d", [1.5, 2.5, 3.5])
print(floats)`
          },
          {
            heading: '常用操作',
            text: '`array` 支持索引、切片、`append`、`extend`、`insert`、`remove`、`pop` 和反转，接口与列表相似。切片赋值要求右侧也是同类型的 `array`，不能直接赋普通列表。`array` 还提供 `frombytes()`、`tobytes()` 与二进制数据互转。',
            code: `from array import array

values = array("i", [10, 20, 30])
values.append(40)
values.extend([50, 60])
print(values)

print(values[0], values[-1])
print(values[1:4])

values[1:3] = array("i", [200, 300])
print(values)

print(values.tobytes()[:8])
print(len(values.tobytes()))`
          },
          {
            heading: '与列表的内存对比',
            text: '列表保存的是对象引用，每个整数都是独立的 Python 对象，内存开销较大。`array` 直接保存原始数值，同样数量的整数占用空间明显更小。数据量达到数十万以上时，差异会非常明显。需要频繁增删或保存混合类型时，仍应使用列表。',
            code: `import sys
from array import array

count = 10000
numbers_list = list(range(count))
numbers_array = array("i", range(count))

print("列表字节数:", sys.getsizeof(numbers_list))
print("array 字节数:", sys.getsizeof(numbers_array))
print("列表元素字节数:", sys.getsizeof(numbers_list[0]))
print("array 元素字节数:", numbers_array.itemsize)`
          },
          {
            heading: '适用场景',
            text: '`array` 适合保存传感器采样、音频样本、图像像素等大量同类型数值。需要向量化计算时，NumPy 的 ndarray 功能更完整；需要与 C 扩展或二进制文件交互时，`array` 和 `struct` 更直接。选择数据结构时先看元素类型和操作需求。',
            code: `from array import array

samples = array("f", [0.0, 0.5, 1.0, 0.5, 0.0])
print("采样数:", len(samples))
print("最大值:", max(samples))
print("平均值:", sum(samples) / len(samples))

normalized = array("f", (value / max(samples) for value in samples))
print(normalized)`
          }
        ],
        codeExample: `from array import array

temperatures = array("d", [21.5, 22.0, 20.8, 23.1])
print("记录数:", len(temperatures))
print("最高:", max(temperatures))
print("最低:", min(temperatures))
print("平均:", round(sum(temperatures) / len(temperatures), 2))`,
        takeaways: [
          '`array` 只保存同一种数值类型，按固定字节宽度存储',
          '类型码决定元素格式和字节数，常用 i、f、d',
          '`array` 支持索引、切片和增删，但切片赋值要求同类型',
          '大量同类型数值用 `array` 省内存，复杂数据用列表或 NumPy'
        ],
        tips: [
          '跨平台传输二进制数据时，注意类型码的字节宽度可能不同。',
          '需要高性能数值计算时使用 NumPy，`array` 更适合紧凑存储。'
        ]
      }
    },
    {
      id: 'p4_class',
      title: '类与对象',
      stage: 'Python 函数与对象',
      summary: '类的定义、实例化、类属性、`property` 与 `dataclass`。',
      content: {
        overview: '类描述一类对象的属性和行为，对象是类的实例。类通过 `class` 定义，`__init__` 负责初始化实例属性，self 指向当前实例。类属性由所有实例共享，实例属性各自独立。',
        sections: [
          {
            heading: '定义类与创建实例',
            text: '类名使用大驼峰命名法，类体缩进。`__init__` 在创建实例时自动调用，第一个参数是 self，后续参数由调用方传入。实例化时不需要 new 关键字，直接调用类名并传入参数。方法定义在类中，第一个参数同样是 self。',
            code: `class Employee:
    """员工信息。"""

    company = "Example Inc."

    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def describe(self):
        return f"{self.name} 的月薪为 {self.salary}"

alice = Employee("Alice", 12000)
bob = Employee("Bob", 15000)

print(alice.describe())
print(bob.describe())
print(alice.company)
print(Employee.company)
print(Employee.__doc__)`
          },
          {
            heading: '类属性与实例属性',
            text: '类属性定义在类体中、方法之外，所有实例共享同一份。实例属性在 `__init__` 或其他方法中通过 self 赋值，每个实例各自保存。通过实例读取属性时，先查找实例字典，再查找类字典。给实例属性赋值不会修改类属性，只有通过类名赋值才会改变共享值。',
            code: `class Counter:
    total = 0

    def __init__(self, name):
        self.name = name
        Counter.total += 1

    def show(self):
        return f"{self.name}, 总数 {Counter.total}"

a = Counter("A")
b = Counter("B")
print(a.show())
print(b.show())
print(Counter.total)

b.total = 99
print("实例属性:", b.total)
print("类属性:", Counter.total)`
          },
          {
            heading: '方法、属性与封装',
            text: '实例方法通过 self 访问实例数据。`@property` 把方法伪装成属性，读取时不需要加圆括号，适合做计算属性或校验。以下划线开头的属性表示内部使用，双下划线开头会触发名称改写。Python 没有强制的私有成员，封装依靠命名约定和文档。',
            code: `class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def area(self):
        return self.width * self.height

    @property
    def perimeter(self):
        return 2 * (self.width + self.height)

    def scale(self, factor):
        self.width *= factor
        self.height *= factor
        return self

rect = Rectangle(3, 4)
print("面积:", rect.area)
print("周长:", rect.perimeter)
rect.scale(2)
print("缩放后面积:", rect.area)`
          },
          {
            heading: '数据类',
            text: '`dataclass` 装饰器根据字段声明自动生成 `__init__`、`__repr__` 和 `__eq__`，适合主要用来保存数据的类。字段可以设置默认值，`field(default_factory=...)` 用于可变默认值。需要复杂行为或精细控制初始化过程时，仍使用普通类。',
            code: `from dataclasses import dataclass, field

@dataclass
class Student:
    name: str
    score: int = 0
    tags: list[str] = field(default_factory=list)

alice = Student("Alice", 88)
bob = Student("Bob", 95, ["math"])

print(alice)
print(bob)
print(alice == Student("Alice", 88))
print(alice.tags is bob.tags)`
          }
        ],
        codeExample: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("金额必须为正")
        self.balance += amount
        return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("余额不足")
        self.balance -= amount
        return self.balance

account = BankAccount("Alice", 100)
print(account.deposit(50))
print(account.withdraw(30))
print(account.balance)`,
        takeaways: [
          '类是对象的模板，对象是类的实例',
          '`__init__` 初始化实例属性，self 指向当前实例',
          '类属性由所有实例共享，实例属性各自独立',
          '`property` 提供计算属性，`dataclass` 适合数据容器'
        ],
        tips: [
          '实例属性在 `__init__` 中初始化，避免在不同方法中零散创建。',
          '需要共享的常量放在类属性或模块常量中，不要在实例中重复。'
        ]
      }
    },
    {
      id: 'p4_magic_methods',
      title: '魔术方法',
      stage: 'Python 函数与对象',
      summary: '字符串表示、比较哈希、容器协议与上下文管理。',
      content: {
        overview: '魔术方法是以双下划线开头和结尾的特殊方法，用于让自定义对象支持内置语法和函数。实现 `__str__`、`__len__`、`__eq__`、`__add__` 等方法后，对象可以像内置类型一样被打印、求长度、比较和运算。',
        sections: [
          {
            heading: '字符串表示',
            text: '`__str__` 返回面向用户的字符串，`print()` 和 `str()` 会调用它；`__repr__` 返回面向开发者的表示，通常应能重建对象，`repr()` 和交互式环境使用它。只实现 `__repr__` 时，`__str__` 会回退到 `__repr__`。调试输出优先实现 `__repr__`。',
            code: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Point({self.x!r}, {self.y!r})"

    def __str__(self):
        return f"({self.x}, {self.y})"

point = Point(3, 4)
print(str(point))
print(repr(point))
print(point)
print([point])`
          },
          {
            heading: '比较与哈希',
            text: '`__eq__` 定义 `==` 的行为，`__hash__` 定义哈希值。重写 `__eq__` 后，Python 会把 `__hash__` 设为 `None`，实例不能再作为字典键或集合元素。需要可哈希时同时实现 `__hash__`，并保证相等对象的哈希值相同。',
            code: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

    def __hash__(self):
        return hash((self.x, self.y))

a = Point(1, 2)
b = Point(1, 2)
print(a == b)
print(len({a, b}))
print({a: "value"}[b])`
          },
          {
            heading: '容器与运算',
            text: '`__len__` 让 `len()` 生效，`__getitem__` 支持下标访问，`__iter__` 支持 `for` 遍历，`__contains__` 定义 `in` 判断。`__add__` 定义加号运算，应返回新对象而不是修改自身。实现这些方法后，自定义对象可以融入 Python 的通用语法。',
            code: `class Vector:
    def __init__(self, values):
        self.values = list(values)

    def __len__(self):
        return len(self.values)

    def __getitem__(self, index):
        return self.values[index]

    def __add__(self, other):
        return Vector(a + b for a, b in zip(self.values, other.values))

    def __repr__(self):
        return f"Vector({self.values!r})"

v1 = Vector([1, 2, 3])
v2 = Vector([4, 5, 6])
print(len(v1))
print(v1[0])
print(v1 + v2)
print(list(v1))`
          },
          {
            heading: '上下文管理与调用',
            text: '`__enter__` 和 `__exit__` 让对象支持 `with` 语句，适合管理文件、锁和数据库连接。`__exit__` 返回 `True` 可以吞掉异常，通常不应这样做。`__call__` 让实例可以像函数一样调用，适合保存状态的可调用对象。',
            code: `class Timer:
    def __init__(self, name):
        self.name = name

    def __enter__(self):
        print(f"开始 {self.name}")
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        print(f"结束 {self.name}")
        return False

    def __call__(self, value):
        return value * 2

with Timer("任务") as timer:
    print("处理中")
    print(timer(21))

print(timer(5))`
          }
        ],
        codeExample: `class Money:
    def __init__(self, amount):
        self.amount = amount

    def __add__(self, other):
        return Money(self.amount + other.amount)

    def __eq__(self, other):
        return isinstance(other, Money) and self.amount == other.amount

    def __repr__(self):
        return f"Money({self.amount})"

print(Money(10) + Money(20))
print(Money(10) == Money(10))
print(Money(10) == 10)`,
        takeaways: [
          '`__str__` 面向用户，`__repr__` 面向开发者，调试优先实现 `__repr__`',
          '重写 `__eq__` 后需要同时实现 `__hash__` 才能作为字典键',
          '`__len__`、`__getitem__`、`__iter__` 让对象支持容器语法',
          '`__enter__` 和 `__exit__` 支持 `with`，`__call__` 让实例可调用'
        ],
        tips: [
          '魔术方法应返回新对象，不要在 `__add__` 中修改自身。',
          '比较方法遇到不支持的类型时返回 `NotImplemented`，而不是 `False`。'
        ]
      }
    },
    {
      id: 'p4_inheritance',
      title: '继承',
      stage: 'Python 函数与对象',
      summary: '继承、方法重写、`super`、MRO 与组合的选择。',
      content: {
        overview: '继承让子类获得父类的属性和方法，并可以重写或扩展。子类在类名后的圆括号中声明父类，`super()` 用于调用父类方法。继承表达「是一个」关系，组合表达「有一个」关系，选择前应先确认语义。',
        sections: [
          {
            heading: '基本继承与方法重写',
            text: '子类自动获得父类的属性和方法。子类定义同名方法会覆盖父类实现，称为方法重写。需要在父类行为基础上扩展时，用 `super()` 调用父类方法，再补充子类逻辑。`super()` 会自动处理多重继承的方法解析顺序。',
            code: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def describe(self):
        return f"{self.name}: {self.speak()}"

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cat(Animal):
    def __init__(self, name, indoor=True):
        super().__init__(name)
        self.indoor = indoor

    def speak(self):
        return "Meow"

dog = Dog("Rex")
cat = Cat("Mimi")
print(dog.describe())
print(cat.describe())
print(cat.indoor)`
          },
          {
            heading: 'isinstance 与 issubclass',
            text: '`isinstance(obj, Class)` 判断对象是否为该类或其子类的实例，`issubclass(Sub, Base)` 判断类之间的继承关系。涉及继承时优先使用 `isinstance`，而不是 `type(obj)` `is` Class，因为前者能正确处理子类。',
            code: `class Animal:
    pass

class Dog(Animal):
    pass

rex = Dog()
print(isinstance(rex, Dog))
print(isinstance(rex, Animal))
print(type(rex) is Dog)
print(type(rex) is Animal)
print(issubclass(Dog, Animal))
print(issubclass(Animal, Dog))`
          },
          {
            heading: '多重继承与方法解析顺序',
            text: 'Python 支持多重继承，一个类可以同时继承多个父类。方法查找按照 MRO（方法解析顺序）进行，可以通过 `Class.__mro__` 或 `Class.mro()` 查看。菱形继承中，共同祖先只会在 MRO 中出现一次。多重继承容易增加复杂度，优先使用组合或 Mixin。',
            code: `class A:
    def hello(self):
        return "A"

class B(A):
    def hello(self):
        return "B"

class C(A):
    def hello(self):
        return "C"

class D(B, C):
    pass

print(D().hello())
for cls in D.__mro__:
    print(cls.__name__)`
          },
          {
            heading: '继承与组合的选择',
            text: '继承适合子类确实是父类的一种特殊情形，例如狗是动物。组合适合一个对象包含另一个对象，例如汽车有发动机。滥用继承会把父类的实现细节暴露给子类，修改父类时容易影响所有子类。',
            table: {
              headers: ['关系', '实现方式', '示例'],
              rows: [
                ['是一个', '继承', 'Dog 继承 Animal'],
                ['有一个', '组合', 'Car 包含 Engine'],
                ['需要复用行为', 'Mixin 或组合', '日志、序列化等横切功能'],
                ['需要统一接口', '抽象基类或协议', '多种支付方式实现同一接口']
              ]
            },
            code: `class Engine:
    def start(self):
        return "发动机启动"

class Car:
    def __init__(self):
        self.engine = Engine()

    def start(self):
        return self.engine.start() + "，车辆准备行驶"

car = Car()
print(car.start())
print(isinstance(car, Engine))`
          }
        ],
        codeExample: `class Shape:
    def area(self):
        raise NotImplementedError

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2

for shape in (Rectangle(3, 4), Circle(2)):
    print(type(shape).__name__, round(shape.area(), 2))`,
        takeaways: [
          '子类继承父类的属性和方法，可以重写或扩展',
          '`super()` 调用父类方法，并遵循 MRO',
          '`isinstance` 能正确处理子类，优于 `type` 比较',
          '继承表达「是一个」，组合表达「有一个」'
        ],
        tips: ['重写方法时保持与父类相同的参数和返回语义。', '多重继承优先使用 Mixin，避免复杂的菱形结构。']
      }
    },
    {
      id: 'p4_iterators',
      title: '迭代与生成器',
      stage: 'Python 函数与对象',
      summary: '可迭代对象、迭代器协议、生成器与内存取舍。',
      content: {
        overview: '迭代是逐个访问容器元素的过程。可迭代对象实现 `__iter__`，迭代器同时实现 `__iter__` 和 `__next__`。生成器用 `yield` 暂停和恢复函数执行，按需产生值，适合处理大数据和无限序列。',
        sections: [
          {
            heading: '可迭代对象与迭代器',
            text: '可迭代对象能被 `for` 遍历，因为它实现了 `__iter__`，返回一个迭代器。迭代器实现 `__next__`，每次返回一个元素，元素耗尽时抛出 `StopIteration`。迭代器只能遍历一次，再次遍历需要重新创建。',
            code: `numbers = [1, 2, 3]
iterator = iter(numbers)

print(next(iterator))
print(next(iterator))
print(next(iterator))

try:
    next(iterator)
except StopIteration:
    print("迭代结束")

print(list(iterator))
print(list(numbers))`
          },
          {
            heading: '自定义迭代器',
            text: '自定义迭代器需要实现 `__iter__` 返回自身，以及 `__next__` 返回下一个值。内部用状态变量记录当前位置，耗尽后抛出 `StopIteration`。`for` 循环会自动处理 `StopIteration`，不需要手动捕获。',
            code: `class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

for value in Countdown(3):
    print(value)

print(list(Countdown(5)))`
          },
          {
            heading: '生成器函数',
            text: '包含 `yield` 的函数是生成器函数，调用时不会立即执行函数体，而是返回生成器对象。每次 `next()` 执行到 `yield` 暂停并返回值，下次从暂停处继续。生成器自动实现迭代器协议，不需要手动维护 `__iter__` 和 `__next__`。',
            code: `def countdown(start):
    while start > 0:
        yield start
        start -= 1

for value in countdown(3):
    print(value)

generator = countdown(3)
print(next(generator))
print(next(generator))
print(list(generator))`
          },
          {
            heading: '生成器表达式与内存',
            text: '生成器表达式语法与列表推导式相似，但使用圆括号，按需计算，不一次性创建完整列表。处理大文件或无限序列时，生成器可以显著降低内存占用。生成器只能遍历一次，需要重复使用时转换为列表。',
            code: `squares_list = [x ** 2 for x in range(5)]
squares_gen = (x ** 2 for x in range(5))

print(squares_list)
print(squares_gen)
print(list(squares_gen))

import sys
print("列表字节数:", sys.getsizeof(squares_list))
print("生成器字节数:", sys.getsizeof(squares_gen))

print(sum(x ** 2 for x in range(1000000)))`
          }
        ],
        codeExample: `def fibonacci(limit):
    a, b = 0, 1
    while a < limit:
        yield a
        a, b = b, a + b

for value in fibonacci(50):
    print(value, end=" ")
print()`,
        takeaways: [
          '可迭代对象实现 `__iter__`，迭代器实现 `__iter__` 和 `__next__`',
          '迭代器耗尽时抛出 `StopIteration`，只能遍历一次',
          '生成器用 `yield` 暂停和恢复，自动实现迭代器协议',
          '生成器表达式按需计算，适合大数据和无限序列'
        ],
        tips: ['处理大文件时逐行读取，不要一次性读入全部内容。', '生成器调试时可以先用 `list()` 转成列表查看完整结果。']
      }
    },
    {
      id: 'p4_polymorphism',
      title: '多态与鸭子类型',
      stage: 'Python 函数与对象',
      summary: '鸭子类型、方法重写、抽象基类与 `Protocol`。',
      content: {
        overview: '多态指同一接口在不同对象上表现出不同行为。Python 通过鸭子类型实现多态：只要对象提供了需要的方法，就可以被使用，不要求显式继承。继承和方法重写也能实现多态，抽象基类用于约束子类必须实现的接口。',
        sections: [
          {
            heading: '鸭子类型',
            text: '鸭子类型的核心是关注对象能做什么，而不是它是什么类型。函数接收对象后直接调用所需方法，只要传入的对象实现了这些方法就能正常工作。这种写法灵活，但调用前无法从类型上确认接口，需要文档和测试保障。',
            code: `class Duck:
    def speak(self):
        return "Quack"

class Person:
    def speak(self):
        return "Hello"

class Robot:
    def speak(self):
        return "Beep"

def make_sound(entity):
    print(entity.speak())

for entity in (Duck(), Person(), Robot()):
    make_sound(entity)`
          },
          {
            heading: '继承与方法重写',
            text: '父类定义统一接口，子类重写方法提供各自实现，调用方按父类接口使用对象。这种多态依赖继承关系，适合有明确层次结构的场景。父类方法可以给出默认实现，也可以抛出 `NotImplementedError` 强制子类实现。',
            code: `class Payment:
    def pay(self, amount):
        raise NotImplementedError

class Alipay(Payment):
    def pay(self, amount):
        return f"支付宝支付 {amount} 元"

class WechatPay(Payment):
    def pay(self, amount):
        return f"微信支付 {amount} 元"

for method in (Alipay(), WechatPay()):
    print(method.pay(100))`
          },
          {
            heading: '抽象基类',
            text: '`abc` 模块提供抽象基类，用 `@abstractmethod` 标记必须实现的方法。抽象类不能直接实例化，子类缺少抽象方法时也会在实例化时报错。抽象基类适合定义稳定的公共接口，比单纯抛出 `NotImplementedError` 更早发现问题。',
            code: `from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

    @abstractmethod
    def perimeter(self):
        pass

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

    def perimeter(self):
        return 4 * self.side

square = Square(3)
print(square.area(), square.perimeter())

try:
    Shape()
except TypeError as exc:
    print("TypeError:", exc)`
          },
          {
            heading: '协议与结构化类型',
            text: '`typing.Protocol` 用于声明结构化接口，实现类不需要显式继承，只要方法签名匹配即可。静态类型检查器会按协议验证，运行时仍遵循鸭子类型。协议适合描述第三方对象或无法修改的类。',
            code: `from typing import Protocol

class Speaker(Protocol):
    def speak(self) -> str:
        ...

class Dog:
    def speak(self) -> str:
        return "Woof"

def announce(speaker: Speaker) -> None:
    print(speaker.speak())

announce(Dog())`
          }
        ],
        codeExample: `class TextFile:
    def read(self):
        return "文本内容"

class JsonFile:
    def read(self):
        return {"key": "value"}

def load(source):
    return source.read()

for source in (TextFile(), JsonFile()):
    print(load(source))`,
        takeaways: [
          '多态让同一接口在不同对象上产生不同行为',
          '鸭子类型关注对象能做什么，不要求显式继承',
          '继承加方法重写适合有层次结构的场景',
          '抽象基类约束接口，`Protocol` 支持结构化类型检查'
        ],
        tips: ['鸭子类型代码应通过文档和测试明确所需方法。', '接口稳定、实现多样时使用抽象基类或 `Protocol`。']
      }
    },
    {
      id: 'p4_scope',
      title: '作用域 LEGB',
      stage: 'Python 函数与对象',
      summary: 'LEGB 查找顺序、`global`、`nonlocal` 与名称遮蔽。',
      content: {
        overview: '作用域决定名称在程序的哪些位置可见。Python 按 LEGB 顺序查找名称：局部作用域、外层函数作用域、全局作用域、内置作用域。函数内部赋值会创建局部名称，修改全局或外层变量需要 `global` 或 `nonlocal` 声明。',
        sections: [
          {
            heading: 'LEGB 查找顺序',
            text: '读取名称时，解释器先查当前函数的局部变量，再查外层函数的闭包变量，然后查模块全局变量，最后查内置命名空间。找到即停止，找不到抛出 `NameError`。不同函数之间的局部变量互不可见。',
            code: `value = "global"

def outer():
    value = "outer"

    def inner():
        value = "inner"
        print(value)

    inner()
    print(value)

outer()
print(value)

print(len("abc"))`
          },
          {
            heading: 'global 与 nonlocal',
            text: '函数内部给名称赋值会创建局部变量，即使同名全局变量已存在。需要修改全局变量时使用 `global` 声明；需要修改外层函数变量时使用 `nonlocal`。声明必须写在函数体内、使用变量之前。滥用 `global` 会让状态难以追踪。',
            code: `counter = 0

def increment():
    global counter
    counter += 1

increment()
increment()
print("全局计数:", counter)

def make_counter():
    count = 0

    def step():
        nonlocal count
        count += 1
        return count

    return step

step = make_counter()
print(step(), step(), step())`
          },
          {
            heading: 'UnboundLocalError',
            text: '函数体内只要出现对某个名称的赋值，该名称在整个函数内都被视为局部变量。如果在赋值前读取它，会触发 UnboundLocalError，而不是读取同名的全局变量。把赋值移到读取之前，或改用不同的名称，可以避免这个问题。',
            code: `total = 100

def show():
    print(total)
    total = 200

try:
    show()
except UnboundLocalError as exc:
    print("UnboundLocalError:", exc)

def show_fixed():
    print(total)

show_fixed()`
          },
          {
            heading: '模块与内置作用域',
            text: '模块级名称在导入后可以通过模块名访问，是全局作用域。内置作用域包含 `print`、`len`、`range` 等名称，可以被同名全局变量遮蔽。遮蔽内置名称会导致后续代码无法使用原函数，应避免使用 `list`、`dict`、`sum` 等作为变量名。',
            code: `print = "被遮蔽的 print"

# 下面这行会触发 TypeError，因为 print 已不是函数
# print("hello")

import builtins
builtins.print(print)
builtins.print(len("abc"))

del print
print("恢复内置 print")`
          }
        ],
        codeExample: `def outer():
    value = 10

    def inner():
        nonlocal value
        value += 5
        return value

    print(inner())
    print(inner())
    print("外层 value:", value)

outer()`,
        takeaways: [
          '名称按 LEGB 顺序查找：局部、外层、全局、内置',
          '函数内赋值创建局部名称，修改全局变量用 `global`',
          '修改外层函数变量用 `nonlocal`',
          '赋值前读取局部名称会触发 UnboundLocalError'
        ],
        tips: ['尽量避免使用 `global`，把状态封装进类或通过参数传递。', '不要用内置函数名作为变量名，避免遮蔽后难以排查。']
      }
    },
    {
      id: 'p4_type_hints',
      title: '类型注解',
      stage: 'Python 函数与对象',
      summary: '变量与函数注解、`Optional`、泛型与静态检查。',
      content: {
        overview: '类型注解用于在代码中标注变量、参数和返回值的预期类型。注解不会在运行时强制检查，但能被 IDE、类型检查器和文档工具读取，帮助发现错误并提升可读性。Python 3.9 起可以直接使用内置容器作为泛型。',
        sections: [
          {
            heading: '变量与函数注解',
            text: '变量注解写在名称后加冒号和类型，函数参数注解写在参数名后，返回值注解写在箭头之后。注解保存在 `__annotations__` 中，运行时不会验证。类型错误需要通过 mypy、pyright 等工具在开发阶段发现。',
            code: `name: str = "Alice"
age: int = 18
scores: list[int] = [88, 92]
mapping: dict[str, int] = {"Alice": 88}

def greet(name: str, times: int = 1) -> str:
    return f"Hello, {name}! " * times

print(greet("Bob", 2))
print(greet.__annotations__)`
          },
          {
            heading: 'Optional、Union 与字面量',
            text: '`Optional[T]` 等价于 T | `None`，表示值可以为空。`Union[A, B]` 表示多种类型之一，Python 3.10 起可以写成 A | B。`Literal` 限定具体字面量，适合表示固定选项。类型收窄需要配合运行时判断，注解本身不会改变行为。',
            code: `from typing import Optional, Union, Literal

def find_user(user_id: int) -> Optional[str]:
    users = {1: "Alice", 2: "Bob"}
    return users.get(user_id)

print(find_user(1))
print(find_user(99))

def parse(value: Union[str, int]) -> int:
    return int(value)

print(parse("42"), parse(42))

Mode = Literal["read", "write"]

def open_file(mode: Mode) -> None:
    print("模式:", mode)

open_file("read")`
          },
          {
            heading: '容器、可调用与类型变量',
            text: '`list[int]`、`dict[str, int]`、`tuple[int, ...]` 用于标注容器元素类型。`Callable[[参数类型], 返回类型]` 标注函数。`TypeVar` 定义泛型类型变量，使函数在多个类型之间保持关联。复杂类型可以起别名，提升可读性。',
            code: `from typing import Callable, TypeVar

T = TypeVar("T")

def first(items: list[T]) -> T:
    return items[0]

print(first([1, 2, 3]))
print(first(["a", "b"]))

def apply(function: Callable[[int], int], value: int) -> int:
    return function(value)

print(apply(lambda x: x * 2, 10))

Coordinates = list[tuple[float, float]]
points: Coordinates = [(1.0, 2.0), (3.0, 4.0)]
print(points)`
          },
          {
            heading: '运行时行为与检查工具',
            text: '类型注解在运行时只是普通对象，函数不会因为传入错误类型而拒绝执行。`dataclass`、pydantic 等库会读取注解做校验或生成代码。项目中使用 mypy 或 pyright 做静态检查，并在 CI 中运行，才能真正发挥注解的作用。',
            code: `def add(a: int, b: int) -> int:
    return a + b

print(add(1, 2))
print(add("a", "b"))
print(add.__annotations__)

from dataclasses import dataclass

@dataclass
class User:
    name: str
    age: int

user = User("Alice", 18)
print(user)
print(User.__annotations__)`
          }
        ],
        codeExample: `from typing import Optional

def average(values: list[float]) -> Optional[float]:
    if not values:
        return None
    return sum(values) / len(values)

print(average([88.0, 92.0, 79.0]))
print(average([]))`,
        takeaways: [
          '类型注解标注预期类型，运行时不会强制检查',
          '`Optional` 表示可为 `None`，`Union` 表示多种类型之一',
          '`list[int]`、`dict[str, int]`、`Callable` 用于容器和函数',
          '静态检查工具才能发现注解与实际使用不一致的问题'
        ],
        tips: ['公开函数优先标注参数和返回值，内部短函数可以酌情省略。', '注解使用具体类型，避免大量 `Any` 让检查失去意义。']
      }
    }
  ]
};

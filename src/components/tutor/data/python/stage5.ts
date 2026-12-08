import { TutorialStage } from '../../tutorialData';

export const stage5: TutorialStage = {

  id: 'stage5',
  title: 'Python 标准库',
  icon: 'folder_zip',
  topics: [
    {
      id: 'p5_modules',
      title: '模块与 import',
      stage: 'Python 标准库',
      summary: '模块与包的导入方式、`__name__`、搜索路径和常用标准库。',
      content: {
        overview: '模块是包含 Python 代码的 `.py` 文件，包是包含多个模块的目录。通过 `import` 语句可以把模块中的函数、类和变量引入当前命名空间，实现代码拆分和复用。标准库、第三方库和自己编写的文件都以模块的形式组织。',
        sections: [
          {
            heading: 'import 的几种写法',
            text: '`import module` 导入整个模块，通过模块名访问其中的成员；`from module import name` 只导入指定成员，使用时不需要模块前缀；`as` 可以为模块或成员起别名，常用于缩短长名称或避免冲突。导入多个成员时用逗号分隔，不建议使用 `from module import *`，因为它会污染命名空间且难以追踪来源。',
            code: `import math
print(math.sqrt(16))
print(math.pi)

from math import sqrt, floor
print(sqrt(25))
print(floor(3.9))

import datetime as dt
print(dt.date.today())

from collections import Counter as C
print(C("hello"))`
          },
          {
            heading: '模块的执行与 __name__',
            text: '每个模块都有一个 `__name__` 属性。直接运行文件时，`__name__` 等于 "`__main__`"；被其他模块导入时，`__name__` 等于模块名。利用这一特性，可以把测试代码放在 `if __name__ == "__main__":` 块中，导入时不会执行。',
            code: `print("当前模块名:", __name__)

def main():
    print("执行主逻辑")

if __name__ == "__main__":
    main()`
          },
          {
            heading: '包与目录结构',
            text: '包是带层次结构的模块目录。传统包需要 `__init__.py` 标记，Python 3.3 起支持命名空间包，可以没有该文件。包内模块使用绝对导入或相对导入，相对导入以点号表示当前包和父包。运行入口文件时，相对导入可能失败，通常改为绝对导入或使用 -m 运行。',
            code: `# 假设目录结构如下：
# project/
#   app/
#     __init__.py
#     utils.py
#     models.py
#
# 在 models.py 中可以使用：
# from app.utils import helper
# from .utils import helper

print("包结构通过目录和 __init__.py 组织，导入路径与运行位置有关。")`
          },
          {
            heading: '模块搜索路径与常见错误',
            text: '导入模块时，解释器按 `sys.path` 中的目录顺序查找：脚本所在目录、PYTHONPATH、标准库目录、site-packages。找不到模块时抛出 `ModuleNotFoundError`；模块存在但内部导入失败时抛出 `ImportError`。循环导入通常由模块之间互相引用引起，可以把导入移到函数内部或拆分公共模块。',
            code: `import sys

for path in sys.path[:4]:
    print(path)

try:
    import not_exist_module
except ModuleNotFoundError as exc:
    print("ModuleNotFoundError:", exc)

import importlib
import json
print(json.dumps({"ok": True}))
importlib.reload(json)
print("重新加载完成")`
          },
          {
            heading: '常用标准库',
            text: '标准库随 Python 一起安装，不需要额外下载。下表列出入门阶段最常用的模块，后续章节会逐一展开。第三方库通过 `pip` 安装，使用方式与标准库一致。',
            table: {
              headers: ['模块', '用途', '典型场景'],
              rows: [
                ['math', '数学函数与常量', '开方、取整、三角函数'],
                ['datetime', '日期与时间', '时间计算、格式化'],
                ['json', 'JSON 编解码', '配置文件、接口数据'],
                ['re', '正则表达式', '文本匹配与替换'],
                ['os / pathlib', '文件系统与路径', '目录遍历、路径拼接'],
                ['collections', '容器扩展', '计数、默认字典、双端队列'],
                ['random', '随机数', '抽样、打乱、模拟'],
                ['sys', '解释器信息', '命令行参数、模块路径']
              ]
            }
          }
        ],
        codeExample: `import math
import statistics

values = [88, 92, 79, 95, 67]
print("平方根:", math.sqrt(sum(values)))
print("平均值:", statistics.mean(values))
print("中位数:", statistics.median(values))
print("标准差:", round(statistics.pstdev(values), 2))`,
        takeaways: [
          '模块是 `.py` 文件，包是包含模块的目录',
          '`import` 导入整个模块，`from ... import` 导入指定成员',
          '`__name__` 为 "`__main__`" 表示文件被直接运行',
          '模块按 `sys.path` 顺序查找，找不到时抛出 `ModuleNotFoundError`'
        ],
        tips: [
          '避免 `from module import *`，明确导入的成员更容易追踪。',
          '入口文件使用 `if __name__ == "__main__":` 保护测试代码。'
        ]
      }
    },
    {
      id: 'p5_datetime',
      title: '日期时间 datetime',
      stage: 'Python 标准库',
      summary: '日期时间的创建、格式化、解析、时间差与时区处理。',
      content: {
        overview: '`datetime` 模块提供日期、时间、日期时间和时间间隔类型。`date` 表示年月日，`time` 表示时分秒，`datetime` 同时包含两者，`timedelta` 表示两个时间点之间的差值。日期时间可以格式化、解析、比较和做加减运算。',
        sections: [
          {
            heading: '创建与访问',
            text: '`date.today()` 返回当前日期，`datetime.now()` 返回当前本地日期时间。也可以手动构造 `date(year, month, day)` 和 `datetime(year, month, day, hour, minute, second)`。年、月、日、时、分、秒、微秒分别通过同名属性访问，`weekday()` 返回 0 到 6，其中 0 表示星期一。',
            code: `from datetime import date, datetime, time

today = date.today()
now = datetime.now()

print(today)
print(now)
print(today.year, today.month, today.day)
print(now.hour, now.minute, now.second)
print("星期:", today.weekday())

custom = datetime(2026, 1, 1, 9, 30, 0)
print(custom)
print(time(8, 0, 0))`
          },
          {
            heading: '格式化与解析',
            text: '`strftime(format)` 把日期时间转换为字符串，`strptime(text, format)` 按格式解析字符串。常用格式符包括 `%Y` 四位年、`%m` 月、`%d` 日、`%H` 时、`%M` 分、`%S` 秒、`%A` 星期全名。ISO 8601 格式可以直接使用 `isoformat()` 和 `fromisoformat()`，不需要手写格式字符串。',
            table: {
              headers: ['格式符', '含义', '示例'],
              rows: [
                ['%Y', '四位年份', '2026'],
                ['%m', '两位月份', '01'],
                ['%d', '两位日期', '05'],
                ['%H:%M:%S', '时分秒', '09:30:00'],
                ['%A', '星期全名', 'Monday'],
                ['%j', '一年中的第几天', '005'],
                ['%s', 'Unix 时间戳', '1767225000']
              ]
            },
            code: `from datetime import datetime

now = datetime(2026, 1, 5, 9, 30, 0)
print(now.strftime("%Y-%m-%d %H:%M:%S"))
print(now.strftime("%Y 年 %m 月 %d 日 %A"))
print(now.isoformat())

parsed = datetime.strptime("2026-01-05 09:30:00", "%Y-%m-%d %H:%M:%S")
print(parsed)
print(datetime.fromisoformat("2026-01-05T09:30:00"))

try:
    datetime.strptime("2026/01/05", "%Y-%m-%d")
except ValueError as exc:
    print("ValueError:", exc)`
          },
          {
            heading: '时间差与运算',
            text: '两个 `datetime` 相减得到 `timedelta`，`timedelta` 可以直接与 `datetime` 相加或相减。`timedelta` 支持 `days`、`seconds`、`microseconds` 参数，内部统一按天、秒、微秒存储。计算年龄、倒计时和任务耗时都使用这种差值。',
            code: `from datetime import datetime, timedelta

start = datetime(2026, 1, 1, 8, 0, 0)
end = datetime(2026, 1, 3, 10, 30, 0)
delta = end - start

print(delta)
print("天数:", delta.days)
print("总秒数:", delta.total_seconds())

print(start + timedelta(days=7))
print(end - timedelta(hours=2, minutes=15))

birthday = datetime(2000, 5, 20)
age_days = (datetime(2026, 1, 1) - birthday).days
print("天数:", age_days)`
          },
          {
            heading: '时区与时间戳',
            text: '不带时区信息的 `datetime` 称为 naive，带 `tzinfo` 的称为 aware。跨时区计算应使用 aware 时间，避免夏令时和时区偏移导致错误。`timezone.utc` 表示 UTC，`astimezone()` 可以转换时区。`timestamp()` 返回 Unix 时间戳，`fromtimestamp()` 按本地时区解析。',
            code: `from datetime import datetime, timezone, timedelta

utc_now = datetime.now(timezone.utc)
print(utc_now)
print(utc_now.tzinfo)

beijing = timezone(timedelta(hours=8))
local = utc_now.astimezone(beijing)
print(local)

stamp = utc_now.timestamp()
print("时间戳:", round(stamp))
print(datetime.fromtimestamp(stamp, tz=timezone.utc))

naive = datetime(2026, 1, 1, 0, 0, 0)
aware = naive.replace(tzinfo=timezone.utc)
print(aware)`
          }
        ],
        codeExample: `from datetime import date, timedelta

today = date(2026, 1, 1)
for offset in range(0, 7):
    day = today + timedelta(days=offset)
    print(day.isoformat(), day.strftime("%A"))`,
        takeaways: [
          '`date`、`time`、`datetime` 分别表示日期、时间和日期时间',
          '`strftime` 格式化，`strptime` 解析，ISO 格式可直接转换',
          '两个 `datetime` 相减得到 `timedelta`，可用于日期加减',
          '跨时区计算使用 aware 时间，避免 naive 时间混用'
        ],
        tips: [
          '存储和传输时间优先使用 ISO 8601 字符串或 UTC 时间戳。',
          '格式字符串必须与输入完全匹配，否则 `strptime` 会抛出 `ValueError`。'
        ]
      }
    },
    {
      id: 'p5_math',
      title: '数学 math',
      stage: 'Python 标准库',
      summary: '`math` 的常量、取整、数论、对数、三角函数与浮点判断。',
      content: {
        overview: '`math` 模块提供常用数学函数和常量，包括开方、幂、对数、三角函数、取整和数论函数。它只处理实数，不支持复数；复数运算使用 `cmath`。需要数组级运算时使用 NumPy，单个数值计算使用 `math` 更轻量。',
        sections: [
          {
            heading: '常量与基础函数',
            text: '`math.pi`、`math.e`、`math.tau` 分别表示圆周率、自然常数和 2π。`sqrt()` 返回平方根，`pow()` 返回幂，`fabs()` 返回浮点绝对值，`hypot()` 返回直角三角形斜边。这些函数接收整数或浮点数，返回浮点数。',
            code: `import math

print("pi:", math.pi)
print("e:", math.e)
print("tau:", math.tau)

print(math.sqrt(16))
print(math.pow(2, 10))
print(math.fabs(-3.5))
print(math.hypot(3, 4))

print(2 ** 0.5)
print(abs(-3.5))`
          },
          {
            heading: '取整与数论函数',
            text: '`floor()` 向下取整，`ceil()` 向上取整，`trunc()` 向零截断，三者都返回整数。`factorial()` 返回阶乘，`gcd()` 返回最大公约数，`lcm()` 返回最小公倍数，`comb()` 和 `perm()` 计算组合数与排列数。参数必须是非负整数，否则触发 `ValueError`。',
            table: {
              headers: ['函数', '作用', '示例', '结果'],
              rows: [
                ['`floor(x)`', '向下取整', '`math.floor(-3.2)`', '-4'],
                ['`ceil(x)`', '向上取整', '`math.ceil(-3.2)`', '-3'],
                ['`trunc(x)`', '向零截断', '`math.trunc(-3.8)`', '-3'],
                ['`factorial(n)`', '阶乘', '`math.factorial(5)`', '120'],
                ['`gcd(a, b)`', '最大公约数', '`math.gcd(12, 18)`', '6'],
                ['`lcm(a, b)`', '最小公倍数', '`math.lcm(4, 6)`', '12'],
                ['`comb(n, k)`', '组合数', '`math.comb(5, 2)`', '10'],
                ['`perm(n, k)`', '排列数', '`math.perm(5, 2)`', '20']
              ]
            },
            code: `import math

print(math.floor(-3.2), math.ceil(-3.2), math.trunc(-3.8))
print(math.factorial(5))
print(math.gcd(12, 18))
print(math.lcm(4, 6))
print(math.comb(5, 2))
print(math.perm(5, 2))`
          },
          {
            heading: '对数、指数与三角函数',
            text: '`log(x)` 计算自然对数，`log(x, base)` 指定底数，`log10()` 和 `log2()` 是常用底数的快捷函数。`exp(x)` 返回 e 的 x 次方。三角函数使用弧度制，`sin()`、`cos()`、`tan()` 接收弧度，`degrees()` 和 `radians()` 用于角度与弧度互转。',
            code: `import math

print(math.log(math.e))
print(math.log(100, 10))
print(math.log10(1000))
print(math.log2(8))
print(math.exp(1))

angle = 30
radian = math.radians(angle)
print("sin 30 度:", math.sin(radian))
print("cos 60 度:", math.cos(math.radians(60)))
print("弧度转角度:", math.degrees(math.pi / 2))`
          },
          {
            heading: '浮点判断',
            text: '`isclose(a, b, rel_tol=1e-09, abs_tol=0.0)` 判断两个浮点数是否足够接近，比直接使用 `==` 可靠。`isfinite()`、`isinf()`、`isnan()` 用于判断特殊值。`math.nan` 与任何值比较都为 `False`，包括自身，必须使用 `isnan()` 判断。',
            code: `import math

print(0.1 + 0.2 == 0.3)
print(math.isclose(0.1 + 0.2, 0.3))
print(math.isclose(1.0, 1.0000001))

values = [1.0, float("inf"), float("-inf"), float("nan")]
for value in values:
    print(value, math.isfinite(value), math.isinf(value), math.isnan(value))

print(math.nan == math.nan)
print(math.isnan(math.nan))`
          }
        ],
        codeExample: `import math

radius = 5
area = math.pi * radius ** 2
circumference = 2 * math.pi * radius
print("面积:", round(area, 2))
print("周长:", round(circumference, 2))
print("斜边:", math.hypot(3, 4))`,
        takeaways: [
          '`math` 处理实数，复数使用 `cmath`，数组运算使用 NumPy',
          'floor、ceil、trunc 的取整方向不同',
          '三角函数使用弧度，degrees 和 radians 负责转换',
          '浮点数比较使用 `math.isclose`，nan 使用 isnan 判断'
        ],
        tips: [
          '对数函数的参数必须为正数，否则触发 `ValueError`。',
          '需要高精度小数时使用 `decimal`，不要依赖 `math` 的浮点结果。'
        ]
      }
    },
    {
      id: 'p5_json',
      title: 'JSON 模块',
      stage: 'Python 标准库',
      summary: 'JSON 编解码、类型映射、文件读写和自定义对象。',
      content: {
        overview: 'JSON 是一种轻量级数据交换格式，使用键值对和数组表示结构化数据。Python 的 `json` 模块负责在 Python 对象和 JSON 文本之间转换：`dumps()` 编码为字符串，`loads()` 解码为对象，`dump()` 和 `load()` 直接读写文件。',
        sections: [
          {
            heading: '编码与解码',
            text: '`json.dumps(obj)` 把对象转换为 JSON 字符串，`json.loads(text)` 把 JSON 字符串解析为 Python 对象。默认输出使用 ASCII 转义，中文会变成 \\uXXXX；设置 `ensure_ascii=False` 可以保留中文。indent 控制缩进，`sort_keys` 按键排序，便于阅读和比较。',
            code: `import json

data = {
    "name": "Alice",
    "age": 18,
    "tags": ["python", "tutorial"],
    "active": True,
    "score": None,
}

text = json.dumps(data)
print(text)

print(json.dumps(data, ensure_ascii=False))
print(json.dumps(data, ensure_ascii=False, indent=2, sort_keys=True))

parsed = json.loads(text)
print(parsed)
print(type(parsed).__name__)`
          },
          {
            heading: '类型映射',
            text: 'JSON 支持对象、数组、字符串、数字、布尔值和 `null`，对应 Python 的 `dict`、`list`、`str`、`int/float`、`bool` 和 `None`。元组编码后会变成数组，解码后得到列表；字典的键必须是字符串、数字、布尔值或 `None`，其他类型会触发 `TypeError`。JSON 没有日期类型，日期通常转换为 ISO 字符串。',
            table: {
              headers: ['Python 类型', 'JSON 类型', '说明'],
              rows: [
                ['dict', 'object', '键必须是字符串或可转换的标量'],
                ['list、tuple', 'array', '元组解码后变为列表'],
                ['str', 'string', '使用双引号'],
                ['int、float', 'number', '不支持 nan 和 inf 的标准表示'],
                ['bool', 'true / false', '注意与数字区分'],
                ['None', 'null', '空值'],
                ['datetime', '无', '需要手动转换为字符串']
              ]
            },
            code: `import json
from datetime import datetime

payload = {
    "ids": (1, 2, 3),
    "created": datetime(2026, 1, 1).isoformat(),
    "ratio": 0.75,
    "enabled": True,
}

text = json.dumps(payload, ensure_ascii=False)
print(text)

loaded = json.loads(text)
print(type(loaded["ids"]).__name__)
print(loaded["created"])

try:
    json.dumps({(1, 2): "tuple key"})
except TypeError as exc:
    print("TypeError:", exc)`
          },
          {
            heading: '读写 JSON 文件',
            text: '`json.dump(obj, file)` 把对象写入文件对象，`json.load(file)` 从文件对象读取。文件应以 UTF-8 编码打开。写入前确保对象只包含 JSON 支持的类型；读取时捕获 JSONDecodeError，处理空文件或格式错误。',
            code: `import io
import json

buffer = io.StringIO()
data = {"name": "Alice", "scores": [88, 92]}
json.dump(data, buffer, ensure_ascii=False)
print(buffer.getvalue())

buffer.seek(0)
loaded = json.load(buffer)
print(loaded)

for text in ("", "{bad json}", "[]"):
    try:
        value = json.loads(text)
    except json.JSONDecodeError as exc:
        print("JSONDecodeError:", exc.msg)
    else:
        print("解析结果:", value)`
          },
          {
            heading: '自定义对象与选项',
            text: '默认情况下 `json` 无法编码自定义对象。可以通过 `default` 参数提供转换函数，把对象转为可编码的字典；解码时使用 `object_hook` 把字典转回对象。`allow_nan=False` 可以禁止输出 `NaN` 和 `Infinity`，保证结果符合标准 JSON。',
            code: `import json

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

def encode_point(obj):
    if isinstance(obj, Point):
        return {"x": obj.x, "y": obj.y}
    raise TypeError(f"无法编码 {type(obj).__name__}")

point = Point(3, 4)
text = json.dumps(point, default=encode_point)
print(text)

try:
    json.dumps({"value": float("nan")}, allow_nan=False)
except ValueError as exc:
    print("ValueError:", exc)`
          }
        ],
        codeExample: `import json

config = {
    "app": "demo",
    "version": "1.0",
    "features": ["search", "export"],
    "limits": {"users": 100, "storage": 512},
}

text = json.dumps(config, ensure_ascii=False, indent=2, sort_keys=True)
print(text)
print(json.loads(text)["features"])`,
        takeaways: [
          '`dumps` 和 `loads` 在字符串与对象之间转换，`dump` 和 `load` 直接操作文件',
          '`ensure_ascii=False` 保留中文，indent 和 `sort_keys` 改善可读性',
          '元组编码为数组后解码为列表，JSON 键必须是字符串',
          '自定义对象通过 `default` 编码，解码时可用 `object_hook`'
        ],
        tips: ['JSON 不允许注释和尾随逗号，手写配置文件时容易出错。', '日期时间统一使用 ISO 8601 字符串，避免自定义格式。']
      }
    },
    {
      id: 'p5_regex',
      title: '正则表达式 re',
      stage: 'Python 标准库',
      summary: '正则语法、常用函数、分组、贪婪匹配与标志。',
      content: {
        overview: '正则表达式是描述文本模式的字符串，用于查找、匹配、替换和拆分。Python 的 `re` 模块提供 search、`match`、findall、sub 等函数。正则语法紧凑但可读性差，复杂模式应配合注释和测试。',
        sections: [
          {
            heading: '基本语法',
            text: '普通字符匹配自身，元字符具有特殊含义。点号匹配除换行外的任意字符，字符类用方括号表示一组可选字符，量词控制重复次数，锚点匹配位置。反斜杠用于转义元字符或表示预定义字符类。正则字符串建议使用原始字符串 r""，避免反斜杠被 Python 转义。',
            table: {
              headers: ['语法', '含义', '示例'],
              rows: [
                ['.', '任意单个字符（不含换行）', '`a.c` 匹配 abc'],
                ['\\d', '数字', '\\d+ 匹配 123'],
                ['\\w', '字母、数字、下划线', '\\w+ 匹配 word_1'],
                ['\\s', '空白字符', 'a\\sb 匹配 a b'],
                ['[abc]', '字符集合', '[abc] 匹配 a、b 或 c'],
                ['[^abc]', '排除字符', '[^abc] 匹配其他字符'],
                ['* + ?', '0 次、1 次以上、0 或 1 次', 'ab*c'],
                ['{m,n}', '重复 m 到 n 次', '\\d{3,5}'],
                ['^ $', '行首、行尾', '^abc$'],
                ['|', '或', 'cat|dog'],
                ['()', '分组并捕获', '(ab)+']
              ]
            },
            code: `import re

text = "订单 A123，金额 99 元，日期 2026-01-05"

print(re.search(r"\\d+", text).group())
print(re.findall(r"\\d+", text))
print(re.findall(r"[A-Z]\\d+", text))
print(re.search(r"\\d{4}-\\d{2}-\\d{2}", text).group())
print(re.sub(r"\\d+", "#", text))`
          },
          {
            heading: '常用函数',
            text: '`match()` 从字符串开头匹配，`search()` 扫描整个字符串返回第一个匹配，`fullmatch()` 要求整个字符串完全匹配，`findall()` 返回所有匹配的字符串列表，`finditer()` 返回匹配对象迭代器，`sub()` 替换匹配内容，`split()` 按模式拆分。`compile()` 预编译模式，重复使用时效率更高。',
            code: `import re

text = "cat bat rat"

print(re.match(r"cat", text))
print(re.match(r"bat", text))
print(re.search(r"bat", text).span())
print(re.fullmatch(r"cat", text))
print(re.findall(r"\\w+at", text))

for match in re.finditer(r"\\w+at", text):
    print(match.group(), match.start(), match.end())

print(re.sub(r"\\w+at", "pet", text))
print(re.split(r"\\s+", text))`
          },
          {
            heading: '分组与命名分组',
            text: '圆括号用于分组，匹配结果可以通过 `group(1)`、`group(2)` 访问。命名分组写作 `(?P<name>pattern)`，通过 `group("name")` 或 `groupdict()` 读取。非捕获分组 `(?:pattern)` 只分组不保存结果，适合仅用于量词作用域。替换字符串中可以用 \\1 或 \\g<name> 引用分组。',
            code: `import re

text = "2026-01-05"

match = re.match(r"(\\d{4})-(\\d{2})-(\\d{2})", text)
print(match.groups())
print(match.group(1), match.group(2), match.group(3))

named = re.match(r"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})", text)
print(named.groupdict())
print(named.group("year"))

print(re.sub(r"(\\d{4})-(\\d{2})-(\\d{2})", r"\\3/\\2/\\1", text))
print(re.match(r"(?:ab)+", "ababab").group())`
          },
          {
            heading: '贪婪、非贪婪与标志',
            text: '量词默认是贪婪的，会尽可能多地匹配；在量词后加问号变为非贪婪，尽可能少地匹配。`re.I` 忽略大小写，`re.M` 让 ^ 和 $ 匹配每行开头结尾，`re.S` 让点号匹配换行，`re.X` 允许在模式中写空白和注释。多个标志用竖线组合。',
            code: `import re

text = "<b>bold</b><i>italic</i>"
print(re.findall(r"<.+>", text))
print(re.findall(r"<.+?>", text))

print(re.findall(r"python", "Python PYTHON python", re.I))

multiline = "first\\nsecond\\nthird"
print(re.findall(r"^\\w+", multiline, re.M))
print(re.findall(r"^\\w+", multiline))

print(re.search(r"a.b", "a\\nb", re.S))`
          }
        ],
        codeExample: `import re

text = "联系邮箱: alice@example.com, 备用: bob@test.org"
pattern = r"[\\w.+-]+@[\\w-]+\\.[\\w.]+"
for email in re.findall(pattern, text):
    print(email)

phone = "138-1234-5678"
match = re.fullmatch(r"(\\d{3})-(\\d{4})-(\\d{4})", phone)
print(match.groups() if match else "格式不匹配")`,
        takeaways: [
          '正则用模式描述文本，原始字符串可以避免转义问题',
          '`match` 从开头匹配，search 扫描全文，fullmatch 要求完全匹配',
          '分组用圆括号，命名分组用 `(?P<name>)`，非捕获分组用 `(?:)`',
          '量词默认贪婪，加问号变为非贪婪，标志控制大小写和换行'
        ],
        tips: [
          '复杂正则在 `re.X` 模式下分行书写并加注释，便于维护。',
          '正则不是解析 HTML 或 JSON 的合适工具，结构化格式应使用专用解析器。'
        ]
      }
    },
    {
      id: 'p5_pip',
      title: 'pip 与第三方库',
      stage: 'Python 标准库',
      summary: '`pip` 命令、虚拟环境、依赖清单与镜像源配置。',
      content: {
        overview: '`pip` 是 Python 的包管理工具，从 PyPI 下载并安装第三方库。它负责解析依赖、下载安装包和记录版本。项目通常配合虚拟环境使用，把依赖锁定在 `requirements.txt` 中，保证不同机器上的环境一致。',
        sections: [
          {
            heading: '常用命令',
            text: '安装、升级、卸载和查看包是 `pip` 的基本操作。多版本 Python 共存时，使用 `python -m pip` 调用当前解释器对应的 `pip`，避免装到其他版本。安装指定版本使用 `==`，升级使用 `--upgrade`。',
            table: {
              headers: ['命令', '作用', '示例'],
              rows: [
                ['`pip install 包名`', '安装最新版', '`pip install requests`'],
                ['`pip install 包==版本`', '安装指定版本', '`pip install requests==2.31.0`'],
                ['`python -m pip install 包`', '使用当前解释器的 pip', '`python -m pip install pandas`'],
                ['`pip install --upgrade 包`', '升级包', '`pip install --upgrade pip`'],
                ['`pip uninstall 包`', '卸载包', '`pip uninstall requests`'],
                ['`pip show 包`', '查看包信息', '`pip show requests`'],
                ['`pip list`', '列出已安装包', '`pip list`'],
                ['`pip freeze`', '导出依赖清单', '`pip freeze > requirements.txt`'],
                ['`pip install -r 文件`', '按清单安装', '`pip install -r requirements.txt`']
              ]
            },
            code: `# 以下命令在终端执行，不在 Python 解释器中运行
# python -m pip install requests
# python -m pip show requests
# python -m pip list

import sys
print("当前解释器:", sys.executable)
print("Python 版本:", sys.version.split()[0])
print("已加载模块数:", len(sys.modules))`
          },
          {
            heading: '虚拟环境',
            text: '虚拟环境为每个项目创建独立的 site-packages，避免不同项目的依赖版本冲突。使用 `python -m venv .venv` 创建，激活后 `pip` 安装的包只进入该环境。退出使用 `deactivate`，删除环境只需删除目录。',
            code: `# 创建与激活虚拟环境（在终端执行）
# python -m venv .venv
# .venv\\Scripts\\activate        # Windows
# source .venv/bin/activate      # macOS / Linux
# python -m pip install requests
# deactivate

print("虚拟环境隔离的是解释器和第三方包，标准库仍然共享。")`
          },
          {
            heading: '依赖清单与版本约束',
            text: '`requirements.txt` 每行写一个包，可以附加版本约束。精确版本保证可复现，范围约束允许接收安全更新。`pip freeze` 会导出当前环境所有包的精确版本，适合部署；手动维护的清单可以只写直接依赖。',
            table: {
              headers: ['写法', '含义', '适用场景'],
              rows: [
                ['`requests==2.31.0`', '精确版本', '生产环境复现'],
                ['`requests>=2.28`', '最低版本', '允许更新'],
                ['`requests>=2.28,<3`', '版本区间', '限制大版本'],
                ['`requests~=2.31`', '兼容版本', '允许补丁更新'],
                ['`-r base.txt`', '包含其他清单', '拆分依赖']
              ]
            },
            code: `# requirements.txt 示例
# requests==2.31.0
# pandas>=2.0,<3.0
# pytest~=8.0

print("依赖清单用于记录和复现项目环境。")`
          },
          {
            heading: '镜像源与常见问题',
            text: '默认源在国外，网络不稳定时可以用 `-i` 临时指定镜像，或用 `pip config set` 永久配置。安装失败常见原因包括包名拼写错误、Python 版本不兼容、缺少编译工具和权限不足。优先在虚拟环境中安装，避免污染系统环境。',
            code: `# 临时使用镜像源
# python -m pip install pandas -i https://pypi.tuna.tsinghua.edu.cn/simple

# 永久配置
# python -m pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
# python -m pip config list

print("镜像源配置在终端执行，不写在 Python 代码中。")`
          }
        ],
        codeExample: `import sys
import platform

print("解释器:", sys.executable)
print("版本:", platform.python_version())
print("实现:", platform.python_implementation())
print("已安装模块数量:", len(sys.modules))`,
        takeaways: [
          '`pip` 负责安装、升级、卸载和查看第三方包',
          '多版本 Python 共存时使用 `python -m pip`',
          '虚拟环境隔离项目依赖，`requirements.txt` 锁定版本',
          '网络不稳定时配置国内镜像源'
        ],
        tips: [
          '项目根目录创建 `.venv` 并加入 `.gitignore`，不要提交虚拟环境。',
          '生产环境使用精确版本，定期检查依赖的安全更新。'
        ]
      }
    },
    {
      id: 'p5_tryexcept',
      title: '异常处理 try / except',
      stage: 'Python 标准库',
      summary: '`try/except/else/finally`、异常层次与自定义异常。',
      content: {
        overview: '异常是程序运行时的错误信号。`try/except` 捕获并处理异常，避免程序直接终止；`else` 在没有异常时执行，`finally` 无论是否异常都会执行。合理使用异常可以把错误处理与主逻辑分开。',
        sections: [
          {
            heading: '基本结构',
            text: '把可能出错的代码放在 `try` 中，`except` 指定要捕获的异常类型并处理。一个 `try` 可以有多个 `except`，按顺序匹配，子类异常应放在父类之前。`except` 后可以加 `as` 绑定异常对象，读取错误信息。',
            code: `def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError as exc:
        print("除数不能为零:", exc)
        return None
    except TypeError as exc:
        print("参数类型错误:", exc)
        return None
    else:
        print("计算正常")
        return result
    finally:
        print("清理完成")

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(safe_divide("10", 2))`
          },
          {
            heading: '异常层次与捕获顺序',
            text: '所有内置异常都继承自 `BaseException`，常用业务异常继承自 `Exception`。捕获 `Exception` 可以处理大多数错误，但会连同编程错误一起吞掉。避免使用裸 `except`，它会捕获 KeyboardInterrupt 和 SystemExit 等不应处理的异常。',
            table: {
              headers: ['异常', '典型原因', '处理方式'],
              rows: [
                ['ValueError', '类型正确但值不合法', '校验输入或转换'],
                ['TypeError', '对不兼容类型执行操作', '检查参数类型'],
                ['KeyError', '字典键不存在', '使用 get 或先判断'],
                ['IndexError', '序列下标越界', '检查长度和索引'],
                ['FileNotFoundError', '文件不存在', '确认路径或创建文件'],
                ['ZeroDivisionError', '除数为零', '运算前判断'],
                ['Exception', '大多数内置异常的基类', '兜底处理并记录日志']
              ]
            },
            code: `def describe_error(exc):
    if isinstance(exc, ValueError):
        return "值不合法"
    if isinstance(exc, TypeError):
        return "类型不匹配"
    return "其他错误"

for operation in (lambda: int("abc"), lambda: 1 + "1", lambda: {}["key"]):
    try:
        operation()
    except Exception as exc:
        print(type(exc).__name__, describe_error(exc))`
          },
          {
            heading: '主动抛出与自定义异常',
            text: '`raise` 用于主动抛出异常，可以抛出内置异常或自定义异常类。自定义异常通常继承 `Exception`，并在类中保存额外信息。重新抛出时使用 `raise` 不带参数，保留原始 traceback；转换异常时使用 `raise NewError(...) from exc` 保留原因链。',
            code: `class ValidationError(Exception):
    """输入校验失败。"""

    def __init__(self, field, message):
        super().__init__(message)
        self.field = field

def validate_age(value):
    if not isinstance(value, int):
        raise TypeError("年龄必须是整数")
    if value < 0 or value > 150:
        raise ValidationError("age", "年龄超出范围")
    return value

for value in (18, -1, "18"):
    try:
        print("有效年龄:", validate_age(value))
    except ValidationError as exc:
        print("字段:", exc.field, "错误:", exc)
    except TypeError as exc:
        print("TypeError:", exc)`
          },
          {
            heading: 'EAFP 与常见误区',
            text: 'Python 社区倾向于 EAFP（先尝试，捕获异常），而不是 LBYL（先检查，再操作）。EAFP 在正常路径上更快，也避免检查与操作之间的竞态。常见误区包括捕获过宽、静默吞掉异常、在 `finally` 中 `return` 覆盖结果，以及用异常控制正常流程。',
            code: `data = {"name": "Alice"}

# EAFP
try:
    value = data["email"]
except KeyError:
    value = "未填写"
print(value)

# LBYL
if "email" in data:
    value = data["email"]
else:
    value = "未填写"
print(value)

def risky():
    try:
        return "try"
    finally:
        print("finally 执行")

print(risky())`
          }
        ],
        codeExample: `def parse_scores(lines):
    scores = []
    for line in lines:
        try:
            scores.append(int(line))
        except ValueError:
            print(f"跳过非法值: {line!r}")
    return scores

print(parse_scores(["88", "abc", "92", " 79 "]))`,
        takeaways: [
          '`try` 放可能出错的代码，`except` 捕获指定异常',
          '`else` 在无异常时执行，`finally` 总会执行',
          '子类异常放在父类之前，避免裸 `except`',
          '主动抛出使用 `raise`，自定义异常继承 `Exception`'
        ],
        tips: [
          '捕获异常后至少记录日志或给出提示，不要静默 `pass`。',
          '`finally` 中不要写 `return`，它会覆盖 `try` 中的返回值。'
        ]
      }
    },
    {
      id: 'p5_file',
      title: '文件读写 open',
      stage: 'Python 标准库',
      summary: '文件打开模式、读写方法、编码与 `pathlib`。',
      content: {
        overview: '文件读写是程序持久化数据的基本方式。`open()` 打开文件并返回文件对象，`with` 语句确保文件在使用后自动关闭。文本模式处理字符串，二进制模式处理字节，编码决定文本与字节之间的转换。',
        sections: [
          {
            heading: '打开模式与编码',
            text: '`open(path, mode, encoding)` 的 `mode` 决定读写方式和是否截断文件。r 只读，w 写入并清空原内容，a 追加，x 独占创建，b 二进制，+ 读写。文本模式应显式指定 `encoding="utf-8"`，避免依赖系统默认编码。',
            table: {
              headers: ['模式', '含义', '文件不存在时', '是否清空原内容'],
              rows: [
                ['r', '只读', '抛出 FileNotFoundError', '否'],
                ['w', '只写', '创建新文件', '是'],
                ['a', '追加', '创建新文件', '否'],
                ['x', '独占创建', '抛出 FileExistsError', '不适用'],
                ['r+', '读写', '抛出 FileNotFoundError', '否'],
                ['rb', '二进制只读', '抛出 FileNotFoundError', '否']
              ]
            },
            code: `from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "demo.txt"
    path.write_text("第一行\\n第二行\\n", encoding="utf-8")

    with path.open("r", encoding="utf-8") as file:
        content = file.read()
    print(repr(content))

    with path.open("a", encoding="utf-8") as file:
        file.write("第三行\\n")

    print(path.read_text(encoding="utf-8"))`
          },
          {
            heading: '读取方法',
            text: '`read()` 读取全部内容，`read(size)` 读取指定字符数，`readline()` 读取一行，`readlines()` 读取所有行返回列表。文件对象本身可以迭代，逐行读取大文件时内存占用最低。行尾通常保留换行符，需要时用 `strip()` 去除。',
            code: `from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "lines.txt"
    path.write_text("alpha\\nbeta\\ngamma\\n", encoding="utf-8")

    with path.open(encoding="utf-8") as file:
        print(file.readline().strip())
        print(file.readline().strip())

    with path.open(encoding="utf-8") as file:
        for line in file:
            print("行:", line.rstrip())

    with path.open(encoding="utf-8") as file:
        print(file.readlines())`
          },
          {
            heading: '写入与定位',
            text: '`write(text)` 写入字符串并返回写入字符数，`writelines(iterable)` 写入多行但不自动添加换行符。`tell()` 返回当前位置，`seek(offset, whence)` 移动位置。文本模式的定位依赖编码和换行转换，复杂场景优先按行处理。',
            code: `from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "output.txt"

    with path.open("w", encoding="utf-8") as file:
        file.write("第一行\\n")
        file.writelines(["第二行\\n", "第三行\\n"])

    with path.open(encoding="utf-8") as file:
        print("位置:", file.tell())
        print(file.read(3))
        print("位置:", file.tell())
        file.seek(0)
        print(file.read())

    print("字节数:", path.stat().st_size)`
          },
          {
            heading: 'pathlib 与异常处理',
            text: '`pathlib.Path` 提供面向对象的路径操作，`read_text()`、`write_text()`、`read_bytes()`、`write_bytes()` 可以一行完成读写。文件操作常见异常包括 `FileNotFoundError`、`PermissionError`、`IsADirectoryError` 和 `UnicodeDecodeError`。处理时应给出具体原因，而不是笼统提示失败。',
            code: `from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "data.txt"
    path.write_text("Python 文件读写", encoding="utf-8")
    print(path.read_text(encoding="utf-8"))

    try:
        (Path(tmp) / "missing.txt").read_text(encoding="utf-8")
    except FileNotFoundError as exc:
        print("FileNotFoundError:", exc.filename)

    try:
        (Path(tmp) / "data.txt").read_text(encoding="ascii")
    except UnicodeDecodeError as exc:
        print("UnicodeDecodeError:", exc.encoding)`
          }
        ],
        codeExample: `from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "scores.txt"
    path.write_text("88\\n92\\n79\\n", encoding="utf-8")

    total = 0
    with path.open(encoding="utf-8") as file:
        for line in file:
            total += int(line.strip())

    print("总分:", total)`,
        takeaways: [
          '`open` 的 `mode` 决定读写方式，w 会清空原文件',
          '文本模式显式指定 `encoding="utf-8"`',
          '`with` 语句保证文件自动关闭',
          '`pathlib` 提供更简洁的路径和读写接口'
        ],
        tips: ['读取大文件时逐行迭代，不要一次性 `read()` 全部内容。', '写入后需要立即读取时，先关闭文件或调用 `flush()`。']
      }
    },
    {
      id: 'p5_os',
      title: '路径处理 os.path',
      stage: 'Python 标准库',
      summary: '路径拼接、目录遍历、文件操作、环境变量与子进程。',
      content: {
        overview: '`os` 模块提供与操作系统交互的接口，包括路径处理、目录操作、环境变量和进程管理。`pathlib` 以面向对象的方式封装路径操作，新代码优先使用 `pathlib`，需要与旧代码或底层接口交互时使用 `os.path`。',
        sections: [
          {
            heading: '路径拼接与拆分',
            text: '`os.path.join()` 按当前平台的分隔符拼接路径，避免手写斜杠。`basename()` 返回文件名，`dirname()` 返回目录，`splitext()` 分离扩展名，`abspath()` 转为绝对路径，`exists()`、`isfile()`、`isdir()` 判断路径状态。`pathlib` 使用 / 运算符拼接，属性 name、stem、suffix、parent 分别对应各部分。',
            table: {
              headers: ['`os.path`', 'pathlib', '作用'],
              rows: [
                ['`os.path.join(a, b)`', '`Path(a)` / b', '拼接路径'],
                ['`os.path.basename(p)`', '`Path(p).name`', '文件名'],
                ['`os.path.dirname(p)`', '`Path(p).parent`', '所在目录'],
                ['`os.path.splitext(p)`', '`Path(p).suffix`', '扩展名'],
                ['`os.path.abspath(p)`', '`Path(p).resolve()`', '绝对路径'],
                ['`os.path.exists(p)`', '`Path(p).exists()`', '是否存在']
              ]
            },
            code: `import os
from pathlib import Path

path = os.path.join("data", "reports", "2026", "summary.csv")
print(path)
print(os.path.basename(path))
print(os.path.dirname(path))
print(os.path.splitext(path))

p = Path(path)
print(p.name)
print(p.stem)
print(p.suffix)
print(p.parent)
print(Path.cwd())`
          },
          {
            heading: '目录遍历与创建',
            text: '`os.listdir()` 返回目录中的名称列表，`os.walk()` 递归遍历目录树，每次产生 (当前目录, 子目录列表, 文件列表)。`os.mkdir()` 创建单层目录，`os.makedirs()` 创建多层目录，`exist_ok=True` 可以忽略已存在的情况。`pathlib` 的 `iterdir()`、`glob()`、`rglob()` 提供更直观的遍历方式。',
            code: `import os
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    (root / "sub").mkdir()
    (root / "a.txt").write_text("a", encoding="utf-8")
    (root / "sub" / "b.txt").write_text("b", encoding="utf-8")

    print("listdir:", os.listdir(root))

    for current, dirs, files in os.walk(root):
        print("目录:", current)
        print("子目录:", dirs)
        print("文件:", files)

    print("glob:", [p.name for p in root.rglob("*.txt")])`
          },
          {
            heading: '文件与目录操作',
            text: '`os.rename()` 重命名或移动文件，`os.remove()` 删除文件，`os.rmdir()` 删除空目录，`shutil.rmtree()` 递归删除目录。删除操作不可恢复，执行前应确认路径。`pathlib` 提供 `unlink()`、`rmdir()`、`rename()` 等方法，语义更清晰。',
            code: `import os
import shutil
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    source = root / "old.txt"
    target = root / "new.txt"
    source.write_text("content", encoding="utf-8")

    os.rename(source, target)
    print("存在:", target.exists())

    os.remove(target)
    print("删除后:", target.exists())

    folder = root / "folder"
    folder.mkdir()
    (folder / "file.txt").write_text("x", encoding="utf-8")
    shutil.rmtree(folder)
    print("目录删除后:", folder.exists())`
          },
          {
            heading: '环境变量与进程',
            text: '`os.environ` 是环境变量映射，`get()` 读取时可以提供默认值。`os.getcwd()` 返回当前工作目录，`os.chdir()` 切换目录。`os.system()` 执行 shell 命令但难以控制输入输出，需要调用外部程序时使用 `subprocess.run()`，并显式设置 check、`capture_output` 等参数。',
            code: `import os
import subprocess
import sys

print("当前目录:", os.getcwd())
print("PATH 是否存在:", "PATH" in os.environ)
print("自定义变量:", os.environ.get("APP_MODE", "development"))
print("解释器路径:", sys.executable)

try:
    result = subprocess.run(
        [sys.executable, "-c", "print(1 + 2)"],
        capture_output=True,
        text=True,
        check=True,
    )
    print("子进程输出:", result.stdout.strip())
except OSError as exc:
    print("当前运行环境不能创建子进程:", exc)`
          }
        ],
        codeExample: `from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    (root / "notes").mkdir()
    file = root / "notes" / "todo.txt"
    file.write_text("学习 pathlib\\n", encoding="utf-8")

    print("文件名:", file.name)
    print("后缀:", file.suffix)
    print("内容:", file.read_text(encoding="utf-8").strip())
    print("目录文件:", [p.name for p in root.rglob("*") if p.is_file()])`,
        takeaways: [
          '`os.path.join` 按平台拼接路径，`pathlib` 使用 / 运算符',
          '`os.walk` 递归遍历目录，`pathlib` 的 `rglob` 更简洁',
          '删除操作不可恢复，执行前确认路径',
          '调用外部程序使用 `subprocess`，而不是 `os.system`'
        ],
        tips: [
          '新代码优先使用 `pathlib`，路径拼接和状态判断更直观。',
          '处理用户提供的路径时使用 `resolve()` 并校验是否在预期目录内。'
        ]
      }
    }
  ]
};

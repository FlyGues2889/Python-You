import { TutorialStage } from '../../tutorialData';

export const stage2: TutorialStage = {

  id: 'stage2',
  title: 'Python 容器',
  icon: 'dataset',
  topics: [
    {
      id: 'p2_list',
      title: '列表 list',
      stage: 'Python 容器',
      summary: '列表的创建、切片、增删改查、排序与嵌套结构。',
      content: {
        overview: '列表是有序、可变的序列，用方括号创建，元素之间用逗号分隔。列表可以保存任意类型的对象，支持索引、切片、增删改查、排序和推导式，是 Python 中使用频率最高的容器。',
        sections: [
          {
            heading: '创建、索引与切片',
            text: '列表按位置编号，索引从 0 开始，负数索引从末尾计数。切片语法与字符串一致，区间左闭右开，返回一个新列表。切片可以读取子列表，也可以批量替换或删除元素；省略起止位置时分别表示从头和到尾。',
            table: {
              headers: ['写法', '含义', '示例 nums = [10, 20, 30, 40]', '结果'],
              rows: [
                ['`nums[0]`', '第一个元素', '`nums[0]`', '10'],
                ['`nums[-1]`', '最后一个元素', '`nums[-1]`', '40'],
                ['`nums[1:3]`', '索引 1 到 2', '`nums[1:3]`', '[20, 30]'],
                ['`nums[:2]`', '前两个元素', '`nums[:2]`', '[10, 20]'],
                ['`nums[::2]`', '隔一个取一个', '`nums[::2]`', '[10, 30]'],
                ['`nums[::-1]`', '反转列表', '`nums[::-1]`', '[40, 30, 20, 10]']
              ]
            },
            code: `nums = [10, 20, 30, 40]
print(nums[0], nums[-1])
print(nums[1:3])
print(nums[::2])
print(nums[::-1])

# 切片批量替换
nums[1:3] = [200, 300, 400]
print("替换后:", nums)

# 切片删除
del nums[1:3]
print("删除后:", nums)`
          },
          {
            heading: '增加、删除与修改元素',
            text: '列表提供多种增删方法。`append()` 在尾部追加一个元素，`extend()` 把另一个可迭代对象的元素逐个追加，`insert()` 在指定位置插入。`remove()` 按值删除第一个匹配项，`pop()` 按索引弹出并返回元素，`clear()` 清空列表。方法是否修改原列表、返回什么值，是使用时的关键区别。',
            table: {
              headers: ['方法', '作用', '返回值', '是否修改原列表'],
              rows: [
                ['`append(x)`', '尾部追加一个元素', 'None', '是'],
                ['`extend(iterable)`', '尾部追加多个元素', 'None', '是'],
                ['`insert(i, x)`', '在索引 i 处插入 x', 'None', '是'],
                ['`remove(x)`', '删除第一个值为 x 的元素', 'None', '是'],
                ['`pop(i)`', '删除并返回索引 i 的元素', '被删除的元素', '是'],
                ['`clear()`', '删除全部元素', 'None', '是'],
                ['`index(x)`', '返回第一个 x 的索引', '索引', '否'],
                ['`count(x)`', '统计 x 出现次数', '整数', '否']
              ]
            },
            code: `items = ["apple", "banana"]
items.append("orange")
items.extend(["grape", "pear"])
items.insert(1, "peach")
print(items)

removed = items.pop(2)
print("弹出的元素:", removed)
items.remove("grape")
print("剩余元素:", items)
print("peach 的索引:", items.index("peach"))
print("元素个数:", items.count("pear"))`
          },
          {
            heading: '运算、排序与反转',
            text: '加号连接两个列表并生成新列表，星号重复列表，`in` 判断元素是否存在。`sort()` 原位排序，返回 `None`；`sorted()` 返回新列表，原列表不变。两者都支持 `key` 和 `reverse` 参数。`reverse()` 只反转顺序，不进行排序。',
            code: `a = [3, 1, 2]
b = [4, 5]
print(a + b)
print([0] * 3)
print(2 in a)

a.sort()
print("sort 后:", a)

result = sorted(a, reverse=True)
print("sorted 结果:", result)
print("原列表:", a)

a.reverse()
print("reverse 后:", a)`
          },
          {
            heading: '嵌套列表与常见操作',
            text: '列表可以嵌套，形成二维或多维结构。访问嵌套元素需要逐层索引。嵌套列表的浅拷贝只复制外层，内层列表仍共享引用；需要完全独立的副本时使用 `copy.deepcopy()`。遍历列表时不要同时增删元素，否则索引会错位，应改为遍历副本或使用列表推导式生成新列表。',
            code: `matrix = [[1, 2, 3], [4, 5, 6]]
print(matrix[1][2])

# 浅拷贝：内层列表仍共享
shallow = matrix[:]
shallow[0][0] = 99
print("原矩阵:", matrix)

# 遍历时删除元素会导致跳过
numbers = [1, 2, 3, 4, 5, 6]
kept = [n for n in numbers if n % 2 == 0]
print("保留偶数:", kept)`
          }
        ],
        codeExample: `scores = [88, 92, 79, 95, 67]
scores.sort(reverse=True)
print("从高到低:", scores)
print("最高分:", scores[0])
print("平均分:", round(sum(scores) / len(scores), 1))
print("是否有人满分:", 100 in scores)`,
        takeaways: [
          '列表是有序可变序列，支持索引、切片和原位修改',
          '`append`、`extend`、`insert` 增加元素，`remove`、`pop`、`clear` 删除元素',
          '`sort` 原位排序返回 `None`，`sorted` 返回新列表',
          '嵌套列表的浅拷贝会共享内层对象，必要时使用 deepcopy'
        ],
        tips: [
          '把列表当栈使用时，`append` 和 `pop` 都在尾部操作，效率最高。',
          '在循环中删除列表元素容易漏项，优先用推导式生成新列表。'
        ]
      }
    },
    {
      id: 'p2_tuple',
      title: '元组 tuple',
      stage: 'Python 容器',
      summary: '元组的创建、不可变性、解包与使用场景。',
      content: {
        overview: '元组是有序、不可变的序列，用圆括号创建，元素之间用逗号分隔。元组适合保存固定结构的数据，例如坐标、日期和函数的多返回值。元素不可变意味着元组可以作为字典的键，但前提是元组中的所有元素都可哈希。',
        sections: [
          {
            heading: '创建与访问',
            text: '元组可以用圆括号创建，也可以省略括号，只写逗号分隔的值。单元素元组必须在元素后加逗号，否则会被当作普通表达式。元组支持索引、切片、`len()`、`in`、`count()` 和 `index()`，但不支持增删改。',
            code: `point = (10, 20)
same = 10, 20
single = (42,)
not_tuple = (42)

print(point, same)
print(type(single).__name__, type(not_tuple).__name__)
print(point[0], point[-1])
print(point[0:2])
print(10 in point)`
          },
          {
            heading: '不可变性与内容',
            text: '元组的不可变是指元组保存的引用不能替换。如果元组中包含列表等可变对象，列表的内容仍然可以修改，但元组本身仍然指向同一个列表。需要完全不可变的数据结构时，应确保所有元素都是不可变类型。',
            code: `t = (1, 2, [3, 4])
t[2].append(5)
print(t)

try:
    t[0] = 99
except TypeError as exc:
    print("TypeError:", exc)`
          },
          {
            heading: '运算与解包',
            text: '元组支持加号连接、星号重复和成员判断。解包把元组中的元素依次赋给多个名称，左右数量必须一致；星号名称接收剩余元素。函数返回多个值时，本质上是返回一个元组，调用方可以直接解包。',
            code: `a = (1, 2)
b = (3, 4)
print(a + b)
print(a * 2)

x, y = a
print(x, y)

first, *middle, last = (1, 2, 3, 4, 5)
print(first, middle, last)

def min_max(values):
    return min(values), max(values)

low, high = min_max([3, 1, 4, 1, 5])
print(low, high)`
          },
          {
            heading: '元组与列表的选择',
            text: '需要修改内容时使用列表，需要固定结构或作为字典键时使用元组。元组占用的内存通常更少，创建和访问速度也略快。函数返回多个值时使用元组，可以避免调用方修改返回值；配置项、坐标和数据库记录也适合用元组表示。',
            table: {
              headers: ['对比项', '列表', '元组'],
              rows: [
                ['可变性', '可变', '不可变'],
                ['语法', '[1, 2, 3]', '(1, 2, 3)'],
                ['能否作为字典键', '不能', '元素可哈希时可以'],
                ['内存占用', '较大', '较小'],
                ['典型场景', '动态集合、频繁增删', '固定记录、多返回值']
              ]
            }
          }
        ],
        codeExample: `def divide(a, b):
    quotient = a // b
    remainder = a % b
    return quotient, remainder

q, r = divide(17, 5)
print(f"17 = 5 * {q} + {r}")`,
        takeaways: [
          '元组是有序不可变序列，单元素元组必须带逗号',
          '元组不可变指引用不可变，内部可变对象仍可修改',
          '函数返回多个值时本质上是返回元组',
          '需要固定结构或字典键时优先使用元组'
        ],
        tips: ['写单元素元组时不要漏掉逗号，(42) 是整数而不是元组。', '元组解包可以让多返回值函数的调用代码更清晰。']
      }
    },
    {
      id: 'p2_set',
      title: '集合 set',
      stage: 'Python 容器',
      summary: '集合的创建、增删、集合运算与去重场景。',
      content: {
        overview: '集合是无序、元素唯一的容器，用花括号或 `set()` 创建。集合要求元素可哈希，主要用于去重、成员判断和集合运算。空集合必须写成 `set()`，因为 `{}` 表示空字典。',
        sections: [
          {
            heading: '创建与特性',
            text: '集合会自动去除重复元素，元素的存储顺序不保证与插入顺序一致。集合不支持索引和切片，但支持 `in` 判断，平均时间复杂度为 `O(1)`。创建集合时传入可迭代对象，重复值只保留一个。',
            code: `numbers = {1, 2, 2, 3, 4}
print(numbers)
print(len(numbers))
print(2 in numbers)

empty = set()
print(type(empty).__name__, len(empty))

letters = set("hello")
print(letters)`
          },
          {
            heading: '增删与判断',
            text: '`add()` 添加一个元素，`update()` 添加多个元素，`remove()` 删除指定元素但元素不存在时抛 `KeyError`，`discard()` 删除元素且不存在时不报错，`pop()` 删除并返回任意一个元素，`clear()` 清空集合。集合没有顺序，因此不能按索引删除。',
            table: {
              headers: ['方法', '作用', '元素不存在时'],
              rows: [
                ['`add(x)`', '添加一个元素', '正常添加'],
                ['`update(iterable)`', '添加多个元素', '正常添加'],
                ['`remove(x)`', '删除指定元素', '抛出 KeyError'],
                ['`discard(x)`', '删除指定元素', '静默忽略'],
                ['`pop()`', '删除并返回任意元素', '集合为空时抛 KeyError'],
                ['`clear()`', '清空集合', '无']
              ]
            },
            code: `s = {1, 2, 3}
s.add(4)
s.update([5, 6])
print(s)

s.remove(2)
s.discard(99)
print(s)

value = s.pop()
print("弹出的元素:", value, "剩余:", s)`
          },
          {
            heading: '集合运算',
            text: '集合支持并集、交集、差集和对称差集。运算符写法更简洁，方法写法可以接收任意可迭代对象。`issubset()`、`issuperset()`、`isdisjoint()` 用于判断集合之间的关系。集合运算不会修改原集合，除非使用 update 系列方法。',
            table: {
              headers: ['运算', '运算符', '方法', '结果'],
              rows: [
                ['并集', 'a | b', '`a.union(b)`', '两个集合的全部元素'],
                ['交集', 'a & b', '`a.intersection(b)`', '同时存在的元素'],
                ['差集', 'a - b', '`a.difference(b)`', '在 a 中但不在 b 中'],
                ['对称差集', 'a ^ b', '`a.symmetric_difference(b)`', '只在一个集合中的元素']
              ]
            },
            code: `a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print("并集:", a | b)
print("交集:", a & b)
print("差集:", a - b)
print("对称差集:", a ^ b)

print("子集:", {1, 2}.issubset(a))
print("超集:", a.issuperset({1, 2}))
print("无交集:", a.isdisjoint({7, 8}))`
          },
          {
            heading: '应用场景',
            text: '集合最常见的用途是去重和成员判断。把列表转换为集合可以快速去重，但会丢失顺序；需要保留顺序时可以使用 `dict.fromkeys()`。集合还适合做权限判断、标签匹配和数学集合运算。由于集合元素必须可哈希，列表和字典不能直接放入集合。',
            code: `words = ["python", "java", "python", "c", "java"]
unique = set(words)
print(unique)
print("保持顺序去重:", list(dict.fromkeys(words)))

required = {"read", "write"}
owned = {"read", "write", "delete"}
print("权限是否齐全:", required.issubset(owned))
print("缺少权限:", required - owned)`
          }
        ],
        codeExample: `tags_a = {"python", "tutorial", "beginner"}
tags_b = {"python", "data", "beginner"}
print("共同标签:", tags_a & tags_b)
print("仅 A 有:", tags_a - tags_b)
print("全部标签:", tags_a | tags_b)`,
        takeaways: [
          '集合无序、元素唯一，空集合写成 `set()`',
          'add 添加元素，`remove` 不存在时报错，discard 不报错',
          '集合支持并集、交集、差集和对称差集',
          '集合适合去重和 `O(1)` 成员判断，但会丢失顺序'
        ],
        tips: [
          '需要保留原顺序去重时，使用 `list(dict.fromkeys(seq))`。',
          '集合元素必须可哈希，列表和字典不能直接放入集合。'
        ]
      }
    },
    {
      id: 'p2_dict',
      title: '字典 dict',
      stage: 'Python 容器',
      summary: '字典的创建、访问、增删、遍历与键的要求。',
      content: {
        overview: '字典是键值对映射，用花括号创建，键必须可哈希且唯一。字典在 Python 3.7 之后保持插入顺序，支持按键快速查找、修改和删除。字典适合表示结构化数据、配置项和计数表。',
        sections: [
          {
            heading: '创建与访问',
            text: '字典用 `{键: 值}` 创建，也可以用 `dict()` 构造函数或键值对序列创建。通过方括号按键访问，键不存在时抛出 `KeyError`；`get()` 在键不存在时返回 `None` 或指定的默认值，更适合处理可能缺失的字段。',
            code: `user = {"name": "Alice", "age": 18}
print(user["name"])
print(user.get("age"))
print(user.get("email"))
print(user.get("email", "未填写"))

empty = {}
print(type(empty).__name__)

pairs = dict([("a", 1), ("b", 2)])
print(pairs)`
          },
          {
            heading: '修改、添加与删除',
            text: '给已有键赋值会修改值，给不存在的键赋值会新增键值对。`update()` 可以批量合并另一个字典或键值对序列。`del` 按键删除，`pop()` 删除并返回值，`popitem()` 删除最后插入的键值对，`clear()` 清空字典。',
            table: {
              headers: ['操作', '写法', '键不存在时'],
              rows: [
                ['读取', '`d[key]`', '抛出 KeyError'],
                ['安全读取', '`d.get(key, default)`', '返回默认值'],
                ['新增或修改', '`d[key] = value`', '新增键值对'],
                ['批量更新', '`d.update(other)`', '合并键值对'],
                ['删除', '`del d[key]`', '抛出 KeyError'],
                ['弹出', '`d.pop(key, default)`', '返回默认值'],
                ['清空', '`d.clear()`', '无']
              ]
            },
            code: `user = {"name": "Alice", "age": 18}
user["age"] = 19
user["city"] = "Beijing"
print(user)

user.update({"age": 20, "email": "alice@example.com"})
print(user)

removed = user.pop("city")
print("删除的城市:", removed)
print("剩余字段:", user)`
          },
          {
            heading: '遍历字典',
            text: '`keys()`、`values()`、`items()` 分别返回键、值和键值对的视图。视图是动态的，字典修改后会反映最新内容。遍历时直接使用 `for key in d` 等价于遍历 `keys()`。需要同时取得键和值时使用 `items()`，并用元组解包。',
            code: `scores = {"Alice": 88, "Bob": 95, "Cara": 79}

for name in scores:
    print(name, scores[name])

for name, score in scores.items():
    print(f"{name}: {score}")

print("所有键:", list(scores.keys()))
print("所有值:", list(scores.values()))
print("键值对:", list(scores.items()))`
          },
          {
            heading: '键的要求与常用方法',
            text: '字典的键必须可哈希，字符串、数字、元组常用作键，列表和字典不能作为键。`setdefault()` 在键不存在时插入默认值并返回该值，适合分组和计数。`in` 判断的是键是否存在，不是值。字典的查找、插入和删除平均为 `O(1)`。',
            code: `groups = {}
for word in ["apple", "avocado", "banana", "blueberry"]:
    groups.setdefault(word[0], []).append(word)
print(groups)

counts = {}
for char in "hello":
    counts[char] = counts.get(char, 0) + 1
print(counts)

print("name" in {"name": "Alice"})
print("Alice" in {"name": "Alice"})`
          }
        ],
        codeExample: `inventory = {"apple": 12, "banana": 5}
inventory["orange"] = 8
inventory["apple"] -= 3
for name, count in inventory.items():
    print(f"{name}: {count}")
print("总库存:", sum(inventory.values()))`,
        takeaways: [
          '字典是键值映射，键必须可哈希且唯一',
          '方括号访问缺失键会报错，`get()` 可以返回默认值',
          'update 批量合并，`pop` 删除并返回值',
          '`items()` 用于同时遍历键和值，查找平均为 `O(1)`'
        ],
        tips: [
          '读取可能不存在的字段时优先使用 `get()`，避免 `KeyError`。',
          '统计计数可以用 `dict.get(key, 0)` + 1 或 `collections.Counter`。'
        ]
      }
    },
    {
      id: 'p2_list_deep',
      title: '列表进阶：负索引、切片步长与排序',
      stage: 'Python 容器',
      summary: '自定义排序、深浅拷贝、列表推导式与复杂度取舍。',
      content: {
        overview: '列表的进阶用法集中在排序、复制、推导式和性能取舍上。排序可以按自定义键；复制分为浅拷贝和深拷贝；推导式用一行表达式生成列表；不同操作的复杂度差异决定了大数据量下的写法。',
        sections: [
          {
            heading: '自定义排序',
            text: '`sort()` 和 `sorted()` 的 `key` 参数接收一个函数，列表元素会先传给该函数，再按返回值排序。`key` 适合提取字典字段、字符串长度或大小写不敏感的键。`reverse=True` 表示降序。排序是稳定的，相等元素的相对顺序保持不变。',
            code: `students = [
    {"name": "Alice", "score": 88},
    {"name": "Bob", "score": 95},
    {"name": "Cara", "score": 79},
]

students.sort(key=lambda item: item["score"], reverse=True)
for student in students:
    print(student["name"], student["score"])

words = ["Python", "is", "readable"]
print(sorted(words, key=len))
print(sorted(words, key=str.lower))`
          },
          {
            heading: '浅拷贝与深拷贝',
            text: '赋值语句不会复制列表，只让两个名称指向同一个对象。切片、`list()`、`copy()` 产生浅拷贝：外层列表是新的，内层可变对象仍然共享。`copy.deepcopy()` 递归复制所有层级，适合嵌套结构。判断是否需要深拷贝，取决于修改内层对象时是否希望影响原数据。',
            code: `import copy

original = [[1, 2], [3, 4]]
alias = original
shallow = original[:]
deep = copy.deepcopy(original)

shallow[0].append(99)
print("original:", original)
print("shallow:", shallow)

deep[1].append(100)
print("deep:", deep)
print("original:", original)`
          },
          {
            heading: '列表推导式',
            text: '列表推导式的基本形式是 [表达式 `for` 变量 `in` 可迭代对象 `if` 条件]。它适合从现有序列生成新列表，比等价的 `for` 循环更紧凑。多层 `for` 可以展平嵌套结构，但超过两层后应改用普通循环，以免可读性下降。推导式会一次性生成完整列表，数据量很大时应考虑生成器表达式。',
            code: `squares = [x ** 2 for x in range(10)]
print(squares)

evens = [x for x in range(20) if x % 2 == 0]
print(evens)

matrix = [[1, 2, 3], [4, 5, 6]]
flat = [n for row in matrix for n in row]
print(flat)

pairs = [(x, y) for x in range(3) for y in range(3) if x != y]
print(pairs)`
          },
          {
            heading: '性能与数据结构选择',
            text: '列表尾部追加和弹出是 `O(1)`，按索引访问是 `O(1)`，在中间插入或删除是 `O(n)`，按值查找也是 `O(n)`。需要频繁在两端操作时使用 `collections.deque`；需要快速判断元素是否存在时使用 `set`；需要按键查找时使用 `dict`。选择合适的数据结构，比在列表上做微优化更有效。',
            table: {
              headers: ['操作', '列表', '说明'],
              rows: [
                ['按索引访问', '`O(1)`', '直接定位'],
                ['尾部 append / pop', '`O(1)`', '适合栈'],
                ['中间 insert / remove', '`O(n)`', '需要移动后续元素'],
                ['按值查找 index / remove', '`O(n)`', '逐个比较'],
                ['成员判断 in', '`O(n)`', '集合和字典为 `O(1)`']
              ]
            },
            code: `from collections import deque

queue = deque([1, 2, 3])
queue.append(4)
queue.appendleft(0)
print(queue)
print(queue.popleft(), queue.pop())
print(queue)`
          }
        ],
        codeExample: `records = [
    ("Alice", 88),
    ("Bob", 95),
    ("Cara", 79),
]
ranked = sorted(records, key=lambda item: item[1], reverse=True)
for name, score in ranked:
    print(f"{name}: {score}")`,
        takeaways: [
          '`key` 参数决定排序依据，`reverse` 控制升降序',
          '切片和 `copy()` 是浅拷贝，`deepcopy()` 递归复制',
          '推导式适合生成新列表，嵌套过深时改用普通循环',
          '根据操作复杂度选择 `list`、`deque`、`set` 或 `dict`'
        ],
        tips: [
          '排序键需要多次计算时，可以先构造 `(key, value)` 元组再排序。',
          '不要在推导式中执行有副作用的操作，推导式应保持表达式语义。'
        ]
      }
    },
    {
      id: 'p2_nested_unpack',
      title: '嵌套容器与多级索引',
      stage: 'Python 容器',
      summary: '嵌套容器的逐层访问、解包与深浅拷贝。',
      content: {
        overview: '嵌套容器是把列表、元组、字典等结构组合在一起的数据形式，常见于 JSON、矩阵和配置数据。访问嵌套元素需要逐层索引，解包可以按结构拆分数据，浅拷贝与深拷贝决定了修改是否会影响原对象。',
        sections: [
          {
            heading: '嵌套结构与逐层访问',
            text: '嵌套列表用 `matrix[row][column]` 访问，嵌套字典用 `data[key][key]` 访问。混合结构可能同时包含列表和字典，访问时应按实际层级书写。层级过深时，可以先把中间结果赋给变量，避免一行中出现过多下标。',
            code: `matrix = [[1, 2, 3], [4, 5, 6]]
print(matrix[0][1])

data = {
    "users": [
        {"name": "Alice", "roles": ["admin", "editor"]},
        {"name": "Bob", "roles": ["viewer"]},
    ]
}
first = data["users"][0]
print(first["name"])
print(first["roles"][0])`
          },
          {
            heading: '嵌套解包',
            text: '解包可以嵌套，左侧的结构应与右侧一致。星号可以接收剩余元素。嵌套解包适合处理固定格式的返回值，但结构复杂时可读性会下降，此时应改用索引或命名元组。',
            code: `point = (3, 4)
x, y = point
print(x, y)

records = [("Alice", 88), ("Bob", 95)]
for name, score in records:
    print(name, score)

nested = (1, (2, 3), 4)
a, (b, c), d = nested
print(a, b, c, d)

first, *rest = [1, 2, 3, 4]
print(first, rest)`
          },
          {
            heading: '浅拷贝与深拷贝',
            text: '嵌套容器的赋值和切片只复制外层引用，内层对象仍然共享。修改内层列表或字典时，原数据也会变化。需要完全独立的副本时使用 `copy.deepcopy()`。浅拷贝适合内层对象不可变的场景，深拷贝适合嵌套可变结构。',
            code: `import copy

original = {"items": [1, 2, 3]}
shallow = original.copy()
shallow["items"].append(4)
print("original:", original)

deep = copy.deepcopy(original)
deep["items"].append(5)
print("original:", original)
print("deep:", deep)`
          },
          {
            heading: '常见错误',
            text: '嵌套访问最常见的错误是层级写错、键不存在和浅拷贝导致的数据污染。访问前应确认数据结构，必要时使用 `get()` 和类型判断。修改嵌套数据前，先确认当前对象是原数据的引用还是副本。',
            table: {
              headers: ['错误', '原因', '处理方式'],
              rows: [
                ['IndexError', '下标超出范围', '检查列表长度和索引'],
                ['KeyError', '字典中不存在该键', '使用 `get()` 或先判断 in'],
                ['TypeError', '对不可下标对象使用 []', '确认对象类型'],
                ['数据被意外修改', '浅拷贝共享内层对象', '使用 deepcopy 或避免修改内层']
              ]
            },
            code: `data = {"user": {"name": "Alice"}}
print(data.get("user", {}).get("email", "未填写"))

try:
    print(data["user"]["email"])
except KeyError as exc:
    print("KeyError:", exc)`
          }
        ],
        codeExample: `orders = [
    {"id": 1, "items": [{"name": "apple", "qty": 2}]},
    {"id": 2, "items": [{"name": "banana", "qty": 5}]},
]
for order in orders:
    total = sum(item["qty"] for item in order["items"])
    print(f"订单 {order['id']} 数量合计: {total}")`,
        takeaways: [
          '嵌套容器按层级逐层索引，复杂结构可以先取中间变量',
          '嵌套解包的左侧结构必须与右侧一致',
          '浅拷贝只复制外层，深拷贝递归复制所有层级',
          '嵌套访问要防范 `IndexError`、`KeyError` 和类型错误'
        ],
        tips: [
          '处理 JSON 风格数据时，先用 `type()` 或 `isinstance()` 确认当前层级类型。',
          '修改嵌套数据前，确认对象是原数据的引用还是副本。'
        ]
      }
    },
    {
      id: 'p2_set_deep',
      title: '集合进阶：删除、子集与推导式',
      stage: 'Python 容器',
      summary: '集合推导式、`frozenset`、哈希约束与查找性能。',
      content: {
        overview: '集合的进阶内容包括集合推导式、不可变集合 `frozenset`、哈希约束和运算性能。集合推导式用于从序列生成集合，`frozenset` 可以作为字典键或另一个集合的元素，哈希约束决定了哪些对象能放入集合。',
        sections: [
          {
            heading: '集合推导式',
            text: '集合推导式与列表推导式语法相同，只是使用花括号。结果会自动去重，顺序不保证。集合推导式适合从序列中提取满足条件的唯一值。',
            code: `numbers = [1, 2, 2, 3, 4, 4, 5]
squares = {n ** 2 for n in numbers}
print(squares)

words = ["Python", "python", "JAVA", "java"]
lower = {w.lower() for w in words}
print(lower)`
          },
          {
            heading: 'frozenset',
            text: '`frozenset` 是不可变的集合，创建后不能增删元素。它可以作为字典的键，也可以放入另一个集合。普通集合是可变对象，不能作为字典键。需要集合语义又要求可哈希时，使用 `frozenset`。',
            code: `fs = frozenset([1, 2, 3])
print(fs)

mapping = {fs: "value"}
print(mapping[fs])

nested = {frozenset([1, 2]), frozenset([3, 4])}
print(nested)

try:
    bad = {{1, 2}: "value"}
except TypeError as exc:
    print("TypeError:", exc)`
          },
          {
            heading: '哈希约束与常见错误',
            text: '集合和字典依赖哈希值定位元素，因此元素必须可哈希。整数、浮点数、字符串、元组是可哈希的；列表、字典、集合不可哈希。元组只有在其所有元素都可哈希时才能放入集合。修改可变对象的内容会改变哈希值，因此可变对象不能作为集合元素。',
            code: `print(hash("python"))
print(hash((1, 2)))

for value in ([1, 2], {"a": 1}, {1, 2}):
    try:
        hash(value)
    except TypeError:
        print(type(value).__name__, "不可哈希")`
          },
          {
            heading: '运算性能与选择',
            text: '集合的成员判断平均为 `O(1)`，比列表的 `O(n)` 快得多。集合运算的时间复杂度与元素数量相关，但通常优于嵌套循环。集合不保存顺序，需要顺序或索引时使用列表；需要键值映射时使用字典。',
            table: {
              headers: ['操作', '列表', '集合'],
              rows: [
                ['成员判断 in', '`O(n)`', '平均 `O(1)`'],
                ['去重', '需要额外逻辑', '直接转换'],
                ['按索引访问', '支持', '不支持'],
                ['保持插入顺序', '支持', '不支持']
              ]
            },
            code: `import time

data = list(range(10000))
target = 9999

start = time.perf_counter()
print(target in data)
print("列表查找耗时:", time.perf_counter() - start)

data_set = set(data)
start = time.perf_counter()
print(target in data_set)
print("集合查找耗时:", time.perf_counter() - start)`
          }
        ],
        codeExample: `visited = {"home", "about", "home", "contact"}
print("去重后的页面:", visited)
print("是否访问过 about:", "about" in visited)
print("未访问页面:", {"home", "about", "contact"} - visited)`,
        takeaways: [
          '集合推导式自动去重，顺序不保证',
          '`frozenset` 不可变，可作为字典键或集合元素',
          '集合元素必须可哈希，列表和字典不能直接放入',
          '成员判断使用集合平均为 `O(1)`，优于列表'
        ],
        tips: ['需要可哈希的集合时使用 `frozenset`。', '集合运算不会修改原集合，update 系列方法才会原位修改。']
      }
    },
    {
      id: 'p2_dict_deep',
      title: '字典进阶：setdefault、copy 与 in',
      stage: 'Python 容器',
      summary: '字典推导式、合并、嵌套访问与 `defaultdict`。',
      content: {
        overview: '字典的进阶用法包括字典推导式、合并、嵌套结构和默认值处理。推导式可以从序列生成字典；| 运算符和 `update()` 可以合并字典；嵌套字典适合表示 JSON 风格的数据；`defaultdict` 和 `Counter` 可以简化分组与计数。',
        sections: [
          {
            heading: '字典推导式',
            text: '字典推导式的基本形式是 {键表达式: 值表达式 `for` 变量 `in` 可迭代对象 `if` 条件}。它适合把两个序列组合成映射，或对现有字典进行筛选和转换。键必须唯一，重复键会保留最后一次的值。',
            code: `names = ["Alice", "Bob", "Cara"]
scores = [88, 95, 79]

mapping = {name: score for name, score in zip(names, scores)}
print(mapping)

passed = {name: score for name, score in mapping.items() if score >= 80}
print(passed)

squares = {n: n ** 2 for n in range(1, 6)}
print(squares)`
          },
          {
            heading: '字典合并',
            text: 'Python 3.9 起可以使用 | 运算符合并两个字典，右侧字典的同名键会覆盖左侧。|= 原位更新。`{**a, **b}` 是更早版本常用的写法，效果相同。`update()` 会直接修改原字典。合并时应注意键冲突的覆盖顺序。',
            code: `defaults = {"theme": "light", "font_size": 14}
user = {"font_size": 16, "lang": "zh"}

merged = defaults | user
print(merged)
print("defaults 未变:", defaults)

combined = {**defaults, **user}
print(combined)

copy = defaults.copy()
copy.update(user)
print(copy)`
          },
          {
            heading: '嵌套字典与安全访问',
            text: '嵌套字典用逐层索引访问，层级较深时容易触发 `KeyError`。可以使用 `get()` 逐层读取，或借助 `collections.defaultdict` 自动创建缺失层级。修改嵌套字典时要注意浅拷贝问题，`copy()` 只复制外层。',
            code: `data = {
    "user": {
        "name": "Alice",
        "address": {"city": "Beijing", "zip": "100000"},
    }
}
print(data["user"]["address"]["city"])
print(data.get("user", {}).get("phone", "未填写"))

from collections import defaultdict
tree = defaultdict(dict)
tree["user"]["name"] = "Bob"
print(dict(tree))`
          },
          {
            heading: 'defaultdict 与 Counter',
            text: '`defaultdict` 在访问不存在的键时自动调用工厂函数创建默认值，适合分组。`Counter` 专门用于计数，支持 `most_common()`、`update()` 和算术运算。两者都位于 `collections` 模块，能减少手写判断。',
            code: `from collections import defaultdict, Counter

groups = defaultdict(list)
for word in ["apple", "avocado", "banana"]:
    groups[word[0]].append(word)
print(dict(groups))

counter = Counter("hello")
print(counter)
print(counter.most_common(2))

counter.update("world")
print(counter)`
          }
        ],
        codeExample: `records = [
    {"name": "Alice", "score": 88},
    {"name": "Bob", "score": 95},
    {"name": "Cara", "score": 79},
]
by_name = {item["name"]: item["score"] for item in records}
print(by_name)
print("最高分:", max(by_name.values()))`,
        takeaways: [
          '字典推导式适合组合序列、筛选和转换映射',
          '| 和 |= 可以合并字典，右侧同名键覆盖左侧',
          '嵌套字典访问应使用 `get()` 或 `defaultdict` 避免 `KeyError`',
          '`Counter` 用于计数，`defaultdict` 用于分组'
        ],
        tips: ['合并配置时把默认值放在左侧、用户配置放在右侧。', '嵌套字典的 `copy()` 是浅拷贝，修改内层会影响原数据。']
      }
    },
    {
      id: 'p2_tuple_deep',
      title: '元组进阶与类型互转',
      stage: 'Python 容器',
      summary: '命名元组、字典键、参数解包与内存占用。',
      content: {
        overview: '元组的进阶用法包括命名元组、作为字典键、函数参数解包和性能取舍。命名元组让固定结构的元组拥有字段名，兼顾可读性和轻量性；可哈希元组可以作为字典的键；星号解包可以处理不定数量的返回值。',
        sections: [
          {
            heading: '命名元组',
            text: '`collections.namedtuple` 创建一个带字段名的元组子类。实例既可以用索引访问，也可以用属性访问，还支持 `_asdict()` 转换为字典。命名元组比普通类更轻量，适合表示坐标、配置项和简单的数据记录。',
            code: `from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p)
print(p.x, p.y)
print(p[0], p[1])
print(p._asdict())`
          },
          {
            heading: '元组作为字典键',
            text: '字典的键必须可哈希。元组本身可哈希，前提是其中的所有元素都可哈希。包含列表的元组不能作为键。利用这一特性，可以用元组表示多维坐标或复合主键。',
            code: `locations = {
    (39.9, 116.4): "北京",
    (31.2, 121.5): "上海",
}
print(locations[(39.9, 116.4)])

try:
    bad = {(1, [2, 3]): "value"}
except TypeError as exc:
    print("TypeError:", exc)`
          },
          {
            heading: '参数解包与返回值',
            text: '在函数调用中，星号可以把元组或列表解包为位置参数，双星号可以把字典解包为关键字参数。函数定义中的星号参数则用于收集多余的位置参数。理解这两个方向的解包，有助于阅读标准库和第三方库的接口。',
            code: `def distance(x1, y1, x2, y2):
    return ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5

start = (0, 0)
end = (3, 4)
print(distance(*start, *end))

def collect(*args, **kwargs):
    print("位置参数:", args)
    print("关键字参数:", kwargs)

collect(1, 2, 3, name="Alice", age=18)`
          },
          {
            heading: '性能与内存',
            text: '元组比列表占用更少内存，创建速度也更快。元组没有预留扩容空间，长度固定；列表会预留额外容量以支持快速追加。数据量很大且不需要修改时，元组可以降低内存占用。需要频繁增删时仍应使用列表。',
            code: `import sys

t = (1, 2, 3, 4, 5)
l = [1, 2, 3, 4, 5]
print("tuple 字节数:", sys.getsizeof(t))
print("list 字节数:", sys.getsizeof(l))
print("tuple 长度固定:", len(t))`
          }
        ],
        codeExample: `from collections import namedtuple

Record = namedtuple("Record", ["name", "score"])
records = [Record("Alice", 88), Record("Bob", 95)]
for record in records:
    print(f"{record.name}: {record.score}")`,
        takeaways: [
          '`namedtuple` 让元组拥有字段名，适合轻量数据记录',
          '元组作为字典键时，所有元素都必须可哈希',
          '星号用于位置参数解包，双星号用于关键字参数解包',
          '元组比列表更省内存，适合固定长度的数据'
        ],
        tips: [
          '命名元组适合字段固定、不需要方法的场景；需要行为时使用 `dataclass` 或普通类。',
          '用元组表示复合键时，确保每个分量都是不可变且可哈希的。'
        ]
      }
    },
    {
      id: 'p2_del_truth',
      title: 'del 语句与布尔真值',
      stage: 'Python 容器',
      summary: '`del` 语句、引用关系与对象的真值判定。',
      content: {
        overview: '`del` 语句用于删除名称绑定或容器元素，真值判定决定对象在条件语句中被视为真还是假。两者都与对象的引用和内容有关：`del` 删除的是名称，不是对象本身；真值判定依据对象的长度、数值或自定义的 `__bool__` 方法。',
        sections: [
          {
            heading: 'del 语句',
            text: '`del` 可以删除变量名、列表元素、字典键和切片。删除名称后，该名称不再存在，再次访问会触发 `NameError`；删除容器元素会直接修改容器。`del` 不会立即释放对象内存，对象没有任何引用后才由垃圾回收处理。',
            code: `value = 10
del value
try:
    print(value)
except NameError:
    print("value 已删除")

numbers = [1, 2, 3, 4, 5]
del numbers[1]
print(numbers)
del numbers[1:3]
print(numbers)

data = {"a": 1, "b": 2}
del data["a"]
print(data)`
          },
          {
            heading: '真值判定',
            text: '在 `if`、`while` 和逻辑运算中，对象会被转换为布尔值。`None`、`False`、数值零、空字符串、空列表、空元组、空字典和空集合都判定为 `False`，其余对象判定为 `True`。自定义类可以通过 `__bool__` 或 `__len__` 控制真值。',
            table: {
              headers: ['对象', '`bool()`', '说明'],
              rows: [
                ['None', 'False', '空值'],
                ['0、0.0', 'False', '数值零'],
                ['""', 'False', '空字符串'],
                ['[]、()、{}、`set()`', 'False', '空容器'],
                ['"0"', 'True', '非空字符串'],
                ['[0]', 'True', '包含元素的列表']
              ]
            },
            code: `values = [None, 0, "", [], {}, set(), "0", [0], -1]
for value in values:
    print(f"{repr(value):<8} -> {bool(value)}")`
          },
          {
            heading: 'del 与真值的常见组合',
            text: '删除字典键前先用 `in` 判断可以避免 `KeyError`；删除列表元素前确认索引范围可以避免 `IndexError`。条件判断中直接使用容器本身，比比较长度更简洁。需要区分 `None` 与空容器时，使用 `is None` 单独判断。',
            code: `data = {"name": "Alice"}
if "email" in data:
    del data["email"]
print(data)

items = []
if not items:
    print("列表为空")

value = None
if value is None:
    print("value 是 None")
elif not value:
    print("value 为假值但不是 None")`
          },
          {
            heading: '引用与对象生命周期',
            text: '多个名称可以引用同一个对象，删除其中一个名称不会影响其他名称。容器中的元素也是引用，删除容器元素只是移除该引用。理解引用关系可以避免误以为 `del` 会立即销毁对象。',
            code: `a = [1, 2, 3]
b = a
del a
print("b 仍然可用:", b)

items = [[1, 2], [3, 4]]
inner = items[0]
del items[0]
print("inner 仍然可用:", inner)
print("items:", items)`
          }
        ],
        codeExample: `inventory = {"apple": 3, "banana": 0, "orange": 5}
for name in list(inventory):
    if not inventory[name]:
        del inventory[name]
print(inventory)`,
        takeaways: [
          '`del` 删除名称绑定或容器元素，不保证立即释放对象',
          '空值、零值和空容器判定为 `False`',
          '条件判断直接使用容器本身，比比较长度更简洁',
          '区分 `None` 与空容器时使用 `is None`'
        ],
        tips: [
          '遍历字典并删除键时，先复制键列表或使用字典推导式生成新字典。',
          '`del` 列表切片会直接修改原列表，操作前确认是否需要保留原数据。'
        ]
      }
    }
  ]
};

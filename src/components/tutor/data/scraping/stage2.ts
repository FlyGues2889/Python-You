import { TutorialStage } from '../../tutorialData';

// 爬虫和数据分析系列 · 阶段二：网络与网页基础
export const spStage2: TutorialStage = {
  id: 'sp_stage2',
  title: '网络与网页基础',
  icon: 'travel_explore',
  topics: [
    {
      id: 'sp_http',
      title: 'HTTP 请求与响应',
      stage: '爬虫和数据分析 > 网络与网页',
      summary: '浏览器和服务器之间一问一答：客户端发送请求，服务器返回响应。爬虫就是自动完成这件事。',
      content: {
        overview: '打开网页时，浏览器向服务器发送一个请求（Request），服务器处理后返回一个响应（Response）。爬虫的原理就在这个「一问一答」上：用程序代替浏览器自动发送请求、接收返回内容。',
        sections: [
          { heading: '请求里有什么', text: 'HTTP 请求由请求方法、URL 和请求头等部分组成。\n\n一个 HTTP 请求主要包含：\n• 请求方法：GET（获取数据，最常见）、POST（提交数据）。\n• 网址 URL：要访问哪个页面。\n• 请求头（Headers）：声明客户端身份、可接受的响应格式等信息。\n爬虫发出的请求和浏览器几乎一样，只是用代码自动完成。',
            callouts: [
              { variant: 'primary', label: '核心概念', content: '爬虫和浏览器发的是同一种请求，区别只在频率和目的；服务器分不清对方是人是程序，所以才需要反爬机制。' }
            ],
            table: {
              headers: ['组成部分', '作用', '示例'],
              rows: [
                ['请求方法', '告诉服务器要做什么', 'GET 获取页面，POST 提交表单'],
                ['URL', '要访问的地址', 'https://example.com/users'],
                ['请求头', '声明身份与格式', 'User-Agent 标识浏览器'],
                ['响应状态码', '表示成功与否', '200 成功，404 页面不存在，403 被拒绝']
              ]
            }
          },
          {
            heading: '发起一次真实请求',
            text: '`requests.get(url)` 发出 GET 请求，返回的响应对象带状态码、响应头和正文。下面的例子请求 GitHub 的公开接口，返回一句纯文本。',
            code: `import requests\n\nresp = requests.get("https://api.github.com/zen", timeout=10)\nprint("状态码:", resp.status_code)\nprint("内容类型:", resp.headers["Content-Type"])\nprint("响应内容:", resp.text)`,
            callouts: [
              { variant: 'secondary', label: '补充说明', content: '真实响应远不止这些字段，还含响应头、编码、cookies 等；`requests` 把它们封装成 Response 对象，按属性读取。' }
            ]
          },
          {
            heading: '常见状态码',
            text: '服务器返回的三位数字表示处理结果：\n• 200：成功\n• 404：要访问的页面不存在\n• 403：没有权限（被网站拒绝）\n• 500：服务器内部出错\n爬虫遇到 403/404 就要处理，不能盲目继续抓。',
            code: `import requests\n\nfor url in ("https://api.github.com/zen", "https://api.github.com/no-such-path"):\n    resp = requests.get(url, timeout=10)\n    print(resp.status_code, url)`,
            callouts: [
              { variant: 'error', label: '常见错误', content: '遇到 403 多半是被反爬识别，试试加 User-Agent 伪装成浏览器；遇到 404 说明网址或路径变了，别重试。' }
            ]
          },
        ],
        codeExample: `import requests\n\nresp = requests.get("https://api.github.com/zen", timeout=10)\nprint("状态:", resp.status_code)\nprint("内容:", resp.text)`,
        takeaways: [
          'HTTP 是请求-响应模式：客户端发请求，服务器返回响应',
          '请求含方法（`GET/POST`）、URL、请求头',
          '响应含状态码和内容体',
          '200 成功、404 页面不存在、403 无权限、500 服务器错误'
        ],
        tips: [
          '`requests` 需要联网，首次运行会提示安装。',
          '写爬虫时先打印状态码，确认是 200 再解析内容。'
        ]
      }
    },
    {
      id: 'sp_html',
      title: '网页的 HTML 结构',
      stage: '爬虫和数据分析 > 网络与网页',
      summary: '网页内容写在 HTML 标签里，爬虫要做的就是从这些标签中把数据挑出来。',
      content: {
        overview: '浏览器显示的网页，本质是一份用 HTML 标签组织的纯文本。标题在 <h1> 标签里、表格在 <table> 里、链接在 <a> 里。爬虫的第二步，就是下载 HTML 后从中提取需要的数据。',
        sections: [
          { heading: '常用 HTML 标签', text: 'HTML 用标签组织内容：标题在 <h1> 里、正文在 <p> 里、表格在 <table> 里。爬虫需要按标签定位并提取文字。\n\n不需要记住所有标签，掌握几个高频标签即可：',
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '浏览器里按 F12 打开开发者工具，Elements 面板能直接在页面上点选元素并高亮对应标签，比看源代码快得多。' }
            ],
            table: {
              headers: ['标签', '含义', '示例内容'],
              rows: [
                ['<h1>~<h6>', '各级标题', '<h1>奶茶价格榜</h1>'],
                ['<p>', '段落正文', '<p>苹果 5 元</p>'],
                ['`<a href="">`', '链接', '`<a href="/shop">进店</a>`'],
                ['<table>', '表格', '内含 <tr> 行、<td> 单元格'],
                ['<div>', '区块容器', '用来划分页面区域'],
                ['<ul>/<li>', '无序列表/列表项', '<li>苹果</li>']
              ]
            }
          },
          {
            heading: '一段真实网页长这样',
            text: '下面是一段简化的 HTML，注意数据「苹果 5 元」就藏在 <td> 标签之间：',
            code: `html = """\n<table>\n  <tr><td>苹果</td><td>5</td></tr>\n  <tr><td>香蕉</td><td>3</td></tr>\n</table>\n"""\n# 数一下里面有几个 <tr>（即几行数据）\nprint("数据行数:", html.count("<tr>"))\nprint("文本内容预览:")\nprint(html.strip())`,
            callouts: [
              { variant: 'secondary', label: '补充说明', content: '真实网页的标签会多层嵌套，还有 `class`、`id` 等属性；靠字符串 `count` 只能数最外层，复杂结构要用解析库。' }
            ]
          },
        ],
        codeExample: `html = "<ul><li>铅笔</li><li>笔记本</li><li>钢笔</li></ul>"\nprint("列表项数量:", html.count("<li>"))\nprint("HTML 原文:")\nprint(html)`,
        takeaways: [
          '网页本质是 HTML 标签构成的纯文本',
          '常见标签：h1 标题、p 段落、a 链接、`table/tr/td` 表格、li 列表项',
          '爬虫下载 HTML 后要从中定位并提取目标数据',
          'BeautifulSoup 是常用的 HTML 解析库'
        ],
        tips: [
          '在浏览器网页上右键选「查看网页源代码」就能看到原始 HTML。',
          '不用背全部标签，认识高频的几个即可，解析时查文档。'
        ]
      }
    },
    {
      id: 'sp_requests',
      title: '用 requests 抓取网页',
      stage: '爬虫和数据分析 > 网络与网页',
      summary: '`requests` 是 Python 最常用的网页抓取库，三行代码就能拿到网页内容。',
      content: {
        overview: '上一节已经用 `requests` 发过真实请求。它把发请求、收响应简化成几行代码：`resp.status_code` 是状态码，`resp.text` 是正文，`resp.json()` 直接把 JSON 响应转成字典。',
        sections: [
          { heading: '基本用法', text: '`requests.get()` 向指定 URL 发送 GET 请求，并返回服务器响应。拿到 `resp.text` 后可以交给 BeautifulSoup 解析。',
            code: `import requests\n\nresp = requests.get("https://api.github.com/zen", timeout=10)\nprint(resp.status_code)\nprint(resp.text[:200])`,
            callouts: [
              { variant: 'error', label: '注意', content: '`resp.text` 的编码由 `requests` 自动猜测，中文网页可能乱码；遇到时手动设 `resp.encoding = "utf-8"` 再取 `text`。' }
            ]
          },
          {
            heading: '常用参数',
            text: '实际抓取时常用：\n• params：URL 后面的查询参数，如搜索关键词。\n• headers：伪装请求头，带上浏览器标识。\n• timeout：超时秒数，避免一直干等。\n抓到内容后要判断状态码是 200 再继续。',
            callouts: [
              { variant: 'tertiary', label: '最佳实践', content: '不带 User-Agent 的请求很容易被拒，复制一段真实浏览器的 UA 字符串放进 headers 即可绕过基础反爬。' }
            ],
            table: {
              headers: ['操作', '写法', '作用'],
              rows: [
                ['GET 请求', '`requests.get(url)`', '获取网页内容'],
                ['带参数', '`requests.get(url, params={"q":"python"})`', '在 URL 后附加查询参数'],
                ['请求头', '`requests.get(url, headers={"User-Agent":"..."})`', '标识客户端身份'],
                ['超时', '`requests.get(url, timeout=10)`', '超过 10 秒报错，避免卡死'],
                ['查看内容', '`resp.text`', '拿到 HTML 文本'],
                ['JSON 接口', '`resp.json()`', '把返回的 JSON 转成字典']
              ]
            }
          },
        ],
        codeExample: `import requests\n\nresp = requests.get("https://api.github.com/zen", timeout=10)\nprint("状态码:", resp.status_code)\nprint("内容长度:", len(resp.text))`,
        takeaways: [
          '`requests.get(url)` 发送 GET 请求并拿回响应',
          '`resp.status_code` 判断成功与否，`resp.text` 是正文',
          '`params/headers/timeout` 是常用参数',
          '`resp.json()` 把 JSON 响应直接转成字典'
        ],
        tips: [
          '请求一定加 timeout，否则网络出问题时程序会无限等待。',
          '公开接口通常不需要登录；需要令牌的接口加 `Authorization` 请求头。'
        ]
      }
    },
    {
      id: 'sp_parse',
      title: '从网页中提取数据',
      stage: '爬虫和数据分析 > 网络与网页',
      summary: '拿到 HTML 后用选择器定位标签、提取文字，常用 BeautifulSoup。',
      content: {
        overview: '抓到网页 HTML 后，下一步是从一大堆标签里挑出想要的数据。手工用字符串查找很麻烦，常用 BeautifulSoup 这类库定位元素。这一节用一段 HTML 字符串练习提取。',
        sections: [
          { heading: '提取思路', text: '面对一整页 HTML，提取数据通常分三步：定位目标标签、遍历标签取出文字、整理成结构化数据。\n\n具体步骤：\n1. 把 HTML 文本交给解析器（BeautifulSoup）。\n2. 用选择器找到目标标签（如所有 <tr>）。\n3. 遍历取出每个标签的文字，拼成列表或字典。',
            code: `from bs4 import BeautifulSoup\n\nhtml = "<tr><td>苹果</td><td>5</td></tr><tr><td>香蕉</td><td>3</td></tr>"\nsoup = BeautifulSoup(html, "html.parser")\n\nfor tr in soup.find_all("tr"):\n    print([td.get_text() for td in tr.find_all("td")])`,
            callouts: [
              { variant: 'primary', label: '核心概念', content: '提取三步走：解析 HTML → 定位目标标签 → 遍历取文字；换什么库思路都一样。' }
            ]
          },
          {
            heading: '按 class 与 id 定位',
            text: '真实网页的标签会带 `class`、`id` 属性，按属性定位比按标签名精准。`find_all("div", class_="item")` 找同类元素，`find(id="main")` 找唯一元素。',
            code: `from bs4 import BeautifulSoup\n\nhtml = """\n<div class="item" id="first"><h2>苹果</h2><span class="price">5</span></div>\n<div class="item"><h2>香蕉</h2><span class="price">3</span></div>\n"""\nsoup = BeautifulSoup(html, "html.parser")\n\nprint("标题:", soup.find(id="first").h2.get_text())\nfor item in soup.find_all("div", class_="item"):\n    print(item.h2.get_text(), item.span.get_text())`,
            callouts: [
              { variant: 'tertiary', label: '小技巧', content: '按 `class` 定位用 `soup.find_all("div", class_="item")`；按 `id` 用 `soup.find(id="main")`，比纯标签名精准得多。' }
            ]
          },
        ],
        codeExample: `from bs4 import BeautifulSoup\n\nhtml = "<li>铅笔</li><li>笔记本</li><li>钢笔</li>"\nsoup = BeautifulSoup(html, "html.parser")\nitems = [li.get_text() for li in soup.find_all("li")]\n\nprint("共", len(items), "项:")\nfor item in items:\n    print(item)`,
        takeaways: [
          '提取数据：解析 HTML → 定位目标标签 → 遍历取文字',
          'BeautifulSoup 的 `find_all("标签")` 找到所有指定标签',
          '每个标签的 `.get_text()` 取出其中的纯文字',
          '按 `class` / `id` 定位比纯标签名更精准'
        ],
        tips: [
          '标签嵌套复杂时用 BeautifulSoup，不要用手写字符串切割。',
          '提取后的数据往往还要清洗：去空格、转数字、处理缺失。'
        ]
      }
    },
    {
      id: 'sp_ethics',
      title: '爬虫礼貌与合规',
      stage: '爬虫和数据分析 > 网络与网页',
      summary: '爬虫不能想抓就抓：要尊重网站负担、遵守规则，否则可能违法或被封。',
      content: {
        overview: '写爬虫不只是技术问题。请求太频繁会把对方服务器搞垮，抓取受保护的数据可能违法。下面讲爬虫的底线，做一个「有礼貌」的爬虫。',
        sections: [
          { heading: '几条基本底线', text: '抓取公开数据也需要遵守基本规则：控制速度、遵守网站约定、不碰隐私数据。\n\n1. 控制频率：两次请求之间 sleep 一会儿，别并发几十个请求把服务器压垮。\n2. 遵守 robots 协议：网站根目录的 `robots.txt` 会说明哪些路径不允许抓取。\n3. 不碰隐私数据：个人手机号、身份证、住址等不能抓。\n4. 不绕过登录和付费：需要登录或付费才能看的内容，不要用技术手段绕过。\n5. 注明来源：公开发布抓取的数据时说明出处。',
            callouts: [
              { variant: 'error', label: '注意事项', content: '抓取个人手机号、身份证、住址等可能触犯《个人信息保护法》；即便数据公开可见，批量抓取个人信息仍属违法。' }
            ],
            table: {
              headers: ['做法', '是否合适', '原因'],
              rows: [
                ['每秒请求一次并加间隔', '合适', '不给服务器造成压力'],
                ['一秒发 100 个请求', '不合适', '可能压垮对方服务'],
                ['抓取公开商品价格做分析', '一般合适', '公开信息、非个人隐私'],
                ['抓取用户手机号通讯录', '违法', '侵犯个人信息'],
                ['绕过付费墙看文章', '不合适', '违反服务条款']
              ]
            }
          },
        ],
        codeExample: `import time\nimport requests\n\nurls = [\n    "https://api.github.com/zen",\n    "https://api.github.com/repos/python/cpython",\n    "https://api.github.com/repos/python/cpython/languages",\n]\nfor url in urls:\n    resp = requests.get(url, timeout=10)\n    print(resp.status_code, url)\n    time.sleep(1)   # 每次请求后等 1 秒，减轻服务器压力`,
        takeaways: [
          '控制请求频率，两次之间加延时，别压垮服务器',
          '遵守网站 `robots.txt` 的抓取约定',
          '不抓取个人隐私数据，不绕过登录和付费墙',
          '公开发布数据时注明来源'
        ],
        tips: [
          '`time.sleep(1)` 是最简单的礼貌做法，实际可根据网站承受力调整。',
          '拿不准能不能抓时，优先看网站的服务条款和 `robots.txt`。'
        ]
      }
    }
  ]
};

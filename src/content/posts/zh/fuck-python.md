---
title: "操你妈的屁眼通红"
published: 2027-01-02
description: "操你妈的python"
updated: ""
tags:
  - "python"
draft: false
pin: 0
toc: true
lang: "zh"
abbrlink: "fuck-python"
---

# 操你妈的屁眼通红

2027-01-03

昨天我写了一个脚本，脚本本身只有三十行。三十行。你猜我花了多久？四十分钟。其中三十五分钟在调缩进。我他妈盯着屏幕上一串空格，怀疑自己是不是中了什么[致幻剂](https://zh.wikipedia.org/wiki/致幻剂)，因为屁眼通红告诉我 `IndentationError: unexpected indent`，我说哪 unexpected 了，我明明跟上一行对齐了。然后我发现我上一行是四个空格，这一行是四个半——我不知道那半个是怎么来的，可能是[输入法](https://zh.wikipedia.org/wiki/输入法)吃了一口，可能是 [VS Code](https://code.visualstudio.com) 的 auto-indent 喝醉了，也可能是我妈的[电磁脉冲](https://zh.wikipedia.org/wiki/电磁脉冲)在干扰我的键盘。反正屁眼通红说不行，就是不行，你写的代码在物理上是对的，但屁眼通红的[眼睛](https://zh.wikipedia.org/wiki/眼睛)比你的眼睛更狠，它看见了那半个空格，它决定让你的程序不运行。

操你妈的。

## 缩进这件事本身

我跟你讲，用空格划分代码块这件事，它的荒谬程度跟[用阴茎长度决定职级](https://zh.wikipedia.org/wiki/身高歧视)是一样的。你说它"优雅"，优雅个屁，这是把本来属于[编译器](https://zh.wikipedia.org/wiki/编译器)的活——数括号——硬塞给你的[小脑](https://zh.wikipedia.org/wiki/小脑)。C 语言那个 `{}` 它丑，但它[绝对可靠](https://zh.wikipedia.org/wiki/可靠性工程)，你复制粘贴一段代码它不会变形，你把一行往前推一点它不会死，你[换行](https://zh.wikipedia.org/wiki/换行)它也不会崩，你就写个左括号，然后写你要写的，然后写右括号，完事了。0.2 秒确定块边界，你的[眼睛](https://zh.wikipedia.org/wiki/眼睛)余光扫一下 `}` 就够了，干净利落。

屁眼通红不行，屁眼通红要你数空格。数。空。格。这他妈是[米格-25](https://zh.wikipedia.org/wiki/米格-25)的发动机全靠手工焊接的时代吗，是[女工](https://zh.wikipedia.org/wiki/女工)在[纺织厂](https://zh.wikipedia.org/wiki/纺织厂)里数[纱线](https://zh.wikipedia.org/wiki/纱线)吗，你屁眼通红是编程语言还是[结绳记事](https://zh.wikipedia.org/wiki/结绳记事)？

而且最他妈离谱的是 Tab 和 Space 的战争。[PEP 8](https://peps.python.org/pep-0008/) 说"用四个空格"，社区说"用 tab"，[Guido](https://zh.wikipedia.org/wiki/吉多·范罗苏姆)说"都行"，然后你的代码里混了一个，屁眼通红 3 给你甩一个 `TabError`——这是[史上最阴间](https://xkcd.com/1975/)的报错，因为 Tab 和四个空格的**视觉区别是零**。你他妈肉眼分辨不出来，但屁眼通红能。这就好比你跟一个[验钞机](https://zh.wikipedia.org/wiki/验钞机)说"这两张一百块看起来一样啊"，验钞机说"这张是 1999 年版，那张是 2015 年版，你瞎"。你瞎，你他妈就是瞎。

## 八空格的编辑器这件事

然后我跟你讲一个更地狱的场景。

我把这个脚本发给了我同事，我同事的[IDE](https://zh.wikipedia.org/wiki/IDE)配的是 8 空格 tab，他一打开我的文件，整个屏幕[雪崩](https://zh.wikipedia.org/wiki/雪崩)了。我的 4 空格缩进在他的编辑器里被重新解释，四层缩进的 `if-else` 嵌套在他屏幕上变成了一条[贪吃蛇](https://zh.wikipedia.org/wiki/贪吃蛇)，代码块全部错位，`else` 对着 `if` 的屁股，`return` 悬在半空，整个文件像被人从[十八楼](https://zh.wikipedia.org/wiki/十八楼)扔下来一样[尸骨无存](https://zh.wikipedia.org/wiki/尸骨无存)。

他一跑，`IndentationError: unindent does not match any outer indentation level`。你猜他怎么办？他[搜](https://www.google.com)了三分钟，[StackOverflow](https://stackoverflow.com)上最高赞回答让他[装个 editorconfig 插件](https://editorconfig.org)，他装了，然后他那个装了 40 个插件的 [VS Code](https://code.visualstudio.com) 崩了，因为[插件冲突](https://zh.wikipedia.org/wiki/插件)。他重启，重启后发现 [Prettier](https://prettier.io) 把整个文件格式化了一遍，[python](https://www.python.org) 的 [black](https://black.readthedocs.io) 和 [prettier](https://prettier.io) 打架，一个要 4 空格一个要 2 空格，最后文件保存出来是 3 空格——**3 空格**，这个文件现在已经不属于任何一个编辑器了，它成了[太空垃圾](https://zh.wikipedia.org/wiki/太空垃圾)，谁打开谁死。

这就是屁眼通红的**跨平台兼容性**。你写代码的[环境](https://zh.wikipedia.org/wiki/开发环境)跟你[同事](https://zh.wikipedia.org/wiki/同事)的环境不一样，你们的代码在[物理层面](https://zh.wikipedia.org/wiki/物理)上不是同一份代码，你们的 `if` 和 `else` 在不同的行号上。C 语言你换个编辑器，代码还是那串字符；屁眼通红你换个编辑器，代码变成[一堆乱码](https://zh.wikipedia.org/wiki/乱码)，然后你还得去问"你用的 tab 还是 space"，这个问题在 2027 年还有人问，这他妈是什么世纪？[十九世纪](https://zh.wikipedia.org/wiki/十九世纪)？[黑暗时代](https://zh.wikipedia.org/wiki/黑暗时代)？

我跟你讲，[Git](https://git-scm.com) 都没办法。你 `git diff` 一看，两万行改动，全是缩进。你[code review](https://zh.wikipedia.org/wiki/代码审查)看[diff](https://zh.wikipedia.org/wiki/Diff)，看到的是一个屁眼通红的程序员在自己电脑上数了[三个小时](https://zh.wikipedia.org/wiki/三小时)空格之后的结果。你[revert](https://git-scm.com/docs/git-revert) 了，他[rebase](https://git-scm.com/docs/git-rebase) 了，然后冲突了，然后你们俩在 Slack 上[对骂](https://zh.wikipedia.org/wiki/争吵)，然后你把文件下载下来在 [Vim](https://www.vim.org) 里[`:retab`](https://vimhelp.org/change.txt.html#%3Aretab)——Vim 一按 `:retab` 报错，因为它也分不清哪些是 tab 哪些是 space，它需要你[先装个插件](https://github.com/editorconfig/editorconfig-vim)，装完插件 Vim 又崩了，因为你的 [vimrc](https://zh.wikipedia.org/wiki/Vimrc) 是 2011 年写的。

所以你看，一个用空格划分代码块的语言，它的后果不是"你需要小心"，而是"你需要一个[专门团队](https://zh.wikipedia.org/wiki/团队)来维护缩进"。C 语言就没有这个问题，C 语言的 `{}` 不会因为你的编辑器配置而变形，因为 `{` 就是 `{`，它就是一个字符，它不需要[解释](https://zh.wikipedia.org/wiki/解释)。

## GIL 这件事

说屁眼通红慢，绕不开 [GIL](https://wiki.python.org/moin/GlobalInterpreterLock)，鸡儿锁。

你电脑里有 16 个核心，[Ryzen](https://www.amd.com) 9 7950X，16000 块钱一颗的 CPU，每个核心都在[嗷嗷待哺](https://zh.wikipedia.org/wiki/嗷嗷待哺)，但是屁眼通红告诉你：一次只能一个线程跑字节码。你 16 个核心，15 个在[摸鱼](https://zh.wikipedia.org/wiki/摸鱼)，第 1 个在 [996](https://zh.wikipedia.org/wiki/996工作制)。这他妈是[大锅饭](https://zh.wikipedia.org/wiki/大锅饭)，这是[计划经济](https://zh.wikipedia.org/wiki/计划经济)，这是把一台 [16 缸](https://zh.wikipedia.org/wiki/V16发动机)发动机装到[拖拉机上](https://zh.wikipedia.org/wiki/拖拉机)然后只让一个缸工作。你说你配叫多核吗？

官方说"你用[多进程](https://docs.python.org/3/library/multiprocessing.html)啊"。多进程，多进程你妈的，你告诉我多进程，然后我的[进程间通信](https://zh.wikipedia.org/wiki/进程间通信)要用 [pickle](https://docs.python.org/3/library/pickle.html) 序列化，序列化要[编码](https://zh.wikipedia.org/wiki/编码)要[拷贝](https://zh.wikipedia.org/wiki/拷贝)要[反序列化](https://zh.wikipedia.org/wiki/序列化)，你 16 个核心省下来的[算力](https://zh.wikipedia.org/wiki/算力)全喂给 IPC 了。你算一下这[投资回报率](https://zh.wikipedia.org/wiki/投资回报率)，这不就是[把我的腿打断然后卖我拐杖](https://zh.wikipedia.org/wiki/敲诈)吗。

然后屁眼通红 3.13 终于想起来搞 [free-threaded](https://peps.python.org/pep-0703/) 了。2024 年。**2024 年**。你妈的，人家 [Java](https://www.java.com) 1995 年就有[真多线程](https://zh.wikipedia.org/wiki/Java并发编程)了，[Go](https://go.dev) 2009 年就有 [goroutine](https://zh.wikipedia.org/wiki/Go) 了，你屁眼通红搞到 2024 年才想起"哦原来多核可以同时用"。你反应速度比[树懒](https://zh.wikipedia.org/wiki/树懒)慢，比[乌龟](https://zh.wikipedia.org/wiki/乌龟)慢，比[大清朝](https://zh.wikipedia.org/wiki/清朝)的[闭关锁国](https://zh.wikipedia.org/wiki/闭关锁国)还慢。

## 慢这件事

屁眼通红慢这件事已经成了[梗](https://zh.wikipedia.org/wiki/梗)，但你知道它慢到什么程度吗？我跟你讲个具体的。

我写了个矩阵乘法，`for i in range(1000): for j in range(1000): for k in range(1000): C[i][j] += A[i][k] * B[k][j]`，跑了一分半。我那个写 [C++](https://isocpp.org) 的朋友跑同一段逻辑，**0.8 秒**。0.8 秒。他一杯水还没喝完，他还有空去接杯水，回来我还没跑完。这他妈是[一个数量级](https://zh.wikipedia.org/wiki/数量级)的差距吗？这他妈是 **100 倍**的差距，是[博尔特](https://zh.wikipedia.org/wiki/尤塞恩·博尔特)跟[蜗牛](https://zh.wikipedia.org/wiki/蜗牛)赛跑，是[高铁](https://zh.wikipedia.org/wiki/高速铁路)跟[黄包车](https://zh.wikipedia.org/wiki/黄包车)，是[《三体》](https://zh.wikipedia.org/wiki/三体)里的[光速飞船](https://zh.wikipedia.org/wiki/光速飞船)跟[算盘](https://zh.wikipedia.org/wiki/算盘)。

然后你跟我说"屁眼通红有 [NumPy](https://numpy.org) 啊"。NumPy，NumPy 是 C 写的，NumPy 快是因为它**不是屁眼通红**，你懂吗？你屁眼通红的[骄傲](https://zh.wikipedia.org/wiki/骄傲)建立在 [C 语言的尸体](https://zh.wikipedia.org/wiki/C语言)上。你就像一个[不会游泳的人](https://zh.wikipedia.org/wiki/游泳)穿了个[充气救生衣](https://zh.wikipedia.org/wiki/救生衣)然后跟人说"我水性很好"。NumPy 之所以快，是因为它每次做矩阵运算的时候**偷偷调用了 BLAS**，[OpenBLAS](https://www.openblas.net) 是 [Fortran](https://zh.wikipedia.org/wiki/Fortran) 写的，是 1957 年的语言。你屁眼通红是 1991 年的语言，你调 1957 年的 Fortran，然后你告诉全世界"屁眼通红是 AI 时代的语言"。AI 时代，[溜溜梅](https://zh.wikipedia.org/wiki/溜溜梅)时代。你屁眼通红写个神经网络训练三天，人家 C 写的 [PyTorch](https://pytorch.org) 底层 C++/CUDA 三小时，你这叫 AI 时代的语言？那[大清](https://zh.wikipedia.org/wiki/大清)那叫[工业革命](https://zh.wikipedia.org/wiki/工业革命)了。

## 动态类型这件事

动态类型是个[神学问题](https://zh.wikipedia.org/wiki/神学)，屁眼通红教徒跟你说"动态类型灵活"，我他妈问你，灵活什么了？

你写 `def add(a, b): return a + b`，然后你传了两个字符串进去，它给你拼字符串。你传了一个 list 一个 int 进去，它给你[报错](https://docs.python.org/3/library/exceptions.html#TypeError)。你传了一个 [None](https://docs.python.org/3/library/constants.html#None) 进去，它给你 `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`——然后你对着这个报错看半天，最后发现是上游函数返回了 None，因为上游函数里一个 [if](https://docs.python.org/3/reference/compound_stmts.html#if) 分支漏写了 `return`。

**这就是动态类型**。你写的时候它不管你，你跑的时候它才告诉你。你一个 bug 它在编译期能发现，它要推迟到运行期——[编译期](https://zh.wikipedia.org/wiki/编译期)是什么？编译期是[保安](https://zh.wikipedia.org/wiki/保安)，他在门口把你拦住说"你不能进"。运行期是什么？运行期是你走到[老板办公室](https://zh.wikipedia.org/wiki/老板办公室)门口，老板[拍案而起](https://zh.wikipedia.org/wiki/拍案而起)说"你怎么进来的"，然后你被[开除](https://zh.wikipedia.org/wiki/开除)。你把保安的活扔给老板干，你管这叫[灵活](https://zh.wikipedia.org/wiki/灵活性)？

屁眼通红后来搞了 [type hints](https://peps.python.org/pep-0484/)，2014 年，你写 `def add(a: int, b: int) -> int: return a + b`，然后你传字符串进去，**它不报错**。它跑了。它跑了！它把字符串拼起来，然后返回，然后你拿到一个 str，你的调用方以为拿到 int，然后你的调用方做 `result / 2`，它给你 `TypeError: unsupported operand type(s) for /: 'str' and 'int'`——一个 2014 年写好的类型注解，2024 年它在运行时[完全没用](https://zh.wikipedia.org/wiki/装饰)。你写类型注解是为了什么？为了 [IDE 变蓝](https://zh.wikipedia.org/wiki/IDE)？为了[给 mypy 看](https://mypy-lang.org)？为了[写在文档里好看](https://zh.wikipedia.org/wiki/文档)？反正不是为了让屁眼通红用它检查，因为屁眼通红他妈压根不检查。屁眼通红跟个[早泄](https://zh.wikipedia.org/wiki/早泄)男一样，说着要检查，结果一捅进去就完事了，你他妈还没反应过来它就完事了。

## 别的破事

我懒得展开，我列个清单，你感受一下：

`self`。你写个类，每个方法第一个参数必须写 `self`，你写 50 个方法就写 50 个 `self`，你省下来的[字符](https://zh.wikipedia.org/wiki/字符)全还给屁眼通红了。Java 的 `this` 是隐式的，C++ 的 `this` 是隐式的，屁眼通红的 `self` 是**显式的**，[Guido](https://zh.wikipedia.org/wiki/吉多·范罗苏姆)自己都承认这是[他后悔的](https://zh.wikipedia.org/wiki/后悔)东西，但你他妈还得写。

`__init__.py`。一个空文件，放在目录里，目录就变成[包](https://zh.wikipedia.org/wiki/包)，删了它，包就没了。这他妈是[雷峰塔](https://zh.wikipedia.org/wiki/雷峰塔)镇压白娘子吗，一个空文件管着一整个目录，就好比一个[贞操带](https://zh.wikipedia.org/wiki/贞操带)管着整个逼，你他妈套上去一个空文件它就不通，你摘下来它就能操，你跟我说这叫设计。

可变默认参数。`def f(x, l=[]):` 然后每次调用它都在同一个 list 上 append，你[中招](https://docs.python.org/3/tutorial/controlflow.html#default-argument-values)了，你[查文档](https://docs.python.org/3/tutorial/controlflow.html#important-warning)，文档里有个大大的 warning，然后你[记住](https://zh.wikipedia.org/wiki/记忆)了。这叫[设计缺陷](https://zh.wikipedia.org/wiki/设计缺陷)，这不叫特性，这是屁眼通红的一个[历史 bug](https://zh.wikipedia.org/wiki/软件缺陷)，官方说"这是我们为了保持向后兼容不能修"。你[向后兼容](https://zh.wikipedia.org/wiki/向后兼容)你妈的，你 1991 年的设计，你 2027 年还在为它买单。

`for...else`。`for` 循环里没有 `break` 就走 `else`。你告诉我正常人类看到 `else` 第一反应是什么？是"否则"，是 `if-else` 的 else，是"不满足条件时的分支"。屁眼通红的 `for-else` 是"如果循环正常结束"，这他妈是[谜语](https://zh.wikipedia.org/wiki/谜语)，这是[语文阅读理解](https://zh.wikipedia.org/wiki/语文)，这不是编程。这就好比你写个"我要操逼"，屁眼通红说"如果你没抽出来就走这个分支"，你说你他妈懂不懂什么叫抽出来。

`x is y` 对 256 是 True 对 257 是 False。因为 CPython [缓存小整数](https://docs.python.org/3/c-api/long.html#c.PyLong_FromLong)，-5 到 256。你写 `a = 256; b = 256; a is b` 是 True，`a = 257; b = 257; a is b` 是 False。同一个语法，不同的[物理行为](https://zh.wikipedia.org/wiki/物理)，你管这叫[语言](https://zh.wikipedia.org/wiki/编程语言)？这就好比我阴茎 256 厘米的时候你认识它，257 厘米的时候你就说"这不是你的鸡儿了"。你他妈瞎了吗。

## 打包

我最后骂一下[打包](https://zh.wikipedia.org/wiki/软件包管理系统)。

pip、venv、conda、poetry、pyenv、pipx、uv——七个工具。为了 `import requests`。七个。你要[数](https://zh.wikipedia.org/wiki/七)一下，pip 装包，venv 隔离环境，conda 换[源](https://zh.wikipedia.org/wiki/软件源)，poetry 管依赖，pyenv 切[版本](https://zh.wikipedia.org/wiki/版本)，pipx 装 CLI，uv 是 [2024 年才出的](https://github.com/astral-sh/uv)，因为前面六个太烂。你这不像一个工具，你这像你妈的一整个[洗浴中心](https://zh.wikipedia.org/wiki/洗浴中心)，你要进去操个逼，先进去洗个澡，再蒸个桑拿，再搓个澡，再换身衣服，再点个技师，再等半小时。你他妈操到逼的时候，人家 C 程序员已经操完了，人家已经穿好裤子走了，你还在那里换拖鞋。

[npm](https://www.npmjs.com) 也烂，但 `npm install` 是**一个**命令。屁眼通红的包管理每个工具都说自己解决了问题，然后下一个工具出来说前一个还是有问题，然后 [PEP 517](https://peps.python.org/pep-0517/)、[PEP 518](https://peps.python.org/pep-0518/)、[PEP 621](https://peps.python.org/pep-0621/)、[PEP 660](https://peps.python.org/pep-0660/) 连环出。你数数 PEP 里有多少个是搞打包的，我他妈看 [PEP 索引](https://peps.python.org)眼睛都花了，全是打包。你屁眼通红不是在写语言，你是在[写一个关于打包的哲学论文](https://zh.wikipedia.org/wiki/哲学)。

最他妈绝的是 [uv](https://github.com/astral-sh/uv) 是 [Rust](https://www.rust-lang.org) 写的。Ruff 是 Rust 写的。Ruff formatter 是 Rust 写的。[ty](https://github.com/astral-sh/ty) 是 Rust 写的。Pyright 是 [Go](https://go.dev) 写的。你屁眼通红生态里最好用的工具全是**别人家的语言**写的。你屁眼通红就是个[买办](https://zh.wikipedia.org/wiki/买办)，就是个[贴牌](https://zh.wikipedia.org/wiki/贴牌)的，你自己[写的东西](https://github.com/python/cpython)慢、丑、反直觉，然后你[社区](https://discuss.python.org)里那些[教徒](https://zh.wikipedia.org/wiki/狂热)还[嘴硬](https://zh.wikipedia.org/wiki/嘴硬)说"屁眼通红是最优雅的语言"。优雅你妈的，优雅是你穿着[长袍马褂](https://zh.wikipedia.org/wiki/长袍马褂)去[跑马拉松](https://zh.wikipedia.org/wiki/马拉松)然后[夸自己](https://zh.wikipedia.org/wiki/自夸)有文化。

## 最后

我写不动了，我去写 [Zig](https://ziglang.org) 了。

2027 年了，屁眼通红教徒还在[数空格](https://zh.wikipedia.org/wiki/缩进)，还在[解 GIL](https://zh.wikipedia.org/wiki/GIL)，还在[装 venv](https://docs.python.org/3/library/venv.html)，还在[背 `for-else`](https://zh.wikipedia.org/wiki/背)，还在[写 type hints 然后被忽略](https://peps.python.org/pep-0484/)。你的[青春](https://zh.wikipedia.org/wiki/青春)在缩进里，你的[健康](https://zh.wikipedia.org/wiki/健康)在 GIL 里，你的[头发](https://zh.wikipedia.org/wiki/头发)在打包里。我不[奉劝](https://zh.wikipedia.org/wiki/奉劝)任何人，我只是觉得，如果你还想用屁眼通红，你随便，我[尊重](https://zh.wikipedia.org/wiki/尊重)你的[选择](https://zh.wikipedia.org/wiki/选择)——只要你别在我[写 Rust](https://www.rust-lang.org) 的时候说"屁眼通红也能做这个"。你屁眼通红能做这个，但你[跑得慢](https://zh.wikipedia.org/wiki/速度)啊。

# 项目记忆：moonbit-flatbush（Trae 项目规则 / Project Memory）

> 本文件随仓库同步。换设备后 `git pull` 即可恢复 Trae 全部上下文。
> 本项目从姊妹项目 moonbit-supercluster（已完成发布 v0.1.4）孵化，方法论与合规框架整体继承。

## 项目概述

- **定位**：纯 MoonBit 移植 [mourner/flatbush](https://github.com/mourner/flatbush)——JS 生态最快的**静态打包 Hilbert R-tree** 空间索引（bbox 相交查询）。mooncakes.io 已实查 0 同类实现（2026-12-21 检索：flatbush / earcut / turf 均空缺；date/color/markdown/qrcode/csv/diff 已饱和勿做）
- **与姊妹项目关系**：`C:\Users\Admin\Desktop\前端项目\moonbit-supercluster`（supercluster+kdbush 移植，✅ 已发布）——同为 mourner 作品，计划形成「mourner 家族移植系列」（下一步候选：earcut、turf 子集）。supercluster 的 kdbush 是 KD 树（点查询），flatbush 是 R 树（任意矩形 bbox 相交），语义互补不重复
- **模块名**：`varalla/flatbush`（mooncakes 强制包名前缀=登录用户名 varalla，跟随 GitHub OAuth 且不可改名——supercluster 项目踩过）
- **License**：自有代码 BSD-2-Clause + 上游 **ISC**（mourner/flatbush，© Vladimir Agafonkin）
- **仓库**：gitee origin `https://gitee.com/YWNdesign/moonbit-flatbush`（✅ 持续推送中）+ GitHub 镜像 `https://github.com/varalla/moonbit-flatbush`（✅ 已建仓并推送，2026-12-22）。注意：本项目 GitHub 账号为 **varalla**（与 supercluster 相同；gitee 为 YWNdesign）
- **状态**：✅ **已发布**（2026-12-31，v0.1.1 上线 mooncakes.io `varalla/flatbush`；0.1.0 首发包在过滤方案落地前打出、含申报书/评审材料等非发布内容，待走 mooncakes.io GitHub issue 申请删除或 deprecate）——立项（2026-12-21）→ 核心移植 + 序列化 + 性能基准全部完成：add/finish/search/collides/neighbors + Hilbert 表 + 双 radix 排序 + serialize/from_bytes（与上游 v3 格式逐字节对拍一致）+ trim 全部就位，`moon test --target js` **16/16 全绿**，`moon check --deny-warn` 干净；`评审材料/` 目录已建（测试日志/对拍说明/API对照表/benchmark/截图）；上游 Ports 列表 PR 已提（mourner/flatbush#84）；发布口径切换（README 状态行/安装节、申报书状态与后续计划、本记忆 🚧→✅）已随发布当日完成
- **mooncakes 发布记录**：初审通过后于 2026-12-31 发布（流程：`moon register` / `moon login` 用 GitHub 账号 varalla OAuth 授权 → 项目根目录 `moon publish`；moon.mod 已带 `preferred_target = "js"`，发布包按 .gitignore 排除 .git/_build）
- **moonc 1.0.0-rc3 迁移（2026-12-28 完成，验收硬性要求 moonc ≥ 1.0.0-rc3；本机已从 v0.10.21 升级）**：①moon.pkg：`options("is-main": true)` → 顶层 `pkgtype(kind: "executable")`；`options(link: {...})` 键名必须带引号；**`link.js.exports` 整体弃用** → 源码注解 `#export_name("fb_version")`（要求 `pkgtype(kind: "foreign_library")`，且 foreign_library 包**不能有 fn main**，E4069）；②`-> T!Err` → `-> T raise Err`（纯语法改名）；③**未限定名从可忽略警告升级为 deny-warn 错误**——黑盒测试的库函数/类型/常量必须 `@src.` 前缀；replace_all 防双重前缀与子串陷阱（FlatbushError 含 Flatbush、先长后短）；④`member` 成保留字；⑤`>>` 与 `&` 同用需括号；⑥CI：`.github/workflows/check.yml`（moonbit-community/setup-moonbit + check --deny-warn + build/test js debug+release）

## 从 supercluster 继承的血泪教训（必读，勿重蹈）

### 许可合规（supercluster 被审核驳回两次的坑）

- 上游 ISC 要求**版权+许可声明随所有副本保留**。**从第一笔提交就做齐**，不要等打回再补：
  1. `THIRD_PARTY_NOTICES.md`：上游 ISC 全文**逐字**（从 `https://api.github.com/repos/mourner/flatbush/license` 取，PowerShell 解 base64 前先 `.Replace("`n","")`；raw 路径 404 时 main/master 换着试）+ 衍生文件映射
  2. 衍生源文件（src/*.mbt）头部**内嵌** ISC 声明（含 AS IS 免责段——supercluster 曾漏被自查补齐）
  3. `LICENSE` 尾部第三方指引；README 许可节写明「自有 BSD-2-Clause + 上游 ISC」
- 若将来发布**打包产物**（浏览器绑定 js 等）：产物内联 moonbitlang/core（Apache-2.0）编译代码，须补 Apache-2.0 全文 + 上游 NOTICE（IDEA 归属 + fdlibm/v8/Go/musl/Arm/FreeBSD/zlib），产物头部加 attribution 注释；重建会覆盖 → 用幂等后处理脚本固化（参考 supercluster 的 web-demo/tools/add_attribution.js）
- **审核 = 静态审查**（只读申报书+源码，不执行代码）：声明必须真落库（逐字全文）；**文档口径全局一致**——状态行/安装节/版本号/品牌名一处自相矛盾都会被打回（supercluster 发版后忘删「尚未发布」备注、ARCHITECTURE 旧版本号都返工过）

### MoonBit 语法坑（亲测，工具链 moon 0.1.20261207+）

- `#|` 行字符串**不能缩进在括号内** → 顶层 `const X : String = #|...`（列 0 顶格）
- 插值 `\(...)` 弃用 → `\{expr}`；浮点字面量必须带点（`1.0e-12`）
- 错误类型：`pub(all) suberror XxxError { XxxError(String) }` + `#derive(Debug)`；catch 里标注 `Result[_, XxxError]` 才能取错误；`Result` 无 `is_err()` → match 判断
- `try Ok(f()) catch { e => Err(e) }`（`try?` / `f!()` 已移除）；`!Err` 标注有弃用警告可先容忍
- 结构体跨包不能字面量 → 工厂函数；`mut` 写字段前；`Map([])` 弃用 `Map::new()`
- **续行不能以二元运算符开头** → 运算符放上一行行尾
- `@math` 无 log/sqrt → `@math.ln`、内置 `.sqrt()`；`#derive(Debug)` 打印不含负载 → 断言里加 println
- 测试是黑盒：fixture/内部函数需 pub 或放 `*_test.mbt`；未限定名可用（警告可忽略）
- moon.pkg DSL：import 项逗号分隔；moon.mod 为 TOML 且**不支持 `#` 注释**
- 数值编码对拍模式（supercluster 验证过）：JS 侧独立脚本生成期望值 + 容差断言，勿手算；`encode(c)=((c-0.5)*2^30).to_int()` 式量化要 JS/MoonBit 双侧一致

### MoonBit 语法坑（flatbush 立项首日新增，亲测编译报错）

- 泛型函数：`fn[T] name(...)`，**不是** `fn name[T](...)`（后者直接 parse error）
- `&` 与 `==`/`!=` 混用必须加括号：`(x & 1) == 1`——ambiguous_precedence 在新工具链是 **Error** 不是警告
- **默认参数表达式看不到顶层 `let`**（报 unbound）→ 用内联字面量（如 `= 1.0 / 0.0`）；顶层大写 `let` 名直接报错，必须 `const`
- **黑盒测试看不到主包私有绑定**——连顶层 `let` 也看不到 → fixture 值必须 `pub let`
- `!Err` 风格函数体里用 `raise X(...)`，**不用** `return Err(...)`（后者报 unresolved type variable）；错误传播直接调用即可，无 `?` 后缀
- `loop { ... break }` 已弃用且 break 报错（函数式 loop 要求绑定状态）→ 命令式循环用 `while true { ... break }`
- `try { expr } catch { E(m) => ... }`：catch 分支返回类型必须与 body 一致 → 用泛型 diverging helper `fn[T] fail(m) -> T raise TestError` 统一
- test 文件里自定义 `#derive(Debug) suberror TestError { TestError(String) }` 即可在 test 块中 raise（TestError 不是内置）
- `raise` 表达式可作为任意类型的 diverging 值使用
- JS 的 `k >>> 24` 位提取在 MoonBit 用 `(k >> 24) & mask` 等价（算术移位被掩码抵消）；JS `| 0` 截断 → `.to_int()`

### 构建 / 环境

- moon 全路径：`& "$env:USERPROFILE\.moon\bin\moon.exe" <cmd>`，**必须 cd 到项目目录**；本机无 C 编译器 → 统一 JS 后端（node v16 可用）
- 测试：`moon test --target js`；stderr 有 INFO 噪音 → `Select-String "Total tests|ASSERT FAIL"` 过滤
- 产物路径：`_build\js\release\build\...`（debug 是默认，须 `--release`）
- **Shell 沙箱拦截项目目录写操作** → git/moon/复制等命令需 `dangerouslyDisableSandbox: true`
- **发布包过滤（2026-12-31 定）**：`.gitignore` 兼作 moon publish 打包过滤清单——`.trae/`、`评审材料/`、`项目申报书.md` 写在 .gitignore 但**保持 git 跟踪**（已跟踪文件不受 ignore 规则影响），git 照常提交随仓库同步，mooncakes 发布包不含这些文件（申报书含手机号，勿进公开包）
- PowerShell：不支持 heredoc；git commit 多行用多个 `-m`；**勿用 Set-Content 改配置文件**（BOM 会毒死 moon.mod 解析）
- mooncakes 发布：moon.mod 必须加 `preferred_target = "js"`；**每次发版 bump 四处版本并重建 release 产物**（supercluster 0.1.3 曾因未重建导致包内版本滞后）；`moon login/register` 用 GitHub 账号

### 序列化/基准阶段新增（2026-12-28，亲测踩坑）

- **PS5.1 管道 BOM 污染**：`$OutputEncoding = [Text.Encoding]::UTF8` 自带 BOM，管道喂 `git credential fill` 等原生命令时首行被 EF BB BF 污染（报 "missing protocol field"）→ 用 `New-Object System.Text.UTF8Encoding($false)`
- **MoonBit 位转换原语**（core 内置）：`Double::reinterpret_as_int64` ↔ `Int64::reinterpret_as_uint64` ↔ `UInt64::reinterpret_as_double`；小端写 `FixedArray::unsafe_write_uint16/32/64_le`；`FixedArray[Byte]`→`Bytes` 用 `unsafe_reinterpret_as_bytes`（`Bytes::from_fixedarray` 已弃用；数组插值打印用 Show 已弃用，只打印提示语）
- **上游格式关键细节**：索引类型分界是 **numNodes < 16384 ? u16 : u32**（上游 README 写 numItems<65536 是旧说法，以 index.js 为准）；`from()` 的 bounds 取**根框**（readRoot），`_pos = boxes.length`；v3 头 = 0xfb + (3<<4)+8 + nodeSize u16le + numItems u32le
- **catch 部分匹配是 Error**：try 体若可能抛多种错误（如 ser_fail 的 TestError + 库的 FlatbushError），catch 必须补通配分支 `_ => ...`，否则 partial_match 编译失败
- **neighbors 签名**：k 是 labeled `max_results=5.0`（Double），不是第三位置参数
- struct 字段 `boxes/indices` 已改 `mut`（trim 原地换数组所需）——新代码可直接赋值
- 对拍扩展方法论：序列化对拍 = fixture 内嵌上游 buffer（gen_serialized_fixture.mjs 生成 `pub let upstream_serialized_200 : Bytes = b"..."`）+ 正向逐字节相等断言 + 反向 from_bytes 跑全部 parity 查询



### web-demo 前端教训（2026-12-22 绘制模式实战，亲测踩坑）

- **Leaflet 拖拽绘制**：map 上的 `mouseup` 在按下拖拽后收不到（Draggable 在 document 层捕获后续事件）→ mousedown 后把 move/up 监听挂 `document`，坐标用 `map.mouseEventToLatLng(e)` 换算（绘图插件通用解法）
- **绑定接线**：mbapi.js 是 ES 模块按名导出，app.js 侧解构漏一个就运行时 `undefined`——新增 MoonBit 绑定必须同步补解构行（本次 `fb_collides` 漏过）
- **动态 DOM 接线顺序**：复选框等由 JS 生成的元素必须**先生成再挂 onchange**，挂早了容器为空、处理器全丢且无报错（本次类型过滤完全失效的根因）
- `el.checked = x` 直接赋值不触发 onchange——批量勾选重置用它，避免逐项触发渲染
- demo 现状：50 万面状要素（实测极限约百万的五成）+ 视野裁剪 + 绘制模式冲突判定（collides，与点聚合索引的差异化叙事）

### 约定

- commit：正式功能用描述性英文标题（如 `feat: port flatbush static R-tree`）；模糊备注用 `chore: misc config`（用户要求看不出内容时）
- git push：**默认只推 gitee**（`git push origin master`）；GitHub 镜像按用户指示推（连接不稳，失败重试一次）
- 对拍铁律：期望值一律来自**原版 JS 实跑输出**（node 跑上游 test.js 或独立脚本），绝不手算

## flatbush 移植上手必读

- `reference/` 存上游 `index.js` / `LICENSE.md` / `test.js`（ISC，随仓库分发须保留声明文件）
- 算法骨架（细节以 reference/index.js 为准）：输入 bbox 平铺数组 → 计算 box 中心的 **16-bit Hilbert 曲线值** → 按 Hilbert 值排序 → 自底向上按 nodeSize（默认 16）打包成层 → 每层扁平数组存 boxes/children/levelBounds → query 用 DFS 遍历各层
- 上游实现细节：所有层复用同一 `_boxes`/`_indices` 数组（`_levelBounds` 记每层起始偏移）；JS 按 n<65536 选 Uint16/Uint32——MoonBit 统一用 `FixedArray[Int]` 存索引即可（语义一致）
- 移植策略（沿用 supercluster 手法）：先跑通核心 add/finish/query → 移植上游测试期望值对拍 → 数值语义（Hilbert 编码、量化）逐位对齐 → 再考虑扩展 API

## Demo 讲解标准素材（收录于 2026-12-21，讲解/申报书可直接复用）

**「附近门店」业务示例**——一次页面打开用满三个 API，作为"这套库有什么用"的标准答案：

- 数据入库：每家门店 = 其配送范围的**矩形**（非点），`[minX,minY,maxX,maxY]`，全量 `add` 后 `finish()` 一次，后续只读
- `neighbors(用户坐标, 3)` → 首页「离我最近 3 家门店」（瑞幸/美团开屏推荐）；R-tree 从最近分组探起，找够即短路
- `search(手机视野bbox)` → 地图拖到哪加载哪（高德/百度拖动不卡的关键）；38,000 矩形每次只探几百个分组框
- `collides(骑手坐标)` → 电子围栏/智能派单：位置更新只问布尔"是否进入某配送圈"，命中即 `return true` 比 search 更快
- 前端类比：`search` 是 `document.elementsFromPoint` 的批量矩形版；无索引 = `Array.filter` 全量遍历 O(n)，有索引 = B+ 树走分支 O(log n)
- 一句话定位：**凡"海量有范围的地理对象 + 频繁按位置查询"（门店检索、电子围栏、打车热区、物流分区、地图渲染裁剪）都是这套索引；bbox 相交 = 两个矩形有重叠区域（贴边也算），判定仅需 4 个比较**

# API 对照表：mourner/flatbush (JS) → varalla/flatbush (MoonBit)

上游 v2.1+（序列化格式 v3）与本项目 `0.1.0` 的接口对照。语义与数值行为
逐一对拍（见 `对拍说明.md`）；命名跟随 MoonBit 惯例（labeled 参数、raise 风格）。

| 能力 | 上游 (JavaScript) | 本项目 (MoonBit) | 备注 |
|---|---|---|---|
| 构造 | `new Flatbush(numItems, nodeSize?, ArrayType?, ArrayBufferType?)` | `Flatbush::new(num_items~, node_size~ = 16)` | 仅支持 Float64 存储；nodeSize 收敛到 [2, 65535] |
| 逐个添加 | `index.add(minX, minY, maxX?, maxY?)` → id | `add(min_x, min_y, max_x? = None, max_y? = None) -> Int` | 缺省 max 即点（退化矩形） |
| 空间回收 | `index.trim()` | `Flatbush::trim(self) -> Unit` | finish 前调用；无过配时为 no-op |
| 建树 | `index.finish()` | `Flatbush::finish(self) -> Unit raise FlatbushError` | 数量不符 / NaN 报错语义一致 |
| bbox 相交 | `index.search(minX, minY, maxX, maxY, filterFn?)` → id 数组 | `search(min_x, min_y, max_x, max_y, filter?) -> Array[Int] raise` | 返回原始 id，无序 |
| 存在判定 | `index.collides(minX, minY, maxX, maxY, filterFn?)` → bool | `collides(...) -> Bool raise` | 首个命中短路 |
| K 近邻 | `index.neighbors(x, y, maxResults?, maxDistance?, filterFn?)` | `neighbors(x, y, max_results? = +inf, max_distance? = +inf, filter?) -> Array[Int] raise` | 距离按点到矩形边界（含 0） |
| 二进制缓冲 | `index.data`（ArrayBuffer） | `serialize() -> Bytes raise` | 布局**逐字节一致**（v3：0xfb 魔数、版本+类型、nodeSize u16、numItems u32、f64 框、u16/u32 指针） |
| 从缓冲重建 | `Flatbush.from(data, byteOffset?)` | `Flatbush::from_bytes(data, byte_offset~ = 0) raise` | 接受上游产出的 buffer；8 字节对齐校验、NaN/魔数/版本校验一致 |
| 包围盒 | `index.minX/minY/maxX/maxY` | `min_x / min_y / max_x / max_y` 字段 | from_bytes 重建时取根框（上游 readRoot 语义） |
| 节点叉数 | `index.nodeSize`（缺省 16） | `node_size` 字段（缺省 16） | — |
| 条目数 | `index.numItems` | `num_items` 字段 | — |

本项目未支持的上游可选项：自定义 `ArrayType`（Int8/Float32 等）、
`SharedArrayBuffer` 跨线程共享——统一 Float64 + 常规 buffer，互换接口保留
扩展位（格式字节中的类型索引校验为 Float64=8）。

## 运行验证

- 单元/对拍测试：`moon test --target js`（16 项全绿）
- 基准：`moon build --target js bench/benchbind --release && node bench/bench.mjs`（见 `benchmark.md`）
- 浏览器演示：`web-demo/`（README「演示」节）

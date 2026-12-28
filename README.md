# moonbit-flatbush

🚧 开发中 —— 纯 MoonBit 移植 [mourner/flatbush](https://github.com/mourner/flatbush)：
JS 生态最快的静态打包 Hilbert R-tree 空间索引（bbox 相交查询）。
mooncakes.io 暂无同类实现（2026-12 实查）。

姊妹项目：[moonbit-supercluster](https://github.com/varalla/moonbit-supercluster)
（supercluster + kdbush 移植，✅ 已发布）——同一个作者（mourner）的作品系列。

## 状态

- ✅ 核心算法移植完成（add / finish / search / collides / neighbors）
- ✅ 与上游 JS 实现逐位对拍通过（200 随机 box + 10 组查询，mulberry32(42) 种子）
- ✅ 序列化完成：`serialize` / `from_bytes` 产出与消费上游 v3 二进制格式
  （`index.data` / `Flatbush.from`），**逐字节对拍一致**；`trim()` 同步就位
- ✅ 性能基准：1M 矩形同数据集对跑，MoonBit JS 版为上游的 1.06x~1.74x（见「性能」）
- ✅ 可运行演示：控制台 demo（examples/demo）+ 浏览器可视化 demo（web-demo）
- 🚧 待办：mooncakes 发布

## 安装

发布到 mooncakes.io 后可用（待发版）：

```
moon add varalla/flatbush
```

当前阶段可直接以本地路径依赖引入：在 `moon.mod` 的 `deps` 中加入
`"varalla/flatbush": { "path": "../moonbit-flatbush" }`，或克隆仓库后参考
`examples/demo` 与 `web-demo/`（JS 绑定用法）。

## 快速上手

```
import {
  "varalla/flatbush/src" @fb,
}

fn main {
  // 构建索引：num_items 必填；node_size 缺省 16（每节点叉数，8-16 折中性最佳）
  let idx = @fb.Flatbush::new(num_items=3, node_size=16)
  idx.add(0.0, 0.0, max_x=Some(1.0), max_y=Some(1.0)) // 矩形：给 max
  idx.add(2.0, 2.0)                                   // 点：不给 max
  idx.add(1.0, 1.0, max_x=Some(3.0), max_y=Some(3.0))

  // 一次性打包建树 + bbox 相交查询（raise 风格，需要 try/catch）
  let hits : Array[Int] = try {
    idx.finish()
    idx.search(0.5, 0.5, 1.5, 1.5)
  } catch { _ => [] }
  println("hits: \{hits}")

  // 冲突判定 / KNN
  let col : Int = try idx.collides(2.5, 2.5, 2.6, 2.6) catch { _ => 0 }
  let near : Array[Int] = try idx.neighbors(1.0, 1.0, max_results=2.0) catch { _ => [] }
  println("collides=\{col} near=\{near}")
}
```

`search` / `collides` / `neighbors` 的完整参数（filter 回调、max_results、
max_distance 等）见 `src/flatbush.mbt` 的接口注释或 `pkg.generated.mbti`。

### 序列化与收缩

```
// 实际数量少于预估时，finish 前收缩分配（镜像上游 trim()）
idx.trim()

// 序列化为上游 v3 二进制格式（index.data 同布局，可跨线程转移/持久化）
let bytes : Bytes = idx.serialize()

// 从二进制重建（接受上游 Flatbush.from 产出的 buffer），重建即可查询
let idx2 = @fb.Flatbush::from_bytes(bytes, byte_offset=0)
```

`serialize` 输出与上游 `index.data` **逐字节一致**（对拍测试锁定）；
`from_bytes` 亦接受上游产出的 buffer，重建后的索引查询结果与原索引一致。

## 性能

`bench/bench.mjs`：同一确定性 100 万矩形数据集（公式生成，两侧一致，
命中数交叉校验），node v16、best of 3、JIT 预热：

| bench | upstream (JS) | moonbit-flatbush (MoonBit JS) | ratio |
|---|---|---|---|
| index 1,000,000 rectangles | 69.1ms | 110ms | 1.59x |
| 100 searches 10% area | 102ms | 108ms | 1.06x |
| 1000 searches 1% area | 84.8ms | 147ms | 1.74x |
| 10000 searches 0.1% area | 165ms | 220ms | 1.34x |
| 10000 collides 0.1% area | 6.2ms | 8.2ms | 1.32x |
| 10000 neighbors k=1 | 33.0ms | 41.8ms | 1.27x |

MoonBit JS 后端为上游的 1.06x~1.74x，同量级；构建需
`moon build --target js bench/benchbind --release` 后运行
`node bench/bench.mjs`。

## 演示

控制台 demo（确定性合成 5000 个矩形，演示 search / collides / filter / neighbors）：

```
moon run examples/demo --target js
```

浏览器可视化 demo（Leaflet 地图 + 500000 个面状 GIS 要素——实测性能极限约 100 万，
取其五成——随机撒布于广东省内，仿高德地图的海量数据加载逻辑：要素以最小外接
矩形（MBR）入索引，拖动/缩放地图自动筛选视野内要素（命中超 1200 按等距抽样
渲染），索引与查询全部走 MoonBit JS 后端产物）：

```
moon build --target js web-demo/mbapi
node web-demo/tools/add_attribution.cjs   # 重建后补产物许可头（幂等）
node web-demo/tools/serve.cjs             # http://localhost:8787
```

交互：视角变化即 `search(视野bbox)` 自动筛选；面板复选框按类型过滤；
缩放至 12 级以上显示名称标注；「进入绘制模式」演示 `collides` 冲突判定——
拖拽画一个拟新建地块，MBR 粗筛 + 业务层射线法精判两段式后判定与既有要素的冲突并统计（规划审查语义）。
MBR 仅存在于计算层，页面只显示实际要素形状。

## 验证

```
moon test --target js
node reference/gen_parity.mjs   # 用上游实现重新生成对拍期望值
```

## 许可

自有代码 BSD-2-Clause；上游 mourner/flatbush 为 ISC，其声明逐字保留于
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)（分发时须随附）。
`web-demo/mbapi.js` 产物内联了 moonbitlang/core（Apache-2.0）编译代码，
对应声明见同文件 §2，产物头部带 attribution 注释。

# moonbit-flatbush

🚧 开发中 —— 纯 MoonBit 移植 [mourner/flatbush](https://github.com/mourner/flatbush)：
JS 生态最快的静态打包 Hilbert R-tree 空间索引（bbox 相交查询）。
mooncakes.io 暂无同类实现（2026-12 实查）。

姊妹项目：[moonbit-supercluster](https://github.com/varalla/moonbit-supercluster)
（supercluster + kdbush 移植，✅ 已发布）——同一个作者（mourner）的作品系列。

## 状态

- ✅ 核心算法移植完成（add / finish / search / collides / neighbors）
- ✅ 与上游 JS 实现逐位对拍通过（200 随机 box + 10 组查询，mulberry32(42) 种子）
- ✅ 可运行演示：控制台 demo（examples/demo）+ 浏览器可视化 demo（web-demo）
- 🚧 待办：序列化格式（upstream `from`）、`trim()`、性能基准、mooncakes 发布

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

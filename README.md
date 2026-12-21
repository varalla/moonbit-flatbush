# moonbit-flatbush

🚧 开发中 —— 纯 MoonBit 移植 [mourner/flatbush](https://github.com/mourner/flatbush)：
JS 生态最快的静态打包 Hilbert R-tree 空间索引（bbox 相交查询）。
mooncakes.io 暂无同类实现（2026-12 实查）。

姊妹项目：[moonbit-supercluster](https://github.com/varalla/moonbit-supercluster)
（supercluster + kdbush 移植，✅ 已发布）——同一个作者（mourner）的作品系列。

## 状态

- ✅ 核心算法移植完成（add / finish / search / collides / neighbors）
- ✅ 与上游 JS 实现逐位对拍通过（200 随机 box + 10 组查询，mulberry32(42) 种子）
- 🚧 待办：序列化格式（upstream `from`）、`trim()`、性能基准、mooncakes 发布

## 验证

```
moon test --target js
node reference/gen_parity.mjs   # 用上游实现重新生成对拍期望值
```

## 许可

自有代码 BSD-2-Clause；上游 mourner/flatbush 为 ISC，其声明逐字保留于
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)（分发时须随附）。

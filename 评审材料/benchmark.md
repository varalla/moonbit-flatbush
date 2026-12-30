# 性能基准（Benchmark）

同一确定性 100 万矩形数据集，上游 mourner/flatbush（JS）与
moonbit-flatbush（MoonBit JS 后端 release 构建）对跑。
node v16.20.2，best of 3，JIT 预热 1 轮。

## 数据集与公平性

- 公式生成：rect i → `x0 = i%997, y0 = floor(i/997)%997, w = 1+(i%5), h = 1+(i%3)`，
  bbox 1001×999——两侧实现同一公式、同一数据，构建前对查询命中数做了
  **交叉校验（完全一致）**
- MoonBit 侧数据在 MoonBit 内部生成（构建阶段零 FFI 调用）；查询走
  精简绑定（`bench/benchbind`，无 JSON 序列化开销），返回命中数——
  结果数组在库内分配，与上游 `search()` 工作量等价

## 结果

| bench | upstream (JS) | moonbit-flatbush (MoonBit JS) | ratio |
|---|---|---|---|
| index 1,000,000 rectangles | 69.1ms | 110ms | 1.59x |
| 100 searches 10% area | 102ms | 108ms | 1.06x |
| 1000 searches 1% area | 84.8ms | 147ms | 1.74x |
| 10000 searches 0.1% area | 165ms | 220ms | 1.34x |
| 10000 collides 0.1% area | 6.2ms | 8.2ms | 1.32x |
| 10000 neighbors k=1 | 33.0ms | 41.8ms | 1.27x |

## 结论

MoonBit JS 后端为上游的 **1.06x ~ 1.74x，同量级**；差距主要来自
MoonBit 生成代码的中间层开销（上游是手工调优的 TypedArray 热循环）。
对"移植无性能塌陷"的目标而言达标；后续 Wasm 后端（SIMD）是拉开
反超空间的路径。

## 复现

```
moon build --target js bench/benchbind --release
node bench/bench.mjs
```

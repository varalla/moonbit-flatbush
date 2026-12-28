// Benchmark: upstream mourner/flatbush vs moonbit-flatbush (MoonBit JS
// backend), on an identical deterministic 1M-rectangle dataset.
//
// Run: node bench/bench.mjs   (requires a prior
// `moon build --target js bench/benchbind --release`)
//
// Both sides index the same integer-formula dataset (rect i: x0 = i%997,
// y0 = floor(i/997)%997, w = 1+(i%5), h = 1+(i%3)); the MoonBit binding
// generates it internally (no per-item FFI), the upstream side reads it
// from a Float64Array. Query hit counts are cross-checked between the two
// implementations before timing.

import Flatbush from '../reference/index.js';
import * as mb from '../_build/js/release/build/bench/benchbind/benchbind.js';

const N = 1_000_000;
const W = 1001; // max x0+w
const H = 999; // max y0+h

const coords = new Float64Array(N * 4);
for (let i = 0; i < N; i++) {
  const x = i % 997;
  const y = Math.floor(i / 997) % 997;
  coords[i * 4] = x;
  coords[i * 4 + 1] = y;
  coords[i * 4 + 2] = x + 1 + (i % 5);
  coords[i * 4 + 3] = y + 1 + (i % 3);
}

// MoonBit side: generate + build once (warmup); counts below are cross-checked
if (mb.bench_gen(N) !== N) throw new Error('bench_gen failed');
if (mb.bench_build() !== N) throw new Error('bench_build failed');

// upstream side
const up = new Flatbush(N);
for (let i = 0; i < N; i++) {
  up.add(coords[i * 4], coords[i * 4 + 1], coords[i * 4 + 2], coords[i * 4 + 3]);
}
up.finish();

function queries(frac, count, seed) {
  const side = Math.max(1, Math.round(Math.sqrt(frac * W * H)));
  const out = [];
  for (let q = 0; q < count; q++) {
    const x0 = (q * 173 + seed) % (W - side);
    const y0 = (q * 89 + seed) % (H - side);
    out.push([x0, y0, x0 + side, y0 + side]);
  }
  return out;
}
const q10 = queries(0.10, 100, 3);
const q1 = queries(0.01, 1000, 7);
const q01 = queries(0.001, 10000, 11);
const pts = [];
for (let q = 0; q < 10000; q++) pts.push([(q * 37) % W, (q * 53) % H]);

// cross-check hit counts / collides on samples
for (const [a, b, c, d] of q01.slice(0, 5)) {
  const u = up.search(a, b, c, d).length;
  const m = mb.bench_search(a, b, c, d);
  if (u !== m) throw new Error(`search mismatch: upstream ${u} vs moonbit ${m}`);
}
for (const [a, b, c, d] of q10.slice(0, 3)) {
  const u = up.collides(a, b, c, d) ? 1 : 0;
  const m = mb.bench_collides(a, b, c, d);
  if (u !== m) throw new Error(`collides mismatch: upstream ${u} vs moonbit ${m}`);
}
console.log('cross-check OK (identical hit counts)');

const now = () => performance.now();
function best(fn, runs = 3) {
  for (let r = 0; r < 1; r++) fn(); // JIT warmup
  let b = Infinity;
  for (let r = 0; r < runs; r++) {
    const t0 = now();
    fn();
    const d = now() - t0;
    if (d < b) b = d;
  }
  return b;
}

const upBuild = best(() => {
  const idx = new Flatbush(N);
  for (let i = 0; i < N; i++) {
    idx.add(coords[i * 4], coords[i * 4 + 1], coords[i * 4 + 2], coords[i * 4 + 3]);
  }
  idx.finish();
});
const mbBuild = best(() => mb.bench_build());

const upS10 = best(() => {
  let n = 0;
  for (const [a, b, c, d] of q10) n += up.search(a, b, c, d).length;
  return n;
});
const mbS10 = best(() => {
  let n = 0;
  for (const [a, b, c, d] of q10) n += mb.bench_search(a, b, c, d);
  return n;
});

const upS1 = best(() => {
  let n = 0;
  for (const [a, b, c, d] of q1) n += up.search(a, b, c, d).length;
  return n;
});
const mbS1 = best(() => {
  let n = 0;
  for (const [a, b, c, d] of q1) n += mb.bench_search(a, b, c, d);
  return n;
});

const upS01 = best(() => {
  let n = 0;
  for (const [a, b, c, d] of q01) n += up.search(a, b, c, d).length;
  return n;
});
const mbS01 = best(() => {
  let n = 0;
  for (const [a, b, c, d] of q01) n += mb.bench_search(a, b, c, d);
  return n;
});

const upC = best(() => {
  let n = 0;
  for (const [a, b, c, d] of q01) n += up.collides(a, b, c, d) ? 1 : 0;
  return n;
});
const mbC = best(() => {
  let n = 0;
  for (const [a, b, c, d] of q01) n += mb.bench_collides(a, b, c, d);
  return n;
});

const upN = best(() => {
  let n = 0;
  for (const [x, y] of pts) n += up.neighbors(x, y, 1).length;
  return n;
});
const mbN = best(() => {
  let n = 0;
  for (const [x, y] of pts) n += mb.bench_neighbors(x, y, 1);
  return n;
});

const f = (v) => (v >= 100 ? Math.round(v) + 'ms' : v.toFixed(1) + 'ms');
const row = (name, u, m) =>
  `| ${name} | ${f(u)} | ${f(m)} | ${(m / u).toFixed(2)}x |`;

console.log(`node ${process.version}, 1,000,000 rectangles, best of 3`);
console.log('');
console.log('| bench | upstream (JS) | moonbit-flatbush (MoonBit JS) | ratio |');
console.log('|---|---|---|---|');
console.log(row('index 1,000,000 rectangles', upBuild, mbBuild));
console.log(row('100 searches 10% area', upS10, mbS10));
console.log(row('1000 searches 1% area', upS1, mbS1));
console.log(row('10000 searches 0.1% area', upS01, mbS01));
console.log(row('10000 collides 0.1% area', upC, mbC));
console.log(row('10000 neighbors k=1', upN, mbN));
console.log('');
console.log(`hit-count cross-check: sample queries verified identical before timing (see "cross-check OK" above)`);
console.log(`dataset: x0 = i%997, y0 = floor(i/997)%997, w = 1+(i%5), h = 1+(i%3); bbox ${W}x${H}`);

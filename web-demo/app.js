// 在线演示逻辑：Leaflet 地图 + MoonBit flatbush（ES Module 动态导入）
// 数据：JS 侧确定性生成（mulberry32 种子 42，与 examples/demo 同构），
//       索引构建与全部查询（search / collides / neighbors）走 MoonBit 产物。
// 注意：MoonBit 产物在模块加载时捕获 globalThis.__FB_* 胶水函数，
//       因此胶水必须在动态 import 之前设置。
//
// 交互：
//   - search 模式：Shift + 拖拽画查询框 → fb_search 高亮命中 + fb_collides 判定
//   - neighbors 模式：单击地图 → fb_neighbors 取 K 近邻并按距离编号

// ---------- MoonBit 侧数据胶水（先于动态 import 设置） ----------
// rects: Float64Array，平铺 [minX, minY, maxX, maxY] * n
globalThis.__FB_MINX = i => rects[i * 4];
globalThis.__FB_MINY = i => rects[i * 4 + 1];
globalThis.__FB_MAXX = i => rects[i * 4 + 2];
globalThis.__FB_MAXY = i => rects[i * 4 + 3];

// 确定性合成矩形（先建数据，再动态导入 MoonBit 产物）
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const HOTSPOTS = [
  ['Beijing',   116.4074, 39.9042, 6000],
  ['Shanghai',  121.4737, 31.2304, 4800],
  ['Chengdu',   104.0668, 30.5728, 3600],
  ['Guangzhou', 113.2644, 23.1291, 2400],
  ['Urumqi',     87.6177, 43.7928, 1200],
];
const N_SCATTER = 20000;
const N = HOTSPOTS.reduce((s, h) => s + h[3], 0) + N_SCATTER; // 18000

const rects = new Float64Array(N * 4);
{
  const rng = mulberry32(42);
  let i = 0;
  for (const [, lng0, lat0, count] of HOTSPOTS) {
    for (let k = 0; k < count; k++) {
      const cx = lng0 + (rng() - 0.5) * 6.0;
      const cy = lat0 + (rng() - 0.5) * 6.0;
      const hx = 0.05 + rng() * 0.75;
      const hy = 0.05 + rng() * 0.75;
      rects[i++] = cx - hx; rects[i++] = cy - hy;
      rects[i++] = cx + hx; rects[i++] = cy + hy;
    }
  }
  for (let k = 0; k < N_SCATTER; k++) {
    const cx = 73.0 + rng() * 62.0;
    const cy = 18.0 + rng() * 35.0;
    const hx = 0.05 + rng() * 0.75;
    const hy = 0.05 + rng() * 0.75;
    rects[i++] = cx - hx; rects[i++] = cy - hy;
    rects[i++] = cx + hx; rects[i++] = cy + hy;
  }
}

const mb = await import('./mbapi.js');
const { fb_version, fb_build, fb_bounds, fb_search, fb_collides, fb_neighbors } = mb;

// ---------- 地图 ----------
const map = L.map('map', { zoomControl: true }).setView([33.5, 110.0], 4);
L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
  subdomains: ['1', '2', '3', '4'],
  attribution: '© 高德地图 | 空间索引 varalla/flatbush（MoonBit JS 后端）',
  maxZoom: 18,
}).addTo(map);

const canvasRenderer = L.canvas({ padding: 0.3 });
const baseLayer = L.layerGroup().addTo(map);   // 视野内矩形
const hitLayer = L.layerGroup().addTo(map);    // 查询命中
let queryBoxLayer = null;                      // 查询框本身

// ---------- 统计面板 ----------
const state = {
  total: 0, buildMs: 0, version: '',
  mode: 'search', queryMs: 0, hits: 0, collides: -1,
  rendered: 0, neighbors: 0,
};
function renderStats() {
  document.getElementById('stats').innerHTML = [
    ['绑定版本', state.version],
    ['矩形总数', state.total.toLocaleString()],
    ['索引构建耗时', state.buildMs.toFixed(0) + ' ms'],
    ['查询模式', state.mode === 'search' ? 'bbox 相交' : 'K 近邻'],
    ['最近查询耗时', state.queryMs.toFixed(1) + ' ms'],
    ['bbox 命中', state.hits.toLocaleString()],
    ['collides', state.collides < 0 ? '—' : (state.collides ? 'true' : 'false')],
    ['K 近邻', state.neighbors || '—'],
    ['视野渲染矩形', state.rendered.toLocaleString()],
  ].map(([k, v]) => '<tr><td>' + k + '</td><td>' + v + '</td></tr>').join('');
}
function renderHint() {
  document.getElementById('hint').textContent = state.mode === 'search'
    ? '按住 Shift 拖拽地图画查询框；松开即执行 bbox 相交查询。'
    : '单击地图任意位置，取距离最近的 5 个矩形（按远近编号）。';
}

// ---------- 视野矩形渲染（采样上限，避免低缩放级绘制过载） ----------
const RENDER_CAP = 1200;
function renderViewport() {
  const b = map.getBounds();
  const w = b.getWest(), s = b.getSouth(), e = b.getEast(), n = b.getNorth();
  const t0 = performance.now();
  const hits = JSON.parse(fb_search(w, s, e, n));
  state.queryMs = performance.now() - t0;
  state.rendered = Math.min(hits.length, RENDER_CAP);
  baseLayer.clearLayers();
  const stride = Math.ceil(hits.length / RENDER_CAP) || 1;
  for (let k = 0; k < hits.length; k += stride) {
    const [, x0, y0, x1, y1] = hits[k];
    L.rectangle([[y0, x0], [y1, x1]], {
      renderer: canvasRenderer,
      color: '#3E63DD', weight: 0.6, fill: true, fillOpacity: 0.10,
      interactive: false,
    }).addTo(baseLayer);
  }
  renderStats();
}

// ---------- 查询框拖拽（Shift + 拖拽） ----------
let dragStart = null, tempBox = null;
map.on('mousedown', ev => {
  if (state.mode !== 'search' || !ev.originalEvent.shiftKey) return;
  L.DomEvent.stopPropagation(ev.originalEvent);
  map.dragging.disable();
  dragStart = ev.latlng;
});
map.on('mousemove', ev => {
  if (!dragStart) return;
  const b = L.latLngBounds(dragStart, ev.latlng);
  if (!tempBox) {
    tempBox = L.rectangle(b, { color: '#1971C2', weight: 1.5, dashArray: '5 5', fill: false }).addTo(map);
  } else {
    tempBox.setBounds(b);
  }
});
map.on('mouseup', ev => {
  if (!dragStart) return;
  map.dragging.enable();
  const b = L.latLngBounds(dragStart, ev.latlng);
  dragStart = null;
  if (tempBox) { map.removeLayer(tempBox); tempBox = null; }
  if (b.getNorth() - b.getSouth() < 1e-6 || b.getEast() - b.getWest() < 1e-6) return;
  runSearch(b);
});

function runSearch(b) {
  const w = b.getWest(), s = b.getSouth(), e = b.getEast(), n = b.getNorth();
  if (queryBoxLayer) queryBoxLayer.remove();
  queryBoxLayer = L.rectangle(b, { color: '#1971C2', weight: 1.5, dashArray: '5 5', fill: false }).addTo(map);
  const t0 = performance.now();
  const hits = JSON.parse(fb_search(w, s, e, n));
  state.collides = fb_collides(w, s, e, n);
  state.queryMs = performance.now() - t0;
  state.hits = hits.length;
  hitLayer.clearLayers();
  for (const [id, x0, y0, x1, y1] of hits) {
    L.rectangle([[y0, x0], [y1, x1]], {
      renderer: canvasRenderer,
      color: '#E8590C', weight: 1.2, fill: true, fillOpacity: 0.35,
    }).addTo(hitLayer).bindTooltip('id=' + id, { sticky: true });
  }
  renderStats();
}

// ---------- K 近邻（单击） ----------
map.on('click', ev => {
  if (state.mode !== 'neighbors') return;
  const { lat, lng } = ev.latlng;
  const K = 5;
  const t0 = performance.now();
  const near = JSON.parse(fb_neighbors(lng, lat, K));
  state.queryMs = performance.now() - t0;
  state.neighbors = near.length;
  state.hits = 0;
  state.collides = -1;
  if (queryBoxLayer) { queryBoxLayer.remove(); queryBoxLayer = null; }
  hitLayer.clearLayers();
  near.forEach(([id, x0, y0, x1, y1], rank) => {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    L.rectangle([[y0, x0], [y1, x1]], {
      renderer: canvasRenderer,
      color: '#1971C2', weight: 2, fill: true, fillOpacity: 0.35,
    }).addTo(hitLayer).bindTooltip('#' + (rank + 1) + ' id=' + id + ' 中心 (' + cx.toFixed(3) + ', ' + cy.toFixed(3) + ')', { sticky: true });
    L.marker([cy, cx], {
      icon: L.divIcon({ className: '', html: '<div style="font:600 11px sans-serif;color:#fff;background:#1971C2;border-radius:50%;width:18px;height:18px;display:flex;align-items:center;justify-content:center;border:2px solid #fff">' + (rank + 1) + '</div>', iconSize: [18, 18] }),
      interactive: false,
    }).addTo(hitLayer);
    if (rank === 0) {
      L.polyline([[lat, lng], [cy, cx]], { color: '#1971C2', weight: 1.5, dashArray: '3 6' }).addTo(hitLayer);
    }
  });
  renderStats();
});

// ---------- 控件 ----------
document.getElementById('sel-mode').onchange = ev => {
  state.mode = ev.target.value;
  hitLayer.clearLayers();
  if (queryBoxLayer) { queryBoxLayer.remove(); queryBoxLayer = null; }
  state.hits = 0; state.collides = -1; state.neighbors = 0;
  renderHint(); renderStats();
};
document.getElementById('btn-clear').onclick = () => {
  hitLayer.clearLayers();
  if (queryBoxLayer) { queryBoxLayer.remove(); queryBoxLayer = null; }
  state.hits = 0; state.collides = -1; state.neighbors = 0;
  renderStats();
};

// ---------- 启动 ----------
const bar = document.getElementById('bar');
const loadmsg = document.getElementById('loadmsg');
async function boot() {
  loadmsg.textContent = '投喂 ' + N.toLocaleString() + ' 个矩形给 MoonBit 索引…';
  bar.style.width = '55%';
  await new Promise(r => setTimeout(r, 30));
  const t0 = performance.now();
  state.total = fb_build(N);
  state.buildMs = performance.now() - t0;
  if (state.total < 0) {
    loadmsg.textContent = '索引构建失败（fb_build 返回 -1）';
    return;
  }
  state.version = fb_version();
  console.log('index bounds:', fb_bounds());
  bar.style.width = '100%';
  document.getElementById('loading').style.display = 'none';
  renderHint(); renderStats(); renderViewport();
}
boot().catch(err => {
  loadmsg.textContent = '加载失败：' + err.message + '（请确认已通过本地静态服务器访问，而非 file://）';
});

map.on('moveend', () => { if (state.total > 0) renderViewport(); });

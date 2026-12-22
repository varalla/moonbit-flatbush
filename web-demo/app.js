// 在线演示逻辑：Leaflet 地图 + MoonBit flatbush（ES Module 动态导入）
// 业务场景：地图海量面状要素（湖泊/林地/草地/耕地/建成区）加载——仿高德地图的视野裁剪逻辑。
// 索引：每个不规则多边形的最小外接矩形（MBR）入 flatbush（计算层概念，不显示）；
//       视角变化 → search(视野bbox) 粗筛 → 渲染视野内要素（MBR 保证永不漏）。
// 数据：JS 侧确定性生成（mulberry32 种子 42，随机假数据）。
// 注意：MoonBit 产物在模块加载时捕获 globalThis.__FB_* 胶水函数，
//       因此胶水必须在动态 import 之前设置。
//
// 交互（鼠标只用于控制页面，无任何自定义鼠标逻辑）：
//   - 拖动/缩放地图 = 自动筛选视野内要素
//   - 面板类型复选 = 过滤显示的要素类型（属性过滤是业务层的事，索引只管空间）

// ---------- MoonBit 侧数据胶水（先于动态 import 设置） ----------
// rects: Float64Array，平铺 [minX, minY, maxX, maxY] * n（各要素 MBR）
globalThis.__FB_MINX = i => rects[i * 4];
globalThis.__FB_MINY = i => rects[i * 4 + 1];
globalThis.__FB_MAXX = i => rects[i * 4 + 2];
globalThis.__FB_MAXY = i => rects[i * 4 + 3];

// 确定性合成数据（先建数据，再动态导入 MoonBit 产物）
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- 要素类型（5 类，高区分度色板：蓝/绿/黄绿/橙/紫） ----------
const GEO_TYPES = [
  { label: '湖泊',   color: '#1971C2', names: ['镜湖', '碧湖', '青龙湖', '月牙湖', '澄湖', '翠泽'] },
  { label: '林地',   color: '#2F9E44', names: ['青松林', '翠岗林场', '红松林', '云杉林', '碧岭', '苍林'] },
  { label: '草地',   color: '#C0CA33', names: ['青原', '绿茵草场', '牧野', '芳草滩', '茵原', '绿洲草甸'] },
  { label: '耕地',   color: '#E8590C', names: ['麦田', '稻香田', '沃野', '金穗田', '良田', '阡陌'] },
  { label: '建成区', color: '#9C36B5', names: ['城东新区', '工业坊', '城镇片区', '聚落', '城厢', '市镇'] },
];

// 全部要素落在广东省内：珠三角核心密集（60%），全省散布（40%），模拟真实要素分布
const N_CORE = 300000;   // 珠三角核心（广州/深圳/佛山/东莞一带）
const N_SCATTER = 200000; // 全省散布
const N = N_CORE + N_SCATTER; // 500000 —— MoonBit 产物实测性能极限约 100 万，取五成
const VERT_MAX = 14;     // 每要素顶点数上界（7~14）

const rects = new Float64Array(N * 4);          // MBR，索引输入
const vertData = new Float32Array(N * VERT_MAX * 2); // 全部顶点平铺存储（渲染用，不进索引）
const vertOff = new Int32Array(N + 1);          // 每要素顶点起始下标
// geoMeta[i] = { name, type }，名称/类型不进索引，仅渲染标注用
const geoMeta = new Array(N);
{
  const rng = mulberry32(42);
  let i = 0, w = 0; // w: vertData 写入游标
  const pushFeature = (cx, cy) => {
    const tIdx = Math.floor(rng() * GEO_TYPES.length);
    const t = GEO_TYPES[tIdx];
    // 有机不规则多边形：多倍频正弦扰动半径 + 随机旋转/压扁，7~14 顶点，尺度约 0.8~2 km
    const nV = 7 + Math.floor(rng() * 8);
    const baseR = 0.008 + rng() * 0.007;
    const rot = rng() * Math.PI * 2;
    const squash = 0.5 + rng() * 0.7;
    const f1 = 2 + Math.floor(rng() * 3), p1 = rng() * Math.PI * 2, a1 = 0.15 + rng() * 0.3;
    const f2 = 5 + Math.floor(rng() * 4), p2 = rng() * Math.PI * 2, a2 = 0.05 + rng() * 0.12;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    vertOff[i] = w;
    for (let v = 0; v < nV; v++) {
      const th = (v / nV) * Math.PI * 2;
      const r = baseR * (1 + a1 * Math.sin(f1 * th + p1) + a2 * Math.sin(f2 * th + p2) + (rng() - 0.5) * 0.1);
      const x = cx + Math.cos(th + rot) * r;
      const y = cy + Math.sin(th + rot) * r * squash;
      vertData[w * 2] = x; vertData[w * 2 + 1] = y; w++;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
    rects[i * 4] = minX; rects[i * 4 + 1] = minY;
    rects[i * 4 + 2] = maxX; rects[i * 4 + 3] = maxY;
    geoMeta[i] = {
      name: t.names[Math.floor(rng() * t.names.length)] + '-' + String(i + 1).padStart(6, '0'),
      type: tIdx,
    };
    i++;
  };
  for (let k = 0; k < N_CORE; k++) {
    // 珠三角核心：lng 112.8~115.4，lat 21.9~23.6
    pushFeature(112.8 + rng() * 2.6, 21.9 + rng() * 1.7);
  }
  for (let k = 0; k < N_SCATTER; k++) {
    // 广东省 bbox：lng 110.4~117.2，lat 20.4~25.4
    pushFeature(110.4 + rng() * 6.8, 20.4 + rng() * 5.0);
  }
  vertOff[N] = w;
}

const mb = await import('./mbapi.js');
const { fb_version, fb_build, fb_bounds, fb_search } = mb;

// ---------- 地图 ----------
const map = L.map('map', { zoomControl: true }).setView([22.9, 113.9], 11); // 默认落在珠三角核心
L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
  subdomains: ['1', '2', '3', '4'],
  attribution: '© 高德地图 | 空间索引 varalla/flatbush（MoonBit JS 后端）',
  maxZoom: 18,
}).addTo(map);

const canvasRenderer = L.canvas({ padding: 0.3 });
const baseLayer = L.layerGroup().addTo(map);   // 视野内要素

// ---------- 统计面板 ----------
const state = {
  total: 0, buildMs: 0, version: '',
  queryMs: 0, hits: 0, rendered: 0,
  spanKm: [0, 0],
};
function renderStats() {
  document.getElementById('stats').innerHTML = [
    ['绑定版本', state.version],
    ['要素总数', state.total.toLocaleString()],
    ['索引构建耗时', state.buildMs.toFixed(0) + ' ms'],
    ['视野查询耗时', state.queryMs.toFixed(1) + ' ms'],
    ['视野命中（MBR 粗筛）', state.hits.toLocaleString()],
    ['当前渲染', state.rendered.toLocaleString()],
    ['视野跨度', state.spanKm[0] + ' × ' + state.spanKm[1] + ' km'],
  ].map(([k, v]) => '<tr><td>' + k + '</td><td>' + v + '</td></tr>').join('');
}

// ---------- 视野要素渲染（MBR 粗筛 + 类型过滤，canvas 自动裁剪视野外部分） ----------
const RENDER_CAP = 1200;
const LABEL_CAP = 250;
function renderViewport() {
  const b = map.getBounds();
  const w = b.getWest(), s = b.getSouth(), e = b.getEast(), n = b.getNorth();
  // 视野跨度（km）：1° 纬度 ≈ 111 km，1° 经度 ≈ 111·cos(lat) km
  const midLat = (s + n) / 2;
  state.spanKm = [
    Math.round((e - w) * 111 * Math.cos(midLat * Math.PI / 180)),
    Math.round((n - s) * 111),
  ];
  const t0 = performance.now();
  const hits = JSON.parse(fb_search(w, s, e, n));
  state.queryMs = performance.now() - t0;
  state.hits = hits.length;
  const active = activeTypes();
  const shown = [];
  for (const [id] of hits) if (active.has(geoMeta[id].type)) shown.push(id);
  state.rendered = Math.min(shown.length, RENDER_CAP);
  baseLayer.clearLayers();
  const stride = Math.ceil(shown.length / RENDER_CAP) || 1;
  const showLabels = map.getZoom() >= 12;
  let labeled = 0;
  for (let k = 0; k < shown.length; k += stride) {
    const id = shown[k];
    const meta = geoMeta[id];
    const t = GEO_TYPES[meta.type];
    const latlngs = [];
    for (let v = vertOff[id]; v < vertOff[id + 1]; v++) {
      latlngs.push([vertData[v * 2 + 1], vertData[v * 2]]);
    }
    const layer = L.polygon(latlngs, {
      renderer: canvasRenderer,
      color: t.color, weight: 0.8, fill: true, fillOpacity: 0.42,
      interactive: true,
    }).addTo(baseLayer);
    // 单次绑定：高缩放常驻名称标签，低缩放悬停显示名称+类型
    if (showLabels && labeled < LABEL_CAP) {
      layer.bindTooltip(meta.name, { permanent: true, direction: 'center', className: 'geo-label' });
      labeled++;
    } else {
      layer.bindTooltip(meta.name + ' · ' + t.label, { sticky: true });
    }
  }
  renderStats();
}

// ---------- 类型过滤（业务层属性过滤；索引只管空间） ----------
function activeTypes() {
  const s = new Set();
  document.querySelectorAll('#type-filters input:checked').forEach(el => s.add(Number(el.value)));
  return s;
}

// ---------- 控件 ----------
document.querySelectorAll('#type-filters input').forEach(el => {
  el.onchange = () => { if (state.total > 0) renderViewport(); };
});
document.getElementById('btn-reset').onclick = () => {
  map.setView([22.9, 113.9], 11);
};

// ---------- 启动 ----------
const bar = document.getElementById('bar');
const loadmsg = document.getElementById('loadmsg');
async function boot() {
  loadmsg.textContent = '正在生成 ' + N.toLocaleString() + ' 个面状要素并构建索引…';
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
  renderStats(); renderViewport();
}
boot().catch(err => {
  loadmsg.textContent = '加载失败：' + err.message + '（请确认已通过本地静态服务器访问，而非 file://）';
});

map.on('zoomend moveend', () => { if (state.total > 0) renderViewport(); });

// ---------- 类型图例与筛选复选（颜色与 GEO_TYPES 对齐，色块+文字同色强化绑定） ----------
document.getElementById('type-filters').innerHTML = GEO_TYPES
  .map((t, i) => '<label style="display:flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;margin:3px 0">'
    + '<input type="checkbox" value="' + i + '" checked>'
    + '<span style="display:inline-block;width:14px;height:14px;border-radius:3px;background:' + t.color
    + ';border:1px solid rgba(0,0,0,.25)"></span>'
    + '<span style="color:' + t.color + ';font-weight:600">' + t.label + '</span>'
    + '</label>')
  .join('');

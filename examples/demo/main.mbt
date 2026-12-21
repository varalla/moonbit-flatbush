// Demo: build a static Hilbert R-tree over synthetic rectangles around
// China city hotspots, then exercise search / collides / neighbors.
// Run: moon run examples/demo --target js

/// deterministic LCG random generator
struct Rng {
  mut s : Int
}

fn Rng::next(self : Rng) -> Double {
  // Int overflow wraps, which is fine for a demo PRNG
  self.s = self.s * 1103515245 + 12345
  ((self.s >> 1) & 0x3fffffff).to_double() / 1073741824.0
}

/// city hotspots: (name, lng, lat, rect count)
fn hotspots() -> Array[(String, Double, Double, Int)] {
  [
    ("Beijing", 116.4074, 39.9042, 1500),
    ("Shanghai", 121.4737, 31.2304, 1200),
    ("Chengdu", 104.0668, 30.5728, 900),
    ("Guangzhou", 113.2644, 23.1291, 600),
    ("Urumqi", 87.6177, 43.7928, 300),
  ]
}

/// rectangles are stored flat: [minX, minY, maxX, maxY] per rect
fn build_rects() -> FixedArray[Double] {
  let rng = Rng::{ s : 42 }
  let total = 5000
  let rects : FixedArray[Double] = FixedArray::make(total * 4, 0.0)
  let mut i = 0
  for hs in hotspots() {
    let (_name, lng0, lat0, count) = hs
    let mut k = 0
    while k < count {
      // rect center jittered around the hotspot, half-size ~0.05..0.8 deg
      let cx = lng0 + (rng.next() - 0.5) * 6.0
      let cy = lat0 + (rng.next() - 0.5) * 6.0
      let hx = 0.05 + rng.next() * 0.75
      let hy = 0.05 + rng.next() * 0.75
      rects[i] = cx - hx
      rects[i + 1] = cy - hy
      rects[i + 2] = cx + hx
      rects[i + 3] = cy + hy
      i = i + 4
      k = k + 1
    }
  }
  // scattered rects across China bbox [73,18]..[135,53]
  while i < total * 4 {
    let cx = 73.0 + rng.next() * 62.0
    let cy = 18.0 + rng.next() * 35.0
    let hx = 0.05 + rng.next() * 0.75
    let hy = 0.05 + rng.next() * 0.75
    rects[i] = cx - hx
    rects[i + 1] = cy - hy
    rects[i + 2] = cx + hx
    rects[i + 3] = cy + hy
    i = i + 4
  }
  rects
}

fn main raise {
  let rects = build_rects()
  let n = rects.length() / 4
  let index = @fb.Flatbush::new(num_items=n)
  let mut i = 0
  while i < n {
    let _id = index.add(
      rects[i * 4],
      rects[i * 4 + 1],
      max_x=Some(rects[i * 4 + 2]),
      max_y=Some(rects[i * 4 + 3]),
    )
    i = i + 1
  }
  index.finish()
  println("indexed \{n} rectangles over China bbox")
  println("index bounds: [\{index.min_x}, \{index.min_y}] .. [\{index.max_x}, \{index.max_y}]")

  // 1) bbox search around Chengdu
  println("--- search [102, 28] .. [106, 33] ---")
  let hits = index.search(102.0, 28.0, 106.0, 33.0)
  println("hits: \{hits.length()} of \{n}")
  let mut shown = 0
  for id in hits {
    if shown >= 5 {
      break
    }
    println(
      "  id=\{id} [\{rects[id * 4]}, \{rects[id * 4 + 1]}] .. [\{rects[id * 4 + 2]}, \{rects[id * 4 + 3]}]",
    )
    shown = shown + 1
  }

  // 2) collides on an empty ocean area vs the Chengdu box
  println("--- collides ---")
  println(
    "query [50, 0] .. [51, 1] (ocean): \{index.collides(50.0, 0.0, 51.0, 1.0)}",
  )
  println(
    "query [104, 30] .. [105, 31] (Chengdu): \{index.collides(104.0, 30.0, 105.0, 31.0)}",
  )

  // 3) filtered search: only rects wider than 0.9 deg
  println("--- search + filter (width > 0.9 deg) ---")
  let wide = index.search(102.0, 28.0, 106.0, 33.0, filter=fn(id, x0, _y0, x1, _y1) {
    x1 - x0 > 0.9 && id >= 0
  })
  println("wide hits: \{wide.length()}")

  // 4) neighbors: k nearest rects to Beijing center
  println("--- neighbors of (116.4074, 39.9042), k=5 ---")
  let near = index.neighbors(116.4074, 39.9042, max_results=5.0)
  for id in near {
    let cx = (rects[id * 4] + rects[id * 4 + 2]) / 2.0
    let cy = (rects[id * 4 + 1] + rects[id * 4 + 3]) / 2.0
    println("  id=\{id} center=(\{cx}, \{cy})")
  }
  println("done.")
}

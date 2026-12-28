// Tests for the static packed Hilbert R-tree port (parity + hand tests).
// Test expectations are derived from mourner/flatbush's upstream test suite,
// licensed under the ISC license:
//
//   ISC License
//   Copyright (c) 2022, Vladimir Agafonkin
//
//   Permission to use, copy, modify, and/or distribute this software for any
//   purpose with or without fee is hereby granted, provided that the above
//   copyright notice and this permission notice appear in all copies.
//
//   THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
//   WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
//   MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
//   ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
//   WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
//   ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
//   OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
//
// Parity expectations are generated from the upstream JS implementation
// (see reference/gen_parity.mjs); hand tests cover small/degenerate paths.

#derive(Debug)
suberror TestError {
  TestError(String)
}

fn expect_true(b : Bool, msg : String) -> Unit raise TestError {
  if !b {
    println("ASSERT FAIL: \{msg}")
    raise TestError(msg)
  }
}

fn expect_eq_int(actual : Int, expected : Int, msg : String) -> Unit raise TestError {
  if actual != expected {
    println("ASSERT FAIL: \{msg} expected \{expected}, got \{actual}")
    raise TestError(msg)
  }
}

/// Always-diverging failure helper; generic so it unifies with any
/// try/catch branch result type.
fn[T] fb_fail(m : String) -> T raise TestError {
  println("ASSERT FAIL: flatbush error: \{m}")
  raise TestError(m)
}

/// Build and finish an index from (minX, minY, maxX, maxY) tuples.
fn build_index(
  boxes : Array[(Double, Double, Double, Double)],
  node_size~ : Int = 16,
) -> @src.Flatbush raise TestError {
  let idx = @src.Flatbush::new(num_items=boxes.length(), node_size=node_size)
  for b in boxes {
    let _ = idx.add(b.0, b.1, max_x=Some(b.2), max_y=Some(b.3))
  }
  try {
    idx.finish()
  } catch {
    @src.FlatbushError(m) => fb_fail(m)
  }
  idx
}

fn fb_search(
  idx : @src.Flatbush,
  min_x : Double,
  min_y : Double,
  max_x : Double,
  max_y : Double,
) -> Array[Int] raise TestError {
  try {
    idx.search(min_x, min_y, max_x, max_y)
  } catch {
    @src.FlatbushError(m) => fb_fail(m)
  }
}

fn fb_collides(
  idx : @src.Flatbush,
  min_x : Double,
  min_y : Double,
  max_x : Double,
  max_y : Double,
) -> Bool raise TestError {
  try {
    idx.collides(min_x, min_y, max_x, max_y)
  } catch {
    @src.FlatbushError(m) => fb_fail(m)
  }
}

fn fb_neighbors(idx : @src.Flatbush, x : Double, y : Double) -> Array[Int] raise TestError {
  try {
    idx.neighbors(x, y, max_results=5.0)
  } catch {
    @src.FlatbushError(m) => fb_fail(m)
  }
}

///
test "small index keeps insertion order" {
  // 10 items <= nodeSize 16: no hilbert sort, ids follow insertion order.
  let boxes : Array[(Double, Double, Double, Double)] = [
    (10.0, 10.0, 20.0, 20.0),
    (30.0, 10.0, 40.0, 20.0),
    (50.0, 10.0, 60.0, 20.0),
    (10.0, 30.0, 20.0, 40.0),
    (30.0, 30.0, 40.0, 40.0),
    (50.0, 30.0, 60.0, 40.0),
    (10.0, 50.0, 20.0, 60.0),
    (30.0, 50.0, 40.0, 60.0),
    (50.0, 50.0, 60.0, 60.0),
    (70.0, 70.0, 80.0, 80.0),
  ]
  let idx = build_index(boxes)
  // whole-area query returns every id in insertion order
  let all = fb_search(idx, 0.0, 0.0, 100.0, 100.0)
  expect_eq_int(all.length(), 10, "small index: all results")
  let mut i = 0
  for id in all {
    expect_eq_int(id, i, "small index: insertion order at \{i}")
    i = i + 1
  }
  // miss query
  let none = fb_search(idx, 0.0, 0.0, 5.0, 5.0)
  expect_eq_int(none.length(), 0, "small index: miss query")
  expect_true(!fb_collides(idx, 0.0, 0.0, 5.0, 5.0), "small index: no collision")
  // touching query intersects the first box (boundary counts as intersect)
  let touch = fb_search(idx, 20.0, 20.0, 25.0, 25.0)
  expect_eq_int(touch.length(), 1, "small index: touching query")
  expect_eq_int(touch[0], 0, "small index: touching id")
}

///
test "empty index" {
  let idx = @src.Flatbush::new(num_items=0)
  try {
    idx.finish()
  } catch {
    @src.FlatbushError(m) => fb_fail(m)
  }
  let r = fb_search(idx, 0.0, 0.0, 10.0, 10.0)
  expect_eq_int(r.length(), 0, "empty index: search")
  expect_true(!fb_collides(idx, 0.0, 0.0, 10.0, 10.0), "empty index: collides")
  let n = fb_neighbors(idx, 5.0, 5.0)
  expect_eq_int(n.length(), 0, "empty index: neighbors")
  // constructor bounds stay at +/- infinity
  expect_true(idx.min_x == 1.0 / 0.0, "empty index: min_x stays +inf")
}

///
test "finish rejects wrong item count" {
  let idx = @src.Flatbush::new(num_items=3)
  let _ = idx.add(1.0, 1.0)
  let _ = idx.add(2.0, 2.0)
  let failed = try {
    idx.finish()
    false
  } catch {
    @src.FlatbushError(_) => true
  }
  expect_true(failed, "finish: mismatched count must raise")
}

///
test "node_size clamp and point adds" {
  // nodeSize < 2 clamps to 2 (upstream: Math.max(floor(ns) || 2, 2))
  let idx = build_index([
    (0.0, 0.0, 1.0, 1.0),
    (2.0, 2.0, 3.0, 3.0),
  ], node_size=1)
  let r = fb_search(idx, 0.0, 0.0, 10.0, 10.0)
  expect_eq_int(r.length(), 2, "clamped node size: search")
}

///
test "parity with upstream implementation" {
  let idx = build_index(@src.parity_boxes)
  // finish recomputes bounds from the root; must match upstream exactly
  expect_true(
    idx.min_x == @src.parity_bounds.0 && idx.min_y == @src.parity_bounds.1 &&
    idx.max_x == @src.parity_bounds.2 && idx.max_y == @src.parity_bounds.3,
    "parity: index bounds",
  )
  expect_eq_int(@src.parity_queries.length(), @src.parity_search.length(), "parity: query count")
  let mut i = 0
  for q in @src.parity_queries {
    let got = fb_search(idx, q.0, q.1, q.2, q.3)
    let want = @src.parity_search[i]
    expect_eq_int(got.length(), want.length(), "parity: search \{i} length")
    let mut j = 0
    for id in got {
      expect_eq_int(id, want[j], "parity: search \{i} result at \{j}")
      j = j + 1
    }
    let col = fb_collides(idx, q.0, q.1, q.2, q.3)
    expect_true(
      col == @src.parity_collides[i],
      "parity: collides \{i} (got \{col}, want \{@src.parity_collides[i]})",
    )
    i = i + 1
  }
  let mut k = 0
  for p in @src.parity_neighbor_points {
    let got = fb_neighbors(idx, p.0, p.1)
    let want = @src.parity_neighbors[k]
    expect_eq_int(got.length(), want.length(), "parity: neighbors \{k} length")
    let mut j = 0
    for id in got {
      expect_eq_int(id, want[j], "parity: neighbors \{k} at \{j}")
      j = j + 1
    }
    k = k + 1
  }
}

///
test "search honors filter" {
  let idx = build_index(@src.parity_boxes)
  let q = @src.parity_queries[3]
  let all = fb_search(idx, q.0, q.1, q.2, q.3)
  let filtered = try {
    idx.search(q.0, q.1, q.2, q.3, filter=fn(id, _x0, _y0, _x1, _y1) {
      id % 2 == 0
    })
  } catch {
    @src.FlatbushError(m) => fb_fail(m)
  }
  // filtered results must be a subset of the unfiltered ones
  let mut ok = true
  for id in filtered {
    let mut found = false
    for a in all {
      if a == id {
        found = true
        break
      }
    }
    if !found {
      ok = false
    }
  }
  expect_true(ok, "filter: subset of unfiltered")
  expect_true(filtered.length() <= all.length(), "filter: not larger")
}

///
test "neighbors respects max_distance" {
  let idx = build_index(@src.parity_boxes)
  let p = @src.parity_neighbor_points[0]
  let unbounded = fb_neighbors(idx, p.0, p.1)
  expect_eq_int(unbounded.length(), 5, "neighbors: unbounded returns 5")
  // zero radius finds nothing unless a box touches the point
  let none = try {
    idx.neighbors(p.0, p.1, max_results=5.0, max_distance=0.0)
  } catch {
    @src.FlatbushError(m) => fb_fail(m)
  }
  expect_true(none.length() <= 1, "neighbors: zero distance radius")
}

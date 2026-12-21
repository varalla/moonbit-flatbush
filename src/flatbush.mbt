// Static packed Hilbert R-tree for bounding-box intersection queries.
// Pure MoonBit port of mourner/flatbush (https://github.com/mourner/flatbush).
//
// This file is derived from mourner/flatbush, licensed under the ISC license:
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
// The full notices file is THIRD_PARTY_NOTICES.md at the repo root.
//
// Port notes (phase 1):
// - Serialization (`from`/buffer format) is not ported yet; upstream test
//   cases depending on round-trip serialization are deferred.
// - `trim()` is deferred (buffer reallocation).
// - JS typed-array index storage (Uint16/Uint32 by size) is unified into
//   FixedArray[Int]; bit-extraction semantics preserved via masking.
// - The neighbors() heap reuse cache is replaced by a fresh heap per call
//   (pure perf trick for nested calls; semantics unchanged).

/// Error raised for invalid index state or data, mirroring upstream throws.
#derive(Debug)
pub(all) suberror FlatbushError {
  FlatbushError(String)
}

const RADIX_THRESHOLD : Int = 2048
const SWAP : Int = 1 << 8
const FLIP : Int = 1 << 9

let pos_inf : Double = 1.0 / 0.0
let neg_inf : Double = -1.0 / 0.0

fn d_nan() -> Double {
  0.0 / 0.0
}

/// Math.min semantics: any NaN operand yields NaN.
fn dmin(a : Double, b : Double) -> Double {
  if a != a || b != b {
    return d_nan()
  }
  if b < a {
    b
  } else {
    a
  }
}

/// Math.max semantics: any NaN operand yields NaN.
fn dmax(a : Double, b : Double) -> Double {
  if a != a || b != b {
    return d_nan()
  }
  if b > a {
    b
  } else {
    a
  }
}

fn int_min(a : Int, b : Int) -> Int {
  if b < a {
    b
  } else {
    a
  }
}

fn int_max(a : Int, b : Int) -> Int {
  if b > a {
    b
  } else {
    a
  }
}

// Reusable 5120-slot scratch for radix sorts, mirroring upstream module state.
let radix_scratch : Ref[FixedArray[Int]] = Ref(FixedArray::make(0, 0))

fn scratch_5120() -> FixedArray[Int] {
  if radix_scratch.val.length() == 0 {
    radix_scratch.val = FixedArray::make(5120, 0)
  }
  radix_scratch.val
}

/// Binary min-heap of node and item ids by squared distance.
priv struct Heap {
  mut ids : FixedArray[Int]
  mut dists : FixedArray[Double]
  mut size : Int
}

fn Heap::make() -> Heap {
  { ids: FixedArray::make(64, 0), dists: FixedArray::make(64, 0.0), size: 0 }
}

fn Heap::push(self : Heap, id : Int, dist : Double) -> Unit {
  let pos = self.size
  self.size = pos + 1
  if pos == self.ids.length() {
    let cap = pos * 2
    let ids = FixedArray::make(cap, 0)
    let dists = FixedArray::make(cap, 0.0)
    let mut i = 0
    while i < pos {
      ids[i] = self.ids[i]
      dists[i] = self.dists[i]
      i = i + 1
    }
    self.ids = ids
    self.dists = dists
  }
  let ids = self.ids
  let dists = self.dists
  let mut p = pos
  while p > 0 {
    let parent = (p - 1) >> 1
    let d = dists[parent]
    if dist >= d {
      break
    }
    ids[p] = ids[parent]
    dists[p] = d
    p = parent
  }
  ids[p] = id
  dists[p] = dist
}

fn Heap::pop(self : Heap) -> Unit {
  let ids = self.ids
  let dists = self.dists
  self.size = self.size - 1
  let last = self.size
  if last == 0 {
    return
  }
  let id = ids[last]
  let dist = dists[last]
  let half = last >> 1
  let mut pos = 0
  while pos < half {
    let left = (pos << 1) + 1
    let child = if dists[left + 1] < dists[left] {
      left + 1
    } else {
      left
    }
    if dists[child] >= dist {
      break
    }
    ids[pos] = ids[child]
    dists[pos] = dists[child]
    pos = child
  }
  ids[pos] = id
  dists[pos] = dist
}

/// The index. Build with `Flatbush::new`, `add` rectangles, then `finish`,
/// and query with `search` / `collides` / `neighbors`.
pub(all) struct Flatbush {
  mut num_items : Int
  node_size : Int
  /// flat [minX, minY, maxX, maxY] per entry, all tree levels stacked
  boxes : FixedArray[Double]
  /// per-entry child/item pointer, all tree levels stacked
  indices : FixedArray[Int]
  /// exclusive end (in coordinate slots) of each tree level
  mut level_bounds : Array[Int]
  /// write cursor in coordinate slots; equals boxes.length() after finish
  mut pos : Int
  mut min_x : Double
  mut min_y : Double
  mut max_x : Double
  mut max_y : Double
}

/// Create an index that will hold `num_items` rectangles.
/// `node_size` defaults to 16 (clamped to [2, 65535]).
pub fn Flatbush::new(num_items~ : Int, node_size~ : Int = 16) -> Flatbush {
  let ns0 = if node_size == 0 {
    2
  } else {
    node_size
  }
  let node_size = int_min(int_max(ns0, 2), 65535)
  let mut n = num_items
  let mut num_nodes = n
  let level_bounds : Array[Int] = []
  level_bounds.push(n * 4)
  while true {
    n = if n == 0 { 1 } else { (n + node_size - 1) / node_size }
    num_nodes = num_nodes + n
    level_bounds.push(num_nodes * 4)
    if n == 1 {
      break
    }
  }
  {
    num_items,
    node_size,
    boxes: FixedArray::make(num_nodes * 4, 0.0),
    indices: FixedArray::make(num_nodes, 0),
    level_bounds,
    pos: 0,
    min_x: pos_inf,
    min_y: pos_inf,
    max_x: neg_inf,
    max_y: neg_inf,
  }
}

/// Add a rectangle; `max_x`/`max_y` default to the min values (point).
/// Returns the zero-based id of the added rectangle.
pub fn Flatbush::add(
  self : Flatbush,
  min_x : Double,
  min_y : Double,
  max_x~ : Double? = None,
  max_y~ : Double? = None,
) -> Int {
  let mx = match max_x {
    Some(v) => v
    None => min_x
  }
  let my = match max_y {
    Some(v) => v
    None => min_y
  }
  let pos = self.pos
  let boxes = self.boxes
  boxes[pos] = min_x
  boxes[pos + 1] = min_y
  boxes[pos + 2] = mx
  boxes[pos + 3] = my
  self.pos = pos + 4
  if min_x < self.min_x {
    self.min_x = min_x
  }
  if min_y < self.min_y {
    self.min_y = min_y
  }
  if mx > self.max_x {
    self.max_x = mx
  }
  if my > self.max_y {
    self.max_y = my
  }
  pos >> 2
}

/// Perform indexing of the added rectangles.
pub fn Flatbush::finish(self : Flatbush) -> Unit raise FlatbushError {
  let added = self.pos >> 2
  if added != self.num_items {
    raise FlatbushError("Added \{added} items when expected \{self.num_items}.")
  }
  let boxes = self.boxes
  let indices = self.indices
  let level_bounds = self.level_bounds
  let num_items = self.num_items
  let node_size = self.node_size
  let min_x = self.min_x
  let min_y = self.min_y
  if num_items <= node_size {
    // A single node keeps insertion order.
    let mut i = 0
    while i < num_items {
      indices[i] = i
      i = i + 1
    }
  } else {
    let w = self.max_x - min_x
    let width = if w == 0.0 { 1.0 } else { w }
    let h = self.max_y - min_y
    let height = if h == 0.0 { 1.0 } else { h }
    let hilbert_values : FixedArray[Int] = FixedArray::make(num_items * 2, 0)
    let hilbert_max = (1 << 16) - 1
    let sx = hilbert_max.to_double() / width
    let sy = hilbert_max.to_double() / height
    let mut p = 0
    let mut i = 0
    while i < num_items {
      let item_min_x = boxes[p]
      let item_min_y = boxes[p + 1]
      let item_max_x = boxes[p + 2]
      let item_max_y = boxes[p + 3]
      p = p + 4
      let x = (sx * ((item_min_x + item_max_x) / 2.0 - min_x)).to_int()
      let y = (sy * ((item_min_y + item_max_y) / 2.0 - min_y)).to_int()
      hilbert_values[i] = hilbert(x, y)
      i = i + 1
    }
    if num_items < RADIX_THRESHOLD {
      radix_sort4(hilbert_values, indices, num_items, FixedArray::make(1024, 0))
    } else {
      radix_sort3(hilbert_values, indices, num_items, scratch_5120())
    }
    // Reorder boxes one coordinate at a time via the sorted ids.
    let col : FixedArray[Double] = FixedArray::make(num_items, 0.0)
    let mut c = 0
    while c < 4 {
      let mut k = c
      let mut i = 0
      while i < num_items {
        col[i] = boxes[k]
        k = k + 4
        i = i + 1
      }
      let mut k2 = c
      let mut i2 = 0
      while i2 < num_items {
        boxes[k2] = col[indices[i2]]
        k2 = k2 + 4
        i2 = i2 + 1
      }
      c = c + 1
    }
  }
  // Generate nodes at each tree level, bottom-up.
  let mut pos = num_items * 4
  let mut read_pos = 0
  let mut i = 0
  while i < level_bounds.length() - 1 {
    let end = level_bounds[i]
    while read_pos < end {
      let node_index = read_pos
      let mut node_min_x = boxes[read_pos]
      let mut node_min_y = boxes[read_pos + 1]
      let mut node_max_x = boxes[read_pos + 2]
      let mut node_max_y = boxes[read_pos + 3]
      read_pos = read_pos + 4
      let mut j = 1
      while j < node_size && read_pos < end {
        node_min_x = dmin(node_min_x, boxes[read_pos])
        node_min_y = dmin(node_min_y, boxes[read_pos + 1])
        node_max_x = dmax(node_max_x, boxes[read_pos + 2])
        node_max_y = dmax(node_max_y, boxes[read_pos + 3])
        read_pos = read_pos + 4
        j = j + 1
      }
      indices[pos >> 2] = node_index
      boxes[pos] = node_min_x
      boxes[pos + 1] = node_min_y
      boxes[pos + 2] = node_max_x
      boxes[pos + 3] = node_max_y
      pos = pos + 4
    }
    i = i + 1
  }
  self.read_root()
}

/// Read the root bbox into the index bounds, validating NaN items.
fn Flatbush::read_root(self : Flatbush) -> Unit raise FlatbushError {
  let boxes = self.boxes
  if self.num_items == 0 {
    // The root of an empty index stays zero-filled; keep constructor bounds.
    self.pos = boxes.length()
    return
  }
  let pos = boxes.length() - 4
  let min_x = boxes[pos]
  let min_y = boxes[pos + 1]
  let max_x = boxes[pos + 2]
  let max_y = boxes[pos + 3]
  if min_x != min_x || min_y != min_y || max_x != max_x || max_y != max_y {
    raise FlatbushError("Data has items with NaN coordinates.")
  }
  self.pos = boxes.length()
  self.min_x = min_x
  self.min_y = min_y
  self.max_x = max_x
  self.max_y = max_y
}

/// Search items intersecting or touching the given bounding box.
/// Returns item indices (order is the packed-tree traversal order).
pub fn Flatbush::search(
  self : Flatbush,
  min_x : Double,
  min_y : Double,
  max_x : Double,
  max_y : Double,
  filter? : (Int, Double, Double, Double, Double) -> Bool,
) -> Array[Int] raise FlatbushError {
  if self.pos != self.boxes.length() {
    raise FlatbushError("Data not yet indexed - call index.finish().")
  }
  let results : Array[Int] = []
  if self.num_items == 0 {
    return results
  }
  let boxes = self.boxes
  let level_bounds = self.level_bounds
  let indices = self.indices
  let node_size = self.node_size
  let cap = (level_bounds.length() + 1) * node_size * 2 + 8
  let stack = FixedArray::make(cap, 0)
  let mut top = 0
  stack[top] = boxes.length() - 4
  stack[top + 1] = level_bounds.length() - 1
  top = top + 2
  while top > 0 {
    top = top - 2
    let level = stack[top + 1]
    let node_index = stack[top]
    if (node_index & 1) == 1 {
      self.collect_contained(node_index - 1, level, results, filter)
      continue
    }
    let end = int_min(node_index + node_size * 4, level_bounds[level])
    let is_node = level != 0
    let mut pos = node_index
    while pos < end {
      let x0 = boxes[pos]
      let y0 = boxes[pos + 1]
      let x1 = boxes[pos + 2]
      let y1 = boxes[pos + 3]
      if max_x < x0 || max_y < y0 || min_x > x1 || min_y > y1 {
        pos = pos + 4
        continue
      }
      let index = indices[pos >> 2]
      if is_node {
        // Node offsets are multiples of four, so bit 0 flags full containment.
        let c : Int = if min_x <= x0 && min_y <= y0 && max_x >= x1 && max_y >= y1 {
          1
        } else {
          0
        }
        stack[top] = index | c
        stack[top + 1] = level - 1
        top = top + 2
      } else {
        match filter {
          None => results.push(index)
          Some(f) =>
            if f(index, x0, y0, x1, y1) {
              results.push(index)
            }
        }
      }
      pos = pos + 4
    }
  }
  results
}

/// Collect all leaves of a subtree fully inside the query, sweeping the
/// contiguous leaf range without intersection tests.
fn Flatbush::collect_contained(
  self : Flatbush,
  pos0 : Int,
  level : Int,
  results : Array[Int],
  filter : ((Int, Double, Double, Double, Double) -> Bool)?,
) -> Unit {
  let boxes = self.boxes
  let indices = self.indices
  let node_size = self.node_size
  let mut pos = pos0
  let mut span = node_size * 4
  let mut l = level
  while l > 0 {
    pos = indices[pos >> 2]
    span = span * node_size
    l = l - 1
  }
  let leaf_end = int_min(pos + span, self.num_items * 4)
  match filter {
    None => {
      let mut p = pos
      while p < leaf_end {
        results.push(indices[p >> 2])
        p = p + 4
      }
    }
    Some(f) => {
      let mut p = pos
      while p < leaf_end {
        let index = indices[p >> 2]
        if f(index, boxes[p], boxes[p + 1], boxes[p + 2], boxes[p + 3]) {
          results.push(index)
        }
        p = p + 4
      }
    }
  }
}

/// Check whether any item intersects or touches the bounding box.
pub fn Flatbush::collides(
  self : Flatbush,
  min_x : Double,
  min_y : Double,
  max_x : Double,
  max_y : Double,
  filter? : (Int, Double, Double, Double, Double) -> Bool,
) -> Bool raise FlatbushError {
  if self.pos != self.boxes.length() {
    raise FlatbushError("Data not yet indexed - call index.finish().")
  }
  if self.num_items == 0 {
    return false
  }
  let boxes = self.boxes
  let level_bounds = self.level_bounds
  let indices = self.indices
  let node_size = self.node_size
  let cap = (level_bounds.length() + 1) * node_size * 2 + 8
  let stack = FixedArray::make(cap, 0)
  let mut top = 0
  stack[top] = boxes.length() - 4
  stack[top + 1] = level_bounds.length() - 1
  top = top + 2
  while top > 0 {
    top = top - 2
    let level = stack[top + 1]
    let node_index = stack[top]
    let end = int_min(node_index + node_size * 4, level_bounds[level])
    let is_node = level != 0
    let mut pos = node_index
    while pos < end {
      let x0 = boxes[pos]
      let y0 = boxes[pos + 1]
      let x1 = boxes[pos + 2]
      let y1 = boxes[pos + 3]
      if max_x < x0 || max_y < y0 || min_x > x1 || min_y > y1 {
        pos = pos + 4
        continue
      }
      let index = indices[pos >> 2]
      if is_node {
        match filter {
          None =>
            // a node fully inside the query has an item inside it too
            if min_x <= x0 && min_y <= y0 && max_x >= x1 && max_y >= y1 {
              return true
            }
          Some(_) => ()
        }
        stack[top] = index
        stack[top + 1] = level - 1
        top = top + 2
      } else {
        match filter {
          None => return true
          Some(f) =>
            if f(index, x0, y0, x1, y1) {
              return true
            }
        }
      }
      pos = pos + 4
    }
  }
  false
}

/// Search items in order of distance from the given point.
pub fn Flatbush::neighbors(
  self : Flatbush,
  x : Double,
  y : Double,
  max_results~ : Double = 1.0 / 0.0,
  max_distance~ : Double = 1.0 / 0.0,
  filter? : (Int) -> Bool,
) -> Array[Int] raise FlatbushError {
  if self.pos != self.boxes.length() {
    raise FlatbushError("Data not yet indexed - call index.finish().")
  }
  let results : Array[Int] = []
  if max_results == 0.0 || self.num_items == 0 || x != x || y != y {
    return results
  }
  let boxes = self.boxes
  let level_bounds = self.level_bounds
  let indices = self.indices
  let node_size = self.node_size
  let node_size4 = node_size * 4
  // For a single nearest neighbor, keep the best leaf outside the heap.
  let track_nearest = max_results == 1.0
  let mut bound = max_distance * max_distance
  let mut nearest = -1
  let heap = Heap::make()
  heap.push(boxes.length() - 4, 0.0)
  while heap.size > 0 {
    // No queued subtree can improve on the best leaf already found.
    if track_nearest && nearest != -1 && heap.dists[0] >= bound {
      break
    }
    let top = heap.ids[0]
    heap.pop()
    // A leaf in the queue is the next result in distance order.
    if (top & 1) == 1 {
      results.push(top >> 1)
      if results.length().to_double() == max_results {
        break
      }
      continue
    }
    let mut level = 0
    while top >= level_bounds[level] {
      level = level + 1
    }
    let end = int_min(top + node_size4, level_bounds[level])
    let mut pos = top
    while pos < end {
      let b_min_x = boxes[pos]
      let b_min_y = boxes[pos + 1]
      let b_max_x = boxes[pos + 2]
      let b_max_y = boxes[pos + 3]
      let dx = dmax(dmax(0.0, b_min_x - x), x - b_max_x)
      let dy = dmax(dmax(0.0, b_min_y - y), y - b_max_y)
      let dist = dx * dx + dy * dy
      if dist > bound {
        pos = pos + 4
        continue
      }
      let child_index = indices[pos >> 2]
      if level == 0 {
        let pass = match filter {
          None => true
          Some(f) => f(child_index)
        }
        if pass {
          if track_nearest {
            nearest = child_index
            bound = dist
          } else {
            heap.push((child_index << 1) | 1, dist)
          }
        }
      } else {
        heap.push(child_index, dist)
      }
      pos = pos + 4
    }
  }
  if nearest != -1 {
    results.push(nearest)
  }
  results
}

/// Four 8-bit radix passes (small inputs).
fn radix_sort4(
  values : FixedArray[Int],
  indices : FixedArray[Int],
  n : Int,
  counts : FixedArray[Int],
) -> Unit {
  let mut i = 0
  while i < 1024 {
    counts[i] = 0
    i = i + 1
  }
  i = 0
  while i < n {
    let k = values[i]
    counts[k & 255] = counts[k & 255] + 1
    counts[256 + ((k >> 8) & 255)] = counts[256 + ((k >> 8) & 255)] + 1
    counts[512 + ((k >> 16) & 255)] = counts[512 + ((k >> 16) & 255)] + 1
    counts[768 + ((k >> 24) & 255)] = counts[768 + ((k >> 24) & 255)] + 1
    i = i + 1
  }
  let mut a = n
  let mut b = 0
  let mut c = n
  let mut d = 0
  i = 0
  while i < 256 {
    let x = counts[i]
    let y = counts[256 + i]
    let z = counts[512 + i]
    let w = counts[768 + i]
    counts[i] = a
    counts[256 + i] = b
    counts[512 + i] = c
    counts[768 + i] = d
    a = a + x
    b = b + y
    c = c + z
    d = d + w
    i = i + 1
  }
  i = 0
  while i < n {
    let slot = counts[values[i] & 255]
    counts[values[i] & 255] = slot + 1
    values[slot] = i
    i = i + 1
  }
  i = 0
  while i < n {
    let id = values[n + i]
    let slot = counts[256 + ((values[id] >> 8) & 255)]
    counts[256 + ((values[id] >> 8) & 255)] = slot + 1
    indices[slot] = id
    i = i + 1
  }
  i = 0
  while i < n {
    let id = indices[i]
    let slot = counts[512 + ((values[id] >> 16) & 255)]
    counts[512 + ((values[id] >> 16) & 255)] = slot + 1
    values[slot] = id
    i = i + 1
  }
  i = 0
  while i < n {
    let id = values[n + i]
    let slot = counts[768 + ((values[id] >> 24) & 255)]
    counts[768 + ((values[id] >> 24) & 255)] = slot + 1
    indices[slot] = id
    i = i + 1
  }
}

/// Three radix passes of 11/11/10 bits (large inputs).
fn radix_sort3(
  values : FixedArray[Int],
  indices : FixedArray[Int],
  n : Int,
  counts : FixedArray[Int],
) -> Unit {
  let mut i = 0
  while i < 5120 {
    counts[i] = 0
    i = i + 1
  }
  i = 0
  while i < n {
    let k = values[i]
    counts[k & 2047] = counts[k & 2047] + 1
    counts[2048 + ((k >> 11) & 2047)] = counts[2048 + ((k >> 11) & 2047)] + 1
    counts[4096 + ((k >> 22) & 1023)] = counts[4096 + ((k >> 22) & 1023)] + 1
    i = i + 1
  }
  let mut lo = 0
  let mut mid = n
  let mut hi = 0
  i = 0
  while i < 2048 {
    let c = counts[i]
    counts[i] = lo
    lo = lo + c
    let d = counts[2048 + i]
    counts[2048 + i] = mid
    mid = mid + d
    if i < 1024 {
      let e = counts[4096 + i]
      counts[4096 + i] = hi
      hi = hi + e
    }
    i = i + 1
  }
  i = 0
  while i < n {
    let slot = counts[values[i] & 2047]
    counts[values[i] & 2047] = slot + 1
    indices[slot] = i
    i = i + 1
  }
  i = 0
  while i < n {
    let id = indices[i]
    let slot = counts[2048 + ((values[id] >> 11) & 2047)]
    counts[2048 + ((values[id] >> 11) & 2047)] = slot + 1
    values[slot] = id
    i = i + 1
  }
  i = 0
  while i < n {
    let id = values[n + i]
    let slot = counts[4096 + ((values[id] >> 22) & 1023)]
    counts[4096 + ((values[id] >> 22) & 1023)] = slot + 1
    indices[slot] = id
    i = i + 1
  }
}

// Hilbert curve: process four levels at a time via a 1024-entry table.
let hilbert_table_ref : Ref[FixedArray[Int]] = Ref(FixedArray::make(0, 0))

fn hilbert_table() -> FixedArray[Int] {
  if hilbert_table_ref.val.length() == 0 {
    let t = FixedArray::make(1024, 0)
    let mut i = 0
    while i < 1024 {
      let mut state = i & (SWAP | FLIP)
      let mut value = 0
      let mut bit = 3
      while bit >= 0 {
        let mut x = (i >> (bit + 4)) & 1
        let mut y = (i >> bit) & 1
        if (state & SWAP) != 0 {
          let tmp = x
          x = y
          y = tmp
        }
        if (state & FLIP) != 0 {
          x = x ^ 1
          y = y ^ 1
        }
        value = (value << 2) | (x << 1) | (x ^ y)
        // First and last quadrants change the subcurve orientation.
        if y == 0 {
          state = if x != 0 {
            state ^ (SWAP | FLIP)
          } else {
            state ^ SWAP
          }
        }
        bit = bit - 1
      }
      t[i] = state | value
      i = i + 1
    }
    hilbert_table_ref.val = t
  }
  hilbert_table_ref.val
}

fn hilbert(x : Int, y : Int) -> Int {
  let table = hilbert_table()
  let mut value = 0
  let mut entry = 0
  let mut shift = 12
  while shift >= 0 {
    let xy = (((x >> shift) & 15) << 4) | ((y >> shift) & 15)
    entry = table[(entry & (SWAP | FLIP)) | xy]
    value = (value << 8) | (entry & 255)
    shift = shift - 4
  }
  value
}

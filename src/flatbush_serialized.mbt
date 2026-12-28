// Serialization (`serialize` / `from_bytes`) and `trim`, mirroring the
// upstream mourner/flatbush v3 binary format byte-for-byte. Derived from
// mourner/flatbush's upstream implementation, licensed under the ISC license:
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

/// Total tree node count and per-level end offsets, computed exactly as the
/// upstream constructor does (an empty index still gets a root node above
/// its empty leaf level).
fn compute_tree(num_items : Int, node_size : Int) -> (Int, Array[Int]) {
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
  (num_nodes, level_bounds)
}

fn read_u16le(arr : FixedArray[Byte], o : Int) -> Int {
  (arr[o].to_int()) | ((arr[o + 1].to_int()) << 8)
}

fn read_u32le(arr : FixedArray[Byte], o : Int) -> Int {
  let v : Int64 = arr[o].to_int64() |
    (arr[o + 1].to_int64() << 8) |
    (arr[o + 2].to_int64() << 16) |
    (arr[o + 3].to_int64() << 24)
  // reinterpret the lower 32 bits, exactly like an upstream Uint32 read
  v.to_int()
}

fn read_u64le(arr : FixedArray[Byte], o : Int) -> UInt64 {
  let v : Int64 = arr[o].to_int64() |
    (arr[o + 1].to_int64() << 8) |
    (arr[o + 2].to_int64() << 16) |
    (arr[o + 3].to_int64() << 24) |
    (arr[o + 4].to_int64() << 32) |
    (arr[o + 5].to_int64() << 40) |
    (arr[o + 6].to_int64() << 48) |
    (arr[o + 7].to_int64() << 56)
  v.reinterpret_as_uint64()
}

/// Serialize the finished index into the upstream v3 binary format:
/// byte `0xfb`, byte `(3 << 4) + 8` (format version + Float64 array type),
/// nodeSize (u16le), numItems (u32le), then `numNodes * 4` f64 box
/// coordinates and `numNodes` child/item indices as u16 (when
/// `numNodes < 16384`) or u32 — the layout produced by upstream
/// `index.data` and accepted by upstream `Flatbush.from`. The result can be
/// transferred between threads or persisted and reconstructed later with
/// `Flatbush::from_bytes`. The index must be finished; otherwise this
/// raises, mirroring the query guards.
pub fn Flatbush::serialize(self : Flatbush) -> Bytes raise FlatbushError {
  if self.pos != self.boxes.length() {
    raise FlatbushError("Data not yet indexed - call index.finish().")
  }
  let num_nodes = self.boxes.length() / 4
  let idx_width = if num_nodes < 16384 { 2 } else { 4 }
  let total = 8 + num_nodes * 4 * 8 + num_nodes * idx_width
  let buf : FixedArray[Byte] = FixedArray::make(total, b'\x00')
  buf[0] = b'\xfb'
  // (version 3 << 4) + Float64 type index 8
  let version_and_type : Int = 0x38
  buf[1] = version_and_type.to_byte()
  buf.unsafe_write_uint16_le(2, self.node_size.to_uint16())
  buf.unsafe_write_uint32_le(4, self.num_items.reinterpret_as_uint())
  let boxes = self.boxes
  let mut o = 8
  let mut i = 0
  let count = num_nodes * 4
  while i < count {
    buf.unsafe_write_uint64_le(
      o,
      boxes[i].reinterpret_as_int64().reinterpret_as_uint64(),
    )
    o = o + 8
    i = i + 1
  }
  let indices = self.indices
  i = 0
  if idx_width == 2 {
    while i < num_nodes {
      buf.unsafe_write_uint16_le(o, indices[i].to_uint16())
      o = o + 2
      i = i + 1
    }
  } else {
    while i < num_nodes {
      buf.unsafe_write_uint32_le(o, indices[i].reinterpret_as_uint())
      o = o + 4
      i = i + 1
    }
  }
  buf.unsafe_reinterpret_as_bytes()
}

/// Reconstruct an index from the upstream v3 binary format produced by
/// `serialize` (or by upstream `index.data` / `Flatbush.from`). The
/// returned index is fully built: queries work immediately. `byte_offset`
/// locates the Flatbush buffer inside a larger byte sequence and must be
/// 8-byte aligned, mirroring the upstream `Flatbush.from(data, byteOffset)`.
pub fn Flatbush::from_bytes(
  data : Bytes,
  byte_offset~ : Int = 0,
) -> Flatbush raise FlatbushError {
  if byte_offset % 8 != 0 {
    raise FlatbushError("byteOffset must be 8-byte aligned.")
  }
  let arr = data.to_fixedarray()
  if arr.length() < byte_offset + 8 {
    raise FlatbushError("Data is too small to hold a Flatbush buffer.")
  }
  if arr[byte_offset].to_int() != 0xfb {
    raise FlatbushError("Data does not appear to be in a Flatbush format.")
  }
  let version_and_type = arr[byte_offset + 1].to_int()
  let version = (version_and_type >> 4) & 15
  if version != 3 {
    raise FlatbushError("Got v\{version} data when expected v3.")
  }
  let type_index = version_and_type & 15
  if type_index != 8 {
    raise FlatbushError(
      "Unsupported array type index \{type_index} - this port always stores Float64 (8).",
    )
  }
  let node_size_raw = read_u16le(arr, byte_offset + 2)
  // clamp exactly like the upstream constructor
  let node_size = if node_size_raw < 2 {
    2
  } else {
    int_min(node_size_raw, 65535)
  }
  let num_items = read_u32le(arr, byte_offset + 4)
  if num_items < 0 {
    raise FlatbushError("numItems above 2^31 is not supported by this port.")
  }
  let (num_nodes, level_bounds) = compute_tree(num_items, node_size)
  let idx_width = if num_nodes < 16384 { 2 } else { 4 }
  let expected = 8 + num_nodes * 4 * 8 + num_nodes * idx_width
  if arr.length() < byte_offset + expected {
    raise FlatbushError(
      "Data is too small: expected at least \{expected} bytes, got \{arr.length()}.",
    )
  }
  let boxes : FixedArray[Double] = FixedArray::make(num_nodes * 4, 0.0)
  let mut o = byte_offset + 8
  let mut i = 0
  while i < num_nodes * 4 {
    boxes[i] = read_u64le(arr, o).reinterpret_as_double()
    o = o + 8
    i = i + 1
  }
  let indices : FixedArray[Int] = FixedArray::make(num_nodes, 0)
  i = 0
  while i < num_nodes {
    indices[i] = if idx_width == 2 {
      read_u16le(arr, o)
    } else {
      read_u32le(arr, o)
    }
    o = o + idx_width
    i = i + 1
  }
  // Bounds come from the root box, mirroring the upstream readRoot(): NaN
  // in any stored coordinate reaches the root and is rejected here. An
  // empty index keeps the constructor's +/-Infinity bounds.
  let mut min_x = pos_inf
  let mut min_y = pos_inf
  let mut max_x = neg_inf
  let mut max_y = neg_inf
  if num_items > 0 {
    let r = num_nodes * 4 - 4
    let bx = boxes[r]
    let by = boxes[r + 1]
    let bx2 = boxes[r + 2]
    let by2 = boxes[r + 3]
    if bx.is_nan() || by.is_nan() || bx2.is_nan() || by2.is_nan() {
      raise FlatbushError("Data has items with NaN coordinates.")
    }
    min_x = bx
    min_y = by
    max_x = bx2
    max_y = by2
  }
  {
    num_items,
    node_size,
    boxes,
    indices,
    level_bounds,
    // mark as fully indexed so queries pass the finish() guard
    pos: num_nodes * 4,
    min_x,
    min_y,
    max_x,
    max_y,
  }
}

/// Shrink the index to the rectangles actually added, when fewer than the
/// allocated `num_items`. Mirrors the upstream `trim()`: a no-op when
/// nothing was over-allocated (including after `finish()`), otherwise
/// rebuilds the tree layout so a subsequent `serialize` emits a buffer
/// without the unused tail. Must be called before `finish()`.
pub fn Flatbush::trim(self : Flatbush) -> Unit {
  let added = self.pos >> 2
  if added >= self.num_items {
    return
  }
  let (num_nodes, level_bounds) = compute_tree(added, self.node_size)
  let boxes : FixedArray[Double] = FixedArray::make(num_nodes * 4, 0.0)
  let mut i = 0
  while i < added * 4 {
    boxes[i] = self.boxes[i]
    i = i + 1
  }
  self.boxes = boxes
  self.indices = FixedArray::make(num_nodes, 0)
  self.level_bounds = level_bounds
  self.num_items = added
  self.pos = added * 4
}

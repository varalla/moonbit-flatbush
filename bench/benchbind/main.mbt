// Lean JS binding for benchmarks (no JSON serialization overhead): the
// dataset is generated inside MoonBit with a deterministic integer formula
// that bench.mjs replicates exactly, so no per-item FFI happens during
// build. Query exports return hit counts only; the result array is still
// allocated internally, matching the work done by upstream search().
//
// Built into _build/js/release/build/bench/benchbind/benchbind.js by
// `moon build --target js bench/benchbind --release`.

let coords : Ref[FixedArray[Double]] = Ref(FixedArray::make(0, 0.0))
let index_ref : Ref[Option[@fb.Flatbush]] = Ref(None)

/// Generate the deterministic dataset: rect i spans
/// x = (i % 997) .. +1+(i%5), y = ((i/997) % 997) .. +1+(i%3).
/// bench.mjs replicates this formula for the upstream side.
#export_name("bench_gen")
pub fn bench_gen(count : Int) -> Int {
  let arr = FixedArray::make(count * 4, 0.0)
  let mut i = 0
  while i < count {
    let x = (i % 997).to_double()
    let y = ((i / 997) % 997).to_double()
    let w = 1.0 + (i % 5).to_double()
    let h = 1.0 + (i % 3).to_double()
    arr[i * 4] = x
    arr[i * 4 + 1] = y
    arr[i * 4 + 2] = x + w
    arr[i * 4 + 3] = y + h
    i = i + 1
  }
  coords.val = arr
  count
}

/// Build and finish the index from the generated dataset. Returns the
/// indexed count, or -1 on failure.
#export_name("bench_build")
pub fn bench_build() -> Int {
  let arr = coords.val
  let count = arr.length() / 4
  let index = @fb.Flatbush::new(num_items=count)
  let mut i = 0
  while i < count {
    let _id = index.add(
      arr[i * 4],
      arr[i * 4 + 1],
      max_x=Some(arr[i * 4 + 2]),
      max_y=Some(arr[i * 4 + 3]),
    )
    i = i + 1
  }
  let r : Result[Int, @fb.FlatbushError] = try {
    index.finish()
    Ok(count)
  } catch {
    e => Err(e)
  }
  match r {
    Ok(n) => {
      index_ref.val = Some(index)
      n
    }
    Err(_) => -1
  }
}

/// bbox search; returns the number of hits (0 when no index exists).
#export_name("bench_search")
pub fn bench_search(
  min_x : Double,
  min_y : Double,
  max_x : Double,
  max_y : Double,
) -> Int {
  match index_ref.val {
    None => 0
    Some(index) => {
      let r : Result[Int, @fb.FlatbushError] = try {
        Ok(index.search(min_x, min_y, max_x, max_y).length())
      } catch {
        e => Err(e)
      }
      match r {
        Ok(n) => n
        Err(_) => 0
      }
    }
  }
}

/// Whether any rectangle intersects the bbox: 1 = yes, 0 = no.
#export_name("bench_collides")
pub fn bench_collides(
  min_x : Double,
  min_y : Double,
  max_x : Double,
  max_y : Double,
) -> Int {
  match index_ref.val {
    None => 0
    Some(index) => {
      let r : Result[Int, @fb.FlatbushError] = try {
        Ok(if index.collides(min_x, min_y, max_x, max_y) { 1 } else { 0 })
      } catch {
        e => Err(e)
      }
      match r {
        Ok(n) => n
        Err(_) => 0
      }
    }
  }
}

/// k-nearest rectangles to a point; returns min(k, hits) as a count.
#export_name("bench_neighbors")
pub fn bench_neighbors(x : Double, y : Double, k : Int) -> Int {
  match index_ref.val {
    None => 0
    Some(index) => {
      let r : Result[Int, @fb.FlatbushError] = try {
        Ok(index.neighbors(x, y, max_results=k.to_double()).length())
      } catch {
        e => Err(e)
      }
      match r {
        Ok(n) => n
        Err(_) => 0
      }
    }
  }
}

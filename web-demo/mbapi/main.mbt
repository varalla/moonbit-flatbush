// Browser binding for moonbit-flatbush, built into web-demo/mbapi.js by
// `moon build --target js web-demo/mbapi` (see moon.pkg `link.js.exports`).
//
// Data contract with app.js (set globals before calling fb_build):
//   globalThis.__FB_MINX(i) / __FB_MINY(i) / __FB_MAXX(i) / __FB_MAXY(i)
//   per-rectangle coordinate accessors over the ORIGINAL input order.
//
// Note: query results carry original item ids; the tree reorders its internal
// box storage at finish(), so result coordinates are resolved here through
// the JS accessors, never through the library's internal arrays.

extern "js" fn js_minx(i : Int) -> Double = "globalThis.__FB_MINX"
extern "js" fn js_miny(i : Int) -> Double = "globalThis.__FB_MINY"
extern "js" fn js_maxx(i : Int) -> Double = "globalThis.__FB_MAXX"
extern "js" fn js_maxy(i : Int) -> Double = "globalThis.__FB_MAXY"

let index_ref : Ref[Option[@fb.Flatbush]] = Ref(None)

/// Library version tag, also used as a smoke test for the JS binding.
#export_name("fb_version")
pub fn fb_version() -> String {
  "varalla/flatbush 0.1.0 (MoonBit JS backend)"
}

/// Read `count` rectangles from JS-provided accessors and build the index.
/// Returns the number of indexed rectangles, or -1 on build failure.
#export_name("fb_build")
pub fn fb_build(count : Int) -> Int {
  let index = @fb.Flatbush::new(num_items=count)
  let mut i = 0
  while i < count {
    let _id = index.add(
      js_minx(i),
      js_miny(i),
      max_x=Some(js_maxx(i)),
      max_y=Some(js_maxy(i)),
    )
    i = i + 1
  }
  let r : Result[Unit, @fb.FlatbushError] = try {
    Ok(index.finish())
  } catch {
    e => Err(e)
  }
  match r {
    Ok(_) => {
      index_ref.val = Some(index)
      count
    }
    Err(_) => -1
  }
}

/// Overall index bounds as JSON, or "{}" when no index exists.
#export_name("fb_bounds")
pub fn fb_bounds() -> String {
  match index_ref.val {
    None => "{}"
    Some(index) =>
      "{\"minx\":\{index.min_x},\"miny\":\{index.min_y},\"maxx\":\{index.max_x},\"maxy\":\{index.max_y}}"
  }
}

/// Serialize one result as [id, minX, minY, maxX, maxY] (original order).
fn write_rect(buf : StringBuilder, id : Int) -> Unit {
  buf.write_string("[\{id},\{js_minx(id)},\{js_miny(id)},\{js_maxx(id)},\{js_maxy(id)}]")
}

/// bbox search; returns JSON array of [id, minX, minY, maxX, maxY]
#export_name("fb_search")
pub fn fb_search(min_x : Double, min_y : Double, max_x : Double, max_y : Double) -> String {
  match index_ref.val {
    None => "[]"
    Some(index) => {
      let r : Result[Array[Int], @fb.FlatbushError] = try {
        Ok(index.search(min_x, min_y, max_x, max_y))
      } catch {
        e => Err(e)
      }
      match r {
        Ok(hits) => {
          let buf = StringBuilder()
          buf.write_string("[")
          let mut k = 0
          for id in hits {
            if k > 0 {
              buf.write_string(",")
            }
            write_rect(buf, id)
            k = k + 1
          }
          buf.write_string("]")
          buf.to_string()
        }
        Err(_) => "[]"
      }
    }
  }
}

/// Whether any rectangle intersects the bbox: 1 = yes, 0 = no, -1 = no index.
#export_name("fb_collides")
pub fn fb_collides(min_x : Double, min_y : Double, max_x : Double, max_y : Double) -> Int {
  match index_ref.val {
    None => -1
    Some(index) => {
      let r : Result[Bool, @fb.FlatbushError] = try {
        Ok(index.collides(min_x, min_y, max_x, max_y))
      } catch {
        e => Err(e)
      }
      match r {
        Ok(true) => 1
        Ok(false) => 0
        Err(_) => -1
      }
    }
  }
}

/// k-nearest rectangles to a point; returns JSON array of [id, minX, minY, maxX, maxY]
#export_name("fb_neighbors")
pub fn fb_neighbors(x : Double, y : Double, k : Int) -> String {
  match index_ref.val {
    None => "[]"
    Some(index) => {
      let r : Result[Array[Int], @fb.FlatbushError] = try {
        Ok(index.neighbors(x, y, max_results=k.to_double()))
      } catch {
        e => Err(e)
      }
      match r {
        Ok(ids) => {
          let buf = StringBuilder()
          buf.write_string("[")
          let mut n = 0
          for id in ids {
            if n > 0 {
              buf.write_string(",")
            }
            write_rect(buf, id)
            n = n + 1
          }
          buf.write_string("]")
          buf.to_string()
        }
        Err(_) => "[]"
      }
    }
  }
}

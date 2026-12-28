// Browser binding artifact for moonbit-flatbush, built by
// `moon build --target js web-demo/mbapi`.
//
// Third-party license attribution:
//   - Bundled MoonBit runtime/standard-library code is from moonbitlang/core,
//     licensed under Apache-2.0 (© International Digital Economy Academy and
//     contributors). The full Apache-2.0 text and the upstream NOTICE content
//     are reproduced in THIRD_PARTY_NOTICES.md at the repository root.
//   - The ported static Hilbert R-tree derives from mourner/flatbush
//     (ISC notice in the same file).
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPC13ref3RefGAiE(param0) {
  this.val = param0;
}
function _M0TPC13ref3RefGORP37varalla8flatbush3src8FlatbushE(param0) {
  this.val = param0;
}
function _M0TP37varalla8flatbush3src4Heap(param0, param1, param2) {
  this.ids = param0;
  this.dists = param1;
  this.size = param2;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP37varalla8flatbush3src8Flatbush(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.num_items = param0;
  this.node_size = param1;
  this.boxes = param2;
  this.indices = param3;
  this.level_bounds = param4;
  this.pos = param5;
  this.min_x = param6;
  this.min_y = param7;
  this.max_x = param8;
  this.max_y = param9;
}
function _M0DTPC16result6ResultGuRP37varalla8flatbush3src13FlatbushErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP37varalla8flatbush3src13FlatbushErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP37varalla8flatbush3src13FlatbushErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP37varalla8flatbush3src13FlatbushErrorE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error56varalla_2fflatbush_2fsrc_2eFlatbushError_2eFlatbushError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error56varalla_2fflatbush_2fsrc_2eFlatbushError_2eFlatbushError.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok.prototype.$tag = 1;
var _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__minx = globalThis.__FB_MINX;
var _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__miny = globalThis.__FB_MINY;
var _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxx = globalThis.__FB_MAXX;
var _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxy = globalThis.__FB_MAXY;
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0DTPB6ResultGuRP37varalla8flatbush3src13FlatbushErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGuRP37varalla8flatbush3src13FlatbushErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGuRP37varalla8flatbush3src13FlatbushErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGuRP37varalla8flatbush3src13FlatbushErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGbRP37varalla8flatbush3src13FlatbushErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGbRP37varalla8flatbush3src13FlatbushErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok.prototype.$tag = 1;
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP37varalla8flatbush3src8pos__inf = 1 / 0;
var _M0FP37varalla8flatbush3src8neg__inf = -1 / 0;
var _M0FP37varalla8flatbush3src19hilbert__table__ref = _M0MPC13ref3Ref3RefGAiE($make_array_len_and_init(0, 0));
var _M0FP37varalla8flatbush3src14radix__scratch = _M0MPC13ref3Ref3RefGAiE($make_array_len_and_init(0, 0));
var _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref = _M0MPC13ref3Ref3RefGORP37varalla8flatbush3src8FlatbushE(undefined);
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC13ref3Ref3RefGAiE(x) {
  return new _M0TPC13ref3RefGAiE(x);
}
function _M0MPC13ref3Ref3RefGORP37varalla8flatbush3src8FlatbushE(x) {
  return new _M0TPC13ref3RefGORP37varalla8flatbush3src8FlatbushE(x);
}
function _M0FP37varalla8flatbush3src4dmin(a, b) {
  if (a !== a || b !== b) {
    return 0 / 0;
  }
  return b < a ? b : a;
}
function _M0FP37varalla8flatbush3src4dmax(a, b) {
  if (a !== a || b !== b) {
    return 0 / 0;
  }
  return b > a ? b : a;
}
function _M0MP37varalla8flatbush3src4Heap4make() {
  return new _M0TP37varalla8flatbush3src4Heap($make_array_len_and_init(64, 0), $make_array_len_and_init(64, 0), 0);
}
function _M0MP37varalla8flatbush3src4Heap4push(self, id, dist) {
  const pos = self.size;
  self.size = pos + 1 | 0;
  if (pos === self.ids.length) {
    const cap = Math.imul(pos, 2) | 0;
    const ids = $make_array_len_and_init(cap, 0);
    const dists = $make_array_len_and_init(cap, 0);
    let i = 0;
    while (true) {
      if (i < pos) {
        const _tmp = i;
        const _tmp$2 = self.ids;
        const _tmp$3 = i;
        if (_tmp >>> 0 < ids.length) {
          ids[_tmp] = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
        } else {
          $oob();
        }
        const _tmp$4 = i;
        const _tmp$5 = self.dists;
        const _tmp$6 = i;
        if (_tmp$4 >>> 0 < dists.length) {
          dists[_tmp$4] = _tmp$6 >>> 0 < _tmp$5.length ? _tmp$5[_tmp$6] : $oob();
        } else {
          $oob();
        }
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    self.ids = ids;
    self.dists = dists;
  }
  const ids = self.ids;
  const dists = self.dists;
  let p = pos;
  while (true) {
    if (p > 0) {
      const parent = p - 1 >> 1;
      const d = parent >>> 0 < dists.length ? dists[parent] : $oob();
      if (dist >= d) {
        break;
      }
      const _tmp = p;
      if (_tmp >>> 0 < ids.length) {
        ids[_tmp] = parent >>> 0 < ids.length ? ids[parent] : $oob();
      } else {
        $oob();
      }
      const _tmp$2 = p;
      if (_tmp$2 >>> 0 < dists.length) {
        dists[_tmp$2] = d;
      } else {
        $oob();
      }
      p = parent;
      continue;
    } else {
      break;
    }
  }
  const _tmp = p;
  if (_tmp >>> 0 < ids.length) {
    ids[_tmp] = id;
  } else {
    $oob();
  }
  const _tmp$2 = p;
  if (_tmp$2 >>> 0 < dists.length) {
    dists[_tmp$2] = dist;
  } else {
    $oob();
  }
}
function _M0MP37varalla8flatbush3src4Heap3pop(self) {
  const ids = self.ids;
  const dists = self.dists;
  self.size = self.size - 1 | 0;
  const last = self.size;
  if (last === 0) {
    return undefined;
  }
  const id = last >>> 0 < ids.length ? ids[last] : $oob();
  const dist = last >>> 0 < dists.length ? dists[last] : $oob();
  const half = last >> 1;
  let pos = 0;
  while (true) {
    if (pos < half) {
      const left = (pos << 1) + 1 | 0;
      let child;
      const _tmp = left + 1 | 0;
      if ((_tmp >>> 0 < dists.length ? dists[_tmp] : $oob()) < (left >>> 0 < dists.length ? dists[left] : $oob())) {
        child = left + 1 | 0;
      } else {
        child = left;
      }
      if ((child >>> 0 < dists.length ? dists[child] : $oob()) >= dist) {
        break;
      }
      const _tmp$2 = pos;
      if (_tmp$2 >>> 0 < ids.length) {
        ids[_tmp$2] = child >>> 0 < ids.length ? ids[child] : $oob();
      } else {
        $oob();
      }
      const _tmp$3 = pos;
      if (_tmp$3 >>> 0 < dists.length) {
        dists[_tmp$3] = child >>> 0 < dists.length ? dists[child] : $oob();
      } else {
        $oob();
      }
      pos = child;
      continue;
    } else {
      break;
    }
  }
  const _tmp = pos;
  if (_tmp >>> 0 < ids.length) {
    ids[_tmp] = id;
  } else {
    $oob();
  }
  const _tmp$2 = pos;
  if (_tmp$2 >>> 0 < dists.length) {
    dists[_tmp$2] = dist;
  } else {
    $oob();
  }
}
function _M0MP37varalla8flatbush3src8Flatbush11new_2einner(num_items, node_size) {
  const ns0 = node_size === 0 ? 2 : node_size;
  const _p = 2 > ns0 ? 2 : ns0;
  const node_size$2 = 65535 < _p ? 65535 : _p;
  let n = num_items;
  let num_nodes = n;
  const level_bounds = new _M0TPB5ArrayGiE([], 0);
  _M0MPC15array5Array4pushGiE(level_bounds, Math.imul(n, 4) | 0);
  while (true) {
    n = n === 0 ? 1 : ((n + node_size$2 | 0) - 1 | 0) / node_size$2 | 0;
    num_nodes = num_nodes + n | 0;
    _M0MPC15array5Array4pushGiE(level_bounds, Math.imul(num_nodes, 4) | 0);
    if (n === 1) {
      break;
    }
    continue;
  }
  return new _M0TP37varalla8flatbush3src8Flatbush(num_items, node_size$2, $make_array_len_and_init(Math.imul(num_nodes, 4) | 0, 0), $make_array_len_and_init(num_nodes, 0), level_bounds, 0, _M0FP37varalla8flatbush3src8pos__inf, _M0FP37varalla8flatbush3src8pos__inf, _M0FP37varalla8flatbush3src8neg__inf, _M0FP37varalla8flatbush3src8neg__inf);
}
function _M0MP37varalla8flatbush3src8Flatbush11add_2einner(self, min_x, min_y, max_x, max_y) {
  let mx;
  if (max_x.$tag === 1) {
    const _Some = max_x;
    mx = _Some._0;
  } else {
    mx = min_x;
  }
  let my;
  if (max_y.$tag === 1) {
    const _Some = max_y;
    my = _Some._0;
  } else {
    my = min_y;
  }
  const pos = self.pos;
  const boxes = self.boxes;
  if (pos >>> 0 < boxes.length) {
    boxes[pos] = min_x;
  } else {
    $oob();
  }
  const _tmp = pos + 1 | 0;
  if (_tmp >>> 0 < boxes.length) {
    boxes[_tmp] = min_y;
  } else {
    $oob();
  }
  const _tmp$2 = pos + 2 | 0;
  if (_tmp$2 >>> 0 < boxes.length) {
    boxes[_tmp$2] = mx;
  } else {
    $oob();
  }
  const _tmp$3 = pos + 3 | 0;
  if (_tmp$3 >>> 0 < boxes.length) {
    boxes[_tmp$3] = my;
  } else {
    $oob();
  }
  self.pos = pos + 4 | 0;
  if (min_x < self.min_x) {
    self.min_x = min_x;
  }
  if (min_y < self.min_y) {
    self.min_y = min_y;
  }
  if (mx > self.max_x) {
    self.max_x = mx;
  }
  if (my > self.max_y) {
    self.max_y = my;
  }
  return pos >> 2;
}
function _M0FP37varalla8flatbush3src14hilbert__table() {
  if (_M0FP37varalla8flatbush3src19hilbert__table__ref.val.length === 0) {
    const t = $make_array_len_and_init(1024, 0);
    let i = 0;
    while (true) {
      if (i < 1024) {
        let state = i & 768;
        let value = 0;
        let bit = 3;
        while (true) {
          if (bit >= 0) {
            let x = i >> (bit + 4 | 0) & 1;
            let y = i >> bit & 1;
            if ((state & 256) !== 0) {
              const tmp = x;
              x = y;
              y = tmp;
            }
            if ((state & 512) !== 0) {
              x = x ^ 1;
              y = y ^ 1;
            }
            value = value << 2 | x << 1 | x ^ y;
            if (y === 0) {
              state = x !== 0 ? state ^ 768 : state ^ 256;
            }
            bit = bit - 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp = i;
        if (_tmp >>> 0 < t.length) {
          t[_tmp] = state | value;
        } else {
          $oob();
        }
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP37varalla8flatbush3src19hilbert__table__ref.val = t;
  }
  return _M0FP37varalla8flatbush3src19hilbert__table__ref.val;
}
function _M0FP37varalla8flatbush3src7hilbert(x, y) {
  const table = _M0FP37varalla8flatbush3src14hilbert__table();
  let value = 0;
  let entry = 0;
  let shift = 12;
  while (true) {
    if (shift >= 0) {
      const xy = (x >> shift & 15) << 4 | y >> shift & 15;
      const _tmp = entry & 768 | xy;
      entry = _tmp >>> 0 < table.length ? table[_tmp] : $oob();
      value = value << 8 | entry & 255;
      shift = shift - 4 | 0;
      continue;
    } else {
      break;
    }
  }
  return value;
}
function _M0FP37varalla8flatbush3src12radix__sort3(values, indices, n, counts) {
  let i = 0;
  while (true) {
    if (i < 5120) {
      const _tmp = i;
      if (_tmp >>> 0 < counts.length) {
        counts[_tmp] = 0;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i = 0;
  while (true) {
    if (i < n) {
      const _tmp = i;
      const k = _tmp >>> 0 < values.length ? values[_tmp] : $oob();
      const _tmp$2 = k & 2047;
      const _tmp$3 = k & 2047;
      if (_tmp$2 >>> 0 < counts.length) {
        counts[_tmp$2] = (_tmp$3 >>> 0 < counts.length ? counts[_tmp$3] : $oob()) + 1 | 0;
      } else {
        $oob();
      }
      const _tmp$4 = 2048 + (k >> 11 & 2047) | 0;
      const _tmp$5 = 2048 + (k >> 11 & 2047) | 0;
      if (_tmp$4 >>> 0 < counts.length) {
        counts[_tmp$4] = (_tmp$5 >>> 0 < counts.length ? counts[_tmp$5] : $oob()) + 1 | 0;
      } else {
        $oob();
      }
      const _tmp$6 = 4096 + (k >> 22 & 1023) | 0;
      const _tmp$7 = 4096 + (k >> 22 & 1023) | 0;
      if (_tmp$6 >>> 0 < counts.length) {
        counts[_tmp$6] = (_tmp$7 >>> 0 < counts.length ? counts[_tmp$7] : $oob()) + 1 | 0;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let lo = 0;
  let mid = n;
  let hi = 0;
  i = 0;
  while (true) {
    if (i < 2048) {
      const _tmp = i;
      const c = _tmp >>> 0 < counts.length ? counts[_tmp] : $oob();
      const _tmp$2 = i;
      if (_tmp$2 >>> 0 < counts.length) {
        counts[_tmp$2] = lo;
      } else {
        $oob();
      }
      lo = lo + c | 0;
      const _tmp$3 = 2048 + i | 0;
      const d = _tmp$3 >>> 0 < counts.length ? counts[_tmp$3] : $oob();
      const _tmp$4 = 2048 + i | 0;
      if (_tmp$4 >>> 0 < counts.length) {
        counts[_tmp$4] = mid;
      } else {
        $oob();
      }
      mid = mid + d | 0;
      if (i < 1024) {
        const _tmp$5 = 4096 + i | 0;
        const e = _tmp$5 >>> 0 < counts.length ? counts[_tmp$5] : $oob();
        const _tmp$6 = 4096 + i | 0;
        if (_tmp$6 >>> 0 < counts.length) {
          counts[_tmp$6] = hi;
        } else {
          $oob();
        }
        hi = hi + e | 0;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i = 0;
  while (true) {
    if (i < n) {
      const _tmp = i;
      const _tmp$2 = (_tmp >>> 0 < values.length ? values[_tmp] : $oob()) & 2047;
      const slot = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = i;
      const _tmp$4 = (_tmp$3 >>> 0 < values.length ? values[_tmp$3] : $oob()) & 2047;
      if (_tmp$4 >>> 0 < counts.length) {
        counts[_tmp$4] = slot + 1 | 0;
      } else {
        $oob();
      }
      if (slot >>> 0 < indices.length) {
        indices[slot] = i;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i = 0;
  while (true) {
    if (i < n) {
      const _tmp = i;
      const id = _tmp >>> 0 < indices.length ? indices[_tmp] : $oob();
      const _tmp$2 = 2048 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 11 & 2047) | 0;
      const slot = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = 2048 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 11 & 2047) | 0;
      if (_tmp$3 >>> 0 < counts.length) {
        counts[_tmp$3] = slot + 1 | 0;
      } else {
        $oob();
      }
      if (slot >>> 0 < values.length) {
        values[slot] = id;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i = 0;
  while (true) {
    if (i < n) {
      const _tmp = n + i | 0;
      const id = _tmp >>> 0 < values.length ? values[_tmp] : $oob();
      const _tmp$2 = 4096 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 22 & 1023) | 0;
      const slot = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = 4096 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 22 & 1023) | 0;
      if (_tmp$3 >>> 0 < counts.length) {
        counts[_tmp$3] = slot + 1 | 0;
      } else {
        $oob();
      }
      if (slot >>> 0 < indices.length) {
        indices[slot] = id;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP37varalla8flatbush3src12radix__sort4(values, indices, n, counts) {
  let i = 0;
  while (true) {
    if (i < 1024) {
      const _tmp = i;
      if (_tmp >>> 0 < counts.length) {
        counts[_tmp] = 0;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i = 0;
  while (true) {
    if (i < n) {
      const _tmp = i;
      const k = _tmp >>> 0 < values.length ? values[_tmp] : $oob();
      const _tmp$2 = k & 255;
      const _tmp$3 = k & 255;
      if (_tmp$2 >>> 0 < counts.length) {
        counts[_tmp$2] = (_tmp$3 >>> 0 < counts.length ? counts[_tmp$3] : $oob()) + 1 | 0;
      } else {
        $oob();
      }
      const _tmp$4 = 256 + (k >> 8 & 255) | 0;
      const _tmp$5 = 256 + (k >> 8 & 255) | 0;
      if (_tmp$4 >>> 0 < counts.length) {
        counts[_tmp$4] = (_tmp$5 >>> 0 < counts.length ? counts[_tmp$5] : $oob()) + 1 | 0;
      } else {
        $oob();
      }
      const _tmp$6 = 512 + (k >> 16 & 255) | 0;
      const _tmp$7 = 512 + (k >> 16 & 255) | 0;
      if (_tmp$6 >>> 0 < counts.length) {
        counts[_tmp$6] = (_tmp$7 >>> 0 < counts.length ? counts[_tmp$7] : $oob()) + 1 | 0;
      } else {
        $oob();
      }
      const _tmp$8 = 768 + (k >> 24 & 255) | 0;
      const _tmp$9 = 768 + (k >> 24 & 255) | 0;
      if (_tmp$8 >>> 0 < counts.length) {
        counts[_tmp$8] = (_tmp$9 >>> 0 < counts.length ? counts[_tmp$9] : $oob()) + 1 | 0;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let a = n;
  let b = 0;
  let c = n;
  let d = 0;
  i = 0;
  while (true) {
    if (i < 256) {
      const _tmp = i;
      const x = _tmp >>> 0 < counts.length ? counts[_tmp] : $oob();
      const _tmp$2 = 256 + i | 0;
      const y = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = 512 + i | 0;
      const z = _tmp$3 >>> 0 < counts.length ? counts[_tmp$3] : $oob();
      const _tmp$4 = 768 + i | 0;
      const w = _tmp$4 >>> 0 < counts.length ? counts[_tmp$4] : $oob();
      const _tmp$5 = i;
      if (_tmp$5 >>> 0 < counts.length) {
        counts[_tmp$5] = a;
      } else {
        $oob();
      }
      const _tmp$6 = 256 + i | 0;
      if (_tmp$6 >>> 0 < counts.length) {
        counts[_tmp$6] = b;
      } else {
        $oob();
      }
      const _tmp$7 = 512 + i | 0;
      if (_tmp$7 >>> 0 < counts.length) {
        counts[_tmp$7] = c;
      } else {
        $oob();
      }
      const _tmp$8 = 768 + i | 0;
      if (_tmp$8 >>> 0 < counts.length) {
        counts[_tmp$8] = d;
      } else {
        $oob();
      }
      a = a + x | 0;
      b = b + y | 0;
      c = c + z | 0;
      d = d + w | 0;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i = 0;
  while (true) {
    if (i < n) {
      const _tmp = i;
      const _tmp$2 = (_tmp >>> 0 < values.length ? values[_tmp] : $oob()) & 255;
      const slot = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = i;
      const _tmp$4 = (_tmp$3 >>> 0 < values.length ? values[_tmp$3] : $oob()) & 255;
      if (_tmp$4 >>> 0 < counts.length) {
        counts[_tmp$4] = slot + 1 | 0;
      } else {
        $oob();
      }
      if (slot >>> 0 < values.length) {
        values[slot] = i;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i = 0;
  while (true) {
    if (i < n) {
      const _tmp = n + i | 0;
      const id = _tmp >>> 0 < values.length ? values[_tmp] : $oob();
      const _tmp$2 = 256 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 8 & 255) | 0;
      const slot = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = 256 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 8 & 255) | 0;
      if (_tmp$3 >>> 0 < counts.length) {
        counts[_tmp$3] = slot + 1 | 0;
      } else {
        $oob();
      }
      if (slot >>> 0 < indices.length) {
        indices[slot] = id;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i = 0;
  while (true) {
    if (i < n) {
      const _tmp = i;
      const id = _tmp >>> 0 < indices.length ? indices[_tmp] : $oob();
      const _tmp$2 = 512 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 16 & 255) | 0;
      const slot = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = 512 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 16 & 255) | 0;
      if (_tmp$3 >>> 0 < counts.length) {
        counts[_tmp$3] = slot + 1 | 0;
      } else {
        $oob();
      }
      if (slot >>> 0 < values.length) {
        values[slot] = id;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i = 0;
  while (true) {
    if (i < n) {
      const _tmp = n + i | 0;
      const id = _tmp >>> 0 < values.length ? values[_tmp] : $oob();
      const _tmp$2 = 768 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 24 & 255) | 0;
      const slot = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = 768 + ((id >>> 0 < values.length ? values[id] : $oob()) >> 24 & 255) | 0;
      if (_tmp$3 >>> 0 < counts.length) {
        counts[_tmp$3] = slot + 1 | 0;
      } else {
        $oob();
      }
      if (slot >>> 0 < indices.length) {
        indices[slot] = id;
      } else {
        $oob();
      }
      i = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP37varalla8flatbush3src8Flatbush10read__root(self) {
  const boxes = self.boxes;
  if (self.num_items === 0) {
    self.pos = boxes.length;
    return new _M0DTPC16result6ResultGuRP37varalla8flatbush3src13FlatbushErrorE2Ok(undefined);
  }
  const pos = boxes.length - 4 | 0;
  const min_x = pos >>> 0 < boxes.length ? boxes[pos] : $oob();
  const _tmp = pos + 1 | 0;
  const min_y = _tmp >>> 0 < boxes.length ? boxes[_tmp] : $oob();
  const _tmp$2 = pos + 2 | 0;
  const max_x = _tmp$2 >>> 0 < boxes.length ? boxes[_tmp$2] : $oob();
  const _tmp$3 = pos + 3 | 0;
  const max_y = _tmp$3 >>> 0 < boxes.length ? boxes[_tmp$3] : $oob();
  if (min_x !== min_x || (min_y !== min_y || (max_x !== max_x || max_y !== max_y))) {
    return new _M0DTPC16result6ResultGuRP37varalla8flatbush3src13FlatbushErrorE3Err(new _M0DTPC15error5Error56varalla_2fflatbush_2fsrc_2eFlatbushError_2eFlatbushError("Data has items with NaN coordinates."));
  }
  self.pos = boxes.length;
  self.min_x = min_x;
  self.min_y = min_y;
  self.max_x = max_x;
  self.max_y = max_y;
  return new _M0DTPC16result6ResultGuRP37varalla8flatbush3src13FlatbushErrorE2Ok(undefined);
}
function _M0MP37varalla8flatbush3src8Flatbush6finish(self) {
  const added = self.pos >> 2;
  if (added !== self.num_items) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "Added ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, added);
    const _p$2 = " items when expected ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.num_items);
    const _p$3 = ".";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return new _M0DTPC16result6ResultGuRP37varalla8flatbush3src13FlatbushErrorE3Err(new _M0DTPC15error5Error56varalla_2fflatbush_2fsrc_2eFlatbushError_2eFlatbushError(_string_builder.val));
  }
  const boxes = self.boxes;
  const indices = self.indices;
  const level_bounds = self.level_bounds;
  const num_items = self.num_items;
  const node_size = self.node_size;
  const min_x = self.min_x;
  const min_y = self.min_y;
  if (num_items <= node_size) {
    let i = 0;
    while (true) {
      if (i < num_items) {
        const _tmp = i;
        if (_tmp >>> 0 < indices.length) {
          indices[_tmp] = i;
        } else {
          $oob();
        }
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    const w = self.max_x - min_x;
    const width = w === 0 ? 1 : w;
    const h = self.max_y - min_y;
    const height = h === 0 ? 1 : h;
    const hilbert_values = $make_array_len_and_init(Math.imul(num_items, 2) | 0, 0);
    const sx = (65535 + 0) / width;
    const sy = (65535 + 0) / height;
    let p = 0;
    let i = 0;
    while (true) {
      if (i < num_items) {
        const _tmp = p;
        const item_min_x = _tmp >>> 0 < boxes.length ? boxes[_tmp] : $oob();
        const _tmp$2 = p + 1 | 0;
        const item_min_y = _tmp$2 >>> 0 < boxes.length ? boxes[_tmp$2] : $oob();
        const _tmp$3 = p + 2 | 0;
        const item_max_x = _tmp$3 >>> 0 < boxes.length ? boxes[_tmp$3] : $oob();
        const _tmp$4 = p + 3 | 0;
        const item_max_y = _tmp$4 >>> 0 < boxes.length ? boxes[_tmp$4] : $oob();
        p = p + 4 | 0;
        const x = _M0MPC16double6Double7to__int(sx * ((item_min_x + item_max_x) / 2 - min_x));
        const y = _M0MPC16double6Double7to__int(sy * ((item_min_y + item_max_y) / 2 - min_y));
        const _tmp$5 = i;
        if (_tmp$5 >>> 0 < hilbert_values.length) {
          hilbert_values[_tmp$5] = _M0FP37varalla8flatbush3src7hilbert(x, y);
        } else {
          $oob();
        }
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (num_items < 2048) {
      _M0FP37varalla8flatbush3src12radix__sort4(hilbert_values, indices, num_items, $make_array_len_and_init(1024, 0));
    } else {
      if (_M0FP37varalla8flatbush3src14radix__scratch.val.length === 0) {
        _M0FP37varalla8flatbush3src14radix__scratch.val = $make_array_len_and_init(5120, 0);
      }
      _M0FP37varalla8flatbush3src12radix__sort3(hilbert_values, indices, num_items, _M0FP37varalla8flatbush3src14radix__scratch.val);
    }
    const col = $make_array_len_and_init(num_items, 0);
    let c = 0;
    while (true) {
      if (c < 4) {
        let k = c;
        let i$2 = 0;
        while (true) {
          if (i$2 < num_items) {
            const _tmp = i$2;
            const _tmp$2 = k;
            if (_tmp >>> 0 < col.length) {
              col[_tmp] = _tmp$2 >>> 0 < boxes.length ? boxes[_tmp$2] : $oob();
            } else {
              $oob();
            }
            k = k + 4 | 0;
            i$2 = i$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let k2 = c;
        let i2 = 0;
        while (true) {
          if (i2 < num_items) {
            const _tmp = k2;
            const _tmp$2 = i2;
            const _tmp$3 = _tmp$2 >>> 0 < indices.length ? indices[_tmp$2] : $oob();
            if (_tmp >>> 0 < boxes.length) {
              boxes[_tmp] = _tmp$3 >>> 0 < col.length ? col[_tmp$3] : $oob();
            } else {
              $oob();
            }
            k2 = k2 + 4 | 0;
            i2 = i2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        c = c + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let pos = Math.imul(num_items, 4) | 0;
  let read_pos = 0;
  let i = 0;
  while (true) {
    if (i < (level_bounds.len - 1 | 0)) {
      const _bind = i;
      if (_bind < 0 || _bind >= level_bounds.len) {
        $panic();
      }
      const end = level_bounds.buf[_bind];
      while (true) {
        if (read_pos < end) {
          const node_index = read_pos;
          const _tmp = read_pos;
          let node_min_x = _tmp >>> 0 < boxes.length ? boxes[_tmp] : $oob();
          const _tmp$2 = read_pos + 1 | 0;
          let node_min_y = _tmp$2 >>> 0 < boxes.length ? boxes[_tmp$2] : $oob();
          const _tmp$3 = read_pos + 2 | 0;
          let node_max_x = _tmp$3 >>> 0 < boxes.length ? boxes[_tmp$3] : $oob();
          const _tmp$4 = read_pos + 3 | 0;
          let node_max_y = _tmp$4 >>> 0 < boxes.length ? boxes[_tmp$4] : $oob();
          read_pos = read_pos + 4 | 0;
          let j = 1;
          while (true) {
            if (j < node_size && read_pos < end) {
              const _tmp$5 = node_min_x;
              const _tmp$6 = read_pos;
              node_min_x = _M0FP37varalla8flatbush3src4dmin(_tmp$5, _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob());
              const _tmp$7 = node_min_y;
              const _tmp$8 = read_pos + 1 | 0;
              node_min_y = _M0FP37varalla8flatbush3src4dmin(_tmp$7, _tmp$8 >>> 0 < boxes.length ? boxes[_tmp$8] : $oob());
              const _tmp$9 = node_max_x;
              const _tmp$10 = read_pos + 2 | 0;
              node_max_x = _M0FP37varalla8flatbush3src4dmax(_tmp$9, _tmp$10 >>> 0 < boxes.length ? boxes[_tmp$10] : $oob());
              const _tmp$11 = node_max_y;
              const _tmp$12 = read_pos + 3 | 0;
              node_max_y = _M0FP37varalla8flatbush3src4dmax(_tmp$11, _tmp$12 >>> 0 < boxes.length ? boxes[_tmp$12] : $oob());
              read_pos = read_pos + 4 | 0;
              j = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$5 = pos >> 2;
          if (_tmp$5 >>> 0 < indices.length) {
            indices[_tmp$5] = node_index;
          } else {
            $oob();
          }
          const _tmp$6 = pos;
          if (_tmp$6 >>> 0 < boxes.length) {
            boxes[_tmp$6] = node_min_x;
          } else {
            $oob();
          }
          const _tmp$7 = pos + 1 | 0;
          if (_tmp$7 >>> 0 < boxes.length) {
            boxes[_tmp$7] = node_min_y;
          } else {
            $oob();
          }
          const _tmp$8 = pos + 2 | 0;
          if (_tmp$8 >>> 0 < boxes.length) {
            boxes[_tmp$8] = node_max_x;
          } else {
            $oob();
          }
          const _tmp$9 = pos + 3 | 0;
          if (_tmp$9 >>> 0 < boxes.length) {
            boxes[_tmp$9] = node_max_y;
          } else {
            $oob();
          }
          pos = pos + 4 | 0;
          continue;
        } else {
          break;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MP37varalla8flatbush3src8Flatbush10read__root(self);
}
function _M0MP37varalla8flatbush3src8Flatbush18collect__contained(self, pos0, level, results, filter) {
  const boxes = self.boxes;
  const indices = self.indices;
  const node_size = self.node_size;
  let pos = pos0;
  let span = Math.imul(node_size, 4) | 0;
  let l = level;
  while (true) {
    if (l > 0) {
      const _tmp = pos >> 2;
      pos = _tmp >>> 0 < indices.length ? indices[_tmp] : $oob();
      span = Math.imul(span, node_size) | 0;
      l = l - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = pos + span | 0;
  const _p$2 = Math.imul(self.num_items, 4) | 0;
  const leaf_end = _p$2 < _p ? _p$2 : _p;
  if (filter === undefined) {
    let p = pos;
    while (true) {
      if (p < leaf_end) {
        const _tmp = p >> 2;
        _M0MPC15array5Array4pushGiE(results, _tmp >>> 0 < indices.length ? indices[_tmp] : $oob());
        p = p + 4 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    const _Some = filter;
    const _f = _Some;
    let p = pos;
    while (true) {
      if (p < leaf_end) {
        const _tmp = p >> 2;
        const index = _tmp >>> 0 < indices.length ? indices[_tmp] : $oob();
        const _tmp$2 = p;
        const _tmp$3 = _tmp$2 >>> 0 < boxes.length ? boxes[_tmp$2] : $oob();
        const _tmp$4 = p + 1 | 0;
        const _tmp$5 = _tmp$4 >>> 0 < boxes.length ? boxes[_tmp$4] : $oob();
        const _tmp$6 = p + 2 | 0;
        const _tmp$7 = _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob();
        const _tmp$8 = p + 3 | 0;
        if (_f(index, _tmp$3, _tmp$5, _tmp$7, _tmp$8 >>> 0 < boxes.length ? boxes[_tmp$8] : $oob())) {
          _M0MPC15array5Array4pushGiE(results, index);
        }
        p = p + 4 | 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MP37varalla8flatbush3src8Flatbush6search(self, min_x, min_y, max_x, max_y, filter) {
  if (self.pos !== self.boxes.length) {
    return new _M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err(new _M0DTPC15error5Error56varalla_2fflatbush_2fsrc_2eFlatbushError_2eFlatbushError("Data not yet indexed - call index.finish()."));
  }
  const results = new _M0TPB5ArrayGiE([], 0);
  if (self.num_items === 0) {
    return new _M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(results);
  }
  const boxes = self.boxes;
  const level_bounds = self.level_bounds;
  const indices = self.indices;
  const node_size = self.node_size;
  const cap = (Math.imul(Math.imul(level_bounds.len + 1 | 0, node_size) | 0, 2) | 0) + 8 | 0;
  const stack = $make_array_len_and_init(cap, 0);
  let top = 0;
  const _tmp = top;
  if (_tmp >>> 0 < stack.length) {
    stack[_tmp] = boxes.length - 4 | 0;
  } else {
    $oob();
  }
  const _tmp$2 = top + 1 | 0;
  if (_tmp$2 >>> 0 < stack.length) {
    stack[_tmp$2] = level_bounds.len - 1 | 0;
  } else {
    $oob();
  }
  top = top + 2 | 0;
  while (true) {
    if (top > 0) {
      top = top - 2 | 0;
      const _tmp$3 = top + 1 | 0;
      const level = _tmp$3 >>> 0 < stack.length ? stack[_tmp$3] : $oob();
      const _tmp$4 = top;
      const node_index = _tmp$4 >>> 0 < stack.length ? stack[_tmp$4] : $oob();
      if ((node_index & 1) === 1) {
        _M0MP37varalla8flatbush3src8Flatbush18collect__contained(self, node_index - 1 | 0, level, results, filter);
        continue;
      }
      const _p = node_index + (Math.imul(node_size, 4) | 0) | 0;
      if (level < 0 || level >= level_bounds.len) {
        $panic();
      }
      const _p$2 = level_bounds.buf[level];
      const end = _p$2 < _p ? _p$2 : _p;
      const is_node = level !== 0;
      let pos = node_index;
      while (true) {
        if (pos < end) {
          const _tmp$5 = pos;
          const x0 = _tmp$5 >>> 0 < boxes.length ? boxes[_tmp$5] : $oob();
          const _tmp$6 = pos + 1 | 0;
          const y0 = _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob();
          const _tmp$7 = pos + 2 | 0;
          const x1 = _tmp$7 >>> 0 < boxes.length ? boxes[_tmp$7] : $oob();
          const _tmp$8 = pos + 3 | 0;
          const y1 = _tmp$8 >>> 0 < boxes.length ? boxes[_tmp$8] : $oob();
          if (max_x < x0 || (max_y < y0 || (min_x > x1 || min_y > y1))) {
            pos = pos + 4 | 0;
            continue;
          }
          const _tmp$9 = pos >> 2;
          const index = _tmp$9 >>> 0 < indices.length ? indices[_tmp$9] : $oob();
          if (is_node) {
            const c = min_x <= x0 && (min_y <= y0 && (max_x >= x1 && max_y >= y1)) ? 1 : 0;
            const _tmp$10 = top;
            if (_tmp$10 >>> 0 < stack.length) {
              stack[_tmp$10] = index | c;
            } else {
              $oob();
            }
            const _tmp$11 = top + 1 | 0;
            if (_tmp$11 >>> 0 < stack.length) {
              stack[_tmp$11] = level - 1 | 0;
            } else {
              $oob();
            }
            top = top + 2 | 0;
          } else {
            if (filter === undefined) {
              _M0MPC15array5Array4pushGiE(results, index);
            } else {
              const _Some = filter;
              const _f = _Some;
              if (_f(index, x0, y0, x1, y1)) {
                _M0MPC15array5Array4pushGiE(results, index);
              }
            }
          }
          pos = pos + 4 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(results);
}
function _M0MP37varalla8flatbush3src8Flatbush8collides(self, min_x, min_y, max_x, max_y, filter) {
  if (self.pos !== self.boxes.length) {
    return new _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE3Err(new _M0DTPC15error5Error56varalla_2fflatbush_2fsrc_2eFlatbushError_2eFlatbushError("Data not yet indexed - call index.finish()."));
  }
  if (self.num_items === 0) {
    return new _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(false);
  }
  const boxes = self.boxes;
  const level_bounds = self.level_bounds;
  const indices = self.indices;
  const node_size = self.node_size;
  const cap = (Math.imul(Math.imul(level_bounds.len + 1 | 0, node_size) | 0, 2) | 0) + 8 | 0;
  const stack = $make_array_len_and_init(cap, 0);
  let top = 0;
  const _tmp = top;
  if (_tmp >>> 0 < stack.length) {
    stack[_tmp] = boxes.length - 4 | 0;
  } else {
    $oob();
  }
  const _tmp$2 = top + 1 | 0;
  if (_tmp$2 >>> 0 < stack.length) {
    stack[_tmp$2] = level_bounds.len - 1 | 0;
  } else {
    $oob();
  }
  top = top + 2 | 0;
  while (true) {
    if (top > 0) {
      top = top - 2 | 0;
      const _tmp$3 = top + 1 | 0;
      const level = _tmp$3 >>> 0 < stack.length ? stack[_tmp$3] : $oob();
      const _tmp$4 = top;
      const node_index = _tmp$4 >>> 0 < stack.length ? stack[_tmp$4] : $oob();
      const _p = node_index + (Math.imul(node_size, 4) | 0) | 0;
      if (level < 0 || level >= level_bounds.len) {
        $panic();
      }
      const _p$2 = level_bounds.buf[level];
      const end = _p$2 < _p ? _p$2 : _p;
      const is_node = level !== 0;
      let pos = node_index;
      while (true) {
        if (pos < end) {
          const _tmp$5 = pos;
          const x0 = _tmp$5 >>> 0 < boxes.length ? boxes[_tmp$5] : $oob();
          const _tmp$6 = pos + 1 | 0;
          const y0 = _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob();
          const _tmp$7 = pos + 2 | 0;
          const x1 = _tmp$7 >>> 0 < boxes.length ? boxes[_tmp$7] : $oob();
          const _tmp$8 = pos + 3 | 0;
          const y1 = _tmp$8 >>> 0 < boxes.length ? boxes[_tmp$8] : $oob();
          if (max_x < x0 || (max_y < y0 || (min_x > x1 || min_y > y1))) {
            pos = pos + 4 | 0;
            continue;
          }
          const _tmp$9 = pos >> 2;
          const index = _tmp$9 >>> 0 < indices.length ? indices[_tmp$9] : $oob();
          if (is_node) {
            if (filter === undefined) {
              if (min_x <= x0 && (min_y <= y0 && (max_x >= x1 && max_y >= y1))) {
                return new _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(true);
              }
            }
            const _tmp$10 = top;
            if (_tmp$10 >>> 0 < stack.length) {
              stack[_tmp$10] = index;
            } else {
              $oob();
            }
            const _tmp$11 = top + 1 | 0;
            if (_tmp$11 >>> 0 < stack.length) {
              stack[_tmp$11] = level - 1 | 0;
            } else {
              $oob();
            }
            top = top + 2 | 0;
          } else {
            if (filter === undefined) {
              return new _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(true);
            } else {
              const _Some = filter;
              const _f = _Some;
              if (_f(index, x0, y0, x1, y1)) {
                return new _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(true);
              }
            }
          }
          pos = pos + 4 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(false);
}
function _M0MP37varalla8flatbush3src8Flatbush17neighbors_2einner(self, x, y, max_results, max_distance, filter) {
  if (self.pos !== self.boxes.length) {
    return new _M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err(new _M0DTPC15error5Error56varalla_2fflatbush_2fsrc_2eFlatbushError_2eFlatbushError("Data not yet indexed - call index.finish()."));
  }
  const results = new _M0TPB5ArrayGiE([], 0);
  if (max_results === 0 || (self.num_items === 0 || (x !== x || y !== y))) {
    return new _M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(results);
  }
  const boxes = self.boxes;
  const level_bounds = self.level_bounds;
  const indices = self.indices;
  const node_size = self.node_size;
  const node_size4 = Math.imul(node_size, 4) | 0;
  const track_nearest = max_results === 1;
  let bound = max_distance * max_distance;
  let nearest = -1;
  const heap = _M0MP37varalla8flatbush3src4Heap4make();
  _M0MP37varalla8flatbush3src4Heap4push(heap, boxes.length - 4 | 0, 0);
  while (true) {
    if (heap.size > 0) {
      let _tmp;
      if (track_nearest) {
        let _tmp$2;
        if (nearest !== -1) {
          const _tmp$3 = heap.dists;
          _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) >= bound;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        break;
      }
      const _tmp$2 = heap.ids;
      const top = 0 >>> 0 < _tmp$2.length ? _tmp$2[0] : $oob();
      _M0MP37varalla8flatbush3src4Heap3pop(heap);
      if ((top & 1) === 1) {
        _M0MPC15array5Array4pushGiE(results, top >> 1);
        if (results.len + 0 === max_results) {
          break;
        }
        continue;
      }
      let level = 0;
      while (true) {
        const _bind = level;
        if (_bind < 0 || _bind >= level_bounds.len) {
          $panic();
        }
        if (top >= level_bounds.buf[_bind]) {
          level = level + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p = top + node_size4 | 0;
      const _bind = level;
      if (_bind < 0 || _bind >= level_bounds.len) {
        $panic();
      }
      const _p$2 = level_bounds.buf[_bind];
      const end = _p$2 < _p ? _p$2 : _p;
      let pos = top;
      while (true) {
        if (pos < end) {
          const _tmp$3 = pos;
          const b_min_x = _tmp$3 >>> 0 < boxes.length ? boxes[_tmp$3] : $oob();
          const _tmp$4 = pos + 1 | 0;
          const b_min_y = _tmp$4 >>> 0 < boxes.length ? boxes[_tmp$4] : $oob();
          const _tmp$5 = pos + 2 | 0;
          const b_max_x = _tmp$5 >>> 0 < boxes.length ? boxes[_tmp$5] : $oob();
          const _tmp$6 = pos + 3 | 0;
          const b_max_y = _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob();
          const dx = _M0FP37varalla8flatbush3src4dmax(_M0FP37varalla8flatbush3src4dmax(0, b_min_x - x), x - b_max_x);
          const dy = _M0FP37varalla8flatbush3src4dmax(_M0FP37varalla8flatbush3src4dmax(0, b_min_y - y), y - b_max_y);
          const dist = dx * dx + dy * dy;
          if (dist > bound) {
            pos = pos + 4 | 0;
            continue;
          }
          const _tmp$7 = pos >> 2;
          const child_index = _tmp$7 >>> 0 < indices.length ? indices[_tmp$7] : $oob();
          if (level === 0) {
            let pass;
            if (filter === undefined) {
              pass = true;
            } else {
              const _Some = filter;
              const _f = _Some;
              pass = _f(child_index);
            }
            if (pass) {
              if (track_nearest) {
                nearest = child_index;
                bound = dist;
              } else {
                _M0MP37varalla8flatbush3src4Heap4push(heap, child_index << 1 | 1, dist);
              }
            }
          } else {
            _M0MP37varalla8flatbush3src4Heap4push(heap, child_index, dist);
          }
          pos = pos + 4 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    } else {
      break;
    }
  }
  if (nearest !== -1) {
    _M0MPC15array5Array4pushGiE(results, nearest);
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(results);
}
function _M0MP37varalla8flatbush3src8Flatbush9neighbors(self, x, y, max_results$46$opt, max_distance$46$opt, filter) {
  let max_results;
  if (max_results$46$opt.$tag === 1) {
    const _Some = max_results$46$opt;
    max_results = _Some._0;
  } else {
    max_results = 1 / 0;
  }
  let max_distance;
  if (max_distance$46$opt.$tag === 1) {
    const _Some = max_distance$46$opt;
    max_distance = _Some._0;
  } else {
    max_distance = 1 / 0;
  }
  return _M0MP37varalla8flatbush3src8Flatbush17neighbors_2einner(self, x, y, max_results, max_distance, filter);
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi11fb__version() {
  return "varalla/flatbush 0.1.0 (MoonBit JS backend)";
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi9fb__build(count) {
  const index = _M0MP37varalla8flatbush3src8Flatbush11new_2einner(count, 16);
  let i = 0;
  while (true) {
    if (i < count) {
      _M0MP37varalla8flatbush3src8Flatbush11add_2einner(index, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__minx(i), _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__miny(i), new _M0DTPC16option6OptionGdE4Some(_M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxx(i)), new _M0DTPC16option6OptionGdE4Some(_M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxy(i)));
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let r;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP37varalla8flatbush3src8Flatbush6finish(index);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      r = new _M0DTPB6ResultGuRP37varalla8flatbush3src13FlatbushErrorE2Ok(undefined);
      break _L;
    }
    r = new _M0DTPB6ResultGuRP37varalla8flatbush3src13FlatbushErrorE3Err(_try_err);
  }
  if (r.$tag === 1) {
    _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val = index;
    return count;
  } else {
    return -1;
  }
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi10fb__bounds() {
  const _bind = _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val;
  if (_bind === undefined) {
    return "{}";
  } else {
    const _Some = _bind;
    const _index = _Some;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"minx\":";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, _index.min_x);
    const _p$2 = ",\"miny\":";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, _index.min_y);
    const _p$3 = ",\"maxx\":";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, _index.max_x);
    const _p$4 = ",\"maxy\":";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, _index.max_y);
    const _p$5 = "}";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    return _string_builder.val;
  }
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi11write__rect(buf, id) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "[";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, id);
  const _p$2 = ",";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__minx(id));
  const _p$3 = ",";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__miny(id));
  const _p$4 = ",";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxx(id));
  const _p$5 = ",";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxy(id));
  const _p$6 = "]";
  _string_builder.val = `${_string_builder.val}${_p$6}`;
  const _p$7 = _string_builder.val;
  buf.val = `${buf.val}${_p$7}`;
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi10fb__search(min_x, min_y, max_x, max_y) {
  const _bind = _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val;
  if (_bind === undefined) {
    return "[]";
  } else {
    const _Some = _bind;
    const _index = _Some;
    let r;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$2 = _M0MP37varalla8flatbush3src8Flatbush6search(_index, min_x, min_y, max_x, max_y, undefined);
        let _tmp;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        r = new _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(_tmp);
        break _L;
      }
      r = new _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err(_try_err);
    }
    if (r.$tag === 1) {
      const _Ok = r;
      const _hits = _Ok._0;
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "[";
      buf.val = `${buf.val}${_p}`;
      let k = 0;
      const _bind$2 = _hits.len;
      const _bind$3 = _hits.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const id = _bind$3[_];
          if (k > 0) {
            const _p$2 = ",";
            buf.val = `${buf.val}${_p$2}`;
          }
          _M0FP47varalla8flatbush10web_2ddemo5mbapi11write__rect(buf, id);
          k = k + 1 | 0;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$2 = "]";
      buf.val = `${buf.val}${_p$2}`;
      return buf.val;
    } else {
      return "[]";
    }
  }
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi12fb__collides(min_x, min_y, max_x, max_y) {
  const _bind = _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val;
  if (_bind === undefined) {
    return -1;
  } else {
    const _Some = _bind;
    const _index = _Some;
    let r;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$2 = _M0MP37varalla8flatbush3src8Flatbush8collides(_index, min_x, min_y, max_x, max_y, undefined);
        let _tmp;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        r = new _M0DTPB6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(_tmp);
        break _L;
      }
      r = new _M0DTPB6ResultGbRP37varalla8flatbush3src13FlatbushErrorE3Err(_try_err);
    }
    if (r.$tag === 1) {
      const _Ok = r;
      const _x = _Ok._0;
      if (_x === true) {
        return 1;
      } else {
        return 0;
      }
    } else {
      return -1;
    }
  }
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi13fb__neighbors(x, y, k) {
  const _bind = _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val;
  if (_bind === undefined) {
    return "[]";
  } else {
    const _Some = _bind;
    const _index = _Some;
    let r;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$2 = _M0MP37varalla8flatbush3src8Flatbush9neighbors(_index, x, y, new _M0DTPC16option6OptionGdE4Some(k + 0), _M0DTPC16option6OptionGdE4None__, undefined);
        let _tmp;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        r = new _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(_tmp);
        break _L;
      }
      r = new _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err(_try_err);
    }
    if (r.$tag === 1) {
      const _Ok = r;
      const _ids = _Ok._0;
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "[";
      buf.val = `${buf.val}${_p}`;
      let n = 0;
      const _bind$2 = _ids.len;
      const _bind$3 = _ids.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const id = _bind$3[_];
          if (n > 0) {
            const _p$2 = ",";
            buf.val = `${buf.val}${_p$2}`;
          }
          _M0FP47varalla8flatbush10web_2ddemo5mbapi11write__rect(buf, id);
          n = n + 1 | 0;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$2 = "]";
      buf.val = `${buf.val}${_p$2}`;
      return buf.val;
    } else {
      return "[]";
    }
  }
}
export { _M0FP47varalla8flatbush10web_2ddemo5mbapi11fb__version as fb_version, _M0FP47varalla8flatbush10web_2ddemo5mbapi9fb__build as fb_build, _M0FP47varalla8flatbush10web_2ddemo5mbapi10fb__bounds as fb_bounds, _M0FP47varalla8flatbush10web_2ddemo5mbapi10fb__search as fb_search, _M0FP47varalla8flatbush10web_2ddemo5mbapi12fb__collides as fb_collides, _M0FP47varalla8flatbush10web_2ddemo5mbapi13fb__neighbors as fb_neighbors }

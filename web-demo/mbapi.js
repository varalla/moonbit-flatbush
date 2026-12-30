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
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP37varalla8flatbush3src4Heap(param0, param1, param2) {
  this.ids = param0;
  this.dists = param1;
  this.size = param2;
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
function _M0TPB8MutLocalGdE(param0) {
  this.val = param0;
}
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
var _M0FP37varalla8flatbush3src8neg__inf = -1 / 0;
var _M0FP37varalla8flatbush3src8pos__inf = 1 / 0;
var _M0FP37varalla8flatbush3src19hilbert__table__ref = _M0MPC13ref3Ref3RefGAiE($make_array_len_and_init(0, 0));
var _M0FP37varalla8flatbush3src14radix__scratch = _M0MPC13ref3Ref3RefGAiE($make_array_len_and_init(0, 0));
var _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref = _M0MPC13ref3Ref3RefGORP37varalla8flatbush3src8FlatbushE(undefined);
function _M0MPC15array5Array6bufferGiE(self) {
  return self.buf;
}
function _M0MPB18UninitializedArray6lengthGiE(self) {
  return self.length;
}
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
function _M0FPB11range__fits(offset, len, length) {
  return offset >= 0 && offset <= (length - len | 0);
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGiE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "bounds check failed: allocate_len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", dst_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src.length = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGiE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0MPB13StringBuilder10to__string(self) {
  return self.val;
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPC16uint166UInt1622is__leading__surrogate(self) {
  return self >= 55296 && self <= 56319;
}
function _M0MPC16uint166UInt1623is__trailing__surrogate(self) {
  return self >= 56320 && self <= 57343;
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  const lo = start <= 0 ? 0 : start >= len ? len : _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(start)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(start - 1 | 0)) ? start + 1 | 0 : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    hi = _e <= 0 ? 0 : _e >= len ? len : _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(_e)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(_e - 1 | 0)) ? _e - 1 | 0 : _e;
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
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
function _M0MPC15array5Array6lengthGiE(self) {
  return self.len;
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
  return _M0MPC15array5Array6bufferGiE(self).length;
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
  if (self.len === _M0MPC15array5Array6bufferGiE(self).length) {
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
function _M0MPC15array5Array2atGiE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGiE(self)[index] : $panic();
}
function _M0MPC13ref3Ref3RefGAiE(x) {
  return new _M0TPC13ref3RefGAiE(x);
}
function _M0MPC13ref3Ref3RefGORP37varalla8flatbush3src8FlatbushE(x) {
  return new _M0TPC13ref3RefGORP37varalla8flatbush3src8FlatbushE(x);
}
function _M0FP37varalla8flatbush3src13compute__tree(num_items, node_size) {
  const n = new _M0TPB8MutLocalGiE(num_items);
  const num_nodes = new _M0TPB8MutLocalGiE(n.val);
  const level_bounds = new _M0TPB5ArrayGiE([], 0);
  _M0MPC15array5Array4pushGiE(level_bounds, Math.imul(n.val, 4) | 0);
  while (true) {
    let _tmp;
    if (n.val === 0) {
      _tmp = 1;
    } else {
      if (node_size === 0) {
        $panic();
      }
      _tmp = ((n.val + node_size | 0) - 1 | 0) / node_size | 0;
    }
    n.val = _tmp;
    num_nodes.val = num_nodes.val + n.val | 0;
    _M0MPC15array5Array4pushGiE(level_bounds, Math.imul(num_nodes.val, 4) | 0);
    if (n.val === 1) {
      break;
    }
    continue;
  }
  return { _0: num_nodes.val, _1: level_bounds };
}
function _M0FP37varalla8flatbush3src8int__min(a, b) {
  return b < a ? b : a;
}
function _M0FP37varalla8flatbush3src6d__nan() {
  return 0 / 0;
}
function _M0FP37varalla8flatbush3src4dmin(a, b) {
  if (a !== a || b !== b) {
    return _M0FP37varalla8flatbush3src6d__nan();
  }
  return b < a ? b : a;
}
function _M0FP37varalla8flatbush3src4dmax(a, b) {
  if (a !== a || b !== b) {
    return _M0FP37varalla8flatbush3src6d__nan();
  }
  return b > a ? b : a;
}
function _M0FP37varalla8flatbush3src8int__max(a, b) {
  return b > a ? b : a;
}
function _M0FP37varalla8flatbush3src13scratch__5120() {
  if (_M0FP37varalla8flatbush3src14radix__scratch.val.length === 0) {
    _M0FP37varalla8flatbush3src14radix__scratch.val = $make_array_len_and_init(5120, 0);
  }
  return _M0FP37varalla8flatbush3src14radix__scratch.val;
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
    const i = new _M0TPB8MutLocalGiE(0);
    while (true) {
      if (i.val < pos) {
        const _tmp = i.val;
        const _tmp$2 = self.ids;
        const _tmp$3 = i.val;
        if (_tmp >>> 0 < ids.length) {
          ids[_tmp] = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
        } else {
          $oob();
        }
        const _tmp$4 = i.val;
        const _tmp$5 = self.dists;
        const _tmp$6 = i.val;
        if (_tmp$4 >>> 0 < dists.length) {
          dists[_tmp$4] = _tmp$6 >>> 0 < _tmp$5.length ? _tmp$5[_tmp$6] : $oob();
        } else {
          $oob();
        }
        i.val = i.val + 1 | 0;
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
  const p = new _M0TPB8MutLocalGiE(pos);
  while (true) {
    if (p.val > 0) {
      const parent = (p.val - 1 | 0) >> 1;
      const d = parent >>> 0 < dists.length ? dists[parent] : $oob();
      if (dist >= d) {
        break;
      }
      const _tmp = p.val;
      if (_tmp >>> 0 < ids.length) {
        ids[_tmp] = parent >>> 0 < ids.length ? ids[parent] : $oob();
      } else {
        $oob();
      }
      const _tmp$2 = p.val;
      if (_tmp$2 >>> 0 < dists.length) {
        dists[_tmp$2] = d;
      } else {
        $oob();
      }
      p.val = parent;
      continue;
    } else {
      break;
    }
  }
  const _tmp = p.val;
  if (_tmp >>> 0 < ids.length) {
    ids[_tmp] = id;
  } else {
    $oob();
  }
  const _tmp$2 = p.val;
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
  const pos = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (pos.val < half) {
      const left = (pos.val << 1) + 1 | 0;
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
      const _tmp$2 = pos.val;
      if (_tmp$2 >>> 0 < ids.length) {
        ids[_tmp$2] = child >>> 0 < ids.length ? ids[child] : $oob();
      } else {
        $oob();
      }
      const _tmp$3 = pos.val;
      if (_tmp$3 >>> 0 < dists.length) {
        dists[_tmp$3] = child >>> 0 < dists.length ? dists[child] : $oob();
      } else {
        $oob();
      }
      pos.val = child;
      continue;
    } else {
      break;
    }
  }
  const _tmp = pos.val;
  if (_tmp >>> 0 < ids.length) {
    ids[_tmp] = id;
  } else {
    $oob();
  }
  const _tmp$2 = pos.val;
  if (_tmp$2 >>> 0 < dists.length) {
    dists[_tmp$2] = dist;
  } else {
    $oob();
  }
}
function _M0MP37varalla8flatbush3src8Flatbush11new_2einner(num_items, node_size) {
  const ns0 = node_size === 0 ? 2 : node_size;
  const node_size$2 = _M0FP37varalla8flatbush3src8int__min(_M0FP37varalla8flatbush3src8int__max(ns0, 2), 65535);
  let num_nodes;
  let level_bounds;
  _L: {
    const _bind = _M0FP37varalla8flatbush3src13compute__tree(num_items, node_size$2);
    const _num_nodes = _bind._0;
    const _level_bounds = _bind._1;
    num_nodes = _num_nodes;
    level_bounds = _level_bounds;
    break _L;
  }
  return new _M0TP37varalla8flatbush3src8Flatbush(num_items, node_size$2, $make_array_len_and_init(Math.imul(num_nodes, 4) | 0, 0), $make_array_len_and_init(num_nodes, 0), level_bounds, 0, _M0FP37varalla8flatbush3src8pos__inf, _M0FP37varalla8flatbush3src8pos__inf, _M0FP37varalla8flatbush3src8neg__inf, _M0FP37varalla8flatbush3src8neg__inf);
}
function _M0MP37varalla8flatbush3src8Flatbush11add_2einner(self, min_x, min_y, max_x, max_y) {
  let mx;
  if (max_x.$tag === 1) {
    const _Some = max_x;
    const _v = _Some._0;
    mx = _v;
  } else {
    mx = min_x;
  }
  let my;
  if (max_y.$tag === 1) {
    const _Some = max_y;
    const _v = _Some._0;
    my = _v;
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
    const i = new _M0TPB8MutLocalGiE(0);
    while (true) {
      if (i.val < 1024) {
        const state = new _M0TPB8MutLocalGiE(i.val & 768);
        const value = new _M0TPB8MutLocalGiE(0);
        const bit = new _M0TPB8MutLocalGiE(3);
        while (true) {
          if (bit.val >= 0) {
            const x = new _M0TPB8MutLocalGiE(i.val >> (bit.val + 4 | 0) & 1);
            const y = new _M0TPB8MutLocalGiE(i.val >> bit.val & 1);
            if ((state.val & 256) !== 0) {
              const tmp = x.val;
              x.val = y.val;
              y.val = tmp;
            }
            if ((state.val & 512) !== 0) {
              x.val = x.val ^ 1;
              y.val = y.val ^ 1;
            }
            value.val = value.val << 2 | x.val << 1 | x.val ^ y.val;
            if (y.val === 0) {
              state.val = x.val !== 0 ? state.val ^ 768 : state.val ^ 256;
            }
            bit.val = bit.val - 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp = i.val;
        if (_tmp >>> 0 < t.length) {
          t[_tmp] = state.val | value.val;
        } else {
          $oob();
        }
        i.val = i.val + 1 | 0;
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
  const value = new _M0TPB8MutLocalGiE(0);
  const entry = new _M0TPB8MutLocalGiE(0);
  const shift = new _M0TPB8MutLocalGiE(12);
  while (true) {
    if (shift.val >= 0) {
      const xy = (x >> shift.val & 15) << 4 | y >> shift.val & 15;
      const _tmp = entry.val & 768 | xy;
      entry.val = _tmp >>> 0 < table.length ? table[_tmp] : $oob();
      value.val = value.val << 8 | entry.val & 255;
      shift.val = shift.val - 4 | 0;
      continue;
    } else {
      break;
    }
  }
  return value.val;
}
function _M0FP37varalla8flatbush3src12radix__sort3(values, indices, n, counts) {
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < 5120) {
      const _tmp = i.val;
      if (_tmp >>> 0 < counts.length) {
        counts[_tmp] = 0;
      } else {
        $oob();
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i.val = 0;
  while (true) {
    if (i.val < n) {
      const _tmp = i.val;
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
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const lo = new _M0TPB8MutLocalGiE(0);
  const mid = new _M0TPB8MutLocalGiE(n);
  const hi = new _M0TPB8MutLocalGiE(0);
  i.val = 0;
  while (true) {
    if (i.val < 2048) {
      const _tmp = i.val;
      const c = _tmp >>> 0 < counts.length ? counts[_tmp] : $oob();
      const _tmp$2 = i.val;
      if (_tmp$2 >>> 0 < counts.length) {
        counts[_tmp$2] = lo.val;
      } else {
        $oob();
      }
      lo.val = lo.val + c | 0;
      const _tmp$3 = 2048 + i.val | 0;
      const d = _tmp$3 >>> 0 < counts.length ? counts[_tmp$3] : $oob();
      const _tmp$4 = 2048 + i.val | 0;
      if (_tmp$4 >>> 0 < counts.length) {
        counts[_tmp$4] = mid.val;
      } else {
        $oob();
      }
      mid.val = mid.val + d | 0;
      if (i.val < 1024) {
        const _tmp$5 = 4096 + i.val | 0;
        const e = _tmp$5 >>> 0 < counts.length ? counts[_tmp$5] : $oob();
        const _tmp$6 = 4096 + i.val | 0;
        if (_tmp$6 >>> 0 < counts.length) {
          counts[_tmp$6] = hi.val;
        } else {
          $oob();
        }
        hi.val = hi.val + e | 0;
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i.val = 0;
  while (true) {
    if (i.val < n) {
      const _tmp = i.val;
      const _tmp$2 = (_tmp >>> 0 < values.length ? values[_tmp] : $oob()) & 2047;
      const slot = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = i.val;
      const _tmp$4 = (_tmp$3 >>> 0 < values.length ? values[_tmp$3] : $oob()) & 2047;
      if (_tmp$4 >>> 0 < counts.length) {
        counts[_tmp$4] = slot + 1 | 0;
      } else {
        $oob();
      }
      if (slot >>> 0 < indices.length) {
        indices[slot] = i.val;
      } else {
        $oob();
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i.val = 0;
  while (true) {
    if (i.val < n) {
      const _tmp = i.val;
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
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i.val = 0;
  while (true) {
    if (i.val < n) {
      const _tmp = n + i.val | 0;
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
      i.val = i.val + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP37varalla8flatbush3src12radix__sort4(values, indices, n, counts) {
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < 1024) {
      const _tmp = i.val;
      if (_tmp >>> 0 < counts.length) {
        counts[_tmp] = 0;
      } else {
        $oob();
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i.val = 0;
  while (true) {
    if (i.val < n) {
      const _tmp = i.val;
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
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const a = new _M0TPB8MutLocalGiE(n);
  const b = new _M0TPB8MutLocalGiE(0);
  const c = new _M0TPB8MutLocalGiE(n);
  const d = new _M0TPB8MutLocalGiE(0);
  i.val = 0;
  while (true) {
    if (i.val < 256) {
      const _tmp = i.val;
      const x = _tmp >>> 0 < counts.length ? counts[_tmp] : $oob();
      const _tmp$2 = 256 + i.val | 0;
      const y = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = 512 + i.val | 0;
      const z = _tmp$3 >>> 0 < counts.length ? counts[_tmp$3] : $oob();
      const _tmp$4 = 768 + i.val | 0;
      const w = _tmp$4 >>> 0 < counts.length ? counts[_tmp$4] : $oob();
      const _tmp$5 = i.val;
      if (_tmp$5 >>> 0 < counts.length) {
        counts[_tmp$5] = a.val;
      } else {
        $oob();
      }
      const _tmp$6 = 256 + i.val | 0;
      if (_tmp$6 >>> 0 < counts.length) {
        counts[_tmp$6] = b.val;
      } else {
        $oob();
      }
      const _tmp$7 = 512 + i.val | 0;
      if (_tmp$7 >>> 0 < counts.length) {
        counts[_tmp$7] = c.val;
      } else {
        $oob();
      }
      const _tmp$8 = 768 + i.val | 0;
      if (_tmp$8 >>> 0 < counts.length) {
        counts[_tmp$8] = d.val;
      } else {
        $oob();
      }
      a.val = a.val + x | 0;
      b.val = b.val + y | 0;
      c.val = c.val + z | 0;
      d.val = d.val + w | 0;
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i.val = 0;
  while (true) {
    if (i.val < n) {
      const _tmp = i.val;
      const _tmp$2 = (_tmp >>> 0 < values.length ? values[_tmp] : $oob()) & 255;
      const slot = _tmp$2 >>> 0 < counts.length ? counts[_tmp$2] : $oob();
      const _tmp$3 = i.val;
      const _tmp$4 = (_tmp$3 >>> 0 < values.length ? values[_tmp$3] : $oob()) & 255;
      if (_tmp$4 >>> 0 < counts.length) {
        counts[_tmp$4] = slot + 1 | 0;
      } else {
        $oob();
      }
      if (slot >>> 0 < values.length) {
        values[slot] = i.val;
      } else {
        $oob();
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i.val = 0;
  while (true) {
    if (i.val < n) {
      const _tmp = n + i.val | 0;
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
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i.val = 0;
  while (true) {
    if (i.val < n) {
      const _tmp = i.val;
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
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  i.val = 0;
  while (true) {
    if (i.val < n) {
      const _tmp = n + i.val | 0;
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
      i.val = i.val + 1 | 0;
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
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "Added ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, added);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, " items when expected ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.num_items);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ".");
    return new _M0DTPC16result6ResultGuRP37varalla8flatbush3src13FlatbushErrorE3Err(new _M0DTPC15error5Error56varalla_2fflatbush_2fsrc_2eFlatbushError_2eFlatbushError(_M0MPB13StringBuilder10to__string(_string_builder)));
  }
  const boxes = self.boxes;
  const indices = self.indices;
  const level_bounds = self.level_bounds;
  const num_items = self.num_items;
  const node_size = self.node_size;
  const min_x = self.min_x;
  const min_y = self.min_y;
  if (num_items <= node_size) {
    const i = new _M0TPB8MutLocalGiE(0);
    while (true) {
      if (i.val < num_items) {
        const _tmp = i.val;
        if (_tmp >>> 0 < indices.length) {
          indices[_tmp] = i.val;
        } else {
          $oob();
        }
        i.val = i.val + 1 | 0;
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
    const hilbert_max = 65535;
    const sx = (hilbert_max + 0) / width;
    const sy = (hilbert_max + 0) / height;
    const p = new _M0TPB8MutLocalGiE(0);
    const i = new _M0TPB8MutLocalGiE(0);
    while (true) {
      if (i.val < num_items) {
        const _tmp = p.val;
        const item_min_x = _tmp >>> 0 < boxes.length ? boxes[_tmp] : $oob();
        const _tmp$2 = p.val + 1 | 0;
        const item_min_y = _tmp$2 >>> 0 < boxes.length ? boxes[_tmp$2] : $oob();
        const _tmp$3 = p.val + 2 | 0;
        const item_max_x = _tmp$3 >>> 0 < boxes.length ? boxes[_tmp$3] : $oob();
        const _tmp$4 = p.val + 3 | 0;
        const item_max_y = _tmp$4 >>> 0 < boxes.length ? boxes[_tmp$4] : $oob();
        p.val = p.val + 4 | 0;
        const x = _M0MPC16double6Double7to__int(sx * ((item_min_x + item_max_x) / 2 - min_x));
        const y = _M0MPC16double6Double7to__int(sy * ((item_min_y + item_max_y) / 2 - min_y));
        const _tmp$5 = i.val;
        if (_tmp$5 >>> 0 < hilbert_values.length) {
          hilbert_values[_tmp$5] = _M0FP37varalla8flatbush3src7hilbert(x, y);
        } else {
          $oob();
        }
        i.val = i.val + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (num_items < 2048) {
      _M0FP37varalla8flatbush3src12radix__sort4(hilbert_values, indices, num_items, $make_array_len_and_init(1024, 0));
    } else {
      _M0FP37varalla8flatbush3src12radix__sort3(hilbert_values, indices, num_items, _M0FP37varalla8flatbush3src13scratch__5120());
    }
    const col = $make_array_len_and_init(num_items, 0);
    const c = new _M0TPB8MutLocalGiE(0);
    while (true) {
      if (c.val < 4) {
        const k = new _M0TPB8MutLocalGiE(c.val);
        const i$2 = new _M0TPB8MutLocalGiE(0);
        while (true) {
          if (i$2.val < num_items) {
            const _tmp = i$2.val;
            const _tmp$2 = k.val;
            if (_tmp >>> 0 < col.length) {
              col[_tmp] = _tmp$2 >>> 0 < boxes.length ? boxes[_tmp$2] : $oob();
            } else {
              $oob();
            }
            k.val = k.val + 4 | 0;
            i$2.val = i$2.val + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const k2 = new _M0TPB8MutLocalGiE(c.val);
        const i2 = new _M0TPB8MutLocalGiE(0);
        while (true) {
          if (i2.val < num_items) {
            const _tmp = k2.val;
            const _tmp$2 = i2.val;
            const _tmp$3 = _tmp$2 >>> 0 < indices.length ? indices[_tmp$2] : $oob();
            if (_tmp >>> 0 < boxes.length) {
              boxes[_tmp] = _tmp$3 >>> 0 < col.length ? col[_tmp$3] : $oob();
            } else {
              $oob();
            }
            k2.val = k2.val + 4 | 0;
            i2.val = i2.val + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        c.val = c.val + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const pos = new _M0TPB8MutLocalGiE(Math.imul(num_items, 4) | 0);
  const read_pos = new _M0TPB8MutLocalGiE(0);
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < (_M0MPC15array5Array6lengthGiE(level_bounds) - 1 | 0)) {
      const end = _M0MPC15array5Array2atGiE(level_bounds, i.val);
      while (true) {
        if (read_pos.val < end) {
          const node_index = read_pos.val;
          const _tmp = read_pos.val;
          const node_min_x = new _M0TPB8MutLocalGdE(_tmp >>> 0 < boxes.length ? boxes[_tmp] : $oob());
          const _tmp$2 = read_pos.val + 1 | 0;
          const node_min_y = new _M0TPB8MutLocalGdE(_tmp$2 >>> 0 < boxes.length ? boxes[_tmp$2] : $oob());
          const _tmp$3 = read_pos.val + 2 | 0;
          const node_max_x = new _M0TPB8MutLocalGdE(_tmp$3 >>> 0 < boxes.length ? boxes[_tmp$3] : $oob());
          const _tmp$4 = read_pos.val + 3 | 0;
          const node_max_y = new _M0TPB8MutLocalGdE(_tmp$4 >>> 0 < boxes.length ? boxes[_tmp$4] : $oob());
          read_pos.val = read_pos.val + 4 | 0;
          const j = new _M0TPB8MutLocalGiE(1);
          while (true) {
            if (j.val < node_size && read_pos.val < end) {
              const _tmp$5 = node_min_x.val;
              const _tmp$6 = read_pos.val;
              node_min_x.val = _M0FP37varalla8flatbush3src4dmin(_tmp$5, _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob());
              const _tmp$7 = node_min_y.val;
              const _tmp$8 = read_pos.val + 1 | 0;
              node_min_y.val = _M0FP37varalla8flatbush3src4dmin(_tmp$7, _tmp$8 >>> 0 < boxes.length ? boxes[_tmp$8] : $oob());
              const _tmp$9 = node_max_x.val;
              const _tmp$10 = read_pos.val + 2 | 0;
              node_max_x.val = _M0FP37varalla8flatbush3src4dmax(_tmp$9, _tmp$10 >>> 0 < boxes.length ? boxes[_tmp$10] : $oob());
              const _tmp$11 = node_max_y.val;
              const _tmp$12 = read_pos.val + 3 | 0;
              node_max_y.val = _M0FP37varalla8flatbush3src4dmax(_tmp$11, _tmp$12 >>> 0 < boxes.length ? boxes[_tmp$12] : $oob());
              read_pos.val = read_pos.val + 4 | 0;
              j.val = j.val + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$5 = pos.val >> 2;
          if (_tmp$5 >>> 0 < indices.length) {
            indices[_tmp$5] = node_index;
          } else {
            $oob();
          }
          const _tmp$6 = pos.val;
          if (_tmp$6 >>> 0 < boxes.length) {
            boxes[_tmp$6] = node_min_x.val;
          } else {
            $oob();
          }
          const _tmp$7 = pos.val + 1 | 0;
          if (_tmp$7 >>> 0 < boxes.length) {
            boxes[_tmp$7] = node_min_y.val;
          } else {
            $oob();
          }
          const _tmp$8 = pos.val + 2 | 0;
          if (_tmp$8 >>> 0 < boxes.length) {
            boxes[_tmp$8] = node_max_x.val;
          } else {
            $oob();
          }
          const _tmp$9 = pos.val + 3 | 0;
          if (_tmp$9 >>> 0 < boxes.length) {
            boxes[_tmp$9] = node_max_y.val;
          } else {
            $oob();
          }
          pos.val = pos.val + 4 | 0;
          continue;
        } else {
          break;
        }
      }
      i.val = i.val + 1 | 0;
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
  const pos = new _M0TPB8MutLocalGiE(pos0);
  const span = new _M0TPB8MutLocalGiE(Math.imul(node_size, 4) | 0);
  const l = new _M0TPB8MutLocalGiE(level);
  while (true) {
    if (l.val > 0) {
      const _tmp = pos.val >> 2;
      pos.val = _tmp >>> 0 < indices.length ? indices[_tmp] : $oob();
      span.val = Math.imul(span.val, node_size) | 0;
      l.val = l.val - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const leaf_end = _M0FP37varalla8flatbush3src8int__min(pos.val + span.val | 0, Math.imul(self.num_items, 4) | 0);
  let f;
  _L: {
    if (filter === undefined) {
      const p = new _M0TPB8MutLocalGiE(pos.val);
      while (true) {
        if (p.val < leaf_end) {
          const _tmp = p.val >> 2;
          _M0MPC15array5Array4pushGiE(results, _tmp >>> 0 < indices.length ? indices[_tmp] : $oob());
          p.val = p.val + 4 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      const _Some = filter;
      const _f = _Some;
      f = _f;
      break _L;
    }
  }
  const p = new _M0TPB8MutLocalGiE(pos.val);
  while (true) {
    if (p.val < leaf_end) {
      const _tmp = p.val >> 2;
      const index = _tmp >>> 0 < indices.length ? indices[_tmp] : $oob();
      const _tmp$2 = p.val;
      const _tmp$3 = _tmp$2 >>> 0 < boxes.length ? boxes[_tmp$2] : $oob();
      const _tmp$4 = p.val + 1 | 0;
      const _tmp$5 = _tmp$4 >>> 0 < boxes.length ? boxes[_tmp$4] : $oob();
      const _tmp$6 = p.val + 2 | 0;
      const _tmp$7 = _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob();
      const _tmp$8 = p.val + 3 | 0;
      if (f(index, _tmp$3, _tmp$5, _tmp$7, _tmp$8 >>> 0 < boxes.length ? boxes[_tmp$8] : $oob())) {
        _M0MPC15array5Array4pushGiE(results, index);
      }
      p.val = p.val + 4 | 0;
      continue;
    } else {
      return;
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
  const cap = (Math.imul(Math.imul(_M0MPC15array5Array6lengthGiE(level_bounds) + 1 | 0, node_size) | 0, 2) | 0) + 8 | 0;
  const stack = $make_array_len_and_init(cap, 0);
  const top = new _M0TPB8MutLocalGiE(0);
  const _tmp = top.val;
  if (_tmp >>> 0 < stack.length) {
    stack[_tmp] = boxes.length - 4 | 0;
  } else {
    $oob();
  }
  const _tmp$2 = top.val + 1 | 0;
  if (_tmp$2 >>> 0 < stack.length) {
    stack[_tmp$2] = _M0MPC15array5Array6lengthGiE(level_bounds) - 1 | 0;
  } else {
    $oob();
  }
  top.val = top.val + 2 | 0;
  while (true) {
    if (top.val > 0) {
      top.val = top.val - 2 | 0;
      const _tmp$3 = top.val + 1 | 0;
      const level = _tmp$3 >>> 0 < stack.length ? stack[_tmp$3] : $oob();
      const _tmp$4 = top.val;
      const node_index = _tmp$4 >>> 0 < stack.length ? stack[_tmp$4] : $oob();
      if ((node_index & 1) === 1) {
        _M0MP37varalla8flatbush3src8Flatbush18collect__contained(self, node_index - 1 | 0, level, results, filter);
        continue;
      }
      const end = _M0FP37varalla8flatbush3src8int__min(node_index + (Math.imul(node_size, 4) | 0) | 0, _M0MPC15array5Array2atGiE(level_bounds, level));
      const is_node = level !== 0;
      const pos = new _M0TPB8MutLocalGiE(node_index);
      while (true) {
        if (pos.val < end) {
          const _tmp$5 = pos.val;
          const x0 = _tmp$5 >>> 0 < boxes.length ? boxes[_tmp$5] : $oob();
          const _tmp$6 = pos.val + 1 | 0;
          const y0 = _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob();
          const _tmp$7 = pos.val + 2 | 0;
          const x1 = _tmp$7 >>> 0 < boxes.length ? boxes[_tmp$7] : $oob();
          const _tmp$8 = pos.val + 3 | 0;
          const y1 = _tmp$8 >>> 0 < boxes.length ? boxes[_tmp$8] : $oob();
          if (max_x < x0 || (max_y < y0 || (min_x > x1 || min_y > y1))) {
            pos.val = pos.val + 4 | 0;
            continue;
          }
          const _tmp$9 = pos.val >> 2;
          const index = _tmp$9 >>> 0 < indices.length ? indices[_tmp$9] : $oob();
          if (is_node) {
            const c = min_x <= x0 && (min_y <= y0 && (max_x >= x1 && max_y >= y1)) ? 1 : 0;
            const _tmp$10 = top.val;
            if (_tmp$10 >>> 0 < stack.length) {
              stack[_tmp$10] = index | c;
            } else {
              $oob();
            }
            const _tmp$11 = top.val + 1 | 0;
            if (_tmp$11 >>> 0 < stack.length) {
              stack[_tmp$11] = level - 1 | 0;
            } else {
              $oob();
            }
            top.val = top.val + 2 | 0;
          } else {
            let f;
            _L: {
              _L$2: {
                if (filter === undefined) {
                  _M0MPC15array5Array4pushGiE(results, index);
                } else {
                  const _Some = filter;
                  const _f = _Some;
                  f = _f;
                  break _L$2;
                }
                break _L;
              }
              if (f(index, x0, y0, x1, y1)) {
                _M0MPC15array5Array4pushGiE(results, index);
              }
            }
          }
          pos.val = pos.val + 4 | 0;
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
  const cap = (Math.imul(Math.imul(_M0MPC15array5Array6lengthGiE(level_bounds) + 1 | 0, node_size) | 0, 2) | 0) + 8 | 0;
  const stack = $make_array_len_and_init(cap, 0);
  const top = new _M0TPB8MutLocalGiE(0);
  const _tmp = top.val;
  if (_tmp >>> 0 < stack.length) {
    stack[_tmp] = boxes.length - 4 | 0;
  } else {
    $oob();
  }
  const _tmp$2 = top.val + 1 | 0;
  if (_tmp$2 >>> 0 < stack.length) {
    stack[_tmp$2] = _M0MPC15array5Array6lengthGiE(level_bounds) - 1 | 0;
  } else {
    $oob();
  }
  top.val = top.val + 2 | 0;
  while (true) {
    if (top.val > 0) {
      top.val = top.val - 2 | 0;
      const _tmp$3 = top.val + 1 | 0;
      const level = _tmp$3 >>> 0 < stack.length ? stack[_tmp$3] : $oob();
      const _tmp$4 = top.val;
      const node_index = _tmp$4 >>> 0 < stack.length ? stack[_tmp$4] : $oob();
      const end = _M0FP37varalla8flatbush3src8int__min(node_index + (Math.imul(node_size, 4) | 0) | 0, _M0MPC15array5Array2atGiE(level_bounds, level));
      const is_node = level !== 0;
      const pos = new _M0TPB8MutLocalGiE(node_index);
      while (true) {
        if (pos.val < end) {
          const _tmp$5 = pos.val;
          const x0 = _tmp$5 >>> 0 < boxes.length ? boxes[_tmp$5] : $oob();
          const _tmp$6 = pos.val + 1 | 0;
          const y0 = _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob();
          const _tmp$7 = pos.val + 2 | 0;
          const x1 = _tmp$7 >>> 0 < boxes.length ? boxes[_tmp$7] : $oob();
          const _tmp$8 = pos.val + 3 | 0;
          const y1 = _tmp$8 >>> 0 < boxes.length ? boxes[_tmp$8] : $oob();
          if (max_x < x0 || (max_y < y0 || (min_x > x1 || min_y > y1))) {
            pos.val = pos.val + 4 | 0;
            continue;
          }
          const _tmp$9 = pos.val >> 2;
          const index = _tmp$9 >>> 0 < indices.length ? indices[_tmp$9] : $oob();
          if (is_node) {
            if (filter === undefined) {
              if (min_x <= x0 && (min_y <= y0 && (max_x >= x1 && max_y >= y1))) {
                return new _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(true);
              }
            }
            const _tmp$10 = top.val;
            if (_tmp$10 >>> 0 < stack.length) {
              stack[_tmp$10] = index;
            } else {
              $oob();
            }
            const _tmp$11 = top.val + 1 | 0;
            if (_tmp$11 >>> 0 < stack.length) {
              stack[_tmp$11] = level - 1 | 0;
            } else {
              $oob();
            }
            top.val = top.val + 2 | 0;
          } else {
            let f;
            _L: {
              if (filter === undefined) {
                return new _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(true);
              } else {
                const _Some = filter;
                const _f = _Some;
                f = _f;
                break _L;
              }
            }
            if (f(index, x0, y0, x1, y1)) {
              return new _M0DTPC16result6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(true);
            }
          }
          pos.val = pos.val + 4 | 0;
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
  const bound = new _M0TPB8MutLocalGdE(max_distance * max_distance);
  const nearest = new _M0TPB8MutLocalGiE(-1);
  const heap = _M0MP37varalla8flatbush3src4Heap4make();
  _M0MP37varalla8flatbush3src4Heap4push(heap, boxes.length - 4 | 0, 0);
  while (true) {
    if (heap.size > 0) {
      let _tmp;
      if (track_nearest) {
        let _tmp$2;
        if (nearest.val !== -1) {
          const _tmp$3 = heap.dists;
          _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) >= bound.val;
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
        if (_M0MPC15array5Array6lengthGiE(results) + 0 === max_results) {
          break;
        }
        continue;
      }
      const level = new _M0TPB8MutLocalGiE(0);
      while (true) {
        if (top >= _M0MPC15array5Array2atGiE(level_bounds, level.val)) {
          level.val = level.val + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const end = _M0FP37varalla8flatbush3src8int__min(top + node_size4 | 0, _M0MPC15array5Array2atGiE(level_bounds, level.val));
      const pos = new _M0TPB8MutLocalGiE(top);
      while (true) {
        if (pos.val < end) {
          const _tmp$3 = pos.val;
          const b_min_x = _tmp$3 >>> 0 < boxes.length ? boxes[_tmp$3] : $oob();
          const _tmp$4 = pos.val + 1 | 0;
          const b_min_y = _tmp$4 >>> 0 < boxes.length ? boxes[_tmp$4] : $oob();
          const _tmp$5 = pos.val + 2 | 0;
          const b_max_x = _tmp$5 >>> 0 < boxes.length ? boxes[_tmp$5] : $oob();
          const _tmp$6 = pos.val + 3 | 0;
          const b_max_y = _tmp$6 >>> 0 < boxes.length ? boxes[_tmp$6] : $oob();
          const dx = _M0FP37varalla8flatbush3src4dmax(_M0FP37varalla8flatbush3src4dmax(0, b_min_x - x), x - b_max_x);
          const dy = _M0FP37varalla8flatbush3src4dmax(_M0FP37varalla8flatbush3src4dmax(0, b_min_y - y), y - b_max_y);
          const dist = dx * dx + dy * dy;
          if (dist > bound.val) {
            pos.val = pos.val + 4 | 0;
            continue;
          }
          const _tmp$7 = pos.val >> 2;
          const child_index = _tmp$7 >>> 0 < indices.length ? indices[_tmp$7] : $oob();
          if (level.val === 0) {
            let pass;
            let f;
            _L: {
              _L$2: {
                if (filter === undefined) {
                  pass = true;
                } else {
                  const _Some = filter;
                  const _f = _Some;
                  f = _f;
                  break _L$2;
                }
                break _L;
              }
              pass = f(child_index);
            }
            if (pass) {
              if (track_nearest) {
                nearest.val = child_index;
                bound.val = dist;
              } else {
                _M0MP37varalla8flatbush3src4Heap4push(heap, child_index << 1 | 1, dist);
              }
            }
          } else {
            _M0MP37varalla8flatbush3src4Heap4push(heap, child_index, dist);
          }
          pos.val = pos.val + 4 | 0;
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
  if (nearest.val !== -1) {
    _M0MPC15array5Array4pushGiE(results, nearest.val);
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
  return "varalla/flatbush 0.1.1 (MoonBit JS backend)";
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi9fb__build(count) {
  const index = _M0MP37varalla8flatbush3src8Flatbush11new_2einner(count, 16);
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < count) {
      _M0MP37varalla8flatbush3src8Flatbush11add_2einner(index, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__minx(i.val), _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__miny(i.val), new _M0DTPC16option6OptionGdE4Some(_M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxx(i.val)), new _M0DTPC16option6OptionGdE4Some(_M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxy(i.val)));
      i.val = i.val + 1 | 0;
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
    const e = _try_err;
    r = new _M0DTPB6ResultGuRP37varalla8flatbush3src13FlatbushErrorE3Err(e);
  }
  if (r.$tag === 1) {
    _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val = index;
    return count;
  } else {
    return -1;
  }
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi10fb__bounds() {
  let index;
  _L: {
    const _bind = _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val;
    if (_bind === undefined) {
      return "{}";
    } else {
      const _Some = _bind;
      const _index = _Some;
      index = _index;
      break _L;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "{\"minx\":");
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, index.min_x);
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ",\"miny\":");
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, index.min_y);
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ",\"maxx\":");
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, index.max_x);
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ",\"maxy\":");
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, index.max_y);
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "}");
  return _M0MPB13StringBuilder10to__string(_string_builder);
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi11write__rect(buf, id) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "[");
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, id);
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ",");
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__minx(id));
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ",");
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__miny(id));
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ",");
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxx(id));
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ",");
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, _M0FP47varalla8flatbush10web_2ddemo5mbapi8js__maxy(id));
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "]");
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder));
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi10fb__search(min_x, min_y, max_x, max_y) {
  let index;
  _L: {
    const _bind = _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val;
    if (_bind === undefined) {
      return "[]";
    } else {
      const _Some = _bind;
      const _index = _Some;
      index = _index;
      break _L;
    }
  }
  let r;
  let _try_err;
  _L$2: {
    _L$3: {
      const _bind = _M0MP37varalla8flatbush3src8Flatbush6search(index, min_x, min_y, max_x, max_y, undefined);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$3;
      }
      r = new _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(_tmp);
      break _L$2;
    }
    const e = _try_err;
    r = new _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err(e);
  }
  let hits;
  _L$3: {
    if (r.$tag === 1) {
      const _Ok = r;
      const _hits = _Ok._0;
      hits = _hits;
      break _L$3;
    } else {
      return "[]";
    }
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "[");
  const k = new _M0TPB8MutLocalGiE(0);
  const _bind = hits.len;
  const _bind$2 = hits.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const id = _bind$2[_];
      if (k.val > 0) {
        _M0IPB13StringBuilderPB6Logger13write__string(buf, ",");
      }
      _M0FP47varalla8flatbush10web_2ddemo5mbapi11write__rect(buf, id);
      k.val = k.val + 1 | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "]");
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0FP47varalla8flatbush10web_2ddemo5mbapi12fb__collides(min_x, min_y, max_x, max_y) {
  let index;
  _L: {
    const _bind = _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val;
    if (_bind === undefined) {
      return -1;
    } else {
      const _Some = _bind;
      const _index = _Some;
      index = _index;
      break _L;
    }
  }
  let r;
  let _try_err;
  _L$2: {
    _L$3: {
      const _bind = _M0MP37varalla8flatbush3src8Flatbush8collides(index, min_x, min_y, max_x, max_y, undefined);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$3;
      }
      r = new _M0DTPB6ResultGbRP37varalla8flatbush3src13FlatbushErrorE2Ok(_tmp);
      break _L$2;
    }
    const e = _try_err;
    r = new _M0DTPB6ResultGbRP37varalla8flatbush3src13FlatbushErrorE3Err(e);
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
function _M0FP47varalla8flatbush10web_2ddemo5mbapi13fb__neighbors(x, y, k) {
  let index;
  _L: {
    const _bind = _M0FP47varalla8flatbush10web_2ddemo5mbapi10index__ref.val;
    if (_bind === undefined) {
      return "[]";
    } else {
      const _Some = _bind;
      const _index = _Some;
      index = _index;
      break _L;
    }
  }
  let r;
  let _try_err;
  _L$2: {
    _L$3: {
      const _bind = _M0MP37varalla8flatbush3src8Flatbush9neighbors(index, x, y, new _M0DTPC16option6OptionGdE4Some(k + 0), _M0DTPC16option6OptionGdE4None__, undefined);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$3;
      }
      r = new _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE2Ok(_tmp);
      break _L$2;
    }
    const e = _try_err;
    r = new _M0DTPB6ResultGRPB5ArrayGiERP37varalla8flatbush3src13FlatbushErrorE3Err(e);
  }
  let ids;
  _L$3: {
    if (r.$tag === 1) {
      const _Ok = r;
      const _ids = _Ok._0;
      ids = _ids;
      break _L$3;
    } else {
      return "[]";
    }
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "[");
  const n = new _M0TPB8MutLocalGiE(0);
  const _bind = ids.len;
  const _bind$2 = ids.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const id = _bind$2[_];
      if (n.val > 0) {
        _M0IPB13StringBuilderPB6Logger13write__string(buf, ",");
      }
      _M0FP47varalla8flatbush10web_2ddemo5mbapi11write__rect(buf, id);
      n.val = n.val + 1 | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "]");
  return _M0MPB13StringBuilder10to__string(buf);
}
export { _M0FP47varalla8flatbush10web_2ddemo5mbapi11fb__version as fb_version, _M0FP47varalla8flatbush10web_2ddemo5mbapi9fb__build as fb_build, _M0FP47varalla8flatbush10web_2ddemo5mbapi10fb__bounds as fb_bounds, _M0FP47varalla8flatbush10web_2ddemo5mbapi10fb__search as fb_search, _M0FP47varalla8flatbush10web_2ddemo5mbapi12fb__collides as fb_collides, _M0FP47varalla8flatbush10web_2ddemo5mbapi13fb__neighbors as fb_neighbors }
//# sourceMappingURL=mbapi.js.map

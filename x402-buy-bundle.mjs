var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/base64-js/index.js
var require_base64_js = __commonJS({
  "node_modules/base64-js/index.js"(exports) {
    "use strict";
    exports.byteLength = byteLength;
    exports.toByteArray = toByteArray;
    exports.fromByteArray = fromByteArray;
    var lookup = [];
    var revLookup = [];
    var Arr = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
    var code = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    for (i3 = 0, len = code.length; i3 < len; ++i3) {
      lookup[i3] = code[i3];
      revLookup[code.charCodeAt(i3)] = i3;
    }
    var i3;
    var len;
    revLookup["-".charCodeAt(0)] = 62;
    revLookup["_".charCodeAt(0)] = 63;
    function getLens(b64) {
      var len2 = b64.length;
      if (len2 % 4 > 0) {
        throw new Error("Invalid string. Length must be a multiple of 4");
      }
      var validLen = b64.indexOf("=");
      if (validLen === -1) validLen = len2;
      var placeHoldersLen = validLen === len2 ? 0 : 4 - validLen % 4;
      return [validLen, placeHoldersLen];
    }
    function byteLength(b64) {
      var lens = getLens(b64);
      var validLen = lens[0];
      var placeHoldersLen = lens[1];
      return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
    }
    function _byteLength(b64, validLen, placeHoldersLen) {
      return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
    }
    function toByteArray(b64) {
      var tmp;
      var lens = getLens(b64);
      var validLen = lens[0];
      var placeHoldersLen = lens[1];
      var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen));
      var curByte = 0;
      var len2 = placeHoldersLen > 0 ? validLen - 4 : validLen;
      var i4;
      for (i4 = 0; i4 < len2; i4 += 4) {
        tmp = revLookup[b64.charCodeAt(i4)] << 18 | revLookup[b64.charCodeAt(i4 + 1)] << 12 | revLookup[b64.charCodeAt(i4 + 2)] << 6 | revLookup[b64.charCodeAt(i4 + 3)];
        arr[curByte++] = tmp >> 16 & 255;
        arr[curByte++] = tmp >> 8 & 255;
        arr[curByte++] = tmp & 255;
      }
      if (placeHoldersLen === 2) {
        tmp = revLookup[b64.charCodeAt(i4)] << 2 | revLookup[b64.charCodeAt(i4 + 1)] >> 4;
        arr[curByte++] = tmp & 255;
      }
      if (placeHoldersLen === 1) {
        tmp = revLookup[b64.charCodeAt(i4)] << 10 | revLookup[b64.charCodeAt(i4 + 1)] << 4 | revLookup[b64.charCodeAt(i4 + 2)] >> 2;
        arr[curByte++] = tmp >> 8 & 255;
        arr[curByte++] = tmp & 255;
      }
      return arr;
    }
    function tripletToBase64(num) {
      return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
    }
    function encodeChunk(uint8, start, end) {
      var tmp;
      var output = [];
      for (var i4 = start; i4 < end; i4 += 3) {
        tmp = (uint8[i4] << 16 & 16711680) + (uint8[i4 + 1] << 8 & 65280) + (uint8[i4 + 2] & 255);
        output.push(tripletToBase64(tmp));
      }
      return output.join("");
    }
    function fromByteArray(uint8) {
      var tmp;
      var len2 = uint8.length;
      var extraBytes = len2 % 3;
      var parts = [];
      var maxChunkLength = 16383;
      for (var i4 = 0, len22 = len2 - extraBytes; i4 < len22; i4 += maxChunkLength) {
        parts.push(encodeChunk(uint8, i4, i4 + maxChunkLength > len22 ? len22 : i4 + maxChunkLength));
      }
      if (extraBytes === 1) {
        tmp = uint8[len2 - 1];
        parts.push(
          lookup[tmp >> 2] + lookup[tmp << 4 & 63] + "=="
        );
      } else if (extraBytes === 2) {
        tmp = (uint8[len2 - 2] << 8) + uint8[len2 - 1];
        parts.push(
          lookup[tmp >> 10] + lookup[tmp >> 4 & 63] + lookup[tmp << 2 & 63] + "="
        );
      }
      return parts.join("");
    }
  }
});

// node_modules/ieee754/index.js
var require_ieee754 = __commonJS({
  "node_modules/ieee754/index.js"(exports) {
    exports.read = function(buffer, offset, isLE, mLen, nBytes) {
      var e2, m3;
      var eLen = nBytes * 8 - mLen - 1;
      var eMax = (1 << eLen) - 1;
      var eBias = eMax >> 1;
      var nBits = -7;
      var i3 = isLE ? nBytes - 1 : 0;
      var d4 = isLE ? -1 : 1;
      var s3 = buffer[offset + i3];
      i3 += d4;
      e2 = s3 & (1 << -nBits) - 1;
      s3 >>= -nBits;
      nBits += eLen;
      for (; nBits > 0; e2 = e2 * 256 + buffer[offset + i3], i3 += d4, nBits -= 8) {
      }
      m3 = e2 & (1 << -nBits) - 1;
      e2 >>= -nBits;
      nBits += mLen;
      for (; nBits > 0; m3 = m3 * 256 + buffer[offset + i3], i3 += d4, nBits -= 8) {
      }
      if (e2 === 0) {
        e2 = 1 - eBias;
      } else if (e2 === eMax) {
        return m3 ? NaN : (s3 ? -1 : 1) * Infinity;
      } else {
        m3 = m3 + Math.pow(2, mLen);
        e2 = e2 - eBias;
      }
      return (s3 ? -1 : 1) * m3 * Math.pow(2, e2 - mLen);
    };
    exports.write = function(buffer, value, offset, isLE, mLen, nBytes) {
      var e2, m3, c3;
      var eLen = nBytes * 8 - mLen - 1;
      var eMax = (1 << eLen) - 1;
      var eBias = eMax >> 1;
      var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
      var i3 = isLE ? 0 : nBytes - 1;
      var d4 = isLE ? 1 : -1;
      var s3 = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
      value = Math.abs(value);
      if (isNaN(value) || value === Infinity) {
        m3 = isNaN(value) ? 1 : 0;
        e2 = eMax;
      } else {
        e2 = Math.floor(Math.log(value) / Math.LN2);
        if (value * (c3 = Math.pow(2, -e2)) < 1) {
          e2--;
          c3 *= 2;
        }
        if (e2 + eBias >= 1) {
          value += rt / c3;
        } else {
          value += rt * Math.pow(2, 1 - eBias);
        }
        if (value * c3 >= 2) {
          e2++;
          c3 /= 2;
        }
        if (e2 + eBias >= eMax) {
          m3 = 0;
          e2 = eMax;
        } else if (e2 + eBias >= 1) {
          m3 = (value * c3 - 1) * Math.pow(2, mLen);
          e2 = e2 + eBias;
        } else {
          m3 = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
          e2 = 0;
        }
      }
      for (; mLen >= 8; buffer[offset + i3] = m3 & 255, i3 += d4, m3 /= 256, mLen -= 8) {
      }
      e2 = e2 << mLen | m3;
      eLen += mLen;
      for (; eLen > 0; buffer[offset + i3] = e2 & 255, i3 += d4, e2 /= 256, eLen -= 8) {
      }
      buffer[offset + i3 - d4] |= s3 * 128;
    };
  }
});

// node_modules/buffer/index.js
var require_buffer = __commonJS({
  "node_modules/buffer/index.js"(exports) {
    "use strict";
    var base64 = require_base64_js();
    var ieee754 = require_ieee754();
    var customInspectSymbol = typeof Symbol === "function" && typeof Symbol["for"] === "function" ? Symbol["for"]("nodejs.util.inspect.custom") : null;
    exports.Buffer = Buffer21;
    exports.SlowBuffer = SlowBuffer;
    exports.INSPECT_MAX_BYTES = 50;
    var K_MAX_LENGTH = 2147483647;
    exports.kMaxLength = K_MAX_LENGTH;
    Buffer21.TYPED_ARRAY_SUPPORT = typedArraySupport();
    if (!Buffer21.TYPED_ARRAY_SUPPORT && typeof console !== "undefined" && typeof console.error === "function") {
      console.error(
        "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
      );
    }
    function typedArraySupport() {
      try {
        const arr = new Uint8Array(1);
        const proto = { foo: function() {
          return 42;
        } };
        Object.setPrototypeOf(proto, Uint8Array.prototype);
        Object.setPrototypeOf(arr, proto);
        return arr.foo() === 42;
      } catch (e2) {
        return false;
      }
    }
    Object.defineProperty(Buffer21.prototype, "parent", {
      enumerable: true,
      get: function() {
        if (!Buffer21.isBuffer(this)) return void 0;
        return this.buffer;
      }
    });
    Object.defineProperty(Buffer21.prototype, "offset", {
      enumerable: true,
      get: function() {
        if (!Buffer21.isBuffer(this)) return void 0;
        return this.byteOffset;
      }
    });
    function createBuffer(length) {
      if (length > K_MAX_LENGTH) {
        throw new RangeError('The value "' + length + '" is invalid for option "size"');
      }
      const buf = new Uint8Array(length);
      Object.setPrototypeOf(buf, Buffer21.prototype);
      return buf;
    }
    function Buffer21(arg, encodingOrOffset, length) {
      if (typeof arg === "number") {
        if (typeof encodingOrOffset === "string") {
          throw new TypeError(
            'The "string" argument must be of type string. Received type number'
          );
        }
        return allocUnsafe(arg);
      }
      return from(arg, encodingOrOffset, length);
    }
    Buffer21.poolSize = 8192;
    function from(value, encodingOrOffset, length) {
      if (typeof value === "string") {
        return fromString7(value, encodingOrOffset);
      }
      if (ArrayBuffer.isView(value)) {
        return fromArrayView(value);
      }
      if (value == null) {
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
        );
      }
      if (isInstance(value, ArrayBuffer) || value && isInstance(value.buffer, ArrayBuffer)) {
        return fromArrayBuffer(value, encodingOrOffset, length);
      }
      if (typeof SharedArrayBuffer !== "undefined" && (isInstance(value, SharedArrayBuffer) || value && isInstance(value.buffer, SharedArrayBuffer))) {
        return fromArrayBuffer(value, encodingOrOffset, length);
      }
      if (typeof value === "number") {
        throw new TypeError(
          'The "value" argument must not be of type number. Received type number'
        );
      }
      const valueOf = value.valueOf && value.valueOf();
      if (valueOf != null && valueOf !== value) {
        return Buffer21.from(valueOf, encodingOrOffset, length);
      }
      const b3 = fromObject(value);
      if (b3) return b3;
      if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] === "function") {
        return Buffer21.from(value[Symbol.toPrimitive]("string"), encodingOrOffset, length);
      }
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
      );
    }
    Buffer21.from = function(value, encodingOrOffset, length) {
      return from(value, encodingOrOffset, length);
    };
    Object.setPrototypeOf(Buffer21.prototype, Uint8Array.prototype);
    Object.setPrototypeOf(Buffer21, Uint8Array);
    function assertSize(size) {
      if (typeof size !== "number") {
        throw new TypeError('"size" argument must be of type number');
      } else if (size < 0) {
        throw new RangeError('The value "' + size + '" is invalid for option "size"');
      }
    }
    function alloc(size, fill, encoding) {
      assertSize(size);
      if (size <= 0) {
        return createBuffer(size);
      }
      if (fill !== void 0) {
        return typeof encoding === "string" ? createBuffer(size).fill(fill, encoding) : createBuffer(size).fill(fill);
      }
      return createBuffer(size);
    }
    Buffer21.alloc = function(size, fill, encoding) {
      return alloc(size, fill, encoding);
    };
    function allocUnsafe(size) {
      assertSize(size);
      return createBuffer(size < 0 ? 0 : checked(size) | 0);
    }
    Buffer21.allocUnsafe = function(size) {
      return allocUnsafe(size);
    };
    Buffer21.allocUnsafeSlow = function(size) {
      return allocUnsafe(size);
    };
    function fromString7(string, encoding) {
      if (typeof encoding !== "string" || encoding === "") {
        encoding = "utf8";
      }
      if (!Buffer21.isEncoding(encoding)) {
        throw new TypeError("Unknown encoding: " + encoding);
      }
      const length = byteLength(string, encoding) | 0;
      let buf = createBuffer(length);
      const actual = buf.write(string, encoding);
      if (actual !== length) {
        buf = buf.slice(0, actual);
      }
      return buf;
    }
    function fromArrayLike(array) {
      const length = array.length < 0 ? 0 : checked(array.length) | 0;
      const buf = createBuffer(length);
      for (let i3 = 0; i3 < length; i3 += 1) {
        buf[i3] = array[i3] & 255;
      }
      return buf;
    }
    function fromArrayView(arrayView) {
      if (isInstance(arrayView, Uint8Array)) {
        const copy = new Uint8Array(arrayView);
        return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength);
      }
      return fromArrayLike(arrayView);
    }
    function fromArrayBuffer(array, byteOffset, length) {
      if (byteOffset < 0 || array.byteLength < byteOffset) {
        throw new RangeError('"offset" is outside of buffer bounds');
      }
      if (array.byteLength < byteOffset + (length || 0)) {
        throw new RangeError('"length" is outside of buffer bounds');
      }
      let buf;
      if (byteOffset === void 0 && length === void 0) {
        buf = new Uint8Array(array);
      } else if (length === void 0) {
        buf = new Uint8Array(array, byteOffset);
      } else {
        buf = new Uint8Array(array, byteOffset, length);
      }
      Object.setPrototypeOf(buf, Buffer21.prototype);
      return buf;
    }
    function fromObject(obj) {
      if (Buffer21.isBuffer(obj)) {
        const len = checked(obj.length) | 0;
        const buf = createBuffer(len);
        if (buf.length === 0) {
          return buf;
        }
        obj.copy(buf, 0, 0, len);
        return buf;
      }
      if (obj.length !== void 0) {
        if (typeof obj.length !== "number" || numberIsNaN(obj.length)) {
          return createBuffer(0);
        }
        return fromArrayLike(obj);
      }
      if (obj.type === "Buffer" && Array.isArray(obj.data)) {
        return fromArrayLike(obj.data);
      }
    }
    function checked(length) {
      if (length >= K_MAX_LENGTH) {
        throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + K_MAX_LENGTH.toString(16) + " bytes");
      }
      return length | 0;
    }
    function SlowBuffer(length) {
      if (+length != length) {
        length = 0;
      }
      return Buffer21.alloc(+length);
    }
    Buffer21.isBuffer = function isBuffer(b3) {
      return b3 != null && b3._isBuffer === true && b3 !== Buffer21.prototype;
    };
    Buffer21.compare = function compare(a3, b3) {
      if (isInstance(a3, Uint8Array)) a3 = Buffer21.from(a3, a3.offset, a3.byteLength);
      if (isInstance(b3, Uint8Array)) b3 = Buffer21.from(b3, b3.offset, b3.byteLength);
      if (!Buffer21.isBuffer(a3) || !Buffer21.isBuffer(b3)) {
        throw new TypeError(
          'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
        );
      }
      if (a3 === b3) return 0;
      let x3 = a3.length;
      let y5 = b3.length;
      for (let i3 = 0, len = Math.min(x3, y5); i3 < len; ++i3) {
        if (a3[i3] !== b3[i3]) {
          x3 = a3[i3];
          y5 = b3[i3];
          break;
        }
      }
      if (x3 < y5) return -1;
      if (y5 < x3) return 1;
      return 0;
    };
    Buffer21.isEncoding = function isEncoding(encoding) {
      switch (String(encoding).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return true;
        default:
          return false;
      }
    };
    Buffer21.concat = function concat(list, length) {
      if (!Array.isArray(list)) {
        throw new TypeError('"list" argument must be an Array of Buffers');
      }
      if (list.length === 0) {
        return Buffer21.alloc(0);
      }
      let i3;
      if (length === void 0) {
        length = 0;
        for (i3 = 0; i3 < list.length; ++i3) {
          length += list[i3].length;
        }
      }
      const buffer = Buffer21.allocUnsafe(length);
      let pos = 0;
      for (i3 = 0; i3 < list.length; ++i3) {
        let buf = list[i3];
        if (isInstance(buf, Uint8Array)) {
          if (pos + buf.length > buffer.length) {
            if (!Buffer21.isBuffer(buf)) buf = Buffer21.from(buf);
            buf.copy(buffer, pos);
          } else {
            Uint8Array.prototype.set.call(
              buffer,
              buf,
              pos
            );
          }
        } else if (!Buffer21.isBuffer(buf)) {
          throw new TypeError('"list" argument must be an Array of Buffers');
        } else {
          buf.copy(buffer, pos);
        }
        pos += buf.length;
      }
      return buffer;
    };
    function byteLength(string, encoding) {
      if (Buffer21.isBuffer(string)) {
        return string.length;
      }
      if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer)) {
        return string.byteLength;
      }
      if (typeof string !== "string") {
        throw new TypeError(
          'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof string
        );
      }
      const len = string.length;
      const mustMatch = arguments.length > 2 && arguments[2] === true;
      if (!mustMatch && len === 0) return 0;
      let loweredCase = false;
      for (; ; ) {
        switch (encoding) {
          case "ascii":
          case "latin1":
          case "binary":
            return len;
          case "utf8":
          case "utf-8":
            return utf8ToBytes(string).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return len * 2;
          case "hex":
            return len >>> 1;
          case "base64":
            return base64ToBytes(string).length;
          default:
            if (loweredCase) {
              return mustMatch ? -1 : utf8ToBytes(string).length;
            }
            encoding = ("" + encoding).toLowerCase();
            loweredCase = true;
        }
      }
    }
    Buffer21.byteLength = byteLength;
    function slowToString(encoding, start, end) {
      let loweredCase = false;
      if (start === void 0 || start < 0) {
        start = 0;
      }
      if (start > this.length) {
        return "";
      }
      if (end === void 0 || end > this.length) {
        end = this.length;
      }
      if (end <= 0) {
        return "";
      }
      end >>>= 0;
      start >>>= 0;
      if (end <= start) {
        return "";
      }
      if (!encoding) encoding = "utf8";
      while (true) {
        switch (encoding) {
          case "hex":
            return hexSlice(this, start, end);
          case "utf8":
          case "utf-8":
            return utf8Slice(this, start, end);
          case "ascii":
            return asciiSlice(this, start, end);
          case "latin1":
          case "binary":
            return latin1Slice(this, start, end);
          case "base64":
            return base64Slice(this, start, end);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return utf16leSlice(this, start, end);
          default:
            if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
            encoding = (encoding + "").toLowerCase();
            loweredCase = true;
        }
      }
    }
    Buffer21.prototype._isBuffer = true;
    function swap(b3, n2, m3) {
      const i3 = b3[n2];
      b3[n2] = b3[m3];
      b3[m3] = i3;
    }
    Buffer21.prototype.swap16 = function swap16() {
      const len = this.length;
      if (len % 2 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 16-bits");
      }
      for (let i3 = 0; i3 < len; i3 += 2) {
        swap(this, i3, i3 + 1);
      }
      return this;
    };
    Buffer21.prototype.swap32 = function swap32() {
      const len = this.length;
      if (len % 4 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 32-bits");
      }
      for (let i3 = 0; i3 < len; i3 += 4) {
        swap(this, i3, i3 + 3);
        swap(this, i3 + 1, i3 + 2);
      }
      return this;
    };
    Buffer21.prototype.swap64 = function swap64() {
      const len = this.length;
      if (len % 8 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 64-bits");
      }
      for (let i3 = 0; i3 < len; i3 += 8) {
        swap(this, i3, i3 + 7);
        swap(this, i3 + 1, i3 + 6);
        swap(this, i3 + 2, i3 + 5);
        swap(this, i3 + 3, i3 + 4);
      }
      return this;
    };
    Buffer21.prototype.toString = function toString3() {
      const length = this.length;
      if (length === 0) return "";
      if (arguments.length === 0) return utf8Slice(this, 0, length);
      return slowToString.apply(this, arguments);
    };
    Buffer21.prototype.toLocaleString = Buffer21.prototype.toString;
    Buffer21.prototype.equals = function equals8(b3) {
      if (!Buffer21.isBuffer(b3)) throw new TypeError("Argument must be a Buffer");
      if (this === b3) return true;
      return Buffer21.compare(this, b3) === 0;
    };
    Buffer21.prototype.inspect = function inspect() {
      let str = "";
      const max = exports.INSPECT_MAX_BYTES;
      str = this.toString("hex", 0, max).replace(/(.{2})/g, "$1 ").trim();
      if (this.length > max) str += " ... ";
      return "<Buffer " + str + ">";
    };
    if (customInspectSymbol) {
      Buffer21.prototype[customInspectSymbol] = Buffer21.prototype.inspect;
    }
    Buffer21.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
      if (isInstance(target, Uint8Array)) {
        target = Buffer21.from(target, target.offset, target.byteLength);
      }
      if (!Buffer21.isBuffer(target)) {
        throw new TypeError(
          'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof target
        );
      }
      if (start === void 0) {
        start = 0;
      }
      if (end === void 0) {
        end = target ? target.length : 0;
      }
      if (thisStart === void 0) {
        thisStart = 0;
      }
      if (thisEnd === void 0) {
        thisEnd = this.length;
      }
      if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
        throw new RangeError("out of range index");
      }
      if (thisStart >= thisEnd && start >= end) {
        return 0;
      }
      if (thisStart >= thisEnd) {
        return -1;
      }
      if (start >= end) {
        return 1;
      }
      start >>>= 0;
      end >>>= 0;
      thisStart >>>= 0;
      thisEnd >>>= 0;
      if (this === target) return 0;
      let x3 = thisEnd - thisStart;
      let y5 = end - start;
      const len = Math.min(x3, y5);
      const thisCopy = this.slice(thisStart, thisEnd);
      const targetCopy = target.slice(start, end);
      for (let i3 = 0; i3 < len; ++i3) {
        if (thisCopy[i3] !== targetCopy[i3]) {
          x3 = thisCopy[i3];
          y5 = targetCopy[i3];
          break;
        }
      }
      if (x3 < y5) return -1;
      if (y5 < x3) return 1;
      return 0;
    };
    function bidirectionalIndexOf(buffer, val, byteOffset, encoding, dir) {
      if (buffer.length === 0) return -1;
      if (typeof byteOffset === "string") {
        encoding = byteOffset;
        byteOffset = 0;
      } else if (byteOffset > 2147483647) {
        byteOffset = 2147483647;
      } else if (byteOffset < -2147483648) {
        byteOffset = -2147483648;
      }
      byteOffset = +byteOffset;
      if (numberIsNaN(byteOffset)) {
        byteOffset = dir ? 0 : buffer.length - 1;
      }
      if (byteOffset < 0) byteOffset = buffer.length + byteOffset;
      if (byteOffset >= buffer.length) {
        if (dir) return -1;
        else byteOffset = buffer.length - 1;
      } else if (byteOffset < 0) {
        if (dir) byteOffset = 0;
        else return -1;
      }
      if (typeof val === "string") {
        val = Buffer21.from(val, encoding);
      }
      if (Buffer21.isBuffer(val)) {
        if (val.length === 0) {
          return -1;
        }
        return arrayIndexOf(buffer, val, byteOffset, encoding, dir);
      } else if (typeof val === "number") {
        val = val & 255;
        if (typeof Uint8Array.prototype.indexOf === "function") {
          if (dir) {
            return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset);
          } else {
            return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset);
          }
        }
        return arrayIndexOf(buffer, [val], byteOffset, encoding, dir);
      }
      throw new TypeError("val must be string, number or Buffer");
    }
    function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
      let indexSize = 1;
      let arrLength = arr.length;
      let valLength = val.length;
      if (encoding !== void 0) {
        encoding = String(encoding).toLowerCase();
        if (encoding === "ucs2" || encoding === "ucs-2" || encoding === "utf16le" || encoding === "utf-16le") {
          if (arr.length < 2 || val.length < 2) {
            return -1;
          }
          indexSize = 2;
          arrLength /= 2;
          valLength /= 2;
          byteOffset /= 2;
        }
      }
      function read(buf, i4) {
        if (indexSize === 1) {
          return buf[i4];
        } else {
          return buf.readUInt16BE(i4 * indexSize);
        }
      }
      let i3;
      if (dir) {
        let foundIndex = -1;
        for (i3 = byteOffset; i3 < arrLength; i3++) {
          if (read(arr, i3) === read(val, foundIndex === -1 ? 0 : i3 - foundIndex)) {
            if (foundIndex === -1) foundIndex = i3;
            if (i3 - foundIndex + 1 === valLength) return foundIndex * indexSize;
          } else {
            if (foundIndex !== -1) i3 -= i3 - foundIndex;
            foundIndex = -1;
          }
        }
      } else {
        if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
        for (i3 = byteOffset; i3 >= 0; i3--) {
          let found = true;
          for (let j2 = 0; j2 < valLength; j2++) {
            if (read(arr, i3 + j2) !== read(val, j2)) {
              found = false;
              break;
            }
          }
          if (found) return i3;
        }
      }
      return -1;
    }
    Buffer21.prototype.includes = function includes(val, byteOffset, encoding) {
      return this.indexOf(val, byteOffset, encoding) !== -1;
    };
    Buffer21.prototype.indexOf = function indexOf(val, byteOffset, encoding) {
      return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
    };
    Buffer21.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
      return bidirectionalIndexOf(this, val, byteOffset, encoding, false);
    };
    function hexWrite(buf, string, offset, length) {
      offset = Number(offset) || 0;
      const remaining = buf.length - offset;
      if (!length) {
        length = remaining;
      } else {
        length = Number(length);
        if (length > remaining) {
          length = remaining;
        }
      }
      const strLen = string.length;
      if (length > strLen / 2) {
        length = strLen / 2;
      }
      let i3;
      for (i3 = 0; i3 < length; ++i3) {
        const parsed = parseInt(string.substr(i3 * 2, 2), 16);
        if (numberIsNaN(parsed)) return i3;
        buf[offset + i3] = parsed;
      }
      return i3;
    }
    function utf8Write(buf, string, offset, length) {
      return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
    }
    function asciiWrite(buf, string, offset, length) {
      return blitBuffer(asciiToBytes(string), buf, offset, length);
    }
    function base64Write(buf, string, offset, length) {
      return blitBuffer(base64ToBytes(string), buf, offset, length);
    }
    function ucs2Write(buf, string, offset, length) {
      return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
    }
    Buffer21.prototype.write = function write(string, offset, length, encoding) {
      if (offset === void 0) {
        encoding = "utf8";
        length = this.length;
        offset = 0;
      } else if (length === void 0 && typeof offset === "string") {
        encoding = offset;
        length = this.length;
        offset = 0;
      } else if (isFinite(offset)) {
        offset = offset >>> 0;
        if (isFinite(length)) {
          length = length >>> 0;
          if (encoding === void 0) encoding = "utf8";
        } else {
          encoding = length;
          length = void 0;
        }
      } else {
        throw new Error(
          "Buffer.write(string, encoding, offset[, length]) is no longer supported"
        );
      }
      const remaining = this.length - offset;
      if (length === void 0 || length > remaining) length = remaining;
      if (string.length > 0 && (length < 0 || offset < 0) || offset > this.length) {
        throw new RangeError("Attempt to write outside buffer bounds");
      }
      if (!encoding) encoding = "utf8";
      let loweredCase = false;
      for (; ; ) {
        switch (encoding) {
          case "hex":
            return hexWrite(this, string, offset, length);
          case "utf8":
          case "utf-8":
            return utf8Write(this, string, offset, length);
          case "ascii":
          case "latin1":
          case "binary":
            return asciiWrite(this, string, offset, length);
          case "base64":
            return base64Write(this, string, offset, length);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return ucs2Write(this, string, offset, length);
          default:
            if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
            encoding = ("" + encoding).toLowerCase();
            loweredCase = true;
        }
      }
    };
    Buffer21.prototype.toJSON = function toJSON3() {
      return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
      };
    };
    function base64Slice(buf, start, end) {
      if (start === 0 && end === buf.length) {
        return base64.fromByteArray(buf);
      } else {
        return base64.fromByteArray(buf.slice(start, end));
      }
    }
    function utf8Slice(buf, start, end) {
      end = Math.min(buf.length, end);
      const res = [];
      let i3 = start;
      while (i3 < end) {
        const firstByte = buf[i3];
        let codePoint = null;
        let bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
        if (i3 + bytesPerSequence <= end) {
          let secondByte, thirdByte, fourthByte, tempCodePoint;
          switch (bytesPerSequence) {
            case 1:
              if (firstByte < 128) {
                codePoint = firstByte;
              }
              break;
            case 2:
              secondByte = buf[i3 + 1];
              if ((secondByte & 192) === 128) {
                tempCodePoint = (firstByte & 31) << 6 | secondByte & 63;
                if (tempCodePoint > 127) {
                  codePoint = tempCodePoint;
                }
              }
              break;
            case 3:
              secondByte = buf[i3 + 1];
              thirdByte = buf[i3 + 2];
              if ((secondByte & 192) === 128 && (thirdByte & 192) === 128) {
                tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63;
                if (tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343)) {
                  codePoint = tempCodePoint;
                }
              }
              break;
            case 4:
              secondByte = buf[i3 + 1];
              thirdByte = buf[i3 + 2];
              fourthByte = buf[i3 + 3];
              if ((secondByte & 192) === 128 && (thirdByte & 192) === 128 && (fourthByte & 192) === 128) {
                tempCodePoint = (firstByte & 15) << 18 | (secondByte & 63) << 12 | (thirdByte & 63) << 6 | fourthByte & 63;
                if (tempCodePoint > 65535 && tempCodePoint < 1114112) {
                  codePoint = tempCodePoint;
                }
              }
          }
        }
        if (codePoint === null) {
          codePoint = 65533;
          bytesPerSequence = 1;
        } else if (codePoint > 65535) {
          codePoint -= 65536;
          res.push(codePoint >>> 10 & 1023 | 55296);
          codePoint = 56320 | codePoint & 1023;
        }
        res.push(codePoint);
        i3 += bytesPerSequence;
      }
      return decodeCodePointsArray(res);
    }
    var MAX_ARGUMENTS_LENGTH = 4096;
    function decodeCodePointsArray(codePoints) {
      const len = codePoints.length;
      if (len <= MAX_ARGUMENTS_LENGTH) {
        return String.fromCharCode.apply(String, codePoints);
      }
      let res = "";
      let i3 = 0;
      while (i3 < len) {
        res += String.fromCharCode.apply(
          String,
          codePoints.slice(i3, i3 += MAX_ARGUMENTS_LENGTH)
        );
      }
      return res;
    }
    function asciiSlice(buf, start, end) {
      let ret = "";
      end = Math.min(buf.length, end);
      for (let i3 = start; i3 < end; ++i3) {
        ret += String.fromCharCode(buf[i3] & 127);
      }
      return ret;
    }
    function latin1Slice(buf, start, end) {
      let ret = "";
      end = Math.min(buf.length, end);
      for (let i3 = start; i3 < end; ++i3) {
        ret += String.fromCharCode(buf[i3]);
      }
      return ret;
    }
    function hexSlice(buf, start, end) {
      const len = buf.length;
      if (!start || start < 0) start = 0;
      if (!end || end < 0 || end > len) end = len;
      let out = "";
      for (let i3 = start; i3 < end; ++i3) {
        out += hexSliceLookupTable[buf[i3]];
      }
      return out;
    }
    function utf16leSlice(buf, start, end) {
      const bytes = buf.slice(start, end);
      let res = "";
      for (let i3 = 0; i3 < bytes.length - 1; i3 += 2) {
        res += String.fromCharCode(bytes[i3] + bytes[i3 + 1] * 256);
      }
      return res;
    }
    Buffer21.prototype.slice = function slice(start, end) {
      const len = this.length;
      start = ~~start;
      end = end === void 0 ? len : ~~end;
      if (start < 0) {
        start += len;
        if (start < 0) start = 0;
      } else if (start > len) {
        start = len;
      }
      if (end < 0) {
        end += len;
        if (end < 0) end = 0;
      } else if (end > len) {
        end = len;
      }
      if (end < start) end = start;
      const newBuf = this.subarray(start, end);
      Object.setPrototypeOf(newBuf, Buffer21.prototype);
      return newBuf;
    };
    function checkOffset(offset, ext, length) {
      if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
      if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
    }
    Buffer21.prototype.readUintLE = Buffer21.prototype.readUIntLE = function readUIntLE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let val = this[offset];
      let mul = 1;
      let i3 = 0;
      while (++i3 < byteLength2 && (mul *= 256)) {
        val += this[offset + i3] * mul;
      }
      return val;
    };
    Buffer21.prototype.readUintBE = Buffer21.prototype.readUIntBE = function readUIntBE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        checkOffset(offset, byteLength2, this.length);
      }
      let val = this[offset + --byteLength2];
      let mul = 1;
      while (byteLength2 > 0 && (mul *= 256)) {
        val += this[offset + --byteLength2] * mul;
      }
      return val;
    };
    Buffer21.prototype.readUint8 = Buffer21.prototype.readUInt8 = function readUInt8(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 1, this.length);
      return this[offset];
    };
    Buffer21.prototype.readUint16LE = Buffer21.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      return this[offset] | this[offset + 1] << 8;
    };
    Buffer21.prototype.readUint16BE = Buffer21.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      return this[offset] << 8 | this[offset + 1];
    };
    Buffer21.prototype.readUint32LE = Buffer21.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
    };
    Buffer21.prototype.readUint32BE = Buffer21.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
    };
    Buffer21.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const lo = first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24;
      const hi = this[++offset] + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + last * 2 ** 24;
      return BigInt(lo) + (BigInt(hi) << BigInt(32));
    });
    Buffer21.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const hi = first * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
      const lo = this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last;
      return (BigInt(hi) << BigInt(32)) + BigInt(lo);
    });
    Buffer21.prototype.readIntLE = function readIntLE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let val = this[offset];
      let mul = 1;
      let i3 = 0;
      while (++i3 < byteLength2 && (mul *= 256)) {
        val += this[offset + i3] * mul;
      }
      mul *= 128;
      if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
      return val;
    };
    Buffer21.prototype.readIntBE = function readIntBE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let i3 = byteLength2;
      let mul = 1;
      let val = this[offset + --i3];
      while (i3 > 0 && (mul *= 256)) {
        val += this[offset + --i3] * mul;
      }
      mul *= 128;
      if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
      return val;
    };
    Buffer21.prototype.readInt8 = function readInt8(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 1, this.length);
      if (!(this[offset] & 128)) return this[offset];
      return (255 - this[offset] + 1) * -1;
    };
    Buffer21.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      const val = this[offset] | this[offset + 1] << 8;
      return val & 32768 ? val | 4294901760 : val;
    };
    Buffer21.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      const val = this[offset + 1] | this[offset] << 8;
      return val & 32768 ? val | 4294901760 : val;
    };
    Buffer21.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
    };
    Buffer21.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
    };
    Buffer21.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const val = this[offset + 4] + this[offset + 5] * 2 ** 8 + this[offset + 6] * 2 ** 16 + (last << 24);
      return (BigInt(val) << BigInt(32)) + BigInt(first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24);
    });
    Buffer21.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const val = (first << 24) + // Overflow
      this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
      return (BigInt(val) << BigInt(32)) + BigInt(this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last);
    });
    Buffer21.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return ieee754.read(this, offset, true, 23, 4);
    };
    Buffer21.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return ieee754.read(this, offset, false, 23, 4);
    };
    Buffer21.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 8, this.length);
      return ieee754.read(this, offset, true, 52, 8);
    };
    Buffer21.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 8, this.length);
      return ieee754.read(this, offset, false, 52, 8);
    };
    function checkInt(buf, value, offset, ext, max, min) {
      if (!Buffer21.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (value > max || value < min) throw new RangeError('"value" argument is out of bounds');
      if (offset + ext > buf.length) throw new RangeError("Index out of range");
    }
    Buffer21.prototype.writeUintLE = Buffer21.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
        checkInt(this, value, offset, byteLength2, maxBytes, 0);
      }
      let mul = 1;
      let i3 = 0;
      this[offset] = value & 255;
      while (++i3 < byteLength2 && (mul *= 256)) {
        this[offset + i3] = value / mul & 255;
      }
      return offset + byteLength2;
    };
    Buffer21.prototype.writeUintBE = Buffer21.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
        checkInt(this, value, offset, byteLength2, maxBytes, 0);
      }
      let i3 = byteLength2 - 1;
      let mul = 1;
      this[offset + i3] = value & 255;
      while (--i3 >= 0 && (mul *= 256)) {
        this[offset + i3] = value / mul & 255;
      }
      return offset + byteLength2;
    };
    Buffer21.prototype.writeUint8 = Buffer21.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 1, 255, 0);
      this[offset] = value & 255;
      return offset + 1;
    };
    Buffer21.prototype.writeUint16LE = Buffer21.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      return offset + 2;
    };
    Buffer21.prototype.writeUint16BE = Buffer21.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
      this[offset] = value >>> 8;
      this[offset + 1] = value & 255;
      return offset + 2;
    };
    Buffer21.prototype.writeUint32LE = Buffer21.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
      this[offset + 3] = value >>> 24;
      this[offset + 2] = value >>> 16;
      this[offset + 1] = value >>> 8;
      this[offset] = value & 255;
      return offset + 4;
    };
    Buffer21.prototype.writeUint32BE = Buffer21.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
      this[offset] = value >>> 24;
      this[offset + 1] = value >>> 16;
      this[offset + 2] = value >>> 8;
      this[offset + 3] = value & 255;
      return offset + 4;
    };
    function wrtBigUInt64LE(buf, value, offset, min, max) {
      checkIntBI(value, min, max, buf, offset, 7);
      let lo = Number(value & BigInt(4294967295));
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      let hi = Number(value >> BigInt(32) & BigInt(4294967295));
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      return offset;
    }
    function wrtBigUInt64BE(buf, value, offset, min, max) {
      checkIntBI(value, min, max, buf, offset, 7);
      let lo = Number(value & BigInt(4294967295));
      buf[offset + 7] = lo;
      lo = lo >> 8;
      buf[offset + 6] = lo;
      lo = lo >> 8;
      buf[offset + 5] = lo;
      lo = lo >> 8;
      buf[offset + 4] = lo;
      let hi = Number(value >> BigInt(32) & BigInt(4294967295));
      buf[offset + 3] = hi;
      hi = hi >> 8;
      buf[offset + 2] = hi;
      hi = hi >> 8;
      buf[offset + 1] = hi;
      hi = hi >> 8;
      buf[offset] = hi;
      return offset + 8;
    }
    Buffer21.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE(value, offset = 0) {
      return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
    });
    Buffer21.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE(value, offset = 0) {
      return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
    });
    Buffer21.prototype.writeIntLE = function writeIntLE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength2 - 1);
        checkInt(this, value, offset, byteLength2, limit - 1, -limit);
      }
      let i3 = 0;
      let mul = 1;
      let sub = 0;
      this[offset] = value & 255;
      while (++i3 < byteLength2 && (mul *= 256)) {
        if (value < 0 && sub === 0 && this[offset + i3 - 1] !== 0) {
          sub = 1;
        }
        this[offset + i3] = (value / mul >> 0) - sub & 255;
      }
      return offset + byteLength2;
    };
    Buffer21.prototype.writeIntBE = function writeIntBE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength2 - 1);
        checkInt(this, value, offset, byteLength2, limit - 1, -limit);
      }
      let i3 = byteLength2 - 1;
      let mul = 1;
      let sub = 0;
      this[offset + i3] = value & 255;
      while (--i3 >= 0 && (mul *= 256)) {
        if (value < 0 && sub === 0 && this[offset + i3 + 1] !== 0) {
          sub = 1;
        }
        this[offset + i3] = (value / mul >> 0) - sub & 255;
      }
      return offset + byteLength2;
    };
    Buffer21.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 1, 127, -128);
      if (value < 0) value = 255 + value + 1;
      this[offset] = value & 255;
      return offset + 1;
    };
    Buffer21.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      return offset + 2;
    };
    Buffer21.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
      this[offset] = value >>> 8;
      this[offset + 1] = value & 255;
      return offset + 2;
    };
    Buffer21.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      this[offset + 2] = value >>> 16;
      this[offset + 3] = value >>> 24;
      return offset + 4;
    };
    Buffer21.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
      if (value < 0) value = 4294967295 + value + 1;
      this[offset] = value >>> 24;
      this[offset + 1] = value >>> 16;
      this[offset + 2] = value >>> 8;
      this[offset + 3] = value & 255;
      return offset + 4;
    };
    Buffer21.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE(value, offset = 0) {
      return wrtBigUInt64LE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    Buffer21.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE(value, offset = 0) {
      return wrtBigUInt64BE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    function checkIEEE754(buf, value, offset, ext, max, min) {
      if (offset + ext > buf.length) throw new RangeError("Index out of range");
      if (offset < 0) throw new RangeError("Index out of range");
    }
    function writeFloat(buf, value, offset, littleEndian, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        checkIEEE754(buf, value, offset, 4, 34028234663852886e22, -34028234663852886e22);
      }
      ieee754.write(buf, value, offset, littleEndian, 23, 4);
      return offset + 4;
    }
    Buffer21.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
      return writeFloat(this, value, offset, true, noAssert);
    };
    Buffer21.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
      return writeFloat(this, value, offset, false, noAssert);
    };
    function writeDouble(buf, value, offset, littleEndian, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        checkIEEE754(buf, value, offset, 8, 17976931348623157e292, -17976931348623157e292);
      }
      ieee754.write(buf, value, offset, littleEndian, 52, 8);
      return offset + 8;
    }
    Buffer21.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
      return writeDouble(this, value, offset, true, noAssert);
    };
    Buffer21.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
      return writeDouble(this, value, offset, false, noAssert);
    };
    Buffer21.prototype.copy = function copy(target, targetStart, start, end) {
      if (!Buffer21.isBuffer(target)) throw new TypeError("argument should be a Buffer");
      if (!start) start = 0;
      if (!end && end !== 0) end = this.length;
      if (targetStart >= target.length) targetStart = target.length;
      if (!targetStart) targetStart = 0;
      if (end > 0 && end < start) end = start;
      if (end === start) return 0;
      if (target.length === 0 || this.length === 0) return 0;
      if (targetStart < 0) {
        throw new RangeError("targetStart out of bounds");
      }
      if (start < 0 || start >= this.length) throw new RangeError("Index out of range");
      if (end < 0) throw new RangeError("sourceEnd out of bounds");
      if (end > this.length) end = this.length;
      if (target.length - targetStart < end - start) {
        end = target.length - targetStart + start;
      }
      const len = end - start;
      if (this === target && typeof Uint8Array.prototype.copyWithin === "function") {
        this.copyWithin(targetStart, start, end);
      } else {
        Uint8Array.prototype.set.call(
          target,
          this.subarray(start, end),
          targetStart
        );
      }
      return len;
    };
    Buffer21.prototype.fill = function fill(val, start, end, encoding) {
      if (typeof val === "string") {
        if (typeof start === "string") {
          encoding = start;
          start = 0;
          end = this.length;
        } else if (typeof end === "string") {
          encoding = end;
          end = this.length;
        }
        if (encoding !== void 0 && typeof encoding !== "string") {
          throw new TypeError("encoding must be a string");
        }
        if (typeof encoding === "string" && !Buffer21.isEncoding(encoding)) {
          throw new TypeError("Unknown encoding: " + encoding);
        }
        if (val.length === 1) {
          const code = val.charCodeAt(0);
          if (encoding === "utf8" && code < 128 || encoding === "latin1") {
            val = code;
          }
        }
      } else if (typeof val === "number") {
        val = val & 255;
      } else if (typeof val === "boolean") {
        val = Number(val);
      }
      if (start < 0 || this.length < start || this.length < end) {
        throw new RangeError("Out of range index");
      }
      if (end <= start) {
        return this;
      }
      start = start >>> 0;
      end = end === void 0 ? this.length : end >>> 0;
      if (!val) val = 0;
      let i3;
      if (typeof val === "number") {
        for (i3 = start; i3 < end; ++i3) {
          this[i3] = val;
        }
      } else {
        const bytes = Buffer21.isBuffer(val) ? val : Buffer21.from(val, encoding);
        const len = bytes.length;
        if (len === 0) {
          throw new TypeError('The value "' + val + '" is invalid for argument "value"');
        }
        for (i3 = 0; i3 < end - start; ++i3) {
          this[i3 + start] = bytes[i3 % len];
        }
      }
      return this;
    };
    var errors = {};
    function E2(sym, getMessage, Base) {
      errors[sym] = class NodeError extends Base {
        constructor() {
          super();
          Object.defineProperty(this, "message", {
            value: getMessage.apply(this, arguments),
            writable: true,
            configurable: true
          });
          this.name = `${this.name} [${sym}]`;
          this.stack;
          delete this.name;
        }
        get code() {
          return sym;
        }
        set code(value) {
          Object.defineProperty(this, "code", {
            configurable: true,
            enumerable: true,
            value,
            writable: true
          });
        }
        toString() {
          return `${this.name} [${sym}]: ${this.message}`;
        }
      };
    }
    E2(
      "ERR_BUFFER_OUT_OF_BOUNDS",
      function(name) {
        if (name) {
          return `${name} is outside of buffer bounds`;
        }
        return "Attempt to access memory outside buffer bounds";
      },
      RangeError
    );
    E2(
      "ERR_INVALID_ARG_TYPE",
      function(name, actual) {
        return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
      },
      TypeError
    );
    E2(
      "ERR_OUT_OF_RANGE",
      function(str, range, input) {
        let msg = `The value of "${str}" is out of range.`;
        let received = input;
        if (Number.isInteger(input) && Math.abs(input) > 2 ** 32) {
          received = addNumericalSeparator(String(input));
        } else if (typeof input === "bigint") {
          received = String(input);
          if (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) {
            received = addNumericalSeparator(received);
          }
          received += "n";
        }
        msg += ` It must be ${range}. Received ${received}`;
        return msg;
      },
      RangeError
    );
    function addNumericalSeparator(val) {
      let res = "";
      let i3 = val.length;
      const start = val[0] === "-" ? 1 : 0;
      for (; i3 >= start + 4; i3 -= 3) {
        res = `_${val.slice(i3 - 3, i3)}${res}`;
      }
      return `${val.slice(0, i3)}${res}`;
    }
    function checkBounds(buf, offset, byteLength2) {
      validateNumber(offset, "offset");
      if (buf[offset] === void 0 || buf[offset + byteLength2] === void 0) {
        boundsError(offset, buf.length - (byteLength2 + 1));
      }
    }
    function checkIntBI(value, min, max, buf, offset, byteLength2) {
      if (value > max || value < min) {
        const n2 = typeof min === "bigint" ? "n" : "";
        let range;
        if (byteLength2 > 3) {
          if (min === 0 || min === BigInt(0)) {
            range = `>= 0${n2} and < 2${n2} ** ${(byteLength2 + 1) * 8}${n2}`;
          } else {
            range = `>= -(2${n2} ** ${(byteLength2 + 1) * 8 - 1}${n2}) and < 2 ** ${(byteLength2 + 1) * 8 - 1}${n2}`;
          }
        } else {
          range = `>= ${min}${n2} and <= ${max}${n2}`;
        }
        throw new errors.ERR_OUT_OF_RANGE("value", range, value);
      }
      checkBounds(buf, offset, byteLength2);
    }
    function validateNumber(value, name) {
      if (typeof value !== "number") {
        throw new errors.ERR_INVALID_ARG_TYPE(name, "number", value);
      }
    }
    function boundsError(value, length, type) {
      if (Math.floor(value) !== value) {
        validateNumber(value, type);
        throw new errors.ERR_OUT_OF_RANGE(type || "offset", "an integer", value);
      }
      if (length < 0) {
        throw new errors.ERR_BUFFER_OUT_OF_BOUNDS();
      }
      throw new errors.ERR_OUT_OF_RANGE(
        type || "offset",
        `>= ${type ? 1 : 0} and <= ${length}`,
        value
      );
    }
    var INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g;
    function base64clean(str) {
      str = str.split("=")[0];
      str = str.trim().replace(INVALID_BASE64_RE, "");
      if (str.length < 2) return "";
      while (str.length % 4 !== 0) {
        str = str + "=";
      }
      return str;
    }
    function utf8ToBytes(string, units) {
      units = units || Infinity;
      let codePoint;
      const length = string.length;
      let leadSurrogate = null;
      const bytes = [];
      for (let i3 = 0; i3 < length; ++i3) {
        codePoint = string.charCodeAt(i3);
        if (codePoint > 55295 && codePoint < 57344) {
          if (!leadSurrogate) {
            if (codePoint > 56319) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              continue;
            } else if (i3 + 1 === length) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              continue;
            }
            leadSurrogate = codePoint;
            continue;
          }
          if (codePoint < 56320) {
            if ((units -= 3) > -1) bytes.push(239, 191, 189);
            leadSurrogate = codePoint;
            continue;
          }
          codePoint = (leadSurrogate - 55296 << 10 | codePoint - 56320) + 65536;
        } else if (leadSurrogate) {
          if ((units -= 3) > -1) bytes.push(239, 191, 189);
        }
        leadSurrogate = null;
        if (codePoint < 128) {
          if ((units -= 1) < 0) break;
          bytes.push(codePoint);
        } else if (codePoint < 2048) {
          if ((units -= 2) < 0) break;
          bytes.push(
            codePoint >> 6 | 192,
            codePoint & 63 | 128
          );
        } else if (codePoint < 65536) {
          if ((units -= 3) < 0) break;
          bytes.push(
            codePoint >> 12 | 224,
            codePoint >> 6 & 63 | 128,
            codePoint & 63 | 128
          );
        } else if (codePoint < 1114112) {
          if ((units -= 4) < 0) break;
          bytes.push(
            codePoint >> 18 | 240,
            codePoint >> 12 & 63 | 128,
            codePoint >> 6 & 63 | 128,
            codePoint & 63 | 128
          );
        } else {
          throw new Error("Invalid code point");
        }
      }
      return bytes;
    }
    function asciiToBytes(str) {
      const byteArray = [];
      for (let i3 = 0; i3 < str.length; ++i3) {
        byteArray.push(str.charCodeAt(i3) & 255);
      }
      return byteArray;
    }
    function utf16leToBytes(str, units) {
      let c3, hi, lo;
      const byteArray = [];
      for (let i3 = 0; i3 < str.length; ++i3) {
        if ((units -= 2) < 0) break;
        c3 = str.charCodeAt(i3);
        hi = c3 >> 8;
        lo = c3 % 256;
        byteArray.push(lo);
        byteArray.push(hi);
      }
      return byteArray;
    }
    function base64ToBytes(str) {
      return base64.toByteArray(base64clean(str));
    }
    function blitBuffer(src, dst, offset, length) {
      let i3;
      for (i3 = 0; i3 < length; ++i3) {
        if (i3 + offset >= dst.length || i3 >= src.length) break;
        dst[i3 + offset] = src[i3];
      }
      return i3;
    }
    function isInstance(obj, type) {
      return obj instanceof type || obj != null && obj.constructor != null && obj.constructor.name != null && obj.constructor.name === type.name;
    }
    function numberIsNaN(obj) {
      return obj !== obj;
    }
    var hexSliceLookupTable = (function() {
      const alphabet = "0123456789abcdef";
      const table = new Array(256);
      for (let i3 = 0; i3 < 16; ++i3) {
        const i16 = i3 * 16;
        for (let j2 = 0; j2 < 16; ++j2) {
          table[i16 + j2] = alphabet[i3] + alphabet[j2];
        }
      }
      return table;
    })();
    function defineBigIntMethod(fn) {
      return typeof BigInt === "undefined" ? BufferBigIntNotDefined : fn;
    }
    function BufferBigIntNotDefined() {
      throw new Error("BigInt not supported");
    }
  }
});

// node_modules/@noble/hashes/crypto.js
var require_crypto = __commonJS({
  "node_modules/@noble/hashes/crypto.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.crypto = void 0;
    exports.crypto = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
  }
});

// node_modules/@noble/hashes/utils.js
var require_utils = __commonJS({
  "node_modules/@noble/hashes/utils.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.wrapXOFConstructorWithOpts = exports.wrapConstructorWithOpts = exports.wrapConstructor = exports.Hash = exports.nextTick = exports.swap32IfBE = exports.byteSwapIfBE = exports.swap8IfBE = exports.isLE = void 0;
    exports.isBytes = isBytes2;
    exports.anumber = anumber;
    exports.abytes = abytes2;
    exports.ahash = ahash;
    exports.aexists = aexists;
    exports.aoutput = aoutput;
    exports.u8 = u8;
    exports.u32 = u32;
    exports.clean = clean;
    exports.createView = createView;
    exports.rotr = rotr;
    exports.rotl = rotl;
    exports.byteSwap = byteSwap;
    exports.byteSwap32 = byteSwap32;
    exports.bytesToHex = bytesToHex2;
    exports.hexToBytes = hexToBytes2;
    exports.asyncLoop = asyncLoop;
    exports.utf8ToBytes = utf8ToBytes;
    exports.bytesToUtf8 = bytesToUtf8;
    exports.toBytes = toBytes2;
    exports.kdfInputToBytes = kdfInputToBytes;
    exports.concatBytes = concatBytes2;
    exports.checkOpts = checkOpts;
    exports.createHasher = createHasher;
    exports.createOptHasher = createOptHasher;
    exports.createXOFer = createXOFer;
    exports.randomBytes = randomBytes2;
    var crypto_1 = require_crypto();
    function isBytes2(a3) {
      return a3 instanceof Uint8Array || ArrayBuffer.isView(a3) && a3.constructor.name === "Uint8Array";
    }
    function anumber(n2) {
      if (!Number.isSafeInteger(n2) || n2 < 0)
        throw new Error("positive integer expected, got " + n2);
    }
    function abytes2(b3, ...lengths) {
      if (!isBytes2(b3))
        throw new Error("Uint8Array expected");
      if (lengths.length > 0 && !lengths.includes(b3.length))
        throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b3.length);
    }
    function ahash(h5) {
      if (typeof h5 !== "function" || typeof h5.create !== "function")
        throw new Error("Hash should be wrapped by utils.createHasher");
      anumber(h5.outputLen);
      anumber(h5.blockLen);
    }
    function aexists(instance, checkFinished = true) {
      if (instance.destroyed)
        throw new Error("Hash instance has been destroyed");
      if (checkFinished && instance.finished)
        throw new Error("Hash#digest() has already been called");
    }
    function aoutput(out, instance) {
      abytes2(out);
      const min = instance.outputLen;
      if (out.length < min) {
        throw new Error("digestInto() expects output buffer of length at least " + min);
      }
    }
    function u8(arr) {
      return new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
    }
    function u32(arr) {
      return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
    }
    function clean(...arrays) {
      for (let i3 = 0; i3 < arrays.length; i3++) {
        arrays[i3].fill(0);
      }
    }
    function createView(arr) {
      return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
    }
    function rotr(word, shift) {
      return word << 32 - shift | word >>> shift;
    }
    function rotl(word, shift) {
      return word << shift | word >>> 32 - shift >>> 0;
    }
    exports.isLE = (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
    function byteSwap(word) {
      return word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
    }
    exports.swap8IfBE = exports.isLE ? (n2) => n2 : (n2) => byteSwap(n2);
    exports.byteSwapIfBE = exports.swap8IfBE;
    function byteSwap32(arr) {
      for (let i3 = 0; i3 < arr.length; i3++) {
        arr[i3] = byteSwap(arr[i3]);
      }
      return arr;
    }
    exports.swap32IfBE = exports.isLE ? (u2) => u2 : byteSwap32;
    var hasHexBuiltin = /* @__PURE__ */ (() => (
      // @ts-ignore
      typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
    ))();
    var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_2, i3) => i3.toString(16).padStart(2, "0"));
    function bytesToHex2(bytes) {
      abytes2(bytes);
      if (hasHexBuiltin)
        return bytes.toHex();
      let hex = "";
      for (let i3 = 0; i3 < bytes.length; i3++) {
        hex += hexes[bytes[i3]];
      }
      return hex;
    }
    var asciis = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
    function asciiToBase16(ch) {
      if (ch >= asciis._0 && ch <= asciis._9)
        return ch - asciis._0;
      if (ch >= asciis.A && ch <= asciis.F)
        return ch - (asciis.A - 10);
      if (ch >= asciis.a && ch <= asciis.f)
        return ch - (asciis.a - 10);
      return;
    }
    function hexToBytes2(hex) {
      if (typeof hex !== "string")
        throw new Error("hex string expected, got " + typeof hex);
      if (hasHexBuiltin)
        return Uint8Array.fromHex(hex);
      const hl = hex.length;
      const al = hl / 2;
      if (hl % 2)
        throw new Error("hex string expected, got unpadded hex of length " + hl);
      const array = new Uint8Array(al);
      for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
        const n1 = asciiToBase16(hex.charCodeAt(hi));
        const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
        if (n1 === void 0 || n2 === void 0) {
          const char = hex[hi] + hex[hi + 1];
          throw new Error('hex string expected, got non-hex character "' + char + '" at index ' + hi);
        }
        array[ai] = n1 * 16 + n2;
      }
      return array;
    }
    var nextTick = async () => {
    };
    exports.nextTick = nextTick;
    async function asyncLoop(iters, tick, cb) {
      let ts = Date.now();
      for (let i3 = 0; i3 < iters; i3++) {
        cb(i3);
        const diff = Date.now() - ts;
        if (diff >= 0 && diff < tick)
          continue;
        await (0, exports.nextTick)();
        ts += diff;
      }
    }
    function utf8ToBytes(str) {
      if (typeof str !== "string")
        throw new Error("string expected");
      return new Uint8Array(new TextEncoder().encode(str));
    }
    function bytesToUtf8(bytes) {
      return new TextDecoder().decode(bytes);
    }
    function toBytes2(data) {
      if (typeof data === "string")
        data = utf8ToBytes(data);
      abytes2(data);
      return data;
    }
    function kdfInputToBytes(data) {
      if (typeof data === "string")
        data = utf8ToBytes(data);
      abytes2(data);
      return data;
    }
    function concatBytes2(...arrays) {
      let sum = 0;
      for (let i3 = 0; i3 < arrays.length; i3++) {
        const a3 = arrays[i3];
        abytes2(a3);
        sum += a3.length;
      }
      const res = new Uint8Array(sum);
      for (let i3 = 0, pad = 0; i3 < arrays.length; i3++) {
        const a3 = arrays[i3];
        res.set(a3, pad);
        pad += a3.length;
      }
      return res;
    }
    function checkOpts(defaults, opts) {
      if (opts !== void 0 && {}.toString.call(opts) !== "[object Object]")
        throw new Error("options should be object or undefined");
      const merged = Object.assign(defaults, opts);
      return merged;
    }
    var Hash = class {
    };
    exports.Hash = Hash;
    function createHasher(hashCons) {
      const hashC = (msg) => hashCons().update(toBytes2(msg)).digest();
      const tmp = hashCons();
      hashC.outputLen = tmp.outputLen;
      hashC.blockLen = tmp.blockLen;
      hashC.create = () => hashCons();
      return hashC;
    }
    function createOptHasher(hashCons) {
      const hashC = (msg, opts) => hashCons(opts).update(toBytes2(msg)).digest();
      const tmp = hashCons({});
      hashC.outputLen = tmp.outputLen;
      hashC.blockLen = tmp.blockLen;
      hashC.create = (opts) => hashCons(opts);
      return hashC;
    }
    function createXOFer(hashCons) {
      const hashC = (msg, opts) => hashCons(opts).update(toBytes2(msg)).digest();
      const tmp = hashCons({});
      hashC.outputLen = tmp.outputLen;
      hashC.blockLen = tmp.blockLen;
      hashC.create = (opts) => hashCons(opts);
      return hashC;
    }
    exports.wrapConstructor = createHasher;
    exports.wrapConstructorWithOpts = createOptHasher;
    exports.wrapXOFConstructorWithOpts = createXOFer;
    function randomBytes2(bytesLength = 32) {
      if (crypto_1.crypto && typeof crypto_1.crypto.getRandomValues === "function") {
        return crypto_1.crypto.getRandomValues(new Uint8Array(bytesLength));
      }
      if (crypto_1.crypto && typeof crypto_1.crypto.randomBytes === "function") {
        return Uint8Array.from(crypto_1.crypto.randomBytes(bytesLength));
      }
      throw new Error("crypto.getRandomValues must be defined");
    }
  }
});

// node_modules/@noble/hashes/_md.js
var require_md = __commonJS({
  "node_modules/@noble/hashes/_md.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SHA512_IV = exports.SHA384_IV = exports.SHA224_IV = exports.SHA256_IV = exports.HashMD = void 0;
    exports.setBigUint64 = setBigUint64;
    exports.Chi = Chi;
    exports.Maj = Maj;
    var utils_ts_1 = require_utils();
    function setBigUint64(view, byteOffset, value, isLE) {
      if (typeof view.setBigUint64 === "function")
        return view.setBigUint64(byteOffset, value, isLE);
      const _32n = BigInt(32);
      const _u32_max = BigInt(4294967295);
      const wh = Number(value >> _32n & _u32_max);
      const wl = Number(value & _u32_max);
      const h5 = isLE ? 4 : 0;
      const l6 = isLE ? 0 : 4;
      view.setUint32(byteOffset + h5, wh, isLE);
      view.setUint32(byteOffset + l6, wl, isLE);
    }
    function Chi(a3, b3, c3) {
      return a3 & b3 ^ ~a3 & c3;
    }
    function Maj(a3, b3, c3) {
      return a3 & b3 ^ a3 & c3 ^ b3 & c3;
    }
    var HashMD = class extends utils_ts_1.Hash {
      constructor(blockLen, outputLen, padOffset, isLE) {
        super();
        this.finished = false;
        this.length = 0;
        this.pos = 0;
        this.destroyed = false;
        this.blockLen = blockLen;
        this.outputLen = outputLen;
        this.padOffset = padOffset;
        this.isLE = isLE;
        this.buffer = new Uint8Array(blockLen);
        this.view = (0, utils_ts_1.createView)(this.buffer);
      }
      update(data) {
        (0, utils_ts_1.aexists)(this);
        data = (0, utils_ts_1.toBytes)(data);
        (0, utils_ts_1.abytes)(data);
        const { view, buffer, blockLen } = this;
        const len = data.length;
        for (let pos = 0; pos < len; ) {
          const take = Math.min(blockLen - this.pos, len - pos);
          if (take === blockLen) {
            const dataView = (0, utils_ts_1.createView)(data);
            for (; blockLen <= len - pos; pos += blockLen)
              this.process(dataView, pos);
            continue;
          }
          buffer.set(data.subarray(pos, pos + take), this.pos);
          this.pos += take;
          pos += take;
          if (this.pos === blockLen) {
            this.process(view, 0);
            this.pos = 0;
          }
        }
        this.length += data.length;
        this.roundClean();
        return this;
      }
      digestInto(out) {
        (0, utils_ts_1.aexists)(this);
        (0, utils_ts_1.aoutput)(out, this);
        this.finished = true;
        const { buffer, view, blockLen, isLE } = this;
        let { pos } = this;
        buffer[pos++] = 128;
        (0, utils_ts_1.clean)(this.buffer.subarray(pos));
        if (this.padOffset > blockLen - pos) {
          this.process(view, 0);
          pos = 0;
        }
        for (let i3 = pos; i3 < blockLen; i3++)
          buffer[i3] = 0;
        setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE);
        this.process(view, 0);
        const oview = (0, utils_ts_1.createView)(out);
        const len = this.outputLen;
        if (len % 4)
          throw new Error("_sha2: outputLen should be aligned to 32bit");
        const outLen = len / 4;
        const state = this.get();
        if (outLen > state.length)
          throw new Error("_sha2: outputLen bigger than state");
        for (let i3 = 0; i3 < outLen; i3++)
          oview.setUint32(4 * i3, state[i3], isLE);
      }
      digest() {
        const { buffer, outputLen } = this;
        this.digestInto(buffer);
        const res = buffer.slice(0, outputLen);
        this.destroy();
        return res;
      }
      _cloneInto(to) {
        to || (to = new this.constructor());
        to.set(...this.get());
        const { blockLen, buffer, length, finished, destroyed, pos } = this;
        to.destroyed = destroyed;
        to.finished = finished;
        to.length = length;
        to.pos = pos;
        if (length % blockLen)
          to.buffer.set(buffer);
        return to;
      }
      clone() {
        return this._cloneInto();
      }
    };
    exports.HashMD = HashMD;
    exports.SHA256_IV = Uint32Array.from([
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ]);
    exports.SHA224_IV = Uint32Array.from([
      3238371032,
      914150663,
      812702999,
      4144912697,
      4290775857,
      1750603025,
      1694076839,
      3204075428
    ]);
    exports.SHA384_IV = Uint32Array.from([
      3418070365,
      3238371032,
      1654270250,
      914150663,
      2438529370,
      812702999,
      355462360,
      4144912697,
      1731405415,
      4290775857,
      2394180231,
      1750603025,
      3675008525,
      1694076839,
      1203062813,
      3204075428
    ]);
    exports.SHA512_IV = Uint32Array.from([
      1779033703,
      4089235720,
      3144134277,
      2227873595,
      1013904242,
      4271175723,
      2773480762,
      1595750129,
      1359893119,
      2917565137,
      2600822924,
      725511199,
      528734635,
      4215389547,
      1541459225,
      327033209
    ]);
  }
});

// node_modules/@noble/hashes/_u64.js
var require_u64 = __commonJS({
  "node_modules/@noble/hashes/_u64.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.toBig = exports.shrSL = exports.shrSH = exports.rotrSL = exports.rotrSH = exports.rotrBL = exports.rotrBH = exports.rotr32L = exports.rotr32H = exports.rotlSL = exports.rotlSH = exports.rotlBL = exports.rotlBH = exports.add5L = exports.add5H = exports.add4L = exports.add4H = exports.add3L = exports.add3H = void 0;
    exports.add = add;
    exports.fromBig = fromBig;
    exports.split = split;
    var U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
    var _32n = /* @__PURE__ */ BigInt(32);
    function fromBig(n2, le = false) {
      if (le)
        return { h: Number(n2 & U32_MASK64), l: Number(n2 >> _32n & U32_MASK64) };
      return { h: Number(n2 >> _32n & U32_MASK64) | 0, l: Number(n2 & U32_MASK64) | 0 };
    }
    function split(lst, le = false) {
      const len = lst.length;
      let Ah = new Uint32Array(len);
      let Al = new Uint32Array(len);
      for (let i3 = 0; i3 < len; i3++) {
        const { h: h5, l: l6 } = fromBig(lst[i3], le);
        [Ah[i3], Al[i3]] = [h5, l6];
      }
      return [Ah, Al];
    }
    var toBig = (h5, l6) => BigInt(h5 >>> 0) << _32n | BigInt(l6 >>> 0);
    exports.toBig = toBig;
    var shrSH = (h5, _l, s3) => h5 >>> s3;
    exports.shrSH = shrSH;
    var shrSL = (h5, l6, s3) => h5 << 32 - s3 | l6 >>> s3;
    exports.shrSL = shrSL;
    var rotrSH = (h5, l6, s3) => h5 >>> s3 | l6 << 32 - s3;
    exports.rotrSH = rotrSH;
    var rotrSL = (h5, l6, s3) => h5 << 32 - s3 | l6 >>> s3;
    exports.rotrSL = rotrSL;
    var rotrBH = (h5, l6, s3) => h5 << 64 - s3 | l6 >>> s3 - 32;
    exports.rotrBH = rotrBH;
    var rotrBL = (h5, l6, s3) => h5 >>> s3 - 32 | l6 << 64 - s3;
    exports.rotrBL = rotrBL;
    var rotr32H = (_h, l6) => l6;
    exports.rotr32H = rotr32H;
    var rotr32L = (h5, _l) => h5;
    exports.rotr32L = rotr32L;
    var rotlSH = (h5, l6, s3) => h5 << s3 | l6 >>> 32 - s3;
    exports.rotlSH = rotlSH;
    var rotlSL = (h5, l6, s3) => l6 << s3 | h5 >>> 32 - s3;
    exports.rotlSL = rotlSL;
    var rotlBH = (h5, l6, s3) => l6 << s3 - 32 | h5 >>> 64 - s3;
    exports.rotlBH = rotlBH;
    var rotlBL = (h5, l6, s3) => h5 << s3 - 32 | l6 >>> 64 - s3;
    exports.rotlBL = rotlBL;
    function add(Ah, Al, Bh, Bl) {
      const l6 = (Al >>> 0) + (Bl >>> 0);
      return { h: Ah + Bh + (l6 / 2 ** 32 | 0) | 0, l: l6 | 0 };
    }
    var add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
    exports.add3L = add3L;
    var add3H = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;
    exports.add3H = add3H;
    var add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
    exports.add4L = add4L;
    var add4H = (low, Ah, Bh, Ch, Dh) => Ah + Bh + Ch + Dh + (low / 2 ** 32 | 0) | 0;
    exports.add4H = add4H;
    var add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
    exports.add5L = add5L;
    var add5H = (low, Ah, Bh, Ch, Dh, Eh) => Ah + Bh + Ch + Dh + Eh + (low / 2 ** 32 | 0) | 0;
    exports.add5H = add5H;
    var u64 = {
      fromBig,
      split,
      toBig,
      shrSH,
      shrSL,
      rotrSH,
      rotrSL,
      rotrBH,
      rotrBL,
      rotr32H,
      rotr32L,
      rotlSH,
      rotlSL,
      rotlBH,
      rotlBL,
      add,
      add3L,
      add3H,
      add4L,
      add4H,
      add5H,
      add5L
    };
    exports.default = u64;
  }
});

// node_modules/@noble/hashes/sha2.js
var require_sha2 = __commonJS({
  "node_modules/@noble/hashes/sha2.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sha512_224 = exports.sha512_256 = exports.sha384 = exports.sha512 = exports.sha224 = exports.sha256 = exports.SHA512_256 = exports.SHA512_224 = exports.SHA384 = exports.SHA512 = exports.SHA224 = exports.SHA256 = void 0;
    var _md_ts_1 = require_md();
    var u64 = require_u64();
    var utils_ts_1 = require_utils();
    var SHA256_K = /* @__PURE__ */ Uint32Array.from([
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ]);
    var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
    var SHA256 = class extends _md_ts_1.HashMD {
      constructor(outputLen = 32) {
        super(64, outputLen, 8, false);
        this.A = _md_ts_1.SHA256_IV[0] | 0;
        this.B = _md_ts_1.SHA256_IV[1] | 0;
        this.C = _md_ts_1.SHA256_IV[2] | 0;
        this.D = _md_ts_1.SHA256_IV[3] | 0;
        this.E = _md_ts_1.SHA256_IV[4] | 0;
        this.F = _md_ts_1.SHA256_IV[5] | 0;
        this.G = _md_ts_1.SHA256_IV[6] | 0;
        this.H = _md_ts_1.SHA256_IV[7] | 0;
      }
      get() {
        const { A: A4, B: B3, C: C3, D: D2, E: E2, F: F2, G: G2, H: H3 } = this;
        return [A4, B3, C3, D2, E2, F2, G2, H3];
      }
      // prettier-ignore
      set(A4, B3, C3, D2, E2, F2, G2, H3) {
        this.A = A4 | 0;
        this.B = B3 | 0;
        this.C = C3 | 0;
        this.D = D2 | 0;
        this.E = E2 | 0;
        this.F = F2 | 0;
        this.G = G2 | 0;
        this.H = H3 | 0;
      }
      process(view, offset) {
        for (let i3 = 0; i3 < 16; i3++, offset += 4)
          SHA256_W[i3] = view.getUint32(offset, false);
        for (let i3 = 16; i3 < 64; i3++) {
          const W15 = SHA256_W[i3 - 15];
          const W22 = SHA256_W[i3 - 2];
          const s0 = (0, utils_ts_1.rotr)(W15, 7) ^ (0, utils_ts_1.rotr)(W15, 18) ^ W15 >>> 3;
          const s1 = (0, utils_ts_1.rotr)(W22, 17) ^ (0, utils_ts_1.rotr)(W22, 19) ^ W22 >>> 10;
          SHA256_W[i3] = s1 + SHA256_W[i3 - 7] + s0 + SHA256_W[i3 - 16] | 0;
        }
        let { A: A4, B: B3, C: C3, D: D2, E: E2, F: F2, G: G2, H: H3 } = this;
        for (let i3 = 0; i3 < 64; i3++) {
          const sigma1 = (0, utils_ts_1.rotr)(E2, 6) ^ (0, utils_ts_1.rotr)(E2, 11) ^ (0, utils_ts_1.rotr)(E2, 25);
          const T1 = H3 + sigma1 + (0, _md_ts_1.Chi)(E2, F2, G2) + SHA256_K[i3] + SHA256_W[i3] | 0;
          const sigma0 = (0, utils_ts_1.rotr)(A4, 2) ^ (0, utils_ts_1.rotr)(A4, 13) ^ (0, utils_ts_1.rotr)(A4, 22);
          const T2 = sigma0 + (0, _md_ts_1.Maj)(A4, B3, C3) | 0;
          H3 = G2;
          G2 = F2;
          F2 = E2;
          E2 = D2 + T1 | 0;
          D2 = C3;
          C3 = B3;
          B3 = A4;
          A4 = T1 + T2 | 0;
        }
        A4 = A4 + this.A | 0;
        B3 = B3 + this.B | 0;
        C3 = C3 + this.C | 0;
        D2 = D2 + this.D | 0;
        E2 = E2 + this.E | 0;
        F2 = F2 + this.F | 0;
        G2 = G2 + this.G | 0;
        H3 = H3 + this.H | 0;
        this.set(A4, B3, C3, D2, E2, F2, G2, H3);
      }
      roundClean() {
        (0, utils_ts_1.clean)(SHA256_W);
      }
      destroy() {
        this.set(0, 0, 0, 0, 0, 0, 0, 0);
        (0, utils_ts_1.clean)(this.buffer);
      }
    };
    exports.SHA256 = SHA256;
    var SHA224 = class extends SHA256 {
      constructor() {
        super(28);
        this.A = _md_ts_1.SHA224_IV[0] | 0;
        this.B = _md_ts_1.SHA224_IV[1] | 0;
        this.C = _md_ts_1.SHA224_IV[2] | 0;
        this.D = _md_ts_1.SHA224_IV[3] | 0;
        this.E = _md_ts_1.SHA224_IV[4] | 0;
        this.F = _md_ts_1.SHA224_IV[5] | 0;
        this.G = _md_ts_1.SHA224_IV[6] | 0;
        this.H = _md_ts_1.SHA224_IV[7] | 0;
      }
    };
    exports.SHA224 = SHA224;
    var K512 = /* @__PURE__ */ (() => u64.split([
      "0x428a2f98d728ae22",
      "0x7137449123ef65cd",
      "0xb5c0fbcfec4d3b2f",
      "0xe9b5dba58189dbbc",
      "0x3956c25bf348b538",
      "0x59f111f1b605d019",
      "0x923f82a4af194f9b",
      "0xab1c5ed5da6d8118",
      "0xd807aa98a3030242",
      "0x12835b0145706fbe",
      "0x243185be4ee4b28c",
      "0x550c7dc3d5ffb4e2",
      "0x72be5d74f27b896f",
      "0x80deb1fe3b1696b1",
      "0x9bdc06a725c71235",
      "0xc19bf174cf692694",
      "0xe49b69c19ef14ad2",
      "0xefbe4786384f25e3",
      "0x0fc19dc68b8cd5b5",
      "0x240ca1cc77ac9c65",
      "0x2de92c6f592b0275",
      "0x4a7484aa6ea6e483",
      "0x5cb0a9dcbd41fbd4",
      "0x76f988da831153b5",
      "0x983e5152ee66dfab",
      "0xa831c66d2db43210",
      "0xb00327c898fb213f",
      "0xbf597fc7beef0ee4",
      "0xc6e00bf33da88fc2",
      "0xd5a79147930aa725",
      "0x06ca6351e003826f",
      "0x142929670a0e6e70",
      "0x27b70a8546d22ffc",
      "0x2e1b21385c26c926",
      "0x4d2c6dfc5ac42aed",
      "0x53380d139d95b3df",
      "0x650a73548baf63de",
      "0x766a0abb3c77b2a8",
      "0x81c2c92e47edaee6",
      "0x92722c851482353b",
      "0xa2bfe8a14cf10364",
      "0xa81a664bbc423001",
      "0xc24b8b70d0f89791",
      "0xc76c51a30654be30",
      "0xd192e819d6ef5218",
      "0xd69906245565a910",
      "0xf40e35855771202a",
      "0x106aa07032bbd1b8",
      "0x19a4c116b8d2d0c8",
      "0x1e376c085141ab53",
      "0x2748774cdf8eeb99",
      "0x34b0bcb5e19b48a8",
      "0x391c0cb3c5c95a63",
      "0x4ed8aa4ae3418acb",
      "0x5b9cca4f7763e373",
      "0x682e6ff3d6b2b8a3",
      "0x748f82ee5defb2fc",
      "0x78a5636f43172f60",
      "0x84c87814a1f0ab72",
      "0x8cc702081a6439ec",
      "0x90befffa23631e28",
      "0xa4506cebde82bde9",
      "0xbef9a3f7b2c67915",
      "0xc67178f2e372532b",
      "0xca273eceea26619c",
      "0xd186b8c721c0c207",
      "0xeada7dd6cde0eb1e",
      "0xf57d4f7fee6ed178",
      "0x06f067aa72176fba",
      "0x0a637dc5a2c898a6",
      "0x113f9804bef90dae",
      "0x1b710b35131c471b",
      "0x28db77f523047d84",
      "0x32caab7b40c72493",
      "0x3c9ebe0a15c9bebc",
      "0x431d67c49c100d4c",
      "0x4cc5d4becb3e42b6",
      "0x597f299cfc657e2a",
      "0x5fcb6fab3ad6faec",
      "0x6c44198c4a475817"
    ].map((n2) => BigInt(n2))))();
    var SHA512_Kh = /* @__PURE__ */ (() => K512[0])();
    var SHA512_Kl = /* @__PURE__ */ (() => K512[1])();
    var SHA512_W_H = /* @__PURE__ */ new Uint32Array(80);
    var SHA512_W_L = /* @__PURE__ */ new Uint32Array(80);
    var SHA512 = class extends _md_ts_1.HashMD {
      constructor(outputLen = 64) {
        super(128, outputLen, 16, false);
        this.Ah = _md_ts_1.SHA512_IV[0] | 0;
        this.Al = _md_ts_1.SHA512_IV[1] | 0;
        this.Bh = _md_ts_1.SHA512_IV[2] | 0;
        this.Bl = _md_ts_1.SHA512_IV[3] | 0;
        this.Ch = _md_ts_1.SHA512_IV[4] | 0;
        this.Cl = _md_ts_1.SHA512_IV[5] | 0;
        this.Dh = _md_ts_1.SHA512_IV[6] | 0;
        this.Dl = _md_ts_1.SHA512_IV[7] | 0;
        this.Eh = _md_ts_1.SHA512_IV[8] | 0;
        this.El = _md_ts_1.SHA512_IV[9] | 0;
        this.Fh = _md_ts_1.SHA512_IV[10] | 0;
        this.Fl = _md_ts_1.SHA512_IV[11] | 0;
        this.Gh = _md_ts_1.SHA512_IV[12] | 0;
        this.Gl = _md_ts_1.SHA512_IV[13] | 0;
        this.Hh = _md_ts_1.SHA512_IV[14] | 0;
        this.Hl = _md_ts_1.SHA512_IV[15] | 0;
      }
      // prettier-ignore
      get() {
        const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
        return [Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl];
      }
      // prettier-ignore
      set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
        this.Ah = Ah | 0;
        this.Al = Al | 0;
        this.Bh = Bh | 0;
        this.Bl = Bl | 0;
        this.Ch = Ch | 0;
        this.Cl = Cl | 0;
        this.Dh = Dh | 0;
        this.Dl = Dl | 0;
        this.Eh = Eh | 0;
        this.El = El | 0;
        this.Fh = Fh | 0;
        this.Fl = Fl | 0;
        this.Gh = Gh | 0;
        this.Gl = Gl | 0;
        this.Hh = Hh | 0;
        this.Hl = Hl | 0;
      }
      process(view, offset) {
        for (let i3 = 0; i3 < 16; i3++, offset += 4) {
          SHA512_W_H[i3] = view.getUint32(offset);
          SHA512_W_L[i3] = view.getUint32(offset += 4);
        }
        for (let i3 = 16; i3 < 80; i3++) {
          const W15h = SHA512_W_H[i3 - 15] | 0;
          const W15l = SHA512_W_L[i3 - 15] | 0;
          const s0h = u64.rotrSH(W15h, W15l, 1) ^ u64.rotrSH(W15h, W15l, 8) ^ u64.shrSH(W15h, W15l, 7);
          const s0l = u64.rotrSL(W15h, W15l, 1) ^ u64.rotrSL(W15h, W15l, 8) ^ u64.shrSL(W15h, W15l, 7);
          const W2h = SHA512_W_H[i3 - 2] | 0;
          const W2l = SHA512_W_L[i3 - 2] | 0;
          const s1h = u64.rotrSH(W2h, W2l, 19) ^ u64.rotrBH(W2h, W2l, 61) ^ u64.shrSH(W2h, W2l, 6);
          const s1l = u64.rotrSL(W2h, W2l, 19) ^ u64.rotrBL(W2h, W2l, 61) ^ u64.shrSL(W2h, W2l, 6);
          const SUMl = u64.add4L(s0l, s1l, SHA512_W_L[i3 - 7], SHA512_W_L[i3 - 16]);
          const SUMh = u64.add4H(SUMl, s0h, s1h, SHA512_W_H[i3 - 7], SHA512_W_H[i3 - 16]);
          SHA512_W_H[i3] = SUMh | 0;
          SHA512_W_L[i3] = SUMl | 0;
        }
        let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
        for (let i3 = 0; i3 < 80; i3++) {
          const sigma1h = u64.rotrSH(Eh, El, 14) ^ u64.rotrSH(Eh, El, 18) ^ u64.rotrBH(Eh, El, 41);
          const sigma1l = u64.rotrSL(Eh, El, 14) ^ u64.rotrSL(Eh, El, 18) ^ u64.rotrBL(Eh, El, 41);
          const CHIh = Eh & Fh ^ ~Eh & Gh;
          const CHIl = El & Fl ^ ~El & Gl;
          const T1ll = u64.add5L(Hl, sigma1l, CHIl, SHA512_Kl[i3], SHA512_W_L[i3]);
          const T1h = u64.add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i3], SHA512_W_H[i3]);
          const T1l = T1ll | 0;
          const sigma0h = u64.rotrSH(Ah, Al, 28) ^ u64.rotrBH(Ah, Al, 34) ^ u64.rotrBH(Ah, Al, 39);
          const sigma0l = u64.rotrSL(Ah, Al, 28) ^ u64.rotrBL(Ah, Al, 34) ^ u64.rotrBL(Ah, Al, 39);
          const MAJh = Ah & Bh ^ Ah & Ch ^ Bh & Ch;
          const MAJl = Al & Bl ^ Al & Cl ^ Bl & Cl;
          Hh = Gh | 0;
          Hl = Gl | 0;
          Gh = Fh | 0;
          Gl = Fl | 0;
          Fh = Eh | 0;
          Fl = El | 0;
          ({ h: Eh, l: El } = u64.add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
          Dh = Ch | 0;
          Dl = Cl | 0;
          Ch = Bh | 0;
          Cl = Bl | 0;
          Bh = Ah | 0;
          Bl = Al | 0;
          const All = u64.add3L(T1l, sigma0l, MAJl);
          Ah = u64.add3H(All, T1h, sigma0h, MAJh);
          Al = All | 0;
        }
        ({ h: Ah, l: Al } = u64.add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
        ({ h: Bh, l: Bl } = u64.add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
        ({ h: Ch, l: Cl } = u64.add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
        ({ h: Dh, l: Dl } = u64.add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
        ({ h: Eh, l: El } = u64.add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
        ({ h: Fh, l: Fl } = u64.add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
        ({ h: Gh, l: Gl } = u64.add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
        ({ h: Hh, l: Hl } = u64.add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
        this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
      }
      roundClean() {
        (0, utils_ts_1.clean)(SHA512_W_H, SHA512_W_L);
      }
      destroy() {
        (0, utils_ts_1.clean)(this.buffer);
        this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      }
    };
    exports.SHA512 = SHA512;
    var SHA384 = class extends SHA512 {
      constructor() {
        super(48);
        this.Ah = _md_ts_1.SHA384_IV[0] | 0;
        this.Al = _md_ts_1.SHA384_IV[1] | 0;
        this.Bh = _md_ts_1.SHA384_IV[2] | 0;
        this.Bl = _md_ts_1.SHA384_IV[3] | 0;
        this.Ch = _md_ts_1.SHA384_IV[4] | 0;
        this.Cl = _md_ts_1.SHA384_IV[5] | 0;
        this.Dh = _md_ts_1.SHA384_IV[6] | 0;
        this.Dl = _md_ts_1.SHA384_IV[7] | 0;
        this.Eh = _md_ts_1.SHA384_IV[8] | 0;
        this.El = _md_ts_1.SHA384_IV[9] | 0;
        this.Fh = _md_ts_1.SHA384_IV[10] | 0;
        this.Fl = _md_ts_1.SHA384_IV[11] | 0;
        this.Gh = _md_ts_1.SHA384_IV[12] | 0;
        this.Gl = _md_ts_1.SHA384_IV[13] | 0;
        this.Hh = _md_ts_1.SHA384_IV[14] | 0;
        this.Hl = _md_ts_1.SHA384_IV[15] | 0;
      }
    };
    exports.SHA384 = SHA384;
    var T224_IV = /* @__PURE__ */ Uint32Array.from([
      2352822216,
      424955298,
      1944164710,
      2312950998,
      502970286,
      855612546,
      1738396948,
      1479516111,
      258812777,
      2077511080,
      2011393907,
      79989058,
      1067287976,
      1780299464,
      286451373,
      2446758561
    ]);
    var T256_IV = /* @__PURE__ */ Uint32Array.from([
      573645204,
      4230739756,
      2673172387,
      3360449730,
      596883563,
      1867755857,
      2520282905,
      1497426621,
      2519219938,
      2827943907,
      3193839141,
      1401305490,
      721525244,
      746961066,
      246885852,
      2177182882
    ]);
    var SHA512_224 = class extends SHA512 {
      constructor() {
        super(28);
        this.Ah = T224_IV[0] | 0;
        this.Al = T224_IV[1] | 0;
        this.Bh = T224_IV[2] | 0;
        this.Bl = T224_IV[3] | 0;
        this.Ch = T224_IV[4] | 0;
        this.Cl = T224_IV[5] | 0;
        this.Dh = T224_IV[6] | 0;
        this.Dl = T224_IV[7] | 0;
        this.Eh = T224_IV[8] | 0;
        this.El = T224_IV[9] | 0;
        this.Fh = T224_IV[10] | 0;
        this.Fl = T224_IV[11] | 0;
        this.Gh = T224_IV[12] | 0;
        this.Gl = T224_IV[13] | 0;
        this.Hh = T224_IV[14] | 0;
        this.Hl = T224_IV[15] | 0;
      }
    };
    exports.SHA512_224 = SHA512_224;
    var SHA512_256 = class extends SHA512 {
      constructor() {
        super(32);
        this.Ah = T256_IV[0] | 0;
        this.Al = T256_IV[1] | 0;
        this.Bh = T256_IV[2] | 0;
        this.Bl = T256_IV[3] | 0;
        this.Ch = T256_IV[4] | 0;
        this.Cl = T256_IV[5] | 0;
        this.Dh = T256_IV[6] | 0;
        this.Dl = T256_IV[7] | 0;
        this.Eh = T256_IV[8] | 0;
        this.El = T256_IV[9] | 0;
        this.Fh = T256_IV[10] | 0;
        this.Fl = T256_IV[11] | 0;
        this.Gh = T256_IV[12] | 0;
        this.Gl = T256_IV[13] | 0;
        this.Hh = T256_IV[14] | 0;
        this.Hl = T256_IV[15] | 0;
      }
    };
    exports.SHA512_256 = SHA512_256;
    exports.sha256 = (0, utils_ts_1.createHasher)(() => new SHA256());
    exports.sha224 = (0, utils_ts_1.createHasher)(() => new SHA224());
    exports.sha512 = (0, utils_ts_1.createHasher)(() => new SHA512());
    exports.sha384 = (0, utils_ts_1.createHasher)(() => new SHA384());
    exports.sha512_256 = (0, utils_ts_1.createHasher)(() => new SHA512_256());
    exports.sha512_224 = (0, utils_ts_1.createHasher)(() => new SHA512_224());
  }
});

// node_modules/@noble/hashes/sha256.js
var require_sha256 = __commonJS({
  "node_modules/@noble/hashes/sha256.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sha224 = exports.SHA224 = exports.sha256 = exports.SHA256 = void 0;
    var sha2_ts_1 = require_sha2();
    exports.SHA256 = sha2_ts_1.SHA256;
    exports.sha256 = sha2_ts_1.sha256;
    exports.SHA224 = sha2_ts_1.SHA224;
    exports.sha224 = sha2_ts_1.sha224;
  }
});

// node_modules/base-x/src/index.js
var require_src = __commonJS({
  "node_modules/base-x/src/index.js"(exports, module) {
    "use strict";
    function base(ALPHABET) {
      if (ALPHABET.length >= 255) {
        throw new TypeError("Alphabet too long");
      }
      var BASE_MAP = new Uint8Array(256);
      for (var j2 = 0; j2 < BASE_MAP.length; j2++) {
        BASE_MAP[j2] = 255;
      }
      for (var i3 = 0; i3 < ALPHABET.length; i3++) {
        var x3 = ALPHABET.charAt(i3);
        var xc = x3.charCodeAt(0);
        if (BASE_MAP[xc] !== 255) {
          throw new TypeError(x3 + " is ambiguous");
        }
        BASE_MAP[xc] = i3;
      }
      var BASE = ALPHABET.length;
      var LEADER = ALPHABET.charAt(0);
      var FACTOR = Math.log(BASE) / Math.log(256);
      var iFACTOR = Math.log(256) / Math.log(BASE);
      function encode2(source) {
        if (source instanceof Uint8Array) {
        } else if (ArrayBuffer.isView(source)) {
          source = new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
        } else if (Array.isArray(source)) {
          source = Uint8Array.from(source);
        }
        if (!(source instanceof Uint8Array)) {
          throw new TypeError("Expected Uint8Array");
        }
        if (source.length === 0) {
          return "";
        }
        var zeroes = 0;
        var length = 0;
        var pbegin = 0;
        var pend = source.length;
        while (pbegin !== pend && source[pbegin] === 0) {
          pbegin++;
          zeroes++;
        }
        var size = (pend - pbegin) * iFACTOR + 1 >>> 0;
        var b58 = new Uint8Array(size);
        while (pbegin !== pend) {
          var carry = source[pbegin];
          var i4 = 0;
          for (var it1 = size - 1; (carry !== 0 || i4 < length) && it1 !== -1; it1--, i4++) {
            carry += 256 * b58[it1] >>> 0;
            b58[it1] = carry % BASE >>> 0;
            carry = carry / BASE >>> 0;
          }
          if (carry !== 0) {
            throw new Error("Non-zero carry");
          }
          length = i4;
          pbegin++;
        }
        var it2 = size - length;
        while (it2 !== size && b58[it2] === 0) {
          it2++;
        }
        var str = LEADER.repeat(zeroes);
        for (; it2 < size; ++it2) {
          str += ALPHABET.charAt(b58[it2]);
        }
        return str;
      }
      function decodeUnsafe(source) {
        if (typeof source !== "string") {
          throw new TypeError("Expected String");
        }
        if (source.length === 0) {
          return new Uint8Array();
        }
        var psz = 0;
        var zeroes = 0;
        var length = 0;
        while (source[psz] === LEADER) {
          zeroes++;
          psz++;
        }
        var size = (source.length - psz) * FACTOR + 1 >>> 0;
        var b256 = new Uint8Array(size);
        while (source[psz]) {
          var charCode = source.charCodeAt(psz);
          if (charCode > 255) {
            return;
          }
          var carry = BASE_MAP[charCode];
          if (carry === 255) {
            return;
          }
          var i4 = 0;
          for (var it3 = size - 1; (carry !== 0 || i4 < length) && it3 !== -1; it3--, i4++) {
            carry += BASE * b256[it3] >>> 0;
            b256[it3] = carry % 256 >>> 0;
            carry = carry / 256 >>> 0;
          }
          if (carry !== 0) {
            throw new Error("Non-zero carry");
          }
          length = i4;
          psz++;
        }
        var it4 = size - length;
        while (it4 !== size && b256[it4] === 0) {
          it4++;
        }
        var vch = new Uint8Array(zeroes + (size - it4));
        var j3 = zeroes;
        while (it4 !== size) {
          vch[j3++] = b256[it4++];
        }
        return vch;
      }
      function decode2(string) {
        var buffer = decodeUnsafe(string);
        if (buffer) {
          return buffer;
        }
        throw new Error("Non-base" + BASE + " character");
      }
      return {
        encode: encode2,
        decodeUnsafe,
        decode: decode2
      };
    }
    module.exports = base;
  }
});

// node_modules/bs58/index.js
var require_bs58 = __commonJS({
  "node_modules/bs58/index.js"(exports, module) {
    var basex = require_src();
    var ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
    module.exports = basex(ALPHABET);
  }
});

// node_modules/bs58check/base.js
var require_base = __commonJS({
  "node_modules/bs58check/base.js"(exports, module) {
    "use strict";
    var base58 = require_bs58();
    module.exports = function(checksumFn) {
      function encode2(payload) {
        var payloadU8 = Uint8Array.from(payload);
        var checksum = checksumFn(payloadU8);
        var length = payloadU8.length + 4;
        var both = new Uint8Array(length);
        both.set(payloadU8, 0);
        both.set(checksum.subarray(0, 4), payloadU8.length);
        return base58.encode(both, length);
      }
      function decodeRaw(buffer) {
        var payload = buffer.slice(0, -4);
        var checksum = buffer.slice(-4);
        var newChecksum = checksumFn(payload);
        if (checksum[0] ^ newChecksum[0] | checksum[1] ^ newChecksum[1] | checksum[2] ^ newChecksum[2] | checksum[3] ^ newChecksum[3]) return;
        return payload;
      }
      function decodeUnsafe(string) {
        var buffer = base58.decodeUnsafe(string);
        if (!buffer) return;
        return decodeRaw(buffer);
      }
      function decode2(string) {
        var buffer = base58.decode(string);
        var payload = decodeRaw(buffer, checksumFn);
        if (!payload) throw new Error("Invalid checksum");
        return payload;
      }
      return {
        encode: encode2,
        decode: decode2,
        decodeUnsafe
      };
    };
  }
});

// node_modules/bs58check/index.js
var require_bs58check = __commonJS({
  "node_modules/bs58check/index.js"(exports, module) {
    "use strict";
    var { sha256: sha2562 } = require_sha256();
    var bs58checkBase = require_base();
    function sha256x2(buffer) {
      return sha2562(sha2562(buffer));
    }
    module.exports = bs58checkBase(sha256x2);
  }
});

// node_modules/bignumber.js/bignumber.js
var require_bignumber = __commonJS({
  "node_modules/bignumber.js/bignumber.js"(exports, module) {
    (function(globalObject) {
      "use strict";
      var BigNumber, isNumeric = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i, mathceil = Math.ceil, mathfloor = Math.floor, bignumberError = "[BigNumber Error] ", tooManyDigits = bignumberError + "Number primitive has more than 15 significant digits: ", BASE = 1e14, LOG_BASE = 14, MAX_SAFE_INTEGER = 9007199254740991, POWS_TEN = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11, 1e12, 1e13], SQRT_BASE = 1e7, MAX = 1e9;
      function clone(configObject) {
        var div, convertBase, parseNumeric, P4 = BigNumber2.prototype = { constructor: BigNumber2, toString: null, valueOf: null }, ONE = new BigNumber2(1), DECIMAL_PLACES = 20, ROUNDING_MODE = 4, TO_EXP_NEG = -7, TO_EXP_POS = 21, MIN_EXP = -1e7, MAX_EXP = 1e7, CRYPTO = false, MODULO_MODE = 1, POW_PRECISION = 0, FORMAT = {
          prefix: "",
          groupSize: 3,
          secondaryGroupSize: 0,
          groupSeparator: ",",
          decimalSeparator: ".",
          fractionGroupSize: 0,
          fractionGroupSeparator: "\xA0",
          // non-breaking space
          suffix: ""
        }, ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyz", alphabetHasNormalDecimalDigits = true;
        function BigNumber2(v2, b3) {
          var alphabet, c3, caseChanged, e2, i3, isNum, len, str, x3 = this;
          if (!(x3 instanceof BigNumber2)) return new BigNumber2(v2, b3);
          if (b3 == null) {
            if (v2 && v2._isBigNumber === true) {
              x3.s = v2.s;
              if (!v2.c || v2.e > MAX_EXP) {
                x3.c = x3.e = null;
              } else if (v2.e < MIN_EXP) {
                x3.c = [x3.e = 0];
              } else {
                x3.e = v2.e;
                x3.c = v2.c.slice();
              }
              return;
            }
            if ((isNum = typeof v2 == "number") && v2 * 0 == 0) {
              x3.s = 1 / v2 < 0 ? (v2 = -v2, -1) : 1;
              if (v2 === ~~v2) {
                for (e2 = 0, i3 = v2; i3 >= 10; i3 /= 10, e2++) ;
                if (e2 > MAX_EXP) {
                  x3.c = x3.e = null;
                } else {
                  x3.e = e2;
                  x3.c = [v2];
                }
                return;
              }
              str = String(v2);
            } else {
              if (!isNumeric.test(str = String(v2))) return parseNumeric(x3, str, isNum);
              x3.s = str.charCodeAt(0) == 45 ? (str = str.slice(1), -1) : 1;
            }
            if ((e2 = str.indexOf(".")) > -1) str = str.replace(".", "");
            if ((i3 = str.search(/e/i)) > 0) {
              if (e2 < 0) e2 = i3;
              e2 += +str.slice(i3 + 1);
              str = str.substring(0, i3);
            } else if (e2 < 0) {
              e2 = str.length;
            }
          } else {
            intCheck(b3, 2, ALPHABET.length, "Base");
            if (b3 == 10 && alphabetHasNormalDecimalDigits) {
              x3 = new BigNumber2(v2);
              return round2(x3, DECIMAL_PLACES + x3.e + 1, ROUNDING_MODE);
            }
            str = String(v2);
            if (isNum = typeof v2 == "number") {
              if (v2 * 0 != 0) return parseNumeric(x3, str, isNum, b3);
              x3.s = 1 / v2 < 0 ? (str = str.slice(1), -1) : 1;
              if (BigNumber2.DEBUG && str.replace(/^0\.0*|\./, "").length > 15) {
                throw Error(tooManyDigits + v2);
              }
            } else {
              x3.s = str.charCodeAt(0) === 45 ? (str = str.slice(1), -1) : 1;
            }
            alphabet = ALPHABET.slice(0, b3);
            e2 = i3 = 0;
            for (len = str.length; i3 < len; i3++) {
              if (alphabet.indexOf(c3 = str.charAt(i3)) < 0) {
                if (c3 == ".") {
                  if (i3 > e2) {
                    e2 = len;
                    continue;
                  }
                } else if (!caseChanged) {
                  if (str == str.toUpperCase() && (str = str.toLowerCase()) || str == str.toLowerCase() && (str = str.toUpperCase())) {
                    caseChanged = true;
                    i3 = -1;
                    e2 = 0;
                    continue;
                  }
                }
                return parseNumeric(x3, String(v2), isNum, b3);
              }
            }
            isNum = false;
            str = convertBase(str, b3, 10, x3.s);
            if ((e2 = str.indexOf(".")) > -1) str = str.replace(".", "");
            else e2 = str.length;
          }
          for (i3 = 0; str.charCodeAt(i3) === 48; i3++) ;
          for (len = str.length; str.charCodeAt(--len) === 48; ) ;
          if (str = str.slice(i3, ++len)) {
            len -= i3;
            if (isNum && BigNumber2.DEBUG && len > 15 && (v2 > MAX_SAFE_INTEGER || v2 !== mathfloor(v2))) {
              throw Error(tooManyDigits + x3.s * v2);
            }
            if ((e2 = e2 - i3 - 1) > MAX_EXP) {
              x3.c = x3.e = null;
            } else if (e2 < MIN_EXP) {
              x3.c = [x3.e = 0];
            } else {
              x3.e = e2;
              x3.c = [];
              i3 = (e2 + 1) % LOG_BASE;
              if (e2 < 0) i3 += LOG_BASE;
              if (i3 < len) {
                if (i3) x3.c.push(+str.slice(0, i3));
                for (len -= LOG_BASE; i3 < len; ) {
                  x3.c.push(+str.slice(i3, i3 += LOG_BASE));
                }
                i3 = LOG_BASE - (str = str.slice(i3)).length;
              } else {
                i3 -= len;
              }
              for (; i3--; str += "0") ;
              x3.c.push(+str);
            }
          } else {
            x3.c = [x3.e = 0];
          }
        }
        BigNumber2.clone = clone;
        BigNumber2.ROUND_UP = 0;
        BigNumber2.ROUND_DOWN = 1;
        BigNumber2.ROUND_CEIL = 2;
        BigNumber2.ROUND_FLOOR = 3;
        BigNumber2.ROUND_HALF_UP = 4;
        BigNumber2.ROUND_HALF_DOWN = 5;
        BigNumber2.ROUND_HALF_EVEN = 6;
        BigNumber2.ROUND_HALF_CEIL = 7;
        BigNumber2.ROUND_HALF_FLOOR = 8;
        BigNumber2.EUCLID = 9;
        BigNumber2.config = BigNumber2.set = function(obj) {
          var p5, v2;
          if (obj != null) {
            if (typeof obj == "object") {
              if (obj.hasOwnProperty(p5 = "DECIMAL_PLACES")) {
                v2 = obj[p5];
                intCheck(v2, 0, MAX, p5);
                DECIMAL_PLACES = v2;
              }
              if (obj.hasOwnProperty(p5 = "ROUNDING_MODE")) {
                v2 = obj[p5];
                intCheck(v2, 0, 8, p5);
                ROUNDING_MODE = v2;
              }
              if (obj.hasOwnProperty(p5 = "EXPONENTIAL_AT")) {
                v2 = obj[p5];
                if (v2 && v2.pop) {
                  intCheck(v2[0], -MAX, 0, p5);
                  intCheck(v2[1], 0, MAX, p5);
                  TO_EXP_NEG = v2[0];
                  TO_EXP_POS = v2[1];
                } else {
                  intCheck(v2, -MAX, MAX, p5);
                  TO_EXP_NEG = -(TO_EXP_POS = v2 < 0 ? -v2 : v2);
                }
              }
              if (obj.hasOwnProperty(p5 = "RANGE")) {
                v2 = obj[p5];
                if (v2 && v2.pop) {
                  intCheck(v2[0], -MAX, -1, p5);
                  intCheck(v2[1], 1, MAX, p5);
                  MIN_EXP = v2[0];
                  MAX_EXP = v2[1];
                } else {
                  intCheck(v2, -MAX, MAX, p5);
                  if (v2) {
                    MIN_EXP = -(MAX_EXP = v2 < 0 ? -v2 : v2);
                  } else {
                    throw Error(bignumberError + p5 + " cannot be zero: " + v2);
                  }
                }
              }
              if (obj.hasOwnProperty(p5 = "CRYPTO")) {
                v2 = obj[p5];
                if (v2 === !!v2) {
                  if (v2) {
                    if (typeof crypto != "undefined" && crypto && (crypto.getRandomValues || crypto.randomBytes)) {
                      CRYPTO = v2;
                    } else {
                      CRYPTO = !v2;
                      throw Error(bignumberError + "crypto unavailable");
                    }
                  } else {
                    CRYPTO = v2;
                  }
                } else {
                  throw Error(bignumberError + p5 + " not true or false: " + v2);
                }
              }
              if (obj.hasOwnProperty(p5 = "MODULO_MODE")) {
                v2 = obj[p5];
                intCheck(v2, 0, 9, p5);
                MODULO_MODE = v2;
              }
              if (obj.hasOwnProperty(p5 = "POW_PRECISION")) {
                v2 = obj[p5];
                intCheck(v2, 0, MAX, p5);
                POW_PRECISION = v2;
              }
              if (obj.hasOwnProperty(p5 = "FORMAT")) {
                v2 = obj[p5];
                if (typeof v2 == "object") FORMAT = v2;
                else throw Error(bignumberError + p5 + " not an object: " + v2);
              }
              if (obj.hasOwnProperty(p5 = "ALPHABET")) {
                v2 = obj[p5];
                if (typeof v2 == "string" && !/^.?$|[+\-.\s]|(.).*\1/.test(v2)) {
                  alphabetHasNormalDecimalDigits = v2.slice(0, 10) == "0123456789";
                  ALPHABET = v2;
                } else {
                  throw Error(bignumberError + p5 + " invalid: " + v2);
                }
              }
            } else {
              throw Error(bignumberError + "Object expected: " + obj);
            }
          }
          return {
            DECIMAL_PLACES,
            ROUNDING_MODE,
            EXPONENTIAL_AT: [TO_EXP_NEG, TO_EXP_POS],
            RANGE: [MIN_EXP, MAX_EXP],
            CRYPTO,
            MODULO_MODE,
            POW_PRECISION,
            FORMAT,
            ALPHABET
          };
        };
        BigNumber2.isBigNumber = function(v2) {
          if (!v2 || v2._isBigNumber !== true) return false;
          if (!BigNumber2.DEBUG) return true;
          var i3, n2, c3 = v2.c, e2 = v2.e, s3 = v2.s;
          out: if ({}.toString.call(c3) == "[object Array]") {
            if ((s3 === 1 || s3 === -1) && e2 >= -MAX && e2 <= MAX && e2 === mathfloor(e2)) {
              if (c3[0] === 0) {
                if (e2 === 0 && c3.length === 1) return true;
                break out;
              }
              i3 = (e2 + 1) % LOG_BASE;
              if (i3 < 1) i3 += LOG_BASE;
              if (String(c3[0]).length == i3) {
                for (i3 = 0; i3 < c3.length; i3++) {
                  n2 = c3[i3];
                  if (n2 < 0 || n2 >= BASE || n2 !== mathfloor(n2)) break out;
                }
                if (n2 !== 0) return true;
              }
            }
          } else if (c3 === null && e2 === null && (s3 === null || s3 === 1 || s3 === -1)) {
            return true;
          }
          throw Error(bignumberError + "Invalid BigNumber: " + v2);
        };
        BigNumber2.maximum = BigNumber2.max = function() {
          return maxOrMin(arguments, -1);
        };
        BigNumber2.minimum = BigNumber2.min = function() {
          return maxOrMin(arguments, 1);
        };
        BigNumber2.random = (function() {
          var pow2_53 = 9007199254740992;
          var random53bitInt = Math.random() * pow2_53 & 2097151 ? function() {
            return mathfloor(Math.random() * pow2_53);
          } : function() {
            return (Math.random() * 1073741824 | 0) * 8388608 + (Math.random() * 8388608 | 0);
          };
          return function(dp) {
            var a3, b3, e2, k4, v2, i3 = 0, c3 = [], rand = new BigNumber2(ONE);
            if (dp == null) dp = DECIMAL_PLACES;
            else intCheck(dp, 0, MAX);
            k4 = mathceil(dp / LOG_BASE);
            if (CRYPTO) {
              if (crypto.getRandomValues) {
                a3 = crypto.getRandomValues(new Uint32Array(k4 *= 2));
                for (; i3 < k4; ) {
                  v2 = a3[i3] * 131072 + (a3[i3 + 1] >>> 11);
                  if (v2 >= 9e15) {
                    b3 = crypto.getRandomValues(new Uint32Array(2));
                    a3[i3] = b3[0];
                    a3[i3 + 1] = b3[1];
                  } else {
                    c3.push(v2 % 1e14);
                    i3 += 2;
                  }
                }
                i3 = k4 / 2;
              } else if (crypto.randomBytes) {
                a3 = crypto.randomBytes(k4 *= 7);
                for (; i3 < k4; ) {
                  v2 = (a3[i3] & 31) * 281474976710656 + a3[i3 + 1] * 1099511627776 + a3[i3 + 2] * 4294967296 + a3[i3 + 3] * 16777216 + (a3[i3 + 4] << 16) + (a3[i3 + 5] << 8) + a3[i3 + 6];
                  if (v2 >= 9e15) {
                    crypto.randomBytes(7).copy(a3, i3);
                  } else {
                    c3.push(v2 % 1e14);
                    i3 += 7;
                  }
                }
                i3 = k4 / 7;
              } else {
                CRYPTO = false;
                throw Error(bignumberError + "crypto unavailable");
              }
            }
            if (!CRYPTO) {
              for (; i3 < k4; ) {
                v2 = random53bitInt();
                if (v2 < 9e15) c3[i3++] = v2 % 1e14;
              }
            }
            k4 = c3[--i3];
            dp %= LOG_BASE;
            if (k4 && dp) {
              v2 = POWS_TEN[LOG_BASE - dp];
              c3[i3] = mathfloor(k4 / v2) * v2;
            }
            for (; c3[i3] === 0; c3.pop(), i3--) ;
            if (i3 < 0) {
              c3 = [e2 = 0];
            } else {
              for (e2 = -1; c3[0] === 0; c3.splice(0, 1), e2 -= LOG_BASE) ;
              for (i3 = 1, v2 = c3[0]; v2 >= 10; v2 /= 10, i3++) ;
              if (i3 < LOG_BASE) e2 -= LOG_BASE - i3;
            }
            rand.e = e2;
            rand.c = c3;
            return rand;
          };
        })();
        BigNumber2.sum = function() {
          var i3 = 1, args = arguments, sum = new BigNumber2(args[0]);
          for (; i3 < args.length; ) sum = sum.plus(args[i3++]);
          return sum;
        };
        convertBase = /* @__PURE__ */ (function() {
          var decimal = "0123456789";
          function toBaseOut(str, baseIn, baseOut, alphabet) {
            var j2, arr = [0], arrL, i3 = 0, len = str.length;
            for (; i3 < len; ) {
              for (arrL = arr.length; arrL--; arr[arrL] *= baseIn) ;
              arr[0] += alphabet.indexOf(str.charAt(i3++));
              for (j2 = 0; j2 < arr.length; j2++) {
                if (arr[j2] > baseOut - 1) {
                  if (arr[j2 + 1] == null) arr[j2 + 1] = 0;
                  arr[j2 + 1] += arr[j2] / baseOut | 0;
                  arr[j2] %= baseOut;
                }
              }
            }
            return arr.reverse();
          }
          return function(str, baseIn, baseOut, sign4, callerIsToString) {
            var alphabet, d4, e2, k4, r2, x3, xc, y5, i3 = str.indexOf("."), dp = DECIMAL_PLACES, rm = ROUNDING_MODE;
            if (i3 >= 0) {
              k4 = POW_PRECISION;
              POW_PRECISION = 0;
              str = str.replace(".", "");
              y5 = new BigNumber2(baseIn);
              x3 = y5.pow(str.length - i3);
              POW_PRECISION = k4;
              y5.c = toBaseOut(
                toFixedPoint(coeffToString(x3.c), x3.e, "0"),
                10,
                baseOut,
                decimal
              );
              y5.e = y5.c.length;
            }
            xc = toBaseOut(str, baseIn, baseOut, callerIsToString ? (alphabet = ALPHABET, decimal) : (alphabet = decimal, ALPHABET));
            e2 = k4 = xc.length;
            for (; xc[--k4] == 0; xc.pop()) ;
            if (!xc[0]) return alphabet.charAt(0);
            if (i3 < 0) {
              --e2;
            } else {
              x3.c = xc;
              x3.e = e2;
              x3.s = sign4;
              x3 = div(x3, y5, dp, rm, baseOut);
              xc = x3.c;
              r2 = x3.r;
              e2 = x3.e;
            }
            d4 = e2 + dp + 1;
            i3 = xc[d4];
            k4 = baseOut / 2;
            r2 = r2 || d4 < 0 || xc[d4 + 1] != null;
            r2 = rm < 4 ? (i3 != null || r2) && (rm == 0 || rm == (x3.s < 0 ? 3 : 2)) : i3 > k4 || i3 == k4 && (rm == 4 || r2 || rm == 6 && xc[d4 - 1] & 1 || rm == (x3.s < 0 ? 8 : 7));
            if (d4 < 1 || !xc[0]) {
              str = r2 ? toFixedPoint(alphabet.charAt(1), -dp, alphabet.charAt(0)) : alphabet.charAt(0);
            } else {
              xc.length = d4;
              if (r2) {
                for (--baseOut; ++xc[--d4] > baseOut; ) {
                  xc[d4] = 0;
                  if (!d4) {
                    ++e2;
                    xc = [1].concat(xc);
                  }
                }
              }
              for (k4 = xc.length; !xc[--k4]; ) ;
              for (i3 = 0, str = ""; i3 <= k4; str += alphabet.charAt(xc[i3++])) ;
              str = toFixedPoint(str, e2, alphabet.charAt(0));
            }
            return str;
          };
        })();
        div = /* @__PURE__ */ (function() {
          function multiply(x3, k4, base) {
            var m3, temp, xlo, xhi, carry = 0, i3 = x3.length, klo = k4 % SQRT_BASE, khi = k4 / SQRT_BASE | 0;
            for (x3 = x3.slice(); i3--; ) {
              xlo = x3[i3] % SQRT_BASE;
              xhi = x3[i3] / SQRT_BASE | 0;
              m3 = khi * xlo + xhi * klo;
              temp = klo * xlo + m3 % SQRT_BASE * SQRT_BASE + carry;
              carry = (temp / base | 0) + (m3 / SQRT_BASE | 0) + khi * xhi;
              x3[i3] = temp % base;
            }
            if (carry) x3 = [carry].concat(x3);
            return x3;
          }
          function compare2(a3, b3, aL, bL) {
            var i3, cmp;
            if (aL != bL) {
              cmp = aL > bL ? 1 : -1;
            } else {
              for (i3 = cmp = 0; i3 < aL; i3++) {
                if (a3[i3] != b3[i3]) {
                  cmp = a3[i3] > b3[i3] ? 1 : -1;
                  break;
                }
              }
            }
            return cmp;
          }
          function subtract(a3, b3, aL, base) {
            var i3 = 0;
            for (; aL--; ) {
              a3[aL] -= i3;
              i3 = a3[aL] < b3[aL] ? 1 : 0;
              a3[aL] = i3 * base + a3[aL] - b3[aL];
            }
            for (; !a3[0] && a3.length > 1; a3.splice(0, 1)) ;
          }
          return function(x3, y5, dp, rm, base) {
            var cmp, e2, i3, more, n2, prod, prodL, q3, qc, rem, remL, rem0, xi, xL, yc0, yL, yz, s3 = x3.s == y5.s ? 1 : -1, xc = x3.c, yc = y5.c;
            if (!xc || !xc[0] || !yc || !yc[0]) {
              return new BigNumber2(
                // Return NaN if either NaN, or both Infinity or 0.
                !x3.s || !y5.s || (xc ? yc && xc[0] == yc[0] : !yc) ? NaN : (
                  // Return ±0 if x is ±0 or y is ±Infinity, or return ±Infinity as y is ±0.
                  xc && xc[0] == 0 || !yc ? s3 * 0 : s3 / 0
                )
              );
            }
            q3 = new BigNumber2(s3);
            qc = q3.c = [];
            e2 = x3.e - y5.e;
            s3 = dp + e2 + 1;
            if (!base) {
              base = BASE;
              e2 = bitFloor(x3.e / LOG_BASE) - bitFloor(y5.e / LOG_BASE);
              s3 = s3 / LOG_BASE | 0;
            }
            for (i3 = 0; yc[i3] == (xc[i3] || 0); i3++) ;
            if (yc[i3] > (xc[i3] || 0)) e2--;
            if (s3 < 0) {
              qc.push(1);
              more = true;
            } else {
              xL = xc.length;
              yL = yc.length;
              i3 = 0;
              s3 += 2;
              n2 = mathfloor(base / (yc[0] + 1));
              if (n2 > 1) {
                yc = multiply(yc, n2, base);
                xc = multiply(xc, n2, base);
                yL = yc.length;
                xL = xc.length;
              }
              xi = yL;
              rem = xc.slice(0, yL);
              remL = rem.length;
              for (; remL < yL; rem[remL++] = 0) ;
              yz = yc.slice();
              yz = [0].concat(yz);
              yc0 = yc[0];
              if (yc[1] >= base / 2) yc0++;
              do {
                n2 = 0;
                cmp = compare2(yc, rem, yL, remL);
                if (cmp < 0) {
                  rem0 = rem[0];
                  if (yL != remL) rem0 = rem0 * base + (rem[1] || 0);
                  n2 = mathfloor(rem0 / yc0);
                  if (n2 > 1) {
                    if (n2 >= base) n2 = base - 1;
                    prod = multiply(yc, n2, base);
                    prodL = prod.length;
                    remL = rem.length;
                    while (compare2(prod, rem, prodL, remL) == 1) {
                      n2--;
                      subtract(prod, yL < prodL ? yz : yc, prodL, base);
                      prodL = prod.length;
                      cmp = 1;
                    }
                  } else {
                    if (n2 == 0) {
                      cmp = n2 = 1;
                    }
                    prod = yc.slice();
                    prodL = prod.length;
                  }
                  if (prodL < remL) prod = [0].concat(prod);
                  subtract(rem, prod, remL, base);
                  remL = rem.length;
                  if (cmp == -1) {
                    while (compare2(yc, rem, yL, remL) < 1) {
                      n2++;
                      subtract(rem, yL < remL ? yz : yc, remL, base);
                      remL = rem.length;
                    }
                  }
                } else if (cmp === 0) {
                  n2++;
                  rem = [0];
                }
                qc[i3++] = n2;
                if (rem[0]) {
                  rem[remL++] = xc[xi] || 0;
                } else {
                  rem = [xc[xi]];
                  remL = 1;
                }
              } while ((xi++ < xL || rem[0] != null) && s3--);
              more = rem[0] != null;
              if (!qc[0]) qc.splice(0, 1);
            }
            if (base == BASE) {
              for (i3 = 1, s3 = qc[0]; s3 >= 10; s3 /= 10, i3++) ;
              round2(q3, dp + (q3.e = i3 + e2 * LOG_BASE - 1) + 1, rm, more);
            } else {
              q3.e = e2;
              q3.r = +more;
            }
            return q3;
          };
        })();
        function format(n2, i3, rm, id) {
          var c0, e2, ne, len, str;
          if (rm == null) rm = ROUNDING_MODE;
          else intCheck(rm, 0, 8);
          if (!n2.c) return n2.toString();
          c0 = n2.c[0];
          ne = n2.e;
          if (i3 == null) {
            str = coeffToString(n2.c);
            str = id == 1 || id == 2 && (ne <= TO_EXP_NEG || ne >= TO_EXP_POS) ? toExponential(str, ne) : toFixedPoint(str, ne, "0");
          } else {
            n2 = round2(new BigNumber2(n2), i3, rm);
            e2 = n2.e;
            str = coeffToString(n2.c);
            len = str.length;
            if (id == 1 || id == 2 && (i3 <= e2 || e2 <= TO_EXP_NEG)) {
              for (; len < i3; str += "0", len++) ;
              str = toExponential(str, e2);
            } else {
              i3 -= ne + (id === 2 && e2 > ne);
              str = toFixedPoint(str, e2, "0");
              if (e2 + 1 > len) {
                if (--i3 > 0) for (str += "."; i3--; str += "0") ;
              } else {
                i3 += e2 - len;
                if (i3 > 0) {
                  if (e2 + 1 == len) str += ".";
                  for (; i3--; str += "0") ;
                }
              }
            }
          }
          return n2.s < 0 && c0 ? "-" + str : str;
        }
        function maxOrMin(args, n2) {
          var k4, y5, i3 = 1, x3 = new BigNumber2(args[0]);
          for (; i3 < args.length; i3++) {
            y5 = new BigNumber2(args[i3]);
            if (!y5.s || (k4 = compare(x3, y5)) === n2 || k4 === 0 && x3.s === n2) {
              x3 = y5;
            }
          }
          return x3;
        }
        function normalise(n2, c3, e2) {
          var i3 = 1, j2 = c3.length;
          for (; !c3[--j2]; c3.pop()) ;
          for (j2 = c3[0]; j2 >= 10; j2 /= 10, i3++) ;
          if ((e2 = i3 + e2 * LOG_BASE - 1) > MAX_EXP) {
            n2.c = n2.e = null;
          } else if (e2 < MIN_EXP) {
            n2.c = [n2.e = 0];
          } else {
            n2.e = e2;
            n2.c = c3;
          }
          return n2;
        }
        parseNumeric = /* @__PURE__ */ (function() {
          var basePrefix = /^(-?)0([xbo])(?=\w[\w.]*$)/i, dotAfter = /^([^.]+)\.$/, dotBefore = /^\.([^.]+)$/, isInfinityOrNaN = /^-?(Infinity|NaN)$/, whitespaceOrPlus = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
          return function(x3, str, isNum, b3) {
            var base, s3 = isNum ? str : str.replace(whitespaceOrPlus, "");
            if (isInfinityOrNaN.test(s3)) {
              x3.s = isNaN(s3) ? null : s3 < 0 ? -1 : 1;
            } else {
              if (!isNum) {
                s3 = s3.replace(basePrefix, function(m3, p1, p22) {
                  base = (p22 = p22.toLowerCase()) == "x" ? 16 : p22 == "b" ? 2 : 8;
                  return !b3 || b3 == base ? p1 : m3;
                });
                if (b3) {
                  base = b3;
                  s3 = s3.replace(dotAfter, "$1").replace(dotBefore, "0.$1");
                }
                if (str != s3) return new BigNumber2(s3, base);
              }
              if (BigNumber2.DEBUG) {
                throw Error(bignumberError + "Not a" + (b3 ? " base " + b3 : "") + " number: " + str);
              }
              x3.s = null;
            }
            x3.c = x3.e = null;
          };
        })();
        function round2(x3, sd, rm, r2) {
          var d4, i3, j2, k4, n2, ni, rd, xc = x3.c, pows10 = POWS_TEN;
          if (xc) {
            out: {
              for (d4 = 1, k4 = xc[0]; k4 >= 10; k4 /= 10, d4++) ;
              i3 = sd - d4;
              if (i3 < 0) {
                i3 += LOG_BASE;
                j2 = sd;
                n2 = xc[ni = 0];
                rd = mathfloor(n2 / pows10[d4 - j2 - 1] % 10);
              } else {
                ni = mathceil((i3 + 1) / LOG_BASE);
                if (ni >= xc.length) {
                  if (r2) {
                    for (; xc.length <= ni; xc.push(0)) ;
                    n2 = rd = 0;
                    d4 = 1;
                    i3 %= LOG_BASE;
                    j2 = i3 - LOG_BASE + 1;
                  } else {
                    break out;
                  }
                } else {
                  n2 = k4 = xc[ni];
                  for (d4 = 1; k4 >= 10; k4 /= 10, d4++) ;
                  i3 %= LOG_BASE;
                  j2 = i3 - LOG_BASE + d4;
                  rd = j2 < 0 ? 0 : mathfloor(n2 / pows10[d4 - j2 - 1] % 10);
                }
              }
              r2 = r2 || sd < 0 || // Are there any non-zero digits after the rounding digit?
              // The expression  n % pows10[d - j - 1]  returns all digits of n to the right
              // of the digit at j, e.g. if n is 908714 and j is 2, the expression gives 714.
              xc[ni + 1] != null || (j2 < 0 ? n2 : n2 % pows10[d4 - j2 - 1]);
              r2 = rm < 4 ? (rd || r2) && (rm == 0 || rm == (x3.s < 0 ? 3 : 2)) : rd > 5 || rd == 5 && (rm == 4 || r2 || rm == 6 && // Check whether the digit to the left of the rounding digit is odd.
              (i3 > 0 ? j2 > 0 ? n2 / pows10[d4 - j2] : 0 : xc[ni - 1]) % 10 & 1 || rm == (x3.s < 0 ? 8 : 7));
              if (sd < 1 || !xc[0]) {
                xc.length = 0;
                if (r2) {
                  sd -= x3.e + 1;
                  xc[0] = pows10[(LOG_BASE - sd % LOG_BASE) % LOG_BASE];
                  x3.e = -sd || 0;
                } else {
                  xc[0] = x3.e = 0;
                }
                return x3;
              }
              if (i3 == 0) {
                xc.length = ni;
                k4 = 1;
                ni--;
              } else {
                xc.length = ni + 1;
                k4 = pows10[LOG_BASE - i3];
                xc[ni] = j2 > 0 ? mathfloor(n2 / pows10[d4 - j2] % pows10[j2]) * k4 : 0;
              }
              if (r2) {
                for (; ; ) {
                  if (ni == 0) {
                    for (i3 = 1, j2 = xc[0]; j2 >= 10; j2 /= 10, i3++) ;
                    j2 = xc[0] += k4;
                    for (k4 = 1; j2 >= 10; j2 /= 10, k4++) ;
                    if (i3 != k4) {
                      x3.e++;
                      if (xc[0] == BASE) xc[0] = 1;
                    }
                    break;
                  } else {
                    xc[ni] += k4;
                    if (xc[ni] != BASE) break;
                    xc[ni--] = 0;
                    k4 = 1;
                  }
                }
              }
              for (i3 = xc.length; xc[--i3] === 0; xc.pop()) ;
            }
            if (x3.e > MAX_EXP) {
              x3.c = x3.e = null;
            } else if (x3.e < MIN_EXP) {
              x3.c = [x3.e = 0];
            }
          }
          return x3;
        }
        function valueOf(n2) {
          var str, e2 = n2.e;
          if (e2 === null) return n2.toString();
          str = coeffToString(n2.c);
          str = e2 <= TO_EXP_NEG || e2 >= TO_EXP_POS ? toExponential(str, e2) : toFixedPoint(str, e2, "0");
          return n2.s < 0 ? "-" + str : str;
        }
        P4.absoluteValue = P4.abs = function() {
          var x3 = new BigNumber2(this);
          if (x3.s < 0) x3.s = 1;
          return x3;
        };
        P4.comparedTo = function(y5, b3) {
          return compare(this, new BigNumber2(y5, b3));
        };
        P4.decimalPlaces = P4.dp = function(dp, rm) {
          var c3, n2, v2, x3 = this;
          if (dp != null) {
            intCheck(dp, 0, MAX);
            if (rm == null) rm = ROUNDING_MODE;
            else intCheck(rm, 0, 8);
            return round2(new BigNumber2(x3), dp + x3.e + 1, rm);
          }
          if (!(c3 = x3.c)) return null;
          n2 = ((v2 = c3.length - 1) - bitFloor(this.e / LOG_BASE)) * LOG_BASE;
          if (v2 = c3[v2]) for (; v2 % 10 == 0; v2 /= 10, n2--) ;
          if (n2 < 0) n2 = 0;
          return n2;
        };
        P4.dividedBy = P4.div = function(y5, b3) {
          return div(this, new BigNumber2(y5, b3), DECIMAL_PLACES, ROUNDING_MODE);
        };
        P4.dividedToIntegerBy = P4.idiv = function(y5, b3) {
          return div(this, new BigNumber2(y5, b3), 0, 1);
        };
        P4.exponentiatedBy = P4.pow = function(n2, m3) {
          var half, isModExp, i3, k4, more, nIsBig, nIsNeg, nIsOdd, y5, x3 = this;
          n2 = new BigNumber2(n2);
          if (n2.c && !n2.isInteger()) {
            throw Error(bignumberError + "Exponent not an integer: " + valueOf(n2));
          }
          if (m3 != null) m3 = new BigNumber2(m3);
          nIsBig = n2.e > 14;
          if (!x3.c || !x3.c[0] || x3.c[0] == 1 && !x3.e && x3.c.length == 1 || !n2.c || !n2.c[0]) {
            y5 = new BigNumber2(Math.pow(+valueOf(x3), nIsBig ? n2.s * (2 - isOdd(n2)) : +valueOf(n2)));
            return m3 ? y5.mod(m3) : y5;
          }
          nIsNeg = n2.s < 0;
          if (m3) {
            if (m3.c ? !m3.c[0] : !m3.s) return new BigNumber2(NaN);
            isModExp = !nIsNeg && x3.isInteger() && m3.isInteger();
            if (isModExp) x3 = x3.mod(m3);
          } else if (n2.e > 9 && (x3.e > 0 || x3.e < -1 || (x3.e == 0 ? x3.c[0] > 1 || nIsBig && x3.c[1] >= 24e7 : x3.c[0] < 8e13 || nIsBig && x3.c[0] <= 9999975e7))) {
            k4 = x3.s < 0 && isOdd(n2) ? -0 : 0;
            if (x3.e > -1) k4 = 1 / k4;
            return new BigNumber2(nIsNeg ? 1 / k4 : k4);
          } else if (POW_PRECISION) {
            k4 = mathceil(POW_PRECISION / LOG_BASE + 2);
          }
          if (nIsBig) {
            half = new BigNumber2(0.5);
            if (nIsNeg) n2.s = 1;
            nIsOdd = isOdd(n2);
          } else {
            i3 = Math.abs(+valueOf(n2));
            nIsOdd = i3 % 2;
          }
          y5 = new BigNumber2(ONE);
          for (; ; ) {
            if (nIsOdd) {
              y5 = y5.times(x3);
              if (!y5.c) break;
              if (k4) {
                if (y5.c.length > k4) y5.c.length = k4;
              } else if (isModExp) {
                y5 = y5.mod(m3);
              }
            }
            if (i3) {
              i3 = mathfloor(i3 / 2);
              if (i3 === 0) break;
              nIsOdd = i3 % 2;
            } else {
              n2 = n2.times(half);
              round2(n2, n2.e + 1, 1);
              if (n2.e > 14) {
                nIsOdd = isOdd(n2);
              } else {
                i3 = +valueOf(n2);
                if (i3 === 0) break;
                nIsOdd = i3 % 2;
              }
            }
            x3 = x3.times(x3);
            if (k4) {
              if (x3.c && x3.c.length > k4) x3.c.length = k4;
            } else if (isModExp) {
              x3 = x3.mod(m3);
            }
          }
          if (isModExp) return y5;
          if (nIsNeg) y5 = ONE.div(y5);
          return m3 ? y5.mod(m3) : k4 ? round2(y5, POW_PRECISION, ROUNDING_MODE, more) : y5;
        };
        P4.integerValue = function(rm) {
          var n2 = new BigNumber2(this);
          if (rm == null) rm = ROUNDING_MODE;
          else intCheck(rm, 0, 8);
          return round2(n2, n2.e + 1, rm);
        };
        P4.isEqualTo = P4.eq = function(y5, b3) {
          return compare(this, new BigNumber2(y5, b3)) === 0;
        };
        P4.isFinite = function() {
          return !!this.c;
        };
        P4.isGreaterThan = P4.gt = function(y5, b3) {
          return compare(this, new BigNumber2(y5, b3)) > 0;
        };
        P4.isGreaterThanOrEqualTo = P4.gte = function(y5, b3) {
          return (b3 = compare(this, new BigNumber2(y5, b3))) === 1 || b3 === 0;
        };
        P4.isInteger = function() {
          return !!this.c && bitFloor(this.e / LOG_BASE) > this.c.length - 2;
        };
        P4.isLessThan = P4.lt = function(y5, b3) {
          return compare(this, new BigNumber2(y5, b3)) < 0;
        };
        P4.isLessThanOrEqualTo = P4.lte = function(y5, b3) {
          return (b3 = compare(this, new BigNumber2(y5, b3))) === -1 || b3 === 0;
        };
        P4.isNaN = function() {
          return !this.s;
        };
        P4.isNegative = function() {
          return this.s < 0;
        };
        P4.isPositive = function() {
          return this.s > 0;
        };
        P4.isZero = function() {
          return !!this.c && this.c[0] == 0;
        };
        P4.minus = function(y5, b3) {
          var i3, j2, t3, xLTy, x3 = this, a3 = x3.s;
          y5 = new BigNumber2(y5, b3);
          b3 = y5.s;
          if (!a3 || !b3) return new BigNumber2(NaN);
          if (a3 != b3) {
            y5.s = -b3;
            return x3.plus(y5);
          }
          var xe = x3.e / LOG_BASE, ye = y5.e / LOG_BASE, xc = x3.c, yc = y5.c;
          if (!xe || !ye) {
            if (!xc || !yc) return xc ? (y5.s = -b3, y5) : new BigNumber2(yc ? x3 : NaN);
            if (!xc[0] || !yc[0]) {
              return yc[0] ? (y5.s = -b3, y5) : new BigNumber2(xc[0] ? x3 : (
                // IEEE 754 (2008) 6.3: n - n = -0 when rounding to -Infinity
                ROUNDING_MODE == 3 ? -0 : 0
              ));
            }
          }
          xe = bitFloor(xe);
          ye = bitFloor(ye);
          xc = xc.slice();
          if (a3 = xe - ye) {
            if (xLTy = a3 < 0) {
              a3 = -a3;
              t3 = xc;
            } else {
              ye = xe;
              t3 = yc;
            }
            t3.reverse();
            for (b3 = a3; b3--; t3.push(0)) ;
            t3.reverse();
          } else {
            j2 = (xLTy = (a3 = xc.length) < (b3 = yc.length)) ? a3 : b3;
            for (a3 = b3 = 0; b3 < j2; b3++) {
              if (xc[b3] != yc[b3]) {
                xLTy = xc[b3] < yc[b3];
                break;
              }
            }
          }
          if (xLTy) {
            t3 = xc;
            xc = yc;
            yc = t3;
            y5.s = -y5.s;
          }
          b3 = (j2 = yc.length) - (i3 = xc.length);
          if (b3 > 0) for (; b3--; xc[i3++] = 0) ;
          b3 = BASE - 1;
          for (; j2 > a3; ) {
            if (xc[--j2] < yc[j2]) {
              for (i3 = j2; i3 && !xc[--i3]; xc[i3] = b3) ;
              --xc[i3];
              xc[j2] += BASE;
            }
            xc[j2] -= yc[j2];
          }
          for (; xc[0] == 0; xc.splice(0, 1), --ye) ;
          if (!xc[0]) {
            y5.s = ROUNDING_MODE == 3 ? -1 : 1;
            y5.c = [y5.e = 0];
            return y5;
          }
          return normalise(y5, xc, ye);
        };
        P4.modulo = P4.mod = function(y5, b3) {
          var q3, s3, x3 = this;
          y5 = new BigNumber2(y5, b3);
          if (!x3.c || !y5.s || y5.c && !y5.c[0]) {
            return new BigNumber2(NaN);
          } else if (!y5.c || x3.c && !x3.c[0]) {
            return new BigNumber2(x3);
          }
          if (MODULO_MODE == 9) {
            s3 = y5.s;
            y5.s = 1;
            q3 = div(x3, y5, 0, 3);
            y5.s = s3;
            q3.s *= s3;
          } else {
            q3 = div(x3, y5, 0, MODULO_MODE);
          }
          y5 = x3.minus(q3.times(y5));
          if (!y5.c[0] && MODULO_MODE == 1) y5.s = x3.s;
          return y5;
        };
        P4.multipliedBy = P4.times = function(y5, b3) {
          var c3, e2, i3, j2, k4, m3, xcL, xlo, xhi, ycL, ylo, yhi, zc, base, sqrtBase, x3 = this, xc = x3.c, yc = (y5 = new BigNumber2(y5, b3)).c;
          if (!xc || !yc || !xc[0] || !yc[0]) {
            if (!x3.s || !y5.s || xc && !xc[0] && !yc || yc && !yc[0] && !xc) {
              y5.c = y5.e = y5.s = null;
            } else {
              y5.s *= x3.s;
              if (!xc || !yc) {
                y5.c = y5.e = null;
              } else {
                y5.c = [0];
                y5.e = 0;
              }
            }
            return y5;
          }
          e2 = bitFloor(x3.e / LOG_BASE) + bitFloor(y5.e / LOG_BASE);
          y5.s *= x3.s;
          xcL = xc.length;
          ycL = yc.length;
          if (xcL < ycL) {
            zc = xc;
            xc = yc;
            yc = zc;
            i3 = xcL;
            xcL = ycL;
            ycL = i3;
          }
          for (i3 = xcL + ycL, zc = []; i3--; zc.push(0)) ;
          base = BASE;
          sqrtBase = SQRT_BASE;
          for (i3 = ycL; --i3 >= 0; ) {
            c3 = 0;
            ylo = yc[i3] % sqrtBase;
            yhi = yc[i3] / sqrtBase | 0;
            for (k4 = xcL, j2 = i3 + k4; j2 > i3; ) {
              xlo = xc[--k4] % sqrtBase;
              xhi = xc[k4] / sqrtBase | 0;
              m3 = yhi * xlo + xhi * ylo;
              xlo = ylo * xlo + m3 % sqrtBase * sqrtBase + zc[j2] + c3;
              c3 = (xlo / base | 0) + (m3 / sqrtBase | 0) + yhi * xhi;
              zc[j2--] = xlo % base;
            }
            zc[j2] = c3;
          }
          if (c3) {
            ++e2;
          } else {
            zc.splice(0, 1);
          }
          return normalise(y5, zc, e2);
        };
        P4.negated = function() {
          var x3 = new BigNumber2(this);
          x3.s = -x3.s || null;
          return x3;
        };
        P4.plus = function(y5, b3) {
          var t3, x3 = this, a3 = x3.s;
          y5 = new BigNumber2(y5, b3);
          b3 = y5.s;
          if (!a3 || !b3) return new BigNumber2(NaN);
          if (a3 != b3) {
            y5.s = -b3;
            return x3.minus(y5);
          }
          var xe = x3.e / LOG_BASE, ye = y5.e / LOG_BASE, xc = x3.c, yc = y5.c;
          if (!xe || !ye) {
            if (!xc || !yc) return new BigNumber2(a3 / 0);
            if (!xc[0] || !yc[0]) return yc[0] ? y5 : new BigNumber2(xc[0] ? x3 : a3 * 0);
          }
          xe = bitFloor(xe);
          ye = bitFloor(ye);
          xc = xc.slice();
          if (a3 = xe - ye) {
            if (a3 > 0) {
              ye = xe;
              t3 = yc;
            } else {
              a3 = -a3;
              t3 = xc;
            }
            t3.reverse();
            for (; a3--; t3.push(0)) ;
            t3.reverse();
          }
          a3 = xc.length;
          b3 = yc.length;
          if (a3 - b3 < 0) {
            t3 = yc;
            yc = xc;
            xc = t3;
            b3 = a3;
          }
          for (a3 = 0; b3; ) {
            a3 = (xc[--b3] = xc[b3] + yc[b3] + a3) / BASE | 0;
            xc[b3] = BASE === xc[b3] ? 0 : xc[b3] % BASE;
          }
          if (a3) {
            xc = [a3].concat(xc);
            ++ye;
          }
          return normalise(y5, xc, ye);
        };
        P4.precision = P4.sd = function(sd, rm) {
          var c3, n2, v2, x3 = this;
          if (sd != null && sd !== !!sd) {
            intCheck(sd, 1, MAX);
            if (rm == null) rm = ROUNDING_MODE;
            else intCheck(rm, 0, 8);
            return round2(new BigNumber2(x3), sd, rm);
          }
          if (!(c3 = x3.c)) return null;
          v2 = c3.length - 1;
          n2 = v2 * LOG_BASE + 1;
          if (v2 = c3[v2]) {
            for (; v2 % 10 == 0; v2 /= 10, n2--) ;
            for (v2 = c3[0]; v2 >= 10; v2 /= 10, n2++) ;
          }
          if (sd && x3.e + 1 > n2) n2 = x3.e + 1;
          return n2;
        };
        P4.shiftedBy = function(k4) {
          intCheck(k4, -MAX_SAFE_INTEGER, MAX_SAFE_INTEGER);
          return this.times("1e" + k4);
        };
        P4.squareRoot = P4.sqrt = function() {
          var m3, n2, r2, rep, t3, x3 = this, c3 = x3.c, s3 = x3.s, e2 = x3.e, dp = DECIMAL_PLACES + 4, half = new BigNumber2("0.5");
          if (s3 !== 1 || !c3 || !c3[0]) {
            return new BigNumber2(!s3 || s3 < 0 && (!c3 || c3[0]) ? NaN : c3 ? x3 : 1 / 0);
          }
          s3 = Math.sqrt(+valueOf(x3));
          if (s3 == 0 || s3 == 1 / 0) {
            n2 = coeffToString(c3);
            if ((n2.length + e2) % 2 == 0) n2 += "0";
            s3 = Math.sqrt(+n2);
            e2 = bitFloor((e2 + 1) / 2) - (e2 < 0 || e2 % 2);
            if (s3 == 1 / 0) {
              n2 = "5e" + e2;
            } else {
              n2 = s3.toExponential();
              n2 = n2.slice(0, n2.indexOf("e") + 1) + e2;
            }
            r2 = new BigNumber2(n2);
          } else {
            r2 = new BigNumber2(s3 + "");
          }
          if (r2.c[0]) {
            e2 = r2.e;
            s3 = e2 + dp;
            if (s3 < 3) s3 = 0;
            for (; ; ) {
              t3 = r2;
              r2 = half.times(t3.plus(div(x3, t3, dp, 1)));
              if (coeffToString(t3.c).slice(0, s3) === (n2 = coeffToString(r2.c)).slice(0, s3)) {
                if (r2.e < e2) --s3;
                n2 = n2.slice(s3 - 3, s3 + 1);
                if (n2 == "9999" || !rep && n2 == "4999") {
                  if (!rep) {
                    round2(t3, t3.e + DECIMAL_PLACES + 2, 0);
                    if (t3.times(t3).eq(x3)) {
                      r2 = t3;
                      break;
                    }
                  }
                  dp += 4;
                  s3 += 4;
                  rep = 1;
                } else {
                  if (!+n2 || !+n2.slice(1) && n2.charAt(0) == "5") {
                    round2(r2, r2.e + DECIMAL_PLACES + 2, 1);
                    m3 = !r2.times(r2).eq(x3);
                  }
                  break;
                }
              }
            }
          }
          return round2(r2, r2.e + DECIMAL_PLACES + 1, ROUNDING_MODE, m3);
        };
        P4.toExponential = function(dp, rm) {
          if (dp != null) {
            intCheck(dp, 0, MAX);
            dp++;
          }
          return format(this, dp, rm, 1);
        };
        P4.toFixed = function(dp, rm) {
          if (dp != null) {
            intCheck(dp, 0, MAX);
            dp = dp + this.e + 1;
          }
          return format(this, dp, rm);
        };
        P4.toFormat = function(dp, rm, format2) {
          var str, x3 = this;
          if (format2 == null) {
            if (dp != null && rm && typeof rm == "object") {
              format2 = rm;
              rm = null;
            } else if (dp && typeof dp == "object") {
              format2 = dp;
              dp = rm = null;
            } else {
              format2 = FORMAT;
            }
          } else if (typeof format2 != "object") {
            throw Error(bignumberError + "Argument not an object: " + format2);
          }
          str = x3.toFixed(dp, rm);
          if (x3.c) {
            var i3, arr = str.split("."), g1 = +format2.groupSize, g22 = +format2.secondaryGroupSize, groupSeparator = format2.groupSeparator || "", intPart = arr[0], fractionPart = arr[1], isNeg = x3.s < 0, intDigits = isNeg ? intPart.slice(1) : intPart, len = intDigits.length;
            if (g22) {
              i3 = g1;
              g1 = g22;
              g22 = i3;
              len -= i3;
            }
            if (g1 > 0 && len > 0) {
              i3 = len % g1 || g1;
              intPart = intDigits.substr(0, i3);
              for (; i3 < len; i3 += g1) intPart += groupSeparator + intDigits.substr(i3, g1);
              if (g22 > 0) intPart += groupSeparator + intDigits.slice(i3);
              if (isNeg) intPart = "-" + intPart;
            }
            str = fractionPart ? intPart + (format2.decimalSeparator || "") + ((g22 = +format2.fractionGroupSize) ? fractionPart.replace(
              new RegExp("\\d{" + g22 + "}\\B", "g"),
              "$&" + (format2.fractionGroupSeparator || "")
            ) : fractionPart) : intPart;
          }
          return (format2.prefix || "") + str + (format2.suffix || "");
        };
        P4.toFraction = function(md) {
          var d4, d0, d1, d22, e2, exp, n2, n0, n1, q3, r2, s3, x3 = this, xc = x3.c;
          if (md != null) {
            n2 = new BigNumber2(md);
            if (!n2.isInteger() && (n2.c || n2.s !== 1) || n2.lt(ONE)) {
              throw Error(bignumberError + "Argument " + (n2.isInteger() ? "out of range: " : "not an integer: ") + valueOf(n2));
            }
          }
          if (!xc) return new BigNumber2(x3);
          d4 = new BigNumber2(ONE);
          n1 = d0 = new BigNumber2(ONE);
          d1 = n0 = new BigNumber2(ONE);
          s3 = coeffToString(xc);
          e2 = d4.e = s3.length - x3.e - 1;
          d4.c[0] = POWS_TEN[(exp = e2 % LOG_BASE) < 0 ? LOG_BASE + exp : exp];
          md = !md || n2.comparedTo(d4) > 0 ? e2 > 0 ? d4 : n1 : n2;
          exp = MAX_EXP;
          MAX_EXP = 1 / 0;
          n2 = new BigNumber2(s3);
          n0.c[0] = 0;
          for (; ; ) {
            q3 = div(n2, d4, 0, 1);
            d22 = d0.plus(q3.times(d1));
            if (d22.comparedTo(md) == 1) break;
            d0 = d1;
            d1 = d22;
            n1 = n0.plus(q3.times(d22 = n1));
            n0 = d22;
            d4 = n2.minus(q3.times(d22 = d4));
            n2 = d22;
          }
          d22 = div(md.minus(d0), d1, 0, 1);
          n0 = n0.plus(d22.times(n1));
          d0 = d0.plus(d22.times(d1));
          n0.s = n1.s = x3.s;
          e2 = e2 * 2;
          r2 = div(n1, d1, e2, ROUNDING_MODE).minus(x3).abs().comparedTo(
            div(n0, d0, e2, ROUNDING_MODE).minus(x3).abs()
          ) < 1 ? [n1, d1] : [n0, d0];
          MAX_EXP = exp;
          return r2;
        };
        P4.toNumber = function() {
          return +valueOf(this);
        };
        P4.toPrecision = function(sd, rm) {
          if (sd != null) intCheck(sd, 1, MAX);
          return format(this, sd, rm, 2);
        };
        P4.toString = function(b3) {
          var str, n2 = this, s3 = n2.s, e2 = n2.e;
          if (e2 === null) {
            if (s3) {
              str = "Infinity";
              if (s3 < 0) str = "-" + str;
            } else {
              str = "NaN";
            }
          } else {
            if (b3 == null) {
              str = e2 <= TO_EXP_NEG || e2 >= TO_EXP_POS ? toExponential(coeffToString(n2.c), e2) : toFixedPoint(coeffToString(n2.c), e2, "0");
            } else if (b3 === 10 && alphabetHasNormalDecimalDigits) {
              n2 = round2(new BigNumber2(n2), DECIMAL_PLACES + e2 + 1, ROUNDING_MODE);
              str = toFixedPoint(coeffToString(n2.c), n2.e, "0");
            } else {
              intCheck(b3, 2, ALPHABET.length, "Base");
              str = convertBase(toFixedPoint(coeffToString(n2.c), e2, "0"), 10, b3, s3, true);
            }
            if (s3 < 0 && n2.c[0]) str = "-" + str;
          }
          return str;
        };
        P4.valueOf = P4.toJSON = function() {
          return valueOf(this);
        };
        P4._isBigNumber = true;
        if (configObject != null) BigNumber2.set(configObject);
        return BigNumber2;
      }
      function bitFloor(n2) {
        var i3 = n2 | 0;
        return n2 > 0 || n2 === i3 ? i3 : i3 - 1;
      }
      function coeffToString(a3) {
        var s3, z2, i3 = 1, j2 = a3.length, r2 = a3[0] + "";
        for (; i3 < j2; ) {
          s3 = a3[i3++] + "";
          z2 = LOG_BASE - s3.length;
          for (; z2--; s3 = "0" + s3) ;
          r2 += s3;
        }
        for (j2 = r2.length; r2.charCodeAt(--j2) === 48; ) ;
        return r2.slice(0, j2 + 1 || 1);
      }
      function compare(x3, y5) {
        var a3, b3, xc = x3.c, yc = y5.c, i3 = x3.s, j2 = y5.s, k4 = x3.e, l6 = y5.e;
        if (!i3 || !j2) return null;
        a3 = xc && !xc[0];
        b3 = yc && !yc[0];
        if (a3 || b3) return a3 ? b3 ? 0 : -j2 : i3;
        if (i3 != j2) return i3;
        a3 = i3 < 0;
        b3 = k4 == l6;
        if (!xc || !yc) return b3 ? 0 : !xc ^ a3 ? 1 : -1;
        if (!b3) return k4 > l6 ^ a3 ? 1 : -1;
        j2 = (k4 = xc.length) < (l6 = yc.length) ? k4 : l6;
        for (i3 = 0; i3 < j2; i3++) if (xc[i3] != yc[i3]) return xc[i3] > yc[i3] ^ a3 ? 1 : -1;
        return k4 == l6 ? 0 : k4 > l6 ^ a3 ? 1 : -1;
      }
      function intCheck(n2, min, max, name) {
        if (n2 < min || n2 > max || n2 !== mathfloor(n2)) {
          throw Error(bignumberError + (name || "Argument") + (typeof n2 == "number" ? n2 < min || n2 > max ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(n2));
        }
      }
      function isOdd(n2) {
        var k4 = n2.c.length - 1;
        return bitFloor(n2.e / LOG_BASE) == k4 && n2.c[k4] % 2 != 0;
      }
      function toExponential(str, e2) {
        return (str.length > 1 ? str.charAt(0) + "." + str.slice(1) : str) + (e2 < 0 ? "e" : "e+") + e2;
      }
      function toFixedPoint(str, e2, z2) {
        var len, zs;
        if (e2 < 0) {
          for (zs = z2 + "."; ++e2; zs += z2) ;
          str = zs + str;
        } else {
          len = str.length;
          if (++e2 > len) {
            for (zs = z2, e2 -= len; --e2; zs += z2) ;
            str += zs;
          } else if (e2 < len) {
            str = str.slice(0, e2) + "." + str.slice(e2);
          }
        }
        return str;
      }
      BigNumber = clone();
      BigNumber["default"] = BigNumber.BigNumber = BigNumber;
      if (typeof define == "function" && define.amd) {
        define(function() {
          return BigNumber;
        });
      } else if (typeof module != "undefined" && module.exports) {
        module.exports = BigNumber;
      } else {
        if (!globalObject) {
          globalObject = typeof self != "undefined" && self ? self : window;
        }
        globalObject.BigNumber = BigNumber;
      }
    })(exports);
  }
});

// node_modules/json-bigint/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/json-bigint/lib/stringify.js"(exports, module) {
    var BigNumber = require_bignumber();
    var JSON2 = module.exports;
    (function() {
      "use strict";
      function f6(n2) {
        return n2 < 10 ? "0" + n2 : n2;
      }
      var cx = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g, escapable = /[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g, gap, indent, meta = {
        // table of character substitutions
        "\b": "\\b",
        "	": "\\t",
        "\n": "\\n",
        "\f": "\\f",
        "\r": "\\r",
        '"': '\\"',
        "\\": "\\\\"
      }, rep;
      function quote(string) {
        escapable.lastIndex = 0;
        return escapable.test(string) ? '"' + string.replace(escapable, function(a3) {
          var c3 = meta[a3];
          return typeof c3 === "string" ? c3 : "\\u" + ("0000" + a3.charCodeAt(0).toString(16)).slice(-4);
        }) + '"' : '"' + string + '"';
      }
      function str(key, holder) {
        var i3, k4, v2, length, mind = gap, partial, value = holder[key], isBigNumber = value != null && (value instanceof BigNumber || BigNumber.isBigNumber(value));
        if (value && typeof value === "object" && typeof value.toJSON === "function") {
          value = value.toJSON(key);
        }
        if (typeof rep === "function") {
          value = rep.call(holder, key, value);
        }
        switch (typeof value) {
          case "string":
            if (isBigNumber) {
              return value;
            } else {
              return quote(value);
            }
          case "number":
            return isFinite(value) ? String(value) : "null";
          case "boolean":
          case "null":
          case "bigint":
            return String(value);
          // If the type is 'object', we might be dealing with an object or an array or
          // null.
          case "object":
            if (!value) {
              return "null";
            }
            gap += indent;
            partial = [];
            if (Object.prototype.toString.apply(value) === "[object Array]") {
              length = value.length;
              for (i3 = 0; i3 < length; i3 += 1) {
                partial[i3] = str(i3, value) || "null";
              }
              v2 = partial.length === 0 ? "[]" : gap ? "[\n" + gap + partial.join(",\n" + gap) + "\n" + mind + "]" : "[" + partial.join(",") + "]";
              gap = mind;
              return v2;
            }
            if (rep && typeof rep === "object") {
              length = rep.length;
              for (i3 = 0; i3 < length; i3 += 1) {
                if (typeof rep[i3] === "string") {
                  k4 = rep[i3];
                  v2 = str(k4, value);
                  if (v2) {
                    partial.push(quote(k4) + (gap ? ": " : ":") + v2);
                  }
                }
              }
            } else {
              Object.keys(value).forEach(function(k5) {
                var v3 = str(k5, value);
                if (v3) {
                  partial.push(quote(k5) + (gap ? ": " : ":") + v3);
                }
              });
            }
            v2 = partial.length === 0 ? "{}" : gap ? "{\n" + gap + partial.join(",\n" + gap) + "\n" + mind + "}" : "{" + partial.join(",") + "}";
            gap = mind;
            return v2;
        }
      }
      if (typeof JSON2.stringify !== "function") {
        JSON2.stringify = function(value, replacer, space) {
          var i3;
          gap = "";
          indent = "";
          if (typeof space === "number") {
            for (i3 = 0; i3 < space; i3 += 1) {
              indent += " ";
            }
          } else if (typeof space === "string") {
            indent = space;
          }
          rep = replacer;
          if (replacer && typeof replacer !== "function" && (typeof replacer !== "object" || typeof replacer.length !== "number")) {
            throw new Error("JSON.stringify");
          }
          return str("", { "": value });
        };
      }
    })();
  }
});

// node_modules/json-bigint/lib/parse.js
var require_parse = __commonJS({
  "node_modules/json-bigint/lib/parse.js"(exports, module) {
    var BigNumber = null;
    var suspectProtoRx = /(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])/;
    var suspectConstructorRx = /(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)/;
    var json_parse = function(options) {
      "use strict";
      var _options = {
        strict: false,
        // not being strict means do not generate syntax errors for "duplicate key"
        storeAsString: false,
        // toggles whether the values should be stored as BigNumber (default) or a string
        alwaysParseAsBig: false,
        // toggles whether all numbers should be Big
        useNativeBigInt: false,
        // toggles whether to use native BigInt instead of bignumber.js
        protoAction: "error",
        constructorAction: "error"
      };
      if (options !== void 0 && options !== null) {
        if (options.strict === true) {
          _options.strict = true;
        }
        if (options.storeAsString === true) {
          _options.storeAsString = true;
        }
        _options.alwaysParseAsBig = options.alwaysParseAsBig === true ? options.alwaysParseAsBig : false;
        _options.useNativeBigInt = options.useNativeBigInt === true ? options.useNativeBigInt : false;
        if (typeof options.constructorAction !== "undefined") {
          if (options.constructorAction === "error" || options.constructorAction === "ignore" || options.constructorAction === "preserve") {
            _options.constructorAction = options.constructorAction;
          } else {
            throw new Error(
              `Incorrect value for constructorAction option, must be "error", "ignore" or undefined but passed ${options.constructorAction}`
            );
          }
        }
        if (typeof options.protoAction !== "undefined") {
          if (options.protoAction === "error" || options.protoAction === "ignore" || options.protoAction === "preserve") {
            _options.protoAction = options.protoAction;
          } else {
            throw new Error(
              `Incorrect value for protoAction option, must be "error", "ignore" or undefined but passed ${options.protoAction}`
            );
          }
        }
      }
      var at, ch, escapee = {
        '"': '"',
        "\\": "\\",
        "/": "/",
        b: "\b",
        f: "\f",
        n: "\n",
        r: "\r",
        t: "	"
      }, text, error = function(m3) {
        throw {
          name: "SyntaxError",
          message: m3,
          at,
          text
        };
      }, next = function(c3) {
        if (c3 && c3 !== ch) {
          error("Expected '" + c3 + "' instead of '" + ch + "'");
        }
        ch = text.charAt(at);
        at += 1;
        return ch;
      }, number = function() {
        var number2, string2 = "";
        if (ch === "-") {
          string2 = "-";
          next("-");
        }
        while (ch >= "0" && ch <= "9") {
          string2 += ch;
          next();
        }
        if (ch === ".") {
          string2 += ".";
          while (next() && ch >= "0" && ch <= "9") {
            string2 += ch;
          }
        }
        if (ch === "e" || ch === "E") {
          string2 += ch;
          next();
          if (ch === "-" || ch === "+") {
            string2 += ch;
            next();
          }
          while (ch >= "0" && ch <= "9") {
            string2 += ch;
            next();
          }
        }
        number2 = +string2;
        if (!isFinite(number2)) {
          error("Bad number");
        } else {
          if (BigNumber == null) BigNumber = require_bignumber();
          if (string2.length > 15)
            return _options.storeAsString ? string2 : _options.useNativeBigInt ? BigInt(string2) : new BigNumber(string2);
          else
            return !_options.alwaysParseAsBig ? number2 : _options.useNativeBigInt ? BigInt(number2) : new BigNumber(number2);
        }
      }, string = function() {
        var hex, i3, string2 = "", uffff;
        if (ch === '"') {
          var startAt = at;
          while (next()) {
            if (ch === '"') {
              if (at - 1 > startAt) string2 += text.substring(startAt, at - 1);
              next();
              return string2;
            }
            if (ch === "\\") {
              if (at - 1 > startAt) string2 += text.substring(startAt, at - 1);
              next();
              if (ch === "u") {
                uffff = 0;
                for (i3 = 0; i3 < 4; i3 += 1) {
                  hex = parseInt(next(), 16);
                  if (!isFinite(hex)) {
                    break;
                  }
                  uffff = uffff * 16 + hex;
                }
                string2 += String.fromCharCode(uffff);
              } else if (typeof escapee[ch] === "string") {
                string2 += escapee[ch];
              } else {
                break;
              }
              startAt = at;
            }
          }
        }
        error("Bad string");
      }, white = function() {
        while (ch && ch <= " ") {
          next();
        }
      }, word = function() {
        switch (ch) {
          case "t":
            next("t");
            next("r");
            next("u");
            next("e");
            return true;
          case "f":
            next("f");
            next("a");
            next("l");
            next("s");
            next("e");
            return false;
          case "n":
            next("n");
            next("u");
            next("l");
            next("l");
            return null;
        }
        error("Unexpected '" + ch + "'");
      }, value, array = function() {
        var array2 = [];
        if (ch === "[") {
          next("[");
          white();
          if (ch === "]") {
            next("]");
            return array2;
          }
          while (ch) {
            array2.push(value());
            white();
            if (ch === "]") {
              next("]");
              return array2;
            }
            next(",");
            white();
          }
        }
        error("Bad array");
      }, object = function() {
        var key, object2 = /* @__PURE__ */ Object.create(null);
        if (ch === "{") {
          next("{");
          white();
          if (ch === "}") {
            next("}");
            return object2;
          }
          while (ch) {
            key = string();
            white();
            next(":");
            if (_options.strict === true && Object.hasOwnProperty.call(object2, key)) {
              error('Duplicate key "' + key + '"');
            }
            if (suspectProtoRx.test(key) === true) {
              if (_options.protoAction === "error") {
                error("Object contains forbidden prototype property");
              } else if (_options.protoAction === "ignore") {
                value();
              } else {
                object2[key] = value();
              }
            } else if (suspectConstructorRx.test(key) === true) {
              if (_options.constructorAction === "error") {
                error("Object contains forbidden constructor property");
              } else if (_options.constructorAction === "ignore") {
                value();
              } else {
                object2[key] = value();
              }
            } else {
              object2[key] = value();
            }
            white();
            if (ch === "}") {
              next("}");
              return object2;
            }
            next(",");
            white();
          }
        }
        error("Bad object");
      };
      value = function() {
        white();
        switch (ch) {
          case "{":
            return object();
          case "[":
            return array();
          case '"':
            return string();
          case "-":
            return number();
          default:
            return ch >= "0" && ch <= "9" ? number() : word();
        }
      };
      return function(source, reviver) {
        var result;
        text = source + "";
        at = 0;
        ch = " ";
        result = value();
        white();
        if (ch) {
          error("Syntax error");
        }
        return typeof reviver === "function" ? (function walk(holder, key) {
          var k4, v2, value2 = holder[key];
          if (value2 && typeof value2 === "object") {
            Object.keys(value2).forEach(function(k5) {
              v2 = walk(value2, k5);
              if (v2 !== void 0) {
                value2[k5] = v2;
              } else {
                delete value2[k5];
              }
            });
          }
          return reviver.call(holder, key, value2);
        })({ "": result }, "") : result;
      };
    };
    module.exports = json_parse;
  }
});

// node_modules/json-bigint/index.js
var require_json_bigint = __commonJS({
  "node_modules/json-bigint/index.js"(exports, module) {
    var json_stringify = require_stringify().stringify;
    var json_parse = require_parse();
    module.exports = function(options) {
      return {
        parse: json_parse(options),
        stringify: json_stringify
      };
    };
    module.exports.parse = json_parse();
    module.exports.stringify = json_stringify;
  }
});

// node_modules/minimalistic-assert/index.js
var require_minimalistic_assert = __commonJS({
  "node_modules/minimalistic-assert/index.js"(exports, module) {
    module.exports = assert2;
    function assert2(val, msg) {
      if (!val)
        throw new Error(msg || "Assertion failed");
    }
    assert2.equal = function assertEqual(l6, r2, msg) {
      if (l6 != r2)
        throw new Error(msg || "Assertion failed: " + l6 + " != " + r2);
    };
  }
});

// node_modules/inherits/inherits_browser.js
var require_inherits_browser = __commonJS({
  "node_modules/inherits/inherits_browser.js"(exports, module) {
    if (typeof Object.create === "function") {
      module.exports = function inherits(ctor, superCtor) {
        if (superCtor) {
          ctor.super_ = superCtor;
          ctor.prototype = Object.create(superCtor.prototype, {
            constructor: {
              value: ctor,
              enumerable: false,
              writable: true,
              configurable: true
            }
          });
        }
      };
    } else {
      module.exports = function inherits(ctor, superCtor) {
        if (superCtor) {
          ctor.super_ = superCtor;
          var TempCtor = function() {
          };
          TempCtor.prototype = superCtor.prototype;
          ctor.prototype = new TempCtor();
          ctor.prototype.constructor = ctor;
        }
      };
    }
  }
});

// node_modules/hash.js/lib/hash/utils.js
var require_utils2 = __commonJS({
  "node_modules/hash.js/lib/hash/utils.js"(exports) {
    "use strict";
    var assert2 = require_minimalistic_assert();
    var inherits = require_inherits_browser();
    exports.inherits = inherits;
    function isSurrogatePair(msg, i3) {
      if ((msg.charCodeAt(i3) & 64512) !== 55296) {
        return false;
      }
      if (i3 < 0 || i3 + 1 >= msg.length) {
        return false;
      }
      return (msg.charCodeAt(i3 + 1) & 64512) === 56320;
    }
    function toArray(msg, enc) {
      if (Array.isArray(msg))
        return msg.slice();
      if (!msg)
        return [];
      var res = [];
      if (typeof msg === "string") {
        if (!enc) {
          var p5 = 0;
          for (var i3 = 0; i3 < msg.length; i3++) {
            var c3 = msg.charCodeAt(i3);
            if (c3 < 128) {
              res[p5++] = c3;
            } else if (c3 < 2048) {
              res[p5++] = c3 >> 6 | 192;
              res[p5++] = c3 & 63 | 128;
            } else if (isSurrogatePair(msg, i3)) {
              c3 = 65536 + ((c3 & 1023) << 10) + (msg.charCodeAt(++i3) & 1023);
              res[p5++] = c3 >> 18 | 240;
              res[p5++] = c3 >> 12 & 63 | 128;
              res[p5++] = c3 >> 6 & 63 | 128;
              res[p5++] = c3 & 63 | 128;
            } else {
              res[p5++] = c3 >> 12 | 224;
              res[p5++] = c3 >> 6 & 63 | 128;
              res[p5++] = c3 & 63 | 128;
            }
          }
        } else if (enc === "hex") {
          msg = msg.replace(/[^a-z0-9]+/ig, "");
          if (msg.length % 2 !== 0)
            msg = "0" + msg;
          for (i3 = 0; i3 < msg.length; i3 += 2)
            res.push(parseInt(msg[i3] + msg[i3 + 1], 16));
        }
      } else {
        for (i3 = 0; i3 < msg.length; i3++)
          res[i3] = msg[i3] | 0;
      }
      return res;
    }
    exports.toArray = toArray;
    function toHex(msg) {
      var res = "";
      for (var i3 = 0; i3 < msg.length; i3++)
        res += zero22(msg[i3].toString(16));
      return res;
    }
    exports.toHex = toHex;
    function htonl(w2) {
      var res = w2 >>> 24 | w2 >>> 8 & 65280 | w2 << 8 & 16711680 | (w2 & 255) << 24;
      return res >>> 0;
    }
    exports.htonl = htonl;
    function toHex32(msg, endian) {
      var res = "";
      for (var i3 = 0; i3 < msg.length; i3++) {
        var w2 = msg[i3];
        if (endian === "little")
          w2 = htonl(w2);
        res += zero8(w2.toString(16));
      }
      return res;
    }
    exports.toHex32 = toHex32;
    function zero22(word) {
      if (word.length === 1)
        return "0" + word;
      else
        return word;
    }
    exports.zero2 = zero22;
    function zero8(word) {
      if (word.length === 7)
        return "0" + word;
      else if (word.length === 6)
        return "00" + word;
      else if (word.length === 5)
        return "000" + word;
      else if (word.length === 4)
        return "0000" + word;
      else if (word.length === 3)
        return "00000" + word;
      else if (word.length === 2)
        return "000000" + word;
      else if (word.length === 1)
        return "0000000" + word;
      else
        return word;
    }
    exports.zero8 = zero8;
    function join32(msg, start, end, endian) {
      var len = end - start;
      assert2(len % 4 === 0);
      var res = new Array(len / 4);
      for (var i3 = 0, k4 = start; i3 < res.length; i3++, k4 += 4) {
        var w2;
        if (endian === "big")
          w2 = msg[k4] << 24 | msg[k4 + 1] << 16 | msg[k4 + 2] << 8 | msg[k4 + 3];
        else
          w2 = msg[k4 + 3] << 24 | msg[k4 + 2] << 16 | msg[k4 + 1] << 8 | msg[k4];
        res[i3] = w2 >>> 0;
      }
      return res;
    }
    exports.join32 = join32;
    function split32(msg, endian) {
      var res = new Array(msg.length * 4);
      for (var i3 = 0, k4 = 0; i3 < msg.length; i3++, k4 += 4) {
        var m3 = msg[i3];
        if (endian === "big") {
          res[k4] = m3 >>> 24;
          res[k4 + 1] = m3 >>> 16 & 255;
          res[k4 + 2] = m3 >>> 8 & 255;
          res[k4 + 3] = m3 & 255;
        } else {
          res[k4 + 3] = m3 >>> 24;
          res[k4 + 2] = m3 >>> 16 & 255;
          res[k4 + 1] = m3 >>> 8 & 255;
          res[k4] = m3 & 255;
        }
      }
      return res;
    }
    exports.split32 = split32;
    function rotr32(w2, b3) {
      return w2 >>> b3 | w2 << 32 - b3;
    }
    exports.rotr32 = rotr32;
    function rotl32(w2, b3) {
      return w2 << b3 | w2 >>> 32 - b3;
    }
    exports.rotl32 = rotl32;
    function sum32(a3, b3) {
      return a3 + b3 >>> 0;
    }
    exports.sum32 = sum32;
    function sum32_3(a3, b3, c3) {
      return a3 + b3 + c3 >>> 0;
    }
    exports.sum32_3 = sum32_3;
    function sum32_4(a3, b3, c3, d4) {
      return a3 + b3 + c3 + d4 >>> 0;
    }
    exports.sum32_4 = sum32_4;
    function sum32_5(a3, b3, c3, d4, e2) {
      return a3 + b3 + c3 + d4 + e2 >>> 0;
    }
    exports.sum32_5 = sum32_5;
    function sum64(buf, pos, ah, al) {
      var bh = buf[pos];
      var bl = buf[pos + 1];
      var lo = al + bl >>> 0;
      var hi = (lo < al ? 1 : 0) + ah + bh;
      buf[pos] = hi >>> 0;
      buf[pos + 1] = lo;
    }
    exports.sum64 = sum64;
    function sum64_hi(ah, al, bh, bl) {
      var lo = al + bl >>> 0;
      var hi = (lo < al ? 1 : 0) + ah + bh;
      return hi >>> 0;
    }
    exports.sum64_hi = sum64_hi;
    function sum64_lo(ah, al, bh, bl) {
      var lo = al + bl;
      return lo >>> 0;
    }
    exports.sum64_lo = sum64_lo;
    function sum64_4_hi(ah, al, bh, bl, ch, cl, dh, dl) {
      var carry = 0;
      var lo = al;
      lo = lo + bl >>> 0;
      carry += lo < al ? 1 : 0;
      lo = lo + cl >>> 0;
      carry += lo < cl ? 1 : 0;
      lo = lo + dl >>> 0;
      carry += lo < dl ? 1 : 0;
      var hi = ah + bh + ch + dh + carry;
      return hi >>> 0;
    }
    exports.sum64_4_hi = sum64_4_hi;
    function sum64_4_lo(ah, al, bh, bl, ch, cl, dh, dl) {
      var lo = al + bl + cl + dl;
      return lo >>> 0;
    }
    exports.sum64_4_lo = sum64_4_lo;
    function sum64_5_hi(ah, al, bh, bl, ch, cl, dh, dl, eh, el2) {
      var carry = 0;
      var lo = al;
      lo = lo + bl >>> 0;
      carry += lo < al ? 1 : 0;
      lo = lo + cl >>> 0;
      carry += lo < cl ? 1 : 0;
      lo = lo + dl >>> 0;
      carry += lo < dl ? 1 : 0;
      lo = lo + el2 >>> 0;
      carry += lo < el2 ? 1 : 0;
      var hi = ah + bh + ch + dh + eh + carry;
      return hi >>> 0;
    }
    exports.sum64_5_hi = sum64_5_hi;
    function sum64_5_lo(ah, al, bh, bl, ch, cl, dh, dl, eh, el2) {
      var lo = al + bl + cl + dl + el2;
      return lo >>> 0;
    }
    exports.sum64_5_lo = sum64_5_lo;
    function rotr64_hi(ah, al, num) {
      var r2 = al << 32 - num | ah >>> num;
      return r2 >>> 0;
    }
    exports.rotr64_hi = rotr64_hi;
    function rotr64_lo(ah, al, num) {
      var r2 = ah << 32 - num | al >>> num;
      return r2 >>> 0;
    }
    exports.rotr64_lo = rotr64_lo;
    function shr64_hi(ah, al, num) {
      return ah >>> num;
    }
    exports.shr64_hi = shr64_hi;
    function shr64_lo(ah, al, num) {
      var r2 = ah << 32 - num | al >>> num;
      return r2 >>> 0;
    }
    exports.shr64_lo = shr64_lo;
  }
});

// node_modules/hash.js/lib/hash/common.js
var require_common = __commonJS({
  "node_modules/hash.js/lib/hash/common.js"(exports) {
    "use strict";
    var utils = require_utils2();
    var assert2 = require_minimalistic_assert();
    function BlockHash() {
      this.pending = null;
      this.pendingTotal = 0;
      this.blockSize = this.constructor.blockSize;
      this.outSize = this.constructor.outSize;
      this.hmacStrength = this.constructor.hmacStrength;
      this.padLength = this.constructor.padLength / 8;
      this.endian = "big";
      this._delta8 = this.blockSize / 8;
      this._delta32 = this.blockSize / 32;
    }
    exports.BlockHash = BlockHash;
    BlockHash.prototype.update = function update(msg, enc) {
      msg = utils.toArray(msg, enc);
      if (!this.pending)
        this.pending = msg;
      else
        this.pending = this.pending.concat(msg);
      this.pendingTotal += msg.length;
      if (this.pending.length >= this._delta8) {
        msg = this.pending;
        var r2 = msg.length % this._delta8;
        this.pending = msg.slice(msg.length - r2, msg.length);
        if (this.pending.length === 0)
          this.pending = null;
        msg = utils.join32(msg, 0, msg.length - r2, this.endian);
        for (var i3 = 0; i3 < msg.length; i3 += this._delta32)
          this._update(msg, i3, i3 + this._delta32);
      }
      return this;
    };
    BlockHash.prototype.digest = function digest(enc) {
      this.update(this._pad());
      assert2(this.pending === null);
      return this._digest(enc);
    };
    BlockHash.prototype._pad = function pad() {
      var len = this.pendingTotal;
      var bytes = this._delta8;
      var k4 = bytes - (len + this.padLength) % bytes;
      var res = new Array(k4 + this.padLength);
      res[0] = 128;
      for (var i3 = 1; i3 < k4; i3++)
        res[i3] = 0;
      len <<= 3;
      if (this.endian === "big") {
        for (var t3 = 8; t3 < this.padLength; t3++)
          res[i3++] = 0;
        res[i3++] = 0;
        res[i3++] = 0;
        res[i3++] = 0;
        res[i3++] = 0;
        res[i3++] = len >>> 24 & 255;
        res[i3++] = len >>> 16 & 255;
        res[i3++] = len >>> 8 & 255;
        res[i3++] = len & 255;
      } else {
        res[i3++] = len & 255;
        res[i3++] = len >>> 8 & 255;
        res[i3++] = len >>> 16 & 255;
        res[i3++] = len >>> 24 & 255;
        res[i3++] = 0;
        res[i3++] = 0;
        res[i3++] = 0;
        res[i3++] = 0;
        for (t3 = 8; t3 < this.padLength; t3++)
          res[i3++] = 0;
      }
      return res;
    };
  }
});

// node_modules/hash.js/lib/hash/sha/common.js
var require_common2 = __commonJS({
  "node_modules/hash.js/lib/hash/sha/common.js"(exports) {
    "use strict";
    var utils = require_utils2();
    var rotr32 = utils.rotr32;
    function ft_1(s3, x3, y5, z2) {
      if (s3 === 0)
        return ch32(x3, y5, z2);
      if (s3 === 1 || s3 === 3)
        return p32(x3, y5, z2);
      if (s3 === 2)
        return maj32(x3, y5, z2);
    }
    exports.ft_1 = ft_1;
    function ch32(x3, y5, z2) {
      return x3 & y5 ^ ~x3 & z2;
    }
    exports.ch32 = ch32;
    function maj32(x3, y5, z2) {
      return x3 & y5 ^ x3 & z2 ^ y5 & z2;
    }
    exports.maj32 = maj32;
    function p32(x3, y5, z2) {
      return x3 ^ y5 ^ z2;
    }
    exports.p32 = p32;
    function s0_256(x3) {
      return rotr32(x3, 2) ^ rotr32(x3, 13) ^ rotr32(x3, 22);
    }
    exports.s0_256 = s0_256;
    function s1_256(x3) {
      return rotr32(x3, 6) ^ rotr32(x3, 11) ^ rotr32(x3, 25);
    }
    exports.s1_256 = s1_256;
    function g0_256(x3) {
      return rotr32(x3, 7) ^ rotr32(x3, 18) ^ x3 >>> 3;
    }
    exports.g0_256 = g0_256;
    function g1_256(x3) {
      return rotr32(x3, 17) ^ rotr32(x3, 19) ^ x3 >>> 10;
    }
    exports.g1_256 = g1_256;
  }
});

// node_modules/hash.js/lib/hash/sha/1.js
var require__ = __commonJS({
  "node_modules/hash.js/lib/hash/sha/1.js"(exports, module) {
    "use strict";
    var utils = require_utils2();
    var common = require_common();
    var shaCommon = require_common2();
    var rotl32 = utils.rotl32;
    var sum32 = utils.sum32;
    var sum32_5 = utils.sum32_5;
    var ft_1 = shaCommon.ft_1;
    var BlockHash = common.BlockHash;
    var sha1_K = [
      1518500249,
      1859775393,
      2400959708,
      3395469782
    ];
    function SHA1() {
      if (!(this instanceof SHA1))
        return new SHA1();
      BlockHash.call(this);
      this.h = [
        1732584193,
        4023233417,
        2562383102,
        271733878,
        3285377520
      ];
      this.W = new Array(80);
    }
    utils.inherits(SHA1, BlockHash);
    module.exports = SHA1;
    SHA1.blockSize = 512;
    SHA1.outSize = 160;
    SHA1.hmacStrength = 80;
    SHA1.padLength = 64;
    SHA1.prototype._update = function _update(msg, start) {
      var W3 = this.W;
      for (var i3 = 0; i3 < 16; i3++)
        W3[i3] = msg[start + i3];
      for (; i3 < W3.length; i3++)
        W3[i3] = rotl32(W3[i3 - 3] ^ W3[i3 - 8] ^ W3[i3 - 14] ^ W3[i3 - 16], 1);
      var a3 = this.h[0];
      var b3 = this.h[1];
      var c3 = this.h[2];
      var d4 = this.h[3];
      var e2 = this.h[4];
      for (i3 = 0; i3 < W3.length; i3++) {
        var s3 = ~~(i3 / 20);
        var t3 = sum32_5(rotl32(a3, 5), ft_1(s3, b3, c3, d4), e2, W3[i3], sha1_K[s3]);
        e2 = d4;
        d4 = c3;
        c3 = rotl32(b3, 30);
        b3 = a3;
        a3 = t3;
      }
      this.h[0] = sum32(this.h[0], a3);
      this.h[1] = sum32(this.h[1], b3);
      this.h[2] = sum32(this.h[2], c3);
      this.h[3] = sum32(this.h[3], d4);
      this.h[4] = sum32(this.h[4], e2);
    };
    SHA1.prototype._digest = function digest(enc) {
      if (enc === "hex")
        return utils.toHex32(this.h, "big");
      else
        return utils.split32(this.h, "big");
    };
  }
});

// node_modules/hash.js/lib/hash/sha/256.js
var require__2 = __commonJS({
  "node_modules/hash.js/lib/hash/sha/256.js"(exports, module) {
    "use strict";
    var utils = require_utils2();
    var common = require_common();
    var shaCommon = require_common2();
    var assert2 = require_minimalistic_assert();
    var sum32 = utils.sum32;
    var sum32_4 = utils.sum32_4;
    var sum32_5 = utils.sum32_5;
    var ch32 = shaCommon.ch32;
    var maj32 = shaCommon.maj32;
    var s0_256 = shaCommon.s0_256;
    var s1_256 = shaCommon.s1_256;
    var g0_256 = shaCommon.g0_256;
    var g1_256 = shaCommon.g1_256;
    var BlockHash = common.BlockHash;
    var sha256_K = [
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ];
    function SHA256() {
      if (!(this instanceof SHA256))
        return new SHA256();
      BlockHash.call(this);
      this.h = [
        1779033703,
        3144134277,
        1013904242,
        2773480762,
        1359893119,
        2600822924,
        528734635,
        1541459225
      ];
      this.k = sha256_K;
      this.W = new Array(64);
    }
    utils.inherits(SHA256, BlockHash);
    module.exports = SHA256;
    SHA256.blockSize = 512;
    SHA256.outSize = 256;
    SHA256.hmacStrength = 192;
    SHA256.padLength = 64;
    SHA256.prototype._update = function _update(msg, start) {
      var W3 = this.W;
      for (var i3 = 0; i3 < 16; i3++)
        W3[i3] = msg[start + i3];
      for (; i3 < W3.length; i3++)
        W3[i3] = sum32_4(g1_256(W3[i3 - 2]), W3[i3 - 7], g0_256(W3[i3 - 15]), W3[i3 - 16]);
      var a3 = this.h[0];
      var b3 = this.h[1];
      var c3 = this.h[2];
      var d4 = this.h[3];
      var e2 = this.h[4];
      var f6 = this.h[5];
      var g3 = this.h[6];
      var h5 = this.h[7];
      assert2(this.k.length === W3.length);
      for (i3 = 0; i3 < W3.length; i3++) {
        var T1 = sum32_5(h5, s1_256(e2), ch32(e2, f6, g3), this.k[i3], W3[i3]);
        var T2 = sum32(s0_256(a3), maj32(a3, b3, c3));
        h5 = g3;
        g3 = f6;
        f6 = e2;
        e2 = sum32(d4, T1);
        d4 = c3;
        c3 = b3;
        b3 = a3;
        a3 = sum32(T1, T2);
      }
      this.h[0] = sum32(this.h[0], a3);
      this.h[1] = sum32(this.h[1], b3);
      this.h[2] = sum32(this.h[2], c3);
      this.h[3] = sum32(this.h[3], d4);
      this.h[4] = sum32(this.h[4], e2);
      this.h[5] = sum32(this.h[5], f6);
      this.h[6] = sum32(this.h[6], g3);
      this.h[7] = sum32(this.h[7], h5);
    };
    SHA256.prototype._digest = function digest(enc) {
      if (enc === "hex")
        return utils.toHex32(this.h, "big");
      else
        return utils.split32(this.h, "big");
    };
  }
});

// node_modules/hash.js/lib/hash/sha/224.js
var require__3 = __commonJS({
  "node_modules/hash.js/lib/hash/sha/224.js"(exports, module) {
    "use strict";
    var utils = require_utils2();
    var SHA256 = require__2();
    function SHA224() {
      if (!(this instanceof SHA224))
        return new SHA224();
      SHA256.call(this);
      this.h = [
        3238371032,
        914150663,
        812702999,
        4144912697,
        4290775857,
        1750603025,
        1694076839,
        3204075428
      ];
    }
    utils.inherits(SHA224, SHA256);
    module.exports = SHA224;
    SHA224.blockSize = 512;
    SHA224.outSize = 224;
    SHA224.hmacStrength = 192;
    SHA224.padLength = 64;
    SHA224.prototype._digest = function digest(enc) {
      if (enc === "hex")
        return utils.toHex32(this.h.slice(0, 7), "big");
      else
        return utils.split32(this.h.slice(0, 7), "big");
    };
  }
});

// node_modules/hash.js/lib/hash/sha/512.js
var require__4 = __commonJS({
  "node_modules/hash.js/lib/hash/sha/512.js"(exports, module) {
    "use strict";
    var utils = require_utils2();
    var common = require_common();
    var assert2 = require_minimalistic_assert();
    var rotr64_hi = utils.rotr64_hi;
    var rotr64_lo = utils.rotr64_lo;
    var shr64_hi = utils.shr64_hi;
    var shr64_lo = utils.shr64_lo;
    var sum64 = utils.sum64;
    var sum64_hi = utils.sum64_hi;
    var sum64_lo = utils.sum64_lo;
    var sum64_4_hi = utils.sum64_4_hi;
    var sum64_4_lo = utils.sum64_4_lo;
    var sum64_5_hi = utils.sum64_5_hi;
    var sum64_5_lo = utils.sum64_5_lo;
    var BlockHash = common.BlockHash;
    var sha512_K = [
      1116352408,
      3609767458,
      1899447441,
      602891725,
      3049323471,
      3964484399,
      3921009573,
      2173295548,
      961987163,
      4081628472,
      1508970993,
      3053834265,
      2453635748,
      2937671579,
      2870763221,
      3664609560,
      3624381080,
      2734883394,
      310598401,
      1164996542,
      607225278,
      1323610764,
      1426881987,
      3590304994,
      1925078388,
      4068182383,
      2162078206,
      991336113,
      2614888103,
      633803317,
      3248222580,
      3479774868,
      3835390401,
      2666613458,
      4022224774,
      944711139,
      264347078,
      2341262773,
      604807628,
      2007800933,
      770255983,
      1495990901,
      1249150122,
      1856431235,
      1555081692,
      3175218132,
      1996064986,
      2198950837,
      2554220882,
      3999719339,
      2821834349,
      766784016,
      2952996808,
      2566594879,
      3210313671,
      3203337956,
      3336571891,
      1034457026,
      3584528711,
      2466948901,
      113926993,
      3758326383,
      338241895,
      168717936,
      666307205,
      1188179964,
      773529912,
      1546045734,
      1294757372,
      1522805485,
      1396182291,
      2643833823,
      1695183700,
      2343527390,
      1986661051,
      1014477480,
      2177026350,
      1206759142,
      2456956037,
      344077627,
      2730485921,
      1290863460,
      2820302411,
      3158454273,
      3259730800,
      3505952657,
      3345764771,
      106217008,
      3516065817,
      3606008344,
      3600352804,
      1432725776,
      4094571909,
      1467031594,
      275423344,
      851169720,
      430227734,
      3100823752,
      506948616,
      1363258195,
      659060556,
      3750685593,
      883997877,
      3785050280,
      958139571,
      3318307427,
      1322822218,
      3812723403,
      1537002063,
      2003034995,
      1747873779,
      3602036899,
      1955562222,
      1575990012,
      2024104815,
      1125592928,
      2227730452,
      2716904306,
      2361852424,
      442776044,
      2428436474,
      593698344,
      2756734187,
      3733110249,
      3204031479,
      2999351573,
      3329325298,
      3815920427,
      3391569614,
      3928383900,
      3515267271,
      566280711,
      3940187606,
      3454069534,
      4118630271,
      4000239992,
      116418474,
      1914138554,
      174292421,
      2731055270,
      289380356,
      3203993006,
      460393269,
      320620315,
      685471733,
      587496836,
      852142971,
      1086792851,
      1017036298,
      365543100,
      1126000580,
      2618297676,
      1288033470,
      3409855158,
      1501505948,
      4234509866,
      1607167915,
      987167468,
      1816402316,
      1246189591
    ];
    function SHA512() {
      if (!(this instanceof SHA512))
        return new SHA512();
      BlockHash.call(this);
      this.h = [
        1779033703,
        4089235720,
        3144134277,
        2227873595,
        1013904242,
        4271175723,
        2773480762,
        1595750129,
        1359893119,
        2917565137,
        2600822924,
        725511199,
        528734635,
        4215389547,
        1541459225,
        327033209
      ];
      this.k = sha512_K;
      this.W = new Array(160);
    }
    utils.inherits(SHA512, BlockHash);
    module.exports = SHA512;
    SHA512.blockSize = 1024;
    SHA512.outSize = 512;
    SHA512.hmacStrength = 192;
    SHA512.padLength = 128;
    SHA512.prototype._prepareBlock = function _prepareBlock(msg, start) {
      var W3 = this.W;
      for (var i3 = 0; i3 < 32; i3++)
        W3[i3] = msg[start + i3];
      for (; i3 < W3.length; i3 += 2) {
        var c0_hi = g1_512_hi(W3[i3 - 4], W3[i3 - 3]);
        var c0_lo = g1_512_lo(W3[i3 - 4], W3[i3 - 3]);
        var c1_hi = W3[i3 - 14];
        var c1_lo = W3[i3 - 13];
        var c2_hi = g0_512_hi(W3[i3 - 30], W3[i3 - 29]);
        var c2_lo = g0_512_lo(W3[i3 - 30], W3[i3 - 29]);
        var c3_hi = W3[i3 - 32];
        var c3_lo = W3[i3 - 31];
        W3[i3] = sum64_4_hi(
          c0_hi,
          c0_lo,
          c1_hi,
          c1_lo,
          c2_hi,
          c2_lo,
          c3_hi,
          c3_lo
        );
        W3[i3 + 1] = sum64_4_lo(
          c0_hi,
          c0_lo,
          c1_hi,
          c1_lo,
          c2_hi,
          c2_lo,
          c3_hi,
          c3_lo
        );
      }
    };
    SHA512.prototype._update = function _update(msg, start) {
      this._prepareBlock(msg, start);
      var W3 = this.W;
      var ah = this.h[0];
      var al = this.h[1];
      var bh = this.h[2];
      var bl = this.h[3];
      var ch = this.h[4];
      var cl = this.h[5];
      var dh = this.h[6];
      var dl = this.h[7];
      var eh = this.h[8];
      var el2 = this.h[9];
      var fh = this.h[10];
      var fl = this.h[11];
      var gh = this.h[12];
      var gl = this.h[13];
      var hh = this.h[14];
      var hl = this.h[15];
      assert2(this.k.length === W3.length);
      for (var i3 = 0; i3 < W3.length; i3 += 2) {
        var c0_hi = hh;
        var c0_lo = hl;
        var c1_hi = s1_512_hi(eh, el2);
        var c1_lo = s1_512_lo(eh, el2);
        var c2_hi = ch64_hi(eh, el2, fh, fl, gh, gl);
        var c2_lo = ch64_lo(eh, el2, fh, fl, gh, gl);
        var c3_hi = this.k[i3];
        var c3_lo = this.k[i3 + 1];
        var c4_hi = W3[i3];
        var c4_lo = W3[i3 + 1];
        var T1_hi = sum64_5_hi(
          c0_hi,
          c0_lo,
          c1_hi,
          c1_lo,
          c2_hi,
          c2_lo,
          c3_hi,
          c3_lo,
          c4_hi,
          c4_lo
        );
        var T1_lo = sum64_5_lo(
          c0_hi,
          c0_lo,
          c1_hi,
          c1_lo,
          c2_hi,
          c2_lo,
          c3_hi,
          c3_lo,
          c4_hi,
          c4_lo
        );
        c0_hi = s0_512_hi(ah, al);
        c0_lo = s0_512_lo(ah, al);
        c1_hi = maj64_hi(ah, al, bh, bl, ch, cl);
        c1_lo = maj64_lo(ah, al, bh, bl, ch, cl);
        var T2_hi = sum64_hi(c0_hi, c0_lo, c1_hi, c1_lo);
        var T2_lo = sum64_lo(c0_hi, c0_lo, c1_hi, c1_lo);
        hh = gh;
        hl = gl;
        gh = fh;
        gl = fl;
        fh = eh;
        fl = el2;
        eh = sum64_hi(dh, dl, T1_hi, T1_lo);
        el2 = sum64_lo(dl, dl, T1_hi, T1_lo);
        dh = ch;
        dl = cl;
        ch = bh;
        cl = bl;
        bh = ah;
        bl = al;
        ah = sum64_hi(T1_hi, T1_lo, T2_hi, T2_lo);
        al = sum64_lo(T1_hi, T1_lo, T2_hi, T2_lo);
      }
      sum64(this.h, 0, ah, al);
      sum64(this.h, 2, bh, bl);
      sum64(this.h, 4, ch, cl);
      sum64(this.h, 6, dh, dl);
      sum64(this.h, 8, eh, el2);
      sum64(this.h, 10, fh, fl);
      sum64(this.h, 12, gh, gl);
      sum64(this.h, 14, hh, hl);
    };
    SHA512.prototype._digest = function digest(enc) {
      if (enc === "hex")
        return utils.toHex32(this.h, "big");
      else
        return utils.split32(this.h, "big");
    };
    function ch64_hi(xh, xl, yh, yl, zh) {
      var r2 = xh & yh ^ ~xh & zh;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function ch64_lo(xh, xl, yh, yl, zh, zl) {
      var r2 = xl & yl ^ ~xl & zl;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function maj64_hi(xh, xl, yh, yl, zh) {
      var r2 = xh & yh ^ xh & zh ^ yh & zh;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function maj64_lo(xh, xl, yh, yl, zh, zl) {
      var r2 = xl & yl ^ xl & zl ^ yl & zl;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function s0_512_hi(xh, xl) {
      var c0_hi = rotr64_hi(xh, xl, 28);
      var c1_hi = rotr64_hi(xl, xh, 2);
      var c2_hi = rotr64_hi(xl, xh, 7);
      var r2 = c0_hi ^ c1_hi ^ c2_hi;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function s0_512_lo(xh, xl) {
      var c0_lo = rotr64_lo(xh, xl, 28);
      var c1_lo = rotr64_lo(xl, xh, 2);
      var c2_lo = rotr64_lo(xl, xh, 7);
      var r2 = c0_lo ^ c1_lo ^ c2_lo;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function s1_512_hi(xh, xl) {
      var c0_hi = rotr64_hi(xh, xl, 14);
      var c1_hi = rotr64_hi(xh, xl, 18);
      var c2_hi = rotr64_hi(xl, xh, 9);
      var r2 = c0_hi ^ c1_hi ^ c2_hi;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function s1_512_lo(xh, xl) {
      var c0_lo = rotr64_lo(xh, xl, 14);
      var c1_lo = rotr64_lo(xh, xl, 18);
      var c2_lo = rotr64_lo(xl, xh, 9);
      var r2 = c0_lo ^ c1_lo ^ c2_lo;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function g0_512_hi(xh, xl) {
      var c0_hi = rotr64_hi(xh, xl, 1);
      var c1_hi = rotr64_hi(xh, xl, 8);
      var c2_hi = shr64_hi(xh, xl, 7);
      var r2 = c0_hi ^ c1_hi ^ c2_hi;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function g0_512_lo(xh, xl) {
      var c0_lo = rotr64_lo(xh, xl, 1);
      var c1_lo = rotr64_lo(xh, xl, 8);
      var c2_lo = shr64_lo(xh, xl, 7);
      var r2 = c0_lo ^ c1_lo ^ c2_lo;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function g1_512_hi(xh, xl) {
      var c0_hi = rotr64_hi(xh, xl, 19);
      var c1_hi = rotr64_hi(xl, xh, 29);
      var c2_hi = shr64_hi(xh, xl, 6);
      var r2 = c0_hi ^ c1_hi ^ c2_hi;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
    function g1_512_lo(xh, xl) {
      var c0_lo = rotr64_lo(xh, xl, 19);
      var c1_lo = rotr64_lo(xl, xh, 29);
      var c2_lo = shr64_lo(xh, xl, 6);
      var r2 = c0_lo ^ c1_lo ^ c2_lo;
      if (r2 < 0)
        r2 += 4294967296;
      return r2;
    }
  }
});

// node_modules/hash.js/lib/hash/sha/384.js
var require__5 = __commonJS({
  "node_modules/hash.js/lib/hash/sha/384.js"(exports, module) {
    "use strict";
    var utils = require_utils2();
    var SHA512 = require__4();
    function SHA384() {
      if (!(this instanceof SHA384))
        return new SHA384();
      SHA512.call(this);
      this.h = [
        3418070365,
        3238371032,
        1654270250,
        914150663,
        2438529370,
        812702999,
        355462360,
        4144912697,
        1731405415,
        4290775857,
        2394180231,
        1750603025,
        3675008525,
        1694076839,
        1203062813,
        3204075428
      ];
    }
    utils.inherits(SHA384, SHA512);
    module.exports = SHA384;
    SHA384.blockSize = 1024;
    SHA384.outSize = 384;
    SHA384.hmacStrength = 192;
    SHA384.padLength = 128;
    SHA384.prototype._digest = function digest(enc) {
      if (enc === "hex")
        return utils.toHex32(this.h.slice(0, 12), "big");
      else
        return utils.split32(this.h.slice(0, 12), "big");
    };
  }
});

// node_modules/hash.js/lib/hash/sha.js
var require_sha = __commonJS({
  "node_modules/hash.js/lib/hash/sha.js"(exports) {
    "use strict";
    exports.sha1 = require__();
    exports.sha224 = require__3();
    exports.sha256 = require__2();
    exports.sha384 = require__5();
    exports.sha512 = require__4();
  }
});

// node_modules/hash.js/lib/hash/ripemd.js
var require_ripemd = __commonJS({
  "node_modules/hash.js/lib/hash/ripemd.js"(exports) {
    "use strict";
    var utils = require_utils2();
    var common = require_common();
    var rotl32 = utils.rotl32;
    var sum32 = utils.sum32;
    var sum32_3 = utils.sum32_3;
    var sum32_4 = utils.sum32_4;
    var BlockHash = common.BlockHash;
    function RIPEMD160() {
      if (!(this instanceof RIPEMD160))
        return new RIPEMD160();
      BlockHash.call(this);
      this.h = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      this.endian = "little";
    }
    utils.inherits(RIPEMD160, BlockHash);
    exports.ripemd160 = RIPEMD160;
    RIPEMD160.blockSize = 512;
    RIPEMD160.outSize = 160;
    RIPEMD160.hmacStrength = 192;
    RIPEMD160.padLength = 64;
    RIPEMD160.prototype._update = function update(msg, start) {
      var A4 = this.h[0];
      var B3 = this.h[1];
      var C3 = this.h[2];
      var D2 = this.h[3];
      var E2 = this.h[4];
      var Ah = A4;
      var Bh = B3;
      var Ch = C3;
      var Dh = D2;
      var Eh = E2;
      for (var j2 = 0; j2 < 80; j2++) {
        var T2 = sum32(
          rotl32(
            sum32_4(A4, f6(j2, B3, C3, D2), msg[r2[j2] + start], K2(j2)),
            s3[j2]
          ),
          E2
        );
        A4 = E2;
        E2 = D2;
        D2 = rotl32(C3, 10);
        C3 = B3;
        B3 = T2;
        T2 = sum32(
          rotl32(
            sum32_4(Ah, f6(79 - j2, Bh, Ch, Dh), msg[rh[j2] + start], Kh(j2)),
            sh[j2]
          ),
          Eh
        );
        Ah = Eh;
        Eh = Dh;
        Dh = rotl32(Ch, 10);
        Ch = Bh;
        Bh = T2;
      }
      T2 = sum32_3(this.h[1], C3, Dh);
      this.h[1] = sum32_3(this.h[2], D2, Eh);
      this.h[2] = sum32_3(this.h[3], E2, Ah);
      this.h[3] = sum32_3(this.h[4], A4, Bh);
      this.h[4] = sum32_3(this.h[0], B3, Ch);
      this.h[0] = T2;
    };
    RIPEMD160.prototype._digest = function digest(enc) {
      if (enc === "hex")
        return utils.toHex32(this.h, "little");
      else
        return utils.split32(this.h, "little");
    };
    function f6(j2, x3, y5, z2) {
      if (j2 <= 15)
        return x3 ^ y5 ^ z2;
      else if (j2 <= 31)
        return x3 & y5 | ~x3 & z2;
      else if (j2 <= 47)
        return (x3 | ~y5) ^ z2;
      else if (j2 <= 63)
        return x3 & z2 | y5 & ~z2;
      else
        return x3 ^ (y5 | ~z2);
    }
    function K2(j2) {
      if (j2 <= 15)
        return 0;
      else if (j2 <= 31)
        return 1518500249;
      else if (j2 <= 47)
        return 1859775393;
      else if (j2 <= 63)
        return 2400959708;
      else
        return 2840853838;
    }
    function Kh(j2) {
      if (j2 <= 15)
        return 1352829926;
      else if (j2 <= 31)
        return 1548603684;
      else if (j2 <= 47)
        return 1836072691;
      else if (j2 <= 63)
        return 2053994217;
      else
        return 0;
    }
    var r2 = [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      7,
      4,
      13,
      1,
      10,
      6,
      15,
      3,
      12,
      0,
      9,
      5,
      2,
      14,
      11,
      8,
      3,
      10,
      14,
      4,
      9,
      15,
      8,
      1,
      2,
      7,
      0,
      6,
      13,
      11,
      5,
      12,
      1,
      9,
      11,
      10,
      0,
      8,
      12,
      4,
      13,
      3,
      7,
      15,
      14,
      5,
      6,
      2,
      4,
      0,
      5,
      9,
      7,
      12,
      2,
      10,
      14,
      1,
      3,
      8,
      11,
      6,
      15,
      13
    ];
    var rh = [
      5,
      14,
      7,
      0,
      9,
      2,
      11,
      4,
      13,
      6,
      15,
      8,
      1,
      10,
      3,
      12,
      6,
      11,
      3,
      7,
      0,
      13,
      5,
      10,
      14,
      15,
      8,
      12,
      4,
      9,
      1,
      2,
      15,
      5,
      1,
      3,
      7,
      14,
      6,
      9,
      11,
      8,
      12,
      2,
      10,
      0,
      4,
      13,
      8,
      6,
      4,
      1,
      3,
      11,
      15,
      0,
      5,
      12,
      2,
      13,
      9,
      7,
      10,
      14,
      12,
      15,
      10,
      4,
      1,
      5,
      8,
      7,
      6,
      2,
      13,
      14,
      0,
      3,
      9,
      11
    ];
    var s3 = [
      11,
      14,
      15,
      12,
      5,
      8,
      7,
      9,
      11,
      13,
      14,
      15,
      6,
      7,
      9,
      8,
      7,
      6,
      8,
      13,
      11,
      9,
      7,
      15,
      7,
      12,
      15,
      9,
      11,
      7,
      13,
      12,
      11,
      13,
      6,
      7,
      14,
      9,
      13,
      15,
      14,
      8,
      13,
      6,
      5,
      12,
      7,
      5,
      11,
      12,
      14,
      15,
      14,
      15,
      9,
      8,
      9,
      14,
      5,
      6,
      8,
      6,
      5,
      12,
      9,
      15,
      5,
      11,
      6,
      8,
      13,
      12,
      5,
      12,
      13,
      14,
      11,
      8,
      5,
      6
    ];
    var sh = [
      8,
      9,
      9,
      11,
      13,
      15,
      15,
      5,
      7,
      7,
      8,
      11,
      14,
      14,
      12,
      6,
      9,
      13,
      15,
      7,
      12,
      8,
      9,
      11,
      7,
      7,
      12,
      7,
      6,
      15,
      13,
      11,
      9,
      7,
      15,
      11,
      8,
      6,
      6,
      14,
      12,
      13,
      5,
      14,
      13,
      13,
      7,
      5,
      15,
      5,
      8,
      11,
      14,
      14,
      6,
      14,
      6,
      9,
      12,
      9,
      12,
      5,
      15,
      8,
      8,
      5,
      12,
      9,
      12,
      5,
      14,
      6,
      8,
      13,
      6,
      5,
      15,
      13,
      11,
      11
    ];
  }
});

// node_modules/hash.js/lib/hash/hmac.js
var require_hmac = __commonJS({
  "node_modules/hash.js/lib/hash/hmac.js"(exports, module) {
    "use strict";
    var utils = require_utils2();
    var assert2 = require_minimalistic_assert();
    function Hmac(hash2, key, enc) {
      if (!(this instanceof Hmac))
        return new Hmac(hash2, key, enc);
      this.Hash = hash2;
      this.blockSize = hash2.blockSize / 8;
      this.outSize = hash2.outSize / 8;
      this.inner = null;
      this.outer = null;
      this._init(utils.toArray(key, enc));
    }
    module.exports = Hmac;
    Hmac.prototype._init = function init(key) {
      if (key.length > this.blockSize)
        key = new this.Hash().update(key).digest();
      assert2(key.length <= this.blockSize);
      for (var i3 = key.length; i3 < this.blockSize; i3++)
        key.push(0);
      for (i3 = 0; i3 < key.length; i3++)
        key[i3] ^= 54;
      this.inner = new this.Hash().update(key);
      for (i3 = 0; i3 < key.length; i3++)
        key[i3] ^= 106;
      this.outer = new this.Hash().update(key);
    };
    Hmac.prototype.update = function update(msg, enc) {
      this.inner.update(msg, enc);
      return this;
    };
    Hmac.prototype.digest = function digest(enc) {
      this.outer.update(this.inner.digest());
      return this.outer.digest(enc);
    };
  }
});

// node_modules/hash.js/lib/hash.js
var require_hash = __commonJS({
  "node_modules/hash.js/lib/hash.js"(exports) {
    var hash2 = exports;
    hash2.utils = require_utils2();
    hash2.common = require_common();
    hash2.sha = require_sha();
    hash2.ripemd = require_ripemd();
    hash2.hmac = require_hmac();
    hash2.sha1 = hash2.sha.sha1;
    hash2.sha256 = hash2.sha.sha256;
    hash2.sha224 = hash2.sha.sha224;
    hash2.sha384 = hash2.sha.sha384;
    hash2.sha512 = hash2.sha.sha512;
    hash2.ripemd160 = hash2.ripemd.ripemd160;
  }
});

// node_modules/@concordium/web-sdk/lib/esm/types/ContractName.js
var ContractName_exports = {};
__export(ContractName_exports, {
  JSON_DISCRIMINATOR: () => JSON_DISCRIMINATOR,
  equals: () => equals,
  fromInitName: () => fromInitName,
  fromJSON: () => fromJSON,
  fromSchemaValue: () => fromSchemaValue,
  fromString: () => fromString,
  fromStringUnchecked: () => fromStringUnchecked,
  fromTypedJSON: () => fromTypedJSON,
  instanceOf: () => instanceOf,
  toSchemaValue: () => toSchemaValue,
  toString: () => toString,
  toTypedJSON: () => toTypedJSON,
  toUnwrappedJSON: () => toUnwrappedJSON
});

// node_modules/@concordium/web-sdk/lib/esm/contractHelpers.js
var CONTRACT_PARAM_MAX_LENGTH = 65535;
var checkParameterLength = (buffer) => {
  if (buffer.byteLength > CONTRACT_PARAM_MAX_LENGTH) {
    throw new Error(`Serialized parameter exceeds max length of smart contract parameter (${CONTRACT_PARAM_MAX_LENGTH} bytes)`);
  }
};
function isAsciiAlphaNumericPunctuation(string) {
  for (let i3 = 0; i3 < string.length; i3++) {
    const charCode = string.charCodeAt(i3);
    if (32 <= charCode && charCode <= 47 || // Punctuation ! to /
    48 <= charCode && charCode <= 57 || // Numeric
    58 <= charCode && charCode <= 64 || // Punctuation : to @
    65 <= charCode && charCode <= 90 || // Uppercase alpha
    91 <= charCode && charCode <= 96 || // Punctuation [ to `
    97 <= charCode && charCode <= 122 || // Lowercase alpha
    123 <= charCode && charCode <= 126) {
      continue;
    } else {
      return false;
    }
  }
  return true;
}

// node_modules/@concordium/web-sdk/lib/esm/types/util.js
var TypedJsonDiscriminator;
(function(TypedJsonDiscriminator2) {
  TypedJsonDiscriminator2["AccountAddress"] = "ccd_account_address";
  TypedJsonDiscriminator2["BlockHash"] = "ccd_block_hash";
  TypedJsonDiscriminator2["CcdAmount"] = "ccd_ccd_amount";
  TypedJsonDiscriminator2["ContractAddress"] = "ccd_contract_address";
  TypedJsonDiscriminator2["ContractName"] = "ccd_contract_name";
  TypedJsonDiscriminator2["CredentialRegistrationId"] = "ccd_cred_reg_id";
  TypedJsonDiscriminator2["DataBlob"] = "ccd_data_blob";
  TypedJsonDiscriminator2["Duration"] = "ccd_duration";
  TypedJsonDiscriminator2["Energy"] = "ccd_energy";
  TypedJsonDiscriminator2["EntrypointName"] = "ccd_entrypoint_name";
  TypedJsonDiscriminator2["InitName"] = "ccd_init_name";
  TypedJsonDiscriminator2["ModuleReference"] = "ccd_module_reference";
  TypedJsonDiscriminator2["Parameter"] = "ccd_parameter";
  TypedJsonDiscriminator2["ReceiveName"] = "ccd_receive_name";
  TypedJsonDiscriminator2["ReturnValue"] = "ccd_return_value";
  TypedJsonDiscriminator2["SequenceNumber"] = "ccd_sequence_number";
  TypedJsonDiscriminator2["Timestamp"] = "ccd_timestamp";
  TypedJsonDiscriminator2["TransactionExpiry"] = "ccd_transaction_expiry";
  TypedJsonDiscriminator2["TransactionHash"] = "ccd_transaction_hash";
})(TypedJsonDiscriminator || (TypedJsonDiscriminator = {}));
var TypedJsonParseErrorCode;
(function(TypedJsonParseErrorCode2) {
  TypedJsonParseErrorCode2["MALFORMED"] = "MALFORMED";
  TypedJsonParseErrorCode2["WRONG_TYPE"] = "WRONG_TYPE";
  TypedJsonParseErrorCode2["INVALID_VALUE"] = "INVALID_VALUE";
})(TypedJsonParseErrorCode || (TypedJsonParseErrorCode = {}));
var TypedJsonParseError = class extends Error {
  /**
   * @param {string} message - The error message.
   */
  constructor(message) {
    super(message);
    this._name = "TypedJsonParseError";
  }
  get name() {
    return `${this._name}.${this.code}`;
  }
};
var TypedJsonMalformedError = class extends TypedJsonParseError {
  constructor() {
    super(...arguments);
    this.code = TypedJsonParseErrorCode.MALFORMED;
  }
};
var TypedJsonWrongTypeError = class extends TypedJsonParseError {
  /**
   * @param {TypedJsonDiscriminator} expected - The discriminator expected by the typed JSON parser.
   * @param {TypedJsonDiscriminator} actual - The discriminator received by the typed JSON parser.
   */
  constructor(expected, actual) {
    super(`Wrong type discriminator found in JSON. Expected "${expected}", found "${actual}"`);
    this.expected = expected;
    this.actual = actual;
    this.code = TypedJsonParseErrorCode.WRONG_TYPE;
  }
};
var TypedJsonInvalidValueError = class extends TypedJsonParseError {
  /**
   * @param {string} inner - The original cause of the error.
   */
  constructor(inner) {
    super(`Unable to parse value (${inner?.message ?? inner})`);
    this.inner = inner;
    this.code = TypedJsonParseErrorCode.INVALID_VALUE;
    if (inner instanceof Error) {
      this.stack = inner.stack ?? this.stack;
    }
  }
};
function makeFromTypedJson(expectedTypeDiscriminator, toType) {
  return ({ ["@type"]: type, value }) => {
    if (type === void 0 || value === void 0) {
      throw new TypedJsonMalformedError('Expected both "@type" and "value" properties to be available in JSON');
    }
    if (expectedTypeDiscriminator !== type) {
      throw new TypedJsonWrongTypeError(expectedTypeDiscriminator, type);
    }
    try {
      return toType(value);
    } catch (e2) {
      throw new TypedJsonInvalidValueError(value);
    }
  };
}

// node_modules/@concordium/web-sdk/lib/esm/types/ContractName.js
var JSON_DISCRIMINATOR = TypedJsonDiscriminator.ContractName;
var ContractName = class {
  constructor(value) {
    this.value = value;
    this.__type = JSON_DISCRIMINATOR;
  }
  /**
   * Get a string representation of the contract name.
   * @returns {string} The string representation.
   */
  toString() {
    return this.value;
  }
  /**
   * Get a JSON-serializable representation of the contract name.
   * @returns {string} The JSON-serializable representation.
   */
  toJSON() {
    return this.value;
  }
};
function fromJSON(json) {
  return fromString(json);
}
function toUnwrappedJSON(value) {
  return value.toString();
}
function instanceOf(value) {
  return value instanceof ContractName;
}
function fromString(value) {
  if (value.length > 95) {
    throw new Error("Invalid ContractName: Can be atmost 95 characters long.");
  }
  if (value.includes(".")) {
    throw new Error("Invalid ContractName: Must not contain a '.' character.");
  }
  if (!isAsciiAlphaNumericPunctuation(value)) {
    throw new Error("Invalid ContractName: Must only contain ASCII alpha, numeric and punctuation characters.");
  }
  return new ContractName(value);
}
function fromStringUnchecked(value) {
  return new ContractName(value);
}
function fromInitName(initName) {
  return fromStringUnchecked(initName.value.substring(5));
}
function toString(contractName) {
  return contractName.value;
}
function toSchemaValue(contractName) {
  return { contract: contractName.value };
}
function fromSchemaValue(contractName) {
  return fromString(contractName.contract);
}
function equals(left, right) {
  return left.value === right.value;
}
function toTypedJSON(value) {
  return {
    ["@type"]: JSON_DISCRIMINATOR,
    value: toString(value)
  };
}
var fromTypedJSON = /* @__PURE__ */ makeFromTypedJson(JSON_DISCRIMINATOR, fromString);

// node_modules/@concordium/web-sdk/lib/esm/types/CredentialRegistrationId.js
var CredentialRegistrationId_exports = {};
__export(CredentialRegistrationId_exports, {
  JSON_DISCRIMINATOR: () => JSON_DISCRIMINATOR4,
  fromHexString: () => fromHexString,
  fromJSON: () => fromJSON3,
  fromTypedJSON: () => fromTypedJSON4,
  instanceOf: () => instanceOf4,
  toBuffer: () => toBuffer2,
  toHexString: () => toHexString,
  toTypedJSON: () => toTypedJSON4
});
var import_buffer3 = __toESM(require_buffer(), 1);

// node_modules/@concordium/web-sdk/lib/esm/util.js
var import_buffer2 = __toESM(require_buffer(), 1);

// node_modules/@concordium/web-sdk/lib/esm/grpc/upward.js
function isKnown(value) {
  return value !== null;
}

// node_modules/@concordium/web-sdk/lib/esm/types/AccountAddress.js
var AccountAddress_exports = {};
__export(AccountAddress_exports, {
  BYTES_LENGTH: () => BYTES_LENGTH,
  JSON_DISCRIMINATOR: () => JSON_DISCRIMINATOR2,
  equals: () => equals2,
  fromBase58: () => fromBase58,
  fromBuffer: () => fromBuffer,
  fromJSON: () => fromJSON2,
  fromProto: () => fromProto,
  fromSchemaValue: () => fromSchemaValue2,
  fromTypedJSON: () => fromTypedJSON2,
  getAlias: () => getAlias,
  instanceOf: () => instanceOf2,
  isAlias: () => isAlias,
  toBase58: () => toBase58,
  toBuffer: () => toBuffer,
  toProto: () => toProto,
  toSchemaValue: () => toSchemaValue2,
  toTypedJSON: () => toTypedJSON2,
  toUnwrappedJSON: () => toUnwrappedJSON2
});
var import_bs58check = __toESM(require_bs58check(), 1);
var import_buffer = __toESM(require_buffer(), 1);
var JSON_DISCRIMINATOR2 = TypedJsonDiscriminator.AccountAddress;
var AccountAddress = class {
  constructor(address, decodedAddress) {
    this.address = address;
    this.decodedAddress = decodedAddress;
    this.__type = JSON_DISCRIMINATOR2;
  }
  /**
   * Get a string representation of the account address.
   *
   * @returns {string} The string representation.
   */
  toString() {
    return toBase58(this);
  }
  /**
   * Get a JSON-serializable representation of the account address.
   * @returns {Base58String} The JSON-serializable representation.
   */
  toJSON() {
    return toBase58(this);
  }
};
function fromJSON2(json) {
  assertString(json);
  return fromBase58(json);
}
function toUnwrappedJSON2(value) {
  return toBase58(value);
}
function instanceOf2(value) {
  return value instanceof AccountAddress;
}
function fromBuffer(buffer) {
  if (buffer.byteLength !== 32) {
    throw new Error(`The provided buffer '${buffer}' is invalid as its length was not 32`);
  }
  const address = import_bs58check.default.encode(import_buffer.Buffer.concat([Uint8Array.of(1), new Uint8Array(buffer)]));
  return new AccountAddress(address, new Uint8Array(buffer));
}
function fromBase58(address) {
  if (address.length !== 50) {
    throw new Error(`The provided address '${address}' is invalid as its length was not 50`);
  }
  const buffer = import_bs58check.default.decode(address);
  const versionByte = buffer.at(0);
  if (versionByte !== 1) {
    throw new Error(`The provided address '${address}' does not use version byte with value of 1`);
  }
  const decodedAddress = buffer.subarray(1, 33);
  return new AccountAddress(address, new Uint8Array(decodedAddress));
}
function toBuffer(accountAddress) {
  return accountAddress.decodedAddress;
}
function toBase58(accountAddress) {
  return accountAddress.address;
}
function toSchemaValue2(accountAddress) {
  return accountAddress.address;
}
function fromSchemaValue2(accountAddress) {
  return fromBase58(accountAddress);
}
var BYTES_LENGTH = 32;
var ALIAS_BYTES_LENGTH = 3;
var COMMON_BYTES_LENGTH = BYTES_LENGTH - ALIAS_BYTES_LENGTH;
var MAX_COUNT = 16777215;
function isAlias(address, alias) {
  return 0 === import_buffer.Buffer.from(address.decodedAddress).compare(alias.decodedAddress, 0, COMMON_BYTES_LENGTH, 0, COMMON_BYTES_LENGTH);
}
function getAlias(address, counter) {
  if (counter < 0 || counter > MAX_COUNT) {
    throw new Error(`An invalid counter value was given: ${counter}. The value has to satisfy that 0 <= counter < 2^24`);
  }
  const commonBytes = address.decodedAddress.slice(0, COMMON_BYTES_LENGTH);
  const aliasBytes = import_buffer.Buffer.alloc(ALIAS_BYTES_LENGTH);
  aliasBytes.writeUIntBE(counter, 0, ALIAS_BYTES_LENGTH);
  return fromBuffer(import_buffer.Buffer.concat([commonBytes, aliasBytes]));
}
function fromProto(accountAddress) {
  return fromBuffer(accountAddress.value);
}
function toProto(accountAddress) {
  return {
    value: accountAddress.decodedAddress
  };
}
function equals2(left, right) {
  return left.address === right.address;
}
function toTypedJSON2(value) {
  return {
    ["@type"]: JSON_DISCRIMINATOR2,
    value: toBase58(value)
  };
}
var fromTypedJSON2 = /* @__PURE__ */ makeFromTypedJson(JSON_DISCRIMINATOR2, fromBase58);

// node_modules/@concordium/web-sdk/lib/esm/types/ContractAddress.js
var JSON_DISCRIMINATOR3 = TypedJsonDiscriminator.ContractAddress;
var ContractAddress = class {
  constructor(index, subindex) {
    this.index = index;
    this.subindex = subindex;
    this.__type = JSON_DISCRIMINATOR3;
  }
  /**
   * Get a string representation of the contract address using the `<index, subindex>` format.
   * @returns {string} The string representation.
   */
  toString() {
    return `<${this.index}, ${this.subindex}>`;
  }
};
function toUnwrappedJSON3({ index, subindex }) {
  return { index, subindex };
}
function fromUnwrappedJSON({ index, subindex }) {
  return create(BigInt(index), BigInt(subindex));
}
function instanceOf3(value) {
  return value instanceof ContractAddress;
}
function create(index, subindex = 0n) {
  if (index < 0) {
    throw new Error("Invalid contract address: The index cannot be a negative number.");
  }
  if (subindex < 0) {
    throw new Error("Invalid contract address: The subindex cannot be a negative number.");
  }
  return new ContractAddress(BigInt(index), BigInt(subindex));
}
function toSchemaValue3(contractAddress) {
  return { index: contractAddress.index, subindex: contractAddress.subindex };
}
function fromSchemaValue3(contractAddress) {
  return create(contractAddress.index, contractAddress.subindex);
}
function equals3(left, right) {
  return left.index === right.index && left.subindex === right.subindex;
}
function fromSerializable(value) {
  return new ContractAddress(BigInt(value.index), BigInt(value.subindex));
}
function toSerializable(contractAddress) {
  return {
    index: contractAddress.index.toString(),
    subindex: contractAddress.subindex.toString()
  };
}
function toString2(contractAddress) {
  return `<${contractAddress.index}, ${contractAddress.subindex}>`;
}
function toTypedJSON3(value) {
  return {
    ["@type"]: JSON_DISCRIMINATOR3,
    value: toSerializable(value)
  };
}
var fromTypedJSON3 = /* @__PURE__ */ makeFromTypedJson(JSON_DISCRIMINATOR3, fromSerializable);

// node_modules/@concordium/web-sdk/lib/esm/types/blockItemSummary.js
var TransactionKindString;
(function(TransactionKindString2) {
  TransactionKindString2["DeployModule"] = "deployModule";
  TransactionKindString2["InitContract"] = "initContract";
  TransactionKindString2["Update"] = "update";
  TransactionKindString2["Transfer"] = "transfer";
  TransactionKindString2["AddBaker"] = "addBaker";
  TransactionKindString2["RemoveBaker"] = "removeBaker";
  TransactionKindString2["UpdateBakerStake"] = "updateBakerStake";
  TransactionKindString2["UpdateBakerRestakeEarnings"] = "updateBakerRestakeEarnings";
  TransactionKindString2["UpdateBakerKeys"] = "updateBakerKeys";
  TransactionKindString2["UpdateCredentialKeys"] = "updateCredentialKeys";
  TransactionKindString2["BakingReward"] = "bakingReward";
  TransactionKindString2["BlockReward"] = "blockReward";
  TransactionKindString2["FinalizationReward"] = "finalizationReward";
  TransactionKindString2["EncryptedAmountTransfer"] = "encryptedAmountTransfer";
  TransactionKindString2["TransferToEncrypted"] = "transferToEncrypted";
  TransactionKindString2["TransferToPublic"] = "transferToPublic";
  TransactionKindString2["TransferWithSchedule"] = "transferWithSchedule";
  TransactionKindString2["UpdateCredentials"] = "updateCredentials";
  TransactionKindString2["RegisterData"] = "registerData";
  TransactionKindString2["TransferWithMemo"] = "transferWithMemo";
  TransactionKindString2["EncryptedAmountTransferWithMemo"] = "encryptedAmountTransferWithMemo";
  TransactionKindString2["TransferWithScheduleAndMemo"] = "transferWithScheduleAndMemo";
  TransactionKindString2["ConfigureBaker"] = "configureBaker";
  TransactionKindString2["ConfigureDelegation"] = "configureDelegation";
  TransactionKindString2["StakingReward"] = "paydayAccountReward";
  TransactionKindString2["Failed"] = "failed";
  TransactionKindString2["TokenUpdate"] = "tokenUpdate";
})(TransactionKindString || (TransactionKindString = {}));
function getTransactionKindString(type) {
  return TransactionKindString[AccountTransactionType[type]];
}

// node_modules/@concordium/web-sdk/lib/esm/types.js
var AttributesKeys;
(function(AttributesKeys2) {
  AttributesKeys2[AttributesKeys2["firstName"] = 0] = "firstName";
  AttributesKeys2[AttributesKeys2["lastName"] = 1] = "lastName";
  AttributesKeys2[AttributesKeys2["sex"] = 2] = "sex";
  AttributesKeys2[AttributesKeys2["dob"] = 3] = "dob";
  AttributesKeys2[AttributesKeys2["countryOfResidence"] = 4] = "countryOfResidence";
  AttributesKeys2[AttributesKeys2["nationality"] = 5] = "nationality";
  AttributesKeys2[AttributesKeys2["idDocType"] = 6] = "idDocType";
  AttributesKeys2[AttributesKeys2["idDocNo"] = 7] = "idDocNo";
  AttributesKeys2[AttributesKeys2["idDocIssuer"] = 8] = "idDocIssuer";
  AttributesKeys2[AttributesKeys2["idDocIssuedAt"] = 9] = "idDocIssuedAt";
  AttributesKeys2[AttributesKeys2["idDocExpiresAt"] = 10] = "idDocExpiresAt";
  AttributesKeys2[AttributesKeys2["nationalIdNo"] = 11] = "nationalIdNo";
  AttributesKeys2[AttributesKeys2["taxIdNo"] = 12] = "taxIdNo";
  AttributesKeys2[AttributesKeys2["lei"] = 13] = "lei";
  AttributesKeys2[AttributesKeys2["legalName"] = 14] = "legalName";
  AttributesKeys2[AttributesKeys2["legalCountry"] = 15] = "legalCountry";
  AttributesKeys2[AttributesKeys2["businessNumber"] = 16] = "businessNumber";
  AttributesKeys2[AttributesKeys2["registrationAuth"] = 17] = "registrationAuth";
})(AttributesKeys || (AttributesKeys = {}));
var AttributeKeyString;
(function(AttributeKeyString2) {
  AttributeKeyString2["firstName"] = "firstName";
  AttributeKeyString2["lastName"] = "lastName";
  AttributeKeyString2["sex"] = "sex";
  AttributeKeyString2["dob"] = "dob";
  AttributeKeyString2["countryOfResidence"] = "countryOfResidence";
  AttributeKeyString2["nationality"] = "nationality";
  AttributeKeyString2["idDocType"] = "idDocType";
  AttributeKeyString2["idDocNo"] = "idDocNo";
  AttributeKeyString2["idDocIssuer"] = "idDocIssuer";
  AttributeKeyString2["idDocIssuedAt"] = "idDocIssuedAt";
  AttributeKeyString2["idDocExpiresAt"] = "idDocExpiresAt";
  AttributeKeyString2["nationalIdNo"] = "nationalIdNo";
  AttributeKeyString2["taxIdNo"] = "taxIdNo";
  AttributeKeyString2["lei"] = "lei";
  AttributeKeyString2["legalName"] = "legalName";
  AttributeKeyString2["legalCountry"] = "legalCountry";
  AttributeKeyString2["businessNumber"] = "businessNumber";
  AttributeKeyString2["registrationAuth"] = "registrationAuth";
})(AttributeKeyString || (AttributeKeyString = {}));
var Sex;
(function(Sex2) {
  Sex2["NotKnown"] = "0";
  Sex2["Male"] = "1";
  Sex2["Female"] = "2";
  Sex2["NA"] = "9";
})(Sex || (Sex = {}));
var IdDocType;
(function(IdDocType2) {
  IdDocType2["NA"] = "0";
  IdDocType2["Passport"] = "1";
  IdDocType2["NationalIdCard"] = "2";
  IdDocType2["DriversLicense"] = "3";
  IdDocType2["ImmigrationCard"] = "4";
})(IdDocType || (IdDocType = {}));
var TransactionStatusEnum;
(function(TransactionStatusEnum2) {
  TransactionStatusEnum2["Received"] = "received";
  TransactionStatusEnum2["Finalized"] = "finalized";
  TransactionStatusEnum2["Committed"] = "committed";
})(TransactionStatusEnum || (TransactionStatusEnum = {}));
var TransactionSummaryType;
(function(TransactionSummaryType2) {
  TransactionSummaryType2["AccountTransaction"] = "accountTransaction";
  TransactionSummaryType2["CredentialDeploymentTransaction"] = "credentialDeploymentTransaction";
  TransactionSummaryType2["AccountCreation"] = "accountCreation";
  TransactionSummaryType2["UpdateTransaction"] = "updateTransaction";
  TransactionSummaryType2["TokenCreation"] = "tokenCreation";
})(TransactionSummaryType || (TransactionSummaryType = {}));
var StakePendingChangeType;
(function(StakePendingChangeType2) {
  StakePendingChangeType2["ReduceStake"] = "ReduceStake";
  StakePendingChangeType2["RemoveStake"] = "RemoveStake";
})(StakePendingChangeType || (StakePendingChangeType = {}));
var OpenStatus;
(function(OpenStatus2) {
  OpenStatus2[OpenStatus2["OpenForAll"] = 0] = "OpenForAll";
  OpenStatus2[OpenStatus2["ClosedForNew"] = 1] = "ClosedForNew";
  OpenStatus2[OpenStatus2["ClosedForAll"] = 2] = "ClosedForAll";
})(OpenStatus || (OpenStatus = {}));
var OpenStatusText;
(function(OpenStatusText2) {
  OpenStatusText2["OpenForAll"] = "openForAll";
  OpenStatusText2["ClosedForNew"] = "closedForNew";
  OpenStatusText2["ClosedForAll"] = "closedForAll";
})(OpenStatusText || (OpenStatusText = {}));
var BakerPoolPendingChangeType;
(function(BakerPoolPendingChangeType2) {
  BakerPoolPendingChangeType2["ReduceBakerCapital"] = "ReduceBakerCapital";
  BakerPoolPendingChangeType2["RemovePool"] = "RemovePool";
  BakerPoolPendingChangeType2["NoChange"] = "NoChange";
})(BakerPoolPendingChangeType || (BakerPoolPendingChangeType = {}));
var PoolStatusType;
(function(PoolStatusType2) {
  PoolStatusType2["BakerPool"] = "BakerPool";
  PoolStatusType2["PassiveDelegation"] = "PassiveDelegation";
})(PoolStatusType || (PoolStatusType = {}));
var DelegationTargetType;
(function(DelegationTargetType2) {
  DelegationTargetType2["PassiveDelegation"] = "Passive";
  DelegationTargetType2["Baker"] = "Baker";
})(DelegationTargetType || (DelegationTargetType = {}));
var DelegationTargetTypeNumeric;
(function(DelegationTargetTypeNumeric2) {
  DelegationTargetTypeNumeric2[DelegationTargetTypeNumeric2["Passive"] = 0] = "Passive";
  DelegationTargetTypeNumeric2[DelegationTargetTypeNumeric2["Baker"] = 1] = "Baker";
})(DelegationTargetTypeNumeric || (DelegationTargetTypeNumeric = {}));
var AccountInfoType;
(function(AccountInfoType2) {
  AccountInfoType2["Simple"] = "simple";
  AccountInfoType2["Baker"] = "baker";
  AccountInfoType2["Delegator"] = "delegator";
  AccountInfoType2["Unknown"] = "unknown";
})(AccountInfoType || (AccountInfoType = {}));
var BlockItemKind;
(function(BlockItemKind2) {
  BlockItemKind2[BlockItemKind2["AccountTransactionKind"] = 0] = "AccountTransactionKind";
  BlockItemKind2[BlockItemKind2["CredentialDeploymentKind"] = 1] = "CredentialDeploymentKind";
  BlockItemKind2[BlockItemKind2["UpdateInstructionKind"] = 2] = "UpdateInstructionKind";
  BlockItemKind2[BlockItemKind2["AccountTransactionV1Kind"] = 3] = "AccountTransactionV1Kind";
})(BlockItemKind || (BlockItemKind = {}));
var AccountTransactionType;
(function(AccountTransactionType2) {
  AccountTransactionType2[AccountTransactionType2["DeployModule"] = 0] = "DeployModule";
  AccountTransactionType2[AccountTransactionType2["InitContract"] = 1] = "InitContract";
  AccountTransactionType2[AccountTransactionType2["Update"] = 2] = "Update";
  AccountTransactionType2[AccountTransactionType2["Transfer"] = 3] = "Transfer";
  AccountTransactionType2[AccountTransactionType2["AddBaker"] = 4] = "AddBaker";
  AccountTransactionType2[AccountTransactionType2["RemoveBaker"] = 5] = "RemoveBaker";
  AccountTransactionType2[AccountTransactionType2["UpdateBakerStake"] = 6] = "UpdateBakerStake";
  AccountTransactionType2[AccountTransactionType2["UpdateBakerRestakeEarnings"] = 7] = "UpdateBakerRestakeEarnings";
  AccountTransactionType2[AccountTransactionType2["UpdateBakerKeys"] = 8] = "UpdateBakerKeys";
  AccountTransactionType2[AccountTransactionType2["UpdateCredentialKeys"] = 13] = "UpdateCredentialKeys";
  AccountTransactionType2[AccountTransactionType2["EncryptedAmountTransfer"] = 16] = "EncryptedAmountTransfer";
  AccountTransactionType2[AccountTransactionType2["TransferToEncrypted"] = 17] = "TransferToEncrypted";
  AccountTransactionType2[AccountTransactionType2["TransferToPublic"] = 18] = "TransferToPublic";
  AccountTransactionType2[AccountTransactionType2["TransferWithSchedule"] = 19] = "TransferWithSchedule";
  AccountTransactionType2[AccountTransactionType2["UpdateCredentials"] = 20] = "UpdateCredentials";
  AccountTransactionType2[AccountTransactionType2["RegisterData"] = 21] = "RegisterData";
  AccountTransactionType2[AccountTransactionType2["TransferWithMemo"] = 22] = "TransferWithMemo";
  AccountTransactionType2[AccountTransactionType2["EncryptedAmountTransferWithMemo"] = 23] = "EncryptedAmountTransferWithMemo";
  AccountTransactionType2[AccountTransactionType2["TransferWithScheduleAndMemo"] = 24] = "TransferWithScheduleAndMemo";
  AccountTransactionType2[AccountTransactionType2["ConfigureBaker"] = 25] = "ConfigureBaker";
  AccountTransactionType2[AccountTransactionType2["ConfigureDelegation"] = 26] = "ConfigureDelegation";
  AccountTransactionType2[AccountTransactionType2["TokenUpdate"] = 27] = "TokenUpdate";
})(AccountTransactionType || (AccountTransactionType = {}));
var SchemaVersion;
(function(SchemaVersion2) {
  SchemaVersion2[SchemaVersion2["V0"] = 0] = "V0";
  SchemaVersion2[SchemaVersion2["V1"] = 1] = "V1";
  SchemaVersion2[SchemaVersion2["V2"] = 2] = "V2";
})(SchemaVersion || (SchemaVersion = {}));
var CooldownStatus;
(function(CooldownStatus2) {
  CooldownStatus2[CooldownStatus2["Cooldown"] = 0] = "Cooldown";
  CooldownStatus2[CooldownStatus2["PreCooldown"] = 1] = "PreCooldown";
  CooldownStatus2[CooldownStatus2["PrePreCooldown"] = 2] = "PrePreCooldown";
})(CooldownStatus || (CooldownStatus = {}));

// node_modules/@concordium/web-sdk/lib/esm/util.js
function isHex(str) {
  return /^[A-F0-9]+$/i.test(str);
}
function countSignatures(accountSignatures) {
  let totalSignatureCount = 0n;
  const values = Object.values(accountSignatures);
  for (const credentialSignature of values) {
    const signatureCount = BigInt(Object.keys(credentialSignature).length);
    totalSignatureCount += signatureCount;
  }
  return totalSignatureCount;
}
function secondsSinceEpoch(date) {
  return BigInt(Math.floor(date.getTime() / 1e3));
}
function isDefined(v2) {
  return v2 !== void 0;
}
var bail = (error) => {
  throw error instanceof Error ? error : new Error(error);
};
var orUndefined = (fun) => (v2) => v2 !== void 0 ? fun(v2) : void 0;
function assert(value, { descriptor, error } = {}) {
  if (!value)
    bail(error ?? `Unexpected type ${typeof value} found for ${descriptor ? `"${descriptor}"` : "value"}`);
}
function assertObject(value, descriptor) {
  assert(typeof value === "object" && value !== null, {
    error: `${descriptor ? `"${descriptor}"` : "value"} is not an object`
  });
}
function assertString(value, descriptor) {
  assert(typeof value === "string", { error: `${descriptor ? `"${descriptor}"` : "value"} is not a string` });
}
function assertInteger(value, descriptor) {
  assert(typeof value === "number" && Number.isSafeInteger(value) || typeof value === "bigint", {
    error: `${descriptor ? `"${descriptor}"` : "value"} is not an integer`
  });
}
function assertIn(value, ...properties) {
  assert(typeof value === "object" && value !== null, { error: "Expected value to be an object" });
  if (!properties.every((p5) => p5 in value))
    bail(`Failed to find ${properties} in object ${value}`);
}

// node_modules/@concordium/web-sdk/lib/esm/types/CredentialRegistrationId.js
var JSON_DISCRIMINATOR4 = TypedJsonDiscriminator.CredentialRegistrationId;
var CredentialRegistrationId = class {
  constructor(credId) {
    this.credId = credId;
    this.__type = JSON_DISCRIMINATOR4;
  }
  /**
   * Get a string representation of the credential registration id.
   * @returns {string} The string representation.
   */
  toString() {
    return this.credId;
  }
  /**
   * Get a JSON-serializable representation of the credential registration id.
   * @returns {string} The JSON-serializable representation.
   */
  toJSON() {
    return this.credId;
  }
};
function fromJSON3(json) {
  return fromHexString(json);
}
function instanceOf4(value) {
  return value instanceof CredentialRegistrationId;
}
function fromHexString(credId) {
  if (credId.length !== 96) {
    throw new Error("The provided credId " + credId + " is invalid as its length was not 96");
  }
  if (!isHex(credId)) {
    throw new Error("The provided credId " + credId + " does not represent a hexidecimal value");
  }
  if ((parseInt(credId.substring(0, 2), 16) & 128) === 0) {
    throw new Error("The provided credId " + credId + "does not represent a compressed BLS12-381 point");
  }
  return new CredentialRegistrationId(credId);
}
function toHexString(cred) {
  return cred.credId;
}
function toBuffer2(cred) {
  return import_buffer3.Buffer.from(cred.credId, "hex");
}
function toTypedJSON4(value) {
  return {
    ["@type"]: JSON_DISCRIMINATOR4,
    value: toHexString(value)
  };
}
var fromTypedJSON4 = /* @__PURE__ */ makeFromTypedJson(JSON_DISCRIMINATOR4, fromHexString);

// node_modules/@concordium/web-sdk/lib/esm/types/Energy.js
var Energy_exports = {};
__export(Energy_exports, {
  JSON_DISCRIMINATOR: () => JSON_DISCRIMINATOR5,
  create: () => create2,
  fromProto: () => fromProto2,
  fromSerializable: () => fromSerializable2,
  fromTypedJSON: () => fromTypedJSON5,
  fromUnwrappedJSON: () => fromUnwrappedJSON2,
  instanceOf: () => instanceOf5,
  toProto: () => toProto2,
  toSerializable: () => toSerializable2,
  toTypedJSON: () => toTypedJSON5,
  toUnwrappedJSON: () => toUnwrappedJSON4
});
var JSON_DISCRIMINATOR5 = TypedJsonDiscriminator.Energy;
var Energy = class {
  get serializable() {
    return this.value.toString();
  }
  constructor(value) {
    this.value = value;
    this.__type = JSON_DISCRIMINATOR5;
  }
  /**
   * Get a string representation of the energy.
   * @returns {string} The string representation.
   */
  toString() {
    return this.value.toString();
  }
};
function toUnwrappedJSON4(value) {
  return value.value;
}
function fromUnwrappedJSON2(json) {
  return create2(BigInt(json));
}
function instanceOf5(value) {
  return value instanceof Energy;
}
function create2(value) {
  if (value < 0) {
    throw new Error("Invalid energy: The value cannot be a negative number.");
  }
  return new Energy(BigInt(value));
}
function fromProto2(energy) {
  return new Energy(energy.value);
}
function toProto2(energy) {
  return {
    value: energy.value
  };
}
function fromSerializable2(value) {
  return create2(BigInt(value));
}
function toSerializable2(energy) {
  return energy.value.toString();
}
function toTypedJSON5(value) {
  return {
    ["@type"]: JSON_DISCRIMINATOR5,
    value: toSerializable2(value)
  };
}
var fromTypedJSON5 = /* @__PURE__ */ makeFromTypedJson(JSON_DISCRIMINATOR5, fromSerializable2);

// node_modules/@concordium/web-sdk/lib/esm/constants.js
var DEFAULT_INVOKE_ENERGY = create2(1000000n);
var MAX_U64 = 18446744073709551615n;
var MAX_U8 = 255;

// node_modules/@concordium/web-sdk/lib/esm/transactions/AccountTransactionV0.js
var AccountTransactionV0_exports = {};
__export(AccountTransactionV0_exports, {
  HEADER_SIZE: () => HEADER_SIZE,
  calculateEnergyCost: () => calculateEnergyCost,
  create: () => create6,
  createSignature: () => createSignature,
  deserialize: () => deserialize,
  deserializeHeader: () => deserializeHeader,
  getAccountTransactionHash: () => getAccountTransactionHash,
  serialize: () => serialize,
  serializeBlockItem: () => serializeBlockItem,
  serializeHeader: () => serializeHeader,
  sign: () => sign,
  signDigest: () => signDigest,
  verifySignature: () => verifySignature
});
var import_buffer16 = __toESM(require_buffer(), 1);

// node_modules/@concordium/web-sdk/lib/esm/accountTransactions.js
var import_buffer14 = __toESM(require_buffer(), 1);

// node_modules/cbor2/lib/constants.js
var f = { POS_INT: 0, NEG_INT: 1, BYTE_STRING: 2, UTF8_STRING: 3, ARRAY: 4, MAP: 5, TAG: 6, SIMPLE_FLOAT: 7 };
var I = { DATE_STRING: 0, DATE_EPOCH: 1, POS_BIGINT: 2, NEG_BIGINT: 3, DECIMAL_FRAC: 4, BIGFLOAT: 5, BASE64URL_EXPECTED: 21, BASE64_EXPECTED: 22, BASE16_EXPECTED: 23, CBOR: 24, URI: 32, BASE64URL: 33, BASE64: 34, MIME: 36, SET: 258, JSON: 262, REGEXP: 21066, SELF_DESCRIBED: 55799, INVALID_16: 65535, INVALID_32: 4294967295, INVALID_64: 0xffffffffffffffffn };
var o = { ZERO: 0, ONE: 24, TWO: 25, FOUR: 26, EIGHT: 27, INDEFINITE: 31 };
var T = { FALSE: 20, TRUE: 21, NULL: 22, UNDEFINED: 23 };
var N = class {
  static BREAK = Symbol.for("github.com/hildjj/cbor2/break");
  static ENCODED = Symbol.for("github.com/hildjj/cbor2/cbor-encoded");
  static LENGTH = Symbol.for("github.com/hildjj/cbor2/length");
};
var S = { MIN: -(2n ** 63n), MAX: 2n ** 64n - 1n };

// node_modules/cbor2/lib/tag.js
var i = class _i {
  static #e = /* @__PURE__ */ new Map();
  tag;
  contents;
  constructor(t3, e2 = void 0) {
    this.tag = t3, this.contents = e2;
  }
  get noChildren() {
    return !!_i.#e.get(this.tag)?.noChildren;
  }
  static registerDecoder(t3, e2, n2) {
    const o5 = this.#e.get(t3);
    return this.#e.set(t3, e2), o5 && ("comment" in e2 || (e2.comment = o5.comment), "noChildren" in e2 || (e2.noChildren = o5.noChildren)), n2 && !e2.comment && (e2.comment = () => `(${n2})`), o5;
  }
  static clearDecoder(t3) {
    const e2 = this.#e.get(t3);
    return this.#e.delete(t3), e2;
  }
  static getDecoder(t3) {
    return this.#e.get(t3);
  }
  static getAllDecoders() {
    return new Map(this.#e);
  }
  *[Symbol.iterator]() {
    yield this.contents;
  }
  push(t3) {
    return this.contents = t3, 1;
  }
  decode(t3) {
    const e2 = _i.#e.get(this.tag);
    return e2 ? e2(this, t3) : this;
  }
  comment(t3, e2) {
    const n2 = _i.#e.get(this.tag);
    if (n2?.comment) return n2.comment(this, t3, e2);
  }
  toCBOR() {
    return [this.tag, this.contents];
  }
  [Symbol.for("nodejs.util.inspect.custom")](t3, e2, n2) {
    return `${this.tag}(${n2(this.contents, e2)})`;
  }
};

// node_modules/cbor2/lib/box.js
function f2(n2) {
  if (n2 != null && typeof n2 == "object") return n2[N.ENCODED];
}
function s(n2) {
  if (n2 != null && typeof n2 == "object") return n2[N.LENGTH];
}
function u(n2, e2) {
  Object.defineProperty(n2, N.ENCODED, { configurable: true, enumerable: false, value: e2 });
}
function d(n2, e2) {
  const r2 = Object(n2);
  return u(r2, e2), r2;
}

// node_modules/cbor2/lib/utils.js
var g = Symbol("CBOR_RANGES");
function c(r2, n2) {
  Object.defineProperty(r2, g, { configurable: false, enumerable: false, writable: false, value: n2 });
}
function f3(r2) {
  return r2[g];
}
function l(r2) {
  return f3(r2) !== void 0;
}
function R(r2, n2 = 0, t3 = r2.length - 1) {
  const o5 = r2.subarray(n2, t3), a3 = f3(r2);
  if (a3) {
    const s3 = [];
    for (const e2 of a3) if (e2[0] >= n2 && e2[0] + e2[1] <= t3) {
      const i3 = [...e2];
      i3[0] -= n2, s3.push(i3);
    }
    s3.length && c(o5, s3);
  }
  return o5;
}
function b(r2) {
  let n2 = Math.ceil(r2.length / 2);
  const t3 = new Uint8Array(n2);
  n2--;
  for (let o5 = r2.length, a3 = o5 - 2; o5 >= 0; o5 = a3, a3 -= 2, n2--) t3[n2] = parseInt(r2.substring(a3, o5), 16);
  return t3;
}
function A(r2) {
  return r2.reduce((n2, t3) => n2 + t3.toString(16).padStart(2, "0"), "");
}
function d2(r2) {
  const n2 = r2.reduce((e2, i3) => e2 + i3.length, 0), t3 = r2.some((e2) => l(e2)), o5 = [], a3 = new Uint8Array(n2);
  let s3 = 0;
  for (const e2 of r2) {
    if (!(e2 instanceof Uint8Array)) throw new TypeError(`Invalid array: ${e2}`);
    if (a3.set(e2, s3), t3) {
      const i3 = e2[g] ?? [[0, e2.length]];
      for (const u2 of i3) u2[0] += s3;
      o5.push(...i3);
    }
    s3 += e2.length;
  }
  return t3 && c(a3, o5), a3;
}
function y(r2) {
  const n2 = atob(r2);
  return Uint8Array.from(n2, (t3) => t3.codePointAt(0));
}
var p = { "-": "+", _: "/" };
function x(r2) {
  const n2 = r2.replace(/[_-]/g, (t3) => p[t3]);
  return y(n2.padEnd(Math.ceil(n2.length / 4) * 4, "="));
}
function h() {
  const r2 = new Uint8Array(4), n2 = new Uint32Array(r2.buffer);
  return !((n2[0] = 1) & r2[0]);
}
function U(r2) {
  let n2 = "";
  for (const t3 of r2) {
    const o5 = t3.codePointAt(0)?.toString(16).padStart(4, "0");
    n2 && (n2 += ", "), n2 += `U+${o5}`;
  }
  return n2;
}

// node_modules/cbor2/lib/sorts.js
function f4(c3, d4) {
  const [u2, a3, n2] = c3, [l6, s3, t3] = d4, r2 = Math.min(n2.length, t3.length);
  for (let o5 = 0; o5 < r2; o5++) {
    const e2 = n2[o5] - t3[o5];
    if (e2 !== 0) return e2;
  }
  return 0;
}

// node_modules/cbor2/lib/writer.js
var e = class _e {
  static defaultOptions = { chunkSize: 4096 };
  #r;
  #i = [];
  #s = null;
  #t = 0;
  #a = 0;
  constructor(t3 = {}) {
    if (this.#r = { ..._e.defaultOptions, ...t3 }, this.#r.chunkSize < 8) throw new RangeError(`Expected size >= 8, got ${this.#r.chunkSize}`);
    this.#n();
  }
  get length() {
    return this.#a;
  }
  read() {
    this.#l();
    const t3 = new Uint8Array(this.#a);
    let i3 = 0;
    for (const s3 of this.#i) t3.set(s3, i3), i3 += s3.length;
    return this.#n(), t3;
  }
  write(t3) {
    const i3 = t3.length;
    i3 > this.#o() ? (this.#l(), i3 > this.#r.chunkSize ? (this.#i.push(t3), this.#n()) : (this.#n(), this.#i[this.#i.length - 1].set(t3), this.#t = i3)) : (this.#i[this.#i.length - 1].set(t3, this.#t), this.#t += i3), this.#a += i3;
  }
  writeUint8(t3) {
    this.#e(1), this.#s.setUint8(this.#t, t3), this.#h(1);
  }
  writeUint16(t3, i3 = false) {
    this.#e(2), this.#s.setUint16(this.#t, t3, i3), this.#h(2);
  }
  writeUint32(t3, i3 = false) {
    this.#e(4), this.#s.setUint32(this.#t, t3, i3), this.#h(4);
  }
  writeBigUint64(t3, i3 = false) {
    this.#e(8), this.#s.setBigUint64(this.#t, t3, i3), this.#h(8);
  }
  writeInt16(t3, i3 = false) {
    this.#e(2), this.#s.setInt16(this.#t, t3, i3), this.#h(2);
  }
  writeInt32(t3, i3 = false) {
    this.#e(4), this.#s.setInt32(this.#t, t3, i3), this.#h(4);
  }
  writeBigInt64(t3, i3 = false) {
    this.#e(8), this.#s.setBigInt64(this.#t, t3, i3), this.#h(8);
  }
  writeFloat32(t3, i3 = false) {
    this.#e(4), this.#s.setFloat32(this.#t, t3, i3), this.#h(4);
  }
  writeFloat64(t3, i3 = false) {
    this.#e(8), this.#s.setFloat64(this.#t, t3, i3), this.#h(8);
  }
  clear() {
    this.#a = 0, this.#i = [], this.#n();
  }
  #n() {
    const t3 = new Uint8Array(this.#r.chunkSize);
    this.#i.push(t3), this.#t = 0, this.#s = new DataView(t3.buffer, t3.byteOffset, t3.byteLength);
  }
  #l() {
    if (this.#t === 0) {
      this.#i.pop();
      return;
    }
    const t3 = this.#i.length - 1;
    this.#i[t3] = this.#i[t3].subarray(0, this.#t), this.#t = 0, this.#s = null;
  }
  #o() {
    const t3 = this.#i.length - 1;
    return this.#i[t3].length - this.#t;
  }
  #e(t3) {
    this.#o() < t3 && (this.#l(), this.#n());
  }
  #h(t3) {
    this.#t += t3, this.#a += t3;
  }
};

// node_modules/cbor2/lib/float.js
function o2(e2, n2 = 0, t3 = false) {
  const r2 = e2[n2] & 128 ? -1 : 1, f6 = (e2[n2] & 124) >> 2, a3 = (e2[n2] & 3) << 8 | e2[n2 + 1];
  if (f6 === 0) {
    if (t3 && a3 !== 0) throw new Error(`Unwanted subnormal: ${r2 * 5960464477539063e-23 * a3}`);
    return r2 * 5960464477539063e-23 * a3;
  } else if (f6 === 31) return a3 ? NaN : r2 * (1 / 0);
  return r2 * 2 ** (f6 - 25) * (1024 + a3);
}
function s2(e2) {
  const n2 = new DataView(new ArrayBuffer(4));
  n2.setFloat32(0, e2, false);
  const t3 = n2.getUint32(0, false);
  if ((t3 & 8191) !== 0) return null;
  let r2 = t3 >> 16 & 32768;
  const f6 = t3 >> 23 & 255, a3 = t3 & 8388607;
  if (!(f6 === 0 && a3 === 0)) if (f6 >= 113 && f6 <= 142) r2 += (f6 - 112 << 10) + (a3 >> 13);
  else if (f6 >= 103 && f6 < 113) {
    if (a3 & (1 << 126 - f6) - 1) return null;
    r2 += a3 + 8388608 >> 126 - f6;
  } else if (f6 === 255) r2 |= 31744, r2 |= a3 >> 13;
  else return null;
  return r2;
}
function i2(e2) {
  if (e2 !== 0) {
    const n2 = new ArrayBuffer(8), t3 = new DataView(n2);
    t3.setFloat64(0, e2, false);
    const r2 = t3.getBigUint64(0, false);
    if ((r2 & 0x7ff0000000000000n) === 0n) return r2 & 0x8000000000000000n ? -0 : 0;
  }
  return e2;
}
function l2(e2) {
  switch (e2.length) {
    case 2:
      o2(e2, 0, true);
      break;
    case 4: {
      const n2 = new DataView(e2.buffer, e2.byteOffset, e2.byteLength), t3 = n2.getUint32(0, false);
      if ((t3 & 2139095040) === 0 && t3 & 8388607) throw new Error(`Unwanted subnormal: ${n2.getFloat32(0, false)}`);
      break;
    }
    case 8: {
      const n2 = new DataView(e2.buffer, e2.byteOffset, e2.byteLength), t3 = n2.getBigUint64(0, false);
      if ((t3 & 0x7ff0000000000000n) === 0n && t3 & 0x000fffffffffffn) throw new Error(`Unwanted subnormal: ${n2.getFloat64(0, false)}`);
      break;
    }
    default:
      throw new TypeError(`Bad input to isSubnormal: ${e2}`);
  }
}

// node_modules/cbor2/lib/encoder.js
var { ENCODED: te } = N;
var O = f.SIMPLE_FLOAT << 5 | o.TWO;
var h2 = f.SIMPLE_FLOAT << 5 | o.FOUR;
var B = f.SIMPLE_FLOAT << 5 | o.EIGHT;
var C = f.SIMPLE_FLOAT << 5 | T.TRUE;
var j = f.SIMPLE_FLOAT << 5 | T.FALSE;
var W = f.SIMPLE_FLOAT << 5 | T.UNDEFINED;
var P = f.SIMPLE_FLOAT << 5 | T.NULL;
var q = new TextEncoder();
var k = { ...e.defaultOptions, avoidInts: false, cde: false, collapseBigInts: true, dcbor: false, float64: false, flushToZero: false, forceEndian: null, ignoreOriginalEncoding: false, largeNegativeAsBigInt: false, reduceUnsafeNumbers: false, rejectBigInts: false, rejectCustomSimples: false, rejectDuplicateKeys: false, rejectFloats: false, rejectUndefined: false, simplifyNegativeZero: false, sortKeys: null, stringNormalization: null };
var R2 = { cde: true, ignoreOriginalEncoding: true, sortKeys: f4 };
var $ = { ...R2, dcbor: true, largeNegativeAsBigInt: true, reduceUnsafeNumbers: true, rejectCustomSimples: true, rejectDuplicateKeys: true, rejectUndefined: true, simplifyNegativeZero: true, stringNormalization: "NFC" };
function I2(e2) {
  const n2 = e2 < 0;
  return typeof e2 == "bigint" ? [n2 ? -e2 - 1n : e2, n2] : [n2 ? -e2 - 1 : e2, n2];
}
function p2(e2, n2, t3) {
  if (t3.rejectFloats) throw new Error(`Attempt to encode an unwanted floating point number: ${e2}`);
  if (isNaN(e2)) n2.writeUint8(O), n2.writeUint16(32256);
  else if (!t3.float64 && Math.fround(e2) === e2) {
    const r2 = s2(e2);
    r2 === null ? (n2.writeUint8(h2), n2.writeFloat32(e2)) : (n2.writeUint8(O), n2.writeUint16(r2));
  } else n2.writeUint8(B), n2.writeFloat64(e2);
}
function a(e2, n2, t3) {
  const [r2, i3] = I2(e2);
  if (i3 && t3) throw new TypeError(`Negative size: ${e2}`);
  t3 ??= i3 ? f.NEG_INT : f.POS_INT, t3 <<= 5, r2 < 24 ? n2.writeUint8(t3 | r2) : r2 <= 255 ? (n2.writeUint8(t3 | o.ONE), n2.writeUint8(r2)) : r2 <= 65535 ? (n2.writeUint8(t3 | o.TWO), n2.writeUint16(r2)) : r2 <= 4294967295 ? (n2.writeUint8(t3 | o.FOUR), n2.writeUint32(r2)) : (n2.writeUint8(t3 | o.EIGHT), n2.writeBigUint64(BigInt(r2)));
}
function U2(e2, n2, t3) {
  typeof e2 == "number" ? a(e2, n2, f.TAG) : typeof e2 == "object" && !t3.ignoreOriginalEncoding && N.ENCODED in e2 ? n2.write(e2[N.ENCODED]) : e2 <= Number.MAX_SAFE_INTEGER ? a(Number(e2), n2, f.TAG) : (n2.writeUint8(f.TAG << 5 | o.EIGHT), n2.writeBigUint64(BigInt(e2)));
}
function l3(e2, n2, t3) {
  const [r2, i3] = I2(e2);
  if (t3.collapseBigInts && (!t3.largeNegativeAsBigInt || e2 >= -0x8000000000000000n)) {
    if (r2 <= 0xffffffffn) {
      a(Number(e2), n2);
      return;
    }
    if (r2 <= 0xffffffffffffffffn) {
      const E2 = (i3 ? f.NEG_INT : f.POS_INT) << 5;
      n2.writeUint8(E2 | o.EIGHT), n2.writeBigUint64(r2);
      return;
    }
  }
  if (t3.rejectBigInts) throw new Error(`Attempt to encode unwanted bigint: ${e2}`);
  const o5 = i3 ? I.NEG_BIGINT : I.POS_BIGINT, d4 = r2.toString(16), f6 = d4.length % 2 ? "0" : "";
  U2(o5, n2, t3);
  const c3 = b(f6 + d4);
  a(c3.length, n2, f.BYTE_STRING), n2.write(c3);
}
function z(e2, n2, t3) {
  t3.flushToZero && (e2 = i2(e2)), Object.is(e2, -0) ? t3.simplifyNegativeZero ? t3.avoidInts ? p2(0, n2, t3) : a(0, n2) : p2(e2, n2, t3) : !t3.avoidInts && Number.isSafeInteger(e2) ? a(e2, n2) : t3.reduceUnsafeNumbers && Math.floor(e2) === e2 && e2 >= S.MIN && e2 <= S.MAX ? l3(BigInt(e2), n2, t3) : p2(e2, n2, t3);
}
function K(e2, n2, t3) {
  const r2 = t3.stringNormalization ? e2.normalize(t3.stringNormalization) : e2, i3 = q.encode(r2);
  a(i3.length, n2, f.UTF8_STRING), n2.write(i3);
}
function H(e2, n2, t3) {
  const r2 = e2;
  F(r2, r2.length, f.ARRAY, n2, t3);
  for (const i3 of r2) b2(i3, n2, t3);
}
function Z(e2, n2) {
  const t3 = e2;
  a(t3.length, n2, f.BYTE_STRING), n2.write(t3);
}
var m = /* @__PURE__ */ new Map([[Array, H], [Uint8Array, Z]]);
function ie(e2, n2) {
  const t3 = m.get(e2);
  return m.set(e2, n2), t3;
}
function F(e2, n2, t3, r2, i3) {
  const o5 = s(e2);
  o5 && !i3.ignoreOriginalEncoding ? r2.write(o5) : a(n2, r2, t3);
}
function J(e2, n2, t3) {
  if (e2 === null) {
    n2.writeUint8(P);
    return;
  }
  if (!t3.ignoreOriginalEncoding && N.ENCODED in e2) {
    n2.write(e2[N.ENCODED]);
    return;
  }
  const r2 = m.get(e2.constructor);
  if (r2) {
    const o5 = r2(e2, n2, t3);
    o5 && ((typeof o5[0] == "bigint" || isFinite(Number(o5[0]))) && U2(o5[0], n2, t3), b2(o5[1], n2, t3));
    return;
  }
  if (typeof e2.toCBOR == "function") {
    const o5 = e2.toCBOR(n2, t3);
    o5 && ((typeof o5[0] == "bigint" || isFinite(Number(o5[0]))) && U2(o5[0], n2, t3), b2(o5[1], n2, t3));
    return;
  }
  if (typeof e2.toJSON == "function") {
    b2(e2.toJSON(), n2, t3);
    return;
  }
  const i3 = Object.entries(e2).map((o5) => [o5[0], o5[1], Y(o5[0], t3)]);
  t3.sortKeys && i3.sort(t3.sortKeys), F(e2, i3.length, f.MAP, n2, t3);
  for (const [o5, d4, f6] of i3) n2.write(f6), b2(d4, n2, t3);
}
function b2(e2, n2, t3) {
  switch (typeof e2) {
    case "number":
      z(e2, n2, t3);
      break;
    case "bigint":
      l3(e2, n2, t3);
      break;
    case "string":
      K(e2, n2, t3);
      break;
    case "boolean":
      n2.writeUint8(e2 ? C : j);
      break;
    case "undefined":
      if (t3.rejectUndefined) throw new Error("Attempt to encode unwanted undefined.");
      n2.writeUint8(W);
      break;
    case "object":
      J(e2, n2, t3);
      break;
    case "symbol":
      throw new TypeError(`Unknown symbol: ${e2.toString()}`);
    default:
      throw new TypeError(`Unknown type: ${typeof e2}, ${String(e2)}`);
  }
}
function Y(e2, n2 = {}) {
  const t3 = { ...k };
  n2.dcbor ? Object.assign(t3, $) : n2.cde && Object.assign(t3, R2), Object.assign(t3, n2);
  const r2 = new e(t3);
  return b2(e2, r2, t3), r2.read();
}

// node_modules/cbor2/lib/options.js
var o3 = ((e2) => (e2[e2.NEVER = -1] = "NEVER", e2[e2.PREFERRED = 0] = "PREFERRED", e2[e2.ALWAYS = 1] = "ALWAYS", e2))(o3 || {});

// node_modules/cbor2/lib/simple.js
var t = class _t {
  static KnownSimple = /* @__PURE__ */ new Map([[T.FALSE, false], [T.TRUE, true], [T.NULL, null], [T.UNDEFINED, void 0]]);
  value;
  constructor(e2) {
    this.value = e2;
  }
  static create(e2) {
    return _t.KnownSimple.has(e2) ? _t.KnownSimple.get(e2) : new _t(e2);
  }
  toCBOR(e2, i3) {
    if (i3.rejectCustomSimples) throw new Error(`Cannot encode non-standard Simple value: ${this.value}`);
    a(this.value, e2, f.SIMPLE_FLOAT);
  }
  toString() {
    return `simple(${this.value})`;
  }
  decode() {
    return _t.KnownSimple.has(this.value) ? _t.KnownSimple.get(this.value) : this;
  }
  [Symbol.for("nodejs.util.inspect.custom")](e2, i3, r2) {
    return `simple(${r2(this.value, i3)})`;
  }
};

// node_modules/cbor2/lib/decodeStream.js
var p3 = new TextDecoder("utf8", { fatal: true, ignoreBOM: true });
var y2 = class _y {
  static defaultOptions = { maxDepth: 1024, encoding: "hex", requirePreferred: false };
  #t;
  #r;
  #e = 0;
  #i;
  constructor(t3, r2) {
    if (this.#i = { ..._y.defaultOptions, ...r2 }, typeof t3 == "string") switch (this.#i.encoding) {
      case "hex":
        this.#t = b(t3);
        break;
      case "base64":
        this.#t = y(t3);
        break;
      default:
        throw new TypeError(`Encoding not implemented: "${this.#i.encoding}"`);
    }
    else this.#t = t3;
    this.#r = new DataView(this.#t.buffer, this.#t.byteOffset, this.#t.byteLength);
  }
  toHere(t3) {
    return R(this.#t, t3, this.#e);
  }
  *[Symbol.iterator]() {
    if (yield* this.#n(0), this.#e !== this.#t.length) throw new Error("Extra data in input");
  }
  *#n(t3) {
    if (t3++ > this.#i.maxDepth) throw new Error(`Maximum depth ${this.#i.maxDepth} exceeded`);
    const r2 = this.#e, c3 = this.#r.getUint8(this.#e++), i3 = c3 >> 5, n2 = c3 & 31;
    let e2 = n2, f6 = false, a3 = 0;
    switch (n2) {
      case o.ONE:
        if (a3 = 1, e2 = this.#r.getUint8(this.#e), i3 === f.SIMPLE_FLOAT) {
          if (e2 < 32) throw new Error(`Invalid simple encoding in extra byte: ${e2}`);
          f6 = true;
        } else if (this.#i.requirePreferred && e2 < 24) throw new Error(`Unexpectedly long integer encoding (1) for ${e2}`);
        break;
      case o.TWO:
        if (a3 = 2, i3 === f.SIMPLE_FLOAT) e2 = o2(this.#t, this.#e);
        else if (e2 = this.#r.getUint16(this.#e, false), this.#i.requirePreferred && e2 <= 255) throw new Error(`Unexpectedly long integer encoding (2) for ${e2}`);
        break;
      case o.FOUR:
        if (a3 = 4, i3 === f.SIMPLE_FLOAT) e2 = this.#r.getFloat32(this.#e, false);
        else if (e2 = this.#r.getUint32(this.#e, false), this.#i.requirePreferred && e2 <= 65535) throw new Error(`Unexpectedly long integer encoding (4) for ${e2}`);
        break;
      case o.EIGHT: {
        if (a3 = 8, i3 === f.SIMPLE_FLOAT) e2 = this.#r.getFloat64(this.#e, false);
        else if (e2 = this.#r.getBigUint64(this.#e, false), e2 <= Number.MAX_SAFE_INTEGER && (e2 = Number(e2)), this.#i.requirePreferred && e2 <= 4294967295) throw new Error(`Unexpectedly long integer encoding (8) for ${e2}`);
        break;
      }
      case 28:
      case 29:
      case 30:
        throw new Error(`Additional info not implemented: ${n2}`);
      case o.INDEFINITE:
        switch (i3) {
          case f.POS_INT:
          case f.NEG_INT:
          case f.TAG:
            throw new Error(`Invalid indefinite encoding for MT ${i3}`);
          case f.SIMPLE_FLOAT:
            yield [i3, n2, N.BREAK, r2, 0];
            return;
        }
        e2 = 1 / 0;
        break;
      default:
        f6 = true;
    }
    switch (this.#e += a3, i3) {
      case f.POS_INT:
        yield [i3, n2, e2, r2, a3];
        break;
      case f.NEG_INT:
        yield [i3, n2, typeof e2 == "bigint" ? -1n - e2 : -1 - Number(e2), r2, a3];
        break;
      case f.BYTE_STRING:
        e2 === 1 / 0 ? yield* this.#s(i3, t3, r2) : yield [i3, n2, this.#a(e2), r2, e2];
        break;
      case f.UTF8_STRING:
        e2 === 1 / 0 ? yield* this.#s(i3, t3, r2) : yield [i3, n2, p3.decode(this.#a(e2)), r2, e2];
        break;
      case f.ARRAY:
        if (e2 === 1 / 0) yield* this.#s(i3, t3, r2, false);
        else {
          const o5 = Number(e2);
          yield [i3, n2, o5, r2, a3];
          for (let h5 = 0; h5 < o5; h5++) yield* this.#n(t3 + 1);
        }
        break;
      case f.MAP:
        if (e2 === 1 / 0) yield* this.#s(i3, t3, r2, false);
        else {
          const o5 = Number(e2);
          yield [i3, n2, o5, r2, a3];
          for (let h5 = 0; h5 < o5; h5++) yield* this.#n(t3), yield* this.#n(t3);
        }
        break;
      case f.TAG:
        yield [i3, n2, e2, r2, a3], yield* this.#n(t3);
        break;
      case f.SIMPLE_FLOAT: {
        const o5 = e2;
        f6 && (e2 = t.create(Number(e2))), yield [i3, n2, e2, r2, o5];
        break;
      }
    }
  }
  #a(t3) {
    const r2 = R(this.#t, this.#e, this.#e += t3);
    if (r2.length !== t3) throw new Error(`Unexpected end of stream reading ${t3} bytes, got ${r2.length}`);
    return r2;
  }
  *#s(t3, r2, c3, i3 = true) {
    for (yield [t3, o.INDEFINITE, 1 / 0, c3, 1 / 0]; ; ) {
      const n2 = this.#n(r2), e2 = n2.next(), [f6, a3, o5] = e2.value;
      if (o5 === N.BREAK) {
        yield e2.value, n2.next();
        return;
      }
      if (i3) {
        if (f6 !== t3) throw new Error(`Unmatched major type.  Expected ${t3}, got ${f6}.`);
        if (a3 === o.INDEFINITE) throw new Error("New stream started in typed stream");
      }
      yield e2.value, yield* n2;
    }
  }
};

// node_modules/cbor2/lib/container.js
var v = /* @__PURE__ */ new Map([[o.ZERO, 1], [o.ONE, 2], [o.TWO, 3], [o.FOUR, 5], [o.EIGHT, 9]]);
var A2 = new Uint8Array(0);
function k2(d4, r2) {
  return !r2.boxed && !r2.preferMap && d4.every(([i3]) => typeof i3 == "string") ? Object.fromEntries(d4) : new Map(d4);
}
var w = class _w {
  static defaultDecodeOptions = { ...y2.defaultOptions, ParentType: _w, boxed: false, cde: false, dcbor: false, diagnosticSizes: o3.PREFERRED, convertUnsafeIntsToFloat: false, createObject: k2, pretty: false, preferMap: false, rejectLargeNegatives: false, rejectBigInts: false, rejectDuplicateKeys: false, rejectFloats: false, rejectInts: false, rejectLongLoundNaN: false, rejectLongFloats: false, rejectNegativeZero: false, rejectSimple: false, rejectStreaming: false, rejectStringsNotNormalizedAs: null, rejectSubnormals: false, rejectUndefined: false, rejectUnsafeFloatInts: false, saveOriginal: false, sortKeys: null };
  static cdeDecodeOptions = { cde: true, rejectStreaming: true, requirePreferred: true, sortKeys: f4 };
  static dcborDecodeOptions = { ...this.cdeDecodeOptions, dcbor: true, convertUnsafeIntsToFloat: true, rejectDuplicateKeys: true, rejectLargeNegatives: true, rejectLongLoundNaN: true, rejectLongFloats: true, rejectNegativeZero: true, rejectSimple: true, rejectUndefined: true, rejectUnsafeFloatInts: true, rejectStringsNotNormalizedAs: "NFC" };
  parent;
  mt;
  ai;
  left;
  offset;
  count = 0;
  children = [];
  depth = 0;
  #e;
  #t = null;
  constructor(r2, i3, e2, t3) {
    if ([this.mt, this.ai, , this.offset] = r2, this.left = i3, this.parent = e2, this.#e = t3, e2 && (this.depth = e2.depth + 1), this.mt === f.MAP && (this.#e.sortKeys || this.#e.rejectDuplicateKeys) && (this.#t = []), this.#e.rejectStreaming && this.ai === o.INDEFINITE) throw new Error("Streaming not supported");
  }
  get isStreaming() {
    return this.left === 1 / 0;
  }
  get done() {
    return this.left === 0;
  }
  static create(r2, i3, e2, t3) {
    const [s3, l6, n2, c3] = r2;
    switch (s3) {
      case f.POS_INT:
      case f.NEG_INT: {
        if (e2.rejectInts) throw new Error(`Unexpected integer: ${n2}`);
        if (e2.rejectLargeNegatives && n2 < -0x8000000000000000n) throw new Error(`Invalid 65bit negative number: ${n2}`);
        let o5 = n2;
        return e2.convertUnsafeIntsToFloat && o5 >= S.MIN && o5 <= S.MAX && (o5 = Number(n2)), e2.boxed ? d(o5, t3.toHere(c3)) : o5;
      }
      case f.SIMPLE_FLOAT:
        if (l6 > o.ONE) {
          if (e2.rejectFloats) throw new Error(`Decoding unwanted floating point number: ${n2}`);
          if (e2.rejectNegativeZero && Object.is(n2, -0)) throw new Error("Decoding negative zero");
          if (e2.rejectLongLoundNaN && isNaN(n2)) {
            const o5 = t3.toHere(c3);
            if (o5.length !== 3 || o5[1] !== 126 || o5[2] !== 0) throw new Error(`Invalid NaN encoding: "${A(o5)}"`);
          }
          if (e2.rejectSubnormals && l2(t3.toHere(c3 + 1)), e2.rejectLongFloats) {
            const o5 = Y(n2, { chunkSize: 9, reduceUnsafeNumbers: e2.rejectUnsafeFloatInts });
            if (o5[0] >> 5 !== s3) throw new Error(`Should have been encoded as int, not float: ${n2}`);
            if (o5.length < v.get(l6)) throw new Error(`Number should have been encoded shorter: ${n2}`);
          }
          if (typeof n2 == "number" && e2.boxed) return d(n2, t3.toHere(c3));
        } else {
          if (e2.rejectSimple && n2 instanceof t) throw new Error(`Invalid simple value: ${n2}`);
          if (e2.rejectUndefined && n2 === void 0) throw new Error("Unexpected undefined");
        }
        return n2;
      case f.BYTE_STRING:
      case f.UTF8_STRING:
        if (n2 === 1 / 0) return new e2.ParentType(r2, 1 / 0, i3, e2);
        if (e2.rejectStringsNotNormalizedAs && typeof n2 == "string") {
          const o5 = n2.normalize(e2.rejectStringsNotNormalizedAs);
          if (n2 !== o5) throw new Error(`String not normalized as "${e2.rejectStringsNotNormalizedAs}", got [${U(n2)}] instead of [${U(o5)}]`);
        }
        return e2.boxed ? d(n2, t3.toHere(c3)) : n2;
      case f.ARRAY:
        return new e2.ParentType(r2, n2, i3, e2);
      case f.MAP:
        return new e2.ParentType(r2, n2 * 2, i3, e2);
      case f.TAG: {
        const o5 = new e2.ParentType(r2, 1, i3, e2);
        return o5.children = new i(n2), o5;
      }
    }
    throw new TypeError(`Invalid major type: ${s3}`);
  }
  static decodeToEncodeOpts(r2) {
    return { ...k, avoidInts: r2.rejectInts, float64: !r2.rejectLongFloats, flushToZero: r2.rejectSubnormals, largeNegativeAsBigInt: r2.rejectLargeNegatives, sortKeys: r2.sortKeys };
  }
  push(r2, i3, e2) {
    if (this.children.push(r2), this.#t) {
      const t3 = f2(r2) || i3.toHere(e2);
      this.#t.push(t3);
    }
    return --this.left;
  }
  replaceLast(r2, i3, e2) {
    let t3, s3 = -1 / 0;
    if (this.children instanceof i ? (s3 = 0, t3 = this.children.contents, this.children.contents = r2) : (s3 = this.children.length - 1, t3 = this.children[s3], this.children[s3] = r2), this.#t) {
      const l6 = f2(r2) || e2.toHere(i3.offset);
      this.#t[s3] = l6;
    }
    return t3;
  }
  convert(r2) {
    let i3;
    switch (this.mt) {
      case f.ARRAY:
        i3 = this.children;
        break;
      case f.MAP: {
        const e2 = this.#r();
        if (this.#e.sortKeys) {
          let t3;
          for (const s3 of e2) {
            if (t3 && this.#e.sortKeys(t3, s3) >= 0) throw new Error(`Duplicate or out of order key: "0x${s3[2]}"`);
            t3 = s3;
          }
        } else if (this.#e.rejectDuplicateKeys) {
          const t3 = /* @__PURE__ */ new Set();
          for (const [s3, l6, n2] of e2) {
            const c3 = A(n2);
            if (t3.has(c3)) throw new Error(`Duplicate key: "0x${c3}"`);
            t3.add(c3);
          }
        }
        i3 = this.#e.createObject(e2, this.#e);
        break;
      }
      case f.BYTE_STRING:
        return d2(this.children);
      case f.UTF8_STRING: {
        const e2 = this.children.join("");
        i3 = this.#e.boxed ? d(e2, r2.toHere(this.offset)) : e2;
        break;
      }
      case f.TAG:
        i3 = this.children.decode(this.#e);
        break;
      default:
        throw new TypeError(`Invalid mt on convert: ${this.mt}`);
    }
    return this.#e.saveOriginal && i3 && typeof i3 == "object" && u(i3, r2.toHere(this.offset)), i3;
  }
  #r() {
    const r2 = this.children, i3 = r2.length;
    if (i3 % 2) throw new Error("Missing map value");
    const e2 = new Array(i3 / 2);
    if (this.#t) for (let t3 = 0; t3 < i3; t3 += 2) e2[t3 >> 1] = [r2[t3], r2[t3 + 1], this.#t[t3]];
    else for (let t3 = 0; t3 < i3; t3 += 2) e2[t3 >> 1] = [r2[t3], r2[t3 + 1], A2];
    return e2;
  }
};

// node_modules/cbor2/lib/diagnostic.js
var O2 = "  ";
var y3 = new TextEncoder();
var g2 = class extends w {
  close = "";
  quote = '"';
  get isEmptyStream() {
    return (this.mt === f.UTF8_STRING || this.mt === f.BYTE_STRING) && this.count === 0;
  }
};
function a2(m3, l6, n2, p5) {
  let t3 = "";
  if (l6 === o.INDEFINITE) t3 += "_";
  else {
    if (p5.diagnosticSizes === o3.NEVER) return "";
    {
      let r2 = p5.diagnosticSizes === o3.ALWAYS;
      if (!r2) {
        let e2 = o.ZERO;
        if (Object.is(n2, -0)) e2 = o.TWO;
        else if (m3 === f.POS_INT || m3 === f.NEG_INT) {
          const T2 = n2 < 0, u2 = typeof n2 == "bigint" ? 1n : 1, o5 = T2 ? -n2 - u2 : n2;
          o5 <= 23 ? e2 = Number(o5) : o5 <= 255 ? e2 = o.ONE : o5 <= 65535 ? e2 = o.TWO : o5 <= 4294967295 ? e2 = o.FOUR : e2 = o.EIGHT;
        } else isFinite(n2) ? Math.fround(n2) === n2 ? s2(n2) == null ? e2 = o.FOUR : e2 = o.TWO : e2 = o.EIGHT : e2 = o.TWO;
        r2 = e2 !== l6;
      }
      r2 && (t3 += "_", l6 < o.ONE ? t3 += "i" : t3 += String(l6 - 24));
    }
  }
  return t3;
}
function M(m3, l6) {
  const n2 = { ...w.defaultDecodeOptions, ...l6, ParentType: g2 }, p5 = new y2(m3, n2);
  let t3, r2, e2 = "";
  for (const T2 of p5) {
    const [u2, o5, i3] = T2;
    switch (t3 && (t3.count > 0 && i3 !== N.BREAK && (t3.mt === f.MAP && t3.count % 2 ? e2 += ": " : (e2 += ",", n2.pretty || (e2 += " "))), n2.pretty && (t3.mt !== f.MAP || t3.count % 2 === 0) && (e2 += `
${O2.repeat(t3.depth + 1)}`)), r2 = w.create(T2, t3, n2, p5), u2) {
      case f.POS_INT:
      case f.NEG_INT:
        e2 += String(i3), e2 += a2(u2, o5, i3, n2);
        break;
      case f.SIMPLE_FLOAT:
        if (i3 !== N.BREAK) if (typeof i3 == "number") {
          const c3 = Object.is(i3, -0) ? "-0.0" : String(i3);
          e2 += c3, isFinite(i3) && !/[.e]/.test(c3) && (e2 += ".0"), e2 += a2(u2, o5, i3, n2);
        } else i3 instanceof t ? (e2 += "simple(", e2 += String(i3.value), e2 += a2(f.POS_INT, o5, i3.value, n2), e2 += ")") : e2 += String(i3);
        break;
      case f.BYTE_STRING:
        i3 === 1 / 0 ? (e2 += "(_ ", r2.close = ")", r2.quote = "'") : (e2 += "h'", e2 += A(i3), e2 += "'", e2 += a2(f.POS_INT, o5, i3.length, n2));
        break;
      case f.UTF8_STRING:
        i3 === 1 / 0 ? (e2 += "(_ ", r2.close = ")") : (e2 += JSON.stringify(i3), e2 += a2(f.POS_INT, o5, y3.encode(i3).length, n2));
        break;
      case f.ARRAY: {
        e2 += "[";
        const c3 = a2(f.POS_INT, o5, i3, n2);
        e2 += c3, c3 && (e2 += " "), n2.pretty && i3 ? r2.close = `
${O2.repeat(r2.depth)}]` : r2.close = "]";
        break;
      }
      case f.MAP: {
        e2 += "{";
        const c3 = a2(f.POS_INT, o5, i3, n2);
        e2 += c3, c3 && (e2 += " "), n2.pretty && i3 ? r2.close = `
${O2.repeat(r2.depth)}}` : r2.close = "}";
        break;
      }
      case f.TAG:
        e2 += String(i3), e2 += a2(f.POS_INT, o5, i3, n2), e2 += "(", r2.close = ")";
        break;
    }
    if (r2 === N.BREAK) if (t3?.isStreaming) t3.left = 0;
    else throw new Error("Unexpected BREAK");
    else t3 && (t3.count++, t3.left--);
    for (r2 instanceof g2 && (t3 = r2); t3?.done; ) {
      if (t3.isEmptyStream) e2 = e2.slice(0, -3), e2 += `${t3.quote}${t3.quote}_`;
      else {
        if (t3.mt === f.MAP && t3.count % 2 !== 0) throw new Error(`Odd streaming map size: ${t3.count}`);
        e2 += t3.close;
      }
      t3 = t3.parent;
    }
  }
  return e2;
}

// node_modules/cbor2/lib/comment.js
var H2 = new TextDecoder();
var A3 = class extends w {
  depth = 0;
  leaf = false;
  value;
  length;
  [N.ENCODED];
  constructor(a3, f6, e2, n2) {
    super(a3, f6, e2, n2), this.parent ? this.depth = this.parent.depth + 1 : this.depth = n2.initialDepth, [, , this.value, , this.length] = a3;
  }
  numBytes() {
    switch (this.ai) {
      case o.ONE:
        return 1;
      case o.TWO:
        return 2;
      case o.FOUR:
        return 4;
      case o.EIGHT:
        return 8;
    }
    return 0;
  }
};
function k3(t3) {
  return t3 instanceof A3;
}
function O3(t3, a3) {
  return t3 === 1 / 0 ? "Indefinite" : a3 ? `${t3} ${a3}${t3 !== 1 && t3 !== 1n ? "s" : ""}` : String(t3);
}
function y4(t3) {
  return "".padStart(t3, " ");
}
function x2(t3, a3, f6) {
  let e2 = "";
  e2 += y4(t3.depth * 2);
  const n2 = f2(t3);
  e2 += A(n2.subarray(0, 1));
  const r2 = t3.numBytes();
  r2 && (e2 += " ", e2 += A(n2.subarray(1, r2 + 1))), e2 = e2.padEnd(a3.minCol + 1, " "), e2 += "-- ", f6 !== void 0 && (e2 += y4(t3.depth * 2), f6 !== "" && (e2 += `[${f6}] `));
  let p5 = false;
  const [s3] = t3.children;
  switch (t3.mt) {
    case f.POS_INT:
      e2 += `Unsigned: ${s3}`, typeof s3 == "bigint" && (e2 += "n");
      break;
    case f.NEG_INT:
      e2 += `Negative: ${s3}`, typeof s3 == "bigint" && (e2 += "n");
      break;
    case f.BYTE_STRING:
      e2 += `Bytes (Length: ${O3(t3.length)})`;
      break;
    case f.UTF8_STRING:
      e2 += `UTF8 (Length: ${O3(t3.length)})`, t3.length !== 1 / 0 && (e2 += `: ${JSON.stringify(s3)}`);
      break;
    case f.ARRAY:
      e2 += `Array (Length: ${O3(t3.value, "item")})`;
      break;
    case f.MAP:
      e2 += `Map (Length: ${O3(t3.value, "pair")})`;
      break;
    case f.TAG: {
      e2 += `Tag #${t3.value}`;
      const o5 = t3.children, [m3] = o5.contents.children, i3 = new i(o5.tag, m3);
      u(i3, n2);
      const l6 = i3.comment(a3, t3.depth);
      l6 && (e2 += ": ", e2 += l6), p5 ||= i3.noChildren;
      break;
    }
    case f.SIMPLE_FLOAT:
      s3 === N.BREAK ? e2 += "BREAK" : t3.ai > o.ONE ? Object.is(s3, -0) ? e2 += "Float: -0" : e2 += `Float: ${s3}` : (e2 += "Simple: ", s3 instanceof t ? e2 += s3.value : e2 += s3);
      break;
  }
  if (!p5) if (t3.leaf) {
    if (e2 += `
`, n2.length > r2 + 1) {
      const o5 = y4((t3.depth + 1) * 2), m3 = f3(n2);
      if (m3?.length) {
        m3.sort((l6, c3) => {
          const g3 = l6[0] - c3[0];
          return g3 || c3[1] - l6[1];
        });
        let i3 = 0;
        for (const [l6, c3, g3] of m3) if (!(l6 < i3)) {
          if (i3 = l6 + c3, g3 === "<<") {
            e2 += y4(a3.minCol + 1), e2 += "--", e2 += o5, e2 += "<< ";
            const d4 = R(n2, l6, l6 + c3), h5 = f3(d4);
            if (h5) {
              const $2 = h5.findIndex(([w2, D2, v2]) => w2 === 0 && D2 === c3 && v2 === "<<");
              $2 >= 0 && h5.splice($2, 1);
            }
            e2 += M(d4), e2 += ` >>
`, e2 += L(d4, { initialDepth: t3.depth + 1, minCol: a3.minCol, noPrefixHex: true });
            continue;
          } else g3 === "'" && (e2 += y4(a3.minCol + 1), e2 += "--", e2 += o5, e2 += "'", e2 += H2.decode(n2.subarray(l6, l6 + c3)), e2 += `'
`);
          if (l6 > r2) for (let d4 = l6; d4 < l6 + c3; d4 += 8) {
            const h5 = Math.min(d4 + 8, l6 + c3);
            e2 += o5, e2 += A(n2.subarray(d4, h5)), e2 += `
`;
          }
        }
      } else for (let i3 = r2 + 1; i3 < n2.length; i3 += 8) e2 += o5, e2 += A(n2.subarray(i3, i3 + 8)), e2 += `
`;
    }
  } else {
    e2 += `
`;
    let o5 = 0;
    for (const m3 of t3.children) {
      if (k3(m3)) {
        let i3 = String(o5);
        t3.mt === f.MAP ? i3 = o5 % 2 ? `val ${(o5 - 1) / 2}` : `key ${o5 / 2}` : t3.mt === f.TAG && (i3 = ""), e2 += x2(m3, a3, i3);
      }
      o5++;
    }
  }
  return e2;
}
var q2 = { ...w.defaultDecodeOptions, initialDepth: 0, noPrefixHex: false, minCol: 0 };
function L(t3, a3) {
  const f6 = { ...q2, ...a3, ParentType: A3, saveOriginal: true }, e2 = new y2(t3, f6);
  let n2, r2;
  for (const s3 of e2) {
    if (r2 = w.create(s3, n2, f6, e2), s3[2] === N.BREAK) if (n2?.isStreaming) n2.left = 1;
    else throw new Error("Unexpected BREAK");
    if (!k3(r2)) {
      const i3 = new A3(s3, 0, n2, f6);
      i3.leaf = true, i3.children.push(r2), u(i3, e2.toHere(s3[3])), r2 = i3;
    }
    let o5 = (r2.depth + 1) * 2;
    const m3 = r2.numBytes();
    for (m3 && (o5 += 1, o5 += m3 * 2), f6.minCol = Math.max(f6.minCol, o5), n2 && n2.push(r2, e2, s3[3]), n2 = r2; n2?.done; ) r2 = n2, r2.leaf || u(r2, e2.toHere(r2.offset)), { parent: n2 } = n2;
  }
  a3 && (a3.minCol = f6.minCol);
  let p5 = f6.noPrefixHex ? "" : `0x${A(e2.toHere(0))}
`;
  return p5 += x2(r2, f6), p5;
}

// node_modules/cbor2/lib/types.js
var B2 = !h();
function S2(e2) {
  if (typeof e2 == "object" && e2) {
    if (e2.constructor !== Number) throw new Error(`Expected number: ${e2}`);
  } else if (typeof e2 != "number") throw new Error(`Expected number: ${e2}`);
}
function f5(e2) {
  if (typeof e2 == "object" && e2) {
    if (e2.constructor !== String) throw new Error(`Expected string: ${e2}`);
  } else if (typeof e2 != "string") throw new Error(`Expected string: ${e2}`);
}
function l4(e2) {
  if (!(e2 instanceof Uint8Array)) throw new Error(`Expected Uint8Array: ${e2}`);
}
function U3(e2) {
  if (!Array.isArray(e2)) throw new Error(`Expected Array: ${e2}`);
}
ie(Map, (e2, r2, n2) => {
  const t3 = [...e2.entries()].map((o5) => [o5[0], o5[1], Y(o5[0], n2)]);
  if (n2.rejectDuplicateKeys) {
    const o5 = /* @__PURE__ */ new Set();
    for (const [d4, u2, y5] of t3) {
      const g3 = A(y5);
      if (o5.has(g3)) throw new Error(`Duplicate map key: 0x${g3}`);
      o5.add(g3);
    }
  }
  n2.sortKeys && t3.sort(n2.sortKeys), F(e2, e2.size, f.MAP, r2, n2);
  for (const [o5, d4, u2] of t3) r2.write(u2), b2(d4, r2, n2);
});
function h3(e2) {
  return f5(e2.contents), new Date(e2.contents);
}
h3.comment = (e2) => (f5(e2.contents), `(String Date) ${new Date(e2.contents).toISOString()}`), i.registerDecoder(I.DATE_STRING, h3);
function O4(e2) {
  return S2(e2.contents), new Date(e2.contents * 1e3);
}
O4.comment = (e2) => (S2(e2.contents), `(Epoch Date) ${new Date(e2.contents * 1e3).toISOString()}`), i.registerDecoder(I.DATE_EPOCH, O4), ie(Date, (e2) => [I.DATE_EPOCH, e2.valueOf() / 1e3]);
function p4(e2, r2, n2) {
  if (l4(r2.contents), n2.rejectBigInts) throw new Error(`Decoding unwanted big integer: ${r2}(h'${A(r2.contents)}')`);
  if (n2.requirePreferred && r2.contents[0] === 0) throw new Error(`Decoding overly-large bigint: ${r2.tag}(h'${A(r2.contents)})`);
  let t3 = r2.contents.reduce((o5, d4) => o5 << 8n | BigInt(d4), 0n);
  if (e2 && (t3 = -1n - t3), n2.requirePreferred && t3 >= Number.MIN_SAFE_INTEGER && t3 <= Number.MAX_SAFE_INTEGER) throw new Error(`Decoding bigint that could have been int: ${t3}n`);
  return n2.boxed ? d(t3, r2.contents) : t3;
}
var N2 = p4.bind(null, false);
var _ = p4.bind(null, true);
N2.comment = (e2, r2) => `(Positive BigInt) ${p4(false, e2, r2)}n`, _.comment = (e2, r2) => `(Negative BigInt) ${p4(true, e2, r2)}n`, i.registerDecoder(I.POS_BIGINT, N2), i.registerDecoder(I.NEG_BIGINT, _);
function I3(e2, r2) {
  return l4(e2.contents), e2;
}
I3.comment = (e2, r2, n2) => {
  l4(e2.contents);
  const t3 = { ...r2, initialDepth: n2 + 2, noPrefixHex: true }, o5 = f2(e2);
  let u2 = 2 ** ((o5[0] & 31) - 24) + 1;
  const y5 = o5[u2] & 31;
  let g3 = A(o5.subarray(u2, ++u2));
  y5 >= 24 && (g3 += " ", g3 += A(o5.subarray(u2, u2 + 2 ** (y5 - 24)))), t3.minCol = Math.max(t3.minCol, (n2 + 1) * 2 + g3.length);
  const b3 = L(e2.contents, t3);
  let T2 = `Embedded CBOR
`;
  return T2 += `${"".padStart((n2 + 1) * 2, " ")}${g3}`.padEnd(t3.minCol + 1, " "), T2 += `-- Bytes (Length: ${e2.contents.length})
`, T2 += b3, T2;
}, I3.noChildren = true, i.registerDecoder(I.CBOR, I3), i.registerDecoder(I.URI, (e2) => (f5(e2.contents), new URL(e2.contents)), "URI"), ie(URL, (e2) => [I.URI, e2.toString()]), i.registerDecoder(I.BASE64URL, (e2) => (f5(e2.contents), x(e2.contents)), "Base64url-encoded"), i.registerDecoder(I.BASE64, (e2) => (f5(e2.contents), y(e2.contents)), "Base64-encoded"), i.registerDecoder(35, (e2) => (f5(e2.contents), new RegExp(e2.contents)), "RegExp"), i.registerDecoder(21065, (e2) => {
  f5(e2.contents);
  const r2 = `^(?:${e2.contents})$`;
  return new RegExp(r2, "u");
}, "I-RegExp"), i.registerDecoder(I.REGEXP, (e2) => {
  if (U3(e2.contents), e2.contents.length < 1 || e2.contents.length > 2) throw new Error(`Invalid RegExp Array: ${e2.contents}`);
  return new RegExp(e2.contents[0], e2.contents[1]);
}, "RegExp"), ie(RegExp, (e2) => [I.REGEXP, [e2.source, e2.flags]]), i.registerDecoder(64, (e2) => (l4(e2.contents), e2.contents), "uint8 Typed Array");
function c2(e2, r2, n2) {
  l4(e2.contents);
  let t3 = e2.contents.length;
  if (t3 % r2.BYTES_PER_ELEMENT !== 0) throw new Error(`Number of bytes must be divisible by ${r2.BYTES_PER_ELEMENT}, got: ${t3}`);
  t3 /= r2.BYTES_PER_ELEMENT;
  const o5 = new r2(t3), d4 = new DataView(e2.contents.buffer, e2.contents.byteOffset, e2.contents.byteLength), u2 = d4[`get${r2.name.replace(/Array/, "")}`].bind(d4);
  for (let y5 = 0; y5 < t3; y5++) o5[y5] = u2(y5 * r2.BYTES_PER_ELEMENT, n2);
  return o5;
}
function E(e2, r2, n2, t3, o5) {
  const d4 = o5.forceEndian ?? B2;
  if (U2(d4 ? r2 : n2, e2, o5), a(t3.byteLength, e2, f.BYTE_STRING), B2 === d4) e2.write(new Uint8Array(t3.buffer, t3.byteOffset, t3.byteLength));
  else {
    const y5 = `write${t3.constructor.name.replace(/Array/, "")}`, g3 = e2[y5].bind(e2);
    for (const b3 of t3) g3(b3, d4);
  }
}
i.registerDecoder(65, (e2) => c2(e2, Uint16Array, false), "uint16, big endian, Typed Array"), i.registerDecoder(66, (e2) => c2(e2, Uint32Array, false), "uint32, big endian, Typed Array"), i.registerDecoder(67, (e2) => c2(e2, BigUint64Array, false), "uint64, big endian, Typed Array"), i.registerDecoder(68, (e2) => (l4(e2.contents), new Uint8ClampedArray(e2.contents)), "uint8 Typed Array, clamped arithmetic"), ie(Uint8ClampedArray, (e2) => [68, new Uint8Array(e2.buffer, e2.byteOffset, e2.byteLength)]), i.registerDecoder(69, (e2) => c2(e2, Uint16Array, true), "uint16, little endian, Typed Array"), ie(Uint16Array, (e2, r2, n2) => E(r2, 69, 65, e2, n2)), i.registerDecoder(70, (e2) => c2(e2, Uint32Array, true), "uint32, little endian, Typed Array"), ie(Uint32Array, (e2, r2, n2) => E(r2, 70, 66, e2, n2)), i.registerDecoder(71, (e2) => c2(e2, BigUint64Array, true), "uint64, little endian, Typed Array"), ie(BigUint64Array, (e2, r2, n2) => E(r2, 71, 67, e2, n2)), i.registerDecoder(72, (e2) => (l4(e2.contents), new Int8Array(e2.contents)), "sint8 Typed Array"), ie(Int8Array, (e2) => [72, new Uint8Array(e2.buffer, e2.byteOffset, e2.byteLength)]), i.registerDecoder(73, (e2) => c2(e2, Int16Array, false), "sint16, big endian, Typed Array"), i.registerDecoder(74, (e2) => c2(e2, Int32Array, false), "sint32, big endian, Typed Array"), i.registerDecoder(75, (e2) => c2(e2, BigInt64Array, false), "sint64, big endian, Typed Array"), i.registerDecoder(77, (e2) => c2(e2, Int16Array, true), "sint16, little endian, Typed Array"), ie(Int16Array, (e2, r2, n2) => E(r2, 77, 73, e2, n2)), i.registerDecoder(78, (e2) => c2(e2, Int32Array, true), "sint32, little endian, Typed Array"), ie(Int32Array, (e2, r2, n2) => E(r2, 78, 74, e2, n2)), i.registerDecoder(79, (e2) => c2(e2, BigInt64Array, true), "sint64, little endian, Typed Array"), ie(BigInt64Array, (e2, r2, n2) => E(r2, 79, 75, e2, n2)), i.registerDecoder(81, (e2) => c2(e2, Float32Array, false), "IEEE 754 binary32, big endian, Typed Array"), i.registerDecoder(82, (e2) => c2(e2, Float64Array, false), "IEEE 754 binary64, big endian, Typed Array"), i.registerDecoder(85, (e2) => c2(e2, Float32Array, true), "IEEE 754 binary32, little endian, Typed Array"), ie(Float32Array, (e2, r2, n2) => E(r2, 85, 81, e2, n2)), i.registerDecoder(86, (e2) => c2(e2, Float64Array, true), "IEEE 754 binary64, big endian, Typed Array"), ie(Float64Array, (e2, r2, n2) => E(r2, 86, 82, e2, n2)), i.registerDecoder(I.SET, (e2, r2) => {
  if (U3(e2.contents), r2.sortKeys) {
    const n2 = w.decodeToEncodeOpts(r2);
    let t3 = null;
    for (const o5 of e2.contents) {
      const d4 = [o5, void 0, Y(o5, n2)];
      if (t3 && r2.sortKeys(t3, d4) >= 0) throw new Error(`Set items out of order in tag #${I.SET}`);
      t3 = d4;
    }
  }
  return new Set(e2.contents);
}, "Set"), ie(Set, (e2, r2, n2) => {
  let t3 = [...e2];
  if (n2.sortKeys) {
    const o5 = t3.map((d4) => [d4, void 0, Y(d4, n2)]);
    o5.sort(n2.sortKeys), t3 = o5.map(([d4]) => d4);
  }
  return [I.SET, t3];
}), i.registerDecoder(I.JSON, (e2) => (f5(e2.contents), JSON.parse(e2.contents)), "JSON-encoded"), i.registerDecoder(I.SELF_DESCRIBED, (e2) => e2.contents, "Self-Described"), i.registerDecoder(I.INVALID_16, () => {
  throw new Error(`Tag always invalid: ${I.INVALID_16}`);
}, "Invalid"), i.registerDecoder(I.INVALID_32, () => {
  throw new Error(`Tag always invalid: ${I.INVALID_32}`);
}, "Invalid"), i.registerDecoder(I.INVALID_64, () => {
  throw new Error(`Tag always invalid: ${I.INVALID_64}`);
}, "Invalid");
function D(e2) {
  throw new Error(`Encoding ${e2.constructor.name} intentionally unimplmented.  It is not concrete enough to interoperate.  Convert to Uint8Array first.`);
}
ie(ArrayBuffer, D), ie(DataView, D), typeof SharedArrayBuffer < "u" && ie(SharedArrayBuffer, D);
function m2(e2) {
  return [NaN, e2.valueOf()];
}
ie(Boolean, m2), ie(Number, m2), ie(String, m2), ie(BigInt, m2);

// node_modules/cbor2/lib/decoder.js
function O5(a3, i3 = {}) {
  const n2 = { ...w.defaultDecodeOptions };
  if (i3.dcbor ? Object.assign(n2, w.dcborDecodeOptions) : i3.cde && Object.assign(n2, w.cdeDecodeOptions), Object.assign(n2, i3), Object.hasOwn(n2, "rejectLongNumbers")) throw new TypeError("rejectLongNumbers has changed to requirePreferred");
  n2.boxed && (n2.saveOriginal = true);
  const t3 = new y2(a3, n2);
  let e2, r2;
  for (const s3 of t3) {
    if (r2 = w.create(s3, e2, n2, t3), s3[2] === N.BREAK) if (e2?.isStreaming) e2.left = 0;
    else throw new Error("Unexpected BREAK");
    else e2 && e2.push(r2, t3, s3[3]);
    for (r2 instanceof w && (e2 = r2); e2?.done; ) {
      r2 = e2.convert(t3);
      const c3 = e2.parent;
      c3?.replaceLast(r2, e2, t3), e2 = c3;
    }
  }
  return r2;
}

// node_modules/cbor2/lib/index.js
var { cdeDecodeOptions: r, dcborDecodeOptions: n, defaultDecodeOptions: d3 } = w;

// node_modules/@concordium/web-sdk/lib/esm/types/cbor.js
function registerCBOREncoders() {
  CborAccountAddress_exports.registerCBOREncoder();
  TokenAmount_exports.registerCBOREncoder();
  CborMemo_exports.registerCBOREncoder();
  TokenMetadataUrl_exports.registerCBOREncoder();
}
function removeUndefined(value) {
  if (value === null) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(removeUndefined);
  }
  if (typeof value !== "object" || Object.getPrototypeOf(value) !== Object.prototype) {
    return value;
  }
  return Object.entries(value).reduce((result, [key, val]) => {
    if (val !== void 0) {
      result[key] = removeUndefined(val);
    }
    return result;
  }, {});
}
function cborEncode(value) {
  registerCBOREncoders();
  const processedValue = removeUndefined(value);
  return Y(processedValue, { dcbor: true });
}
function registerCBORDecoders() {
  return [
    CborAccountAddress_exports.registerCBORDecoder(),
    TokenAmount_exports.registerCBORDecoder(),
    CborMemo_exports.registerCBORDecoder()
  ];
}
function cborDecode(bytes) {
  const oldDecoders = registerCBORDecoders();
  const decoded = O5(bytes);
  oldDecoders.forEach((cleanup) => {
    cleanup();
  });
  return decoded;
}

// node_modules/@concordium/web-sdk/lib/esm/plt/TokenOperation.js
var TokenOperationType;
(function(TokenOperationType2) {
  TokenOperationType2["Transfer"] = "transfer";
  TokenOperationType2["Mint"] = "mint";
  TokenOperationType2["Burn"] = "burn";
  TokenOperationType2["AddAllowList"] = "addAllowList";
  TokenOperationType2["RemoveAllowList"] = "removeAllowList";
  TokenOperationType2["AddDenyList"] = "addDenyList";
  TokenOperationType2["RemoveDenyList"] = "removeDenyList";
  TokenOperationType2["Pause"] = "pause";
  TokenOperationType2["Unpause"] = "unpause";
})(TokenOperationType || (TokenOperationType = {}));
function parseTransfer(details) {
  if (typeof details !== "object" || details === null)
    throw new Error(`Invalid transfer details: ${JSON.stringify(details)}. Expected an object.`);
  if (!("amount" in details) || !TokenAmount_exports.instanceOf(details.amount))
    throw new Error(`Invalid transfer details: ${JSON.stringify(details)}. Expected 'amount' to be a TokenAmount`);
  if (!("recipient" in details) || !CborAccountAddress_exports.instanceOf(details.recipient))
    throw new Error(`Invalid transfer details: ${JSON.stringify(details)}. Expected 'recipient' to be a TokenHolder`);
  if ("memo" in details && !(details.memo instanceof Uint8Array || CborMemo_exports.instanceOf(details.memo)))
    throw new Error(`Invalid transfer details: ${JSON.stringify(details)}. Expected 'memo' to be Uint8Array | CborMemo`);
  return details;
}
function parseSupplyUpdate(details) {
  if (typeof details !== "object" || details === null) {
    throw new Error(`Invalid supply update details: ${JSON.stringify(details)}. Expected an object.`);
  }
  if (!("amount" in details) || !TokenAmount_exports.instanceOf(details.amount))
    throw new Error(`Invalid supply update details: ${JSON.stringify(details)}. Expected 'amount' to be a TokenAmount`);
  return details;
}
function parseListUpdate(details) {
  if (typeof details !== "object" || details === null)
    throw new Error(`Invalid list update details: ${JSON.stringify(details)}. Expected an object.`);
  if (!("target" in details) || !CborAccountAddress_exports.instanceOf(details.target))
    throw new Error(`Invalid list update details: ${JSON.stringify(details)}. Expected 'target' to be a TokenHolder`);
  return details;
}
function parseEmpty(details) {
  if (typeof details !== "object" || details === null || Object.keys(details).length !== 0)
    throw new Error(`Invalid operation details: ${JSON.stringify(details)}. Expected empty object {}`);
  return details;
}
function parseTokenOperation(decoded) {
  if (typeof decoded !== "object" || decoded === null)
    throw new Error(`Invalid token operation: ${JSON.stringify(decoded)}. Expected an object.`);
  const keys = Object.keys(decoded);
  if (keys.length !== 1)
    throw new Error(`Invalid token operation: ${JSON.stringify(decoded)}. Expected an object with a single key identifying the operation type.`);
  const type = keys[0];
  const details = decoded[type];
  switch (type) {
    case TokenOperationType.Transfer:
      return { [type]: parseTransfer(details) };
    case TokenOperationType.Mint:
      return { [type]: parseSupplyUpdate(details) };
    case TokenOperationType.Burn:
      return { [type]: parseSupplyUpdate(details) };
    case TokenOperationType.AddAllowList:
      return { [type]: parseListUpdate(details) };
    case TokenOperationType.RemoveAllowList:
      return { [type]: parseListUpdate(details) };
    case TokenOperationType.AddDenyList:
      return { [type]: parseListUpdate(details) };
    case TokenOperationType.RemoveDenyList:
      return { [type]: parseListUpdate(details) };
    case TokenOperationType.Pause:
      return { [type]: parseEmpty(details) };
    case TokenOperationType.Unpause:
      return { [type]: parseEmpty(details) };
    default:
      return decoded;
  }
}
function decodeTokenOperations(cbor) {
  const decoded = Cbor_exports.decode(cbor);
  if (!Array.isArray(decoded))
    throw new Error(`Invalid token update operations: ${JSON.stringify(decoded)}. Expected a list of operations.`);
  return decoded.map(parseTokenOperation);
}

// node_modules/@concordium/web-sdk/lib/esm/plt/TokenId.js
var TokenId_exports = {};
__export(TokenId_exports, {
  Err: () => Err,
  ErrorType: () => ErrorType,
  equals: () => equals4,
  fromBytes: () => fromBytes,
  fromJSON: () => fromJSON4,
  fromProto: () => fromProto3,
  fromString: () => fromString2,
  instanceOf: () => instanceOf6,
  toBytes: () => toBytes,
  toProto: () => toProto3
});
var _TokenId_nominal;
var MIN_LENGTH = 1;
var MAX_LENGTH = 128;
var ALLOWED_CHARS_REGEX = /^[a-zA-Z0-9\-\.%]+$/;
var ErrorType;
(function(ErrorType3) {
  ErrorType3["EXCEEDS_MAX_LENGTH"] = "EXCEEDS_MAX_LENGTH";
  ErrorType3["BELOW_MIN_LENGTH"] = "BELOW_MIN_LENGTH";
  ErrorType3["INVALID_CHARACTERS"] = "INVALID_CHARACTERS";
})(ErrorType || (ErrorType = {}));
var Err = class _Err extends Error {
  constructor(type, message) {
    super(message);
    this.type = type;
    this.name = `TokenId.Err.${type}`;
  }
  /**
   * Creates a TokenId.Err indicating the length exceeds the max allowed.
   */
  static exceedsMaxLength() {
    return new _Err(ErrorType.EXCEEDS_MAX_LENGTH, `Token ID cannot be longer than ${MAX_LENGTH} characters`);
  }
  /**
   * Creates a TokenId.Err indicating the length is below the min allowed.
   */
  static belowMinLength() {
    return new _Err(ErrorType.BELOW_MIN_LENGTH, `Token ID must be at least ${MIN_LENGTH} character`);
  }
  /**
   * Creates a TokenId.Err indicating the token ID contains invalid characters.
   */
  static invalidCharacters() {
    return new _Err(ErrorType.INVALID_CHARACTERS, "Token ID can only contain characters: a-z, A-Z, 0-9, -, ., %");
  }
};
var TokenId = class {
  /**
   * Constructs a new TokenId instance.
   * Validates that the value matches the allowed constraints.
   *
   * @throws {Err} If the value is not valid according to the constraints.
   */
  constructor(value) {
    this.value = value;
    _TokenId_nominal.set(this, true);
    if (value.length < MIN_LENGTH) {
      throw Err.belowMinLength();
    }
    if (value.length > MAX_LENGTH) {
      throw Err.exceedsMaxLength();
    }
    if (!ALLOWED_CHARS_REGEX.test(value)) {
      throw Err.invalidCharacters();
    }
  }
  /**
   * Get a string representation of the token ID.
   * @returns {string} The string representation.
   */
  toString() {
    return this.value;
  }
  /**
   * Get a JSON-serializable representation of the token ID. This is called implicitly when serialized with JSON.stringify.
   * @returns {HexString} The JSON representation.
   */
  toJSON() {
    return this.value;
  }
};
_TokenId_nominal = /* @__PURE__ */ new WeakMap();
function fromString2(value) {
  return new TokenId(value);
}
function instanceOf6(value) {
  return value instanceof TokenId;
}
function fromJSON4(json) {
  return fromString2(json);
}
function fromProto3(tokenId) {
  return fromString2(tokenId.value);
}
function toProto3(tokenId) {
  return {
    value: tokenId.value
  };
}
function toBytes(tokenId) {
  return new TextEncoder().encode(tokenId.value);
}
function fromBytes(bytes) {
  try {
    let value = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return new TokenId(value);
  } catch (error) {
    throw Err.invalidCharacters();
  }
}
function equals4(left, right) {
  return left.value.toLowerCase() === right.value.toLowerCase();
}

// node_modules/@concordium/web-sdk/lib/esm/plt/TokenMetadataUrl.js
var TokenMetadataUrl_exports = {};
__export(TokenMetadataUrl_exports, {
  create: () => create3,
  fromCBOR: () => fromCBOR,
  fromCBORValue: () => fromCBORValue,
  fromJSON: () => fromJSON5,
  fromString: () => fromString3,
  instanceOf: () => instanceOf7,
  registerCBOREncoder: () => registerCBOREncoder,
  toCBOR: () => toCBOR,
  toCBORValue: () => toCBORValue
});
var import_buffer4 = __toESM(require_buffer(), 1);
var _TokenMetadataUrl_nominal;
var TokenMetadataUrl = class {
  /**
   * Constructs a new TokenMetadataUrl instance.
   */
  constructor(url, checksumSha256, additional) {
    this.url = url;
    this.checksumSha256 = checksumSha256;
    this.additional = additional;
    _TokenMetadataUrl_nominal.set(this, true);
  }
  /**
   * Get a string representation of the token metadata URL.
   * @returns {string} The string representation.
   */
  toString() {
    return this.url;
  }
  /**
   * Get a JSON-serializable representation of the token metadata URL. This is called implicitly when serialized with JSON.stringify.
   * @returns {JSON} The JSON representation.
   */
  toJSON() {
    let url = { url: this.url };
    if (this.checksumSha256 !== void 0) {
      url.checksumSha256 = import_buffer4.Buffer.from(this.checksumSha256).toString("hex");
    }
    if (this.additional !== void 0) {
      const pairs = Object.entries(this.additional).map(([key, value]) => [key, Cbor_exports.encode(value).toJSON()]);
      url._additional = Object.fromEntries(pairs);
    }
    return url;
  }
};
_TokenMetadataUrl_nominal = /* @__PURE__ */ new WeakMap();
function create3(url, checksumSha256, additional) {
  return new TokenMetadataUrl(url, checksumSha256, additional);
}
function fromString3(url) {
  return new TokenMetadataUrl(url);
}
function instanceOf7(value) {
  return value instanceof TokenMetadataUrl;
}
function fromJSON5({ url, checksumSha256, _additional }) {
  let additional;
  if (_additional !== void 0) {
    const pairs = Object.entries(_additional).map(([key, value]) => [key, Cbor_exports.decode(Cbor_exports.fromJSON(value))]);
    additional = Object.fromEntries(pairs);
  }
  const checksumSha256Parsed = checksumSha256 !== void 0 ? Uint8Array.from(import_buffer4.Buffer.from(checksumSha256, "hex")) : void 0;
  return create3(url, checksumSha256Parsed, additional);
}
function toCBORValue(tokenMetadataUrl) {
  let cbor = { url: tokenMetadataUrl.url };
  if (tokenMetadataUrl.checksumSha256 !== void 0) {
    cbor.checksumSha256 = tokenMetadataUrl.checksumSha256;
  }
  if (tokenMetadataUrl.additional) {
    cbor = { ...cbor, ...tokenMetadataUrl.additional };
  }
  return cbor;
}
function toCBOR(tokenMetadataUrl) {
  return cborEncode(toCBORValue(tokenMetadataUrl));
}
function fromCBORValue(value) {
  if (typeof value !== "object" || value === null) {
    throw new Error("Invalid CBOR value for TokenMetadataUrl");
  }
  if (!("url" in value) || typeof value.url !== "string") {
    throw new Error('Missing or invalid "url" field in TokenMetadataUrl');
  }
  if ("checksumSha256" in value && (!(value.checksumSha256 instanceof Uint8Array) || value.checksumSha256.length !== 32)) {
    throw new Error('Invalid "checksumSha256" field in TokenMetadataUrl');
  }
  const { url, checksumSha256, ...other } = value;
  let additional;
  if (Object.keys(other).some((key) => typeof key !== "string")) {
    throw new Error("Invalid additional fields in TokenMetadataUrl. Can only contain string keys.");
  }
  if (Object.keys(other).length > 0) {
    additional = other;
  }
  return create3(url, checksumSha256, additional);
}
function fromCBOR(cbor) {
  return fromCBORValue(cborDecode(cbor));
}
function registerCBOREncoder() {
  ie(TokenMetadataUrl, (value) => [NaN, toCBORValue(value)]);
}

// node_modules/@concordium/web-sdk/lib/esm/plt/TokenAmount.js
var TokenAmount_exports = {};
__export(TokenAmount_exports, {
  Err: () => Err2,
  ErrorType: () => ErrorType2,
  create: () => create4,
  equals: () => equals5,
  fromCBOR: () => fromCBOR2,
  fromCBORValue: () => fromCBORValue2,
  fromDecimal: () => fromDecimal,
  fromJSON: () => fromJSON6,
  fromProto: () => fromProto4,
  instanceOf: () => instanceOf8,
  registerCBORDecoder: () => registerCBORDecoder,
  registerCBOREncoder: () => registerCBOREncoder2,
  toCBOR: () => toCBOR2,
  toDecimal: () => toDecimal,
  toProto: () => toProto4,
  zero: () => zero
});

// node_modules/big.js/big.mjs
var DP = 20;
var RM = 1;
var MAX_DP = 1e6;
var MAX_POWER = 1e6;
var NE = -7;
var PE = 21;
var STRICT = false;
var NAME = "[big.js] ";
var INVALID = NAME + "Invalid ";
var INVALID_DP = INVALID + "decimal places";
var INVALID_RM = INVALID + "rounding mode";
var DIV_BY_ZERO = NAME + "Division by zero";
var P2 = {};
var UNDEFINED = void 0;
var NUMERIC = /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
function _Big_() {
  function Big2(n2) {
    var x3 = this;
    if (!(x3 instanceof Big2)) return n2 === UNDEFINED ? _Big_() : new Big2(n2);
    if (n2 instanceof Big2) {
      x3.s = n2.s;
      x3.e = n2.e;
      x3.c = n2.c.slice();
    } else {
      if (typeof n2 !== "string") {
        if (Big2.strict === true && typeof n2 !== "bigint") {
          throw TypeError(INVALID + "value");
        }
        n2 = n2 === 0 && 1 / n2 < 0 ? "-0" : String(n2);
      }
      parse(x3, n2);
    }
    x3.constructor = Big2;
  }
  Big2.prototype = P2;
  Big2.DP = DP;
  Big2.RM = RM;
  Big2.NE = NE;
  Big2.PE = PE;
  Big2.strict = STRICT;
  Big2.roundDown = 0;
  Big2.roundHalfUp = 1;
  Big2.roundHalfEven = 2;
  Big2.roundUp = 3;
  return Big2;
}
function parse(x3, n2) {
  var e2, i3, nl;
  if (!NUMERIC.test(n2)) {
    throw Error(INVALID + "number");
  }
  x3.s = n2.charAt(0) == "-" ? (n2 = n2.slice(1), -1) : 1;
  if ((e2 = n2.indexOf(".")) > -1) n2 = n2.replace(".", "");
  if ((i3 = n2.search(/e/i)) > 0) {
    if (e2 < 0) e2 = i3;
    e2 += +n2.slice(i3 + 1);
    n2 = n2.substring(0, i3);
  } else if (e2 < 0) {
    e2 = n2.length;
  }
  nl = n2.length;
  for (i3 = 0; i3 < nl && n2.charAt(i3) == "0"; ) ++i3;
  if (i3 == nl) {
    x3.c = [x3.e = 0];
  } else {
    for (; nl > 0 && n2.charAt(--nl) == "0"; ) ;
    x3.e = e2 - i3 - 1;
    x3.c = [];
    for (e2 = 0; i3 <= nl; ) x3.c[e2++] = +n2.charAt(i3++);
  }
  return x3;
}
function round(x3, sd, rm, more) {
  var xc = x3.c;
  if (rm === UNDEFINED) rm = x3.constructor.RM;
  if (rm !== 0 && rm !== 1 && rm !== 2 && rm !== 3) {
    throw Error(INVALID_RM);
  }
  if (sd < 1) {
    more = rm === 3 && (more || !!xc[0]) || sd === 0 && (rm === 1 && xc[0] >= 5 || rm === 2 && (xc[0] > 5 || xc[0] === 5 && (more || xc[1] !== UNDEFINED)));
    xc.length = 1;
    if (more) {
      x3.e = x3.e - sd + 1;
      xc[0] = 1;
    } else {
      xc[0] = x3.e = 0;
    }
  } else if (sd < xc.length) {
    more = rm === 1 && xc[sd] >= 5 || rm === 2 && (xc[sd] > 5 || xc[sd] === 5 && (more || xc[sd + 1] !== UNDEFINED || xc[sd - 1] & 1)) || rm === 3 && (more || !!xc[0]);
    xc.length = sd;
    if (more) {
      for (; ++xc[--sd] > 9; ) {
        xc[sd] = 0;
        if (sd === 0) {
          ++x3.e;
          xc.unshift(1);
          break;
        }
      }
    }
    for (sd = xc.length; !xc[--sd]; ) xc.pop();
  }
  return x3;
}
function stringify(x3, doExponential, isNonzero) {
  var e2 = x3.e, s3 = x3.c.join(""), n2 = s3.length;
  if (doExponential) {
    s3 = s3.charAt(0) + (n2 > 1 ? "." + s3.slice(1) : "") + (e2 < 0 ? "e" : "e+") + e2;
  } else if (e2 < 0) {
    for (; ++e2; ) s3 = "0" + s3;
    s3 = "0." + s3;
  } else if (e2 > 0) {
    if (++e2 > n2) {
      for (e2 -= n2; e2--; ) s3 += "0";
    } else if (e2 < n2) {
      s3 = s3.slice(0, e2) + "." + s3.slice(e2);
    }
  } else if (n2 > 1) {
    s3 = s3.charAt(0) + "." + s3.slice(1);
  }
  return x3.s < 0 && isNonzero ? "-" + s3 : s3;
}
P2.abs = function() {
  var x3 = new this.constructor(this);
  x3.s = 1;
  return x3;
};
P2.cmp = function(y5) {
  var isneg, x3 = this, xc = x3.c, yc = (y5 = new x3.constructor(y5)).c, i3 = x3.s, j2 = y5.s, k4 = x3.e, l6 = y5.e;
  if (!xc[0] || !yc[0]) return !xc[0] ? !yc[0] ? 0 : -j2 : i3;
  if (i3 != j2) return i3;
  isneg = i3 < 0;
  if (k4 != l6) return k4 > l6 ^ isneg ? 1 : -1;
  j2 = (k4 = xc.length) < (l6 = yc.length) ? k4 : l6;
  for (i3 = -1; ++i3 < j2; ) {
    if (xc[i3] != yc[i3]) return xc[i3] > yc[i3] ^ isneg ? 1 : -1;
  }
  return k4 == l6 ? 0 : k4 > l6 ^ isneg ? 1 : -1;
};
P2.div = function(y5) {
  var x3 = this, Big2 = x3.constructor, a3 = x3.c, b3 = (y5 = new Big2(y5)).c, k4 = x3.s == y5.s ? 1 : -1, dp = Big2.DP;
  if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
    throw Error(INVALID_DP);
  }
  if (!b3[0]) {
    throw Error(DIV_BY_ZERO);
  }
  if (!a3[0]) {
    y5.s = k4;
    y5.c = [y5.e = 0];
    return y5;
  }
  var bl, bt, n2, cmp, ri, bz = b3.slice(), ai = bl = b3.length, al = a3.length, r2 = a3.slice(0, bl), rl = r2.length, q3 = y5, qc = q3.c = [], qi = 0, p5 = dp + (q3.e = x3.e - y5.e) + 1;
  q3.s = k4;
  k4 = p5 < 0 ? 0 : p5;
  bz.unshift(0);
  for (; rl++ < bl; ) r2.push(0);
  do {
    for (n2 = 0; n2 < 10; n2++) {
      if (bl != (rl = r2.length)) {
        cmp = bl > rl ? 1 : -1;
      } else {
        for (ri = -1, cmp = 0; ++ri < bl; ) {
          if (b3[ri] != r2[ri]) {
            cmp = b3[ri] > r2[ri] ? 1 : -1;
            break;
          }
        }
      }
      if (cmp < 0) {
        for (bt = rl == bl ? b3 : bz; rl; ) {
          if (r2[--rl] < bt[rl]) {
            ri = rl;
            for (; ri && !r2[--ri]; ) r2[ri] = 9;
            --r2[ri];
            r2[rl] += 10;
          }
          r2[rl] -= bt[rl];
        }
        for (; !r2[0]; ) r2.shift();
      } else {
        break;
      }
    }
    qc[qi++] = cmp ? n2 : ++n2;
    if (r2[0] && cmp) r2[rl] = a3[ai] || 0;
    else r2 = [a3[ai]];
  } while ((ai++ < al || r2[0] !== UNDEFINED) && k4--);
  if (!qc[0] && qi != 1) {
    qc.shift();
    q3.e--;
    p5--;
  }
  if (qi > p5) round(q3, p5, Big2.RM, r2[0] !== UNDEFINED);
  return q3;
};
P2.eq = function(y5) {
  return this.cmp(y5) === 0;
};
P2.gt = function(y5) {
  return this.cmp(y5) > 0;
};
P2.gte = function(y5) {
  return this.cmp(y5) > -1;
};
P2.lt = function(y5) {
  return this.cmp(y5) < 0;
};
P2.lte = function(y5) {
  return this.cmp(y5) < 1;
};
P2.minus = P2.sub = function(y5) {
  var i3, j2, t3, xlty, x3 = this, Big2 = x3.constructor, a3 = x3.s, b3 = (y5 = new Big2(y5)).s;
  if (a3 != b3) {
    y5.s = -b3;
    return x3.plus(y5);
  }
  var xc = x3.c.slice(), xe = x3.e, yc = y5.c, ye = y5.e;
  if (!xc[0] || !yc[0]) {
    if (yc[0]) {
      y5.s = -b3;
    } else if (xc[0]) {
      y5 = new Big2(x3);
    } else {
      y5.s = 1;
    }
    return y5;
  }
  if (a3 = xe - ye) {
    if (xlty = a3 < 0) {
      a3 = -a3;
      t3 = xc;
    } else {
      ye = xe;
      t3 = yc;
    }
    t3.reverse();
    for (b3 = a3; b3--; ) t3.push(0);
    t3.reverse();
  } else {
    j2 = ((xlty = xc.length < yc.length) ? xc : yc).length;
    for (a3 = b3 = 0; b3 < j2; b3++) {
      if (xc[b3] != yc[b3]) {
        xlty = xc[b3] < yc[b3];
        break;
      }
    }
  }
  if (xlty) {
    t3 = xc;
    xc = yc;
    yc = t3;
    y5.s = -y5.s;
  }
  if ((b3 = (j2 = yc.length) - (i3 = xc.length)) > 0) for (; b3--; ) xc[i3++] = 0;
  for (b3 = i3; j2 > a3; ) {
    if (xc[--j2] < yc[j2]) {
      for (i3 = j2; i3 && !xc[--i3]; ) xc[i3] = 9;
      --xc[i3];
      xc[j2] += 10;
    }
    xc[j2] -= yc[j2];
  }
  for (; xc[--b3] === 0; ) xc.pop();
  for (; xc[0] === 0; ) {
    xc.shift();
    --ye;
  }
  if (!xc[0]) {
    y5.s = 1;
    xc = [ye = 0];
  }
  y5.c = xc;
  y5.e = ye;
  return y5;
};
P2.mod = function(y5) {
  var ygtx, x3 = this, Big2 = x3.constructor, a3 = x3.s, b3 = (y5 = new Big2(y5)).s;
  if (!y5.c[0]) {
    throw Error(DIV_BY_ZERO);
  }
  x3.s = y5.s = 1;
  ygtx = y5.cmp(x3) == 1;
  x3.s = a3;
  y5.s = b3;
  if (ygtx) return new Big2(x3);
  a3 = Big2.DP;
  b3 = Big2.RM;
  Big2.DP = Big2.RM = 0;
  x3 = x3.div(y5);
  Big2.DP = a3;
  Big2.RM = b3;
  return this.minus(x3.times(y5));
};
P2.neg = function() {
  var x3 = new this.constructor(this);
  x3.s = -x3.s;
  return x3;
};
P2.plus = P2.add = function(y5) {
  var e2, k4, t3, x3 = this, Big2 = x3.constructor;
  y5 = new Big2(y5);
  if (x3.s != y5.s) {
    y5.s = -y5.s;
    return x3.minus(y5);
  }
  var xe = x3.e, xc = x3.c, ye = y5.e, yc = y5.c;
  if (!xc[0] || !yc[0]) {
    if (!yc[0]) {
      if (xc[0]) {
        y5 = new Big2(x3);
      } else {
        y5.s = x3.s;
      }
    }
    return y5;
  }
  xc = xc.slice();
  if (e2 = xe - ye) {
    if (e2 > 0) {
      ye = xe;
      t3 = yc;
    } else {
      e2 = -e2;
      t3 = xc;
    }
    t3.reverse();
    for (; e2--; ) t3.push(0);
    t3.reverse();
  }
  if (xc.length - yc.length < 0) {
    t3 = yc;
    yc = xc;
    xc = t3;
  }
  e2 = yc.length;
  for (k4 = 0; e2; xc[e2] %= 10) k4 = (xc[--e2] = xc[e2] + yc[e2] + k4) / 10 | 0;
  if (k4) {
    xc.unshift(k4);
    ++ye;
  }
  for (e2 = xc.length; xc[--e2] === 0; ) xc.pop();
  y5.c = xc;
  y5.e = ye;
  return y5;
};
P2.pow = function(n2) {
  var x3 = this, one = new x3.constructor("1"), y5 = one, isneg = n2 < 0;
  if (n2 !== ~~n2 || n2 < -MAX_POWER || n2 > MAX_POWER) {
    throw Error(INVALID + "exponent");
  }
  if (isneg) n2 = -n2;
  for (; ; ) {
    if (n2 & 1) y5 = y5.times(x3);
    n2 >>= 1;
    if (!n2) break;
    x3 = x3.times(x3);
  }
  return isneg ? one.div(y5) : y5;
};
P2.prec = function(sd, rm) {
  if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
    throw Error(INVALID + "precision");
  }
  return round(new this.constructor(this), sd, rm);
};
P2.round = function(dp, rm) {
  if (dp === UNDEFINED) dp = 0;
  else if (dp !== ~~dp || dp < -MAX_DP || dp > MAX_DP) {
    throw Error(INVALID_DP);
  }
  return round(new this.constructor(this), dp + this.e + 1, rm);
};
P2.sqrt = function() {
  var r2, c3, t3, x3 = this, Big2 = x3.constructor, s3 = x3.s, e2 = x3.e, half = new Big2("0.5");
  if (!x3.c[0]) return new Big2(x3);
  if (s3 < 0) {
    throw Error(NAME + "No square root");
  }
  s3 = Math.sqrt(+stringify(x3, true, true));
  if (s3 === 0 || s3 === 1 / 0) {
    c3 = x3.c.join("");
    if (!(c3.length + e2 & 1)) c3 += "0";
    s3 = Math.sqrt(c3);
    e2 = ((e2 + 1) / 2 | 0) - (e2 < 0 || e2 & 1);
    r2 = new Big2((s3 == 1 / 0 ? "5e" : (s3 = s3.toExponential()).slice(0, s3.indexOf("e") + 1)) + e2);
  } else {
    r2 = new Big2(s3 + "");
  }
  e2 = r2.e + (Big2.DP += 4);
  do {
    t3 = r2;
    r2 = half.times(t3.plus(x3.div(t3)));
  } while (t3.c.slice(0, e2).join("") !== r2.c.slice(0, e2).join(""));
  return round(r2, (Big2.DP -= 4) + r2.e + 1, Big2.RM);
};
P2.times = P2.mul = function(y5) {
  var c3, x3 = this, Big2 = x3.constructor, xc = x3.c, yc = (y5 = new Big2(y5)).c, a3 = xc.length, b3 = yc.length, i3 = x3.e, j2 = y5.e;
  y5.s = x3.s == y5.s ? 1 : -1;
  if (!xc[0] || !yc[0]) {
    y5.c = [y5.e = 0];
    return y5;
  }
  y5.e = i3 + j2;
  if (a3 < b3) {
    c3 = xc;
    xc = yc;
    yc = c3;
    j2 = a3;
    a3 = b3;
    b3 = j2;
  }
  for (c3 = new Array(j2 = a3 + b3); j2--; ) c3[j2] = 0;
  for (i3 = b3; i3--; ) {
    b3 = 0;
    for (j2 = a3 + i3; j2 > i3; ) {
      b3 = c3[j2] + yc[i3] * xc[j2 - i3 - 1] + b3;
      c3[j2--] = b3 % 10;
      b3 = b3 / 10 | 0;
    }
    c3[j2] = b3;
  }
  if (b3) ++y5.e;
  else c3.shift();
  for (i3 = c3.length; !c3[--i3]; ) c3.pop();
  y5.c = c3;
  return y5;
};
P2.toExponential = function(dp, rm) {
  var x3 = this, n2 = x3.c[0];
  if (dp !== UNDEFINED) {
    if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
      throw Error(INVALID_DP);
    }
    x3 = round(new x3.constructor(x3), ++dp, rm);
    for (; x3.c.length < dp; ) x3.c.push(0);
  }
  return stringify(x3, true, !!n2);
};
P2.toFixed = function(dp, rm) {
  var x3 = this, n2 = x3.c[0];
  if (dp !== UNDEFINED) {
    if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
      throw Error(INVALID_DP);
    }
    x3 = round(new x3.constructor(x3), dp + x3.e + 1, rm);
    for (dp = dp + x3.e + 1; x3.c.length < dp; ) x3.c.push(0);
  }
  return stringify(x3, false, !!n2);
};
P2[Symbol.for("nodejs.util.inspect.custom")] = P2.toJSON = P2.toString = function() {
  var x3 = this, Big2 = x3.constructor;
  return stringify(x3, x3.e <= Big2.NE || x3.e >= Big2.PE, !!x3.c[0]);
};
P2.toNumber = function() {
  var n2 = +stringify(this, true, true);
  if (this.constructor.strict === true && !this.eq(n2.toString())) {
    throw Error(NAME + "Imprecise conversion");
  }
  return n2;
};
P2.toPrecision = function(sd, rm) {
  var x3 = this, Big2 = x3.constructor, n2 = x3.c[0];
  if (sd !== UNDEFINED) {
    if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
      throw Error(INVALID + "precision");
    }
    x3 = round(new Big2(x3), sd, rm);
    for (; x3.c.length < sd; ) x3.c.push(0);
  }
  return stringify(x3, sd <= x3.e || x3.e <= Big2.NE || x3.e >= Big2.PE, !!n2);
};
P2.valueOf = function() {
  var x3 = this, Big2 = x3.constructor;
  if (Big2.strict === true) {
    throw Error(NAME + "valueOf disallowed");
  }
  return stringify(x3, x3.e <= Big2.NE || x3.e >= Big2.PE, true);
};
var Big = _Big_();
var big_default = Big;

// node_modules/@concordium/web-sdk/lib/esm/plt/TokenAmount.js
var _TokenAmount_nominal;
var ErrorType2;
(function(ErrorType3) {
  ErrorType3["EXCEEDS_MAX_VALUE"] = "EXCEEDS_MAX_VALUE";
  ErrorType3["NEGATIVE"] = "NEGATIVE";
  ErrorType3["EXCEEDS_MAX_DECIMALS"] = "EXCEEDS_MAX_DECIMALS";
  ErrorType3["FRACTIONAL_DECIMALS"] = "FRACTIONAL_DECIMALS";
})(ErrorType2 || (ErrorType2 = {}));
var Err2 = class _Err extends Error {
  constructor(type, message) {
    super(message);
    this.type = type;
    this.name = `TokenAmount.Err.${type}`;
  }
  /**
   * Creates a TokenAmount.Err indicating that the token amount exceeds the maximum allowed value.
   */
  static exceedsMaxValue() {
    return new _Err(ErrorType2.EXCEEDS_MAX_VALUE, `Token amounts cannot be larger than ${MAX_U64}`);
  }
  /**
   * Creates a TokenAmount.Err indicating that the token amount/decimals is negative.
   */
  static negative() {
    return new _Err(ErrorType2.NEGATIVE, "Token amounts/decimals cannot be negative");
  }
  /**
   * Creates a TokenAmount.Err indicating that the token amount has more decimals than allowed.
   */
  static exceedsMaxDecimals() {
    return new _Err(ErrorType2.EXCEEDS_MAX_DECIMALS, `Token amounts cannot have more than than ${MAX_U8}`);
  }
  /** Creates a TokenAmount.Err indicating the token decimals were specified as a fractional number. */
  static fractionalDecimals() {
    return new _Err(ErrorType2.FRACTIONAL_DECIMALS, `Token decimals must be specified as whole numbers`);
  }
};
var TokenAmount = class {
  /**
   * Constructs a new TokenAmount instance.
   * Validates that the value is within the allowed range and is non-negative.
   *
   * @throws {Err} If the value/decimals exceeds the maximum allowed or is negative.
   */
  constructor(value, decimals) {
    this.value = value;
    this.decimals = decimals;
    _TokenAmount_nominal.set(this, true);
    if (value > MAX_U64) {
      throw Err2.exceedsMaxValue();
    }
    if (value < 0n) {
      throw Err2.negative();
    }
    if (decimals > MAX_U8) {
      throw Err2.exceedsMaxDecimals();
    }
    if (decimals < 0) {
      throw Err2.negative();
    }
    if (!Number.isInteger(decimals)) {
      throw Err2.fractionalDecimals();
    }
  }
  /**
   * Get a string representation of the token amount.
   * @returns {string} The string representation.
   */
  toString() {
    const amountString = this.value.toString();
    if (this.decimals === 0) {
      return amountString;
    }
    const padded = amountString.padStart(this.decimals + 1, "0");
    return `${padded.slice(0, -this.decimals)}.${padded.slice(-this.decimals)}`;
  }
  /**
   * Get a JSON-serializable representation of the token amount. This is called implicitly when serialized with JSON.stringify.
   * @returns {HexString} The JSON representation.
   */
  toJSON() {
    return { value: this.value.toString(), decimals: this.decimals };
  }
};
_TokenAmount_nominal = /* @__PURE__ */ new WeakMap();
function instanceOf8(value) {
  return value instanceof TokenAmount;
}
function getDecimalPlaces(big2) {
  const decimals = big2.c.length - (big2.e + 1);
  return decimals > 0 ? decimals : 0;
}
function fromDecimal(amount, decimals) {
  let parsed;
  if (typeof amount !== "bigint") {
    parsed = big_default(amount);
  } else {
    parsed = amount.toString();
  }
  const bigAmount = big_default(parsed);
  const parsedDecimals = getDecimalPlaces(bigAmount);
  if (parsedDecimals > decimals) {
    throw new Error("The amount has more decimal places than the specified decimals.");
  }
  const intAmount = bigAmount.mul(big_default((10n ** BigInt(decimals)).toString()));
  return new TokenAmount(BigInt(intAmount.toFixed(0)), decimals);
}
function toDecimal(amount) {
  return big_default(amount.toString());
}
function fromJSON6(json) {
  return new TokenAmount(BigInt(json.value), Number(json.decimals));
}
function create4(value, decimals) {
  return new TokenAmount(value, decimals);
}
function zero(decimals) {
  return new TokenAmount(BigInt(0), decimals);
}
function fromProto4(amount) {
  return create4(amount.value, amount.decimals);
}
function toProto4(amount) {
  return {
    value: amount.value,
    decimals: amount.decimals
  };
}
function equals5(left, right) {
  return toDecimal(left).eq(toDecimal(right));
}
var DECIMAL_FRACTION_TAG = 4;
function toCBORDecFrac(value) {
  return [
    -value.decimals,
    value.value
    // Mantissa is the value
  ];
}
function toCBOR2(value) {
  const tagged = new i(DECIMAL_FRACTION_TAG, toCBORDecFrac(value));
  return new Uint8Array(Y(tagged));
}
function fromCBORValue2(decoded) {
  if (!(decoded instanceof i) || decoded.tag !== DECIMAL_FRACTION_TAG) {
    throw new Error(`Invalid CBOR encoded token amount: expected tag ${DECIMAL_FRACTION_TAG} (decimal fraction)`);
  }
  const value = decoded.contents;
  if (!Array.isArray(value) || value.length !== 2) {
    throw new Error("Invalid CBOR encoded token amount: expected an array with two elements [exponent, mantissa]");
  }
  const [exponent, mantissa] = value;
  if (typeof exponent !== "number") {
    throw new Error("Invalid CBOR encoded token amount: exponent must be a number");
  }
  if (typeof mantissa !== "number" && typeof mantissa !== "bigint") {
    throw new Error("Invalid CBOR encoded token amount: mantissa must be a number or bigint");
  }
  if (exponent > 0) {
    throw new Error("Invalid CBOR encoded token amount: exponent cannot have a positive amount");
  }
  if (exponent < -MAX_U8) {
    throw new Error(`Invalid CBOR encoded token amount: exponent is too small (minimum value is -${MAX_U8})`);
  }
  const decimals = Math.abs(exponent);
  return create4(typeof mantissa === "bigint" ? mantissa : BigInt(mantissa), decimals);
}
function fromCBOR2(bytes) {
  return fromCBORValue2(O5(bytes));
}
function registerCBOREncoder2() {
  ie(TokenAmount, (value) => [DECIMAL_FRACTION_TAG, toCBORDecFrac(value)]);
}
function registerCBORDecoder() {
  const old = i.registerDecoder(DECIMAL_FRACTION_TAG, fromCBORValue2);
  return () => {
    if (old) {
      i.registerDecoder(DECIMAL_FRACTION_TAG, old);
    } else {
      i.clearDecoder(DECIMAL_FRACTION_TAG);
    }
  };
}

// node_modules/@concordium/web-sdk/lib/esm/plt/Cbor.js
var Cbor_exports = {};
__export(Cbor_exports, {
  decode: () => decode,
  encode: () => encode,
  fromBuffer: () => fromBuffer2,
  fromHexString: () => fromHexString2,
  fromJSON: () => fromJSON7,
  fromProto: () => fromProto5,
  instanceOf: () => instanceOf9,
  toBuffer: () => toBuffer3,
  toHexString: () => toHexString2,
  toProto: () => toProto5
});
var import_buffer5 = __toESM(require_buffer(), 1);

// node_modules/@concordium/web-sdk/lib/esm/plt/decode.js
function decodeTokenModuleState(value) {
  const decoded = cborDecode(value.bytes);
  if (typeof decoded !== "object" || decoded === null)
    throw new Error("Invalid CBOR data for TokenModuleState");
  if ("governanceAccount" in decoded && !CborAccountAddress_exports.instanceOf(decoded.governanceAccount))
    throw new Error("Invalid TokenModuleState: missing or invalid governanceAccount");
  let metadata;
  try {
    if ("metadata" in decoded)
      metadata = TokenMetadataUrl_exports.fromCBORValue(decoded.metadata);
  } catch {
    throw new Error("Invalid TokenModuleState: invalid metadata");
  }
  if ("name" in decoded && typeof decoded.name !== "string")
    throw new Error("Invalid TokenModuleState: invalid name");
  if ("allowList" in decoded && typeof decoded.allowList !== "boolean")
    throw new Error("Invalid TokenModuleState: allowList must be a boolean");
  if ("denyList" in decoded && typeof decoded.denyList !== "boolean")
    throw Error("Invalid TokenModuleState: denyList must be a boolean");
  if ("mintable" in decoded && typeof decoded.mintable !== "boolean")
    throw new Error("Invalid TokenModuleState: mintable must be a boolean");
  if ("burnable" in decoded && typeof decoded.burnable !== "boolean")
    throw new Error("Invalid TokenModuleState: burnable must be a boolean");
  if ("paused" in decoded && typeof decoded.paused !== "boolean")
    throw new Error("Invalid TokenModuleState: paused must be a boolean");
  return { ...decoded, metadata };
}
function decodeTokenModuleAccountState(value) {
  const decoded = cborDecode(value.bytes);
  if (typeof decoded !== "object" || decoded === null) {
    throw new Error("Invalid CBOR data for TokenModuleAccountState");
  }
  if ("allowList" in decoded && typeof decoded.allowList !== "boolean") {
    throw new Error("Invalid TokenModuleState: allowList must be a boolean");
  }
  if ("denyList" in decoded && typeof decoded.denyList !== "boolean") {
    throw Error("Invalid TokenModuleState: denyList must be a boolean");
  }
  return decoded;
}
function decodeTokenInitializationParameters(value) {
  const decoded = cborDecode(value.bytes);
  if (typeof decoded !== "object" || decoded === null) {
    throw new Error("Invalid CBOR data for TokenInitializationParameters");
  }
  if ("governanceAccount" in decoded && !CborAccountAddress_exports.instanceOf(decoded.governanceAccount))
    throw new Error("Invalid TokenModuleState: invalid governanceAccount");
  let metadata;
  try {
    if ("metadata" in decoded)
      metadata = TokenMetadataUrl_exports.fromCBORValue(decoded.metadata);
  } catch {
    throw new Error("Invalid TokenModuleState: invalid metadata");
  }
  if ("allowList" in decoded && typeof decoded.allowList !== "boolean")
    throw new Error("Invalid TokenInitializationParameters: allowList must be a boolean");
  if ("denyList" in decoded && typeof decoded.denyList !== "boolean")
    throw Error("Invalid TokenInitializationParameters: denyList must be a boolean");
  if ("mintable" in decoded && typeof decoded.mintable !== "boolean")
    throw new Error("Invalid TokenInitializationParameters: mintable must be a boolean");
  if ("burnable" in decoded && typeof decoded.burnable !== "boolean")
    throw new Error("Invalid TokenInitializationParameters: burnable must be a boolean");
  if ("paused" in decoded && typeof decoded.paused !== "boolean")
    throw new Error("Invalid TokenInitializationParameters: paused must be a boolean");
  if ("initialSupply" in decoded && !TokenAmount_exports.instanceOf(decoded.initialSupply))
    throw new Error(`Invalid TokenInitializationParameters: Expected 'initialSupply' to be of type 'TokenAmount'`);
  return { ...decoded, metadata };
}
function decode(cbor, type) {
  switch (type) {
    case "TokenModuleState":
      return decodeTokenModuleState(cbor);
    case "TokenModuleAccountState":
      return decodeTokenModuleAccountState(cbor);
    case "TokenInitializationParameters":
      return decodeTokenInitializationParameters(cbor);
    case "TokenOperation[]":
      return decodeTokenOperations(cbor);
    default:
      return cborDecode(cbor.bytes);
  }
}

// node_modules/@concordium/web-sdk/lib/esm/plt/Cbor.js
var _Cbor_nominal;
var Cbor = class {
  constructor(bytes) {
    this.bytes = bytes;
    _Cbor_nominal.set(this, true);
  }
  /**
   * Get a string representation of the cbor.
   * @returns {string} The string representation.
   */
  toString() {
    return toHexString2(this);
  }
  /**
   * Get a JSON-serializable representation of the cbor.
   * @returns {HexString} The JSON-serializable representation.
   */
  toJSON() {
    return toHexString2(this);
  }
};
_Cbor_nominal = /* @__PURE__ */ new WeakMap();
function fromJSON7(json) {
  return fromHexString2(json);
}
function instanceOf9(value) {
  return value instanceof Cbor;
}
function fromBuffer2(buffer) {
  return new Cbor(new Uint8Array(buffer));
}
function toBuffer3(cbor) {
  return cbor.bytes;
}
function fromHexString2(hex) {
  return fromBuffer2(import_buffer5.Buffer.from(hex, "hex"));
}
function toHexString2(cbor) {
  return import_buffer5.Buffer.from(cbor.bytes).toString("hex");
}
function fromProto5(cbor) {
  return fromBuffer2(cbor.value);
}
function toProto5(cbor) {
  return {
    value: cbor.bytes
  };
}
function encode(value) {
  return new Cbor(cborEncode(value));
}

// node_modules/@concordium/web-sdk/lib/esm/plt/CborMemo.js
var CborMemo_exports = {};
__export(CborMemo_exports, {
  fromAny: () => fromAny,
  fromCBOR: () => fromCBOR3,
  fromProto: () => fromProto6,
  fromString: () => fromString4,
  instanceOf: () => instanceOf10,
  parse: () => parse2,
  registerCBORDecoder: () => registerCBORDecoder2,
  registerCBOREncoder: () => registerCBOREncoder3,
  toCBOR: () => toCBOR3,
  toProto: () => toProto6
});
var import_buffer6 = __toESM(require_buffer(), 1);
var _CborMemo_nominal;
var TAGGED_MEMO = 24;
var CborMemo = class {
  constructor(content) {
    this.content = content;
    _CborMemo_nominal.set(this, true);
    if (content.length > 256) {
      throw new Error(`Memo content exceeds the maximum allowed length of 256 bytes.`);
    }
  }
  /**
   * Get a string representation of the memo.
   *
   * @returns {string} The string representation.
   */
  toString() {
    return import_buffer6.Buffer.from(this.content).toString("hex");
  }
  /**
   * Get a JSON-serializable representation of the memo.
   * @returns {JSON} The JSON-serializable representation.
   */
  toJSON() {
    return this.toString();
  }
};
_CborMemo_nominal = /* @__PURE__ */ new WeakMap();
function instanceOf10(value) {
  return value instanceof CborMemo;
}
function fromString4(value) {
  return new CborMemo(Y(value));
}
function fromAny(value) {
  return new CborMemo(Y(value));
}
function fromProto6(memo) {
  return new CborMemo(memo.value);
}
function toProto6(memo) {
  return {
    value: memo.content
  };
}
function parse2(value) {
  return cborDecode(value.content);
}
function toCBOR3(value) {
  const tagged = new i(TAGGED_MEMO, value.content);
  return new Uint8Array(Y(tagged));
}
function fromCBORValue3(decoded) {
  if (!(decoded instanceof i) || decoded.tag !== TAGGED_MEMO) {
    throw new Error("Invalid CBOR tag for Memo.");
  }
  const content = decoded.contents;
  if (!(content instanceof Uint8Array)) {
    throw new Error("Invalid CBOR value: expected UInt8Array");
  }
  return new CborMemo(new Uint8Array(content));
}
function fromCBOR3(bytes) {
  return fromCBORValue3(O5(bytes));
}
function registerCBOREncoder3() {
  ie(CborMemo, (value) => [TAGGED_MEMO, value.content]);
}
function registerCBORDecoder2() {
  const old = i.registerDecoder(TAGGED_MEMO, fromCBORValue3);
  return () => {
    if (old) {
      i.registerDecoder(TAGGED_MEMO, old);
    } else {
      i.clearDecoder(TAGGED_MEMO);
    }
  };
}

// node_modules/@concordium/web-sdk/lib/esm/plt/CborAccountAddress.js
var CborAccountAddress_exports = {};
__export(CborAccountAddress_exports, {
  fromAccountAddress: () => fromAccountAddress,
  fromBase58: () => fromBase582,
  fromCBOR: () => fromCBOR4,
  fromCBORValue: () => fromCBORValue4,
  fromJSON: () => fromJSON14,
  instanceOf: () => instanceOf14,
  registerCBORDecoder: () => registerCBORDecoder3,
  registerCBOREncoder: () => registerCBOREncoder4,
  toBase58: () => toBase582,
  toCBOR: () => toCBOR4
});

// node_modules/@concordium/web-sdk/lib/esm/types/CcdAmount.js
var JSON_DISCRIMINATOR6 = TypedJsonDiscriminator.CcdAmount;
var CcdAmount = class {
  constructor(microCcdAmount) {
    this.microCcdAmount = microCcdAmount;
    this.__type = JSON_DISCRIMINATOR6;
  }
  /**
   * Get a string representation of the CCD amount.
   * @returns {string} The string representation.
   */
  toString() {
    const microCcdString = this.microCcdAmount.toString();
    const padded = microCcdString.padStart(7, "0");
    return `${padded.slice(0, -6)}.${padded.slice(-6)}`;
  }
  /**
   * Get a JSON-serializable representation of the CCD amount in micro CCD.
   * @returns {string} The JSON-serializable representation.
   */
  toJSON() {
    return this.microCcdAmount.toString();
  }
};
function fromJSON8(json) {
  return fromMicroCcd(json);
}
function fromMicroCcd(microCcdAmount) {
  if (typeof microCcdAmount !== "bigint") {
    microCcdAmount = Big(microCcdAmount);
    if (!microCcdAmount.mod(Big(1)).eq(Big(0))) {
      throw Error("Can not create CcdAmount from a non-whole number!");
    }
    microCcdAmount = BigInt(microCcdAmount.toFixed());
  }
  if (microCcdAmount < 0n) {
    throw new Error("A micro CCD amount must be a non-negative integer but was: " + microCcdAmount);
  } else if (microCcdAmount > 18446744073709551615n) {
    throw new Error("A micro CCD amount must be representable as an unsigned 64 bit integer but was: " + microCcdAmount);
  }
  return new CcdAmount(microCcdAmount);
}
function zero2() {
  return new CcdAmount(0n);
}

// node_modules/@concordium/web-sdk/lib/esm/types/Parameter.js
var import_buffer9 = __toESM(require_buffer(), 1);

// node_modules/@concordium/web-sdk/lib/esm/deserializationHelpers.js
var import_buffer7 = __toESM(require_buffer(), 1);
var Cursor = class _Cursor {
  /**
   * Constructs a `Cursor`.
   *
   * @param {Buffer} data - the data
   */
  constructor(data) {
    this.data = data;
    this.cursor = 0;
  }
  /**
   * Constructs a `Cursor` from hex encoded data.
   *
   * @param {HexString} data - the (hex encoded) data
   * @returns {Cursor} a Cursor wrapping the data
   */
  static fromHex(data) {
    return new _Cursor(import_buffer7.Buffer.from(data, "hex"));
  }
  /**
   * Constructs a `Cursor` from a buffer of bytes.
   *
   * @param {ArrayBuffer} buffer - the buffer containing bytes.
   * @returns {Cursor} a Cursor wrapping the data.
   */
  static fromBuffer(buffer) {
    return new _Cursor(import_buffer7.Buffer.from(buffer));
  }
  /**
   * Read a number of bytes from the cursor.
   *
   * @param {number} [numBytes=this.remainingBytes.length] - The number of bytes to read. Defaults to the remaining bytes from the cursor position.
   * @throws If the buffer contains fewer bytes than being read.
   * @returns {Buffer} A buffer containing the number of bytes specified from the cursor position
   */
  read(numBytes = this.remainingBytes.length) {
    const end = this.cursor + numBytes;
    if (this.data.length < end) {
      throw new Error(`Failed to read ${numBytes} bytes from the cursor.`);
    }
    const data = import_buffer7.Buffer.from(this.data.subarray(this.cursor, end));
    this.cursor += numBytes;
    return data;
  }
  /**
   * Skip a number of bytes from the cursor.
   *
   * @param {number} [numBytes=this.remainingBytes.length] - The number of bytes to read. Defaults to the remaining bytes from the cursor position.
   * @throws If the buffer contains fewer bytes than being read.
   */
  skip(numBytes = this.remainingBytes.length) {
    const end = this.cursor + numBytes;
    if (this.data.length < end) {
      throw new Error(`Failed to read ${numBytes} bytes from the cursor.`);
    }
    this.cursor += numBytes;
  }
  /**
   * Read a number of bytes from the cursor without advancing the internal pointer.
   *
   * @param {number} [numBytes=this.remainingBytes.length] - The number of bytes to read. Defaults to the remaining bytes from the cursor position.
   * @returns {Buffer} A buffer containing the number of bytes specified from the cursor position
   * @throws If the buffer contains fewer bytes than being read.
   */
  peek(numBytes = this.remainingBytes.length) {
    const end = this.cursor + numBytes;
    if (this.data.length < end) {
      throw new Error(`Failed to read ${numBytes} bytes from the cursor.`);
    }
    return import_buffer7.Buffer.from(this.data.subarray(this.cursor, end));
  }
  /** The remaining bytes, i.e. not including the bytes already read. */
  get remainingBytes() {
    return import_buffer7.Buffer.from(this.data.subarray(this.cursor));
  }
};

// node_modules/@concordium/web-sdk/lib/esm/serializationHelpers.js
var import_buffer8 = __toESM(require_buffer(), 1);
var mapTagToType = [
  DelegationTargetType.PassiveDelegation,
  DelegationTargetType.Baker
  // index 1
];
function serializeMap(map, encodeSize, encodeKey, encodeValue) {
  const keys = Object.keys(map);
  const buffers = [encodeSize(keys.length)];
  keys.forEach((key) => {
    buffers.push(encodeKey(key));
    buffers.push(encodeValue(map[key]));
  });
  return import_buffer8.Buffer.concat(buffers);
}
function serializeList(list, putSize, putMember) {
  const buffers = [putSize(list.length)];
  list.forEach((member) => {
    buffers.push(putMember(member));
  });
  return import_buffer8.Buffer.concat(buffers);
}
function encodeBool(value) {
  const result = value === true ? 1 : 0;
  const arr = new ArrayBuffer(1);
  const view = new DataView(arr);
  view.setInt8(0, result);
  return import_buffer8.Buffer.from(new Int8Array(arr));
}
function encodeWord64(value, useLittleEndian = false) {
  if (value > 18446744073709551615n || value < 0n) {
    throw new Error("The input has to be a 64 bit unsigned integer but it was: " + value);
  }
  const arr = new ArrayBuffer(8);
  const view = new DataView(arr);
  view.setBigUint64(0, value, useLittleEndian);
  return import_buffer8.Buffer.from(new Uint8Array(arr));
}
function encodeWord32(value, useLittleEndian = false) {
  if (value > 4294967295 || value < 0 || !Number.isInteger(value)) {
    throw new Error("The input has to be a 32 bit unsigned integer but it was: " + value);
  }
  const arr = new ArrayBuffer(4);
  const view = new DataView(arr);
  view.setUint32(0, value, useLittleEndian);
  return import_buffer8.Buffer.from(new Uint8Array(arr));
}
function encodeWord16(value, useLittleEndian = false) {
  if (value > 65535 || value < 0 || !Number.isInteger(value)) {
    throw new Error("The input has to be a 16 bit unsigned integer but it was: " + value);
  }
  const arr = new ArrayBuffer(2);
  const view = new DataView(arr);
  view.setUint16(0, value, useLittleEndian);
  return import_buffer8.Buffer.from(new Uint8Array(arr));
}
function encodeInt8(value) {
  if (value > 127 || value < -128 || !Number.isInteger(value)) {
    throw new Error("The input has to be a 8 bit signed integer but it was: " + value);
  }
  return import_buffer8.Buffer.from(import_buffer8.Buffer.of(value));
}
function encodeWord8(value) {
  if (value > 255 || value < 0 || !Number.isInteger(value)) {
    throw new Error("The input has to be a 8 bit unsigned integer but it was: " + value);
  }
  return import_buffer8.Buffer.from(import_buffer8.Buffer.of(value));
}
function encodeWord8FromString(value) {
  return encodeWord8(Number(value));
}
function encodeDataBlob(blob) {
  const length = encodeWord16(blob.data.length);
  return import_buffer8.Buffer.concat([length, blob.data]);
}
function packBufferWithWord32Length(buffer, useLittleEndian = false) {
  const length = encodeWord32(buffer.length, useLittleEndian);
  return import_buffer8.Buffer.concat([length, buffer]);
}
function packBufferWithWord16Length(buffer, useLittleEndian = false) {
  const length = encodeWord16(buffer.length, useLittleEndian);
  return import_buffer8.Buffer.concat([length, buffer]);
}
function packBufferWithWord8Length(buffer) {
  const length = encodeWord8(buffer.length);
  return import_buffer8.Buffer.concat([length, buffer]);
}
function encodeHexString(s3) {
  return import_buffer8.Buffer.from(s3, "hex");
}
var SchemeId;
(function(SchemeId2) {
  SchemeId2[SchemeId2["Ed25519"] = 0] = "Ed25519";
})(SchemeId || (SchemeId = {}));
function serializeVerifyKey(key) {
  const scheme = key.schemeId;
  let schemeId;
  if (SchemeId[scheme] !== void 0) {
    schemeId = SchemeId[scheme];
  } else {
    throw new Error(`Unknown key type: ${scheme}`);
  }
  const keyBuffer = import_buffer8.Buffer.from(key.verifyKey, "hex");
  const serializedScheme = encodeWord8(schemeId);
  return import_buffer8.Buffer.concat([serializedScheme, keyBuffer]);
}
function serializeYearMonth(yearMonth) {
  const year = parseInt(yearMonth.substring(0, 4), 10);
  const month = parseInt(yearMonth.substring(4, 6), 10);
  const serializedYear = encodeWord16(year);
  const serializedMonth = encodeWord8(month);
  return import_buffer8.Buffer.concat([serializedYear, serializedMonth]);
}
function getBitmap(value, fieldOrder) {
  return fieldOrder.map((k4) => value[k4]).reduceRight(
    // eslint-disable-next-line no-bitwise
    (acc, cur) => acc << 1 | Number(cur !== void 0),
    0
  );
}
var serializeFromSpec = (spec) => (value) => {
  const buffers = Object.keys(spec).map((k4) => {
    const v2 = value[k4];
    const f6 = spec[k4];
    return f6(v2);
  }).filter(isDefined);
  return import_buffer8.Buffer.concat(buffers);
};
function serializeDelegationTarget(target) {
  if (target.delegateType === DelegationTargetType.PassiveDelegation) {
    return encodeInt8(0);
  } else {
    return import_buffer8.Buffer.concat([encodeInt8(1), encodeWord64(target.bakerId)]);
  }
}
var configureDelegationSerializationSpec = {
  stake: orUndefined((x3) => encodeWord64(x3.microCcdAmount)),
  restakeEarnings: orUndefined(encodeBool),
  delegationTarget: orUndefined(serializeDelegationTarget)
};
var getSerializedConfigureDelegationBitmap = (payload) => encodeWord16(getBitmap(payload, Object.keys(configureDelegationSerializationSpec)));
function serializeConfigureDelegationPayload(payload) {
  const bitmap = getSerializedConfigureDelegationBitmap(payload);
  const serializedPayload = serializeFromSpec(configureDelegationSerializationSpec)(payload);
  return import_buffer8.Buffer.concat([bitmap, serializedPayload]);
}
var serializeVerifyKeys = serializeFromSpec({
  electionVerifyKey: encodeHexString,
  proofElection: encodeHexString,
  signatureVerifyKey: encodeHexString,
  proofSig: encodeHexString,
  aggregationVerifyKey: encodeHexString,
  proofAggregation: encodeHexString
});
var serializeUrl = (url) => {
  const data = import_buffer8.Buffer.from(new TextEncoder().encode(url));
  const length = encodeWord16(data.length);
  return import_buffer8.Buffer.concat([length, data]);
};
var configureBakerSerializationSpec = {
  stake: orUndefined((v2) => encodeWord64(v2.microCcdAmount)),
  restakeEarnings: orUndefined(encodeBool),
  openForDelegation: orUndefined(encodeWord8),
  keys: orUndefined(serializeVerifyKeys),
  metadataUrl: orUndefined(serializeUrl),
  transactionFeeCommission: orUndefined(encodeWord32),
  bakingRewardCommission: orUndefined(encodeWord32),
  finalizationRewardCommission: orUndefined(encodeWord32),
  suspended: orUndefined(encodeBool)
};
var getSerializedConfigureBakerBitmap = (payload) => encodeWord16(getBitmap(payload, Object.keys(configureBakerSerializationSpec)));
function serializeConfigureBakerPayload(payload) {
  const bitmap = getSerializedConfigureBakerBitmap(payload);
  const serializedPayload = serializeFromSpec(configureBakerSerializationSpec)(payload);
  return import_buffer8.Buffer.concat([bitmap, serializedPayload]);
}

// node_modules/@concordium/web-sdk/lib/esm/types/Parameter.js
var JSON_DISCRIMINATOR7 = TypedJsonDiscriminator.Parameter;
var Parameter = class {
  constructor(buffer) {
    this.buffer = buffer;
    this.__type = JSON_DISCRIMINATOR7;
  }
  /**
   * Get a string representation of the parameter.
   * @returns {string} The string representation.
   */
  toString() {
    return toHexString3(this);
  }
  /**
   * Get a JSON-serializable representation of the parameter.
   * @returns {HexString} The JSON-serializable representation.
   */
  toJSON() {
    return toHexString3(this);
  }
};
function fromJSON9(json) {
  return fromHexString3(json);
}
function fromBuffer3(buffer) {
  checkParameterLength(buffer);
  return fromBufferUnchecked(buffer);
}
function fromBufferUnchecked(buffer) {
  return new Parameter(new Uint8Array(buffer));
}
function fromHexString3(hex) {
  return fromBuffer3(import_buffer9.Buffer.from(hex, "hex"));
}
function toHexString3(parameter) {
  return import_buffer9.Buffer.from(parameter.buffer).toString("hex");
}
function toBuffer4(parameter) {
  return parameter.buffer;
}

// node_modules/@concordium/web-sdk/lib/esm/types/DataBlob.js
var import_buffer10 = __toESM(require_buffer(), 1);
var JSON_DISCRIMINATOR8 = TypedJsonDiscriminator.DataBlob;
var DataBlob = class _DataBlob {
  constructor(data) {
    this.__type = JSON_DISCRIMINATOR8;
    if (data.byteLength > 256) {
      throw new Error("A data blob's size cannot exceed 256 bytes");
    }
    this.data = import_buffer10.Buffer.from(data);
  }
  /**
   * Encodes the data to a JSON-serializable hex-string.
   *
   * @returns The hex-string representation of the data.
   */
  toJSON() {
    return packBufferWithWord16Length(this.data).toString("hex");
  }
  /**
   * Get a string representation of the data blob in hex format.
   * @returns {string} The string representation.
   */
  toString() {
    return this.data.toString("hex");
  }
  /**
   * Takes a hex-string and converts it to an instance of type {@linkcode DataBlob}.
   * The method expects the string to be prefixed with a 2-byte length like the one returned by {@linkcode toJSON}.
   *
   * @param value Hex-string to be converted to a DataBlob.
   * @returns The parsed instance.
   */
  static fromJSON(value) {
    return new _DataBlob(encodeHexString(value.substring(4)));
  }
  /**
   * Takes an {@linkcode Type} and transforms it to a {@linkcode TypedJson} format.
   *
   * @returns {TypedJson} The transformed object.
   */
  toTypedJSON() {
    return {
      ["@type"]: JSON_DISCRIMINATOR8,
      value: this.data.toString("hex")
    };
  }
};
DataBlob.fromTypedJSON = makeFromTypedJson(JSON_DISCRIMINATOR8, (v2) => {
  const data = import_buffer10.Buffer.from(v2, "hex");
  return new DataBlob(data);
});

// node_modules/@concordium/web-sdk/lib/esm/types/InitName.js
var JSON_DISCRIMINATOR9 = TypedJsonDiscriminator.InitName;
var InitName = class {
  /**
   * @deprecated Use the {@linkcode InitName.toJSON} method instead.
   */
  get serializable() {
    return this.value;
  }
  constructor(value) {
    this.value = value;
    this.__type = JSON_DISCRIMINATOR9;
  }
  /**
   * Get a string representation of the init-function name.
   * @returns {string} The string representation.
   */
  toString() {
    return this.value;
  }
  /**
   * Get a JSON-serializable representation of the init-function name.
   * @returns {string} The JSON-serializable representation.
   */
  toJSON() {
    return this.value;
  }
};
function fromString5(value) {
  if (value.length > 100) {
    throw new Error("Invalid InitName: Can be atmost 100 characters long.");
  }
  if (!value.startsWith("init_")) {
    throw new Error("Invalid InitName: Must be prefixed with 'init_'.");
  }
  if (value.includes(".")) {
    throw new Error("Invalid InitName: Must not contain a '.' character.");
  }
  if (!isAsciiAlphaNumericPunctuation(value)) {
    throw new Error("Invalid InitName: Must only contain ASCII alpha, numeric and punctuation characters.");
  }
  return new InitName(value);
}

// node_modules/@concordium/web-sdk/lib/esm/types/ModuleReference.js
var import_buffer11 = __toESM(require_buffer(), 1);
var MODULE_REF_BYTE_LENGTH = 32;
var JSON_DISCRIMINATOR10 = TypedJsonDiscriminator.ModuleReference;
var ModuleReference = class {
  constructor(moduleRef, decodedModuleRef) {
    this.moduleRef = moduleRef;
    this.decodedModuleRef = decodedModuleRef;
    this.__type = JSON_DISCRIMINATOR10;
  }
  /**
   * Get a string representation of the module reference.
   * @returns {string} The string representation.
   */
  toString() {
    return this.moduleRef;
  }
  /**
   * Get a JSON-serializable representation of the module reference.
   * @returns {HexString} The JSON-serializable representation.
   */
  toJSON() {
    return packBufferWithWord32Length(this.decodedModuleRef).toString("hex");
  }
};
function fromJSON10(json) {
  return fromHexString4(json.slice(8));
}
function toUnwrappedJSON5(value) {
  return value.toJSON();
}
function instanceOf11(value) {
  return value instanceof ModuleReference;
}
function fromBuffer4(buffer) {
  const hex = import_buffer11.Buffer.from(buffer).toString("hex");
  if (buffer.byteLength !== MODULE_REF_BYTE_LENGTH) {
    throw new Error("The provided moduleRef " + hex + " is invalid as module reference as it does not contain 32 bytes");
  }
  return new ModuleReference(hex, new Uint8Array(buffer));
}
function fromHexString4(moduleRef) {
  if (moduleRef.length !== MODULE_REF_BYTE_LENGTH * 2) {
    throw new Error("The provided moduleRef " + moduleRef + " is invalid as its length was not 64");
  }
  return new ModuleReference(moduleRef, new Uint8Array(import_buffer11.Buffer.from(moduleRef, "hex")));
}
function toHexString4(moduleReference) {
  return moduleReference.moduleRef;
}
function equals6(left, right) {
  return left.moduleRef === right.moduleRef;
}
function toTypedJSON6(value) {
  return {
    ["@type"]: JSON_DISCRIMINATOR10,
    value: toHexString4(value)
  };
}
var fromTypedJSON6 = /* @__PURE__ */ makeFromTypedJson(JSON_DISCRIMINATOR10, fromHexString4);

// node_modules/@concordium/web-sdk/lib/esm/types/ReceiveName.js
var JSON_DISCRIMINATOR11 = TypedJsonDiscriminator.ReceiveName;
var ReceiveName = class {
  constructor(value) {
    this.value = value;
    this.__type = JSON_DISCRIMINATOR11;
  }
  /**
   * Get a string representation of the receive name.
   * @returns {string} The string representation.
   */
  toString() {
    return this.value;
  }
  /**
   * Get a JSON-serializable representation of the receive name.
   * @returns {string} The JSON-serializable representation.
   */
  toJSON() {
    return this.value;
  }
};
function fromJSON11(json) {
  return fromString6(json);
}
function fromString6(value) {
  if (value.length > 100) {
    throw new Error("Invalid ReceiveName: Can be atmost 100 characters long.");
  }
  if (!value.includes(".")) {
    throw new Error("Invalid ReceiveName: Must contain at least one '.' character.");
  }
  if (!isAsciiAlphaNumericPunctuation(value)) {
    throw new Error("Invalid ReceiveName: Must only contain ASCII alpha, numeric and punctuation characters.");
  }
  return new ReceiveName(value);
}

// node_modules/@concordium/web-sdk/lib/esm/types/SequenceNumber.js
var SequenceNumber_exports = {};
__export(SequenceNumber_exports, {
  JSON_DISCRIMINATOR: () => JSON_DISCRIMINATOR12,
  create: () => create5,
  equals: () => equals7,
  fromJSON: () => fromJSON12,
  fromProto: () => fromProto7,
  fromSerializable: () => fromSerializable3,
  fromTypedJSON: () => fromTypedJSON7,
  fromUnwrappedJSON: () => fromUnwrappedJSON3,
  instanceOf: () => instanceOf12,
  toProto: () => toProto7,
  toSerializable: () => toSerializable3,
  toTypedJSON: () => toTypedJSON7,
  toUnwrappedJSON: () => toUnwrappedJSON6
});
var JSON_DISCRIMINATOR12 = TypedJsonDiscriminator.SequenceNumber;
var SequenceNumber = class {
  constructor(value) {
    this.value = value;
    this.__type = JSON_DISCRIMINATOR12;
  }
  /**
   * Get a string representation of the sequence number.
   * @returns {string} The string representation.
   */
  toString() {
    return this.value.toString();
  }
  /**
   * Get a JSON-serializable representation of the sequence number.
   * @returns {bigint} The JSON-serializable representation.
   */
  toJSON() {
    return this.value;
  }
};
function fromJSON12(json) {
  assert(typeof json === "number" || typeof json === "string" || typeof json === "bigint");
  return create5(BigInt(json));
}
function toUnwrappedJSON6(value) {
  return value.value;
}
function fromUnwrappedJSON3(json) {
  return create5(BigInt(json));
}
function instanceOf12(value) {
  return value instanceof SequenceNumber;
}
function create5(sequenceNumber) {
  if (sequenceNumber < 1) {
    throw new Error("Invalid account sequence number: Must be 1 or higher.");
  }
  return new SequenceNumber(BigInt(sequenceNumber));
}
function equals7(a3, b3) {
  return a3.value === b3.value;
}
function fromProto7(sequenceNumber) {
  return create5(sequenceNumber.value);
}
function toProto7(sequenceNumber) {
  return {
    value: sequenceNumber.value
  };
}
function fromSerializable3(value) {
  return create5(BigInt(value));
}
function toSerializable3(value) {
  return value.value.toString();
}
function toTypedJSON7(value) {
  return {
    ["@type"]: JSON_DISCRIMINATOR12,
    value: toSerializable3(value)
  };
}
var fromTypedJSON7 = /* @__PURE__ */ makeFromTypedJson(JSON_DISCRIMINATOR12, fromSerializable3);

// node_modules/@concordium/web-sdk/lib/esm/types/TransactionExpiry.js
var TransactionExpiry_exports = {};
__export(TransactionExpiry_exports, {
  JSON_DISCRIMINATOR: () => JSON_DISCRIMINATOR13,
  fromDate: () => fromDate,
  fromEpochSeconds: () => fromEpochSeconds,
  fromJSON: () => fromJSON13,
  fromProto: () => fromProto8,
  fromSerializable: () => fromSerializable4,
  fromTypedJSON: () => fromTypedJSON8,
  fromUnwrappedJSON: () => fromUnwrappedJSON4,
  futureMinutes: () => futureMinutes,
  instanceOf: () => instanceOf13,
  toDate: () => toDate,
  toProto: () => toProto8,
  toSerializable: () => toSerializable4,
  toTypedJSON: () => toTypedJSON8,
  toUnwrappedJSON: () => toUnwrappedJSON7
});
var _TransactionExpiry_nominal;
var JSON_DISCRIMINATOR13 = TypedJsonDiscriminator.TransactionExpiry;
var TransactionExpiry = class {
  constructor(expiryEpochSeconds) {
    this.expiryEpochSeconds = expiryEpochSeconds;
    _TransactionExpiry_nominal.set(this, true);
  }
  /**
   * Get a string representation of the transaction expiry date in seconds since the Unix epoch.
   * @returns {string} The string representation.
   */
  toString() {
    return this.expiryEpochSeconds.toString();
  }
  /**
   * Get a JSON-serializable representation of the transaction expiry date.
   * @throws If the expiry represented as seconds after unix epoch is too
   * large to be represented as a number.
   * @returns {string} The JSON-serializable representation.
   */
  toJSON() {
    if (this.expiryEpochSeconds > Number.MAX_SAFE_INTEGER || this.expiryEpochSeconds < Number.MIN_SAFE_INTEGER) {
      throw new Error("Transaction expiry is too large to be represented as a number.");
    }
    return Number(this.expiryEpochSeconds);
  }
};
_TransactionExpiry_nominal = /* @__PURE__ */ new WeakMap();
function fromJSON13(json) {
  assert(typeof json === "number" || typeof json === "string" || typeof json === "bigint");
  return new TransactionExpiry(BigInt(json));
}
function toUnwrappedJSON7(value) {
  return value.expiryEpochSeconds;
}
function fromUnwrappedJSON4(json) {
  return fromJSON13(json);
}
function instanceOf13(value) {
  return value instanceof TransactionExpiry;
}
function fromEpochSeconds(seconds) {
  if (seconds < 0n) {
    throw new Error("Invalid transaction expiry: Expiry cannot be before unix epoch.");
  }
  return new TransactionExpiry(BigInt(seconds));
}
function fromDate(expiry) {
  return fromEpochSeconds(secondsSinceEpoch(expiry));
}
function toDate(expiry) {
  return new Date(Number(expiry.expiryEpochSeconds) * 1e3);
}
function futureMinutes(minutes) {
  const expiryMillis = Date.now() + minutes * 60 * 1e3;
  return fromDate(new Date(expiryMillis));
}
function fromProto8(expiry) {
  return new TransactionExpiry(expiry.value);
}
function toProto8(expiry) {
  return {
    value: expiry.expiryEpochSeconds
  };
}
function fromSerializable4(value) {
  return fromEpochSeconds(BigInt(value));
}
function toSerializable4(value) {
  return value.expiryEpochSeconds.toString();
}
function toTypedJSON8(value) {
  return {
    ["@type"]: JSON_DISCRIMINATOR13,
    value: toSerializable4(value)
  };
}
var fromTypedJSON8 = /* @__PURE__ */ makeFromTypedJson(JSON_DISCRIMINATOR13, fromSerializable4);

// node_modules/@concordium/web-sdk/lib/esm/plt/CborAccountAddress.js
var _CborAccountAddress_nominal;
var CCD_NETWORK_ID = 919;
var CborAccountAddress = class {
  constructor(address, coinInfo) {
    this.address = address;
    this.coinInfo = coinInfo;
    _CborAccountAddress_nominal.set(this, true);
  }
  toString() {
    return this.address.toString();
  }
  /**
   * Get a JSON-serializable representation of the account address. This is called implicitly when serialized with JSON.stringify.
   * @returns {JSON} The JSON representation.
   */
  toJSON() {
    return {
      address: this.address.toJSON(),
      coinInfo: this.coinInfo
    };
  }
};
_CborAccountAddress_nominal = /* @__PURE__ */ new WeakMap();
function fromAccountAddress(address) {
  return new CborAccountAddress(address, CCD_NETWORK_ID);
}
function fromJSON14(json) {
  if (json.coinInfo !== void 0 && json.coinInfo !== CCD_NETWORK_ID) {
    throw new Error(`Unsupported coin info for account address: ${json.coinInfo}. Expected ${CCD_NETWORK_ID}.`);
  }
  return new CborAccountAddress(AccountAddress_exports.fromJSON(json.address), json.coinInfo);
}
function fromBase582(address) {
  return fromAccountAddress(AccountAddress_exports.fromBase58(address));
}
function toBase582(accountAddress) {
  return accountAddress.address.address;
}
function instanceOf14(value) {
  return value instanceof CborAccountAddress;
}
var TAGGED_ADDRESS = 40307;
var TAGGED_COININFO = 40305;
function toCBORValue2(value) {
  let mapContents;
  if (value.coinInfo === void 0) {
    mapContents = [[3, value.address.decodedAddress]];
  } else {
    const taggedCoinInfo = new i(TAGGED_COININFO, /* @__PURE__ */ new Map([[1, CCD_NETWORK_ID]]));
    mapContents = [
      [1, taggedCoinInfo],
      [3, value.address.decodedAddress]
    ];
  }
  const map = new Map(mapContents);
  return new i(TAGGED_ADDRESS, map);
}
function toCBOR4(value) {
  return new Uint8Array(Y(toCBORValue2(value)));
}
function registerCBOREncoder4() {
  ie(CborAccountAddress, (value) => [TAGGED_ADDRESS, toCBORValue2(value).contents]);
}
function fromCBORValueAccount(decoded) {
  if (!(decoded instanceof i) || decoded.tag !== TAGGED_ADDRESS) {
    throw new Error(`Invalid CBOR encoded token holder account: expected tag ${TAGGED_ADDRESS}`);
  }
  const value = decoded.contents;
  if (!(value instanceof Map)) {
    throw new Error("Invalid CBOR encoded token holder account: expected a map");
  }
  const validKeys = [1, 2, 3];
  for (const key of value.keys()) {
    validKeys.includes(key) || bail(`Invalid CBOR encoded token holder account: unexpected key ${key}`);
  }
  const addressBytes = value.get(3);
  if (!addressBytes || !(addressBytes instanceof Uint8Array) || addressBytes.byteLength !== AccountAddress_exports.BYTES_LENGTH) {
    throw new Error("Invalid CBOR encoded token holder account: missing or invalid address bytes");
  }
  const coinInfo = value.get(1);
  let coinInfoValue = void 0;
  if (coinInfo !== void 0) {
    if (!(coinInfo instanceof i) || coinInfo.tag !== TAGGED_COININFO) {
      throw new Error(`Invalid CBOR encoded token holder account: coin info has incorrect tag (expected ${TAGGED_COININFO})`);
    }
    const coinInfoMap = coinInfo.contents;
    if (!(coinInfoMap instanceof Map) || coinInfoMap.get(1) !== CCD_NETWORK_ID) {
      throw new Error(`Invalid CBOR token holder account: coin info does not contain Concordium network identifier ${CCD_NETWORK_ID}`);
    }
    coinInfoValue = coinInfoMap.get(1);
    const validKeys2 = [1, 2];
    for (const key of coinInfoMap.keys()) {
      validKeys2.includes(key) || bail(`Invalid CBOR encoded coininfo: unexpected key ${key}`);
    }
  }
  return new CborAccountAddress(AccountAddress_exports.fromBuffer(addressBytes), coinInfoValue);
}
function fromCBORValue4(value) {
  if (value instanceof i && value.tag === TAGGED_ADDRESS) {
    return fromCBORValueAccount(value);
  }
  throw new Error(`Failed to decode 'CborAccountAddress.Type' from CBOR value: ${value}`);
}
function fromCBOR4(bytes) {
  return fromCBORValue4(O5(bytes));
}
function registerCBORDecoder3() {
  const old = [i.registerDecoder(TAGGED_ADDRESS, fromCBORValue4)];
  return () => {
    for (const decoder of old) {
      if (decoder) {
        i.registerDecoder(TAGGED_ADDRESS, decoder);
      } else {
        i.clearDecoder(TAGGED_ADDRESS);
      }
    }
  };
}

// node_modules/@concordium/web-sdk/lib/esm/serialization.js
var import_buffer13 = __toESM(require_buffer(), 1);

// node_modules/@concordium/web-sdk/lib/esm/energyCost.js
var constantA = 100n;
var constantB = 1n;
var ACCOUNT_TRANSACTION_HEADER_SIZE = BigInt(32 + 8 + 8 + 4 + 8);

// node_modules/@concordium/web-sdk/lib/esm/hash.js
var import_buffer12 = __toESM(require_buffer(), 1);
var import_hash = __toESM(require_hash(), 1);
function sha256(data) {
  const sha256Hash = import_hash.default.sha256();
  data.forEach((input) => sha256Hash.update(input));
  return import_buffer12.Buffer.from(sha256Hash.digest("hex"), "hex");
}

// node_modules/@concordium/web-sdk/lib/esm/serialization.js
function serializeAccountTransactionType(type) {
  return import_buffer13.Buffer.from(Uint8Array.of(type));
}
function serializeAccountTransactionSignature(signatures) {
  if (Object.keys(signatures).length === 0) {
    throw new Error("No signatures were provided");
  }
  const putSignature = (signature) => {
    const signatureBytes = import_buffer13.Buffer.from(signature, "hex");
    const length = import_buffer13.Buffer.alloc(2);
    length.writeUInt16BE(signatureBytes.length, 0);
    return import_buffer13.Buffer.concat([length, signatureBytes]);
  };
  const putCredentialSignatures = (credSig) => serializeMap(credSig, encodeWord8, encodeWord8FromString, putSignature);
  return serializeMap(signatures, encodeWord8, encodeWord8FromString, putCredentialSignatures);
}
function serializeCredentialDeploymentValues(credential) {
  if (Object.values(credential.credentialPublicKeys.keys).some((v2) => !isKnown(v2)))
    throw new Error("Cannot serialize unknown key variants");
  const buffers = [];
  buffers.push(serializeMap(credential.credentialPublicKeys.keys, encodeWord8, encodeWord8FromString, serializeVerifyKey));
  buffers.push(encodeWord8(credential.credentialPublicKeys.threshold));
  buffers.push(import_buffer13.Buffer.from(credential.credId, "hex"));
  buffers.push(encodeWord32(credential.ipIdentity));
  buffers.push(encodeWord8(credential.revocationThreshold));
  buffers.push(serializeMap(credential.arData, encodeWord16, (key) => encodeWord32(parseInt(key, 10)), (arData) => import_buffer13.Buffer.from(arData.encIdCredPubShare, "hex")));
  buffers.push(serializeYearMonth(credential.policy.validTo));
  buffers.push(serializeYearMonth(credential.policy.createdAt));
  const revealedAttributes = Object.entries(credential.policy.revealedAttributes);
  buffers.push(encodeWord16(revealedAttributes.length));
  const revealedAttributeTags = revealedAttributes.map(([tagName, value]) => {
    return [AttributesKeys[tagName], value];
  });
  revealedAttributeTags.sort((a3, b3) => a3[0] - b3[0]).forEach(([tag, value]) => {
    const serializedAttributeValue = import_buffer13.Buffer.from(value, "utf-8");
    const serializedTag = encodeWord8(tag);
    const serializedAttributeValueLength = encodeWord8(serializedAttributeValue.length);
    buffers.push(import_buffer13.Buffer.concat([serializedTag, serializedAttributeValueLength]));
    buffers.push(serializedAttributeValue);
  });
  return import_buffer13.Buffer.concat(buffers);
}
function serializeCredentialDeploymentInfo(credential) {
  const serializedCredentialDeploymentValues = serializeCredentialDeploymentValues(credential);
  const serializedProofs = import_buffer13.Buffer.from(credential.proofs, "hex");
  const serializedProofsLength = encodeWord32(serializedProofs.length);
  return import_buffer13.Buffer.concat([serializedCredentialDeploymentValues, serializedProofsLength, serializedProofs]);
}

// node_modules/@concordium/web-sdk/lib/esm/accountTransactions.js
var SimpleTransferHandler = class {
  getBaseEnergyCost() {
    return 300n;
  }
  serialize(transfer3) {
    const serializedToAddress = toBuffer(transfer3.toAddress);
    const serializedAmount = encodeWord64(transfer3.amount.microCcdAmount);
    return import_buffer14.Buffer.concat([serializedToAddress, serializedAmount]);
  }
  deserialize(serializedPayload) {
    const toAddress = fromBuffer(import_buffer14.Buffer.from(serializedPayload.read(32)));
    const amount = fromMicroCcd(serializedPayload.read(8).readBigUInt64BE(0));
    return {
      toAddress,
      amount
    };
  }
  toJSON(transfer3) {
    return {
      toAddress: transfer3.toAddress.toJSON(),
      amount: transfer3.amount.toJSON()
    };
  }
  fromJSON(json) {
    return {
      toAddress: fromJSON2(json.toAddress),
      amount: fromJSON8(json.amount)
    };
  }
};
var SimpleTransferWithMemoHandler = class {
  getBaseEnergyCost() {
    return 300n;
  }
  serialize(transfer3) {
    const serializedToAddress = toBuffer(transfer3.toAddress);
    const serializedMemo = encodeDataBlob(transfer3.memo);
    const serializedAmount = encodeWord64(transfer3.amount.microCcdAmount);
    return import_buffer14.Buffer.concat([serializedToAddress, serializedMemo, serializedAmount]);
  }
  deserialize(serializedPayload) {
    const toAddress = fromBuffer(import_buffer14.Buffer.from(serializedPayload.read(32)));
    const memoLength = serializedPayload.read(2).readUInt16BE(0);
    const memo = new DataBlob(import_buffer14.Buffer.from(serializedPayload.read(memoLength)));
    const amount = fromMicroCcd(serializedPayload.read(8).readBigUInt64BE(0));
    return {
      toAddress,
      memo,
      amount
    };
  }
  toJSON(transfer3) {
    return {
      toAddress: transfer3.toAddress.toJSON(),
      memo: transfer3.memo.toJSON(),
      amount: transfer3.amount.toJSON()
    };
  }
  fromJSON(json) {
    return {
      toAddress: fromJSON2(json.toAddress),
      memo: DataBlob.fromJSON(json.memo),
      amount: fromJSON8(json.amount)
    };
  }
};
var DeployModuleHandler = class {
  getBaseEnergyCost(payload) {
    let length = payload.source.byteLength;
    if (payload.version === void 0) {
      length -= 8;
    }
    const cost = Math.floor(length / 10);
    return BigInt(cost);
  }
  serialize(payload) {
    if (payload.version === void 0) {
      return import_buffer14.Buffer.from(payload.source);
    } else {
      const serializedWasm = packBufferWithWord32Length(payload.source);
      const serializedVersion = encodeWord32(payload.version);
      return import_buffer14.Buffer.concat([serializedVersion, serializedWasm]);
    }
  }
  deserialize(serializePayload) {
    const moduleVersion = serializePayload.read(4);
    const moduleLength = serializePayload.read(4)?.readUInt32BE(0);
    const moduleSource = serializePayload.read(moduleLength);
    if (moduleVersion) {
      return {
        source: new Uint8Array(moduleSource),
        version: moduleVersion.readUInt32BE(0)
      };
    } else {
      return {
        source: new Uint8Array(moduleSource)
      };
    }
  }
  toJSON(payload) {
    return {
      source: import_buffer14.Buffer.from(payload.source).toString("hex"),
      version: payload.version
    };
  }
  fromJSON(json) {
    return {
      source: Uint8Array.from(import_buffer14.Buffer.from(json.source, "hex")),
      version: json.version !== void 0 ? Number(json.version) : void 0
    };
  }
};
function hasEnergy(v2) {
  return "maxContractExecutionEnergy" in v2;
}
var InitContractHandler = class {
  getBaseEnergyCost(payload) {
    return payload.maxContractExecutionEnergy.value;
  }
  serialize(payload) {
    const serializedAmount = encodeWord64(payload.amount.microCcdAmount);
    const initNameBuffer = import_buffer14.Buffer.from("init_" + payload.initName.value, "utf8");
    const serializedInitName = packBufferWithWord16Length(initNameBuffer);
    const serializedModuleRef = payload.moduleRef.decodedModuleRef;
    const parameterBuffer = toBuffer4(payload.param);
    const serializedParameters = packBufferWithWord16Length(parameterBuffer);
    return import_buffer14.Buffer.concat([serializedAmount, serializedModuleRef, serializedInitName, serializedParameters]);
  }
  deserialize(serializePayload) {
    const amount = serializePayload.read(8).readBigUInt64BE(0);
    const moduleRef = serializePayload.read(32);
    const initNameLength = serializePayload.read(2).readUInt16BE(0);
    const initName = serializePayload.read(initNameLength);
    const initNameAfterConversion = fromString5(initName.toString("utf8"));
    const paramLength = serializePayload.read(2).readUInt16BE(0);
    const param = serializePayload.read(paramLength);
    const paramBuffer = fromBuffer3(param.buffer);
    return {
      amount: fromMicroCcd(amount),
      moduleRef: ModuleReference_exports2.fromBuffer(moduleRef),
      initName: ContractName_exports.fromInitName(initNameAfterConversion),
      param: paramBuffer
    };
  }
  toJSON(payload) {
    const json = {
      amount: payload.amount.toJSON(),
      moduleRef: payload.moduleRef.toJSON(),
      initName: payload.initName.toJSON(),
      param: payload.param.toJSON()
    };
    if (hasEnergy(payload)) {
      json.maxContractExecutionEnergy = payload.maxContractExecutionEnergy.value;
    }
    return json;
  }
  fromJSON(json) {
    const payload = {
      amount: fromJSON8(json.amount),
      moduleRef: ModuleReference_exports2.fromJSON(json.moduleRef),
      initName: ContractName_exports.fromJSON(json.initName),
      param: fromJSON9(json.param)
    };
    if (hasEnergy(json)) {
      payload.maxContractExecutionEnergy = Energy_exports.create(json.maxContractExecutionEnergy);
    }
    return payload;
  }
};
var UpdateContractHandler = class {
  getBaseEnergyCost(payload) {
    return payload.maxContractExecutionEnergy.value;
  }
  serialize(payload) {
    const serializedAmount = encodeWord64(payload.amount.microCcdAmount);
    const serializeIndex = encodeWord64(payload.address.index);
    const serializeSubindex = encodeWord64(payload.address.subindex);
    const serializedContractAddress = import_buffer14.Buffer.concat([serializeIndex, serializeSubindex]);
    const receiveNameBuffer = import_buffer14.Buffer.from(payload.receiveName.toString(), "utf8");
    const serializedReceiveName = packBufferWithWord16Length(receiveNameBuffer);
    const parameterBuffer = toBuffer4(payload.message);
    const serializedParameters = packBufferWithWord16Length(parameterBuffer);
    return import_buffer14.Buffer.concat([
      serializedAmount,
      serializedContractAddress,
      serializedReceiveName,
      serializedParameters
    ]);
  }
  deserialize(serializedPayload) {
    const amount = serializedPayload.read(8).readBigUInt64BE(0);
    const contractAddressIndex = serializedPayload.read(8);
    const contractAddressSubIndex = serializedPayload.read(8);
    const receiveNameLength = serializedPayload.read(2).readInt16BE(0);
    const receiveName = serializedPayload.read(receiveNameLength);
    const messageLength = serializedPayload.read(2).readInt16BE(0);
    const message = serializedPayload.read(messageLength);
    return {
      amount: fromMicroCcd(amount),
      //read each contractAddressIndex and subIndex buffers for the 64 unsigned integer and create a contract address with these
      address: ContractAddress_exports2.create(contractAddressIndex.readBigUInt64BE(0), contractAddressSubIndex.readBigUInt64BE(0)),
      receiveName: fromString6(receiveName.toString()),
      message: fromBuffer3(message)
    };
  }
  toJSON(payload) {
    const json = {
      amount: payload.amount.toJSON(),
      address: ContractAddress_exports2.toSchemaValue(payload.address),
      receiveName: payload.receiveName.toJSON(),
      message: payload.message.toJSON()
    };
    if (hasEnergy(payload)) {
      json.maxContractExecutionEnergy = payload.maxContractExecutionEnergy.value;
    }
    return json;
  }
  fromJSON(json) {
    const payload = {
      amount: fromJSON8(json.amount),
      address: ContractAddress_exports2.fromSchemaValue(json.address),
      receiveName: fromJSON11(json.receiveName),
      message: fromJSON9(json.message)
    };
    if (hasEnergy(json)) {
      payload.maxContractExecutionEnergy = Energy_exports.create(json.maxContractExecutionEnergy);
    }
    return payload;
  }
};
function hasCurrentNumberOfCredentials(v2) {
  return "currentNumberOfCredentials" in v2;
}
var UpdateCredentialsHandler = class {
  getBaseEnergyCost(payload) {
    const newCredentialsCost = payload.newCredentials.map((credential) => {
      const numberOfKeys = BigInt(Object.keys(credential.cdi.credentialPublicKeys.keys).length);
      return 54000n + 100n * numberOfKeys;
    }).reduce((prev, curr) => prev + curr, BigInt(0));
    const currentCredentialsCost = 500n * payload.currentNumberOfCredentials;
    return 500n + currentCredentialsCost + newCredentialsCost;
  }
  serialize(updateCredentials3) {
    const serializedAddedCredentials = serializeList(updateCredentials3.newCredentials, encodeWord8, ({ index, cdi }) => {
      return import_buffer14.Buffer.concat([encodeWord8(index), serializeCredentialDeploymentInfo(cdi)]);
    });
    const serializedRemovedCredIds = serializeList(updateCredentials3.removeCredentialIds, encodeWord8, (credId) => {
      return import_buffer14.Buffer.from(credId, "hex");
    });
    const serializedThreshold = encodeWord8(updateCredentials3.threshold);
    return import_buffer14.Buffer.concat([serializedAddedCredentials, serializedRemovedCredIds, serializedThreshold]);
  }
  deserialize(serializedPayload) {
    const partialData = {};
    const cdiItems = serializedPayload.read(1);
    const cdiLength = cdiItems.readUInt8(0);
    partialData.newCredentials = [];
    for (let i3 = 0; i3 < cdiLength; i3++) {
      const index = serializedPayload.read(1).readUInt8(0);
      const cdvaluesAndProofs = deserializeCredentialDeploymentValues(serializedPayload);
      const newCredentialItem = {
        index,
        cdi: cdvaluesAndProofs
      };
      partialData.newCredentials.push(newCredentialItem);
    }
    const { removeCredentialIds } = deserializeCredentialsToBeRemoved(serializedPayload);
    const { threshold } = deserializeThreshold(serializedPayload);
    return {
      newCredentials: partialData.newCredentials,
      removeCredentialIds: removeCredentialIds ?? [],
      threshold: threshold ?? 0
    };
  }
  toJSON(updateCredentials3) {
    return updateCredentials3;
  }
  fromJSON(json) {
    const payload = {
      ...json,
      threshold: Number(json.threshold),
      newCredentials: json.newCredentials.map((nc) => ({
        index: Number(nc.index),
        cdi: {
          ...nc.cdi,
          credentialPublicKeys: {
            ...nc.cdi.credentialPublicKeys,
            threshold: Number(nc.cdi.credentialPublicKeys.threshold)
          },
          ipIdentity: Number(nc.cdi.ipIdentity),
          revocationThreshold: Number(nc.cdi.revocationThreshold)
        }
      }))
    };
    if (hasCurrentNumberOfCredentials(json)) {
      json.currentNumberOfCredentials = BigInt(json.currentNumberOfCredentials);
    }
    return payload;
  }
};
var RegisterDataHandler = class {
  getBaseEnergyCost() {
    return 300n;
  }
  serialize(payload) {
    return encodeDataBlob(payload.data);
  }
  deserialize(serializedPayload) {
    const memoLength = serializedPayload.read(2).readUInt16BE(0);
    return {
      data: new DataBlob(import_buffer14.Buffer.from(serializedPayload.read(memoLength)))
    };
  }
  toJSON(payload) {
    return {
      data: payload.data.toJSON()
    };
  }
  fromJSON(json) {
    return {
      // The first 2 bytes are the length of the data buffer, so we need to remove them.
      data: DataBlob.fromJSON(json.data)
    };
  }
};
var ConfigureBakerHandler = class {
  constructor() {
    this.HAS_CAPITAL = 1 << 0;
    this.HAS_RESTAKE_EARNINGS = 1 << 1;
    this.HAS_OPEN_FOR_DELEGATION = 1 << 2;
    this.HAS_KEYS_WITH_PROOF = 1 << 3;
    this.HAS_METADATA_URL = 1 << 4;
    this.HAS_TRANSACTION_FEE_COMMISSION = 1 << 5;
    this.HAS_BAKING_REWARD_COMMISSION = 1 << 6;
    this.HAS_FINALIZATION_REWARD_COMMISSION = 1 << 7;
    this.HAS_SUSPENDED = 1 << 8;
    this.ALLOWED_BITS = this.HAS_CAPITAL | this.HAS_RESTAKE_EARNINGS | this.HAS_OPEN_FOR_DELEGATION | this.HAS_KEYS_WITH_PROOF | this.HAS_METADATA_URL | this.HAS_TRANSACTION_FEE_COMMISSION | this.HAS_BAKING_REWARD_COMMISSION | this.HAS_FINALIZATION_REWARD_COMMISSION | this.HAS_SUSPENDED;
    this.VALIDATION_MASK = 65535 - this.ALLOWED_BITS;
  }
  getBaseEnergyCost(payload) {
    if (payload.keys) {
      return 4050n;
    } else {
      return 300n;
    }
  }
  serialize(payload) {
    return serializeConfigureBakerPayload(payload);
  }
  deserialize(serializedPayload) {
    const serializedBitmap = serializedPayload.read(2).readUInt16BE(0);
    if ((serializedBitmap & this.VALIDATION_MASK) !== 0)
      throw new Error("Found unsupported bits in bitmap, only version 8 onwards");
    const hasCapital = (serializedBitmap & this.HAS_CAPITAL) !== 0;
    const hasRestakeEarnings = (serializedBitmap & this.HAS_RESTAKE_EARNINGS) !== 0;
    const hasOpenForDelegation = (serializedBitmap & this.HAS_OPEN_FOR_DELEGATION) !== 0;
    const hasKeysWithProof = (serializedBitmap & this.HAS_KEYS_WITH_PROOF) !== 0;
    const hasMetadataUrl = (serializedBitmap & this.HAS_METADATA_URL) !== 0;
    const hasTransactionFeeCommission = (serializedBitmap & this.HAS_TRANSACTION_FEE_COMMISSION) !== 0;
    const hasBakingRewardCommission = (serializedBitmap & this.HAS_BAKING_REWARD_COMMISSION) !== 0;
    const hasFinalizationRewardCommission = (serializedBitmap & this.HAS_FINALIZATION_REWARD_COMMISSION) !== 0;
    const hasSuspended = (serializedBitmap & this.HAS_SUSPENDED) !== 0;
    const result = {};
    const capital = hasCapital ? fromMicroCcd(serializedPayload.read(8).readBigUInt64BE(0)) : zero2();
    result.stake = capital;
    const restakeEarnings = hasRestakeEarnings ? serializedPayload.read(1).readUInt8(0) !== 0 : false;
    result.restakeEarnings = restakeEarnings;
    const openForDelegation = hasOpenForDelegation ? serializedPayload.read(1).readUInt8(0) : void 0;
    if (openForDelegation !== void 0) {
      result.openForDelegation = openForDelegation;
    }
    if (hasKeysWithProof) {
      if (!result.keys) {
        result.keys = {};
      }
      result.keys.electionVerifyKey = serializedPayload.read(32).toString("hex");
      result.keys.proofElection = serializedPayload.read(64).toString("hex");
      result.keys.signatureVerifyKey = serializedPayload.read(32).toString("hex");
      result.keys.proofSig = serializedPayload.read(64).toString("hex");
      result.keys.aggregationVerifyKey = serializedPayload.read(96).toString("hex");
      result.keys.proofAggregation = serializedPayload.read(64).toString("hex");
    }
    if (hasMetadataUrl) {
      const urlLength = serializedPayload.read(2).readUInt16BE(0);
      const url = serializedPayload.read(urlLength);
      result.metadataUrl = url.toString();
    }
    if (hasTransactionFeeCommission) {
      result.transactionFeeCommission = serializedPayload.read(4).readUInt32BE(0);
    }
    if (hasBakingRewardCommission) {
      result.bakingRewardCommission = serializedPayload.read(4).readUInt32BE(0);
    }
    if (hasFinalizationRewardCommission) {
      result.finalizationRewardCommission = serializedPayload.read(4).readUInt32BE(0);
    }
    if (hasSuspended) {
      result.suspended = serializedPayload.read(1).readUInt8(0) !== 0;
    }
    return result;
  }
  toJSON(payload) {
    return {
      ...payload,
      stake: payload.stake?.toJSON()
    };
  }
  fromJSON(json) {
    return {
      ...json,
      stake: json.stake ? fromJSON8(json.stake) : void 0,
      openForDelegation: json.openForDelegation !== void 0 ? Number(json.openForDelegation) : void 0,
      transactionFeeCommission: json.transactionFeeCommission !== void 0 ? Number(json.transactionFeeCommission) : void 0,
      bakingRewardCommission: json.bakingRewardCommission !== void 0 ? Number(json.bakingRewardCommission) : void 0,
      finalizationRewardCommission: json.finalizationRewardCommission !== void 0 ? Number(json.finalizationRewardCommission) : void 0
    };
  }
};
var ConfigureDelegationHandler = class {
  constructor() {
    this.ALLOWED_BITS = 7;
    this.VALIDATION_MASK = 65535 - this.ALLOWED_BITS;
    this.HAS_DELEGATION_TARGET = 4;
    this.HAS_RESTAKE_EARNINGS = 2;
    this.HAS_CAPITAL = 1;
  }
  getBaseEnergyCost() {
    return 300n;
  }
  serialize(payload) {
    return serializeConfigureDelegationPayload(payload);
  }
  deserialize(serializedPayload) {
    const serializedBitmap = serializedPayload.read(2).readUInt16BE(0);
    if ((serializedBitmap & this.VALIDATION_MASK) !== 0)
      throw new Error("Found unsupported bits in bitmap");
    const hasDelegationTarget = (serializedBitmap & this.HAS_DELEGATION_TARGET) !== 0;
    const hasRestakeEarnings = (serializedBitmap & this.HAS_RESTAKE_EARNINGS) !== 0;
    const hasCapital = (serializedBitmap & this.HAS_CAPITAL) !== 0;
    const capital = hasCapital ? fromMicroCcd(serializedPayload.read(8).readBigUInt64BE(0)) : zero2();
    const restakeEarnings = hasRestakeEarnings ? serializedPayload.read(1).readUInt8(0) !== 0 : false;
    let delegationTarget;
    if (hasDelegationTarget) {
      const tag = serializedPayload.read(1).readUInt8(0);
      const tagMapping = DelegationTargetTypeNumeric[tag];
      if (tagMapping === void 0)
        throw new Error(`Unknown tag id ${tag}`);
      if (tag === DelegationTargetTypeNumeric.Baker) {
        const validatorId = serializedPayload.read(8).readBigUInt64BE(0);
        delegationTarget = {
          delegateType: DelegationTargetType.Baker,
          bakerId: validatorId
        };
      } else {
        delegationTarget = {
          delegateType: DelegationTargetType.PassiveDelegation
        };
      }
    }
    return {
      ...hasCapital && { stake: capital },
      ...hasRestakeEarnings && { restakeEarnings },
      ...hasDelegationTarget && { delegationTarget }
    };
  }
  toJSON(payload) {
    return {
      ...payload,
      stake: payload.stake?.toJSON()
    };
  }
  fromJSON(json) {
    let result = {
      ...json,
      stake: json.stake ? fromJSON8(json.stake) : void 0
    };
    if (json.delegationTarget === void 0 || json.delegationTarget.delegateType === DelegationTargetType.PassiveDelegation) {
      return result;
    }
    result.delegationTarget = { ...json.delegationTarget, bakerId: BigInt(json.delegationTarget.bakerId) };
    return result;
  }
};
var TokenUpdateHandler = class {
  serialize(payload) {
    const tokenId = packBufferWithWord8Length(TokenId_exports.toBytes(payload.tokenId));
    const ops = packBufferWithWord32Length(payload.operations.bytes);
    return import_buffer14.Buffer.concat([tokenId, ops]);
  }
  deserialize(serializedPayload) {
    let len = serializedPayload.read(1).readUInt8(0);
    const tokenId = TokenId_exports.fromBytes(serializedPayload.read(len));
    len = serializedPayload.read(4).readUInt32BE(0);
    const operations = Cbor_exports.fromBuffer(serializedPayload.read(len));
    return { tokenId, operations };
  }
  getBaseEnergyCost(payload) {
    const operations = Cbor_exports.decode(payload.operations, "TokenOperation[]");
    let energyCost = 300n;
    const PLT_TRANSFER_COST = 100n;
    const PLT_MINT_COST = 50n;
    const PLT_BURN_COST = 50n;
    const PLT_LIST_UPDATE_COST = 50n;
    const PLT_PAUSE_COST = 50n;
    for (const operation of operations) {
      switch (true) {
        case TokenOperationType.Transfer in operation:
          energyCost += PLT_TRANSFER_COST;
          break;
        case TokenOperationType.Mint in operation:
          energyCost += PLT_MINT_COST;
          break;
        case TokenOperationType.Burn in operation:
          energyCost += PLT_BURN_COST;
          break;
        case TokenOperationType.AddAllowList in operation:
        case TokenOperationType.RemoveAllowList in operation:
        case TokenOperationType.AddDenyList in operation:
        case TokenOperationType.RemoveDenyList in operation:
          energyCost += PLT_LIST_UPDATE_COST;
          break;
        case TokenOperationType.Pause in operation:
        case TokenOperationType.Unpause in operation:
          energyCost += PLT_PAUSE_COST;
          break;
      }
    }
    return energyCost;
  }
  toJSON(payload) {
    return {
      tokenId: payload.tokenId.toJSON(),
      operations: payload.operations.toJSON()
    };
  }
  fromJSON(json) {
    return {
      tokenId: TokenId_exports.fromJSON(json.tokenId),
      operations: Cbor_exports.fromJSON(json.operations)
    };
  }
};
var UpdateCredentialKeysHandler = class {
  getBaseEnergyCost(payload) {
    const numberOfKeys = BigInt(Object.keys(payload.keys.keys).length);
    return 500n * payload.currentNumberOfCredentials + 100n * numberOfKeys;
  }
  serialize(payload) {
    const serializedCredId = CredentialRegistrationId_exports.toBuffer(payload.credId);
    const keys = payload.keys.keys;
    const putCredentialVerifyKey = (credentialVerifyKey) => {
      if (!isKnown(credentialVerifyKey))
        throw new Error("Verify keys must be known when serializing");
      if (credentialVerifyKey.schemeId !== "Ed25519")
        throw new Error(`Unknown scheme ID ${credentialVerifyKey.schemeId}`);
      const numeric = SchemeId[credentialVerifyKey.schemeId];
      const serializedSchemeId = encodeWord8(numeric);
      const serializedKey = import_buffer14.Buffer.from(credentialVerifyKey.verifyKey, "hex");
      return import_buffer14.Buffer.concat([serializedSchemeId, serializedKey]);
    };
    const serializedKeys = serializeMap(keys, encodeWord8, encodeWord8FromString, putCredentialVerifyKey);
    const serializedThreshold = import_buffer14.Buffer.from([payload.keys.threshold]);
    return import_buffer14.Buffer.concat([serializedCredId, serializedKeys, serializedThreshold]);
  }
  deserialize(serializedPayload) {
    const credId = serializedPayload.read(48).toString("hex");
    const resultMap = {};
    const credVerifyKeyEntryCount = serializedPayload.read(1).readUInt8(0);
    for (let a3 = 0; a3 < credVerifyKeyEntryCount; a3++) {
      const index = serializedPayload.read(1).readUInt8(0);
      const scheme = serializedPayload.read(1).readUInt8(0);
      const schemeName = SchemeId[scheme];
      if (schemeName === void 0)
        throw new Error("Unknown schemeId: " + scheme);
      let currentVerifyKey = null;
      if (scheme === 0) {
        currentVerifyKey = {
          schemeId: schemeName,
          verifyKey: serializedPayload.read(32).toString("hex")
        };
      }
      resultMap[index] = currentVerifyKey;
    }
    const threshold = serializedPayload.read(1).readUInt8(0);
    const credPublicKeys = {
      keys: resultMap,
      threshold
    };
    return {
      credId: CredentialRegistrationId_exports.fromHexString(credId),
      keys: credPublicKeys
    };
  }
  toJSON(payload) {
    return {
      credId: payload.credId.toString(),
      keys: JSON.stringify({
        keys: Object.entries(payload.keys.keys).map(([index, key]) => ({
          index: Number(index),
          key: {
            schemeId: String(key?.schemeId),
            verifyKey: String(key?.verifyKey)
          }
        })),
        threshold: payload.keys.threshold
      })
    };
  }
  fromJSON(json) {
    const keysObj = JSON.parse(json.keys);
    const keysRecord = {};
    for (const { index, key } of keysObj.keys) {
      if (isKnown(key)) {
        keysRecord[index] = {
          schemeId: key.schemeId.value || key.schemeId.toString(),
          verifyKey: key.verifyKey
        };
      } else {
        throw new Error("unknown encountered when iterating the keys");
      }
    }
    return {
      credId: CredentialRegistrationId_exports.fromJSON(json.credId),
      keys: {
        keys: keysRecord,
        threshold: keysObj.threshold
      }
    };
  }
};
function getAccountTransactionHandler(type) {
  switch (type) {
    case AccountTransactionType.Transfer:
      return new SimpleTransferHandler();
    case AccountTransactionType.TransferWithMemo:
      return new SimpleTransferWithMemoHandler();
    case AccountTransactionType.DeployModule:
      return new DeployModuleHandler();
    case AccountTransactionType.InitContract:
      return new InitContractHandler();
    case AccountTransactionType.Update:
      return new UpdateContractHandler();
    case AccountTransactionType.UpdateCredentials:
      return new UpdateCredentialsHandler();
    case AccountTransactionType.RegisterData:
      return new RegisterDataHandler();
    case AccountTransactionType.ConfigureDelegation:
      return new ConfigureDelegationHandler();
    case AccountTransactionType.ConfigureBaker:
      return new ConfigureBakerHandler();
    case AccountTransactionType.TokenUpdate:
      return new TokenUpdateHandler();
    case AccountTransactionType.UpdateCredentialKeys:
      return new UpdateCredentialKeysHandler();
    default:
      throw new Error("The provided type does not have a handler: " + type);
  }
}

// node_modules/@concordium/web-sdk/lib/esm/deserialization.js
function deserializeUint8(source) {
  return source.read(1).readUInt8(0);
}
function deserializeMap(serialized, decodeSize, decodeKey, decodeValue) {
  const size = decodeSize(serialized);
  const result = {};
  for (let i3 = 0; i3 < size; i3 += 1) {
    const key = decodeKey(serialized);
    const value = decodeValue(serialized);
    result[key] = value;
  }
  return result;
}
function deserializeAccountTransactionSignature(signatures) {
  const decodeSignature = (serialized) => {
    const length = serialized.read(2).readUInt16BE(0);
    return serialized.read(length).toString("hex");
  };
  const decodeCredentialSignatures = (serialized) => deserializeMap(serialized, deserializeUint8, deserializeUint8, decodeSignature);
  return deserializeMap(signatures, deserializeUint8, deserializeUint8, decodeCredentialSignatures);
}
function deserializeCredentialDeploymentValues(serializedPayload) {
  const publicKeys = deserializeCredentialPublicKeys(serializedPayload);
  const credId = serializedPayload.read(48);
  const ipId = serializedPayload.read(4).readUInt32BE(0);
  const revocationThreshold = serializedPayload.read(1).readUInt8(0);
  const arData = deserializeArDataEntry(serializedPayload);
  const validToYear = serializedPayload.read(2).readInt16BE(0);
  const validToMonth = serializedPayload.read(1).readUInt8(0);
  const validTo = validToYear.toString().padStart(4, "0") + validToMonth.toString().padStart(2, "0");
  const createdAtYear = serializedPayload.read(2).readInt16BE(0);
  const createdAtMonth = serializedPayload.read(1).readUInt8(0);
  const createdAt = createdAtYear.toString().padStart(4, "0") + createdAtMonth.toString().padStart(2, "0");
  const countAtrributes = serializedPayload.read(2).readUInt16BE(0);
  const revealedAttributes = {};
  for (let a3 = 0; a3 < countAtrributes; a3++) {
    const attributeTagTemp = serializedPayload.read(1).readUInt8(0);
    const attributeTag = AttributesKeys[attributeTagTemp];
    const countAttributeValue = serializedPayload.read(1).readUInt8(0);
    const attributeValue = serializedPayload.read(countAttributeValue);
    revealedAttributes[attributeTag.toString()] = attributeValue.toString();
  }
  return {
    credId: credId.toString("hex"),
    revocationThreshold,
    arData,
    proofs: deserializeCredentialDeploymentProofs(serializedPayload),
    ipIdentity: ipId,
    credentialPublicKeys: publicKeys,
    policy: {
      validTo,
      createdAt,
      revealedAttributes
    }
  };
}
function deserializeArDataEntry(serializedPayload) {
  const result = {};
  const count = serializedPayload.read(2).readUInt16BE(0);
  for (let i3 = 0; i3 < count; i3++) {
    const arIdentity = serializedPayload.read(4);
    const data = deserializeChainArData(serializedPayload);
    result[arIdentity.readUInt32BE(0)] = data;
  }
  return result;
}
function deserializeChainArData(serializedPayload) {
  const idCredPubShare = serializedPayload.read(96);
  return {
    encIdCredPubShare: idCredPubShare.toString("hex")
  };
}
function deserializeCredentialPublicKeys(serializedPayload) {
  const count = serializedPayload.read(1).readUInt8(0);
  const keys = {};
  for (let i3 = 0; i3 < count; i3++) {
    const credentialVerifyKeyEntry = deserializeCredentialVerifyKey(serializedPayload);
    keys[credentialVerifyKeyEntry.index] = credentialVerifyKeyEntry.key;
  }
  const threshold = serializedPayload.read(1).readUInt8(0);
  return {
    keys,
    threshold
  };
}
function deserializeCredentialVerifyKey(serializedPayload) {
  const index = serializedPayload.read(1).readUInt8(0);
  const schemeTemp = serializedPayload.read(1).readUInt8(0);
  let scheme;
  if (SchemeId[schemeTemp] !== void 0) {
    scheme = SchemeId[schemeTemp];
  } else {
    throw new Error("Unsupported schemeId found during deserialization");
  }
  const verifyKey = serializedPayload.read(32);
  const verifyKeyObject = {
    schemeId: scheme.toString(),
    verifyKey: verifyKey.toString("hex")
  };
  return {
    index,
    key: verifyKeyObject
  };
}
function deserializeCredentialDeploymentProofs(serializedPayload) {
  const lengthOfProofBytes = serializedPayload.read(4);
  const proofBlock = serializedPayload.read(lengthOfProofBytes.readUInt32BE(0));
  return proofBlock.toString("hex");
}
function deserializeCredentialsToBeRemoved(serializedPayload) {
  const removeLength = serializedPayload.read(1).readUInt8(0);
  const removeCredIds = [];
  for (let a3 = 0; a3 < removeLength; a3++) {
    const credentialRegistrationId = serializedPayload.read(48);
    removeCredIds[a3] = credentialRegistrationId.toString("hex");
  }
  return {
    removeCredentialIds: removeCredIds
  };
}
function deserializeThreshold(serializedPayload) {
  const newThreshold = serializedPayload.read(1).readUInt8(0);
  return {
    threshold: newThreshold
  };
}

// node_modules/@noble/ed25519/index.js
var ed25519_CURVE = {
  p: 0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffedn,
  n: 0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3edn,
  h: 8n,
  a: 0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffecn,
  d: 0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3n,
  Gx: 0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51an,
  Gy: 0x6666666666666666666666666666666666666666666666666666666666666658n
};
var { p: P3, n: N3, Gx, Gy, a: _a, d: _d } = ed25519_CURVE;
var h4 = 8n;
var L2 = 32;
var L22 = 64;
var err = (m3 = "") => {
  throw new Error(m3);
};
var isBig = (n2) => typeof n2 === "bigint";
var isStr = (s3) => typeof s3 === "string";
var isBytes = (a3) => a3 instanceof Uint8Array || ArrayBuffer.isView(a3) && a3.constructor.name === "Uint8Array";
var abytes = (a3, l6) => !isBytes(a3) || typeof l6 === "number" && l6 > 0 && a3.length !== l6 ? err("Uint8Array expected") : a3;
var u8n = (len) => new Uint8Array(len);
var u8fr = (buf) => Uint8Array.from(buf);
var padh = (n2, pad) => n2.toString(16).padStart(pad, "0");
var bytesToHex = (b3) => Array.from(abytes(b3)).map((e2) => padh(e2, 2)).join("");
var C2 = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
var _ch = (ch) => {
  if (ch >= C2._0 && ch <= C2._9)
    return ch - C2._0;
  if (ch >= C2.A && ch <= C2.F)
    return ch - (C2.A - 10);
  if (ch >= C2.a && ch <= C2.f)
    return ch - (C2.a - 10);
  return;
};
var hexToBytes = (hex) => {
  const e2 = "hex invalid";
  if (!isStr(hex))
    return err(e2);
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2)
    return err(e2);
  const array = u8n(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = _ch(hex.charCodeAt(hi));
    const n2 = _ch(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0)
      return err(e2);
    array[ai] = n1 * 16 + n2;
  }
  return array;
};
var toU8 = (a3, len) => abytes(isStr(a3) ? hexToBytes(a3) : u8fr(abytes(a3)), len);
var cr = () => globalThis?.crypto;
var subtle = () => cr()?.subtle ?? err("crypto.subtle must be defined");
var concatBytes = (...arrs) => {
  const r2 = u8n(arrs.reduce((sum, a3) => sum + abytes(a3).length, 0));
  let pad = 0;
  arrs.forEach((a3) => {
    r2.set(a3, pad);
    pad += a3.length;
  });
  return r2;
};
var randomBytes = (len = L2) => {
  const c3 = cr();
  return c3.getRandomValues(u8n(len));
};
var big = BigInt;
var arange = (n2, min, max, msg = "bad number: out of range") => isBig(n2) && min <= n2 && n2 < max ? n2 : err(msg);
var M2 = (a3, b3 = P3) => {
  const r2 = a3 % b3;
  return r2 >= 0n ? r2 : b3 + r2;
};
var modN = (a3) => M2(a3, N3);
var invert = (num, md) => {
  if (num === 0n || md <= 0n)
    err("no inverse n=" + num + " mod=" + md);
  let a3 = M2(num, md), b3 = md, x3 = 0n, y5 = 1n, u2 = 1n, v2 = 0n;
  while (a3 !== 0n) {
    const q3 = b3 / a3, r2 = b3 % a3;
    const m3 = x3 - u2 * q3, n2 = y5 - v2 * q3;
    b3 = a3, a3 = r2, x3 = u2, y5 = v2, u2 = m3, v2 = n2;
  }
  return b3 === 1n ? M2(x3, md) : err("no inverse");
};
var apoint = (p5) => p5 instanceof Point ? p5 : err("Point expected");
var B256 = 2n ** 256n;
var Point = class _Point {
  static BASE;
  static ZERO;
  ex;
  ey;
  ez;
  et;
  constructor(ex, ey, ez, et) {
    const max = B256;
    this.ex = arange(ex, 0n, max);
    this.ey = arange(ey, 0n, max);
    this.ez = arange(ez, 1n, max);
    this.et = arange(et, 0n, max);
    Object.freeze(this);
  }
  static fromAffine(p5) {
    return new _Point(p5.x, p5.y, 1n, M2(p5.x * p5.y));
  }
  /** RFC8032 5.1.3: Uint8Array to Point. */
  static fromBytes(hex, zip215 = false) {
    const d4 = _d;
    const normed = u8fr(abytes(hex, L2));
    const lastByte = hex[31];
    normed[31] = lastByte & ~128;
    const y5 = bytesToNumLE(normed);
    const max = zip215 ? B256 : P3;
    arange(y5, 0n, max);
    const y22 = M2(y5 * y5);
    const u2 = M2(y22 - 1n);
    const v2 = M2(d4 * y22 + 1n);
    let { isValid, value: x3 } = uvRatio(u2, v2);
    if (!isValid)
      err("bad point: y not sqrt");
    const isXOdd = (x3 & 1n) === 1n;
    const isLastByteOdd = (lastByte & 128) !== 0;
    if (!zip215 && x3 === 0n && isLastByteOdd)
      err("bad point: x==0, isLastByteOdd");
    if (isLastByteOdd !== isXOdd)
      x3 = M2(-x3);
    return new _Point(x3, y5, 1n, M2(x3 * y5));
  }
  /** Checks if the point is valid and on-curve. */
  assertValidity() {
    const a3 = _a;
    const d4 = _d;
    const p5 = this;
    if (p5.is0())
      throw new Error("bad point: ZERO");
    const { ex: X, ey: Y2, ez: Z2, et: T2 } = p5;
    const X2 = M2(X * X);
    const Y22 = M2(Y2 * Y2);
    const Z22 = M2(Z2 * Z2);
    const Z4 = M2(Z22 * Z22);
    const aX2 = M2(X2 * a3);
    const left = M2(Z22 * M2(aX2 + Y22));
    const right = M2(Z4 + M2(d4 * M2(X2 * Y22)));
    if (left !== right)
      throw new Error("bad point: equation left != right (1)");
    const XY = M2(X * Y2);
    const ZT = M2(Z2 * T2);
    if (XY !== ZT)
      throw new Error("bad point: equation left != right (2)");
    return this;
  }
  /** Equality check: compare points P&Q. */
  equals(other) {
    const { ex: X1, ey: Y1, ez: Z1 } = this;
    const { ex: X2, ey: Y2, ez: Z2 } = apoint(other);
    const X1Z2 = M2(X1 * Z2);
    const X2Z1 = M2(X2 * Z1);
    const Y1Z2 = M2(Y1 * Z2);
    const Y2Z1 = M2(Y2 * Z1);
    return X1Z2 === X2Z1 && Y1Z2 === Y2Z1;
  }
  is0() {
    return this.equals(I4);
  }
  /** Flip point over y coordinate. */
  negate() {
    return new _Point(M2(-this.ex), this.ey, this.ez, M2(-this.et));
  }
  /** Point doubling. Complete formula. Cost: `4M + 4S + 1*a + 6add + 1*2`. */
  double() {
    const { ex: X1, ey: Y1, ez: Z1 } = this;
    const a3 = _a;
    const A4 = M2(X1 * X1);
    const B3 = M2(Y1 * Y1);
    const C3 = M2(2n * M2(Z1 * Z1));
    const D2 = M2(a3 * A4);
    const x1y1 = X1 + Y1;
    const E2 = M2(M2(x1y1 * x1y1) - A4 - B3);
    const G2 = D2 + B3;
    const F2 = G2 - C3;
    const H3 = D2 - B3;
    const X3 = M2(E2 * F2);
    const Y3 = M2(G2 * H3);
    const T3 = M2(E2 * H3);
    const Z3 = M2(F2 * G2);
    return new _Point(X3, Y3, Z3, T3);
  }
  /** Point addition. Complete formula. Cost: `8M + 1*k + 8add + 1*2`. */
  add(other) {
    const { ex: X1, ey: Y1, ez: Z1, et: T1 } = this;
    const { ex: X2, ey: Y2, ez: Z2, et: T2 } = apoint(other);
    const a3 = _a;
    const d4 = _d;
    const A4 = M2(X1 * X2);
    const B3 = M2(Y1 * Y2);
    const C3 = M2(T1 * d4 * T2);
    const D2 = M2(Z1 * Z2);
    const E2 = M2((X1 + Y1) * (X2 + Y2) - A4 - B3);
    const F2 = M2(D2 - C3);
    const G2 = M2(D2 + C3);
    const H3 = M2(B3 - a3 * A4);
    const X3 = M2(E2 * F2);
    const Y3 = M2(G2 * H3);
    const T3 = M2(E2 * H3);
    const Z3 = M2(F2 * G2);
    return new _Point(X3, Y3, Z3, T3);
  }
  /**
   * Point-by-scalar multiplication. Scalar must be in range 1 <= n < CURVE.n.
   * Uses {@link wNAF} for base point.
   * Uses fake point to mitigate side-channel leakage.
   * @param n scalar by which point is multiplied
   * @param safe safe mode guards against timing attacks; unsafe mode is faster
   */
  multiply(n2, safe = true) {
    if (!safe && (n2 === 0n || this.is0()))
      return I4;
    arange(n2, 1n, N3);
    if (n2 === 1n)
      return this;
    if (this.equals(G))
      return wNAF(n2).p;
    let p5 = I4;
    let f6 = G;
    for (let d4 = this; n2 > 0n; d4 = d4.double(), n2 >>= 1n) {
      if (n2 & 1n)
        p5 = p5.add(d4);
      else if (safe)
        f6 = f6.add(d4);
    }
    return p5;
  }
  /** Convert point to 2d xy affine point. (X, Y, Z) ∋ (x=X/Z, y=Y/Z) */
  toAffine() {
    const { ex: x3, ey: y5, ez: z2 } = this;
    if (this.equals(I4))
      return { x: 0n, y: 1n };
    const iz = invert(z2, P3);
    if (M2(z2 * iz) !== 1n)
      err("invalid inverse");
    return { x: M2(x3 * iz), y: M2(y5 * iz) };
  }
  toBytes() {
    const { x: x3, y: y5 } = this.assertValidity().toAffine();
    const b3 = numTo32bLE(y5);
    b3[31] |= x3 & 1n ? 128 : 0;
    return b3;
  }
  toHex() {
    return bytesToHex(this.toBytes());
  }
  // encode to hex string
  clearCofactor() {
    return this.multiply(big(h4), false);
  }
  isSmallOrder() {
    return this.clearCofactor().is0();
  }
  isTorsionFree() {
    let p5 = this.multiply(N3 / 2n, false).double();
    if (N3 % 2n)
      p5 = p5.add(this);
    return p5.is0();
  }
  static fromHex(hex, zip215) {
    return _Point.fromBytes(toU8(hex), zip215);
  }
  get x() {
    return this.toAffine().x;
  }
  get y() {
    return this.toAffine().y;
  }
  toRawBytes() {
    return this.toBytes();
  }
};
var G = new Point(Gx, Gy, 1n, M2(Gx * Gy));
var I4 = new Point(0n, 1n, 1n, 0n);
Point.BASE = G;
Point.ZERO = I4;
var numTo32bLE = (num) => hexToBytes(padh(arange(num, 0n, B256), L22)).reverse();
var bytesToNumLE = (b3) => big("0x" + bytesToHex(u8fr(abytes(b3)).reverse()));
var pow2 = (x3, power) => {
  let r2 = x3;
  while (power-- > 0n) {
    r2 *= r2;
    r2 %= P3;
  }
  return r2;
};
var pow_2_252_3 = (x3) => {
  const x22 = x3 * x3 % P3;
  const b22 = x22 * x3 % P3;
  const b4 = pow2(b22, 2n) * b22 % P3;
  const b5 = pow2(b4, 1n) * x3 % P3;
  const b10 = pow2(b5, 5n) * b5 % P3;
  const b20 = pow2(b10, 10n) * b10 % P3;
  const b40 = pow2(b20, 20n) * b20 % P3;
  const b80 = pow2(b40, 40n) * b40 % P3;
  const b160 = pow2(b80, 80n) * b80 % P3;
  const b240 = pow2(b160, 80n) * b80 % P3;
  const b250 = pow2(b240, 10n) * b10 % P3;
  const pow_p_5_8 = pow2(b250, 2n) * x3 % P3;
  return { pow_p_5_8, b2: b22 };
};
var RM1 = 0x2b8324804fc1df0b2b4d00993dfbd7a72f431806ad2fe478c4ee1b274a0ea0b0n;
var uvRatio = (u2, v2) => {
  const v3 = M2(v2 * v2 * v2);
  const v7 = M2(v3 * v3 * v2);
  const pow = pow_2_252_3(u2 * v7).pow_p_5_8;
  let x3 = M2(u2 * v3 * pow);
  const vx2 = M2(v2 * x3 * x3);
  const root1 = x3;
  const root2 = M2(x3 * RM1);
  const useRoot1 = vx2 === u2;
  const useRoot2 = vx2 === M2(-u2);
  const noRoot = vx2 === M2(-u2 * RM1);
  if (useRoot1)
    x3 = root1;
  if (useRoot2 || noRoot)
    x3 = root2;
  if ((M2(x3) & 1n) === 1n)
    x3 = M2(-x3);
  return { isValid: useRoot1 || useRoot2, value: x3 };
};
var modL_LE = (hash2) => modN(bytesToNumLE(hash2));
var sha512a = (...m3) => etc.sha512Async(...m3);
var hashFinishA = (res) => sha512a(res.hashable).then(res.finish);
var veriOpts = { zip215: true };
var _verify = (sig, msg, pub, opts = veriOpts) => {
  sig = toU8(sig, L22);
  msg = toU8(msg);
  pub = toU8(pub, L2);
  const { zip215 } = opts;
  let A4;
  let R3;
  let s3;
  let SB;
  let hashable = Uint8Array.of();
  try {
    A4 = Point.fromHex(pub, zip215);
    R3 = Point.fromHex(sig.slice(0, L2), zip215);
    s3 = bytesToNumLE(sig.slice(L2, L22));
    SB = G.multiply(s3, false);
    hashable = concatBytes(R3.toBytes(), A4.toBytes(), msg);
  } catch (error) {
  }
  const finish = (hashed) => {
    if (SB == null)
      return false;
    if (!zip215 && A4.isSmallOrder())
      return false;
    const k4 = modL_LE(hashed);
    const RkA = R3.add(A4.multiply(k4, false));
    return RkA.add(SB.negate()).clearCofactor().is0();
  };
  return { hashable, finish };
};
var verifyAsync = async (s3, m3, p5, opts = veriOpts) => hashFinishA(_verify(s3, m3, p5, opts));
var etc = {
  sha512Async: async (...messages) => {
    const s3 = subtle();
    const m3 = concatBytes(...messages);
    return u8n(await s3.digest("SHA-512", m3.buffer));
  },
  sha512Sync: void 0,
  bytesToHex,
  hexToBytes,
  concatBytes,
  mod: M2,
  invert,
  randomBytes
};
var W2 = 8;
var scalarBits = 256;
var pwindows = Math.ceil(scalarBits / W2) + 1;
var pwindowSize = 2 ** (W2 - 1);
var precompute = () => {
  const points = [];
  let p5 = G;
  let b3 = p5;
  for (let w2 = 0; w2 < pwindows; w2++) {
    b3 = p5;
    points.push(b3);
    for (let i3 = 1; i3 < pwindowSize; i3++) {
      b3 = b3.add(p5);
      points.push(b3);
    }
    p5 = b3.double();
  }
  return points;
};
var Gpows = void 0;
var ctneg = (cnd, p5) => {
  const n2 = p5.negate();
  return cnd ? n2 : p5;
};
var wNAF = (n2) => {
  const comp = Gpows || (Gpows = precompute());
  let p5 = I4;
  let f6 = G;
  const pow_2_w = 2 ** W2;
  const maxNum = pow_2_w;
  const mask = big(pow_2_w - 1);
  const shiftBy = big(W2);
  for (let w2 = 0; w2 < pwindows; w2++) {
    let wbits = Number(n2 & mask);
    n2 >>= shiftBy;
    if (wbits > pwindowSize) {
      wbits -= maxNum;
      n2 += 1n;
    }
    const off = w2 * pwindowSize;
    const offF = off;
    const offP = off + Math.abs(wbits) - 1;
    const isEven = w2 % 2 !== 0;
    const isNeg = wbits < 0;
    if (wbits === 0) {
      f6 = f6.add(ctneg(isEven, comp[offF]));
    } else {
      p5 = p5.add(ctneg(isNeg, comp[offP]));
    }
  }
  return { p: p5, f: f6 };
};

// node_modules/@concordium/web-sdk/lib/esm/signHelpers.js
var import_buffer15 = __toESM(require_buffer(), 1);
async function verifyAccountSignature(digest, signature, accountInfo) {
  if (Object.keys(signature).length < accountInfo.accountThreshold) {
    return false;
  }
  for (const credentialIndex of Object.keys(signature)) {
    const credential = accountInfo.accountCredentials[Number(credentialIndex)];
    if (!credential) {
      throw new Error("Signature contains signature for non-existing credential");
    }
    const credentialSignature = signature[Number(credentialIndex)];
    const credentialKeys = credential.value.contents.credentialPublicKeys;
    if (Object.keys(credentialSignature).length < credentialKeys.threshold) {
      return false;
    }
    for (const keyIndex of Object.keys(credentialSignature)) {
      const key = credentialKeys.keys[Number(keyIndex)];
      switch (key) {
        case void 0:
          throw new Error("Signature contains signature for non-existing keyIndex");
        case null:
          throw new Error('Found "null" (represents unknown key variants) in credential keys');
        default:
          break;
      }
      if (!await verifyAsync(credentialSignature[Number(keyIndex)], digest, key.verifyKey)) {
        return false;
      }
    }
  }
  return true;
}

// node_modules/@concordium/web-sdk/lib/esm/transactions/AccountTransactionV0.js
function serializeHeader(header) {
  const sender = AccountAddress_exports.toBuffer(header.sender);
  const nonce = encodeWord64(header.nonce.value);
  const energyAmount = encodeWord64(header.energyAmount.value);
  const payloadSize = encodeWord32(header.payloadSize);
  const expiry = encodeWord64(header.expiry.expiryEpochSeconds);
  return Uint8Array.from(import_buffer16.Buffer.concat([sender, nonce, energyAmount, payloadSize, expiry]));
}
function deserializeHeader(value) {
  const isRawBuffer = !(value instanceof Cursor);
  const cursor = isRawBuffer ? Cursor.fromBuffer(value) : value;
  const sender = AccountAddress_exports.fromBuffer(cursor.read(32));
  const nonce = SequenceNumber_exports.create(cursor.read(8).readBigUInt64BE(0));
  const energyAmount = Energy_exports.create(cursor.read(8).readBigUInt64BE(0));
  const payloadSize = cursor.read(4).readUInt32BE(0);
  const expiry = TransactionExpiry_exports.fromEpochSeconds(cursor.read(8).readBigUInt64BE(0));
  if (isRawBuffer && cursor.remainingBytes.length !== 0)
    throw new Error("Deserializing the transaction did not exhaust the buffer");
  return {
    sender,
    nonce,
    expiry,
    energyAmount,
    payloadSize
  };
}
function serialize(transaction) {
  const signature = serializeAccountTransactionSignature(transaction.signature);
  const payload = Payload_exports.serialize(transaction.payload);
  const header = serializeHeader(transaction.header);
  return Uint8Array.from(import_buffer16.Buffer.concat([signature, header, payload]));
}
function deserialize(value) {
  const isRawBuffer = !(value instanceof Cursor);
  const cursor = isRawBuffer ? Cursor.fromBuffer(value) : value;
  const signature = deserializeAccountTransactionSignature(cursor);
  const header = deserializeHeader(cursor);
  const payload = Payload_exports.deserialize(cursor);
  if (isRawBuffer && cursor.remainingBytes.length !== 0)
    throw new Error("Deserializing the transaction did not exhaust the buffer");
  return { version: 0, signature, header, payload };
}
function serializeBlockItem(transaction) {
  const blockItemKind = encodeWord8(BlockItemKind.AccountTransactionKind);
  return Uint8Array.from(import_buffer16.Buffer.concat([blockItemKind, serialize(transaction)]));
}
var HEADER_SIZE = BigInt(32 + 8 + 8 + 4 + 8);
function calculateEnergyCost(signatureCount, payload, transactionSpecificCost) {
  return Energy_exports.create(constantA * signatureCount + constantB * (HEADER_SIZE + BigInt(Payload_exports.sizeOf(payload))) + transactionSpecificCost.value);
}
function getAccountTransactionHash(transaction) {
  const serializedAccountTransaction = serialize(transaction);
  return Uint8Array.from(sha256([serializedAccountTransaction]));
}
function create6(unsigned, signature) {
  return { ...unsigned, signature };
}
function signDigest(transaction) {
  const serializedHeader = serializeHeader(transaction.header);
  const serializedPayload = Payload_exports.serialize(transaction.payload);
  return Uint8Array.from(sha256([serializedHeader, serializedPayload]));
}
async function createSignature(transaction, signer) {
  return await signer.sign(signDigest(transaction));
}
async function sign(transaction, signer) {
  return { ...transaction, signature: await createSignature(transaction, signer) };
}
async function verifySignature(transaction, signature, accountInfo) {
  const digest = signDigest(transaction);
  return verifyAccountSignature(digest, signature, accountInfo);
}

// node_modules/@concordium/web-sdk/lib/esm/transactions/AccountTransactionV1.js
var AccountTransactionV1_exports = {};
__export(AccountTransactionV1_exports, {
  calculateEnergyCost: () => calculateEnergyCost2,
  create: () => create7,
  createSignature: () => createSignature2,
  deserialize: () => deserialize2,
  deserializeHeader: () => deserializeHeader2,
  deserializeSignatures: () => deserializeSignatures,
  getAccountTransactionHash: () => getAccountTransactionHash2,
  serialize: () => serialize2,
  serializeBlockItem: () => serializeBlockItem2,
  serializeHeader: () => serializeHeader2,
  serializeSignatures: () => serializeSignatures,
  sign: () => sign2,
  signDigest: () => signDigest2,
  verifySignature: () => verifySignature2
});
var import_buffer17 = __toESM(require_buffer(), 1);
var headerSerializationSpec = { sponsor: orUndefined(AccountAddress_exports.toBuffer) };
function serializeHeader2({ sponsor: sponsor2, ...v0 }) {
  const options = { sponsor: sponsor2 };
  const bitmap = encodeWord16(getBitmap(options, ["sponsor"]));
  const v0Header = AccountTransactionV0_exports.serializeHeader(v0);
  const extension = Uint8Array.from(serializeFromSpec(headerSerializationSpec)(options));
  return Uint8Array.from(import_buffer17.Buffer.concat([bitmap, v0Header, extension]));
}
function serializeSignatures(signatures) {
  const sender = serializeAccountTransactionSignature(signatures.sender);
  const sponsor2 = signatures.sponsor !== void 0 ? serializeAccountTransactionSignature(signatures.sponsor) : encodeWord8(0);
  return Uint8Array.from(import_buffer17.Buffer.concat([sender, sponsor2]));
}
function serialize2(transaction) {
  const signatures = serializeSignatures(transaction.signatures);
  const header = serializeHeader2(transaction.header);
  const payload = Payload_exports.serialize(transaction.payload);
  return Uint8Array.from(import_buffer17.Buffer.concat([signatures, header, payload]));
}
var SPONSOR_MASK = 1;
var VALIDATION_MASK = 65535 - SPONSOR_MASK;
function deserializeBitmap(cursor) {
  const bitmap = cursor.read(2).readUInt16BE(0);
  if ((bitmap & VALIDATION_MASK) !== 0)
    throw new Error("Found unsupported bits in bitmap");
  return bitmap;
}
function deserializeHeaderOptions(cursor, bitmap) {
  const optionals = {};
  const hasSponsor = (bitmap & SPONSOR_MASK) !== 0;
  if (hasSponsor)
    optionals.sponsor = AccountAddress_exports.fromBuffer(cursor.read(32));
  return optionals;
}
function deserializeHeader2(value) {
  const isRawBuffer = !(value instanceof Cursor);
  const cursor = isRawBuffer ? Cursor.fromBuffer(value) : value;
  const bitmap = deserializeBitmap(cursor);
  const v0Header = AccountTransactionV0_exports.deserializeHeader(cursor);
  const options = deserializeHeaderOptions(cursor, bitmap);
  if (isRawBuffer && cursor.remainingBytes.length !== 0)
    throw new Error("Deserializing the transaction header did not exhaust the buffer");
  return { ...v0Header, ...options };
}
function deserializeSignatures(value) {
  const isRawBuffer = !(value instanceof Cursor);
  const cursor = isRawBuffer ? Cursor.fromBuffer(value) : value;
  const sender = deserializeAccountTransactionSignature(cursor);
  const hasSponsor = Boolean(cursor.peek(1).readUInt8(0));
  let sponsor2;
  if (hasSponsor) {
    sponsor2 = deserializeAccountTransactionSignature(cursor);
  } else {
    cursor.skip(1);
  }
  if (isRawBuffer && cursor.remainingBytes.length !== 0)
    throw new Error("Deserializing the transaction signature did not exhaust the buffer");
  return { sender, sponsor: sponsor2 };
}
function deserialize2(value) {
  const isRawBuffer = !(value instanceof Cursor);
  const cursor = isRawBuffer ? Cursor.fromBuffer(value) : value;
  const signatures = deserializeSignatures(cursor);
  const header = deserializeHeader2(cursor);
  const payload = Payload_exports.deserialize(cursor);
  if (isRawBuffer && cursor.remainingBytes.length !== 0)
    throw new Error("Deserializing the transaction did not exhaust the buffer");
  return { version: 1, signatures, header, payload };
}
function serializeBlockItem2(transaction) {
  const blockItemKind = encodeWord8(BlockItemKind.AccountTransactionV1Kind);
  return Uint8Array.from(import_buffer17.Buffer.concat([blockItemKind, serialize2(transaction)]));
}
function headerSize({ sponsor: sponsor2 = false }) {
  const optionsSize = sponsor2 ? 32n : 0n;
  return 2n + AccountTransactionV0_exports.HEADER_SIZE + optionsSize;
}
function calculateEnergyCost2(signatureCount, payload, transactionSpecificCost, configuration) {
  return Energy_exports.create(constantA * signatureCount + constantB * (headerSize(configuration) + BigInt(Payload_exports.sizeOf(payload))) + transactionSpecificCost.value);
}
var PREFIX = import_buffer17.Buffer.from("00".repeat(31) + "01", "hex");
function getAccountTransactionHash2(transaction) {
  const serializedAccountTransaction = serialize2(transaction);
  return Uint8Array.from(sha256([serializedAccountTransaction]));
}
function create7(unsigned, signatures) {
  return { ...unsigned, signatures };
}
function signDigest2(transaction) {
  const serializedHeader = serializeHeader2(transaction.header);
  const serializedPayload = Payload_exports.serialize(transaction.payload);
  return Uint8Array.from(sha256([PREFIX, serializedHeader, serializedPayload]));
}
async function createSignature2(transaction, signer) {
  return await signer.sign(signDigest2(transaction));
}
async function sign2(transaction, signer) {
  return {
    ...transaction,
    signatures: { sender: await createSignature2(transaction, signer) }
  };
}
async function verifySignature2(transaction, signature, accountInfo) {
  const digest = signDigest2(transaction);
  return verifyAccountSignature(digest, signature, accountInfo);
}

// node_modules/@concordium/web-sdk/lib/esm/transactions/Payload.js
var Payload_exports = {};
__export(Payload_exports, {
  configureDelegation: () => configureDelegation,
  configureValidator: () => configureValidator,
  create: () => create8,
  deployModule: () => deployModule,
  deserialize: () => deserialize3,
  fromJSON: () => fromJSON15,
  fromJSONString: () => fromJSONString,
  initContract: () => initContract,
  registerData: () => registerData,
  serialize: () => serialize3,
  sizeOf: () => sizeOf,
  toJSON: () => toJSON,
  toJSONString: () => toJSONString,
  tokenUpdate: () => tokenUpdate,
  transfer: () => transfer,
  updateContract: () => updateContract,
  updateCredentialKeys: () => updateCredentialKeys,
  updateCredentials: () => updateCredentials
});
var import_buffer18 = __toESM(require_buffer(), 1);

// node_modules/@concordium/web-sdk/lib/esm/json-bigint.js
var import_json_bigint = __toESM(require_json_bigint(), 1);
function stringify2(value) {
  return import_json_bigint.default.stringify(value);
}
function parse3(value) {
  return (0, import_json_bigint.default)({ useNativeBigInt: true, alwaysParseAsBig: true }).parse(value);
}

// node_modules/@concordium/web-sdk/lib/esm/transactions/Payload.js
function transfer(payload, memo = payload.memo) {
  return memo !== void 0 ? { type: AccountTransactionType.TransferWithMemo, ...payload, memo } : { type: AccountTransactionType.Transfer, ...payload };
}
function transferToJSON({ type, ...transfer3 }) {
  const handler = new SimpleTransferHandler();
  return { type: TransactionKindString.Transfer, ...handler.toJSON(transfer3) };
}
function transferFromJSON({ type, ...json }) {
  const handler = new SimpleTransferHandler();
  return transfer(handler.fromJSON(json));
}
function transferWithMemoToJSON({ type, ...transferWithMemo }) {
  const handler = new SimpleTransferWithMemoHandler();
  return { type: TransactionKindString.TransferWithMemo, ...handler.toJSON(transferWithMemo) };
}
function transferWithMemoFromJSON({ type, ...json }) {
  const handler = new SimpleTransferWithMemoHandler();
  return transfer(handler.fromJSON(json));
}
function deployModule(payload) {
  return { type: AccountTransactionType.DeployModule, ...payload };
}
function deployModuleToJSON({ type, ...value }) {
  const handler = new DeployModuleHandler();
  return { type: TransactionKindString.DeployModule, ...handler.toJSON(value) };
}
function deployModuleFromJSON({ type, ...json }) {
  const handler = new DeployModuleHandler();
  return deployModule(handler.fromJSON(json));
}
function initContract(payload) {
  return { type: AccountTransactionType.InitContract, ...payload };
}
function initContractToJSON({ type, ...value }) {
  const handler = new InitContractHandler();
  return { type: TransactionKindString.InitContract, ...handler.toJSON(value) };
}
function initContractFromJSON({ type, ...json }) {
  const handler = new InitContractHandler();
  return initContract(handler.fromJSON(json));
}
function updateContract(payload) {
  return { type: AccountTransactionType.Update, ...payload };
}
function updateContractToJSON({ type, ...value }) {
  const handler = new UpdateContractHandler();
  return { type: TransactionKindString.Update, ...handler.toJSON(value) };
}
function updateContractFromJSON({ type, ...json }) {
  const handler = new UpdateContractHandler();
  return updateContract(handler.fromJSON(json));
}
function updateCredentials(payload) {
  return { type: AccountTransactionType.UpdateCredentials, ...payload };
}
function updateCredentialsToJSON({ type, ...value }) {
  const handler = new UpdateCredentialsHandler();
  return { type: TransactionKindString.UpdateCredentials, ...handler.toJSON(value) };
}
function updateCredentialsFromJSON({ type, ...json }) {
  const handler = new UpdateCredentialsHandler();
  return updateCredentials(handler.fromJSON(json));
}
function updateCredentialKeys(payload) {
  return { type: AccountTransactionType.UpdateCredentialKeys, ...payload };
}
function registerData(payload) {
  return { type: AccountTransactionType.RegisterData, ...payload };
}
function registerDataToJSON({ type, ...value }) {
  const handler = new RegisterDataHandler();
  return { type: TransactionKindString.RegisterData, ...handler.toJSON(value) };
}
function registerDataFromJSON({ type, ...json }) {
  const handler = new RegisterDataHandler();
  return registerData(handler.fromJSON(json));
}
function configureDelegation(payload) {
  return { type: AccountTransactionType.ConfigureDelegation, ...payload };
}
function configureDelegationToJSON({ type, ...value }) {
  const handler = new ConfigureDelegationHandler();
  return { type: TransactionKindString.ConfigureDelegation, ...handler.toJSON(value) };
}
function configureDelegationFromJSON({ type, ...json }) {
  const handler = new ConfigureDelegationHandler();
  return configureDelegation(handler.fromJSON(json));
}
function configureValidator(payload) {
  return { type: AccountTransactionType.ConfigureBaker, ...payload };
}
function configureValidatorToJSON({ type, ...value }) {
  const handler = new ConfigureBakerHandler();
  return { type: TransactionKindString.ConfigureBaker, ...handler.toJSON(value) };
}
function configureValidatorFromJSON({ type, ...json }) {
  const handler = new ConfigureBakerHandler();
  return configureValidator(handler.fromJSON(json));
}
function tokenUpdate(payload) {
  return { type: AccountTransactionType.TokenUpdate, ...payload };
}
function tokenUpdateToJSON({ type, ...value }) {
  const handler = new TokenUpdateHandler();
  return { type: TransactionKindString.TokenUpdate, ...handler.toJSON(value) };
}
function tokenUpdateFromJSON({ type, ...json }) {
  const handler = new TokenUpdateHandler();
  return tokenUpdate(handler.fromJSON(json));
}
function create8(type, payload) {
  switch (type) {
    case AccountTransactionType.Transfer:
      return transfer(payload);
    case AccountTransactionType.TransferWithMemo:
      return transfer(payload);
    case AccountTransactionType.DeployModule:
      return deployModule(payload);
    case AccountTransactionType.InitContract:
      return initContract(payload);
    case AccountTransactionType.Update:
      return updateContract(payload);
    case AccountTransactionType.UpdateCredentials:
      return updateCredentials(payload);
    case AccountTransactionType.RegisterData:
      return registerData(payload);
    case AccountTransactionType.ConfigureDelegation:
      return configureDelegation(payload);
    case AccountTransactionType.ConfigureBaker:
      return configureValidator(payload);
    case AccountTransactionType.TokenUpdate:
      return tokenUpdate(payload);
    default:
      throw new Error("The provided transaction type is not supported: " + type);
  }
}
function toJSON(payload) {
  switch (payload.type) {
    case AccountTransactionType.Transfer:
      return transferToJSON(payload);
    case AccountTransactionType.TransferWithMemo:
      return transferWithMemoToJSON(payload);
    case AccountTransactionType.DeployModule:
      return deployModuleToJSON(payload);
    case AccountTransactionType.InitContract:
      return initContractToJSON(payload);
    case AccountTransactionType.Update:
      return updateContractToJSON(payload);
    case AccountTransactionType.UpdateCredentials:
      return updateCredentialsToJSON(payload);
    case AccountTransactionType.RegisterData:
      return registerDataToJSON(payload);
    case AccountTransactionType.ConfigureDelegation:
      return configureDelegationToJSON(payload);
    case AccountTransactionType.ConfigureBaker:
      return configureValidatorToJSON(payload);
    case AccountTransactionType.TokenUpdate:
      return tokenUpdateToJSON(payload);
    default:
      throw new Error("The provided transaction type is not supported: " + payload.type);
  }
}
function fromJSON15(json) {
  if (typeof json !== "object" || json === null)
    throw new Error("Expected object");
  if (!("type" in json) || typeof json.type !== "string")
    throw new Error("invalid transaction type");
  switch (json.type) {
    case getTransactionKindString(AccountTransactionType.Transfer):
      return transferFromJSON(json);
    case getTransactionKindString(AccountTransactionType.TransferWithMemo):
      return transferWithMemoFromJSON(json);
    case getTransactionKindString(AccountTransactionType.DeployModule):
      return deployModuleFromJSON(json);
    case getTransactionKindString(AccountTransactionType.InitContract):
      return initContractFromJSON(json);
    case getTransactionKindString(AccountTransactionType.Update):
      return updateContractFromJSON(json);
    case getTransactionKindString(AccountTransactionType.UpdateCredentials):
      return updateCredentialsFromJSON(json);
    case getTransactionKindString(AccountTransactionType.RegisterData):
      return registerDataFromJSON(json);
    case getTransactionKindString(AccountTransactionType.ConfigureDelegation):
      return configureDelegationFromJSON(json);
    case getTransactionKindString(AccountTransactionType.ConfigureBaker):
      return configureValidatorFromJSON(json);
    case getTransactionKindString(AccountTransactionType.TokenUpdate):
      return tokenUpdateFromJSON(json);
    default:
      throw new Error("The provided transaction type is not supported: " + json.type);
  }
}
function toJSONString(payload) {
  return stringify2(toJSON(payload));
}
function fromJSONString(jsonString) {
  return fromJSON15(parse3(jsonString));
}
function serialize3(payload) {
  const serializedType = serializeAccountTransactionType(payload.type);
  const accountTransactionHandler = getAccountTransactionHandler(payload.type);
  const serializedPayload = accountTransactionHandler.serialize(payload);
  return Uint8Array.from(import_buffer18.Buffer.concat([serializedType, serializedPayload]));
}
function sizeOf(payload) {
  return serialize3(payload).length;
}
function deserialize3(value) {
  const isRawBuffer = !(value instanceof Cursor);
  const cursor = isRawBuffer ? Cursor.fromBuffer(value) : value;
  const type = deserializeUint8(cursor);
  let payload;
  switch (type) {
    case AccountTransactionType.Transfer:
      payload = transfer(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.TransferWithMemo:
      payload = transfer(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.DeployModule:
      payload = deployModule(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.InitContract:
      payload = initContract(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.Update:
      payload = updateContract(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.UpdateCredentials:
      payload = updateCredentials(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.RegisterData:
      payload = registerData(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.ConfigureDelegation:
      payload = configureDelegation(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.ConfigureBaker:
      payload = configureValidator(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.TokenUpdate:
      payload = tokenUpdate(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    case AccountTransactionType.UpdateCredentialKeys:
      payload = updateCredentialKeys(getAccountTransactionHandler(type).deserialize(cursor));
      break;
    default:
      throw new Error("TransactionType is not a valid value: " + type);
  }
  if (isRawBuffer && cursor.remainingBytes.length !== 0)
    throw new Error("Deserializing the transaction did not exhaust the buffer");
  return payload;
}

// node_modules/@concordium/web-sdk/lib/esm/transactions/Transaction/index.js
var Transaction_exports = {};
__export(Transaction_exports, {
  Builder: () => Builder,
  addSignature: () => addSignature,
  addSponsorSignature: () => addSponsorSignature,
  builderFromJSON: () => builderFromJSON,
  configureDelegation: () => configureDelegation2,
  configureValidator: () => configureValidator2,
  create: () => create9,
  deployModule: () => deployModule2,
  finalize: () => finalize,
  fromJSONString: () => fromJSONString2,
  fromLegacyAccountTransaction: () => fromLegacyAccountTransaction,
  getAccountTransactionHash: () => getAccountTransactionHash3,
  getEnergyCost: () => getEnergyCost,
  initContract: () => initContract2,
  isConfigured: () => isConfigured,
  isMultiSig: () => isMultiSig,
  isSignable: () => isSignable,
  isSponsorable: () => isSponsorable,
  mergeSignaturesInto: () => mergeSignaturesInto,
  preFinalized: () => preFinalized,
  registerData: () => registerData2,
  serializeBlockItem: () => serializeBlockItem3,
  sign: () => sign3,
  signAndFinalize: () => signAndFinalize,
  signableFromJSON: () => signableFromJSON,
  sponsor: () => sponsor,
  toJSON: () => toJSON2,
  toJSONString: () => toJSONString2,
  toLegacyAccountTransaction: () => toLegacyAccountTransaction,
  tokenUpdate: () => tokenUpdate2,
  transfer: () => transfer2,
  updateContract: () => updateContract2,
  updateCredentials: () => updateCredentials2,
  verifySignature: () => verifySignature3
});

// node_modules/@concordium/web-sdk/lib/esm/types/json.js
var import_json_bigint2 = __toESM(require_json_bigint(), 1);
function bigintFromJSON(json) {
  assert(typeof json === "bigint" || typeof json === "number" || typeof json === "string");
  return BigInt(json);
}

// node_modules/@concordium/web-sdk/lib/esm/transactions/Transaction/shared.js
function headerToJSON(header) {
  const json = {
    sender: header.sender?.toJSON(),
    nonce: header.nonce?.toJSON(),
    expiry: header.expiry?.toJSON(),
    executionEnergyAmount: header.executionEnergyAmount.value
  };
  if (header.numSignatures !== void 0) {
    json.numSignatures = Number(header.numSignatures);
  }
  if (header.sponsor !== void 0) {
    json.sponsor = {
      account: header.sponsor.account.toJSON(),
      numSignatures: Number(header.sponsor.numSignatures)
    };
  }
  return json;
}
function sponsorDetailsFromJSON(json) {
  assertIn(json, "account", "numSignatures");
  return { account: AccountAddress_exports.fromJSON(json.account), numSignatures: bigintFromJSON(json.numSignatures) };
}
function headerFromJSON(json) {
  assertIn(json, "executionEnergyAmount");
  assertInteger(json.executionEnergyAmount);
  return {
    sender: orUndefined(AccountAddress_exports.fromJSON)(json.sender),
    nonce: orUndefined(SequenceNumber_exports.fromJSON)(json.nonce),
    expiry: orUndefined(TransactionExpiry_exports.fromJSON)(json.expiry),
    executionEnergyAmount: Energy_exports.create(json.executionEnergyAmount),
    numSignatures: orUndefined(bigintFromJSON)(json.numSignatures),
    sponsor: orUndefined(sponsorDetailsFromJSON)(json.sponsor)
  };
}

// node_modules/@concordium/web-sdk/lib/esm/transactions/Transaction/finalized.js
function preFinalized(transaction) {
  const { expiry, sender, nonce, numSignatures = 1n } = transaction.header;
  const energyAmount = Transaction_exports.getEnergyCost({
    ...transaction,
    header: { ...transaction.header, numSignatures }
  });
  const v0Header = {
    expiry,
    sender,
    nonce,
    payloadSize: Payload_exports.sizeOf(transaction.payload),
    energyAmount
  };
  if (transaction.version === 0) {
    return {
      version: 0,
      header: v0Header,
      payload: transaction.payload
    };
  }
  const v1Header = {
    ...v0Header,
    sponsor: transaction.header.sponsor?.account
  };
  return {
    version: 1,
    header: v1Header,
    payload: transaction.payload
  };
}
async function signAndFinalize(transaction, signer) {
  const signed = await sign3(transaction, signer);
  return finalize(signed);
}
function finalize(transaction) {
  switch (transaction.version) {
    case 0:
      return AccountTransactionV0_exports.create(preFinalized(transaction), transaction.signature);
    case 1:
      return AccountTransactionV1_exports.create(preFinalized(transaction), transaction.signatures);
  }
}
function getAccountTransactionHash3(transaction) {
  switch (transaction.version) {
    case 0:
      return AccountTransactionV0_exports.getAccountTransactionHash(transaction);
    case 1:
      return AccountTransactionV1_exports.getAccountTransactionHash(transaction);
  }
}
function serializeBlockItem3(transaction) {
  switch (transaction.version) {
    case 0:
      return AccountTransactionV0_exports.serializeBlockItem(transaction);
    case 1:
      return AccountTransactionV1_exports.serializeBlockItem(transaction);
  }
}

// node_modules/@concordium/web-sdk/lib/esm/transactions/Transaction/signable.js
function validateSignatureAmount(signature, numAllowed, role = "sender") {
  const sigs = countSignatures(signature);
  if (sigs > numAllowed)
    throw new Error(`Too many ${role} signatures added to the transaction. Counted ${sigs}, but transaction specifies ${numAllowed} allowed number of signatures.`);
}
function isSignable(transaction) {
  const hasVersion = "version" in transaction && typeof transaction.version === "number" && [0, 1].includes(transaction.version);
  const hasSigs = "signature" in transaction || "signatures" in transaction;
  return hasVersion && hasSigs;
}
function addSignature(transaction, signature) {
  switch (transaction.version) {
    case 0: {
      const signed = {
        ...transaction,
        signature
      };
      return mergeSignaturesInto(transaction, signed);
    }
    case 1: {
      const signed = {
        ...transaction,
        signatures: { sender: signature }
      };
      return mergeSignaturesInto(transaction, signed);
    }
  }
}
async function sign3(transaction, signer) {
  let signature;
  switch (transaction.version) {
    case 0: {
      signature = await AccountTransactionV0_exports.createSignature(preFinalized(transaction), signer);
      break;
    }
    case 1: {
      signature = await AccountTransactionV1_exports.createSignature(preFinalized(transaction), signer);
      break;
    }
  }
  return addSignature(transaction, signature);
}
function addSponsorSignature(transaction, signature) {
  const signed = {
    ...transaction,
    signatures: { sponsor: signature, sender: {} }
  };
  return mergeSignaturesInto(transaction, signed);
}
async function sponsor(transaction, signer) {
  let signature = await AccountTransactionV1_exports.createSignature(preFinalized(transaction), signer);
  return addSponsorSignature(transaction, signature);
}
function mergeSignature(a3, b3) {
  if (a3 === void 0)
    return b3;
  if (b3 === void 0)
    return a3;
  const signature = {};
  for (const credIndex in a3) {
    signature[credIndex] = { ...a3[credIndex] };
  }
  for (const credIndex in b3) {
    if (signature[credIndex] === void 0) {
      signature[credIndex] = { ...b3[credIndex] };
      continue;
    }
    for (const keyIndex in b3[credIndex]) {
      const sig = signature[credIndex][keyIndex];
      if (sig !== void 0)
        throw new Error(`Duplicate signature found for credential index ${credIndex} at key index ${keyIndex}`);
      signature[credIndex][keyIndex] = b3[credIndex][keyIndex];
    }
  }
  return signature;
}
async function verifySignature3(transaction, signature, accountInfo) {
  switch (transaction.version) {
    case 0:
      return AccountTransactionV0_exports.verifySignature(preFinalized(transaction), signature, accountInfo);
    case 1:
      return AccountTransactionV1_exports.verifySignature(preFinalized(transaction), signature, accountInfo);
  }
}
function mergeSignaturesInto(target, other) {
  if (target.version !== other.version)
    throw new Error('"a" is incompatible with "b"');
  switch (target.version) {
    case 0: {
      const signature = mergeSignature(target.signature, other.signature);
      validateSignatureAmount(signature, target.header.numSignatures);
      target.signature = signature;
      return target;
    }
    case 1: {
      const bv1 = other;
      const sender = mergeSignature(target.signatures.sender, bv1.signatures.sender);
      const sponsor2 = mergeSignature(target.signatures.sponsor, bv1.signatures.sponsor);
      validateSignatureAmount(sender, target.header.numSignatures);
      validateSignatureAmount(sponsor2 ?? {}, target.header.sponsor?.numSignatures ?? 0n);
      target.signatures = { sender, sponsor: sponsor2 };
      return target;
    }
  }
}
function signableToJSON(transaction) {
  const json = {
    header: headerToJSON(transaction.header),
    payload: Payload_exports.toJSON(transaction.payload)
  };
  if (transaction.version === 0) {
    return { version: 0, signature: transaction.signature, ...json };
  }
  return { version: 1, signatures: transaction.signatures, ...json };
}
function signableHeaderFromJSON(json) {
  const { sender, nonce, expiry, numSignatures, ...header } = headerFromJSON(json);
  assert(isDefined(sender));
  assert(isDefined(nonce));
  assert(isDefined(expiry));
  assert(isDefined(numSignatures));
  return { ...header, sender, nonce, expiry, numSignatures };
}
function signableFromJSON(json) {
  assertIn(json, "header", "payload", "version");
  assertInteger(json.version);
  const header = signableHeaderFromJSON(json.header);
  const payload = Payload_exports.fromJSON(json.payload);
  if (Number(json.version) === 0) {
    assertIn(json, "signature");
    assertObject(json.signature);
    return { version: 0, header, payload, signature: json.signature };
  }
  if (Number(json.version) === 1) {
    assertIn(json, "signatures");
    assertObject(json.signatures);
    return { version: 1, header, payload, signatures: json.signatures };
  }
  throw new Error('Failed to parse "Signable" from value');
}

// node_modules/@concordium/web-sdk/lib/esm/transactions/Transaction/builder.js
function isConfigured(transaction) {
  const { header: { nonce, expiry, sender, executionEnergyAmount } } = transaction;
  return isDefined(nonce) && isDefined(expiry) && isDefined(sender) && isDefined(executionEnergyAmount);
}
function isMultiSig(transaction) {
  const { header: { numSignatures } } = transaction;
  return isDefined(numSignatures) && numSignatures > 1n;
}
function isSponsorable(transaction) {
  return "sponsor" in transaction.header && isDefined(transaction.header.sponsor);
}
var Builder = class {
  constructor(header, payload) {
    this.header = header;
    this.payload = payload;
  }
  addMetadata({ sender, nonce, expiry = TransactionExpiry_exports.futureMinutes(5) }) {
    if ([this.header.sender, this.header.nonce, this.header.expiry].every(isDefined))
      throw new Error("Number of transaction metadata has already been specified.");
    this.header.sender = sender;
    this.header.nonce = nonce;
    this.header.expiry = expiry;
    return this;
  }
  configured() {
    if (isConfigured(this)) {
      return this;
    }
  }
  addMultiSig(numSignaturesSender) {
    if (this.header.numSignatures !== void 0)
      throw new Error("Number of transaction sender signatures has already been specified.");
    this.header.numSignatures = BigInt(numSignaturesSender);
    return this;
  }
  multiSig() {
    if (isMultiSig(this)) {
      return this;
    }
  }
  addSponsor(account, numSignaturesSponsor = 1) {
    if (this.header.sponsor !== void 0)
      throw new Error("Number of transaction sponsor details have already been specified.");
    this.header.numSignatures = this.header.numSignatures ?? 1n;
    this.header.sponsor = { account, numSignatures: BigInt(numSignaturesSponsor) };
    return this;
  }
  sponsorable() {
    if (isSponsorable(this)) {
      return this;
    }
  }
  build() {
    const { header: { numSignatures = 1n }, payload } = this;
    const header = { ...this.header, numSignatures };
    if (isSponsorable(this)) {
      return { version: 1, header, payload, signatures: { sender: {} } };
    }
    return { version: 0, header, payload, signature: {} };
  }
  /**
   * Serializes the transaction to JSON format.
   *
   * @returns the JSON representation of the transaction
   */
  toJSON() {
    return toJSON2(this);
  }
};
function create9(type, payload) {
  switch (type) {
    case AccountTransactionType.Transfer:
      return transfer2(payload);
    case AccountTransactionType.TransferWithMemo:
      return transfer2(payload);
    case AccountTransactionType.DeployModule:
      return deployModule2(payload);
    case AccountTransactionType.InitContract:
      const { maxContractExecutionEnergy: initEnergy, ...initPayload } = payload;
      return initContract2(initPayload, initEnergy);
    case AccountTransactionType.Update:
      const { maxContractExecutionEnergy: updateEnergy, ...updatePayload } = payload;
      return updateContract2(updatePayload, updateEnergy);
    case AccountTransactionType.UpdateCredentials:
      const { currentNumberOfCredentials, ...credPayload } = payload;
      return updateCredentials2(credPayload, currentNumberOfCredentials);
    case AccountTransactionType.RegisterData:
      return registerData2(payload);
    case AccountTransactionType.ConfigureDelegation:
      return configureDelegation2(payload);
    case AccountTransactionType.ConfigureBaker:
      return configureValidator2(payload);
    case AccountTransactionType.TokenUpdate:
      return tokenUpdate2(payload);
    default:
      throw new Error("The provided type is not supported: " + type);
  }
}
function fromLegacyAccountTransaction({ type, header, payload }) {
  return create9(type, payload).addMetadata(header);
}
function toLegacyAccountTransaction(transaction) {
  const { header: { numSignatures, executionEnergyAmount, ...header }, payload: { type, ...payload } } = transaction;
  switch (type) {
    case AccountTransactionType.InitContract:
    case AccountTransactionType.Update:
      return {
        header,
        type,
        payload: { ...payload, maxContractExecutionEnergy: executionEnergyAmount }
      };
    default:
      return { header, type, payload };
  }
}
var isPayloadWithType = (payload) => payload.type !== void 0;
var isWithMemo = (payload) => payload.memo !== void 0;
function transfer2(payload, memo) {
  if (!isPayloadWithType(payload)) {
    return transfer2(Payload_exports.transfer(payload, memo));
  }
  if (isWithMemo(payload)) {
    const handler2 = new SimpleTransferWithMemoHandler();
    return new Builder({ executionEnergyAmount: Energy_exports.create(handler2.getBaseEnergyCost()) }, payload);
  }
  const handler = new SimpleTransferHandler();
  return new Builder({ executionEnergyAmount: Energy_exports.create(handler.getBaseEnergyCost()) }, payload);
}
function updateCredentials2(payload, currentNumberOfCredentials) {
  if (!isPayloadWithType(payload))
    return updateCredentials2(Payload_exports.updateCredentials(payload), currentNumberOfCredentials);
  const handler = new UpdateCredentialsHandler();
  return new Builder({ executionEnergyAmount: Energy_exports.create(handler.getBaseEnergyCost({ ...payload, currentNumberOfCredentials })) }, payload);
}
function configureValidator2(payload) {
  if (!isPayloadWithType(payload))
    return configureValidator2(Payload_exports.configureValidator(payload));
  const handler = new ConfigureBakerHandler();
  return new Builder({ executionEnergyAmount: Energy_exports.create(handler.getBaseEnergyCost(payload)) }, payload);
}
function configureDelegation2(payload) {
  if (!isPayloadWithType(payload))
    return configureDelegation2(Payload_exports.configureDelegation(payload));
  const handler = new ConfigureDelegationHandler();
  return new Builder({ executionEnergyAmount: Energy_exports.create(handler.getBaseEnergyCost()) }, payload);
}
function tokenUpdate2(payload) {
  if (!isPayloadWithType(payload))
    return tokenUpdate2(Payload_exports.tokenUpdate(payload));
  const handler = new TokenUpdateHandler();
  return new Builder({ executionEnergyAmount: Energy_exports.create(handler.getBaseEnergyCost(payload)) }, payload);
}
function deployModule2(payload) {
  if (!isPayloadWithType(payload))
    return deployModule2(Payload_exports.deployModule(payload));
  const handler = new DeployModuleHandler();
  return new Builder({ executionEnergyAmount: Energy_exports.create(handler.getBaseEnergyCost(payload)) }, payload);
}
function registerData2(payload) {
  if (!isPayloadWithType(payload))
    return registerData2(Payload_exports.registerData(payload));
  const handler = new RegisterDataHandler();
  return new Builder({ executionEnergyAmount: Energy_exports.create(handler.getBaseEnergyCost()) }, payload);
}
function initContract2(payload, maxContractExecutionEnergy) {
  if (!isPayloadWithType(payload))
    return initContract2(Payload_exports.initContract(payload), maxContractExecutionEnergy);
  const handler = new InitContractHandler();
  return new Builder({ executionEnergyAmount: Energy_exports.create(handler.getBaseEnergyCost({ ...payload, maxContractExecutionEnergy })) }, payload);
}
function updateContract2(payload, maxContractExecutionEnergy) {
  if (!isPayloadWithType(payload))
    return updateContract2(Payload_exports.updateContract(payload), maxContractExecutionEnergy);
  const handler = new UpdateContractHandler();
  return new Builder({ executionEnergyAmount: Energy_exports.create(handler.getBaseEnergyCost({ ...payload, maxContractExecutionEnergy })) }, payload);
}
function getEnergyCost({ header: { numSignatures = 1n, executionEnergyAmount, sponsor: sponsor2 }, payload }) {
  switch (true) {
    case isDefined(sponsor2):
      const numSigs = numSignatures + (sponsor2?.numSignatures ?? 0n);
      const config = { sponsor: isDefined(sponsor2) };
      return AccountTransactionV1_exports.calculateEnergyCost(numSigs, payload, executionEnergyAmount, config);
  }
  return AccountTransactionV0_exports.calculateEnergyCost(numSignatures, payload, executionEnergyAmount);
}
function builderFromJSON(json) {
  assertIn(json, "header");
  assertIn(json, "payload");
  const header = headerFromJSON(json.header);
  const payload = Payload_exports.fromJSON(json.payload);
  return new Builder(header, payload);
}
function toJSON2(transaction) {
  if (isSignable(transaction)) {
    return signableToJSON(transaction);
  }
  return { header: headerToJSON(transaction.header), payload: Payload_exports.toJSON(transaction.payload) };
}
function toJSONString2(transaction) {
  return stringify2(toJSON2(transaction));
}
function fromJSONString2(jsonString, fromJSON16) {
  return fromJSON16(parse3(jsonString));
}

// node_modules/@concordium/web-sdk/lib/esm/pub/types/AccountAddress.js
var AccountAddress_exports2 = {};
__export(AccountAddress_exports2, {
  JSON_DISCRIMINATOR: () => JSON_DISCRIMINATOR2,
  equals: () => equals2,
  fromBase58: () => fromBase58,
  fromBuffer: () => fromBuffer,
  fromJSON: () => fromJSON2,
  fromSchemaValue: () => fromSchemaValue2,
  fromTypedJSON: () => fromTypedJSON2,
  getAlias: () => getAlias,
  instanceOf: () => instanceOf2,
  isAlias: () => isAlias,
  toBase58: () => toBase58,
  toBuffer: () => toBuffer,
  toSchemaValue: () => toSchemaValue2,
  toTypedJSON: () => toTypedJSON2,
  toUnwrappedJSON: () => toUnwrappedJSON2
});

// node_modules/@concordium/web-sdk/lib/esm/pub/types/ContractAddress.js
var ContractAddress_exports2 = {};
__export(ContractAddress_exports2, {
  JSON_DISCRIMINATOR: () => JSON_DISCRIMINATOR3,
  create: () => create,
  equals: () => equals3,
  fromSchemaValue: () => fromSchemaValue3,
  fromSerializable: () => fromSerializable,
  fromTypedJSON: () => fromTypedJSON3,
  fromUnwrappedJSON: () => fromUnwrappedJSON,
  instanceOf: () => instanceOf3,
  toSchemaValue: () => toSchemaValue3,
  toSerializable: () => toSerializable,
  toString: () => toString2,
  toTypedJSON: () => toTypedJSON3,
  toUnwrappedJSON: () => toUnwrappedJSON3
});

// node_modules/@concordium/web-sdk/lib/esm/pub/types/ModuleReference.js
var ModuleReference_exports2 = {};
__export(ModuleReference_exports2, {
  JSON_DISCRIMINATOR: () => JSON_DISCRIMINATOR10,
  equals: () => equals6,
  fromBuffer: () => fromBuffer4,
  fromHexString: () => fromHexString4,
  fromJSON: () => fromJSON10,
  fromTypedJSON: () => fromTypedJSON6,
  instanceOf: () => instanceOf11,
  toHexString: () => toHexString4,
  toTypedJSON: () => toTypedJSON6,
  toUnwrappedJSON: () => toUnwrappedJSON5
});

// node_modules/@concordium/wallet-connectors/dist/WalletConnect.js
var import_buffer19 = __toESM(require_buffer());

// node_modules/@concordium/wallet-connectors/dist/error.js
var UnreachableCaseError = class extends Error {
  constructor(type, val) {
    super(`invalid ${type} kind '${val}`);
    this.type = type;
    this.val = val;
  }
};

// node_modules/@concordium/wallet-connectors/dist/WalletConnect.js
var WalletConnectMethod;
(function(WalletConnectMethod2) {
  WalletConnectMethod2["SignAndSendTransaction"] = "sign_and_send_transaction";
  WalletConnectMethod2["SignAndSendSponsoredTransaction"] = "sign_and_send_sponsored_transaction";
  WalletConnectMethod2["SignMessage"] = "sign_message";
  WalletConnectMethod2["RequestVerifiablePresentation"] = "request_verifiable_presentation";
})(WalletConnectMethod || (WalletConnectMethod = {}));
var WalletConnectEvent;
(function(WalletConnectEvent2) {
  WalletConnectEvent2["ChainChanged"] = "chain_changed";
  WalletConnectEvent2["AccountsChanged"] = "accounts_changed";
})(WalletConnectEvent || (WalletConnectEvent = {}));

// node_modules/@concordium/wallet-connectors/dist/constants.js
var TESTNET_GENESIS_BLOCK_HASH = "4221332d34e1694168c2a0c0b3fd0f273809612cb13d000d5c2e00e85f50f796";
var MAINNET_GENESIS_BLOCK_HASH = "9dd9ca4d19e9393877d2c44b70f89acbfc0883c2243e5eeaecc0d1cd0503f478";
var TESTNET = {
  name: "testnet",
  genesisHash: TESTNET_GENESIS_BLOCK_HASH,
  grpcOpts: {
    baseUrl: "https://grpc.testnet.concordium.com:20000"
  },
  ccdScanBaseUrl: "https://testnet.ccdscan.io"
};
var MAINNET = {
  name: "mainnet",
  genesisHash: MAINNET_GENESIS_BLOCK_HASH,
  grpcOpts: {
    baseUrl: "https://grpc.mainnet.concordium.software:20000"
  },
  ccdScanBaseUrl: "https://ccdscan.io"
};
var CONCORDIUM_WALLET_MAINNET = {
  id: "ConcordiumMainet",
  name: "Concordium Wallet",
  links: {
    native: "concordiumwallet://"
  },
  iconUrl: "data:image/webp;base64,UklGRhYJAABXRUJQVlA4WAoAAAAIAAAA9QAA9QAAVlA4IJAIAADwNwCdASr2APYAPpVKmUejIqEU2wQoNAlE9Ld+Pizr+LYWxZS/TBwLdH/K6W0R2gHuBnEX9aexL/V+gdjmAc/GkRS1VumIAPqd6Bfuvmh9edZ2MnaC/rbgdjbmZmZmZmZmZmZmZmZmZmbIZmTyXTucuirhRPGoAfpkGImqqt/3YwASWFmyG/bP9A39oE5zptUrEnIUEPxyb10xsoP3VDW/cPDwzQGMQhPiKDZ/AXJqcA+3qvnRGhVvjzWO38+JZONxLAMSQln7oacp/aGkTP2CI7U//o7VM3pR4MfkbVoOIXAsGwxsynfeCnsnsY8iVDG7KHQosBfI/xrvmdCADpYcI6NG6Jd3sQqZzsYKzIvGarc+4jFmxKnQEkcpfIZUXieXjQT64aW7tr6Vcy+BC7BftL5EN7fDuWTcCh9xPy5oX3jpEyxNGPwoCbL5y2fMA05eDBANchp+zkopFSdgf5a+S6wS5+W5s8tpOsnBgTnAcI9q0uOTEwCjYSa10TYoZpDhXAih5wReIWxxtS51BN4r9t/r+3XAjLG6TB2p8JLlG360tlj26fz2nHbnIgAAAAKIzOg/60pkb+lEZnQV5b5WU7TjXD68QwAA/vS/wEnP/oMKreuAAAAA/WfNc36Y3zMAAAAA2UAO1xjKXsqNaC5HPIM3yNL+BQ8hQt+wxmwpHDKIc3UouEzyT2lywAHIsI8P/5fMoHSq1d5n+dlw8xmDXlr7XrHtkc25rz2ueWwnEYFwfKQaJgoR1kCrRAABtudYDWl5aMRIA2UlZ0bSWrzjlb/mgBql8N3jfgtVK4F3OI2JOw+DqPiRdEjGz8i0AvNomL3KcwP3L7zRmfp2HGZvCYuhR8jyCtWUBABLg6wCm0TkgxpRApBKS5IClkhuF/UnCWUhq5ntDP+oTZlUVCq4qL6A19+rk9AJ6ox/aGKLuCJE/Sys9oJHTWk7bbd2AK+7W+E1x7PDdFRmteme1WcuX5ZW5gSJ/JSuCWT55kLBz3i0JwvcuNtgWif0fPNSB71IEXXsv7Dl0TvZtfItF+V/MljUPJMvk7qqEnsFFcUeYVgT+253x6Lbg2NB+hEdDDCd3b7FIpqYFKB++q3vmLwxDMQH6e5OROxmjWieruIQ9y9uWvkTpoqCvPL10PIDL8NihCdI4ZS293VL7GW2ld4AZeGtrgczeIWwwRRfJMtiRk9hp5SguQCzK6hE2j0i2+MP05g3l0HsvgYLU+OSaLslG9i+oWCVizfJvxSJx6guQQWEfBWPZBi8Y5TwaPKPCD2f74wtejTEeLdmzFg7KAE6ZqSeQPi+cN3rzS+NdGQA+3F7HQKapSmgVJWJ+HPc7WEv9cEIn2i6NNMunpgLp+ZrFpQDqjyWVplxH2n1+lrMiwOJVTTubzRTMAMSP/kkT3tj9LmfHpF7qI+scitZetxN1QTM8NG5zr8fX/UVU/HolSx2YXqIXV5wi/mCGIU7eXZoGxLSeHULMMKZ7c2UmZaE643Tl5HCaO2Ri5lFYbMkwPqqKL33tLVb2Tycl0nQyzihq1M7aVT6KVIDnxDPrCDjEOUI5zsmvqniV0Qp2bPq8frtn/KrhV3sP/L4E7LMM/jcwr5y6yghSOvBDAfLsjgJf7lfwMayafHmmiP+Zj5lz8mtCt8esQm2i1gQrcoziKfYKmGO8qycD9hkNFi5IBEz2J1VMQNkbnTz0ysgf1WSsrxDkhwSHqNcOZAD22Xy7L2IcwqWTTZRxmhOWlp5OP8JkMI2prkoojZ1JbrPRexFlg+2ZFWeBdgxc5OhGqLoL1mnISRyRfZkdugOnxnIB/SiCxhA51Uw4RaE/mVsMsMxt8jQB9/WGWlQ0LBkaCvsdSIBwsKIge6OPK1rvR6N7L/YU0VmHIsjRvO2SBympDY/yS5V4CETf8+0TfGnIo2J1oLqD3BbuZB25s7yTMLtmESRtLB5HbuGhnRjf4Gi69a0ziESm543hKe3+nQiD/jcjXw8VTLb5oe+jIBOpledmLdHXug0OOcSqjoh4GCDN8cka29NCHpxJNhsO0+CTNcIfGBTnvVG2L6SH4QLgVOLsZryT1lungAz2S6V7Yhk3iGHFi1jBZYKwfyNbs0u0S+uYBEl6hhYoobezYRHLlZx+kMEv09+YgDR/056s6m4VjzRhi32AfkbeJnrfX3UEfCbNOBH8xIExiEeU0M2WNfHD0wbEuG3NVB/sqdSAp+jaTYr0TCP6oYjw7opj7NdNfwekPkuyvK5g1x2ijisTDPVh2+ppc8o6//M/EbOi2BP3L2l15/dm/hi1EC51FSzUmrJUkY+v6E8zoT04p124JMHLamYtii9kiVyIx+YDFlHA+UiXH6OtXFo4+sdwUe7kyfaEnTV/7lwShO+U2fPYeJ8e8wQ1iHSMKOYhWaakW+v7wspz2hqgJ4ZiRE5yHobn90KASZBSoxhSFB2mnQSot3UYqpyzonnlyPHSwQ/tmr+P0k+QFMmhreH0APbWTVrLhWLyWx0iVEMQZqG8deFJnUzafelQ/fQKq72PnHlvjZycEw+A2FbPxtc/lyh3OWzh5gMd9vkqVBMUU4tnXS6GDRdqNtRxtzeKw4BwTtfIxsxFJl9t+njZV3GsS+1TRSb5grO9xX84n96SD+YS/GmK9WTdcRLRcvE+nc9KskXTMjD4X4i4aiJE0tzYdngR4870RCRJVSdsWT3lR8U/6q73Ftl/NMG/JoLK28WyADmuj4wLLxchOBptE+cFjRw7Syp4lZdT2a4dZ8yKL6drDCwAQ5Hd+JMSvTck3HvV7OHnG1HJNhYyBKbTsN7eSzry1JxztqGVOxxS9dt1gv3QL0kb/G3KtbxgNfLxS0orOw2Ck3FA0W73AFKAovPp7n2sr4gFItAPoKQIK6uC6gHlvqjZgj3wrT2dgfgY09Sx8oQ/Cdt6TgAAEVYSUZfAAAASUkqAAgAAAABAGmHBAABAAAAGgAAAAAAAAABAIaSBwAyAAAALAAAAAAAAABBU0NJSQAAADEuNzIuMC0yM0otTkFRQkZIMlE3Tk9OQU80QldBN1pHQ05WTUkuMC4yLTkA"
};
var CONCORDIUM_WALLET_TESTNET = {
  id: "ConcordiumTestnet",
  name: "Concordium Wallet (Testnet)",
  links: {
    native: "concordiumwallettest://"
  },
  iconUrl: "data:image/webp;base64,UklGRhYJAABXRUJQVlA4WAoAAAAIAAAA9QAA9QAAVlA4IJAIAADwNwCdASr2APYAPpVKmUejIqEU2wQoNAlE9Ld+Pizr+LYWxZS/TBwLdH/K6W0R2gHuBnEX9aexL/V+gdjmAc/GkRS1VumIAPqd6Bfuvmh9edZ2MnaC/rbgdjbmZmZmZmZmZmZmZmZmZmbIZmTyXTucuirhRPGoAfpkGImqqt/3YwASWFmyG/bP9A39oE5zptUrEnIUEPxyb10xsoP3VDW/cPDwzQGMQhPiKDZ/AXJqcA+3qvnRGhVvjzWO38+JZONxLAMSQln7oacp/aGkTP2CI7U//o7VM3pR4MfkbVoOIXAsGwxsynfeCnsnsY8iVDG7KHQosBfI/xrvmdCADpYcI6NG6Jd3sQqZzsYKzIvGarc+4jFmxKnQEkcpfIZUXieXjQT64aW7tr6Vcy+BC7BftL5EN7fDuWTcCh9xPy5oX3jpEyxNGPwoCbL5y2fMA05eDBANchp+zkopFSdgf5a+S6wS5+W5s8tpOsnBgTnAcI9q0uOTEwCjYSa10TYoZpDhXAih5wReIWxxtS51BN4r9t/r+3XAjLG6TB2p8JLlG360tlj26fz2nHbnIgAAAAKIzOg/60pkb+lEZnQV5b5WU7TjXD68QwAA/vS/wEnP/oMKreuAAAAA/WfNc36Y3zMAAAAA2UAO1xjKXsqNaC5HPIM3yNL+BQ8hQt+wxmwpHDKIc3UouEzyT2lywAHIsI8P/5fMoHSq1d5n+dlw8xmDXlr7XrHtkc25rz2ueWwnEYFwfKQaJgoR1kCrRAABtudYDWl5aMRIA2UlZ0bSWrzjlb/mgBql8N3jfgtVK4F3OI2JOw+DqPiRdEjGz8i0AvNomL3KcwP3L7zRmfp2HGZvCYuhR8jyCtWUBABLg6wCm0TkgxpRApBKS5IClkhuF/UnCWUhq5ntDP+oTZlUVCq4qL6A19+rk9AJ6ox/aGKLuCJE/Sys9oJHTWk7bbd2AK+7W+E1x7PDdFRmteme1WcuX5ZW5gSJ/JSuCWT55kLBz3i0JwvcuNtgWif0fPNSB71IEXXsv7Dl0TvZtfItF+V/MljUPJMvk7qqEnsFFcUeYVgT+253x6Lbg2NB+hEdDDCd3b7FIpqYFKB++q3vmLwxDMQH6e5OROxmjWieruIQ9y9uWvkTpoqCvPL10PIDL8NihCdI4ZS293VL7GW2ld4AZeGtrgczeIWwwRRfJMtiRk9hp5SguQCzK6hE2j0i2+MP05g3l0HsvgYLU+OSaLslG9i+oWCVizfJvxSJx6guQQWEfBWPZBi8Y5TwaPKPCD2f74wtejTEeLdmzFg7KAE6ZqSeQPi+cN3rzS+NdGQA+3F7HQKapSmgVJWJ+HPc7WEv9cEIn2i6NNMunpgLp+ZrFpQDqjyWVplxH2n1+lrMiwOJVTTubzRTMAMSP/kkT3tj9LmfHpF7qI+scitZetxN1QTM8NG5zr8fX/UVU/HolSx2YXqIXV5wi/mCGIU7eXZoGxLSeHULMMKZ7c2UmZaE643Tl5HCaO2Ri5lFYbMkwPqqKL33tLVb2Tycl0nQyzihq1M7aVT6KVIDnxDPrCDjEOUI5zsmvqniV0Qp2bPq8frtn/KrhV3sP/L4E7LMM/jcwr5y6yghSOvBDAfLsjgJf7lfwMayafHmmiP+Zj5lz8mtCt8esQm2i1gQrcoziKfYKmGO8qycD9hkNFi5IBEz2J1VMQNkbnTz0ysgf1WSsrxDkhwSHqNcOZAD22Xy7L2IcwqWTTZRxmhOWlp5OP8JkMI2prkoojZ1JbrPRexFlg+2ZFWeBdgxc5OhGqLoL1mnISRyRfZkdugOnxnIB/SiCxhA51Uw4RaE/mVsMsMxt8jQB9/WGWlQ0LBkaCvsdSIBwsKIge6OPK1rvR6N7L/YU0VmHIsjRvO2SBympDY/yS5V4CETf8+0TfGnIo2J1oLqD3BbuZB25s7yTMLtmESRtLB5HbuGhnRjf4Gi69a0ziESm543hKe3+nQiD/jcjXw8VTLb5oe+jIBOpledmLdHXug0OOcSqjoh4GCDN8cka29NCHpxJNhsO0+CTNcIfGBTnvVG2L6SH4QLgVOLsZryT1lungAz2S6V7Yhk3iGHFi1jBZYKwfyNbs0u0S+uYBEl6hhYoobezYRHLlZx+kMEv09+YgDR/056s6m4VjzRhi32AfkbeJnrfX3UEfCbNOBH8xIExiEeU0M2WNfHD0wbEuG3NVB/sqdSAp+jaTYr0TCP6oYjw7opj7NdNfwekPkuyvK5g1x2ijisTDPVh2+ppc8o6//M/EbOi2BP3L2l15/dm/hi1EC51FSzUmrJUkY+v6E8zoT04p124JMHLamYtii9kiVyIx+YDFlHA+UiXH6OtXFo4+sdwUe7kyfaEnTV/7lwShO+U2fPYeJ8e8wQ1iHSMKOYhWaakW+v7wspz2hqgJ4ZiRE5yHobn90KASZBSoxhSFB2mnQSot3UYqpyzonnlyPHSwQ/tmr+P0k+QFMmhreH0APbWTVrLhWLyWx0iVEMQZqG8deFJnUzafelQ/fQKq72PnHlvjZycEw+A2FbPxtc/lyh3OWzh5gMd9vkqVBMUU4tnXS6GDRdqNtRxtzeKw4BwTtfIxsxFJl9t+njZV3GsS+1TRSb5grO9xX84n96SD+YS/GmK9WTdcRLRcvE+nc9KskXTMjD4X4i4aiJE0tzYdngR4870RCRJVSdsWT3lR8U/6q73Ftl/NMG/JoLK28WyADmuj4wLLxchOBptE+cFjRw7Syp4lZdT2a4dZ8yKL6drDCwAQ5Hd+JMSvTck3HvV7OHnG1HJNhYyBKbTsN7eSzry1JxztqGVOxxS9dt1gv3QL0kb/G3KtbxgNfLxS0orOw2Ck3FA0W73AFKAovPp7n2sr4gFItAPoKQIK6uC6gHlvqjZgj3wrT2dgfgY09Sx8oQ/Cdt6TgAAEVYSUZfAAAASUkqAAgAAAABAGmHBAABAAAAGgAAAAAAAAABAIaSBwAyAAAALAAAAAAAAABBU0NJSQAAADEuNzIuMC0yM0otTkFRQkZIMlE3Tk9OQU80QldBN1pHQ05WTUkuMC4yLTkA"
};
var CRYPTO_X_WALLET_MAINNET = {
  id: "CryptoXMainnet",
  name: "CryptoX Wallet",
  links: {
    native: "cryptox://"
  },
  iconUrl: "data:image/webp;base64,UklGRq4IAABXRUJQVlA4WAoAAAAIAAAA9QAA9QAAVlA4ICgIAAAQOgCdASr2APYAPpVKoEkjIqOSyUxoPAlE9LdwtsRcx/9gEtbFXvJX9o7XP8ry3Exkinwu7z+AF+K/03dWQAfVX0QplKp3QA8Pf6o8/X1n7B/RmGuEjujA2X94H9Ils4eF/eB/TLc1bMOYHponzYnW45tSVbKO4s6aWDbnZBN8etJtH6RwKvug93bxlxPcj46z4/joqBPQeDnhb/V5/qjNeRkPPUHB7yb9N5wUCGnBATC8NnVBCY+A6kfon3gc6wFKZLzZe74G3EGkWnsvHeB+1vbOAXnGDl2WrZY184H2KkfqjNeSoAyzI9bkAKXW8RdUglOxcqDgkw2HdFoFe1gf39eUH2ZcHmWqaEEC5Q4zwqksQgadEONzedgasd2q0UCiLbZiPyuLP79FTWFSDveMUrcgA7Rk2bV+ifeCn8NvX8QVPVu6YRhgPGc+umJoz3u0zP7+c1OXBPhgbX9Xs70D70p/2A/7P91eHdkPWNYB+LpPGMmfeH6LmrWyE+uv8ABHOCEyupPOX1P3GtTGrNUmeP1QaaxV3wb27lEhZ5AVG94m9djgcCF6RwIyAKmE4Frmzhdf7AUkxK3hSpwU9eCp4ddjWvHxA1JH6p6zh4X5DR+qes4eF/eBGAD+/GOOD0ClKcAAAqRdPxubKr/L584gM2R1GGUPwp6dQs3fqadFiNS0+UXHk48GXr/0CA1vPw94tlA/jDnPSJDk6HOAAsSyiUDWyNiAZjhMzhwR1ihKcRvC6+5pZKddwGBppAqmkWV7DxF3fBR9A5Eu/M2jHwlFef+hNvWyPtYroh/q+C/WB6QfX+YxIQAjlZO4N22KbvhaxdAU9d3+yT8RCH68Xg1kXsBu1OdDF1ZKKWK1HjY4uDphi24Y85fjkMRsI+DK6o4r//pgutNgWmCHHMU6mAk4WoR5asz6VBUnJyDq6VYEh7roO4KlLvj0JYmuaD/7k5hBxI1dOXYaeW+wn0Lw856iR7QxYE/0lMgxY6THgo4r3izH6XkipF6ydVm19gJVO+aRBSdgeTiXSb+4jIIms4+iCE1Q8WCt55wrccLop7D1irdreS1BXi6HOxOUmuAygrDzr0oamrmtdwtJT21j29wZLQVRj+80zwjnBv74jwL7ufMlKZTqB3BlsFMbZRHNc9PcP3qR1Hh5vib2Uta8DY05nmmK7KVT4oAmdEYxgWsX8dT1pw0L2zicxRti2UsL7WkSJDc1mtZeeO60ZryALGtlG4neZN/hl2UICIOEh7RHDGv+qOKgJ3aHGPoyA3Lb13L4S8YdcPX44qMPskuduOyHRXgY+jHBw58b0eYbYQSPvpqgfZnSDHkTvCoq9KcHlrmM1268HUGMpBZLpaXoptD5sBWWWZdjgDrrwIbbWq8KxqdkJQbmWU6DesSHDRnoYjaHgXU944Q/02sILCdeIrK/PZHqb1LhcSvN6nhr/YuZybtHMhitfcV+q4ULdjO3TZ0CwtofxNgtKy0z/kzPlrJjSKQyR/oGBdTqLwoBWv5M7An4/oho1b4L0x+gu2gg/mV6T4HJK5dQtyUDzIBUhxfY8bpGOYvkfo3t0ksmG4acz9QJyqcDWwKOjYDtjDwrTz3OQ3OMsZe3GEQ19KHURtuMAsuy97OTzkpMnBrsC8jr2carFvkqs0Y33HGHMHyTbC7YDm5Vsd+BZUIoas5mIiWPUsAxHZ6e3rbbipZflMaAYrigtjfMr0+JMz0qn2AADshftyWH2YERoTT4f67ghSXth68jTZfZyEZ4bBvgo+h/tNWlfzVwgjDTfuEe6xvhzNe4URmp8J2KnxfvspQcRpF9viYYbwf2qkupDhAiPB2XEF5YX6gJqzTCLW/KGN/sCzh0xUP1WTroYsrIUJ/Mwxi/MYPjzAG8DhZNMP/MBw0rhhSt9hx7f8iKgPchSVXEk1jGCzq0vF47tCTFGILFlWa+b4FfEoLrMt6FBK6NKs44+rc78jmgE7fyuKRAS6TtJM8MfSQ0BrODb+W9mEmOqkgTFZWdXcy9YjCCLY1XE2NghV2+HvOnYYsjFh8X25QJJnn3G3JFv3plL0h1IaDVM++QwdqTN9fVD6myV3HOqfUVr0uSK/x6R34xMWDnpYtmM31i2O09aFpm1+v7SXi5va1wc1bgMr0z+CZVIrYg2WsObb8j/I4QKag/VHKIL0uh+vl3k4diQdUgK5OCwkMNswEd/Cj5ZobjWUWVp57tmFL3KMUAHXHs2u/ppJe8Exq7Z/OD4icEULC4A3LgBiZdwPtslgwZKjE2k+HuY/bcQalvgkzthgPUD18YwA+JsSBjt4Kie5j3vgMSwuLCqbKVGfiobimvXFFlWyH1YDQuAITt43hv4K9zIktCZtcQZVJsLD1qoKrZjb3eI+BxYIQNqKN5f8esUE4QdamfUZwLAEOpKKg7q8y9FCm8I361uViycyCX8UhJggyEWLhrnSqQ+jJ/dySd+u6CbimALEYV8+Z+XIT9ZYEf+l7iJEoVxIeKMX8wvhKKVeSgsfo4gRjjNbXfZl8zX+V8mlCTL42h4pFJuSDYQbOP4IEwDkhm0U4CiI30x5PlSM+qE4AWC2CStLSvsObBc7wff1zWNdkAjzKvh03fe/NTVaBFo5da3Mz5i3ppXGIPVphrUIu98U62QNTfberbnpekvG5HP/glYaXO1NqOfjeTt4gUD1Ue+d0OjqGmil1Wot7ueZX48je6PPbGtP1EgCILadHi5Y3XaHGhIy4jUhhIh0TOl4mYkeqyfiTUliyB8Ua+1uMmsxzYkMAAzEfAcoAAAABFWElGXwAAAElJKgAIAAAAAQBphwQAAQAAABoAAAAAAAAAAQCGkgcAMgAAACwAAAAAAAAAQVNDSUkAAAAxLjcyLjEtMjNKLUlBTkxVTzVVT0FTQTNSU0U1UFhCVDRQNkdFLjAuMi01AA=="
};
var CRYPTO_X_WALLET_TESTNET = {
  id: "CryptoXTestnet",
  name: "CryptoX Wallet (Testnet)",
  links: {
    native: "cryptoxtestnet://"
  },
  iconUrl: "data:image/webp;base64,UklGRq4IAABXRUJQVlA4WAoAAAAIAAAA9QAA9QAAVlA4ICgIAAAQOgCdASr2APYAPpVKoEkjIqOSyUxoPAlE9LdwtsRcx/9gEtbFXvJX9o7XP8ry3Exkinwu7z+AF+K/03dWQAfVX0QplKp3QA8Pf6o8/X1n7B/RmGuEjujA2X94H9Ils4eF/eB/TLc1bMOYHponzYnW45tSVbKO4s6aWDbnZBN8etJtH6RwKvug93bxlxPcj46z4/joqBPQeDnhb/V5/qjNeRkPPUHB7yb9N5wUCGnBATC8NnVBCY+A6kfon3gc6wFKZLzZe74G3EGkWnsvHeB+1vbOAXnGDl2WrZY184H2KkfqjNeSoAyzI9bkAKXW8RdUglOxcqDgkw2HdFoFe1gf39eUH2ZcHmWqaEEC5Q4zwqksQgadEONzedgasd2q0UCiLbZiPyuLP79FTWFSDveMUrcgA7Rk2bV+ifeCn8NvX8QVPVu6YRhgPGc+umJoz3u0zP7+c1OXBPhgbX9Xs70D70p/2A/7P91eHdkPWNYB+LpPGMmfeH6LmrWyE+uv8ABHOCEyupPOX1P3GtTGrNUmeP1QaaxV3wb27lEhZ5AVG94m9djgcCF6RwIyAKmE4Frmzhdf7AUkxK3hSpwU9eCp4ddjWvHxA1JH6p6zh4X5DR+qes4eF/eBGAD+/GOOD0ClKcAAAqRdPxubKr/L584gM2R1GGUPwp6dQs3fqadFiNS0+UXHk48GXr/0CA1vPw94tlA/jDnPSJDk6HOAAsSyiUDWyNiAZjhMzhwR1ihKcRvC6+5pZKddwGBppAqmkWV7DxF3fBR9A5Eu/M2jHwlFef+hNvWyPtYroh/q+C/WB6QfX+YxIQAjlZO4N22KbvhaxdAU9d3+yT8RCH68Xg1kXsBu1OdDF1ZKKWK1HjY4uDphi24Y85fjkMRsI+DK6o4r//pgutNgWmCHHMU6mAk4WoR5asz6VBUnJyDq6VYEh7roO4KlLvj0JYmuaD/7k5hBxI1dOXYaeW+wn0Lw856iR7QxYE/0lMgxY6THgo4r3izH6XkipF6ydVm19gJVO+aRBSdgeTiXSb+4jIIms4+iCE1Q8WCt55wrccLop7D1irdreS1BXi6HOxOUmuAygrDzr0oamrmtdwtJT21j29wZLQVRj+80zwjnBv74jwL7ufMlKZTqB3BlsFMbZRHNc9PcP3qR1Hh5vib2Uta8DY05nmmK7KVT4oAmdEYxgWsX8dT1pw0L2zicxRti2UsL7WkSJDc1mtZeeO60ZryALGtlG4neZN/hl2UICIOEh7RHDGv+qOKgJ3aHGPoyA3Lb13L4S8YdcPX44qMPskuduOyHRXgY+jHBw58b0eYbYQSPvpqgfZnSDHkTvCoq9KcHlrmM1268HUGMpBZLpaXoptD5sBWWWZdjgDrrwIbbWq8KxqdkJQbmWU6DesSHDRnoYjaHgXU944Q/02sILCdeIrK/PZHqb1LhcSvN6nhr/YuZybtHMhitfcV+q4ULdjO3TZ0CwtofxNgtKy0z/kzPlrJjSKQyR/oGBdTqLwoBWv5M7An4/oho1b4L0x+gu2gg/mV6T4HJK5dQtyUDzIBUhxfY8bpGOYvkfo3t0ksmG4acz9QJyqcDWwKOjYDtjDwrTz3OQ3OMsZe3GEQ19KHURtuMAsuy97OTzkpMnBrsC8jr2carFvkqs0Y33HGHMHyTbC7YDm5Vsd+BZUIoas5mIiWPUsAxHZ6e3rbbipZflMaAYrigtjfMr0+JMz0qn2AADshftyWH2YERoTT4f67ghSXth68jTZfZyEZ4bBvgo+h/tNWlfzVwgjDTfuEe6xvhzNe4URmp8J2KnxfvspQcRpF9viYYbwf2qkupDhAiPB2XEF5YX6gJqzTCLW/KGN/sCzh0xUP1WTroYsrIUJ/Mwxi/MYPjzAG8DhZNMP/MBw0rhhSt9hx7f8iKgPchSVXEk1jGCzq0vF47tCTFGILFlWa+b4FfEoLrMt6FBK6NKs44+rc78jmgE7fyuKRAS6TtJM8MfSQ0BrODb+W9mEmOqkgTFZWdXcy9YjCCLY1XE2NghV2+HvOnYYsjFh8X25QJJnn3G3JFv3plL0h1IaDVM++QwdqTN9fVD6myV3HOqfUVr0uSK/x6R34xMWDnpYtmM31i2O09aFpm1+v7SXi5va1wc1bgMr0z+CZVIrYg2WsObb8j/I4QKag/VHKIL0uh+vl3k4diQdUgK5OCwkMNswEd/Cj5ZobjWUWVp57tmFL3KMUAHXHs2u/ppJe8Exq7Z/OD4icEULC4A3LgBiZdwPtslgwZKjE2k+HuY/bcQalvgkzthgPUD18YwA+JsSBjt4Kie5j3vgMSwuLCqbKVGfiobimvXFFlWyH1YDQuAITt43hv4K9zIktCZtcQZVJsLD1qoKrZjb3eI+BxYIQNqKN5f8esUE4QdamfUZwLAEOpKKg7q8y9FCm8I361uViycyCX8UhJggyEWLhrnSqQ+jJ/dySd+u6CbimALEYV8+Z+XIT9ZYEf+l7iJEoVxIeKMX8wvhKKVeSgsfo4gRjjNbXfZl8zX+V8mlCTL42h4pFJuSDYQbOP4IEwDkhm0U4CiI30x5PlSM+qE4AWC2CStLSvsObBc7wff1zWNdkAjzKvh03fe/NTVaBFo5da3Mz5i3ppXGIPVphrUIu98U62QNTfberbnpekvG5HP/glYaXO1NqOfjeTt4gUD1Ue+d0OjqGmil1Wot7ueZX48je6PPbGtP1EgCILadHi5Y3XaHGhIy4jUhhIh0TOl4mYkeqyfiTUliyB8Ua+1uMmsxzYkMAAzEfAcoAAAABFWElGXwAAAElJKgAIAAAAAQBphwQAAQAAABoAAAAAAAAAAQCGkgcAMgAAACwAAAAAAAAAQVNDSUkAAAAxLjcyLjEtMjNKLUlBTkxVTzVVT0FTQTNSU0U1UFhCVDRQNkdFLjAuMi01AA=="
};
var DEFAULT_MOBILE_WALLETS = {
  [TESTNET.name]: [CONCORDIUM_WALLET_TESTNET, CRYPTO_X_WALLET_TESTNET],
  [MAINNET.name]: [CONCORDIUM_WALLET_MAINNET, CRYPTO_X_WALLET_MAINNET]
};
var FULL_WALLET_CONNECT_NAMESPACE_CONFIG = {
  methods: [
    WalletConnectMethod.SignMessage,
    WalletConnectMethod.SignAndSendTransaction,
    WalletConnectMethod.SignAndSendSponsoredTransaction,
    WalletConnectMethod.RequestVerifiablePresentation
  ],
  events: [WalletConnectEvent.AccountsChanged, WalletConnectEvent.ChainChanged]
};

// node_modules/@concordium/browser-wallet-api-helpers/lib/wallet-api-types.js
var EventType;
(function(EventType2) {
  EventType2["AccountChanged"] = "accountChanged";
  EventType2["AccountDisconnected"] = "accountDisconnected";
  EventType2["ChainChanged"] = "chainChanged";
})(EventType || (EventType = {}));
var SchemaType;
(function(SchemaType2) {
  SchemaType2["Module"] = "module";
  SchemaType2["Parameter"] = "parameter";
})(SchemaType || (SchemaType = {}));

// node_modules/@concordium/browser-wallet-api-helpers/lib/detector.js
async function detectConcordiumProvider(timeout = 5e3) {
  return new Promise((resolve, reject) => {
    if (window.concordium) {
      resolve(window.concordium);
    } else {
      const t3 = setTimeout(() => {
        if (window.concordium) {
          resolve(window.concordium);
        } else {
          reject();
        }
      }, timeout);
      window.addEventListener("concordium#initialized", () => {
        if (window.concordium) {
          clearTimeout(t3);
          resolve(window.concordium);
        }
      }, { once: true });
    }
  });
}

// node_modules/@concordium/wallet-connectors/dist/BrowserWallet.js
var __awaiter = function(thisArg, _arguments, P4, generator) {
  function adopt(value) {
    return value instanceof P4 ? value : new P4(function(resolve) {
      resolve(value);
    });
  }
  return new (P4 || (P4 = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e2) {
        reject(e2);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e2) {
        reject(e2);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var BROWSER_WALLET_DETECT_TIMEOUT = 2e3;
var BrowserWalletConnector = class _BrowserWalletConnector {
  /**
   * Construct a new instance.
   *
   * Use {@link create} to have the API client initialized automatically.
   *
   * The constructor sets up event handling and appropriate forwarding to the provided delegate.
   *
   * @param client The underlying API client.
   * @param delegate The object to receive events emitted by the client.
   */
  constructor(client, delegate2) {
    this.isConnected = false;
    this.client = client;
    this.delegate = delegate2;
    this.client.on("chainChanged", (c3) => delegate2.onChainChanged(this, c3));
    this.client.on("accountChanged", (a3) => delegate2.onAccountChanged(this, a3));
    this.client.on("accountDisconnected", () => this.client.getMostRecentlySelectedAccount().then((a3) => delegate2.onAccountChanged(this, a3)).catch(console.error));
  }
  static create(delegate2) {
    return __awaiter(this, void 0, void 0, function* () {
      try {
        const client = yield detectConcordiumProvider(BROWSER_WALLET_DETECT_TIMEOUT);
        return new _BrowserWalletConnector(client, delegate2);
      } catch (e2) {
        throw new Error("Browser Wallet extension not detected");
      }
    });
  }
  connect() {
    return __awaiter(this, void 0, void 0, function* () {
      const account = yield this.client.connect();
      if (!account) {
        throw new Error("Browser Wallet connection failed");
      }
      this.isConnected = true;
      this.delegate.onConnected(this, account);
      return this;
    });
  }
  getConnections() {
    return this.isConnected ? [this] : [];
  }
  getConnector() {
    return this;
  }
  ping() {
    return __awaiter(this, void 0, void 0, function* () {
      return void 0;
    });
  }
  /**
   * @return The account that the wallet currently associates with this connection.
   */
  getConnectedAccount() {
    return __awaiter(this, void 0, void 0, function* () {
      return this.client.getMostRecentlySelectedAccount();
    });
  }
  /**
   * Returns the transport object of the gRPC client that the Browser Wallet uses to perform requests
   * against some Concordium Node connected to network/chain that the connected account lives on.
   * The client implements version 2 of the Node API.
   *
   * This method is included because it's part of the Browser Wallet API.
   * It should be used with care as it's hard to guarantee that it actually connects to the expected network.
   * The recommended alternative is to construct your own client using {@link Network.grpcOpts} which is
   * independent of any connection.
   *
   * @return The Browser Wallet's internal gRPC client.
   * @throws If the installed version of the Browser Wallet doesn't support the method.
   */
  getGrpcTransport() {
    return this.client.grpcTransport;
  }
  /**
   * Deregister event handlers on the API client and notify the delegate.
   * As there's no way to actually disconnect the Browser Wallet, this is all that we can reasonably do.
   * The client object will remain in the browser's global state.
   */
  disconnect() {
    return __awaiter(this, void 0, void 0, function* () {
      this.isConnected = false;
      this.client.removeAllListeners();
      this.delegate.onDisconnected(this);
    });
  }
  signAndSendTransaction(accountAddress, type, payload, typedParams) {
    return __awaiter(this, void 0, void 0, function* () {
      if ((type === AccountTransactionType.InitContract || type === AccountTransactionType.Update) && typedParams) {
        const { parameters, schema } = typedParams;
        switch (schema.type) {
          case "ModuleSchema":
            return this.client.sendTransaction(
              accountAddress,
              type,
              // wallet API types enforce strict coupling of transaction types and corresponding payloads.
              payload,
              // wallet API types enforce strict coupling of transaction types and corresponding payloads.
              parameters,
              {
                type: SchemaType.Module,
                value: schema.value.toString("base64")
              },
              schema.version
            );
          case "TypeSchema":
            return this.client.sendTransaction(accountAddress, type, payload, parameters, {
              type: SchemaType.Parameter,
              value: schema.value.toString("base64")
            });
          default:
            throw new UnreachableCaseError("schema", schema);
        }
      }
      if (typedParams) {
        throw new Error(`'typedParams' must not be provided for transaction of type '${type}'`);
      }
      return this.client.sendTransaction(accountAddress, type, payload);
    });
  }
  signAndSendSponsoredTransaction(sender, transaction, schema) {
    return __awaiter(this, void 0, void 0, function* () {
      const contractSchema = schema ? Object.assign({ type: schema.type, value: schema.value }, schema.type === "ModuleSchema" ? { version: schema.version } : void 0) : void 0;
      if (contractSchema) {
        return this.client.sendSponsoredTransaction(sender.address, transaction, contractSchema);
      } else {
        return this.client.sendSponsoredTransaction(sender.address, transaction);
      }
    });
  }
  signMessage(accountAddress, msg) {
    return __awaiter(this, void 0, void 0, function* () {
      switch (msg.type) {
        case "StringMessage":
          return this.client.signMessage(accountAddress, msg.value);
        case "BinaryMessage":
          return this.client.signMessage(accountAddress, {
            schema: msg.schema.value.toString("base64"),
            data: msg.value.toString("hex")
          });
        default:
          throw new UnreachableCaseError("message", msg);
      }
    });
  }
  requestVerifiablePresentation(challenge, credentialStatements) {
    return __awaiter(this, void 0, void 0, function* () {
      return this.client.requestVerifiablePresentation(challenge, credentialStatements);
    });
  }
};

// x402-buy-entry.mjs
if (typeof window !== "undefined") {
  window.__BUNDLE_LOADED__ = true;
}
var DATA = typeof window !== "undefined" && window.__DATA__ ? window.__DATA__ : globalThis.__DATA__;
var EXPLORER = DATA.explorer;
var TESTNET_GENESIS = DATA.testnetGenesis;
var logEl = typeof document !== "undefined" ? document.getElementById("log") : null;
var log = (m3) => {
  if (logEl) logEl.textContent += m3 + "\n";
};
var FETCH_TIMEOUT_MS = 5e3;
var FETCH_TIMEOUT_WORK_MS = 3e4;
async function fetchJson(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs ?? FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...options || {}, signal: controller.signal });
    const body = await res.json();
    return { res, body };
  } finally {
    clearTimeout(timer);
  }
}
function checkRequirements(data) {
  const reasons = [];
  const r2 = data.requirements;
  if (r2.scheme !== "exact") reasons.push("scheme bukan exact");
  if (r2.network !== "ccd:4221332d34e1694168c2a0c0b3fd0f27") reasons.push("network bukan testnet");
  if (r2.amount !== "1000000") reasons.push("amount bukan 1000000");
  if ((r2.asset ?? "CCD").toUpperCase() !== "CCD") reasons.push("asset bukan CCD");
  if (r2.payTo !== data.seller.account) reasons.push("payTo bukan akun penjual");
  if (r2.maxTimeoutSeconds !== 300) reasons.push("maxTimeoutSeconds bukan 300");
  if (data.seller.tokenId !== 1559) reasons.push("tokenId bukan 1559");
  if (data.seller.badge !== "JyP9UKbkkzxG74mh6D4in") reasons.push("badge bukan JyP9UKbkkzxG74mh6D4in");
  return { ok: reasons.length === 0, reasons };
}
function countSponsorSignatures(tx) {
  const sponsor2 = tx && tx.signatures && tx.signatures.sponsor || {};
  let n2 = 0;
  for (const cred of Object.values(sponsor2)) {
    if (cred && typeof cred === "object") {
      for (const sig of Object.values(cred)) {
        if (typeof sig === "string" && sig.length > 0) n2 += 1;
      }
    }
  }
  return n2;
}
function countSenderSignatures(tx) {
  const sender = tx && tx.signatures && tx.signatures.sender || {};
  let n2 = 0;
  for (const cred of Object.values(sender)) {
    if (cred && typeof cred === "object") {
      for (const sig of Object.values(cred)) {
        if (typeof sig === "string" && sig.length > 0) n2 += 1;
      }
    }
  }
  return n2;
}
function checkTxFields(tx, data, feePayer2, buyer) {
  const reasons = [];
  if (!tx || typeof tx !== "object") return { ok: false, reasons: ["tx bukan object"] };
  if (tx.version !== 1) reasons.push("version bukan 1");
  if (tx.header?.sender !== buyer) reasons.push("sender bukan akun pembeli");
  if (tx.header?.sender === data.seller.account) reasons.push("sender adalah penjual");
  if (tx.header?.sender === feePayer2) reasons.push("sender adalah facilitator");
  const sponsor2 = tx.header?.sponsor?.account ?? tx.header?.sponsor?.address;
  if (sponsor2 !== feePayer2) reasons.push("sponsor bukan facilitator");
  if (tx.payload?.type !== "transfer") reasons.push("payload bukan transfer");
  if (tx.payload?.toAddress !== data.seller.account) reasons.push("penerima bukan penjual");
  if (String(tx.payload?.amount) !== "1000000") reasons.push("jumlah bukan 1000000");
  const now = Math.floor(Date.now() / 1e3);
  if (typeof tx.header?.expiry !== "number" || tx.header.expiry <= now || tx.header.expiry > now + 300) {
    reasons.push("expiry di luar jendela (sekarang sampai +300 detik)");
  }
  return { ok: reasons.length === 0, reasons };
}
function isValidAddress(addr) {
  try {
    AccountAddress_exports2.fromBase58(addr);
    return true;
  } catch {
    return false;
  }
}
async function buildAndCheck(facilitatorUrl, buyer, data, feePayer2) {
  let res, body;
  try {
    ({ res, body } = await fetchJson(facilitatorUrl.replace(/\/$/, "") + "/build", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ buyerAddress: buyer })
    }, FETCH_TIMEOUT_WORK_MS));
  } catch (e2) {
    if (e2 && e2.name === "AbortError") {
      return { ok: false, reasons: ["facilitator tidak menjawab dalam 30 detik (/build)"], tx: null };
    }
    throw e2;
  }
  if (!res.ok || !body.ok) {
    return { ok: false, reasons: ["facilitator menolak /build: " + (body.reason || res.status)], tx: null };
  }
  const check = checkTxFields(body.signedTransaction, data, feePayer2, buyer);
  return { ok: check.ok, reasons: check.reasons, tx: body.signedTransaction };
}
async function sponsorAndCheck(facilitatorUrl, tx, data, feePayer2, buyer) {
  let res, body;
  try {
    ({ res, body } = await fetchJson(facilitatorUrl.replace(/\/$/, "") + "/sponsor-sign", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ signedTransaction: tx })
    }, FETCH_TIMEOUT_WORK_MS));
  } catch (e2) {
    if (e2 && e2.name === "AbortError") {
      return { ok: false, reasons: ["facilitator tidak menjawab dalam 30 detik (/sponsor-sign)"], tx: null };
    }
    throw e2;
  }
  if (!res.ok || !body.ok) {
    return { ok: false, reasons: ["facilitator menolak /sponsor-sign: " + (body.reason || res.status)], tx: null };
  }
  const stx = body.signedTransaction;
  const check = checkTxFields(stx, data, feePayer2, buyer);
  const reasons = [...check.reasons];
  if (countSponsorSignatures(stx) === 0) reasons.push("slot sponsor masih kosong");
  if (countSenderSignatures(stx) !== 0) reasons.push("slot sender sudah terisi sebelum wallet");
  return { ok: reasons.length === 0, reasons, tx: stx };
}
var connection = null;
var connectedAccount = null;
var feePayer = null;
var builtTx = null;
var sponsoredTx = null;
var selfCheckOk = false;
function el(id) {
  return typeof document !== "undefined" ? document.getElementById(id) : null;
}
function refreshButtons() {
  const c3 = el("connectBtn");
  const b3 = el("buildBtn");
  const s3 = el("sponsorBtn");
  const w2 = el("sendBtn");
  if (c3) c3.disabled = false;
  const buyerOk = !!connectedAccount && connectedAccount !== DATA.seller.account && (!feePayer || connectedAccount !== feePayer);
  if (b3) b3.disabled = !(selfCheckOk && buyerOk && feePayer);
  if (s3) s3.disabled = !builtTx;
  if (w2) w2.disabled = !sponsoredTx;
}
async function selfCheck() {
  const selfEl = el("selfcheck");
  const feeEl = el("feePayerOut");
  const reqCheck = checkRequirements(DATA);
  let html = "";
  selfCheckOk = reqCheck.ok;
  html += '<p>Requirements (scheme/network/amount/asset/payTo/timeout/token 1559/badge): <span class="' + (reqCheck.ok ? "ok" : "bad") + '">' + (reqCheck.ok ? "COCOK" : "TIDAK COCOK") + "</span></p>";
  if (!reqCheck.ok) html += '<p class="bad">' + reqCheck.reasons.join("; ") + "</p>";
  try {
    const base = (el("facilitatorUrl")?.value || DATA.facilitatorDefaultUrl).replace(/\/$/, "");
    const { body: sup } = await fetchJson(base + "/supported");
    if (sup.scheme === "exact" && sup.network === DATA.requirements.network && isValidAddress(sup.feePayer)) {
      feePayer = sup.feePayer;
      html += '<p>Facilitator: <span class="ok">JALAN</span> (' + base + "), feePayer <code>" + feePayer + "</code></p>";
      if (feeEl) feeEl.innerHTML = "Facilitator feePayer: <code>" + feePayer + "</code>";
      log("Facilitator jalan, feePayer " + feePayer);
    } else {
      selfCheckOk = false;
      html += '<p class="bad">Facilitator menjawab tapi /supported tidak cocok. Isi feePayer manual.</p>';
    }
  } catch (e2) {
    const base = el("facilitatorUrl")?.value || DATA.facilitatorDefaultUrl;
    if (e2 && e2.name === "AbortError") {
      html += '<p>Facilitator: <span class="bad">TIDAK MENJAWAB DALAM 5 DETIK</span> (' + base + "). Jalankan facilitator.mjs dulu, atau isi feePayer manual di bawah.</p>";
      log("Facilitator tidak menjawab dalam 5 detik: timeout");
    } else {
      html += '<p>Facilitator: <span class="bad">BELUM TERJANGKAU</span> (' + base + "). Jalankan facilitator.mjs dulu, atau isi feePayer manual di bawah.</p>";
      log("Facilitator belum terjangkau: " + String(e2 && e2.message ? e2.message : e2));
    }
  }
  if (selfEl) selfEl.innerHTML = html;
  log("Periksa mandiri: " + (selfCheckOk ? "COCOK" : "ADA YANG BELUM COCOK, tombol bangun tetap mati"));
  if (typeof window !== "undefined") window.__SELFCHECK_DONE__ = true;
  refreshButtons();
}
var delegate = {
  onChainChanged: (conn, genesisHash) => {
    if (genesisHash && genesisHash.toLowerCase() !== TESTNET_GENESIS) {
      log("PERINGATAN: wallet di chain lain (bukan testnet genesis). Pindah ke testnet dulu.");
      const a3 = el("account");
      if (a3) a3.innerHTML = '<span class="bad">Wallet di chain yang salah. Pindah ke testnet.</span>';
    }
  },
  onAccountChanged: (conn, address) => {
    connectedAccount = address || null;
    const a3 = el("account");
    if (a3) a3.textContent = address ? "Akun terhubung: " + address : "Belum terhubung.";
    refreshButtons();
  },
  onConnected: (conn, address) => {
    connectedAccount = address || null;
    const a3 = el("account");
    if (a3) a3.textContent = address ? "Akun terhubung: " + address : "Belum terhubung.";
    refreshButtons();
  },
  onDisconnected: () => {
    connectedAccount = null;
    const a3 = el("account");
    if (a3) a3.textContent = "Belum terhubung.";
    refreshButtons();
  }
};
async function walletSend() {
  const btn = el("sendBtn");
  const out = el("sendOut");
  if (btn) btn.disabled = true;
  try {
    const signable = Transaction_exports.signableFromJSON(sponsoredTx);
    const hash2 = await connection.signAndSendSponsoredTransaction(
      AccountAddress_exports2.fromBase58(connectedAccount),
      signable
    );
    if (out) {
      out.dataset.hash = hash2;
      out.innerHTML = '<p class="ok">Terkirim.</p><p>Tx hash: <code>' + hash2 + '</code><br><a href="' + EXPLORER + '" target="_blank" rel="noopener">Cari di testnet CCDScan (tempel hash di kolom search)</a></p>';
    }
    log("Pembayaran x402 terkirim: " + hash2);
  } catch (e2) {
    if (out) out.innerHTML = '<p class="bad">Gagal: ' + String(e2 && e2.message ? e2.message : e2) + "</p>";
    log("Kirim gagal: " + String(e2 && e2.message ? e2.message : e2));
    if (btn) btn.disabled = false;
  }
  refreshButtons();
}
if (typeof document !== "undefined") {
  el("connectBtn").addEventListener("click", async () => {
    try {
      const connector = await BrowserWalletConnector.create(delegate);
      connection = await connector.connect();
      const account = await connection.getConnectedAccount();
      connectedAccount = account || null;
      const a3 = el("account");
      if (account === DATA.seller.account) {
        if (a3) a3.innerHTML = '<span class="bad">Akun ini adalah PENJUAL, tidak bisa jadi pembeli.</span> Ganti akun di wallet, lalu hubungkan ulang.';
        log("Akun penjual dipakai sebagai pembeli, ditahan.");
      } else if (feePayer && account === feePayer) {
        if (a3) a3.innerHTML = '<span class="bad">Akun ini adalah FACILITATOR, tidak bisa jadi pembeli.</span> Ganti akun di wallet, lalu hubungkan ulang.';
        log("Akun facilitator dipakai sebagai pembeli, ditahan.");
      } else if (account) {
        if (a3) a3.innerHTML = '<span class="ok">Akun pembeli terhubung dan benar:</span> <code>' + account + "</code>";
        log("Wallet pembeli terhubung.");
      }
    } catch (e2) {
      log("Gagal menghubungkan wallet: " + String(e2 && e2.message ? e2.message : e2));
    }
    refreshButtons();
  });
  el("manualFeeBtn").addEventListener("click", () => {
    const v2 = (el("feePayerInput")?.value || "").trim();
    if (!isValidAddress(v2)) {
      const f7 = el("feePayerOut");
      if (f7) f7.innerHTML = '<span class="bad">Alamat facilitator tidak valid (bukan Base58Check).</span>';
      return;
    }
    feePayer = v2;
    const f6 = el("feePayerOut");
    if (f6) f6.innerHTML = "Facilitator feePayer (manual): <code>" + feePayer + "</code>";
    log("feePayer diisi manual: " + feePayer);
    refreshButtons();
  });
  el("buildBtn").addEventListener("click", async () => {
    const btn = el("buildBtn");
    const out = el("buildOut");
    if (btn) btn.disabled = true;
    try {
      const base = (el("facilitatorUrl")?.value || DATA.facilitatorDefaultUrl).replace(/\/$/, "");
      const r2 = await buildAndCheck(base, connectedAccount, DATA, feePayer);
      if (r2.ok) {
        builtTx = r2.tx;
        if (out) out.innerHTML = '<p>Transaksi V1 (belum ditandatangani): <span class="ok">COCOK</span> (nonce ' + r2.tx.header.nonce + ", expiry " + r2.tx.header.expiry + ", 1000000 microCCD ke penjual, sponsor facilitator)</p><details><summary>JSON transaksi</summary><code>" + JSON.stringify(r2.tx) + "</code></details>";
        log("Build COCOK, nonce " + r2.tx.header.nonce);
      } else {
        if (out) out.innerHTML = '<p class="bad">TIDAK COCOK: ' + r2.reasons.join("; ") + "</p>";
        log("Build TIDAK COCOK: " + r2.reasons.join("; "));
        if (btn) btn.disabled = false;
      }
    } catch (e2) {
      if (out) out.innerHTML = '<p class="bad">Gagal: ' + String(e2 && e2.message ? e2.message : e2) + "</p>";
      log("Build gagal: " + String(e2 && e2.message ? e2.message : e2));
      if (btn) btn.disabled = false;
    }
    refreshButtons();
  });
  el("sponsorBtn").addEventListener("click", async () => {
    const btn = el("sponsorBtn");
    const out = el("sponsorOut");
    if (btn) btn.disabled = true;
    try {
      const base = (el("facilitatorUrl")?.value || DATA.facilitatorDefaultUrl).replace(/\/$/, "");
      const r2 = await sponsorAndCheck(base, builtTx, DATA, feePayer, connectedAccount);
      if (r2.ok) {
        sponsoredTx = r2.tx;
        if (out) out.innerHTML = '<p>Tanda tangan sponsor: <span class="ok">ADA (' + countSponsorSignatures(r2.tx) + ")</span>, field tidak berubah, slot sender masih kosong (menunggu wallet).</p><details><summary>JSON transaksi</summary><code>" + JSON.stringify(r2.tx) + "</code></details>";
        log("Sponsor-sign OK, " + countSponsorSignatures(r2.tx) + " tanda tangan sponsor.");
      } else {
        if (out) out.innerHTML = '<p class="bad">TIDAK COCOK: ' + r2.reasons.join("; ") + "</p>";
        log("Sponsor-sign TIDAK COCOK: " + r2.reasons.join("; "));
        if (btn) btn.disabled = false;
      }
    } catch (e2) {
      if (out) out.innerHTML = '<p class="bad">Gagal: ' + String(e2 && e2.message ? e2.message : e2) + "</p>";
      log("Sponsor-sign gagal: " + String(e2 && e2.message ? e2.message : e2));
      if (btn) btn.disabled = false;
    }
    refreshButtons();
  });
  el("sendBtn").addEventListener("click", walletSend);
  el("connectBtn").disabled = false;
  await selfCheck();
}
export {
  buildAndCheck,
  checkRequirements,
  checkTxFields,
  countSenderSignatures,
  countSponsorSignatures,
  isValidAddress,
  sponsorAndCheck
};
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)

@noble/hashes/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/ed25519/index.js:
  (*! noble-ed25519 - MIT License (c) 2019 Paul Miller (paulmillr.com) *)
*/

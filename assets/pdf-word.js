/* Alatku — PDF ke Word dengan tata letak tetap.
   Setiap halaman PDF dibaca posisinya (teks, garis, tabel, gambar), lalu disusun ulang menjadi
   dokumen Word (.docx) yang tetap bisa diedit: paragraf dengan jarak, inden, dan perataan asli,
   tab, tabel (sel gabung, warna sel, garis), serta logo/gambar di posisi yang sama.
   Semua diproses di perangkat pengguna; tidak ada file yang diunggah. */
(function () {
  'use strict';
  var A = window.Alatku;

  // ============================ util ============================
  function mul(m, n) {
    return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
      m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  }
  function median(a) {
    if (!a.length) return 0;
    var s = a.slice().sort(function (x, y) { return x - y; }), m = s.length >> 1;
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function inter(a, b) {
    var x0 = Math.max(a[0], b[0]), y0 = Math.max(a[1], b[1]), x1 = Math.min(a[2], b[2]), y1 = Math.min(a[3], b[3]);
    return x1 > x0 && y1 > y0 ? [x0, y0, x1, y1] : null;
  }
  function touch(a, b, m) { return a[0] - m <= b[2] && b[0] - m <= a[2] && a[1] - m <= b[3] && b[1] - m <= a[3]; }
  function area(b) { return Math.max(0, b[2] - b[0]) * Math.max(0, b[3] - b[1]); }
  function parseColor(s) {
    if (typeof s !== 'string') return null;
    var m;
    if (s[0] === '#' && s.length === 7) return { r: parseInt(s.slice(1, 3), 16), g: parseInt(s.slice(3, 5), 16), b: parseInt(s.slice(5, 7), 16), a: 1 };
    if (s[0] === '#' && s.length === 4) return { r: parseInt(s[1] + s[1], 16), g: parseInt(s[2] + s[2], 16), b: parseInt(s[3] + s[3], 16), a: 1 };
    if ((m = /^rgba?\(([^)]+)\)$/.exec(s))) {
      var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    }
    return null;
  }
  function hex6(c) {
    return [c.r, c.g, c.b].map(function (v) { var h = Math.round(clamp(v, 0, 255)).toString(16); return h.length < 2 ? '0' + h : h; }).join('').toUpperCase();
  }
  function lumOf(c) { return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b; }
  function xmlText(s) {
    var o = '';
    for (var ch of String(s)) {
      var c = ch.codePointAt(0);
      if (c === 9 || c === 10 || c === 13) o += ' ';
      else if ((c >= 0x20 && c <= 0xd7ff) || (c >= 0xe000 && c <= 0xfffd) || c >= 0x10000) o += ch;
    }
    return o.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function xmlAttr(s) { return xmlText(s).replace(/"/g, '&quot;'); }

  // ============================ font ============================
  var FONT_MAP = {
    timesnewroman: 'Times New Roman', timesnewromanps: 'Times New Roman', timesnewromanpsmt: 'Times New Roman', times: 'Times New Roman',
    timesroman: 'Times New Roman', liberationserif: 'Times New Roman', tinos: 'Times New Roman', nimbusroman: 'Times New Roman',
    nimbusromno9l: 'Times New Roman', texgyretermes: 'Times New Roman', freeserif: 'Times New Roman', timesnewromanmt: 'Times New Roman',
    arial: 'Arial', arialmt: 'Arial', helvetica: 'Arial', liberationsans: 'Arial', arimo: 'Arial', nimbussans: 'Arial', nimbussanl: 'Arial',
    freesans: 'Arial', texgyreheros: 'Arial', arialnarrow: 'Arial Narrow', liberationsansnarrow: 'Arial Narrow', arialblack: 'Arial Black',
    couriernew: 'Courier New', couriernewpsmt: 'Courier New', courier: 'Courier New', liberationmono: 'Courier New', cousine: 'Courier New',
    nimbusmono: 'Courier New', nimbusmonl: 'Courier New', freemono: 'Courier New', couriernewps: 'Courier New',
    calibri: 'Calibri', carlito: 'Calibri', cambria: 'Cambria', caladea: 'Cambria', cambriamath: 'Cambria Math',
    bookmanoldstyle: 'Bookman Old Style', bookman: 'Bookman Old Style', urwbookman: 'Bookman Old Style', urwbookmanl: 'Bookman Old Style',
    texgyrebonum: 'Bookman Old Style', bookantiqua: 'Book Antiqua', palatinolinotype: 'Palatino Linotype', palatino: 'Palatino Linotype',
    gelasio: 'Georgia', texgyreadventor: 'Century Gothic', texgyreschola: 'Century Schoolbook', texgyrechorus: 'Monotype Corsiva', arialnarrowalatku: 'Arial Narrow', dejavusanscondensed: 'Tahoma',
    texgyrepagella: 'Palatino Linotype', urwpalladio: 'Palatino Linotype', urwpalladiol: 'Palatino Linotype',
    centuryschoolbook: 'Century Schoolbook', centurygothic: 'Century Gothic', century: 'Century', garamond: 'Garamond', georgia: 'Georgia',
    tahoma: 'Tahoma', verdana: 'Verdana', segoeui: 'Segoe UI', trebuchetms: 'Trebuchet MS', comicsansms: 'Comic Sans MS', impact: 'Impact',
    lucidaconsole: 'Lucida Console', lucidasansunicode: 'Lucida Sans Unicode', consolas: 'Consolas', candara: 'Candara', constantia: 'Constantia',
    corbel: 'Corbel', franklingothicmedium: 'Franklin Gothic Medium', franklingothicbook: 'Franklin Gothic Book', gillsansmt: 'Gill Sans MT',
    aptos: 'Aptos', aptosdisplay: 'Aptos Display', aptosnarrow: 'Aptos Narrow', aptosserif: 'Aptos Serif',
    dejavusans: 'DejaVu Sans', dejavuserif: 'DejaVu Serif', dejavusansmono: 'DejaVu Sans Mono', opensans: 'Open Sans', roboto: 'Roboto',
    lato: 'Lato', montserrat: 'Montserrat', poppins: 'Poppins', sourcesanspro: 'Source Sans Pro', notosans: 'Noto Sans', notoserif: 'Noto Serif',
    myriadpro: 'Myriad Pro', minionpro: 'Minion Pro', arialunicodems: 'Arial Unicode MS', msgothic: 'MS Gothic', mssansserif: 'Microsoft Sans Serif',
    microsoftsansserif: 'Microsoft Sans Serif', traditionalarabic: 'Traditional Arabic', arabictypesetting: 'Arabic Typesetting',
    simplifiedarabic: 'Simplified Arabic', symbol: 'Symbol', symbolmt: 'Symbol', wingdings: 'Wingdings', wingdingsregular: 'Wingdings',
    wingdings2: 'Wingdings 2', wingdings3: 'Wingdings 3', webdings: 'Webdings', zapfdingbats: 'Wingdings', dingbats: 'Wingdings',
    opensymbol: 'Symbol', monotypecorsiva: 'Monotype Corsiva', brushscriptmt: 'Brush Script MT', castellar: 'Castellar',
    algerian: 'Algerian', bodonimt: 'Bodoni MT', berlinsansfb: 'Berlin Sans FB', eras: 'Eras ITC', rockwell: 'Rockwell', sylfaen: 'Sylfaen',
  };
  var SYMBOL_FAMILIES = /^(Symbol|Wingdings( 2| 3)?|Webdings)$/;
  function splitCamel(s) {
    return s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function parseFontName(raw, generic) {
    var name = String(raw || '').replace(/^[A-Z]{6}\+/, '').trim();
    var res = { family: '', bold: false, italic: false };
    var fallback = generic === 'serif' ? 'Times New Roman' : generic === 'monospace' ? 'Courier New' : 'Arial';
    if (!name || /^(F\d+|TT\d+|T\d+|C\d+|Font\d*|CIDFont.*|Type3|R\d+)$/i.test(name.replace(/[-,].*$/, ''))) {
      var st0 = name.replace(/^.*?[-,]/, '');
      res.family = fallback;
      res.bold = /bold|black|heavy/i.test(st0);
      res.italic = /italic|oblique/i.test(st0);
      return res;
    }
    var base = name, style = '';
    var m = /^(.+?)[-,](.*)$/.exec(name);
    if (m) { base = m[1]; style = m[2]; }
    var sm = /^(.{3,}?)(Bold(?:Italic|Oblique)?(?:MT)?|Italic(?:MT)?|Oblique)$/.exec(base.replace(/\s+/g, ''));
    if (!style && sm) { base = sm[1]; style = sm[2]; }
    var extra = '', wm = /(semi ?bold|demi ?bold|extra ?bold|ultra ?bold|extra ?light|ultra ?light|semi ?light|light|thin|medium|black|heavy|condensed|narrow)/i.exec(style);
    var rest = style;
    if (wm) { extra = ' ' + wm[1].replace(/\s+/g, '').replace(/^./, function (c) { return c.toUpperCase(); }); rest = style.replace(wm[0], ''); }
    res.bold = /bold|^bd|bdit|^b$/i.test(rest);
    res.italic = /italic|oblique|ital|^it$|bdit|[a-z]it$|^it(?=[A-Z])|^i$/i.test(rest) || /italic|oblique/i.test(base);
    var key = base.toLowerCase().replace(/[^a-z0-9]/g, '');
    var key2 = key.replace(/(psmt|ps|mt|std|lt|regular|roman|bt)$/, '');
    var fam = FONT_MAP[key] || FONT_MAP[key2] || splitCamel(base.replace(/(PSMT|PS|MT)$/, '')) || fallback;
    res.family = fam + extra;
    return res;
  }

  // Lebar relatif teks untuk memperkirakan posisi kata/huruf di dalam satu potongan teks PDF.
  var mctx = null, mcache = new Map();
  function measure(text, f) {
    if (!mctx) mctx = document.createElement('canvas').getContext('2d');
    var font = (f.italic ? 'italic ' : '') + (f.bold ? 'bold ' : '') + '100px "' + f.family + '", ' + (f.mono ? 'monospace' : f.serif ? 'serif' : 'sans-serif');
    var key = font + '\u0001' + text;
    var v = mcache.get(key);
    if (v == null) {
      mctx.font = font;
      v = mctx.measureText(text).width;
      if (mcache.size > 20000) mcache.clear();
      mcache.set(key, v);
    }
    return v;
  }
  function frac(str, k, f) {
    if (k <= 0) return 0;
    if (k >= str.length) return 1;
    var all = measure(str, f);
    return all > 0 ? measure(str.slice(0, k), f) / all : k / str.length;
  }

  // ============================ tangkap gambar halaman ============================
  // Halaman dirender sekali dengan pencatat: setiap garis/kotak (Path2D), gambar (drawImage), dan huruf
  // (fillText) dicatat koordinatnya. Huruf tegak tidak digambar, sehingga kanvas hanya berisi grafik.
  async function capture(page, S, rot) {
    var vp = page.getViewport({ scale: S, rotation: rot });
    var W = Math.max(1, Math.ceil(vp.width)), H = Math.max(1, Math.ceil(vp.height));
    var canvas = A.canvas(W, H);
    var rec = { glyphs: [], shapes: [], images: [], S: S, W: W, H: H, canvas: canvas };
    var CP = CanvasRenderingContext2D.prototype, PP = Path2D.prototype;
    var oc = {}, op = {};
    var clip = [0, 0, W, H], clipStack = [];
    var wDesc = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'width');
    var hDesc = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'height');
    function isMain(ctx) { return ctx.canvas === canvas; }
    function pr(p) { return p.__r || (p.__r = []); }
    function tr(ops, m) {
      var out = new Array(ops.length), a = m.a, b = m.b, c = m.c, d = m.d, e = m.e, f = m.f;
      for (var i = 0; i < ops.length;) {
        var o = ops[i]; out[i++] = o;
        var n = o === 0 || o === 1 ? 1 : o === 2 ? 3 : o === 3 ? 2 : 0;
        for (var k = 0; k < n; k++) { var x = ops[i], y = ops[i + 1]; out[i++] = a * x + c * y + e; out[i++] = b * x + d * y + f; }
      }
      return out;
    }
    function bboxOps(ops) {
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (var i = 0; i < ops.length;) {
        var o = ops[i++], n = o === 0 || o === 1 ? 1 : o === 2 ? 3 : o === 3 ? 2 : 0;
        for (var k = 0; k < n; k++) {
          var x = ops[i++], y = ops[i++];
          if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
      }
      return x0 <= x1 ? [x0, y0, x1, y1] : null;
    }
    function lists(cv) { return cv.__rec || (cv.__rec = { g: [], s: [], i: [] }); }
    function wrapP(name, fn) { if (PP[name]) { op[name] = PP[name]; PP[name] = fn; } }
    function wrapC(name, fn) { oc[name] = CP[name]; CP[name] = fn; }
    wrapP('moveTo', function (x, y) { pr(this).push(0, x, y); return op.moveTo.call(this, x, y); });
    wrapP('lineTo', function (x, y) { pr(this).push(1, x, y); return op.lineTo.call(this, x, y); });
    wrapP('bezierCurveTo', function (a, b, c, d, e, f) { pr(this).push(2, a, b, c, d, e, f); return op.bezierCurveTo.call(this, a, b, c, d, e, f); });
    wrapP('quadraticCurveTo', function (a, b, c, d) { pr(this).push(3, a, b, c, d); return op.quadraticCurveTo.call(this, a, b, c, d); });
    wrapP('closePath', function () { pr(this).push(4); return op.closePath.call(this); });
    wrapP('rect', function (x, y, w, h) { pr(this).push(0, x, y, 1, x + w, y, 1, x + w, y + h, 1, x, y + h, 4); return op.rect.call(this, x, y, w, h); });
    wrapP('addPath', function (p, m) {
      if (p && p.__r) {
        var t = m ? { a: m.a == null ? 1 : m.a, b: m.b || 0, c: m.c || 0, d: m.d == null ? 1 : m.d, e: m.e || 0, f: m.f || 0 } : { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
        var r = pr(this), add = tr(p.__r, t);
        for (var i = 0; i < add.length; i++) r.push(add[i]);
      }
      return op.addPath.call(this, p, m);
    });
    wrapC('save', function () { if (isMain(this)) clipStack.push(clip); return oc.save.call(this); });
    wrapC('restore', function () { if (isMain(this)) clip = clipStack.pop() || [0, 0, W, H]; return oc.restore.call(this); });
    wrapC('clip', function (p) {
      if (isMain(this) && p && p.__r) { var bb = bboxOps(tr(p.__r, this.getTransform())); clip = bb ? (inter(clip, bb) || [0, 0, 0, 0]) : clip; }
      return oc.clip.apply(this, arguments);
    });
    function addShape(ctx, kind, ops, m) {
      var style = kind === 'f' ? ctx.fillStyle : ctx.strokeStyle;
      var s = {
        k: kind, ops: tr(ops, m), col: typeof style === 'string' ? style : null, al: ctx.globalAlpha,
        lw: kind === 's' ? ctx.lineWidth : 0, lx: Math.hypot(m.a, m.b), ly: Math.hypot(m.c, m.d), clip: null,
      };
      if (isMain(ctx)) { s.clip = clip; rec.shapes.push(s); } else lists(ctx.canvas).s.push(s);
    }
    wrapC('fill', function (p) {
      if (p && typeof p === 'object' && p.__r && p.__r.length) addShape(this, 'f', p.__r, this.getTransform());
      return oc.fill.apply(this, arguments);
    });
    wrapC('stroke', function (p) {
      if (p && typeof p === 'object' && p.__r && p.__r.length) addShape(this, 's', p.__r, this.getTransform());
      return oc.stroke.apply(this, arguments);
    });
    wrapC('fillRect', function (x, y, w, h) {
      addShape(this, 'f', [0, x, y, 1, x + w, y, 1, x + w, y + h, 1, x, y + h, 4], this.getTransform());
      return oc.fillRect.apply(this, arguments);
    });
    function glyphHook(kind) {
      return function (txt, x, y) {
        var m = this.getTransform();
        var up = m.a > 0 && m.d > 0 && Math.abs(m.b) <= 0.02 * m.a && Math.abs(m.c) <= 0.02 * m.d;
        var g = {
          ch: txt, lx: x, ly: y, m: [m.a, m.b, m.c, m.d, m.e, m.f], font: this.font, k: kind, al: this.globalAlpha, lw: this.lineWidth,
          col: typeof this.fillStyle === 'string' ? this.fillStyle : null, scol: typeof this.strokeStyle === 'string' ? this.strokeStyle : null,
          up: up, x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f,
        };
        if (isMain(this)) rec.glyphs.push(g); else lists(this.canvas).g.push(g);
        if (!up) return (kind === 'f' ? oc.fillText : oc.strokeText).apply(this, arguments);
      };
    }
    wrapC('fillText', glyphHook('f'));
    wrapC('strokeText', glyphHook('s'));
    wrapC('putImageData', function (img, dx, dy) {
      if (isMain(this)) rec.images.push({ bb: inter([dx, dy, dx + img.width, dy + img.height], clip) });
      return oc.putImageData.apply(this, arguments);
    });
    wrapC('drawImage', function (img) {
      var n = arguments.length, sx = 0, sy = 0, sw, sh, dx, dy, dw, dh;
      var iw = img.width || img.videoWidth || 0, ih = img.height || img.videoHeight || 0;
      if (n <= 3) { sw = iw; sh = ih; dx = arguments[1]; dy = arguments[2]; dw = iw; dh = ih; }
      else if (n <= 5) { sw = iw; sh = ih; dx = arguments[1]; dy = arguments[2]; dw = arguments[3]; dh = arguments[4]; }
      else { sx = arguments[1]; sy = arguments[2]; sw = arguments[3]; sh = arguments[4]; dx = arguments[5]; dy = arguments[6]; dw = arguments[7]; dh = arguments[8]; }
      var m = this.getTransform();
      var src = img.__rec, mask = /^destination-|^copy$/.test(this.globalCompositeOperation);
      var tracked = src && (src.g.length || src.s.length || src.i.length);
      if (tracked && !mask && sw && sh) {
        var kx = dw / sw, ky = dh / sh;
        var T = [m.a * kx, m.b * kx, m.c * ky, m.d * ky, m.a * (dx - sx * kx) + m.c * (dy - sy * ky) + m.e, m.b * (dx - sx * kx) + m.d * (dy - sy * ky) + m.f];
        var TM = { a: T[0], b: T[1], c: T[2], d: T[3], e: T[4], f: T[5] };
        var main = isMain(this), L = main ? null : lists(this.canvas);
        src.g.forEach(function (g) {
          if (g.x < sx - 2 || g.y < sy - 2 || g.x > sx + sw + 2 || g.y > sy + sh + 2) return;
          var gg = Object.assign({}, g, { m: mul(T, g.m), x: T[0] * g.x + T[2] * g.y + T[4], y: T[1] * g.x + T[3] * g.y + T[5] });
          if (main) rec.glyphs.push(gg); else L.g.push(gg);
        });
        src.s.forEach(function (s) {
          var ss = Object.assign({}, s, { ops: tr(s.ops, TM), lx: s.lx * Math.hypot(T[0], T[1]), ly: s.ly * Math.hypot(T[2], T[3]), clip: main ? clip : null });
          if (main) rec.shapes.push(ss); else L.s.push(ss);
        });
        src.i.forEach(function (im) {
          var b = bboxOps(tr([0, im.bb[0], im.bb[1], 1, im.bb[2], im.bb[1], 1, im.bb[2], im.bb[3], 1, im.bb[0], im.bb[3]], TM));
          if (!b) return;
          if (main) { b = inter(b, clip); if (b) rec.images.push({ bb: b }); } else L.i.push({ bb: b });
        });
      } else if (!mask) {
        var bb = bboxOps(tr([0, dx, dy, 1, dx + dw, dy, 1, dx + dw, dy + dh, 1, dx, dy + dh], m));
        if (bb) {
          if (isMain(this)) { bb = inter(bb, clip); if (bb) rec.images.push({ bb: bb }); } else lists(this.canvas).i.push({ bb: bb });
        }
      }
      if (src) img.__rec = null;
      return oc.drawImage.apply(this, arguments);
    });
    function resetOnResize(desc) {
      return { configurable: true, enumerable: desc.enumerable, get: desc.get, set: function (v) { this.__rec = null; desc.set.call(this, v); } };
    }
    if (wDesc && wDesc.set) Object.defineProperty(HTMLCanvasElement.prototype, 'width', resetOnResize(wDesc));
    if (hDesc && hDesc.set) Object.defineProperty(HTMLCanvasElement.prototype, 'height', resetOnResize(hDesc));
    try {
      await page.render({ canvas: canvas, viewport: vp, background: '#ffffff' }).promise;
    } finally {
      Object.keys(oc).forEach(function (k) { CP[k] = oc[k]; });
      Object.keys(op).forEach(function (k) { PP[k] = op[k]; });
      if (wDesc) Object.defineProperty(HTMLCanvasElement.prototype, 'width', wDesc);
      if (hDesc) Object.defineProperty(HTMLCanvasElement.prototype, 'height', hDesc);
    }
    return rec;
  }

  // Menggambar ulang huruf yang tidak punya padanan di lapisan teks (mis. isian formulir/anotasi).
  function replayGlyph(ctx, g) {
    ctx.save();
    ctx.setTransform(g.m[0], g.m[1], g.m[2], g.m[3], g.m[4], g.m[5]);
    ctx.font = g.font;
    ctx.globalAlpha = g.al;
    if (g.k === 'f') { ctx.fillStyle = g.col || '#000000'; ctx.fillText(g.ch, g.lx, g.ly); }
    else { ctx.strokeStyle = g.scol || '#000000'; ctx.lineWidth = g.lw; ctx.strokeText(g.ch, g.lx, g.ly); }
    ctx.restore();
  }

  // ============================ bentuk vektor ============================
  function subpaths(ops, S) {
    var out = [], cur = null;
    for (var i = 0; i < ops.length;) {
      var o = ops[i++];
      if (o === 0) { cur = { p: [ops[i] / S, ops[i + 1] / S], curve: false, closed: false }; out.push(cur); i += 2; }
      else if (o === 1) { if (!cur) { cur = { p: [], curve: false, closed: false }; out.push(cur); } cur.p.push(ops[i] / S, ops[i + 1] / S); i += 2; }
      else if (o === 2 || o === 3) {
        var n = o === 2 ? 3 : 2;
        if (!cur) { cur = { p: [], curve: true, closed: false }; out.push(cur); }
        for (var k = 0; k < n; k++) { cur.p.push(ops[i] / S, ops[i + 1] / S); i += 2; }
        cur.curve = true;
      } else if (o === 4) { if (cur) { cur.closed = true; var sx = cur.p[0], sy = cur.p[1]; cur = { p: [sx, sy], curve: false, closed: false, cont: true }; out.push(cur); } }
    }
    return out.filter(function (s) { return s.p.length >= 4 || (s.p.length >= 2 && !s.cont); });
  }
  function spBBox(p) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (var i = 0; i < p.length; i += 2) { var x = p[i], y = p[i + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return [x0, y0, x1, y1];
  }
  // Mengubah semua catatan bentuk menjadi garis (h/v), kotak isi, dan grafik lain (pt).
  function classifyShapes(rec, prims) {
    var S = rec.S, E = 0.2;
    rec.shapes.forEach(function (s, si) {
      if (s.al < 0.03) return;
      var col = parseColor(s.col);
      var clipPt = s.clip ? [s.clip[0] / S, s.clip[1] / S, s.clip[2] / S, s.clip[3] / S] : null;
      var white = col && lumOf(col) > 247 && Math.min(col.r, col.g, col.b) > 240;
      var sps = subpaths(s.ops, S);
      if (!sps.length) return;
      if (!col) { // pola/gradasi: grafik utuh
        var bbAll = null;
        sps.forEach(function (sp) { var b = spBBox(sp.p); bbAll = bbAll ? [Math.min(bbAll[0], b[0]), Math.min(bbAll[1], b[1]), Math.max(bbAll[2], b[2]), Math.max(bbAll[3], b[3])] : b; });
        if (clipPt) bbAll = inter(bbAll, clipPt);
        if (bbAll) prims.gfx.push({ bb: bbAll, kind: 'pattern', src: si });
        return;
      }
      if (white) { // putih tidak terlihat di kertas putih, tetapi dicatat untuk perhitungan latar sel
        if (s.k === 'f') sps.forEach(function (sp) { var b = spBBox(sp.p); if (clipPt) b = inter(b, clipPt); if (b) prims.white.push(b); });
        return;
      }
      var lwx = s.lw * s.lx / S, lwy = s.lw * s.ly / S;
      sps.forEach(function (sp) {
        var p = sp.p, n = p.length / 2;
        if (sp.curve) {
          var b = spBBox(p);
          if (s.k === 's') b = [b[0] - lwx / 2, b[1] - lwy / 2, b[2] + lwx / 2, b[3] + lwy / 2];
          if (clipPt) b = inter(b, clipPt);
          if (b) prims.gfx.push({ bb: b, kind: 'curve', src: si, fill: s.k === 'f' });
          return;
        }
        // titik unik berurutan
        var pts = [];
        for (var i = 0; i < n; i++) {
          var x = p[2 * i], y = p[2 * i + 1], L = pts.length;
          if (L && Math.abs(pts[L - 2] - x) < 0.05 && Math.abs(pts[L - 1] - y) < 0.05) continue;
          pts.push(x, y);
        }
        var closed = sp.closed;
        if (pts.length >= 6 && Math.abs(pts[0] - pts[pts.length - 2]) < 0.05 && Math.abs(pts[1] - pts[pts.length - 1]) < 0.05) { pts.length -= 2; closed = true; }
        var m = pts.length / 2;
        var axis = true;
        var segs = [];
        var lim = closed || s.k === 'f' ? m : m - 1;
        for (var j = 0; j < lim; j++) {
          var x1 = pts[2 * j], y1 = pts[2 * j + 1], k2 = (j + 1) % m, x2 = pts[2 * k2], y2 = pts[2 * k2 + 1];
          var dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1);
          if (dx <= E && dy <= E) continue;
          if (dy <= E) segs.push({ o: 'h', p: (y1 + y2) / 2, a: Math.min(x1, x2), b: Math.max(x1, x2) });
          else if (dx <= E) segs.push({ o: 'v', p: (x1 + x2) / 2, a: Math.min(y1, y2), b: Math.max(y1, y2) });
          else axis = false;
        }
        var bb = spBBox(pts);
        if (s.k === 'f') {
          if (m < 2) return;
          var isRect = axis && m === 4;
          if (!isRect) {
            if (axis && m > 4) isRect = false;
            var b2 = clipPt ? inter(bb, clipPt) : bb;
            if (b2 && (b2[2] - b2[0] > 0.05 || b2[3] - b2[1] > 0.05)) prims.gfx.push({ bb: b2, kind: 'poly', src: si, fill: true });
            return;
          }
          var r = clipPt ? inter(bb, clipPt) : bb;
          if (!r) return;
          var w = r[2] - r[0], h = r[3] - r[1];
          var t = Math.min(w, h), len = Math.max(w, h);
          if (t <= 6 && len >= 4 * t && len >= 2) {
            if (w >= h) prims.lines.push({ o: 'h', p: (r[1] + r[3]) / 2, a: r[0], b: r[2], t: Math.max(t, 0.1), col: col, src: si });
            else prims.lines.push({ o: 'v', p: (r[0] + r[2]) / 2, a: r[1], b: r[3], t: Math.max(t, 0.1), col: col, src: si });
          } else if (len < 2.2) prims.dots.push({ bb: r, col: col, src: si });
          else prims.fills.push({ bb: r, col: col, src: si });
        } else {
          if (!axis) {
            var b3 = [bb[0] - lwx / 2, bb[1] - lwy / 2, bb[2] + lwx / 2, bb[3] + lwy / 2];
            if (clipPt) b3 = inter(b3, clipPt);
            if (b3) prims.gfx.push({ bb: b3, kind: 'stroke', src: si });
            return;
          }
          segs.forEach(function (g) {
            var t = Math.max(g.o === 'h' ? lwy : lwx, 0.1);
            var a = g.a - (s.lw ? (g.o === 'h' ? lwx : lwy) / 2 : 0) * 0, b = g.b;
            var box = g.o === 'h' ? [a, g.p - t / 2, b, g.p + t / 2] : [g.p - t / 2, a, g.p + t / 2, b];
            if (clipPt) { box = inter(box, clipPt); if (!box) return; }
            if (g.o === 'h') prims.lines.push({ o: 'h', p: g.p, a: box[0], b: box[2], t: t, col: col, src: si });
            else prims.lines.push({ o: 'v', p: g.p, a: box[1], b: box[3], t: t, col: col, src: si });
          });
        }
      });
    });
  }

  // Menyatukan potongan garis segaris (tabel sering digambar per sel).
  function mergeLines(lines) {
    var out = [];
    ['h', 'v'].forEach(function (o) {
      var L = lines.filter(function (l) { return l.o === o; }).sort(function (x, y) { return x.p - y.p || x.a - y.a; });
      var groups = [];
      L.forEach(function (l) {
        var g = groups[groups.length - 1];
        if (g && Math.abs(l.p - g.p) <= Math.max(0.6, 0.35 * Math.min(l.t, g.t)) && Math.max(l.t, g.t) <= 2.6 * Math.min(l.t, g.t) + 0.6) { g.items.push(l); g.p = (g.p * (g.items.length - 1) + l.p) / g.items.length; }
        else groups.push({ p: l.p, items: [l] });
      });
      groups.forEach(function (g) {
        var it = g.items.sort(function (x, y) { return x.a - y.a; }), cur = null;
        it.forEach(function (l) {
          if (cur && l.a <= cur.b + 1.2) {
            if (l.b - l.a > cur.len) { cur.col = l.col; cur.len = l.b - l.a; }
            cur.b = Math.max(cur.b, l.b); cur.t = Math.max(cur.t, l.t); cur.srcs.push(l.src);
          } else {
            cur = { o: o, p: g.p, a: l.a, b: l.b, t: l.t, col: l.col, len: l.b - l.a, srcs: [l.src] };
            out.push(cur);
          }
        });
      });
    });
    // garis ganda (dua garis sejajar berdekatan) -> satu garis bergaya ganda
    var res = [], used = new Set();
    for (var i = 0; i < out.length; i++) {
      if (used.has(i)) continue;
      var l = out[i], pair = -1;
      for (var j = i + 1; j < out.length; j++) {
        var m = out[j];
        if (used.has(j) || m.o !== l.o) continue;
        var d = Math.abs(m.p - l.p);
        if (d < 0.7 || d > 4.5) continue;
        var ov = Math.min(l.b, m.b) - Math.max(l.a, m.a);
        if (ov >= 0.85 * (l.b - l.a) && ov >= 0.85 * (m.b - m.a)) { pair = j; break; }
      }
      if (pair >= 0) {
        var q = out[pair];
        used.add(pair);
        var top = Math.min(l.p - l.t / 2, q.p - q.t / 2), bot = Math.max(l.p + l.t / 2, q.p + q.t / 2);
        res.push({ o: l.o, p: (top + bot) / 2, a: Math.min(l.a, q.a), b: Math.max(l.b, q.b), t: bot - top, col: l.t >= q.t ? l.col : q.col, dbl: true, parts: [l, q], srcs: l.srcs.concat(q.srcs), len: Math.max(l.len, q.len) });
      } else res.push(l);
    }
    res.forEach(function (l, i) { l.id = i; });
    return res;
  }

  // ============================ tabel ============================
  function cluster(vals, tol) {
    // vals: [{v, w}] -> nilai rata-rata berbobot per kelompok
    var s = vals.slice().sort(function (a, b) { return a.v - b.v; }), out = [], g = null;
    s.forEach(function (x) {
      if (g && x.v - g.last <= tol) { g.sw += x.w; g.sv += x.v * x.w; g.last = x.v; }
      else { g = { sw: x.w, sv: x.v * x.w, last: x.v }; out.push(g); }
    });
    return out.map(function (g) { return g.sv / g.sw; });
  }
  function coverage(lines, pos, a, b, tol) {
    var segs = [];
    lines.forEach(function (l) {
      if (Math.abs(l.p - pos) > tol + l.t / 2) return;
      var x0 = Math.max(a, l.a), x1 = Math.min(b, l.b);
      if (x1 > x0) segs.push([x0, x1, l]);
    });
    if (!segs.length) return null;
    segs.sort(function (p, q) { return p[0] - q[0]; });
    var tot = 0, ce = a, best = segs[0][2], bl = 0;
    segs.forEach(function (s) {
      var x0 = Math.max(s[0], ce);
      if (s[1] > x0) { tot += s[1] - x0; ce = s[1]; }
      if (s[1] - s[0] > bl) { bl = s[1] - s[0]; best = s[2]; }
    });
    return tot >= 0.6 * (b - a) ? best : null;
  }
  function findTables(lines, PW, PH) {
    // garis pendek (< 6 pt, mis. tanda skala pada grafik) tidak ikut membentuk tabel
    var H = lines.filter(function (l) { return l.o === 'h' && l.b - l.a >= 6; }), V = lines.filter(function (l) { return l.o === 'v' && l.b - l.a >= 6; });
    if (!H.length || !V.length || H.length * V.length > 4e6) return [];
    var parent = lines.map(function (_, i) { return i; });
    function find(i) { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; } return i; }
    function uni(a, b) { a = find(a); b = find(b); if (a !== b) parent[a] = b; }
    var tol = 2.5;
    H.forEach(function (h) {
      V.forEach(function (v) {
        if (v.p >= h.a - tol && v.p <= h.b + tol && h.p >= v.a - tol && h.p <= v.b + tol) uni(h.id, v.id);
      });
    });
    var comps = new Map();
    H.concat(V).forEach(function (l) { var r = find(l.id); if (!comps.has(r)) comps.set(r, []); comps.get(r).push(l); });
    var tables = [];
    comps.forEach(function (ls) {
      var hs = ls.filter(function (l) { return l.o === 'h'; }), vs = ls.filter(function (l) { return l.o === 'v'; });
      if (!hs.length || !vs.length || hs.length + vs.length < 3) return;
      var xsRaw = vs.map(function (v) { return { v: v.p, w: v.b - v.a }; });
      var minX = Math.min.apply(null, hs.map(function (h) { return h.a; })), maxX = Math.max.apply(null, hs.map(function (h) { return h.b; }));
      xsRaw.push({ v: minX, w: 0.01 }, { v: maxX, w: 0.01 });
      var ysRaw = hs.map(function (h) { return { v: h.p, w: h.b - h.a }; });
      var minY = Math.min.apply(null, vs.map(function (v) { return v.a; })), maxY = Math.max.apply(null, vs.map(function (v) { return v.b; }));
      ysRaw.push({ v: minY, w: 0.01 }, { v: maxY, w: 0.01 });
      var xs = cluster(xsRaw, 2), ys = cluster(ysRaw, 2);
      if (xs.length < 2 || ys.length < 2) return;
      if (xs[xs.length - 1] - xs[0] < 12 || ys[ys.length - 1] - ys[0] < 6) return;
      if (xs.length > 64 || ys.length > 400) return;
      var nR = ys.length - 1, nC = xs.length - 1;
      var vE = [], hE = [];
      for (var r = 0; r < nR; r++) {
        vE.push([]);
        for (var c = 0; c <= nC; c++) vE[r].push(coverage(vs, xs[c], ys[r], ys[r + 1], 1.6));
      }
      for (var r2 = 0; r2 <= nR; r2++) {
        hE.push([]);
        for (var c2 = 0; c2 < nC; c2++) hE[r2].push(coverage(hs, ys[r2], xs[c2], xs[c2 + 1], 1.6));
      }
      // sel gabung: mendatar dulu, lalu menurun bila bentangnya sama
      var cells = [], own = [];
      for (var r3 = 0; r3 < nR; r3++) {
        own.push(new Array(nC).fill(-1));
        var c3 = 0;
        while (c3 < nC) {
          var st = c3;
          while (c3 + 1 < nC && !vE[r3][c3 + 1]) c3++;
          var cell = { r0: r3, r1: r3, c0: st, c1: c3, items: [] };
          cells.push(cell);
          for (var k = st; k <= c3; k++) own[r3][k] = cells.length - 1;
          c3++;
        }
      }
      for (var r4 = 1; r4 < nR; r4++) {
        for (var c4 = 0; c4 < nC; c4++) {
          var id = own[r4][c4];
          if (id < 0) continue;
          var cl = cells[id];
          if (cl.dead || cl.c0 !== c4) continue;
          var above = own[r4 - 1][c4];
          if (above < 0) continue;
          var ca = cells[above];
          if (ca.c0 !== cl.c0 || ca.c1 !== cl.c1) continue;
          var open = true;
          for (var k2 = cl.c0; k2 <= cl.c1; k2++) if (hE[r4][k2]) { open = false; break; }
          if (!open) continue;
          ca.r1 = r4;
          cl.dead = true;
          for (var k3 = cl.c0; k3 <= cl.c1; k3++) own[r4][k3] = above;
        }
      }
      var used = new Set();
      ls.forEach(function (l) { used.add(l.id); });
      tables.push({
        xs: xs, ys: ys, vE: vE, hE: hE, own: own, cells: cells.filter(function (c) { return !c.dead; }), all: cells, lines: used,
        bb: [xs[0], ys[0], xs[nC], ys[nR]],
      });
    });
    return tables;
  }

  // ============================ teks ============================
  var LIST_RE = /^(?:[•●▪◦○■□➢➤►▶✓✔·•]|[-–—*](?=\s|$)|\(?\d{1,3}[.)](?=\s|$)|\(?[a-zA-Z][.)](?=\s|$)|[IVXLC]{1,6}\.(?=\s|$))/;
  // Teks satu potongan baris; jarak antarpotongan teks PDF dihitung sebagai spasi.
  function segText(sg) {
    var out = '', prev = null;
    sg.items.forEach(function (it) {
      if (prev && it.x0 - prev.x1 > 0.12 * Math.max(it.size, prev.size) && !/\s$/.test(out) && !/^\s/.test(it.str)) out += ' ';
      out += it.str;
      prev = it;
    });
    return out;
  }
  function lineText(L) { return L.segs.map(segText).join('\t'); }

  function buildLines(items) {
    var its = items.slice().sort(function (a, b) { return a.y - b.y || a.x0 - b.x0; });
    var lines = [];
    its.forEach(function (it) {
      var best = null, bd = 1e9;
      for (var k = lines.length - 1; k >= 0 && k >= lines.length - 10; k--) {
        var L = lines[k];
        var dy = Math.abs(it.y - L.y), ms = Math.max(it.size, L.size);
        var ok = dy <= 0.3 * ms;
        if (!ok) {
          var ov = Math.min(it.bot, L.bot) - Math.max(it.top, L.top), mh = Math.min(it.bot - it.top, L.bot - L.top);
          ok = (it.size < 0.86 * L.size || L.size < 0.86 * it.size) && ov >= 0.55 * mh;
          // teks berdampingan yang jauh secara mendatar (mis. judul kiri & keterangan kanan) tetap satu baris
          if (!ok && ov >= 0.15 * mh && dy <= 0.75 * ms) ok = L.items.every(function (o) { return it.x0 - o.x1 >= 1.5 * ms || o.x0 - it.x1 >= 1.5 * ms; });
        }
        if (!ok) continue;
        var dup = false, coll = L.items.some(function (o) {
          var ov2 = Math.min(o.x1, it.x1) - Math.max(o.x0, it.x0);
          if (ov2 > 0.3 * Math.min(o.x1 - o.x0, it.x1 - it.x0)) {
            if (o.str === it.str && Math.abs(o.x0 - it.x0) < 1.5 && Math.abs(o.y - it.y) < 1.5) { dup = true; o.f = Object.assign({}, o.f, { bold: true }); }
            return true;
          }
          return false;
        });
        if (dup) { best = 'dup'; break; }
        if (coll) continue;
        if (dy < bd) { bd = dy; best = L; }
      }
      if (best === 'dup') return;
      if (best) { best.items.push(it); if (it.size * (it.x1 - it.x0) > best.wt) { best.wt = it.size * (it.x1 - it.x0); best.y = it.y; best.size = it.size; } best.top = Math.min(best.top, it.top); best.bot = Math.max(best.bot, it.bot); }
      else lines.push({ items: [it], y: it.y, size: it.size, top: it.top, bot: it.bot, wt: it.size * (it.x1 - it.x0) });
    });
    lines.forEach(function (L) {
      L.items.sort(function (a, b) { return a.x0 - b.x0; });
      L.x0 = L.items[0].x0;
      L.x1 = Math.max.apply(null, L.items.map(function (i) { return i.x1; }));
      // potongan dipisah oleh jarak lebar (biasanya tab)
      var chunks = [], cur = null;
      L.items.forEach(function (it) {
        var gap = cur ? it.x0 - cur.x1 : 0;
        var em = Math.max(it.size, cur ? cur.size : 0);
        if (cur && gap > 0.55 * em) { cur = null; }
        if (!cur) { cur = { items: [], x0: it.x0, x1: it.x1, size: it.size, gap: chunks.length ? gap : 0 }; chunks.push(cur); }
        cur.items.push(it);
        cur.x1 = Math.max(cur.x1, it.x1);
        cur.size = Math.max(cur.size, it.size);
      });
      L.chunks = chunks;
      L.segs = chunks;
    });
    lines.sort(function (a, b) { return a.y - b.y || a.x0 - b.x0; });
    return lines;
  }

  // Jarak lebar pada baris rata kiri-kanan bukan tab: satukan kembali bila jaraknya seragam
  // dan baris itu memang baris penuh yang berlanjut ke baris berikutnya.
  function refineSegments(lines, RR) {
    lines.forEach(function (L, idx) {
      var ch = L.chunks;
      if (ch.length < 2) { L.segs = ch; return; }
      // spasi setelah akhir kalimat bisa lebih lebar (mis. LaTeX): dinormalkan sebelum diuji keseragamannya
      var gaps = ch.slice(1).map(function (c, i) { return /[.!?;]["'”’)]?$/.test(segText(ch[i]).trim()) ? c.gap / 1.5 : c.gap; });
      var em = L.size;
      var full = Math.abs(L.x1 - (L.wrapLim != null ? L.wrapLim : RR)) <= 2;
      var firstT = segText(ch[0]).trim();
      var marker = firstT.length <= 6 && LIST_RE.test(firstT);
      var colon = ch.some(function (c) { var t = segText(c).trim(); return /[:：]$/.test(t) || /^[:：]/.test(t); });
      var next = null;
      for (var j = idx + 1; j < lines.length && j < idx + 4; j++) if (lines[j].y > L.y + 0.5 * L.size) { next = lines[j]; break; }
      var cont = next && next.y - L.y <= 2.7 * L.size && Math.abs(next.size - L.size) <= 0.7 && next.x0 <= ch[0].x0 + 1.5;
      var maxG = Math.max.apply(null, gaps), minG = Math.min.apply(null, gaps);
      var uniform = gaps.length >= 2 ? maxG <= 1.6 * minG + 0.5 : maxG <= 2 * em;
      if (full && cont && !colon && !marker && maxG <= 3.2 * em && uniform) {
        var all = { items: [], x0: ch[0].x0, x1: L.x1, size: L.size, gap: 0 };
        ch.forEach(function (c) { all.items = all.items.concat(c.items); });
        L.segs = [all];
      } else L.segs = ch;
    });
  }

  function firstWordWidth(L) {
    var it = L.segs[0].items[0], s = it.str, m = /^\s*\S+/.exec(s);
    if (!m) return it.x1 - it.x0;
    return (it.x1 - it.x0) * frac(s, m[0].length, it.f);
  }
  function isListStart(L) {
    var t = segText(L.segs[0]).trim();
    if (L.segs.length >= 2 && t.length <= 6 && LIST_RE.test(t)) return true;
    return LIST_RE.test(t) && /^\S{1,5}\s+\S/.test(t);
  }

  // Lebar alami potongan terakhir sebuah baris (tanpa peregangan rata kiri-kanan) memakai ukuran huruf di perangkat.
  function naturalWidth(sg) {
    var w = 0, prev = null;
    sg.items.forEach(function (it) {
      w += measure(it.str, it.f) * it.size * (it.hs || 1) / 100;
      if (prev && it.x0 - prev.x1 > 0.12 * it.size && !/\s$/.test(prev.str) && !/^\s/.test(it.str)) w += measure(' ', it.f) * it.size / 100;
      prev = it;
    });
    return w;
  }
  function stretch(L) {
    if (L.st == null) {
      var sg = L.segs[L.segs.length - 1], n = naturalWidth(sg);
      L.st = n > 0 ? (sg.x1 - sg.x0) / n : 1;
    }
    return L.st;
  }
  // Baris-baris (kecuali terakhir) direnggangkan dibanding lebar alaminya -> paragraf rata kiri-kanan.
  function stretchGain(P) {
    var Ls = P.lines, n = Ls.length;
    if (n < 2) return 0;
    var nonLast = Ls.slice(0, n - 1);
    if (!nonLast.every(function (L) { return /\S\s+\S/.test(segText(L.segs[L.segs.length - 1])); })) return 0;
    var lastSt = stretch(Ls[n - 1]), gain = 0;
    nonLast.forEach(function (L) { gain += stretch(L) - lastSt; });
    return gain / nonLast.length;
  }
  // Perkiraan tepi kanan dari paragraf berbaris banyak: {lo, hi} atau {just} bila ada rata kiri-kanan.
  function estimateRight(paras) {
    var lo = -Infinity, hi = Infinity, just = [], any = false;
    paras.forEach(function (P) {
      var Ls = P.lines, n = Ls.length;
      if (n < 2 || P.centered) return;
      // baris di samping gambar berbatas di tepi gambar, bukan di tepi kanan halaman
      var idx = [];
      for (var j = 0; j < n - 1; j++) if (Ls[j].wrapLim == null) idx.push(j);
      if (!idx.length) return;
      var x1s = idx.map(function (j) { return Ls[j].x1; });
      var spread = Math.max.apply(null, x1s) - Math.min.apply(null, x1s);
      if ((idx.length >= 2 && spread <= 1.2) || (stretchGain(P) >= 0.006 && spread <= 2.5)) { just.push(Math.max.apply(null, x1s)); return; }
      any = true;
      for (var k = 0; k < idx.length; k++) {
        var i = idx[k];
        lo = Math.max(lo, Ls[i].x1);
        hi = Math.min(hi, Ls[i].x1 + 0.25 * Ls[i].size + firstWordWidth(Ls[i + 1]));
      }
    });
    if (just.length) return { just: Math.max.apply(null, just), lo: lo, hi: hi };
    return any ? { lo: lo, hi: hi } : null;
  }

  function groupParas(lines, RL, RR) {
    var paras = [];
    lines.forEach(function (L) {
      var P = paras[paras.length - 1];
      if (P && canJoin(P, L, RL, RR)) P.lines.push(L);
      else paras.push({ lines: [L] });
    });
    return paras;
  }
  function canJoin(P, L, RL, RR) {
    var prev = P.lines[P.lines.length - 1];
    if (L.segs.length !== 1 || L.noJoin || prev.noJoin) return false;
    if (isListStart(L)) return false;
    if (Math.abs(L.size - prev.size) > 0.7) return false;
    var dy = L.y - prev.y;
    if (dy < 0.75 * L.size || dy > 2.7 * L.size) return false;
    if (P.lines.length >= 2) {
      var pitch = P.lines[1].y - P.lines[0].y;
      if (Math.abs(dy - pitch) > Math.max(0.8, 0.1 * L.size)) return false;
    }
    var lastSeg = prev.segs[prev.segs.length - 1];
    var contX = P.lines.length >= 2 ? P.lines[1].x0 : null, centered = false, x0ok;
    if (contX != null) x0ok = Math.abs(L.x0 - contX) <= 1.5;
    else if (prev.segs.length > 1) x0ok = Math.abs(L.x0 - lastSeg.x0) <= 1.5;
    else {
      var d = prev.x0 - L.x0;
      x0ok = Math.abs(d) <= 1.5 || (d >= 3 && d <= 8 * L.size) || (d < -1.5 && -d <= 4 * L.size && isListStart(prev));
    }
    if (P.centered && P.lines.length >= 2) x0ok = false;
    if (!x0ok || P.centered) {
      var c1 = (prev.x0 + prev.x1) / 2, c2 = (L.x0 + L.x1) / 2;
      if (prev.segs.length === 1 && Math.abs(c1 - c2) <= 1.5 && Math.abs(prev.x0 - L.x0) > 1.5) centered = true;
      else return false;
    }
    var fw = firstWordWidth(L), space = 0.25 * prev.size;
    if (centered) {
      var ok = (prev.x1 - prev.x0) + space + fw > (RR - RL) - 2;
      if (ok) P.centered = true;
      return ok;
    }
    var limit = prev.wrapLim != null ? prev.wrapLim : P.right != null ? P.right : RR;
    return prev.x1 + space + fw > limit - 0.5;
  }

  // ============================ halaman ============================
  // Halaman yang teksnya miring 90/180/270 derajat (mis. halaman diputar): diputar balik agar teks tegak.
  function textRotation(tc, T) {
    var tot = 0, by = { 0: 0, 90: 0, 180: 0, 270: 0 };
    tc.items.forEach(function (it) {
      if (!it.str || !it.transform) return;
      var n = it.str.replace(/\s/g, '').length;
      if (!n) return;
      var t = mul(T, it.transform), a = Math.atan2(t[1], t[0]) * 180 / Math.PI;
      var q = (Math.round(a / 90) * 90 + 360) % 360;
      if (Math.abs(a - Math.round(a / 90) * 90) > 3) return;
      by[q] += n; tot += n;
    });
    if (tot < 20) return 0;
    var best = 0;
    [90, 180, 270].forEach(function (q) { if (by[q] > by[best]) best = q; });
    return best && by[best] >= 0.7 * tot ? (360 - best) % 360 : 0;
  }

  async function analyzePage(page, env) {
    var tc = await page.getTextContent();
    var rot = page.rotate || 0;
    var delta = textRotation(tc, page.getViewport({ scale: 1, rotation: rot }).transform);
    if (delta) rot = (rot + delta) % 360;
    var vp1 = page.getViewport({ scale: 1, rotation: rot });
    var PW = vp1.width, PH = vp1.height;
    var vpT = vp1.transform, vps = Math.hypot(vpT[0], vpT[1]) || 1;
    var S = Math.min(3, Math.sqrt(env.maxPx / Math.max(1, PW * PH)));
    var rec = await capture(page, S, rot);
    var canvas = rec.canvas, ctx = canvas.getContext('2d');
    var notes = {};
    if (delta) notes.rotated = true;

    // ---- teks ----
    var items = [];
    tc.items.forEach(function (it) {
      if (!it.str || !it.transform || !/\S/.test(it.str)) return;
      var t = mul(vpT, it.transform);
      var size = Math.hypot(t[2], t[3]);
      if (!(size > 0.4)) return;
      var hs = Math.hypot(t[0], t[1]);
      var st = (tc.styles && tc.styles[it.fontName]) || {};
      var f = env.font(page, it.fontName, st);
      var up = t[0] > 0 && t[3] < 0 && Math.abs(t[1]) <= 0.03 * hs && Math.abs(t[2]) <= 0.03 * size;
      var w = (it.width || 0) * vps;
      var asc = f.asc, desc = f.desc;
      items.push({
        str: it.str.replace(/\s+/g, ' '), x0: t[4], x1: t[4] + w, y: t[5], size: size, hs: hs / size, up: up, f: f, t: t, w: w,
        top: t[5] - asc * size, bot: t[5] + desc * size, n: 0, cols: {}, kind: '', u: [], s: [], gl: [],
      });
    });
    // padankan huruf yang dicatat dengan potongan teks
    var bk = new Map();
    items.forEach(function (it, i) {
      if (!it.up) return;
      var k = Math.floor(it.y / 4);
      for (var d = -1; d <= 1; d++) { var a = bk.get(k + d); if (!a) bk.set(k + d, (a = [])); a.push(i); }
    });
    var orphans = [];
    rec.glyphs.forEach(function (g) {
      if (!g.up) return;
      var gx = g.x / S, gy = g.y / S, list = bk.get(Math.floor(gy / 4)), best = -1, bd = 1e9;
      if (list) list.forEach(function (i) {
        var it = items[i], dy = Math.abs(gy - it.y);
        if (dy > Math.max(1.2, 0.22 * it.size) || gx < it.x0 - 0.8 || gx > it.x1 + 0.4) return;
        if (dy < bd) { bd = dy; best = i; }
      });
      if (best < 0) { orphans.push(g); return; }
      var it = items[best], c = (g.k === 'f' ? g.col : g.scol) || '#000000';
      it.n++;
      it.cols[c] = (it.cols[c] || 0) + 1;
      it.gl.push(gx, c);
      if (g.al < 0.999) it.alpha = g.al;
    });
    orphans.forEach(function (g) { replayGlyph(ctx, g); });

    // ---- grafik vektor ----
    var prims = { lines: [], fills: [], dots: [], gfx: [], white: [] };
    classifyShapes(rec, prims);
    rec.images.forEach(function (im) { if (im.bb) prims.gfx.push({ bb: [im.bb[0] / S, im.bb[1] / S, im.bb[2] / S, im.bb[3] / S], kind: 'image' }); });
    orphans.forEach(function (g) {
      var px = /([\d.]+)px/.exec(g.font), fs = (px ? parseFloat(px[1]) : 10) * Math.hypot(g.m[2], g.m[3]) / S, gx = g.x / S, gy = g.y / S;
      prims.gfx.push({ bb: [gx - 0.2 * fs, gy - 1.05 * fs, gx + 1.1 * fs, gy + 0.35 * fs], kind: 'glyph' });
    });
    rec.glyphs.forEach(function (g) {
      if (g.up) return;
      var px = /([\d.]+)px/.exec(g.font), fs = (px ? parseFloat(px[1]) : 10) * Math.hypot(g.m[0], g.m[1]) / S, gx = g.x / S, gy = g.y / S;
      prims.gfx.push({ bb: [gx - 1.2 * fs, gy - 1.2 * fs, gx + 1.2 * fs, gy + 1.2 * fs], kind: 'rot' });
    });

    // status setiap potongan teks
    var pageArea = PW * PH;
    items.forEach(function (it) {
      if (!it.up) { it.kind = 'rot'; return; }
      if (it.n > 0) {
        it.kind = 'vis';
        var bestC = '#000000', bn = -1;
        Object.keys(it.cols).forEach(function (c) { if (it.cols[c] > bn) { bn = it.cols[c]; bestC = c; } });
        it.color = parseColor(bestC);
      } else it.kind = 'hid';
    });
    // huruf yang digambar sebagai bentuk (Type3/clip): bentuk kecil di dalam kotak teks
    var hidden = items.filter(function (it) { return it.kind === 'hid'; });
    if (hidden.length) {
      var smalls = prims.gfx.filter(function (g) { return g.kind === 'poly' || g.kind === 'curve' || g.kind === 'image'; });
      hidden.forEach(function (it) {
        var box = [it.x0 - 0.5, it.top - 0.5, it.x1 + 0.5, it.bot + 0.5], hit = [];
        smalls.forEach(function (g) {
          if (g.used) return;
          var b = g.bb;
          if (b[0] >= box[0] && b[2] <= box[2] && b[1] >= box[1] && b[3] <= box[3] && (b[3] - b[1]) <= 1.3 * it.size) hit.push(g);
        });
        if (hit.length) {
          it.kind = 'vis';
          it.color = { r: 0, g: 0, b: 0, a: 1 };
          var src = hit[0].src != null ? rec.shapes[hit[0].src] : null;
          if (src && parseColor(src.col)) it.color = parseColor(src.col);
          hit.forEach(function (g) { g.used = true; g.erase = true; });
        }
      });
    }
    // halaman scan ber-OCR: teks tak terlihat di atas gambar besar -> jadikan teks biasa, buang gambar scan
    var bigImgs = prims.gfx.filter(function (g) { return g.kind === 'image' && area(g.bb) >= 0.45 * pageArea; });
    var hidLeft = items.filter(function (it) { return it.kind === 'hid'; });
    var visCount = items.filter(function (it) { return it.kind === 'vis'; }).length;
    if (bigImgs.length && hidLeft.length >= 3 && hidLeft.length >= 2 * visCount) {
      hidLeft.forEach(function (it) { it.kind = 'vis'; it.color = { r: 0, g: 0, b: 0, a: 1 }; });
      bigImgs.forEach(function (g) { g.used = true; });
      notes.ocr = true;
    }
    var vis = items.filter(function (it) { return it.kind === 'vis'; });

    // ---- garis & tabel ----
    var lines = mergeLines(prims.lines);
    var tables = findTables(lines, PW, PH);
    var nonLineGfx = prims.gfx.filter(function (g) { return !g.used; });
    tables = tables.filter(function (T) {
      var bb = T.bb, a = area(bb);
      var nC = T.xs.length - 1, nR = T.ys.length - 1;
      var txt = vis.filter(function (it) { var cx = (it.x0 + it.x1) / 2, cy = it.y - 0.3 * it.size; return cx >= bb[0] && cx <= bb[2] && cy >= bb[1] && cy <= bb[3]; });
      if (nC * nR === 1) {
        if (!txt.length || a > 0.5 * pageArea) return false;
      }
      if (a > 0.85 * pageArea && nC * nR <= 2) return false;
      // grafik (bukan latar sel) yang besar di dalam kisi -> kemungkinan diagram
      var g = 0;
      nonLineGfx.forEach(function (x) { var i2 = inter(x.bb, bb); if (i2 && x.kind !== 'image') g += area(i2); });
      if (g > 0.25 * a && txt.length < 3 * nC * nR * 0.2) return false;
      return true;
    });
    // tabel di dalam tabel: pakai yang terluar saja (garis dalam tetap jadi pembatas sel)
    tables = tables.filter(function (T, i) {
      return !tables.some(function (U, j) { return j !== i && U.bb[0] <= T.bb[0] + 0.5 && U.bb[1] <= T.bb[1] + 0.5 && U.bb[2] >= T.bb[2] - 0.5 && U.bb[3] >= T.bb[3] - 0.5 && area(U.bb) > area(T.bb); });
    });
    var usedLines = new Set();
    tables.forEach(function (T) { T.lines.forEach(function (id) { usedLines.add(id); }); });
    // latar sel dari kotak isi yang pas dengan sel
    tables.forEach(function (T) {
      prims.fills.forEach(function (f) {
        if (f.used || !touch(f.bb, T.bb, -0.5)) return;
        var hit = [];
        T.cells.forEach(function (c) {
          var cb = [T.xs[c.c0], T.ys[c.r0], T.xs[c.c1 + 1], T.ys[c.r1 + 1]];
          var i3 = inter(cb, f.bb);
          if (i3 && area(i3) >= 0.8 * area(cb)) hit.push(c);
        });
        if (!hit.length) return;
        var ua = 0;
        hit.forEach(function (c) { ua += area([T.xs[c.c0], T.ys[c.r0], T.xs[c.c1 + 1], T.ys[c.r1 + 1]]); });
        if (area(f.bb) <= 1.15 * ua + 4) { hit.forEach(function (c) { c.shade = f.col; }); f.used = true; f.erase = true; }
      });
      prims.dots.forEach(function (d) { if (touch(d.bb, T.bb, 1)) { d.used = true; d.erase = true; } });
    });

    // ---- garis bawah / coret pada teks ----
    var freeH = lines.filter(function (l) { return l.o === 'h' && !usedLines.has(l.id) && !l.dbl; });
    freeH.forEach(function (l) {
      var cover = 0, hits = [];
      vis.forEach(function (it) {
        var ov = Math.min(l.b, it.x1) - Math.max(l.a, it.x0);
        if (ov <= 0.3) return;
        var dy = l.p - it.y;
        if (l.t > 0.16 * it.size + 0.6) return;
        if (dy >= -0.1 * it.size && dy <= 0.34 * it.size) hits.push([it, 'u', ov]);
        else if (dy <= -0.15 * it.size && dy >= -0.5 * it.size) hits.push([it, 's', ov]);
      });
      hits.forEach(function (h) { cover += h[2]; });
      if (!hits.length || cover < 0.6 * (l.b - l.a)) return;
      hits.forEach(function (h) { h[0][h[1]].push([l.a, l.b]); });
      l.usedU = true;
      usedLines.add(l.id);
    });

    // ---- wilayah grafik (logo, foto, garis lepas, diagram) ----
    var gprims = [];
    prims.gfx.forEach(function (g) { if (!g.used) gprims.push({ bb: g.bb, img: g.kind === 'image' }); });
    prims.fills.forEach(function (f) { if (!f.used) gprims.push({ bb: f.bb }); });
    prims.dots.forEach(function (d) { if (!d.used) gprims.push({ bb: d.bb }); });
    lines.forEach(function (l) {
      if (usedLines.has(l.id)) return;
      gprims.push({ bb: l.o === 'h' ? [l.a, l.p - l.t / 2, l.b, l.p + l.t / 2] : [l.p - l.t / 2, l.a, l.p + l.t / 2, l.b] });
    });
    items.forEach(function (it) {
      if (it.kind !== 'rot') return;
      var t = it.t, sz = it.size, hs2 = Math.hypot(t[0], t[1]) || 1, vs2 = Math.hypot(t[2], t[3]) || 1;
      var ux = t[0] / hs2, uy = t[1] / hs2, vx = t[2] / vs2, vy = t[3] / vs2, o = [t[4], t[5]];
      var pts = [[0, it.f.asc * sz], [0, -it.f.desc * sz], [it.w, it.f.asc * sz], [it.w, -it.f.desc * sz]].map(function (q) { return [o[0] + ux * q[0] + vx * q[1], o[1] + uy * q[0] + vy * q[1]]; });
      var xs2 = pts.map(function (p) { return p[0]; }), ys2 = pts.map(function (p) { return p[1]; });
      gprims.push({ bb: [Math.min.apply(null, xs2), Math.min.apply(null, ys2), Math.max.apply(null, xs2), Math.max.apply(null, ys2)] });
    });
    // halaman grafik yang sangat rumit (peta, gambar teknik): satukan menjadi satu gambar
    if (gprims.length > 2500) {
      var ub = gprims.reduce(function (a, g) { return [Math.min(a[0], g.bb[0]), Math.min(a[1], g.bb[1]), Math.max(a[2], g.bb[2]), Math.max(a[3], g.bb[3])]; }, [Infinity, Infinity, -Infinity, -Infinity]);
      var ia = 0;
      gprims.forEach(function (g) { if (g.img) ia += area(g.bb); });
      gprims = [{ bb: ub, img: ia > 0 }];
      gprims[0].imgArea = ia;
    }
    var regions = mergeBoxes(gprims, 2.5).map(function (r) { return { bb: [Math.max(0, r.bb[0]), Math.max(0, r.bb[1]), Math.min(PW, r.bb[2]), Math.min(PH, r.bb[3])], img: r.img, imgArea: r.imgArea }; })
      .filter(function (r) { return r.bb[2] - r.bb[0] > 0.2 && r.bb[3] - r.bb[1] > 0.2; });
    // hapus garis tabel, latar sel, dan garis bawah teks dari kanvas sebelum dipotong
    var erase = [];
    lines.forEach(function (l) { if (usedLines.has(l.id)) erase.push(l.o === 'h' ? [l.a - 0.6, l.p - l.t / 2 - 0.6, l.b + 0.6, l.p + l.t / 2 + 0.6] : [l.p - l.t / 2 - 0.6, l.a - 0.6, l.p + l.t / 2 + 0.6, l.b + 0.6]); });
    prims.fills.forEach(function (f) { if (f.erase) erase.push(f.bb); });
    prims.dots.forEach(function (d) { if (d.erase) erase.push([d.bb[0] - 0.5, d.bb[1] - 0.5, d.bb[2] + 0.5, d.bb[3] + 0.5]); });
    prims.gfx.forEach(function (g) { if (g.erase) erase.push(g.bb); });
    var images = [];
    for (var ri = 0; ri < regions.length; ri++) {
      var R = regions[ri];
      erase.forEach(function (e) {
        if (!touch(e, R.bb, 0)) return;
        ctx.save(); ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.floor(e[0] * S), Math.floor(e[1] * S), Math.ceil((e[2] - e[0]) * S) + 1, Math.ceil((e[3] - e[1]) * S) + 1);
        ctx.restore();
      });
      var px = [Math.max(0, Math.floor(R.bb[0] * S) - 1), Math.max(0, Math.floor(R.bb[1] * S) - 1), Math.min(rec.W, Math.ceil(R.bb[2] * S) + 1), Math.min(rec.H, Math.ceil(R.bb[3] * S) + 1)];
      var pw = px[2] - px[0], ph = px[3] - px[1];
      if (pw < 1 || ph < 1) continue;
      var data = ctx.getImageData(px[0], px[1], pw, ph).data;
      var tx0 = pw, ty0 = ph, tx1 = -1, ty1 = -1, colors = new Set(), step = Math.max(1, Math.floor(Math.sqrt(pw * ph / 6000)));
      for (var yy = 0; yy < ph; yy++) {
        for (var xx = 0; xx < pw; xx++) {
          var o4 = (yy * pw + xx) * 4;
          if (data[o4] < 250 || data[o4 + 1] < 250 || data[o4 + 2] < 250) {
            if (xx < tx0) tx0 = xx; if (xx > tx1) tx1 = xx; if (yy < ty0) ty0 = yy; if (yy > ty1) ty1 = yy;
            if (yy % step === 0 && xx % step === 0 && colors.size < 600) colors.add((data[o4] >> 3) << 10 | (data[o4 + 1] >> 3) << 5 | (data[o4 + 2] >> 3));
          }
        }
      }
      if (tx1 < 0) continue;
      var cx0 = px[0] + Math.max(0, tx0 - 1), cy0 = px[1] + Math.max(0, ty0 - 1), cx1 = px[0] + Math.min(pw, tx1 + 2), cy1 = px[1] + Math.min(ph, ty1 + 2);
      var cw = cx1 - cx0, chh = cy1 - cy0;
      var cw0 = Math.min(pw, tx1 + 2) - Math.max(0, tx0 - 1), ch0 = Math.min(ph, ty1 + 2) - Math.max(0, ty0 - 1);
      var photo = R.img && R.imgArea >= 0.35 * area(R.bb) && (colors.size > 300 || cw0 * ch0 > 400000);
      var c2 = A.canvas(cw, chh), x2 = c2.getContext('2d');
      x2.drawImage(canvas, cx0, cy0, cw, chh, 0, 0, cw, chh);
      if (!photo) {
        var id2 = x2.getImageData(0, 0, cw, chh), d2 = id2.data;
        for (var q = 0; q < d2.length; q += 4) if (d2[q] >= 253 && d2[q + 1] >= 253 && d2[q + 2] >= 253) d2[q + 3] = 0;
        x2.putImageData(id2, 0, 0);
      }
      var blob = await A.toBlob(c2, photo ? 'image/jpeg' : 'image/png', 0.9);
      c2.width = c2.height = 0;
      images.push({ x: cx0 / S, y: cy0 / S, w: cw / S, h: chh / S, blob: blob, ext: photo ? 'jpeg' : 'png', big: area(R.bb) > 0.5 * pageArea });
    }
    canvas.width = canvas.height = 0;

    // ---- tata letak teks ----
    var model = layoutPage(PW, PH, vis, tables, images, env);
    model.notes = notes;
    if (!vis.length && images.some(function (im) { return im.big; })) notes.scan = true;
    return model;
  }

  // Menyatukan kotak-kotak grafik yang berdekatan menjadi satu wilayah gambar.
  function mergeBoxes(prims, gap) {
    var boxes = prims.map(function (p) { return { bb: p.bb.slice(), img: !!p.img, imgArea: p.imgArea != null ? p.imgArea : p.img ? area(p.bb) : 0 }; });
    var changed = true, guard = 0;
    while (changed && guard++ < 8) {
      changed = false;
      boxes.sort(function (a, b) { return a.bb[0] - b.bb[0]; });
      var out = [];
      for (var i = 0; i < boxes.length; i++) {
        var b = boxes[i];
        if (b.dead) continue;
        for (var j = i + 1; j < boxes.length; j++) {
          var c = boxes[j];
          if (c.dead) continue;
          if (c.bb[0] > b.bb[2] + gap) break;
          if (touch(b.bb, c.bb, gap)) {
            b.bb = [Math.min(b.bb[0], c.bb[0]), Math.min(b.bb[1], c.bb[1]), Math.max(b.bb[2], c.bb[2]), Math.max(b.bb[3], c.bb[3])];
            b.img = b.img || c.img; b.imgArea += c.imgArea;
            c.dead = true; changed = true;
          }
        }
        out.push(b);
      }
      boxes = out;
    }
    return boxes;
  }

  // Dua kolom: celah tegak (selebar >= 4 pt) yang kosong di posisi yang sama pada beberapa baris berturut-turut,
  // dengan teks di kedua sisinya. Spasi antarkata rata kiri-kanan berpindah-pindah, jadi tidak membentuk celah tetap.
  function findColumnBlocks(lines, RL, RR) {
    var W = RR - RL, out = [], cur = null;
    if (W <= 72) return out;
    function freeOf(L) {
      var f = [], its = L.items, mx = its.length ? its[0].x1 : 0;
      for (var i = 1; i < its.length; i++) {
        if (its[i].x0 - mx >= 4) f.push([mx, its[i].x0]);
        mx = Math.max(mx, its[i].x1);
      }
      return f;
    }
    function finish() {
      if (!cur) return;
      var c = cur;
      cur = null;
      var best = null;
      c.cand.forEach(function (g) { if (g.two >= 3 && (!best || g.two > best.two || (g.two === best.two && g.b - g.a > best.b - best.a))) best = g; });
      if (!best) return;
      // baris di awal blok yang belum memakai celah ini tidak ikut
      var ls = c.lines.filter(function (L) { return L.y >= best.from - 0.1; });
      if (ls.length < 3) return;
      var mid = (best.a + best.b) / 2, lw = 0, rw = 0, lwd = 0, rwd = 0, nl = 0, nr = 0, starts = [];
      ls.forEach(function (L) {
        var lx0 = Infinity, lx1 = -Infinity, rx0 = Infinity, rx1 = -Infinity, lt = '', rt = '', pl = null, prr = null;
        L.items.forEach(function (it) {
          var isL = (it.x0 + it.x1) / 2 < mid, prev = isL ? pl : prr;
          // awal potongan di tengah sisi (bukan di tepi kiri sisi) dengan jarak lebar sebelumnya
          if (prev && it.x0 - prev.x1 >= 0.6 * L.size) starts.push(it.x0);
          if (isL) { lx0 = Math.min(lx0, it.x0); lx1 = Math.max(lx1, it.x1); lt += ' ' + it.str; pl = it; }
          else { rx0 = Math.min(rx0, it.x0); rx1 = Math.max(rx1, it.x1); rt += ' ' + it.str; prr = it; }
        });
        if (lx1 > lx0) { lw += lx1 - lx0; lwd += (lt.match(/\S+/g) || []).length; nl++; }
        if (rx1 > rx0) { rw += rx1 - rx0; rwd += (rt.match(/\S+/g) || []).length; nr++; }
      });
      if (!nl || !nr) return;
      if (lw / nl < 0.22 * W || rw / nr < 0.2 * W || lwd / nl < 2.5 || rwd / nr < 2.5) return;
      // data bertabel: awal potongan di tengah sisi sejajar di >= 3 baris (kolom tabel), bukan kolom teks
      starts.sort(function (a, b) { return a - b; });
      var need = Math.max(3, Math.ceil(0.4 * ls.length));
      for (var i = 0; i + need - 1 < starts.length; i++) if (starts[i + need - 1] - starts[i] <= 1.5) return;
      out.push({ lines: ls, gx0: best.a, gx1: best.b, mid: mid });
    }
    lines.forEach(function (L) {
      var fr = freeOf(L);
      if (cur && L.y - cur.lastY <= 3.2 * L.size) {
        var next = [];
        cur.cand.forEach(function (g) {
          if (L.x1 <= g.a + 0.5 || L.x0 >= g.b - 0.5) { next.push(g); return; }
          fr.forEach(function (f) {
            var a = Math.max(f[0], g.a), b = Math.min(f[1], g.b);
            if (b - a >= 4) next.push({ a: a, b: b, two: g.two + 1, from: g.from });
          });
        });
        // celah baru yang muncul di baris ini juga dicatat (kolom bisa mulai di tengah blok)
        fr.forEach(function (f) { if (!next.some(function (g) { return g.a < f[1] && f[0] < g.b; })) next.push({ a: f[0], b: f[1], two: 1, from: L.y }); });
        if (next.some(function (g) { return g.two >= 2; }) || cur.lines.length < 2) {
          cur.cand = next; cur.lines.push(L); cur.lastY = L.y;
          return;
        }
        finish();
      } else finish();
      cur = fr.length ? { lines: [L], cand: fr.map(function (f) { return { a: f[0], b: f[1], two: 1, from: L.y }; }), lastY: L.y } : null;
    });
    finish();
    return out;
  }
  // Menambah kolom tanpa garis di kiri/kanan tabel untuk teks yang berada di sampingnya.
  function addSideColumn(T, lines, left) {
    var nR = T.ys.length - 1, items = [];
    lines.forEach(function (L) { L.items.forEach(function (it) { items.push(it); }); });
    var x = left ? Math.min.apply(null, lines.map(function (L) { return L.x0; })) - 0.5 : Math.max.apply(null, lines.map(function (L) { return L.x1; })) + 0.5;
    var cell = { r0: 0, r1: nR - 1, c0: 0, c1: 0, items: items, side: true };
    if (left) {
      T.xs.unshift(x);
      T.all.forEach(function (c) { c.c0++; c.c1++; });
      T.vE.forEach(function (row) { row.unshift(null); });
      T.hE.forEach(function (row) { row.unshift(null); });
      T.all.push(cell);
      var id = T.all.length - 1;
      T.own.forEach(function (row) { row.unshift(id); });
    } else {
      T.xs.push(x);
      var nC = T.xs.length - 2;
      cell.c0 = cell.c1 = nC;
      T.vE.forEach(function (row) { row.push(null); });
      T.hE.forEach(function (row) { row.push(null); });
      T.all.push(cell);
      var id2 = T.all.length - 1;
      T.own.forEach(function (row) { row.push(id2); });
    }
    T.cells.push(cell);
    T.bb = [T.xs[0], T.ys[0], T.xs[T.xs.length - 1], T.ys[nR]];
  }

  // Blok dua kolom -> tabel satu baris dua sel tanpa garis.
  function columnTable(cb) {
    var left = [], right = [], x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    cb.lines.forEach(function (L) {
      L.items.forEach(function (it) { ((it.x0 + it.x1) / 2 < cb.mid ? left : right).push(it); });
      x0 = Math.min(x0, L.x0); x1 = Math.max(x1, L.x1); y0 = Math.min(y0, L.top); y1 = Math.max(y1, L.bot);
    });
    // batas sel kiri tepat di tepi kanan teks kolom kiri; celah menjadi inden kiri sel kanan
    var xs = [x0 - 0.2, cb.gx0 + 0.2, x1 + 0.2], ys = [y0 - 1, y1 + 1];
    var cells = [{ r0: 0, r1: 0, c0: 0, c1: 0, items: left }, { r0: 0, r1: 0, c0: 1, c1: 1, items: right }];
    return { xs: xs, ys: ys, vE: [[null, null, null]], hE: [[null, null], [null, null]], own: [[0, 1]], cells: cells, all: cells, lines: new Set(), bb: [xs[0], ys[0], xs[2], ys[1]], cols: true };
  }

  // ============================ tata letak halaman ============================
  function layoutPage(PW, PH, vis, tables, images, env) {
    // bagi teks ke sel tabel atau aliran utama
    var main = [];
    vis.forEach(function (it) {
      var cx = (it.x0 + it.x1) / 2, cy = it.y - 0.3 * it.size;
      for (var i = 0; i < tables.length; i++) {
        var T = tables[i], bb = T.bb;
        if (cx >= bb[0] && cx <= bb[2] && cy >= bb[1] && cy <= bb[3]) {
          var c = 0, r = 0;
          while (c < T.xs.length - 2 && cx > T.xs[c + 1]) c++;
          while (r < T.ys.length - 2 && cy > T.ys[r + 1]) r++;
          var id = T.own[r][c];
          T.all[id].items.push(it);
          return;
        }
      }
      main.push(it);
    });
    // tabel: isi sel (tidak bergantung pada batas halaman)
    tables.forEach(function (T) { layoutTable(T, PW); });
    var mainLines = buildLines(main);
    // ---- kolom berdampingan (dua kolom teks, dua blok tanda tangan) -> tabel tanpa garis ----
    if (mainLines.length >= 3) {
      var pl = Math.min.apply(null, mainLines.map(function (L) { return L.x0; })), pr2 = Math.max.apply(null, mainLines.map(function (L) { return L.x1; }));
      findColumnBlocks(mainLines, pl, pr2).forEach(function (cb) {
        var T = columnTable(cb);
        layoutTable(T, PW);
        tables.push(T);
        var gone = new Set(cb.lines);
        mainLines = mainLines.filter(function (L) { return !gone.has(L); });
      });
    }
    // ---- teks di samping tabel: dijadikan kolom tambahan tanpa garis agar tidak terdorong ke bawah tabel ----
    tables.forEach(function (T) {
      if (T.cols) return;
      var bb = T.bb;
      var side = mainLines.filter(function (L) {
        var ov = Math.min(L.bot, bb[3]) - Math.max(L.top, bb[1]);
        return ov > 0.5 * (L.bot - L.top) && (L.x1 <= bb[0] + 1 || L.x0 >= bb[2] - 1);
      });
      if (!side.length) return;
      var lf = side.filter(function (L) { return L.x1 <= bb[0] + 1; }), rt = side.filter(function (L) { return L.x0 >= bb[2] - 1; });
      if (lf.length) addSideColumn(T, lf, true);
      if (rt.length) addSideColumn(T, rt, false);
      var gone = new Set(side);
      mainLines = mainLines.filter(function (L) { return !gone.has(L); });
      layoutTable(T, PW);
    });
    // ---- teks yang membungkus gambar (gambar di kanan teks) ----
    images.forEach(function (im) {
      if (im.big) return;
      var y0 = im.y, y1 = im.y + im.h, x0 = im.x;
      var bes = mainLines.filter(function (L) { return L.bot > y0 + 0.5 && L.top < y1 + 0.35 * L.size && L.x1 <= x0 + 0.5 && x0 - L.x1 <= 36 && L.x0 < x0 - 40; });
      if (bes.length < 2) return;
      var below = mainLines.filter(function (L) { return L.top >= y1 - 0.5 && L.x1 > x0 + 6 && L.x0 < x0 && Math.abs(L.x0 - bes[0].x0) < 40; });
      var above = mainLines.some(function (L) { return L.bot <= y0 + 0.5 && L.x1 > x0 + 6 && L.x0 < x0 && Math.abs(L.x0 - bes[0].x0) < 40; });
      if (!below.length && !above) return;
      var maxX = Math.max.apply(null, bes.map(function (L) { return L.x1; }));
      var dist = clamp(x0 - maxX, 1, 24);
      // jarak bawah: baris terakhir di samping gambar masih harus terbungkus, baris pertama di bawahnya tidak
      var pitch = function (L) { var i = mainLines.indexOf(L), nx = mainLines[i + 1]; return nx && nx.y - L.y < 2.2 * L.size && nx.y > L.y ? nx.y - L.y : 1.2 * L.size; };
      var lastB = bes.reduce(function (a, b) { return b.y > a.y ? b : a; });
      var needB = lastB.y - 0.8 * pitch(lastB) + 1 - y1;
      var firstBelow = below.length ? below.reduce(function (a, b) { return b.y < a.y ? b : a; }) : null;
      var maxB = firstBelow ? firstBelow.y - 0.8 * pitch(firstBelow) - 0.5 - y1 : 24;
      im.wrap = { dist: dist, distB: clamp(needB, 0, Math.max(0, maxB)) };
      bes.forEach(function (L) { L.wrapLim = x0 - dist; });
    });
    // ---- batas kiri/kanan teks utama ----
    var RR0 = 0, RL0 = PW;
    mainLines.forEach(function (L) { if (L.wrapLim == null) RR0 = Math.max(RR0, L.x1); RL0 = Math.min(RL0, L.x0); });
    if (!RR0) mainLines.forEach(function (L) { RR0 = Math.max(RR0, L.x1); });
    var rights = mainLines.filter(function (L) { return L.wrapLim == null; }).map(function (L) { return Math.round(L.x1 * 2) / 2; }), cnt = {};
    rights.forEach(function (r) { cnt[r] = (cnt[r] || 0) + 1; });
    var bestR = null, bestN = 2;
    Object.keys(cnt).forEach(function (k) { var n = 0; Object.keys(cnt).forEach(function (j) { if (Math.abs(j - k) <= 1.5) n += cnt[j]; }); if (n > bestN || (n === bestN && bestR != null && +k > bestR)) { bestN = n; bestR = +k; } });
    if (bestR != null && bestR > RR0 - 0.25 * (RR0 - RL0)) RR0 = Math.max.apply(null, mainLines.filter(function (L) { return L.wrapLim == null && Math.abs(L.x1 - bestR) <= 1.6; }).map(function (L) { return L.x1; }));
    else bestR = null;
    tables.forEach(function (T) { RL0 = Math.min(RL0, T.bb[0] + T.padL); if (!mainLines.length || bestR == null) RR0 = Math.max(RR0, T.bb[2] - T.padR); });
    if (!mainLines.length && !tables.length) { RL0 = 56; RR0 = PW - 56; }
    // halaman dengan sedikit teks: pakai batas teks dari halaman sebelumnya yang berukuran sama
    var strong = bestR != null;
    var box = env && env.box;
    if (!strong && box && Math.abs(box.W - PW) < 1 && RL0 >= box.RL - 40) { RL0 = box.RL; RR0 = Math.max(box.RR, RL0 + 36); }
    refineSegments(mainLines, RR0);
    var paras = groupParas(mainLines, RL0, RR0);
    // tepi kanan sebenarnya untuk teks rata kiri: di antara ujung baris terpanjang dan
    // posisi kata pertama baris berikutnya seandainya masih muat.
    var est = estimateRight(paras);
    if (est && est.just != null && Math.abs(est.just - RR0) > 0.5 && est.just >= est.lo - 0.5) {
      RR0 = est.just;
      refineSegments(mainLines, RR0);
      paras = groupParas(mainLines, RL0, RR0);
      strong = true;
    } else if (est && est.just == null && est.lo < est.hi && est.lo >= RR0 - 1) {
      var RR1 = Math.min((est.lo + est.hi) / 2, est.lo + 24, PW - 18);
      if (RR1 > RR0 + 0.5) {
        RR0 = RR1;
        refineSegments(mainLines, RR0);
        paras = groupParas(mainLines, RL0, RR0);
        strong = true;
      }
    } else if (est && est.just != null) strong = true;
    // tepi kiri: tepi kiri paling umum (inden lain menjadi relatif terhadapnya)
    var RL = RL0;
    if (mainLines.length >= 3) {
      var lc = {}, bestL = RL0, bn = 0;
      mainLines.forEach(function (L) { var x = Math.round(L.x0 * 2) / 2; lc[x] = (lc[x] || 0) + 1; });
      Object.keys(lc).forEach(function (k) { if (lc[k] > bn || (lc[k] === bn && +k < bestL)) { bn = lc[k]; bestL = +k; } });
      if (bn >= 2) RL = bestL;
    }
    if (!strong && box && Math.abs(box.W - PW) < 1) RL = box.RL;
    var RR = Math.max(RR0, RL + 36);
    if (strong && env) env.box = { W: PW, RL: RL, RR: RR };
    var blocks = [];
    paras.forEach(function (P) { blocks.push({ type: 'p', P: P, top: P.lines[0].top, y: P.lines[0].y }); });
    tables.forEach(function (T) { blocks.push({ type: 't', T: T, top: T.bb[1], y: T.bb[1] }); });
    blocks.sort(function (a, b) { return a.y - b.y; });
    finishParas(paras, RL, RR, PW);
    return { W: PW, H: PH, RL: RL, RR: RR, blocks: blocks, images: images };
  }

  // Perataan, inden, tab, dan jarak setiap paragraf dalam satu wilayah [RL, RR].
  function finishParas(paras, RL, RR, PW) {
    paras.forEach(function (P) { alignPara(P, RL, RR); });
    // kelompok baris tunggal yang berpusat sama (blok tanda tangan, kop) -> rata tengah
    var i = 0;
    while (i < paras.length) {
      var j = i;
      var c0 = center(paras[i]);
      while (j + 1 < paras.length && single(paras[j + 1]) && single(paras[i]) && Math.abs(center(paras[j + 1]) - c0) <= 2.2 && paras[j + 1].lines[0].y - paras[j].lines[paras[j].lines.length - 1].y < 6 * paras[j + 1].lines[0].size) j++;
      if (j > i) {
        var grp = paras.slice(i, j + 1);
        var x0s = grp.map(function (P) { return P.lines[0].x0; });
        if (Math.max.apply(null, x0s) - Math.min.apply(null, x0s) > 3) {
          var cc = median(grp.map(center));
          grp.forEach(function (P) { if (P.jc !== 'both') { P.jc = 'center'; P.cx = cc; } });
        }
      }
      i = j + 1;
    }
    // kelompok baris tunggal rata kanan (tepi kanan sama, tepi kiri berbeda)
    i = 0;
    while (i < paras.length) {
      var k = i;
      while (k + 1 < paras.length && single(paras[k + 1]) && single(paras[i]) && paras[i].jc === 'left' && paras[k + 1].jc === 'left' && Math.abs(paras[k + 1].lines[0].x1 - paras[i].lines[0].x1) <= 1.2 && paras[k + 1].lines[0].x0 > RL + 0.3 * (RR - RL)) k++;
      if (k > i) {
        var g2 = paras.slice(i, k + 1), xs0 = g2.map(function (P) { return P.lines[0].x0; });
        if (Math.max.apply(null, xs0) - Math.min.apply(null, xs0) > 3 && g2[0].lines[0].x0 > RL + 0.3 * (RR - RL)) g2.forEach(function (P) { P.jc = 'right'; });
      }
      i = k + 1;
    }
    tabStops(paras, RL, RR);
    paras.forEach(function (P) { geometry(P, RL, RR, PW); });
  }
  function single(P) { return P.lines.length === 1 && P.lines[0].segs.length === 1; }
  function center(P) { var L = P.lines[0]; return (L.x0 + L.x1) / 2; }

  function alignPara(P, RL, RR) {
    var Ls = P.lines, n = Ls.length;
    P.jc = 'left';
    if (n >= 2) {
      var nonLast = Ls.slice(0, n - 1);
      // baris di samping gambar berbatas kanan di tepi gambar: dinormalkan ke tepi kanan wilayah
      var x1s = nonLast.map(function (L) { return L.wrapLim != null ? L.x1 + RR - L.wrapLim : L.x1; });
      var cs = Ls.map(function (L) { return (L.x0 + L.x1) / 2; });
      var x0s = Ls.map(function (L) { return L.x0; });
      if (P.centered || (Math.max.apply(null, cs) - Math.min.apply(null, cs) <= 1.6 && Math.max.apply(null, x0s.slice(1)) - Math.min.apply(null, x0s.slice(1)) > 2)) { P.jc = 'center'; P.cx = median(cs); return; }
      var spread = Math.max.apply(null, x1s) - Math.min.apply(null, x1s);
      var hasSpaces = nonLast.every(function (L) { return /\S\s+\S/.test(segText(L.segs[L.segs.length - 1])); });
      var lastL = Ls[n - 1], lastX1 = lastL.wrapLim != null ? lastL.x1 + RR - lastL.wrapLim : lastL.x1;
      if (!hasSpaces || lastX1 > Math.max.apply(null, x1s) + 1) return;
      if ((nonLast.length >= 2 && spread <= 1.2) || (nonLast.length === 1 && Math.abs(x1s[0] - RR) <= 1.2)) { P.jc = 'both'; return; }
      // baris yang direnggangkan: lebih lebar dari lebar alaminya dibanding baris terakhir
      if (stretchGain(P) >= 0.006 && spread <= Math.max(2.5, 0.01 * (RR - RL)) && Math.max.apply(null, x1s) >= RR - 3) P.jc = 'both';
      return;
    }
    var L = Ls[0];
    if (L.segs.length > 1) return;
    var c = (L.x0 + L.x1) / 2, mid = (RL + RR) / 2;
    if (Math.abs(c - mid) <= 2 && L.x0 > RL + 4 && RR - L.x1 > 4) { P.jc = 'center'; P.cx = c; return; }
    if (Math.abs(L.x1 - RR) <= 1.6 && L.x0 > RL + 0.3 * (RR - RL)) { P.jc = 'right'; return; }
  }

  // Tab: posisi dan jenis (kiri/tengah/kanan) dianalisis per kelompok baris berkolom sama.
  function tabStops(paras, RL, RR) {
    var runs = [], cur = null;
    paras.forEach(function (P) {
      var L = P.lines[0];
      var k = L.segs.length;
      if (P.lines.length === 1 && k >= 2) {
        if (cur && cur.k === k && L.y - cur.last.lines[0].y < 4 * L.size) { cur.list.push(P); cur.last = P; }
        else { cur = { k: k, list: [P], last: P }; runs.push(cur); }
      } else cur = null;
    });
    runs.forEach(function (run) {
      var kinds = [];
      for (var j = 0; j < run.k; j++) {
        var segs = run.list.map(function (P) { return P.lines[0].segs[j]; });
        var x0s = segs.map(function (s) { return s.x0; }), x1s = segs.map(function (s) { return s.x1; }), cs = segs.map(function (s) { return (s.x0 + s.x1) / 2; });
        var sp = function (a) { return Math.max.apply(null, a) - Math.min.apply(null, a); };
        var kind = 'left';
        if (run.list.length >= 2) {
          if (sp(x0s) <= 1.5) kind = 'left';
          else if (sp(x1s) <= 1.5) kind = 'right';
          else if (sp(cs) <= 2.2) kind = 'center';
        } else if (j === run.k - 1 && Math.abs(x1s[0] - RR) <= 1.6 && j > 0) kind = 'right';
        kinds.push({ kind: kind, pos: kind === 'left' ? median(x0s) : kind === 'right' ? median(x1s) : median(cs) });
      }
      run.list.forEach(function (P) {
        P.tabCols = kinds;
        P.jc = 'left';
      });
    });
  }

  function lineSpacingDefault(L) {
    var it = L.items[0];
    return Math.max(1.15, (it.f.asc + it.f.desc)) * L.size;
  }

  // Menentukan inden, batas bungkus, dan tab paragraf (pt, relatif terhadap RL).
  function geometry(P, RL, RR, PW) {
    var Ls = P.lines, n = Ls.length, F = Ls[0];
    P.tabs = [];
    P.lead = false;
    var pageRight = PW;
    if (P.tabCols) {
      // baris bertab tunggal
      var cols = P.tabCols;
      if (cols[0].kind === 'left') { P.indL = F.segs[0].x0 - RL; P.first = 0; }
      else { P.indL = Math.min(0, F.segs[0].x0 - RL); P.first = 0; P.lead = true; P.tabs.push({ t: cols[0].kind, pos: cols[0].pos - RL }); }
      for (var j = 1; j < cols.length; j++) P.tabs.push({ t: cols[j].kind, pos: cols[j].pos - RL });
      var maxX = Math.max(F.x1, cols[cols.length - 1].kind === 'right' ? cols[cols.length - 1].pos : 0);
      P.indR = Math.min(0, RR - (maxX + 6));
      if (RR - P.indR > pageRight - 2) P.indR = RR - (pageRight - 2);
      return;
    }
    if (F.segs.length > 1) {
      // label / daftar: baris pertama bertab, baris berikutnya rata dengan potongan terakhir
      var last = F.segs[F.segs.length - 1];
      var cont = n >= 2 ? Ls[1].x0 : last.x0;
      P.indL = cont - RL;
      P.first = F.segs[0].x0 - cont;
      for (var k = 1; k < F.segs.length; k++) P.tabs.push({ t: 'left', pos: F.segs[k].x0 - RL });
    } else {
      var cont2 = n >= 2 ? Ls[1].x0 : F.x0;
      P.indL = cont2 - RL;
      P.first = F.x0 - cont2;
    }
    var space = 0.25 * F.size;
    if (P.jc === 'center') {
      var cx = P.cx != null ? P.cx : (F.x0 + F.x1) / 2;
      var maxW = Math.max.apply(null, Ls.map(function (L) { return L.x1 - L.x0; }));
      var half = Math.min(cx - RL, RR - cx);
      if (n >= 2) {
        var lim = Infinity;
        for (var i = 0; i < n - 1; i++) lim = Math.min(lim, (Ls[i].x1 - Ls[i].x0) + space + firstWordWidth(Ls[i + 1]));
        var want = Math.min(lim - 0.5, Math.max(maxW + 0.5, 2 * half));
        half = Math.max(maxW + 0.5, want) / 2;
      } else half = Math.max(half, (maxW + Math.min(8, 0.04 * maxW + 2)) / 2);
      half = Math.min(half, Math.min(cx, PW - cx) - 1);
      P.indL = cx - half - RL; P.indR = RR - (cx + half); P.first = 0;
      return;
    }
    if (P.jc === 'right') {
      P.indR = RR - F.x1;
      P.indL = Math.min(F.x0 - RL - 6, 0);
      P.first = 0;
      return;
    }
    if (n >= 2) {
      // baris di samping gambar (teks membungkus gambar) tidak menentukan batas bungkus paragraf
      var free = [];
      for (var i3 = 0; i3 < n - 1; i3++) if (Ls[i3].wrapLim == null) free.push(i3);
      var B;
      if (!free.length) B = Math.max(RR, Ls[n - 1].wrapLim == null ? Ls[n - 1].x1 + 0.3 : RR);
      else {
        var maxX1 = Math.max.apply(null, free.map(function (i) { return Ls[i].x1; }));
        if (P.jc === 'both') B = maxX1;
        else {
          var minNext = Infinity;
          free.forEach(function (i) { minNext = Math.min(minNext, Ls[i].x1 + space + firstWordWidth(Ls[i + 1])); });
          B = minNext > maxX1 + 1 ? Math.min(Math.max(maxX1 + 0.5, RR), minNext - 0.5) : maxX1 + 0.3;
          if (Ls[n - 1].wrapLim == null && B < Ls[n - 1].x1 + 0.3) B = Ls[n - 1].x1 + 0.3;
        }
      }
      P.indR = RR - B;
    } else if (F.wrapLim != null) {
      P.indR = 0;
    } else {
      var lineEnd = F.x1, slack = Math.min(10, 0.05 * (F.x1 - F.x0) + 3);
      var B2 = Math.max(RR, lineEnd + slack);
      if (B2 > pageRight - 2) B2 = Math.max(lineEnd + 0.5, pageRight - 2);
      P.indR = RR - B2;
    }
  }

  // Tata letak isi sel tabel.
  function layoutTable(T, PW) {
    var pads = [];
    T.cells.forEach(function (c) {
      if (!c.items.length) return;
      var x0 = Math.min.apply(null, c.items.map(function (i) { return i.x0; }));
      pads.push(x0 - T.xs[c.c0]);
    });
    var padL = pads.length ? clamp(Math.min.apply(null, pads), 0, 7.2) : 5.4;
    T.padL = padL; T.padR = padL;
    T.cells.forEach(function (c) {
      var RL = T.xs[c.c0] + padL, RR = T.xs[c.c1 + 1] - padL;
      if (RR - RL < 4) { RL = T.xs[c.c0]; RR = T.xs[c.c1 + 1]; }
      var lines = buildLines(c.items);
      refineSegments(lines, RR);
      var paras = groupParas(lines, RL, RR);
      finishParas(paras, RL, RR, PW);
      c.paras = paras;
      c.RL = RL; c.RR = RR;
    });
  }

  // ============================ penulis DOCX ============================
  function tw(v) { return Math.round(v * 20); }
  function emu(v) { return Math.round(v * 12700); }

  function runXml(r, ctx) {
    var pr = '';
    if (r.font && r.font !== ctx.defFont) pr += '<w:rFonts w:ascii="' + xmlAttr(r.font) + '" w:hAnsi="' + xmlAttr(r.font) + '" w:cs="' + xmlAttr(r.font) + '" w:eastAsia="' + xmlAttr(r.font) + '"/>';
    if (r.b) pr += '<w:b/><w:bCs/>';
    if (r.i) pr += '<w:i/><w:iCs/>';
    if (r.strike) pr += '<w:strike/>';
    if (r.col && r.col !== '000000') pr += '<w:color w:val="' + r.col + '"/>';
    if (r.cs) pr += '<w:spacing w:val="' + Math.round(r.cs * 20 * ctx.k) + '"/>';
    if (r.scale && Math.abs(r.scale - 100) >= 3) pr += '<w:w w:val="' + clamp(Math.round(r.scale), 1, 600) + '"/>';
    if (r.pos) pr += '<w:position w:val="' + r.pos + '"/>';
    if (r.sz && r.sz !== ctx.defSz) pr += '<w:sz w:val="' + r.sz + '"/><w:szCs w:val="' + r.sz + '"/>';
    if (r.u) pr += '<w:u w:val="single"/>';
    var rp = pr ? '<w:rPr>' + pr + '</w:rPr>' : '';
    if (r.tab) return '<w:r>' + rp + '<w:tab/></w:r>';
    return '<w:r>' + rp + '<w:t xml:space="preserve">' + xmlText(r.text) + '</w:t></w:r>';
  }

  // Memecah potongan teks menurut garis bawah, coret, dan warna per huruf.
  function pieces(it) {
    var str = it.str, n = str.length;
    var multiCol = Object.keys(it.cols).length > 1 && it.gl.length >= 2;
    if (!it.u.length && !it.s.length && !multiCol) return [{ text: str, u: false, s: false, col: null }];
    var w = it.x1 - it.x0 || 1, le = new Array(n + 1);
    for (var k = 0; k <= n; k++) le[k] = it.x0 + w * frac(str, k, it.f);
    var U = new Array(n).fill(false), X = new Array(n).fill(false), C = new Array(n).fill(null);
    function mark(ranges, arr) {
      ranges.forEach(function (rg) {
        for (var k = 0; k < n; k++) { var cx = (le[k] + le[k + 1]) / 2; if (cx >= rg[0] - 0.3 && cx <= rg[1] + 0.3) arr[k] = true; }
      });
    }
    mark(it.u, U); mark(it.s, X);
    if (multiCol) {
      var gs = [];
      for (var q = 0; q < it.gl.length; q += 2) gs.push([it.gl[q], it.gl[q + 1]]);
      gs.sort(function (a, b) { return a[0] - b[0]; });
      var j = 0, last = null;
      for (var k2 = 0; k2 < n; k2++) {
        if (/\s/.test(str[k2])) { C[k2] = last; continue; }
        while (j + 1 < gs.length && Math.abs(gs[j + 1][0] - le[k2]) <= Math.abs(gs[j][0] - le[k2])) j++;
        C[k2] = last = gs[j][1];
      }
      for (var k3 = 0; k3 < n && C[k3] == null; k3++) C[k3] = gs[0][1];
    }
    var out = [], cur = null;
    for (var k4 = 0; k4 < n; k4++) {
      var key = (U[k4] ? 'u' : '') + (X[k4] ? 's' : '') + '|' + (C[k4] || '');
      if (!cur || cur.key !== key) { cur = { key: key, text: '', u: U[k4], s: X[k4], col: C[k4] }; out.push(cur); }
      cur.text += str[k4];
    }
    return out;
  }
  function lineRuns(L, ctx, segFrom) {
    var runs = [];
    var segs = L.segs;
    segs.forEach(function (sg, si) {
      if (si > 0 || segFrom) runs.push({ tab: true });
      var prev = null;
      sg.items.forEach(function (it) {
        var gap = prev ? it.x0 - prev.x1 : 0;
        var last = runs.length ? runs[runs.length - 1] : null;
        if (prev && gap > 0.12 * Math.max(it.size, prev.size) && last && !last.tab && !/\s$/.test(last.text) && !/^\s/.test(it.str)) runs.push(Object.assign({}, last, { text: ' ', u: last.u && it.u.length > 0, strike: false }));
        var f = it.f, sz = Math.round(it.size * 2);
        var font = f.family;
        if (SYMBOL_FAMILIES.test(font) && !/[-]/.test(it.str)) font = null;
        var rise = Math.round((L.y - it.y) * 2);
        pieces(it).forEach(function (pc) {
          runs.push({
            text: pc.text, font: font || ctx.defFont, b: f.bold, i: f.italic, sz: sz, col: pc.col ? hex6(parseColor(pc.col) || it.color) : it.color ? hex6(it.color) : null,
            u: pc.u, strike: pc.s, pos: Math.abs(rise) >= 1 ? rise : 0, scale: it.hs * 100, cs: it.cs || 0,
          });
        });
        prev = it;
      });
    });
    // trim spasi di awal/akhir baris
    if (runs.length && !runs[0].tab) runs[0].text = runs[0].text.replace(/^\s+/, '');
    var lr = runs[runs.length - 1];
    if (lr && !lr.tab) lr.text = lr.text.replace(/\s+$/, '');
    return runs.filter(function (r) { return r.tab || r.text; });
  }
  function mergeRuns(runs) {
    var out = [];
    runs.forEach(function (r) {
      var p = out[out.length - 1];
      if (p && !p.tab && !r.tab && p.font === r.font && p.b === r.b && p.i === r.i && p.sz === r.sz && p.col === r.col && p.u === r.u && p.strike === r.strike && p.pos === r.pos && Math.abs((p.scale || 100) - (r.scale || 100)) < 3 && Math.abs((p.cs || 0) - (r.cs || 0)) < 0.03) p.text += r.text;
      else out.push(Object.assign({}, r));
    });
    return out;
  }
  function paraRuns(P, ctx) {
    var runs = [];
    P.lines.forEach(function (L, li) {
      var lr = lineRuns(L, ctx, li === 0 && P.lead);
      if (li > 0 && lr.length) {
        var prevRun = runs[runs.length - 1];
        var pt = prevRun && !prevRun.tab ? prevRun.text : '';
        if (pt && !/-$/.test(pt) && !/\s$/.test(pt)) runs.push(Object.assign({}, prevRun, { text: ' ', u: false, strike: false }));
      }
      runs = runs.concat(lr);
    });
    return mergeRuns(runs);
  }
  function paraText(P) {
    return P.lines.map(function (L, li) { return (li === 0 && P.lead ? '\t' : '') + lineText(L); }).join(' ');
  }

  // Paragraf -> XML. vctx: {prevBottom, top} dalam pt; mengembalikan {xml, bottom}.
  function paraXml(P, ctx, prevBottom, prevPara, extra, maxBottom) {
    var Ls = P.lines, n = Ls.length, F = Ls[0];
    var Lh;
    if (n >= 2) Lh = median(Ls.slice(1).map(function (L, i) { return L.y - Ls[i].y; }));
    else {
      Lh = lineSpacingDefault(F);
      if (prevPara) {
        var d = F.y - prevPara.lines[prevPara.lines.length - 1].y;
        if (d > 0 && d <= 1.6 * F.size) Lh = clamp(d, 0.86 * F.size, 1.6 * F.size);
      }
    }
    var top = F.y - 0.8 * Lh;
    var before = top - prevBottom;
    if (before < 0) {
      if (n === 1) { var L2 = (F.y - prevBottom) / 0.8; if (L2 >= 0.7 * F.size) Lh = L2; }
      before = 0;
    }
    // tepi bawah sebenarnya di Word (paragraf bisa turun bila jarak atasnya terpotong ke 0)
    var bottom = prevBottom + before + n * Lh;
    if (maxBottom != null && n === 1 && bottom > maxBottom) {
      // isi sel harus muat di tinggi baris aslinya: kecilkan tinggi baris paragraf terakhir
      Lh = Math.max(0.75 * F.size, Lh - 5 * (bottom - maxBottom));
      before = Math.max(0, F.y - 0.8 * Lh - prevBottom);
      bottom = prevBottom + before + Lh;
    }
    var k = ctx.k;
    var ppr = '';
    if (P.tabs && P.tabs.length) {
      ppr += '<w:tabs>' + P.tabs.map(function (t) { return '<w:tab w:val="' + t.t + '" w:pos="' + tw(t.pos * k) + '"/>'; }).join('') + '</w:tabs>';
    }
    ppr += '<w:spacing w:before="' + Math.max(0, tw(before * k)) + '" w:after="0" w:line="' + Math.max(12, tw(Lh * k)) + '" w:lineRule="exact"/>';
    var ind = '<w:ind w:left="' + tw((P.indL || 0) * k) + '" w:right="' + tw((P.indR || 0) * k) + '"';
    var first = P.first || 0;
    if (first > 0.3) ind += ' w:firstLine="' + tw(first * k) + '"';
    else if (first < -0.3) ind += ' w:hanging="' + tw(-first * k) + '"';
    ppr += ind + '/>';
    ppr += '<w:jc w:val="' + (P.jc === 'both' ? 'both' : P.jc === 'center' ? 'center' : P.jc === 'right' ? 'right' : 'left') + '"/>';
    ppr += '<w:rPr><w:sz w:val="' + Math.round(F.size * 2 * k) + '"/><w:szCs w:val="' + Math.round(F.size * 2 * k) + '"/></w:rPr>';
    if (extra) ppr += extra;
    var runs = paraRuns(P, ctx).map(function (r) {
      if (k !== 1) { r = Object.assign({}, r); if (r.sz) r.sz = Math.max(2, Math.round(r.sz * k)); if (r.pos) r.pos = Math.round(r.pos * k); }
      return runXml(r, ctx);
    }).join('');
    ctx.text.push(paraText(P));
    return { xml: '<w:p><w:pPr>' + ppr + '</w:pPr>' + runs + '</w:p>', bottom: bottom };
  }
  function spacerXml(h, ctx, extra) {
    return '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="' + Math.max(12, tw(h * ctx.k)) + '" w:lineRule="exact"/><w:rPr><w:sz w:val="2"/><w:szCs w:val="2"/></w:rPr>' + (extra || '') + '</w:pPr></w:p>';
  }
  function borderXml(tag, l, k) {
    if (!l) return '<w:' + tag + ' w:val="nil"/>';
    var t = l.dbl ? Math.min(l.parts[0].t, l.parts[1].t) : l.t;
    var sz = clamp(Math.round(t * 8 * k), 2, 96);
    return '<w:' + tag + ' w:val="' + (l.dbl ? 'double' : 'single') + '" w:sz="' + sz + '" w:space="0" w:color="' + (l.col ? hex6(l.col) : '000000') + '"/>';
  }
  function tableXml(T, ctx, RL) {
    var k = ctx.k, xs = T.xs, ys = T.ys, nR = ys.length - 1, nC = xs.length - 1;
    var width = xs[nC] - xs[0];
    // Word < 2013 (mode 14) mengukur inden tabel sampai teks sel pertama, bukan sampai garisnya.
    var ind = xs[0] - RL + (ctx.compat < 15 ? T.padL : 0);
    var x = '<w:tbl><w:tblPr><w:tblW w:w="' + tw(width * k) + '" w:type="dxa"/><w:tblInd w:w="' + tw(ind * k) + '" w:type="dxa"/>';
    x += '<w:tblBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/><w:insideH w:val="nil"/><w:insideV w:val="nil"/></w:tblBorders>';
    x += '<w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="' + tw(T.padL * k) + '" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="' + tw(T.padR * k) + '" w:type="dxa"/></w:tblCellMar><w:tblLook w:val="0000" w:firstRow="0" w:lastRow="0" w:firstColumn="0" w:lastColumn="0" w:noHBand="1" w:noVBand="1"/></w:tblPr>';
    x += '<w:tblGrid>';
    for (var c = 0; c < nC; c++) x += '<w:gridCol w:w="' + tw((xs[c + 1] - xs[c]) * k) + '"/>';
    x += '</w:tblGrid>';
    var textRows = [];
    for (var r = 0; r < nR; r++) {
      x += '<w:tr><w:trPr><w:trHeight w:val="' + Math.max(1, tw((ys[r + 1] - ys[r]) * k)) + '" w:hRule="atLeast"/></w:trPr>';
      var rowText = [];
      var cc = 0;
      while (cc < nC) {
        var cell = T.all[T.own[r][cc]];
        var span = cell.c1 - cell.c0 + 1;
        var w = xs[cell.c1 + 1] - xs[cell.c0];
        var restart = cell.r0 === r, merged = cell.r1 > cell.r0;
        var tcPr = '<w:tcW w:w="' + tw(w * k) + '" w:type="dxa"/>';
        if (span > 1) tcPr += '<w:gridSpan w:val="' + span + '"/>';
        if (merged) tcPr += restart ? '<w:vMerge w:val="restart"/>' : '<w:vMerge/>';
        var topL = null, botL = null, okT = true, okB = true;
        for (var q = cell.c0; q <= cell.c1; q++) {
          if (!T.hE[r][q]) okT = false; else topL = topL || T.hE[r][q];
          if (!T.hE[r + 1][q]) okB = false; else botL = botL || T.hE[r + 1][q];
        }
        var bTop = r === cell.r0 && okT ? topL : null, bBot = r === cell.r1 && okB ? botL : null;
        tcPr += '<w:tcBorders>' + borderXml('top', bTop, k) + borderXml('left', T.vE[r][cell.c0], k) + borderXml('bottom', bBot, k) + borderXml('right', T.vE[r][cell.c1 + 1], k) + '</w:tcBorders>';
        if (cell.shade) tcPr += '<w:shd w:val="clear" w:color="auto" w:fill="' + hex6(cell.shade) + '"/>';
        tcPr += '<w:vAlign w:val="top"/>';
        var body = '';
        if (restart && cell.paras && cell.paras.length) {
          var tTop = 0, tBot = 0;
          for (var q2 = cell.c0; q2 <= cell.c1; q2++) {
            if (T.hE[cell.r0][q2]) tTop = Math.max(tTop, T.hE[cell.r0][q2].t);
            if (T.hE[cell.r1 + 1][q2]) tBot = Math.max(tBot, T.hE[cell.r1 + 1][q2].t);
          }
          var pb = ys[cell.r0] + tTop, pp = null, saveText = ctx.text, lim = ys[cell.r1 + 1] - tBot - 0.1;
          ctx.text = [];
          cell.paras.forEach(function (P, pi) { var o = paraXml(P, ctx, pb, pp, null, pi === cell.paras.length - 1 ? lim : null); body += o.xml; pb = o.bottom; pp = P; });
          rowText.push(ctx.text.join(' '));
          ctx.text = saveText;
        } else {
          var h = Math.min(ys[cell.r1 + 1] - ys[cell.r0] - 0.5, ctx.defSz / 2 * 1.15);
          body = spacerXml(Math.max(1, h), ctx);
          if (restart) rowText.push('');
        }
        x += '<w:tc><w:tcPr>' + tcPr + '</w:tcPr>' + body + '</w:tc>';
        cc = cell.c1 + 1;
      }
      x += '</w:tr>';
      textRows.push(rowText.join('\t'));
    }
    x += '</w:tbl>';
    ctx.text.push(textRows.join('\n'));
    return x;
  }
  function anchorXml(im, ctx) {
    var k = ctx.k, id = ctx.nextId++;
    var cx = emu(im.w * k), cy = emu(im.h * k);
    var wrap = im.wrap, wrapXml = wrap ? '<wp:wrapSquare wrapText="bothSides"/>' : '<wp:wrapNone/>';
    return '<w:r><w:drawing><wp:anchor distT="0" distB="' + (wrap ? emu(wrap.distB * k) : 0) + '" distL="' + (wrap ? emu(wrap.dist * k) : 0) + '" distR="0" simplePos="0" relativeHeight="' + (251658240 + id) + '" behindDoc="' + (wrap ? 0 : 1) + '" locked="0" layoutInCell="1" allowOverlap="1">' +
      '<wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>' + emu(im.x * k) + '</wp:posOffset></wp:positionH>' +
      '<wp:positionV relativeFrom="page"><wp:posOffset>' + emu(im.y * k) + '</wp:posOffset></wp:positionV>' +
      '<wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:effectExtent l="0" t="0" r="0" b="0"/>' + wrapXml +
      '<wp:docPr id="' + id + '" name="Gambar ' + id + '"/><wp:cNvGraphicFramePr/>' +
      '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
      '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="' + id + '" name="gambar' + id + '.' + im.ext + '"/><pic:cNvPicPr/></pic:nvPicPr>' +
      '<pic:blipFill><a:blip r:embed="' + im.rid + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>' +
      '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic>' +
      '</a:graphicData></a:graphic></wp:anchor></w:drawing></w:r>';
  }
  function sectXml(M, ctx, mar) {
    var k = ctx.k;
    var w = tw(M.W * k), h = tw(M.H * k);
    return '<w:sectPr><w:type w:val="nextPage"/><w:pgSz w:w="' + w + '" w:h="' + h + '"' + (M.W > M.H ? ' w:orient="landscape"' : '') + '/>' +
      '<w:pgMar w:top="' + tw(mar.t * k) + '" w:right="' + tw(mar.r * k) + '" w:bottom="' + tw(mar.b * k) + '" w:left="' + tw(mar.l * k) + '" w:header="0" w:footer="0" w:gutter="0"/><w:cols w:space="720"/></w:sectPr>';
  }

  function pageXml(M, ctx, isLast) {
    // batas ukuran halaman Word: 22 inci (1584 pt)
    ctx.k = Math.min(1, 1584 / Math.max(M.W, M.H));
    var hasImg = M.images.length > 0;
    var anchorH = hasImg ? 1 : 0;
    var first = M.blocks[0];
    var topOf = function (b) {
      if (b.type === 't') return b.T.bb[1];
      var P = b.P, F = P.lines[0], Lh = P.lines.length >= 2 ? P.lines[1].y - F.y : lineSpacingDefault(F);
      return F.y - 0.8 * Lh;
    };
    var top = first ? Math.max(0, topOf(first) - anchorH - 0.2) : 36;
    var mar = { t: top, l: clamp(M.RL, 0, M.W - 72), r: clamp(M.W - M.RR, 0, M.W - 72), b: 0 };
    if (mar.l + mar.r > M.W - 36) { mar.l = Math.min(mar.l, 18); mar.r = Math.min(mar.r, 18); }
    var RL = mar.l;
    var out = [];
    if (hasImg) {
      var anchors = M.images.map(function (im) { return anchorXml(im, ctx); }).join('');
      out.push('<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="' + tw(anchorH * ctx.k) + '" w:lineRule="exact"/><w:rPr><w:sz w:val="2"/><w:szCs w:val="2"/></w:rPr></w:pPr>' + anchors + '</w:p>');
    }
    var prevBottom = top + anchorH, prevPara = null, prevType = null, lastBottom = prevBottom;
    var xmlBlocks = [];
    M.blocks.forEach(function (b) {
      if (b.type === 'p') {
        shiftPara(b.P, M.RL - RL);
        var o = paraXml(b.P, ctx, prevBottom, prevType === 'p' ? prevPara : null);
        xmlBlocks.push({ type: 'p', xml: o.xml, P: b.P, prevBottom: prevBottom, prevPara: prevType === 'p' ? prevPara : null });
        prevBottom = o.bottom; prevPara = b.P; prevType = 'p';
      } else {
        var T = b.T, gap = T.bb[1] - prevBottom;
        if (prevType === 't' || gap >= 0.8) {
          var g = Math.max(1, gap);
          xmlBlocks.push({ type: 's', xml: spacerXml(g, ctx) });
        }
        xmlBlocks.push({ type: 't', xml: tableXml(T, ctx, RL) });
        prevBottom = Math.max(T.bb[3], prevBottom + (prevType === 't' || gap >= 0.8 ? Math.max(1, gap) : 0) + (T.bb[3] - T.bb[1]));
        prevType = 't'; prevPara = null;
      }
      lastBottom = prevBottom;
    });
    mar.b = clamp(M.H - lastBottom - 3 - 30, 0, 72);
    var sect = sectXml(M, ctx, mar);
    xmlBlocks.forEach(function (b) { out.push(b.xml); });
    var lastB = xmlBlocks[xmlBlocks.length - 1];
    if (isLast) {
      if (!lastB || lastB.type !== 'p') out.push(spacerXml(1, ctx));
      out.push(sect.replace('<w:type w:val="nextPage"/>', '<w:type w:val="nextPage"/>'));
      return out.join('');
    }
    if (lastB && lastB.type === 'p') {
      // sisipkan sectPr ke paragraf terakhir halaman
      out[out.length - 1] = lastB.xml.replace('</w:pPr>', sect + '</w:pPr>');
    } else out.push(spacerXml(1, ctx, sect));
    return out.join('');
  }
  function shiftPara(P, dx) { if (!dx || P.shifted) return; P.shifted = true; P.indL += dx; if (P.tabs) P.tabs.forEach(function (t) { t.pos += dx; }); }

  // Jarak antarhuruf (judul yang direnggangkan/dirapatkan): dibandingkan dengan lebar alami huruf.
  // Hanya dipakai bila ukuran huruf di perangkat cocok dengan PDF (rasio rata-rata mendekati 1).
  function charSpacing(models) {
    var groups = {};
    function visit(P) {
      P.lines.forEach(function (L, li) {
        if (P.jc === 'both' && li < P.lines.length - 1) return;
        L.segs.forEach(function (sg) {
          sg.items.forEach(function (it) {
            var s = it.str.trim();
            if (s.length < 2) return;
            var nat = measure(it.str, it.f) * it.size * (it.hs || 1) / 100;
            if (!(nat > 0)) return;
            var g = groups[it.f.family] || (groups[it.f.family] = { r: [], its: [] });
            g.r.push(it.w / nat);
            g.its.push([it, nat]);
          });
        });
      });
    }
    models.forEach(function (M) {
      M.blocks.forEach(function (b) {
        if (b.type === 'p') visit(b.P);
        else b.T.cells.forEach(function (c) { (c.paras || []).forEach(visit); });
      });
    });
    Object.keys(groups).forEach(function (fam) {
      var g = groups[fam];
      if (g.r.length < 3) return;
      var med = median(g.r);
      if (med < 0.985 || med > 1.015) return;
      g.its.forEach(function (x) {
        var it = x[0], n = Array.from(it.str).length;
        var cs = (it.w - x[1]) / n;
        var dev = Math.abs(it.w / x[1] - 1);
        if (((dev >= 0.02 && Math.abs(cs) >= 0.06) || (dev >= 0.012 && Math.abs(cs) >= 0.18)) && Math.abs(cs) <= 0.35 * it.size) it.cs = cs;
      });
    });
  }

  async function writeDocx(models, meta) {
    var JSZip = await A.lib('jszip'), z = new JSZip();
    // huruf & ukuran paling umum sebagai bawaan dokumen
    var fc = {}, sc = {};
    models.forEach(function (M) {
      function walk(P) { P.lines.forEach(function (L) { L.items.forEach(function (it) { var n = it.str.length; fc[it.f.family] = (fc[it.f.family] || 0) + n; var s = Math.round(it.size * 2); sc[s] = (sc[s] || 0) + n; }); }); }
      M.blocks.forEach(function (b) {
        if (b.type === 'p') walk(b.P);
        else b.T.cells.forEach(function (c) { (c.paras || []).forEach(walk); });
      });
    });
    var defFont = 'Calibri', defSz = 22, bn = 0;
    Object.keys(fc).forEach(function (f) { if (fc[f] > bn) { bn = fc[f]; defFont = f; } });
    bn = 0;
    Object.keys(sc).forEach(function (s) { if (sc[s] > bn) { bn = sc[s]; defSz = +s; } });
    charSpacing(models);
    var ctx = { defFont: defFont, defSz: defSz, nextId: 1, text: [], k: 1, compat: meta.compat || 15 };
    var rels = [], media = 0, body = '', pageTexts = [];
    models.forEach(function (M, i) {
      M.images.forEach(function (im) {
        media++;
        im.rid = 'rIdImg' + media;
        var name = 'image' + media + '.' + (im.ext === 'jpeg' ? 'jpeg' : 'png');
        z.file('word/media/' + name, im.blob);
        rels.push('<Relationship Id="' + im.rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/' + name + '"/>');
      });
      ctx.text = [];
      body += pageXml(M, ctx, i === models.length - 1);
      pageTexts.push(ctx.text.join('\n'));
    });
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    var W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
    z.file('[Content_Types].xml', X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>' +
      '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>');
    z.file('_rels/.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>');
    z.file('word/_rels/document.xml.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>' + rels.join('') + '</Relationships>');
    var fa = xmlAttr(defFont);
    z.file('word/styles.xml', X + '<w:styles xmlns:w="' + W + '"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="' + fa + '" w:hAnsi="' + fa + '" w:eastAsia="' + fa + '" w:cs="' + fa + '"/><w:sz w:val="' + defSz + '"/><w:szCs w:val="' + defSz + '"/><w:lang w:val="id-ID" w:eastAsia="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:widowControl w:val="0"/><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
      '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style><w:style w:type="character" w:default="1" w:styleId="DefaultParagraphFont"><w:name w:val="Default Paragraph Font"/><w:uiPriority w:val="1"/><w:semiHidden/></w:style>' +
      '<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style></w:styles>');
    z.file('word/settings.xml', X + '<w:settings xmlns:w="' + W + '"><w:zoom w:percent="100"/><w:defaultTabStop w:val="720"/><w:characterSpacingControl w:val="doNotCompress"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="' + (meta.compat || 15) + '"/></w:compat></w:settings>');
    var now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
    z.file('docProps/core.xml', X + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>' + xmlText(meta.title || '') + '</dc:title><dc:creator>Alatku</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">' + now + '</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">' + now + '</dcterms:modified></cp:coreProperties>');
    z.file('docProps/app.xml', X + '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Alatku PDF ke Word</Application></Properties>');
    z.file('word/document.xml', X + '<w:document xmlns:w="' + W + '" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>' + body + '</w:body></w:document>');
    var blob = await z.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 }, mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    return { blob: blob, text: pageTexts.join('\n\n'), font: defFont };
  }

  // ============================ API ============================
  // doc: dokumen PDF.js yang sudah dibuka (dengan fontExtraProperties).
  async function convert(doc, opts) {
    opts = opts || {};
    var fonts = {};
    var env = {
      maxPx: opts.maxPx || 12e6,
      font: function (page, name, st) {
        if (fonts[name]) return fonts[name];
        var fo = null;
        try { fo = page.commonObjs.get(name); } catch (e) { fo = null; }
        var generic = (st && st.fontFamily) || (fo && fo.fallbackName) || 'sans-serif';
        var p = parseFontName(fo && fo.name, generic);
        var asc = st && st.ascent ? st.ascent : (fo && fo.ascent) || 0.86;
        var desc = st && st.descent ? -st.descent : (fo && fo.descent ? -fo.descent : 0.22);
        if (!(asc > 0.4 && asc < 1.6)) asc = 0.86;
        if (!(desc > 0.05 && desc < 0.7)) desc = 0.22;
        var info = { family: p.family, bold: p.bold || !!(fo && (fo.bold || fo.black)), italic: p.italic || !!(fo && fo.italic), asc: asc, desc: desc, serif: generic === 'serif' || !!(fo && fo.isSerifFont), mono: generic === 'monospace' || !!(fo && fo.isMonospace) };
        fonts[name] = info;
        return info;
      },
    };
    var models = [], stats = { pages: doc.numPages, tables: 0, images: 0, scan: 0, ocr: 0, rotated: 0, failed: 0 };
    for (var i = 1; i <= doc.numPages; i++) {
      if (opts.onProgress) opts.onProgress(i, doc.numPages);
      var page = await doc.getPage(i), M;
      try {
        M = await analyzePage(page, env);
      } catch (e) {
        if (opts.debug) throw e;
        M = await fallbackPage(page);
        stats.failed++;
      }
      page.cleanup();
      if (opts.debug && opts.dump) {
        M.blocks.forEach(function (b) {
          if (b.type === 'p') { var P = b.P; console.log('[dbg] p' + i + ' ' + P.jc + ' n=' + P.lines.length + ' indL=' + (P.indL || 0).toFixed(1) + ' indR=' + (P.indR || 0).toFixed(1) + ' first=' + (P.first || 0).toFixed(1) + ' segs=' + P.lines.map(function (L) { return L.segs.length; }).join(',') + ' x0=' + P.lines.map(function (L) { return L.x0.toFixed(1); }).join(',') + ' x1=' + P.lines.map(function (L) { return L.x1.toFixed(1); }).join(',') + ' | ' + lineText(P.lines[0]).slice(0, 50)); }
          else {
            console.log('[dbg] tbl ' + b.T.xs.length + 'x' + b.T.ys.length + ' xs=' + b.T.xs.map(function (v) { return v.toFixed(1); }).join(',') + ' ys=' + b.T.ys.map(function (v) { return v.toFixed(1); }).join(',') + ' hE=' + b.T.hE.map(function (r) { return r.map(function (e) { return e ? (e.t.toFixed(2)) : '-'; }).join(' '); }).join(' | '));
            b.T.cells.forEach(function (c, ci) { (c.paras || []).forEach(function (P) { console.log('[dbg]   c' + ci + ' ' + P.jc + ' n=' + P.lines.length + ' indL=' + (P.indL || 0).toFixed(1) + ' indR=' + (P.indR || 0).toFixed(1) + ' RL=' + c.RL.toFixed(1) + ' RR=' + c.RR.toFixed(1) + ' x1=' + P.lines.map(function (L) { return L.x1.toFixed(1); }).join(',') + ' | ' + lineText(P.lines[0]).slice(0, 40)); }); });
          }
        });
        console.log('[dbg] RL=' + M.RL.toFixed(1) + ' RR=' + M.RR.toFixed(1));
      }
      M.blocks.forEach(function (b) { if (b.type === 't' && !b.T.cols) stats.tables++; });
      stats.images += M.images.length;
      if (M.notes && M.notes.scan) stats.scan++;
      if (M.notes && M.notes.ocr) stats.ocr++;
      if (M.notes && M.notes.rotated) stats.rotated++;
      models.push(M);
    }
    if (opts.modelSaja) return { models: models, stats: stats };
    if (opts.onProgress) opts.onProgress(doc.numPages + 1, doc.numPages);
    // Word 2013+ (mode 15) menyempitkan spasi pada paragraf rata kiri-kanan; aplikasi lain tidak.
    // Mode dipilih sesuai pembuat PDF agar pemenggalan baris sama dengan aslinya.
    var compat = 15;
    try {
      var md = await doc.getMetadata(), inf = (md && md.info) || {};
      var who = String(inf.Creator || '') + ' ' + String(inf.Producer || '');
      if (/libre ?office|openoffice|staroffice|neooffice|wps|kingsoft|google|skia|quartz|pages|cairo|ghostscript|tex\b|itext|tcpdf|fpdf|dompdf|wkhtml|chrom|mozilla|reportlab|pdfsharp|aspose|canva|word (2007|2010)|office (2007|2010)/i.test(who)) compat = 14;
    } catch (e) { /* abaikan */ }
    var res = await writeDocx(models, { title: opts.title, compat: compat });
    res.stats = stats;
    return res;
  }
  // Cadangan jika analisis halaman gagal: halaman utuh sebagai gambar.
  async function fallbackPage(page) {
    var vp1 = page.getViewport({ scale: 1 }), s = Math.min(2.5, Math.sqrt(8e6 / (vp1.width * vp1.height)));
    var vp = page.getViewport({ scale: s }), c = A.canvas(vp.width, vp.height);
    await page.render({ canvas: c, viewport: vp, background: '#ffffff' }).promise;
    var blob = await A.toBlob(c, 'image/jpeg', 0.9);
    c.width = c.height = 0;
    return { W: vp1.width, H: vp1.height, RL: 36, RR: vp1.width - 36, blocks: [], images: [{ x: 0, y: 0, w: vp1.width, h: vp1.height, blob: blob, ext: 'jpeg', big: true }], notes: { scan: true } };
  }

  window.AlatkuPdfWord = { convert: convert, parseFontName: parseFontName, paraText: paraText, segText: segText, hex6: hex6, capture: capture, buildLines: buildLines };
})();

/* Alatku — inti: routing, utilitas bersama, pemuat pustaka, unduhan. */
(function () {
  'use strict';
  var A = (window.Alatku = window.Alatku || {});
  var MODE = (A.mode = window.ALATKU_MODE || 'site');
  var ASSETS = (A.assets = window.ALATKU_ASSETS || 'assets/');
  A.v = window.ALATKU_V || '';
  A.cfg = window.ALATKU_CONFIG || {};
  var inits = {}, done = {};

  A.register = function (id, fn) { inits[id] = fn; };

  // ---------- DOM ----------
  A.$ = function (s, r) { return (r || document).querySelector(s); };
  A.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  A.h = function (tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (c) { if (c != null) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  };

  var ICON = {
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    dl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"/></svg>',
    rotl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4v5h5"/><path d="M4.6 9A8 8 0 1 1 6 17.3"/></svg>',
    rotr: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4v5h-5"/><path d="M19.4 9A8 8 0 1 0 18 17.3"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  };
  A.icon = ICON;
  A.iconBtn = function (name, label, disabled, onclick) {
    var b = A.h('button', { type: 'button', class: 'icon-btn', 'aria-label': label, title: label, disabled: disabled ? true : null, onclick: onclick });
    b.innerHTML = ICON[name];
    return b;
  };

  // ---------- format ----------
  A.num = function (n, d) { return Number(n).toLocaleString('id-ID', { maximumFractionDigits: d == null ? 0 : d }); };
  A.bytes = function (n) {
    if (n < 1024) return n + ' B';
    if (n < 1048576) return A.num(n / 1024, n < 10240 ? 1 : 0) + ' KB';
    return A.num(n / 1048576, 2) + ' MB';
  };
  A.baseName = function (name) { return String(name || '').replace(/\.[^.]+$/, '') || 'file'; };
  A.uniqueName = function (name, used) {
    var dot = name.lastIndexOf('.'), b = dot > 0 ? name.slice(0, dot) : name, ext = dot > 0 ? name.slice(dot) : '', n = name, i = 2;
    while (used[n.toLowerCase()]) n = b + '-' + i++ + ext;
    used[n.toLowerCase()] = 1;
    return n;
  };
  A.userError = function (m) { var e = new Error(m); e.user = true; return e; };
  A.isPdf = function (f) { return /pdf$/i.test(f.type) || /\.pdf$/i.test(f.name); };
  A.isImage = function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i.test(f.name); };

  // ---------- umpan balik ----------
  var toastT;
  // o: { teks: 'Batalkan', aksi: fungsi } menambahkan tombol di dalam pesannya
  A.toast = function (text, o) {
    var t = A.$('.toast');
    if (!t) return;
    t.textContent = text;
    if (o && o.aksi) t.appendChild(A.h('button', { type: 'button', text: o.teks || 'Batalkan', onclick: function () { t.classList.remove('show', 'aksi'); o.aksi(); } }));
    t.classList.toggle('aksi', !!(o && o.aksi));
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('show', 'aksi'); }, o && o.aksi ? 6500 : 2400);
  };
  A.msg = function (el, text, kind) {
    if (!el) return;
    if (!text) { el.hidden = true; el.textContent = ''; return; }
    el.textContent = text;
    el.className = 'msg' + (kind ? ' ' + kind : '');
    el.hidden = false;
  };
  A.progress = function (el) {
    var bar = el.querySelector('i'), lab = el.querySelector('span');
    return {
      set: function (f, text) {
        el.hidden = false;
        bar.style.width = Math.round(Math.max(0, Math.min(1, f)) * 100) + '%';
        if (text != null) lab.textContent = text;
      },
      hide: function () { el.hidden = true; bar.style.width = '0'; lab.textContent = ''; },
    };
  };
  A.busy = function (btn, on, label) {
    if (!btn) return;
    if (on) { btn.dataset.label = btn.textContent; btn.textContent = label || 'Memproses…'; btn.disabled = true; }
    else { if (btn.dataset.label) btn.textContent = btn.dataset.label; btn.disabled = false; }
  };
  A.filecard = function (el, file, extra) {
    if (!el) return;
    el.textContent = '';
    var ext = (file.name.split('.').pop() || '').slice(0, 4);
    el.appendChild(A.h('span', { class: 'fc-ic', text: ext }));
    el.appendChild(A.h('div', null, [
      A.h('div', { class: 'fc-name', text: file.name }),
      A.h('div', { class: 'fc-meta', text: A.bytes(file.size) + (extra ? ' · ' + extra : '') }),
    ]));
    el.hidden = false;
  };
  // Hasil standar: chip status, keterangan, isi tambahan, dan tombol.
  A.result = function (out, o) {
    out.textContent = '';
    var head = A.h('div', { class: 'result-head' });
    if (o.chip) head.appendChild(A.h('span', { class: 'chip ' + (o.chip.kind || 'info'), text: o.chip.text }));
    if (o.detail) head.appendChild(A.h('span', { class: 'result-detail', text: o.detail }));
    out.appendChild(head);
    (Array.isArray(o.body) ? o.body : [o.body]).forEach(function (n) { if (n) out.appendChild(n); });
    if (o.buttons && o.buttons.length) {
      out.appendChild(A.h('div', { class: 'actions' }, o.buttons.map(function (b) {
        return A.h('button', { type: 'button', class: 'btn ' + (b.ghost ? 'btn-ghost' : 'btn-primary'), text: b.label, onclick: b.onClick });
      })));
    }
    // Ajakan dukungan setelah alat berhasil dipakai (hanya di situs, jika link donasi diisi).
    if (MODE === 'site' && o.chip && o.chip.kind === 'good' && /^https:\/\/\S+$/.test(A.cfg.donateUrl || '')) {
      out.appendChild(A.h('p', { class: 'support' }, [
        'Berhasil! Alatku gratis untuk semua. Kalau alat ini membantu, ',
        A.h('a', { href: A.cfg.donateUrl, target: '_blank', rel: 'noopener', text: 'dukung lewat Saweria' }),
        '.',
      ]));
    }
    out.hidden = false;
    try { out.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } catch (e) { /* abaikan */ }
  };

  // ---------- kontrol ----------
  A.seg = function (root, name, onChange) {
    var box = root.querySelector('[data-seg="' + name + '"]');
    var first = box.querySelector('[aria-pressed="true"]') || box.querySelector('button');
    var api = { value: first.dataset.v };
    function apply() {
      A.$$('[data-when^="' + name + ':"]', root).forEach(function (el) { el.hidden = el.dataset.when !== name + ':' + api.value; });
    }
    api.set = function (v) {
      api.value = v;
      A.$$('button', box).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === v ? 'true' : 'false'); });
      apply();
      if (onChange) onChange(v);
    };
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-v]');
      if (b && b.dataset.v !== api.value) api.set(b.dataset.v);
    });
    apply();
    return api;
  };
  A.presets = function (box, input, cb) {
    if (!box || !input) return;
    function mark() { A.$$('button', box).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === String(input.value))); }); }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-v]');
      if (!b) return;
      input.value = b.dataset.v;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      if (cb) cb(b.dataset.v);
    });
    input.addEventListener('input', mark);
    mark();
  };
  A.slider = function (input, fmt) {
    var out = input.parentNode.querySelector('output');
    function upd() { if (out) out.textContent = fmt ? fmt(input.value) : input.value; }
    input.addEventListener('input', upd);
    upd();
  };

  // Kotak pilih file + seret & lepas
  A.drop = function (label, onFiles) {
    var input = label.querySelector('input[type=file]');
    input.addEventListener('change', function () {
      var fs = Array.prototype.slice.call(input.files || []);
      input.value = '';
      if (fs.length) onFiles(fs);
    });
    ['dragenter', 'dragover'].forEach(function (ev) {
      label.addEventListener(ev, function (e) { e.preventDefault(); e.stopPropagation(); label.classList.add('over'); });
    });
    ['dragleave', 'dragend'].forEach(function (ev) { label.addEventListener(ev, function () { label.classList.remove('over'); }); });
    label.addEventListener('drop', function (e) {
      e.preventDefault(); e.stopPropagation();
      label.classList.remove('over');
      var fs = Array.prototype.slice.call((e.dataTransfer && e.dataTransfer.files) || []);
      if (fs.length) onFiles(input.multiple ? fs : fs.slice(0, 1));
    });
  };
  // Cegah browser membuka file yang dilepas di luar kotak.
  window.addEventListener('dragover', function (e) { e.preventDefault(); });
  window.addEventListener('drop', function (e) { e.preventDefault(); });

  // Daftar file yang bisa diurutkan
  A.fileList = function (ol, opts) {
    opts = opts || {};
    var items = [];
    var api = { items: items };
    function render() {
      ol.textContent = '';
      items.forEach(function (it, i) {
        var li = A.h('li', { class: 'fl-item' });
        li.appendChild(A.h('span', { class: 'fl-num', 'aria-hidden': 'true' }));
        if (opts.thumbs) {
          if (!it.thumb) it.thumb = URL.createObjectURL(it.file);
          li.appendChild(A.h('img', { class: 'fl-thumb', src: it.thumb, alt: '' }));
        }
        li.appendChild(A.h('div', { class: 'fl-main' }, [
          A.h('span', { class: 'fl-name', text: it.file.name, title: it.file.name }),
          A.h('span', { class: 'fl-meta' + (it.bad ? ' bad' : ''), text: it.meta || A.bytes(it.file.size) }),
        ]));
        var btns = A.h('div', { class: 'fl-btns' });
        if (opts.reorder !== false) {
          btns.appendChild(A.iconBtn('up', 'Naikkan ' + it.file.name, i === 0, function () { swap(i, i - 1); }));
          btns.appendChild(A.iconBtn('down', 'Turunkan ' + it.file.name, i === items.length - 1, function () { swap(i, i + 1); }));
        }
        btns.appendChild(A.iconBtn('x', 'Keluarkan ' + it.file.name + ' dari daftar', false, function () {
          if (it.thumb) URL.revokeObjectURL(it.thumb);
          items.splice(i, 1);
          render();
        }));
        li.appendChild(btns);
        ol.appendChild(li);
      });
      ol.hidden = !items.length;
      if (opts.onChange) opts.onChange(items);
    }
    function swap(a, b) { var t = items[a]; items[a] = items[b]; items[b] = t; render(); }
    api.add = function (files, meta) {
      var added = files.map(function (f) { return { file: f, meta: meta || '', bad: false }; });
      Array.prototype.push.apply(items, added);
      render();
      return added;
    };
    api.clear = function () {
      items.forEach(function (it) { if (it.thumb) URL.revokeObjectURL(it.thumb); });
      items.length = 0;
      render();
    };
    api.render = render;
    return api;
  };

  // ---------- pemuat pustaka (dimuat saat dibutuhkan) ----------
  var LIBS = { pdflib: ['pdf-lib.min.js', 'PDFLib'], jszip: ['jszip.min.js', 'JSZip'], qrcode: ['qrcode.js', 'qrcode'] };
  var libs = {};
  A.url = function (f) { return new URL(ASSETS + f, document.baseURI).href; };
  A.lib = function (name) {
    if (libs[name]) return libs[name];
    var p;
    if (name === 'pdfjs') {
      p = import(A.url('pdf.min.js')).then(function (m) {
        m.GlobalWorkerOptions.workerSrc = A.url('pdf.worker.min.js');
        return m;
      });
    } else {
      var d = LIBS[name];
      p = window[d[1]] ? Promise.resolve(window[d[1]]) : new Promise(function (res, rej) {
        var s = document.createElement('script');
        s.src = A.url(d[0]);
        s.async = true;
        s.onload = function () { if (name === 'jszip' && window.JSZip && window.JSZip.defaults) window.JSZip.defaults.createFolders = false; window[d[1]] ? res(window[d[1]]) : rej(new Error('Pustaka ' + name + ' tidak termuat.')); };
        s.onerror = function () { rej(A.userError('Gagal memuat komponen alat. Periksa koneksi internet, lalu muat ulang halaman.')); };
        document.head.appendChild(s);
      });
    }
    libs[name] = p;
    p.catch(function () { delete libs[name]; });
    return p;
  };

  // skrip besar yang baru diunduh saat dibutuhkan: diunduh serentak, dijalankan berurutan. Sidiknya ditulis build di ALATKU_S supaya versi lama tidak terpakai
  var muatS = {};
  A.sidik = function (f) { return A.url(f) + '?v=' + ((window.ALATKU_S || {})[f] || A.v); };
  A.skrip = function (daftar) {
    return Promise.all(daftar.map(function (f) {
      if (muatS[f]) return muatS[f];
      if (A.$('script[src*="/' + f + '"], script[src^="' + ASSETS + f + '"]')) return (muatS[f] = Promise.resolve());
      return (muatS[f] = new Promise(function (res, rej) {
        var s = document.createElement('script');
        s.async = false; s.src = A.sidik(f);
        s.onload = function () { res(); };
        s.onerror = function () { delete muatS[f]; s.remove(); rej(A.userError('Gagal memuat komponen alat. Periksa koneksi internet, lalu coba lagi.')); };
        document.head.appendChild(s);
      }));
    })).then(function () { });
  };

  // ---------- PDF ----------
  A.pdfOptions = function () {
    var base = A.url('');
    return { standardFontDataUrl: base, wasmUrl: base, iccUrl: base, useSystemFonts: true };
  };
  // Membuka PDF dengan PDF.js; menanyakan kata sandi jika PDF terkunci.
  A.openPdf = async function (bytes, root, st) {
    var pdfjs = await A.lib('pdfjs');
    var password = st && st.password;
    for (var attempt = 0; attempt < 8; attempt++) {
      var opts = A.pdfOptions();
      opts.data = bytes.slice();
      if (password != null) opts.password = password;
      try {
        var doc = await pdfjs.getDocument(opts).promise;
        if (st) st.password = password;
        return doc;
      } catch (e) {
        if (e && e.name === 'PasswordException' && root) {
          password = await A.askPassword(root, e.code === 2);
          continue;
        }
        throw e;
      }
    }
    throw A.userError('Kata sandi salah.');
  };
  // PDF.js v6: dokumen dilepas lewat loadingTask (versi lama memakai doc.destroy()).
  A.closePdf = function (doc) {
    try {
      if (doc && doc.loadingTask && doc.loadingTask.destroy) return doc.loadingTask.destroy();
      if (doc && typeof doc.destroy === 'function') return doc.destroy();
    } catch (e) { /* abaikan */ }
    return Promise.resolve();
  };
  A.askPassword = function (root, wrong, subject) {
    return new Promise(function (res, rej) {
      var old = root.querySelector('.pwask');
      if (old) old.remove();
      var id = 'pw-' + Math.random().toString(36).slice(2, 8);
      var input = A.h('input', { type: 'password', id: id, autocomplete: 'off' });
      var form = A.h('form', { class: 'pwask' }, [
        A.h('label', { for: id, class: 'label', text: wrong ? 'Kata sandi salah. Coba lagi:' : (subject || 'PDF ini') + ' dikunci. Masukkan kata sandinya untuk membuka:' }),
        A.h('div', { class: 'btn-row' }, [
          input,
          A.h('button', { type: 'submit', class: 'btn btn-primary btn-sm', text: 'Buka' }),
          A.h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Batal', onclick: function () { form.remove(); rej(A.userError('Dibatalkan.')); } }),
        ]),
      ]);
      form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; form.remove(); res(v); });
      var anchor = root.querySelector('[data-msg]');
      anchor.parentNode.insertBefore(form, anchor);
      input.focus();
    });
  };
  A.pdfError = function (e) {
    var m = (e && e.message) || String(e || '');
    if (e && e.user) return m;
    if (e && e.name === 'PasswordException') return 'PDF ini dikunci dengan kata sandi.';
    if (/encrypted/i.test(m)) return 'PDF ini terenkripsi (dikunci), jadi belum bisa diubah dengan alat ini. Buka kuncinya dulu di aplikasi PDF, lalu coba lagi.';
    if ((e && e.name === 'InvalidPDFException') || /Invalid PDF|No PDF header|Failed to parse|is not a PDF|Invalid object ref|xref/i.test(m)) return 'File ini bukan PDF yang valid atau rusak.';
    if (/memory|allocation|too large/i.test(m)) return 'Perangkat kehabisan memori. Coba file yang lebih kecil atau tutup tab lain.';
    return 'Terjadi kesalahan: ' + m;
  };

  // ---------- gambar ----------
  function viaImg(blob) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(blob), im = new Image();
      im.onload = function () { res(im); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); };
      im.onerror = function () { URL.revokeObjectURL(u); rej(A.userError('Gambar tidak bisa dibuka. Formatnya mungkin tidak didukung browser ini.')); };
      im.src = u;
    });
  }
  // Membuka gambar dengan arah EXIF (foto HP) sudah diterapkan.
  A.loadImage = function (blob) {
    if (window.createImageBitmap) {
      return createImageBitmap(blob, { imageOrientation: 'from-image' }).catch(function () { return viaImg(blob); });
    }
    return viaImg(blob);
  };
  A.dims = function (im) { return { w: im.naturalWidth || im.videoWidth || im.width, h: im.naturalHeight || im.videoHeight || im.height }; };
  // lebar bagian dalam sebuah elemen, tanpa padding
  A.lebarIsi = function (el) { var c = getComputedStyle(el); return Math.max(0, el.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight)); };
  A.canvas = function (w, h) {
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  };
  A.toBlob = function (c, type, q) {
    return new Promise(function (res, rej) {
      c.toBlob(function (b) { b ? res(b) : rej(A.userError('Gagal membuat gambar. Ukurannya mungkin terlalu besar untuk perangkat ini.')); }, type, q);
    });
  };
  A.MAX_PX = 16e6;
  // Skala agar sisi terpanjang <= maxSide dan total piksel aman untuk HP.
  A.fit = function (w, h, maxSide, maxPx) {
    var s = 1;
    if (maxSide && Math.max(w, h) > maxSide) s = maxSide / Math.max(w, h);
    maxPx = maxPx || A.MAX_PX;
    if (w * h * s * s > maxPx) s = Math.sqrt(maxPx / (w * h));
    return { w: Math.max(1, Math.round(w * s)), h: Math.max(1, Math.round(h * s)), s: s };
  };
  // Gambar ulang dengan penurunan bertahap agar hasil kecil tetap halus.
  A.draw = function (im, w, h, bg) {
    w = Math.max(1, Math.round(w));
    h = Math.max(1, Math.round(h));
    var src = im, d = A.dims(im), sw = d.w, sh = d.h;
    while (sw / 2 >= w && sh / 2 >= h && sw > 2 && sh > 2) {
      var nw = Math.round(sw / 2), nh = Math.round(sh / 2), t = A.canvas(nw, nh), tx = t.getContext('2d');
      tx.imageSmoothingQuality = 'high';
      tx.drawImage(src, 0, 0, nw, nh);
      if (src !== im && src.width) { src.width = 0; src.height = 0; }
      src = t; sw = nw; sh = nh;
    }
    var c = A.canvas(w, h), x = c.getContext('2d');
    if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); }
    x.imageSmoothingQuality = 'high';
    x.drawImage(src, 0, 0, w, h);
    if (src !== im && src.width) { src.width = 0; src.height = 0; }
    return c;
  };

  // ---------- unduhan ----------
  A.save = async function (blob, filename) {
    filename = String(filename || 'hasil').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-').slice(0, 150);
    if (window.claude && typeof window.claude.use === 'function') {
      try {
        var d = await window.claude.use('downloads');
        if (d) {
          await d.save({ filename: filename, data: blob });
          A.toast('Disimpan: ' + filename);
          return true;
        }
      } catch (e) {
        A.toast('Unduhan tidak jadi disimpan.');
        return false;
      }
    }
    var url = URL.createObjectURL(blob);
    var a = A.h('a', { href: url, download: filename, rel: 'noopener' });
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    A.toast('Mengunduh ' + filename);
    return true;
  };
  A.zip = async function (items, level) {
    var JSZip = await A.lib('jszip'), z = new JSZip(), used = {};
    items.forEach(function (it) { z.file(A.uniqueName(it.name, used), it.blob); });
    return z.generateAsync(level ? { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: level }, mimeType: 'application/zip' } : { type: 'blob', compression: 'STORE', mimeType: 'application/zip' });
  };
  A.copy = async function (text) {
    try { await navigator.clipboard.writeText(text); A.toast('Tersalin'); return true; }
    catch (e) { A.toast('Tidak bisa menyalin otomatis. Pilih teksnya lalu salin manual.'); return false; }
  };

  // ---------- routing & navigasi ----------
  var ALIAS = { qr: 'qr-code', kompres: 'kompres-gambar', konversi: 'konversi-gambar', sandi: 'buat-sandi', 'ubah-huruf': 'alat-teks' };
  function init(id) {
    if (done[id] || !inits[id]) return;
    var root = A.$('[data-tool="' + id + '"]');
    if (!root) return;
    done[id] = true;
    try { inits[id](root, id + '--'); } catch (e) { if (window.console) console.error(e); }
  }
  function route() {
    var id = (location.hash || '').slice(1);
    try { id = decodeURIComponent(id); } catch (e) { /* biarkan */ }
    if (ALIAS[id]) id = ALIAS[id];
    var views = A.$$('[data-view]');
    var target = views.some(function (v) { return v.dataset.view === id; }) ? id : 'beranda';
    views.forEach(function (v) { v.hidden = v.dataset.view !== target; });
    A.$$('[data-nav]').forEach(function (a) {
      if (a.dataset.nav === target) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (target !== 'beranda') init(target);
    var h = A.$('[data-view="' + target + '"] .panel-head h2');
    document.title = h ? h.textContent + ' · Alatku' : 'Alatku';
    window.scrollTo(0, 0);
  }
  function monetize() {
    if (MODE !== 'site') return;
    var c = A.cfg, d = A.$('[data-donate]');
    if (d && /^https:\/\/\S+$/.test(c.donateUrl || '')) {
      d.href = c.donateUrl;
      d.rel = 'noopener';
      d.textContent = c.donateLabel || 'Dukung Alatku';
      d.hidden = false;
    }
    if (/^ca-pub-\d{10,20}$/.test(c.adsenseClient || '')) {
      var s = document.createElement('script');
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + c.adsenseClient;
      document.head.appendChild(s);
      if (/^\d{5,20}$/.test(c.adsenseSlot || '')) {
        A.$$('[data-ad]').forEach(function (slot) {
          slot.appendChild(A.h('ins', { class: 'adsbygoogle', style: 'display:block;width:100%', 'data-ad-client': c.adsenseClient, 'data-ad-slot': c.adsenseSlot, 'data-ad-format': 'auto', 'data-full-width-responsive': 'true' }));
          slot.hidden = false;
          try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* abaikan */ }
        });
      }
    }
  }
  A.boot = function () {
    var body = document.body, toggle = A.$('.nav-toggle'), scrim = A.$('.scrim');
    function setNav(open) {
      body.classList.toggle('nav-open', open);
      if (toggle) toggle.setAttribute('aria-expanded', String(open));
      if (scrim) scrim.hidden = !open;
    }
    if (toggle) toggle.addEventListener('click', function () { setNav(!body.classList.contains('nav-open')); });
    A.$$('[data-close-nav]').forEach(function (el) { el.addEventListener('click', function () { setNav(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
    var relN = A.$('.rail'); if (relN) relN.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });

    // pencarian: mesinnya (cari.js) dimuat saat kotak cari pertama kali dipakai
    var mesinCari = null;
    function denganMesin(cb) {
      if (window.AlatkuCari) { cb(window.AlatkuCari); return; }
      if (!mesinCari) mesinCari = new Promise(function (res, rej) { var s = document.createElement('script'), src = A.$('[data-cari]'); s.src = src ? src.dataset.cari : A.url('cari.js'); s.onload = function () { res(window.AlatkuCari); }; s.onerror = function () { mesinCari = null; rej(new Error('cari')); }; document.head.appendChild(s); });
      mesinCari.then(cb, function () { /* kotak cari diam saja kalau internet putus */ });
    }
    var rc = A.$('#rail-cari');
    if (rc) {
      var grup = A.$$('.rail-grup'), semula = grup.map(function (g) { return g.open; }), kosongR = A.$('.rail-kosong'), tautR = [], cariR = null, atasR = null, isiNav = null, mencari = false;
      // daftar lengkap (nav.js) baru diambil saat menunya dipakai, supaya halamannya ringan
      var muatNav = function () {
        if (!isiNav) isiNav = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = relN.dataset.nav; s.onload = res; s.onerror = function () { isiNav = null; rej(new Error('nav')); }; document.head.appendChild(s); }).then(function () {
          grup.forEach(function (g) { var kini = {}; A.$$('a', g).forEach(function (a) { if (a.hasAttribute('data-semua')) a.remove(); else kini[a.getAttribute('href')] = a; }); (window.AlatkuNav[g.dataset.kat] || []).forEach(function (t) { var u = t[0] + '.html', a = kini[u]; if (!a) { a = A.h('a', { href: u, text: t[1] }); g.appendChild(a); } a.dataset.k = t[2]; }); }); tautR = A.$$('.rail-grup a');
        });
        return isiNav;
      };
      grup.forEach(function (g, i) { g.addEventListener('toggle', function () { if (!mencari) semula[i] = g.open; if (g.open && !tautR.length) muatNav().catch(function () {}); }); }); ['pointerenter', 'focusin', 'touchstart'].forEach(function (n) { relN.addEventListener(n, function () { muatNav().catch(function () {}); }, { once: true, passive: true }); });
      var cariRel = function () {
        muatNav().catch(function () {}).then(function () { denganMesin(function (buat) {
          mencari = true; cariR = cariR || buat(tautR.map(function (a) { return { nama: a.textContent, kata: (a.dataset.k || '') + ' ' + a.getAttribute('href').replace(/\.html$/, '') }; }));
          var isi = rc.value.trim(), h = isi ? cariR(isi) : null, kena = {}; atasR = h && h[0] ? tautR[h[0].i] : null; if (h) h.forEach(function (x) { kena[x.i] = 1; });
          tautR.forEach(function (a, i) { a.hidden = !!h && !kena[i]; });
          grup.forEach(function (g, i) { var ada = !h || A.$$('a', g).some(function (a) { return !a.hidden; }); g.hidden = !ada; g.open = h ? ada : semula[i]; });
          if (kosongR) kosongR.hidden = !h || h.length > 0; setTimeout(function () { mencari = false; }, 60);
        }); });
      };
      rc.addEventListener('input', cariRel); rc.addEventListener('focus', function () { denganMesin(function () {}); }, { once: true });
      rc.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); if (atasR && rc.value.trim()) location.href = atasR.href; } });
      // posisi gulir daftar supaya alat yang sedang dibuka terlihat
      var kini = A.$('.rail a[aria-current="page"]'), rail = A.$('.rail');
      if (kini && rail && kini.offsetTop > rail.clientHeight - 60) rail.scrollTop = kini.offsetTop - rail.clientHeight / 2;
    }

    var search = A.$('#tool-search');
    if (search) {
      var blok = A.$$('[data-cat-block]'), kartuS = [], cariB = null, hasilB = null, nr = A.$('[data-noresult]'), lompat = A.$('.lompat-kat');
      blok.forEach(function (b) { A.$$('.tool-card', b).forEach(function (c) { kartuS.push(c); }); });
      var cariBeranda = function () {
        denganMesin(function (buat) {
          cariB = cariB || buat(kartuS.map(function (c) { var b = A.$('b', c); return { nama: b ? b.textContent : '', kata: c.dataset.search }; }));
          var isi = search.value.trim(), h = isi ? cariB(isi) : null;
          if (!hasilB) { hasilB = A.h('section', { class: 'cat-block', hidden: true }, [A.h('h2', { text: 'Hasil pencarian' }), A.h('div', { class: 'tool-grid', 'aria-live': 'polite' })]); blok[0].parentNode.insertBefore(hasilB, blok[0]); }
          var g = hasilB.lastChild; g.textContent = ''; if (h) h.slice(0, 30).forEach(function (x) { g.appendChild(kartuS[x.i].cloneNode(true)); });
          hasilB.hidden = !h || !h.length; blok.forEach(function (b) { b.hidden = !!h; }); if (lompat) lompat.hidden = !!h; if (nr) nr.hidden = !h || h.length > 0;
        });
      };
      search.addEventListener('input', cariBeranda); search.addEventListener('focus', function () { denganMesin(function () {}); }, { once: true }); if (search.value) cariBeranda();
      search.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var a = hasilB && !hasilB.hidden && A.$('.tool-card', hasilB); if (a) location.href = a.href; } });
    }

    if (MODE === 'app') {
      window.addEventListener('hashchange', route);
      route();
    } else {
      A.$$('[data-tool]').forEach(function (p) { init(p.dataset.tool); });
    }
    monetize();
  };
})();

// Statistik kunjungan anonim (GoatCounter, tanpa cookie, tanpa isian). Kodenya: /alatku/assets/stat.js
;(function () { try { if (location.hostname === 'urusanku.id' && !window.__rStatMuat) { window.__rStatMuat = 1; var s = document.createElement('script'); s.src = '/alatku/assets/stat.js?v=1'; s.async = true; (document.head || document.documentElement).appendChild(s); } } catch (e) { /* abaikan */ } })();

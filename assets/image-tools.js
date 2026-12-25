/* Alatku — alat gambar: kompres, ubah ukuran, konversi, tanda tangan, QR. */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(root, s) { return root.querySelector(s); }
  function byId(p, k) { return document.getElementById(p + k); }
  var EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };

  // Tulis 300 DPI ke header JFIF agar ukuran cetak pas foto benar.
  async function withDpi(blob, dpi) {
    var b = new Uint8Array(await blob.arrayBuffer());
    if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff && b[3] === 0xe0 && b[6] === 0x4a && b[7] === 0x46 && b[8] === 0x49 && b[9] === 0x46 && b[10] === 0) {
      b[13] = 1;
      b[14] = dpi >> 8; b[15] = dpi & 255;
      b[16] = dpi >> 8; b[17] = dpi & 255;
    }
    return new Blob([b], { type: blob.type });
  }

  // Daftar hasil banyak gambar (dipakai kompres & konversi).
  function showResults(out, results, opts) {
    (out._urls || []).forEach(URL.revokeObjectURL);
    out._urls = [];
    var okRes = results.filter(function (r) { return r.blob; });
    var listEl = A.h('div', { class: 'outlist' });
    results.forEach(function (r) {
      if (!r.blob) {
        listEl.appendChild(A.h('div', { class: 'out-item' }, [A.h('div', { class: 'o-main' }, [A.h('div', { class: 'o-name', text: r.file.name }), A.h('div', { class: 'o-meta', style: 'color:var(--crit)', text: r.error })])]));
        return;
      }
      var url = URL.createObjectURL(r.blob);
      out._urls.push(url);
      listEl.appendChild(A.h('div', { class: 'out-item' }, [
        A.h('img', { src: url, alt: '' }),
        A.h('div', { class: 'o-main' }, [A.h('div', { class: 'o-name', text: r.name }), A.h('div', { class: 'o-meta', text: r.meta })]),
        A.iconBtn('dl', 'Unduh ' + r.name, false, function () { A.save(r.blob, r.name); }),
      ]));
    });
    var buttons = [];
    if (okRes.length > 1) buttons.push({ label: 'Unduh semua (ZIP)', onClick: async function () { A.toast('Menyiapkan ZIP…'); A.save(await A.zip(okRes), opts.zipName); } });
    else if (okRes.length === 1) buttons.push({ label: 'Unduh gambar', onClick: function () { A.save(okRes[0].blob, okRes[0].name); } });
    A.result(out, { chip: opts.chip, detail: opts.detail, body: listEl, buttons: buttons });
  }

  function encodeCheck(blob, type) {
    if (blob.type && blob.type !== type) throw A.userError('Browser ini belum bisa membuat format ' + EXT[type].slice(1).toUpperCase() + '. Pilih JPG.');
    return blob;
  }

  // ======================= KOMPRES GAMBAR =======================
  async function compressTarget(file, maxBytes, type) {
    if (file.size <= maxBytes && /jpe?g/i.test(file.type) && type === 'image/jpeg') return { blob: file, kept: true, reached: true };
    var im = await A.loadImage(file), d = A.dims(im), scale = A.fit(d.w, d.h, 0).s, smallest = null;
    var bg = type === 'image/jpeg' ? '#ffffff' : null;
    try {
      for (var round = 0; round < 8; round++) {
        var c = A.draw(im, d.w * scale, d.h * scale, bg), lo = 0.5, hi = 0.92, got = null;
        var bHi = encodeCheck(await A.toBlob(c, type, hi), type);
        if (bHi.size <= maxBytes) got = bHi;
        else {
          var bLo = await A.toBlob(c, type, lo);
          if (!smallest || bLo.size < smallest.blob.size) smallest = { blob: bLo, w: c.width, h: c.height };
          if (bLo.size > maxBytes) {
            scale *= Math.max(0.3, Math.min(0.88, Math.sqrt(maxBytes / bLo.size) * 0.95));
            c.width = c.height = 0;
            continue;
          }
          got = bLo;
          for (var it = 0; it < 6; it++) {
            var mid = (lo + hi) / 2, b = await A.toBlob(c, type, mid);
            if (b.size <= maxBytes) { got = b; lo = mid; } else hi = mid;
          }
        }
        var r = { blob: got, w: c.width, h: c.height, reached: true };
        c.width = c.height = 0;
        return r;
      }
      return { blob: smallest.blob, w: smallest.w, h: smallest.h, reached: false };
    } finally { if (im.close) im.close(); }
  }
  async function compressQuality(file, quality, maxW, type) {
    var im = await A.loadImage(file), d = A.dims(im), f = A.fit(d.w, d.h, 0);
    if (maxW && f.w > maxW) f = { w: maxW, h: Math.round(f.h * maxW / f.w) };
    var c = A.draw(im, f.w, f.h, type === 'image/jpeg' ? '#ffffff' : null);
    if (im.close) im.close();
    var b = encodeCheck(await A.toBlob(c, type, quality), type);
    var r = { blob: b, w: c.width, h: c.height, reached: true };
    c.width = c.height = 0;
    return r;
  }
  A.register('kompres-gambar', function (root, p) {
    var run = q(root, '[data-run]'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), prog = A.progress(q(root, '[data-progress]'));
    var mode = A.seg(root, 'mode'), target = byId(p, 'target'), qual = byId(p, 'q');
    A.presets(q(root, '[data-presets]'), target);
    A.slider(qual, function (v) { return v + '%'; });
    var files = [];
    var drop = q(root, '[data-drop]');
    A.drop(drop, function (fs) {
      A.msg(msg, '');
      out.hidden = true;
      files = fs.filter(A.isImage);
      var skipped = fs.length - files.length;
      var total = files.reduce(function (s, f) { return s + f.size; }, 0);
      drop.querySelector('b').textContent = files.length ? files.length + ' gambar dipilih · ' + A.bytes(total) : 'Pilih gambar (bisa banyak)';
      drop.querySelector('span').textContent = files.length ? 'klik untuk mengganti pilihan' : 'JPG, PNG, atau WebP';
      if (skipped) A.msg(msg, skipped + ' file bukan gambar dilewati.', 'warn');
      run.disabled = !files.length;
    });
    run.addEventListener('click', async function () {
      if (!files.length) return;
      A.busy(run, true);
      A.msg(msg, '');
      out.hidden = true;
      var type = byId(p, 'fmt').value, results = [], maxBytes = 0, okCount = 0, before = 0, after = 0;
      try {
        if (mode.value === 'target') {
          var kb = parseFloat(String(target.value).replace(',', '.'));
          if (!(kb >= 10)) throw A.userError('Isi ukuran maksimal minimal 10 KB.');
          maxBytes = kb * 1000;
        }
        for (var i = 0; i < files.length; i++) {
          var f = files[i];
          prog.set(i / files.length, 'Mengompres ' + (i + 1) + ' dari ' + files.length + ': ' + f.name);
          try {
            var r = mode.value === 'target' ? await compressTarget(f, maxBytes, type) : await compressQuality(f, (+qual.value) / 100, +byId(p, 'w').value, type);
            var name = r.kept ? f.name : A.baseName(f.name) + EXT[type];
            var pct = Math.round((1 - r.blob.size / f.size) * 100);
            var meta = A.bytes(f.size) + ' → ' + A.bytes(r.blob.size) + (pct > 0 ? ' (−' + pct + '%)' : '') + (r.w ? ' · ' + r.w + '×' + r.h + ' px' : '');
            if (r.kept) meta = A.bytes(f.size) + ' · sudah di bawah target, tidak diubah';
            if (!r.reached) meta += ' · belum mencapai target';
            results.push({ file: f, blob: r.blob, name: name, meta: meta });
            okCount++;
            before += f.size;
            after += r.blob.size;
          } catch (e) {
            if (e.user && /format/i.test(e.message) && /Browser ini/.test(e.message)) throw e;
            results.push({ file: f, error: e.user ? e.message : 'Gagal diproses: ' + e.message });
          }
        }
        var saved = before ? Math.round((1 - after / before) * 100) : 0;
        showResults(out, results, {
          chip: okCount ? { text: saved > 0 ? 'Hemat ' + saved + '%' : 'Selesai', kind: 'good' } : { text: 'Gagal', kind: 'crit' },
          detail: okCount + ' gambar · ' + A.bytes(before) + ' → ' + A.bytes(after),
          zipName: 'gambar-kompres.zip',
        });
      } catch (e) {
        A.msg(msg, e.user ? e.message : 'Terjadi kesalahan: ' + e.message, 'crit');
      } finally {
        prog.hide();
        A.busy(run, false);
      }
    });
  });

  // ======================= UBAH UKURAN =======================
  A.register('ubah-ukuran-gambar', function (root, p) {
    var run = q(root, '[data-run]'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), info = q(root, '[data-info]');
    var W = byId(p, 'w'), H = byId(p, 'h'), lock = byId(p, 'lock'), fit = byId(p, 'fit'), note = q(root, '[data-preset-note]');
    var st = { file: null, im: null, w: 0, h: 0, dpi: 0 };
    var PRESET = {
      pas23: { w: 236, h: 354, crop: true, dpi: 300, note: 'Pas foto 2×3 cm pada 300 DPI (236 × 354 px), dipotong dari tengah.' },
      pas34: { w: 354, h: 472, crop: true, dpi: 300, note: 'Pas foto 3×4 cm pada 300 DPI (354 × 472 px), dipotong dari tengah.' },
      pas46: { w: 472, h: 709, crop: true, dpi: 300, note: 'Pas foto 4×6 cm pada 300 DPI (472 × 709 px), dipotong dari tengah.' },
      sq1080: { w: 1080, h: 1080, crop: true, note: 'Persegi 1080 × 1080 px, cocok untuk unggahan media sosial.' },
    };
    A.drop(q(root, '[data-drop]'), async function (files) {
      var f = files[0];
      A.msg(msg, '');
      out.hidden = true;
      if (!A.isImage(f)) { A.msg(msg, 'Pilih file gambar.', 'crit'); return; }
      try {
        if (st.im && st.im.close) st.im.close();
        st.im = await A.loadImage(f);
        st.file = f;
        var d = A.dims(st.im);
        st.w = d.w; st.h = d.h; st.dpi = 0;
        W.value = d.w; H.value = d.h;
        A.filecard(info, f, d.w + ' × ' + d.h + ' px');
        run.disabled = false;
      } catch (e) { A.msg(msg, e.message, 'crit'); }
    });
    W.addEventListener('input', function () { st.dpi = 0; if (lock.checked && st.w && +W.value > 0) H.value = Math.max(1, Math.round(+W.value * st.h / st.w)); });
    H.addEventListener('input', function () { st.dpi = 0; if (lock.checked && st.h && +H.value > 0) W.value = Math.max(1, Math.round(+H.value * st.w / st.h)); });
    q(root, '[data-presets]').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-p]');
      if (!b) return;
      if (!st.file) { A.msg(msg, 'Pilih gambar dulu, lalu pilih ukuran cepat.', 'warn'); return; }
      var k = b.dataset.p, pr = PRESET[k];
      A.$$('button', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      if (pr) {
        lock.checked = false;
        fit.value = 'crop';
        W.value = pr.w; H.value = pr.h;
        st.dpi = pr.dpi || 0;
        note.textContent = pr.note;
      } else {
        lock.checked = true;
        st.dpi = 0;
        var w = k === 'hd' ? Math.min(1920, st.w) : Math.round(st.w * (+k) / 100);
        W.value = Math.max(1, w);
        H.value = Math.max(1, Math.round(w * st.h / st.w));
        note.textContent = k === 'hd' ? 'Lebar 1920 px, tinggi menyesuaikan.' : k + '% dari ukuran asli.';
      }
    });
    run.addEventListener('click', async function () {
      if (!st.im) return;
      var w = Math.round(+W.value), h = Math.round(+H.value);
      if (!(w >= 1 && h >= 1 && w <= 12000 && h <= 12000)) { A.msg(msg, 'Isi lebar dan tinggi antara 1 sampai 12.000 piksel.', 'warn'); return; }
      A.busy(run, true);
      A.msg(msg, '');
      try {
        var src = st.im, sr = st.w / st.h, tr = w / h, c;
        if (fit.value === 'crop' && Math.abs(sr - tr) > 0.005) {
          var sw = sr > tr ? st.h * tr : st.w, sh = sr > tr ? st.h : st.w / tr;
          var sx = (st.w - sw) / 2, sy = (st.h - sh) / 2;
          var f = A.fit(sw, sh, 0), crop = A.canvas(f.w, f.h), cx = crop.getContext('2d');
          cx.imageSmoothingQuality = 'high';
          cx.drawImage(src, sx, sy, sw, sh, 0, 0, crop.width, crop.height);
          c = A.draw(crop, w, h, null);
          crop.width = crop.height = 0;
        } else c = A.draw(src, w, h, null);
        var type = /png/i.test(st.file.type) ? 'image/png' : /webp/i.test(st.file.type) ? 'image/webp' : 'image/jpeg';
        if (st.dpi) type = 'image/jpeg';
        if (type === 'image/jpeg') {
          var flat = A.canvas(c.width, c.height), fx = flat.getContext('2d');
          fx.fillStyle = '#fff'; fx.fillRect(0, 0, flat.width, flat.height); fx.drawImage(c, 0, 0);
          c = flat;
        }
        var blob = await A.toBlob(c, type, 0.92);
        if (blob.type !== type) { type = blob.type; }
        if (st.dpi && type === 'image/jpeg') blob = await withDpi(blob, st.dpi);
        var name = A.baseName(st.file.name) + '-' + w + 'x' + h + (EXT[type] || '.png');
        var url = URL.createObjectURL(blob);
        if (out._url) URL.revokeObjectURL(out._url);
        out._url = url;
        A.result(out, {
          chip: { text: w + ' × ' + h + ' px', kind: 'good' }, detail: A.bytes(blob.size) + (st.dpi ? ' · ' + st.dpi + ' DPI, siap cetak' : ''),
          body: A.h('img', { class: 'preview', src: url, alt: 'Pratinjau hasil' }),
          buttons: [{ label: 'Unduh gambar', onClick: function () { A.save(blob, name); } }],
        });
      } catch (e) {
        A.msg(msg, e.user ? e.message : 'Terjadi kesalahan: ' + e.message, 'crit');
      } finally { A.busy(run, false); }
    });
  });

  // ======================= KONVERSI =======================
  A.register('konversi-gambar', function (root, p) {
    var run = q(root, '[data-run]'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), prog = A.progress(q(root, '[data-progress]'));
    var files = [], drop = q(root, '[data-drop]');
    A.drop(drop, function (fs) {
      A.msg(msg, '');
      out.hidden = true;
      files = fs.filter(A.isImage);
      drop.querySelector('b').textContent = files.length ? files.length + ' gambar dipilih' : 'Pilih gambar (bisa banyak)';
      drop.querySelector('span').textContent = files.length ? 'klik untuk mengganti pilihan' : 'JPG, PNG, WebP, GIF, BMP';
      if (fs.length > files.length) A.msg(msg, (fs.length - files.length) + ' file bukan gambar dilewati.', 'warn');
      run.disabled = !files.length;
    });
    run.addEventListener('click', async function () {
      if (!files.length) return;
      A.busy(run, true);
      A.msg(msg, '');
      out.hidden = true;
      var type = byId(p, 'fmt').value, results = [], ok = 0;
      try {
        for (var i = 0; i < files.length; i++) {
          var f = files[i];
          prog.set(i / files.length, 'Mengonversi ' + (i + 1) + ' dari ' + files.length + '…');
          try {
            var im = await A.loadImage(f), d = A.dims(im), fit = A.fit(d.w, d.h, 0);
            var c = A.draw(im, fit.w, fit.h, type === 'image/jpeg' ? '#ffffff' : null);
            if (im.close) im.close();
            var blob = encodeCheck(await A.toBlob(c, type, 0.92), type);
            c.width = c.height = 0;
            results.push({ file: f, blob: blob, name: A.baseName(f.name) + EXT[type], meta: A.bytes(f.size) + ' → ' + A.bytes(blob.size) + ' · ' + fit.w + '×' + fit.h + ' px' });
            ok++;
          } catch (e) {
            if (/Browser ini/.test(e.message)) throw e;
            results.push({ file: f, error: e.user ? e.message : 'Gagal: ' + e.message });
          }
        }
        showResults(out, results, { chip: { text: ok + ' gambar jadi ' + EXT[type].slice(1).toUpperCase(), kind: ok ? 'good' : 'crit' }, detail: '', zipName: 'gambar-' + EXT[type].slice(1) + '.zip' });
      } catch (e) {
        A.msg(msg, e.user ? e.message : 'Terjadi kesalahan: ' + e.message, 'crit');
      } finally {
        prog.hide();
        A.busy(run, false);
      }
    });
  });

  // ======================= TANDA TANGAN =======================
  A.register('tanda-tangan', function (root, p) {
    var msg = q(root, '[data-msg]');
    var pad = q(root, '[data-pad]'), wrap = pad.parentNode, hint = q(root, '[data-pad-hint]');
    var color = byId(p, 'color'), width = byId(p, 'width');
    var strokes = [], cur = null, dpr = Math.max(1, window.devicePixelRatio || 1);
    A.seg(root, 'mode', function () { setTimeout(size, 0); });
    function size() {
      var r = wrap.getBoundingClientRect();
      if (!r.width) return;
      pad.width = Math.round(r.width * dpr);
      pad.height = Math.round(r.height * dpr);
      redraw();
    }
    function line(x, s) {
      var pts = s.pts;
      x.strokeStyle = s.color; x.lineWidth = s.width; x.lineCap = 'round'; x.lineJoin = 'round';
      x.beginPath();
      x.moveTo(pts[0].x, pts[0].y);
      if (pts.length === 1) x.lineTo(pts[0].x + 0.01, pts[0].y + 0.01);
      for (var i = 1; i < pts.length - 1; i++) x.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + pts[i + 1].x) / 2, (pts[i].y + pts[i + 1].y) / 2);
      if (pts.length > 1) x.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      x.stroke();
    }
    function redraw() {
      var x = pad.getContext('2d');
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.clearRect(0, 0, pad.width, pad.height);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      strokes.forEach(function (s) { line(x, s); });
      hint.hidden = strokes.length > 0;
    }
    function pt(e) { var r = pad.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    pad.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      try { pad.setPointerCapture(e.pointerId); } catch (er) { /* abaikan */ }
      cur = { color: color.value, width: +width.value, pts: [pt(e)] };
      strokes.push(cur);
      redraw();
    });
    pad.addEventListener('pointermove', function (e) {
      if (!cur) return;
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      (evs.length ? evs : [e]).forEach(function (ev) { cur.pts.push(pt(ev)); });
      redraw();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) { pad.addEventListener(ev, function () { cur = null; }); });
    if (window.ResizeObserver) new ResizeObserver(size).observe(wrap); else window.addEventListener('resize', size);
    size();
    q(root, '[data-undo]').addEventListener('click', function () { strokes.pop(); redraw(); });
    q(root, '[data-clear]').addEventListener('click', function () { strokes = []; redraw(); });
    q(root, '[data-save]').addEventListener('click', async function () {
      if (!strokes.length) { A.msg(msg, 'Tulis tanda tangan di kotak terlebih dulu.', 'warn'); return; }
      A.msg(msg, '');
      var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, mw = 0;
      strokes.forEach(function (s) {
        mw = Math.max(mw, s.width);
        s.pts.forEach(function (o) { x0 = Math.min(x0, o.x); y0 = Math.min(y0, o.y); x1 = Math.max(x1, o.x); y1 = Math.max(y1, o.y); });
      });
      var padd = mw / 2 + 6, S = 3;
      var c = A.canvas((x1 - x0 + 2 * padd) * S, (y1 - y0 + 2 * padd) * S), x = c.getContext('2d');
      x.setTransform(S, 0, 0, S, -(x0 - padd) * S, -(y0 - padd) * S);
      strokes.forEach(function (s) { line(x, s); });
      A.save(await A.toBlob(c, 'image/png'), 'tanda-tangan.png');
    });

    // --- dari foto ---
    var th = byId(p, 'th'), ink = byId(p, 'ink'), prevBox = q(root, '[data-photo-prev]'), prev = q(root, '[data-photo-canvas]');
    var photoOpts = q(root, '[data-photo-opts]'), photoActs = q(root, '[data-photo-actions]');
    var src = null, raf = 0;
    A.slider(th);
    A.drop(byId(p, 'file').closest('[data-drop]'), async function (files) {
      var f = files[0];
      A.msg(msg, '');
      if (!A.isImage(f)) { A.msg(msg, 'Pilih file gambar.', 'crit'); return; }
      try {
        var im = await A.loadImage(f), d = A.dims(im), fit = A.fit(d.w, d.h, 1600);
        var c = A.draw(im, fit.w, fit.h, '#ffffff');
        if (im.close) im.close();
        src = c.getContext('2d').getImageData(0, 0, c.width, c.height);
        photoOpts.hidden = prevBox.hidden = photoActs.hidden = false;
        process();
      } catch (e) { A.msg(msg, e.message, 'crit'); }
    });
    function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
    function process() {
      if (!src) return;
      var t = +th.value, w = src.width, h = src.height, s = src.data, o = new ImageData(w, h), d = o.data;
      var rgb = ink.value === 'asli' ? null : hex(ink.value), x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var i = (y * w + x) * 4, lum = 0.299 * s[i] + 0.587 * s[i + 1] + 0.114 * s[i + 2];
          var a = Math.max(0, Math.min(1, (t - lum) / 38));
          if (a > 0) {
            if (rgb) { d[i] = rgb[0]; d[i + 1] = rgb[1]; d[i + 2] = rgb[2]; } else { d[i] = s[i]; d[i + 1] = s[i + 1]; d[i + 2] = s[i + 2]; }
            d[i + 3] = Math.round(a * 255);
            if (a > 0.25) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
          }
        }
      }
      if (x1 < 0) { prev.width = prev.height = 1; A.msg(msg, 'Tidak ada tinta terdeteksi. Geser slider Ambang ke kanan.', 'warn'); return; }
      A.msg(msg, '');
      var m = 10, cw = Math.min(w, x1 - x0 + 1 + 2 * m), chh = Math.min(h, y1 - y0 + 1 + 2 * m);
      var full = A.canvas(w, h);
      full.getContext('2d').putImageData(o, 0, 0);
      prev.width = cw; prev.height = chh;
      prev.getContext('2d').drawImage(full, Math.max(0, x0 - m), Math.max(0, y0 - m), cw, chh, 0, 0, cw, chh);
    }
    function schedule() { cancelAnimationFrame(raf); raf = requestAnimationFrame(process); }
    th.addEventListener('input', schedule);
    ink.addEventListener('change', schedule);
    q(root, '[data-photo-save]').addEventListener('click', async function () {
      if (!src || prev.width < 2) return;
      A.save(await A.toBlob(prev, 'image/png'), 'tanda-tangan.png');
    });
  });

  // ======================= QR CODE =======================
  A.register('qr-code', function (root, p) {
    var msg = q(root, '[data-msg]'), canvas = q(root, '[data-qr]'), btnPng = q(root, '[data-png]'), btnSvg = q(root, '[data-svg]');
    var type = A.seg(root, 'type', update), qr = null, lib = null, raf = 0;
    function wifiEsc(s) { return String(s).replace(/([\\;,:"])/g, '\\$1'); }
    function payload() {
      if (type.value === 'wifi') {
        var ssid = byId(p, 'ssid').value, pass = byId(p, 'pass').value, sec = byId(p, 'sec').value;
        if (!ssid) return { error: 'Isi nama WiFi (SSID).' };
        return { data: 'WIFI:T:' + sec + ';S:' + wifiEsc(ssid) + ';' + (sec !== 'nopass' ? 'P:' + wifiEsc(pass) + ';' : '') + ';' };
      }
      if (type.value === 'wa') {
        var num = byId(p, 'wa').value.replace(/\D/g, ''), m = byId(p, 'wamsg').value.trim();
        if (num.indexOf('0') === 0) num = '62' + num.slice(1);
        if (num.length < 9) return { error: 'Isi nomor WhatsApp yang lengkap, misalnya 0812xxxxxxx.' };
        return { data: 'https://wa.me/' + num + (m ? '?text=' + encodeURIComponent(m) : '') };
      }
      var t = byId(p, 'text').value.trim();
      return t ? { data: t } : { error: 'Isi teks atau link terlebih dulu.' };
    }
    function draw(c, size, col) {
      var n = qr.getModuleCount(), quiet = 4, total = n + quiet * 2, cell = Math.max(1, Math.floor(size / total)), dim = cell * total;
      c.width = c.height = dim;
      var x = c.getContext('2d');
      x.fillStyle = '#ffffff';
      x.fillRect(0, 0, dim, dim);
      x.fillStyle = col;
      for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (qr.isDark(r, k)) x.fillRect((k + quiet) * cell, (r + quiet) * cell, cell, cell);
    }
    function update() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        if (!lib) return;
        var pl = payload();
        btnPng.disabled = btnSvg.disabled = true;
        if (pl.error) { qr = null; A.msg(msg, pl.error, 'info'); return; }
        try {
          var g = lib(0, 'M');
          g.addData(pl.data, 'Byte');
          g.make();
          qr = g;
          A.msg(msg, '');
          draw(canvas, 440, byId(p, 'color').value);
          btnPng.disabled = btnSvg.disabled = false;
        } catch (e) {
          qr = null;
          A.msg(msg, 'Isi terlalu panjang untuk satu QR code. Persingkat teks atau gunakan link.', 'warn');
        }
      });
    }
    A.$$('input, textarea, select', root).forEach(function (el) { el.addEventListener('input', update); el.addEventListener('change', update); });
    A.lib('qrcode').then(function (L) {
      lib = L;
      lib.stringToBytes = lib.stringToBytesFuncs['UTF-8'];
      update();
    }).catch(function (e) { A.msg(msg, A.pdfError(e), 'crit'); });
    btnPng.addEventListener('click', async function () {
      if (!qr) return;
      var c = document.createElement('canvas');
      draw(c, +byId(p, 'size').value, byId(p, 'color').value);
      A.save(await A.toBlob(c, 'image/png'), 'qr-code.png');
    });
    btnSvg.addEventListener('click', function () {
      if (!qr) return;
      var n = qr.getModuleCount(), quiet = 4, T = n + quiet * 2, d = '';
      for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (qr.isDark(r, k)) d += 'M' + (k + quiet) + ' ' + (r + quiet) + 'h1v1h-1z';
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + T + ' ' + T + '" width="' + T * 10 + '" height="' + T * 10 + '" shape-rendering="crispEdges"><rect width="' + T + '" height="' + T + '" fill="#ffffff"/><path fill="' + byId(p, 'color').value + '" d="' + d + '"/></svg>';
      A.save(new Blob([svg], { type: 'image/svg+xml' }), 'qr-code.svg');
    });
  });
})();

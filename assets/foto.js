/* Alatku: pembantu bersama untuk alat foto. Membuka foto (termasuk HEIC), menempel dari papan klip, menyimpan hasil. */
(function () {
  'use strict';
  var A = window.Alatku;
  A.EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };

  // ---------- HEIC ----------
  var hw = null, hn = 0, hj = {};
  A.isHeic = function (f) { return /hei[cf]/i.test(f.type) || /\.(heic|heif)$/i.test(f.name || ''); };
  A.bukaHeic = async function (blob) {
    if (!hw) {
      hw = new Worker(A.url('heic-worker.js?v=' + A.v));
      hw.onmessage = function (e) { var j = hj[e.data.id]; delete hj[e.data.id]; if (j) j(e.data); };
      hw.onerror = function () { Object.keys(hj).forEach(function (k) { hj[k]({ galat: 'pekerja' }); delete hj[k]; }); hw = null; };
    }
    var id = ++hn, buf = await blob.arrayBuffer();
    var r = await new Promise(function (res) { hj[id] = res; hw.postMessage({ id: id, buf: buf }, [buf]); });
    if (r.galat) throw A.userError('Foto HEIC ini tidak bisa dibuka. Filenya mungkin rusak, atau formatnya belum didukung.');
    var c = A.canvas(r.w, r.h); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.px), r.w, r.h), 0, 0);
    return c;
  };

  // Foto -> kanvas dengan arah EXIF benar. maksPx membatasi jumlah piksel supaya HP tidak kehabisan memori.
  A.bukaFoto = async function (blob, maksPx) {
    var im;
    if (A.isHeic(blob)) { try { im = await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch (e) { im = await A.bukaHeic(blob); } }
    else im = await A.loadImage(blob);
    var d = A.dims(im);
    if (!d.w || !d.h) throw A.userError('Gambar tidak bisa dibuka.');
    if (!maksPx && im.getContext) return im;
    var f = A.fit(d.w, d.h, 0, maksPx), c = A.draw(im, f.w, f.h);
    c.asalW = d.w; c.asalH = d.h; if (im.close) im.close();
    return c;
  };

  // ---------- pilihan warna: tombol warna cepat + warna bebas ----------
  A.warna = function (wadah, awal, cb) {
    var api = { value: awal }, input = wadah.querySelector('input[type=color]');
    function tandai() { A.$$('button[data-v]', wadah).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v.toLowerCase() === String(api.value || '').toLowerCase())); }); if (input && /^#[0-9a-f]{6}$/i.test(api.value || '')) input.value = api.value; }
    api.set = function (v, diam) { api.value = v; tandai(); if (!diam && cb) cb(v); };
    wadah.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (b) api.set(b.dataset.v); });
    if (input) input.addEventListener('input', function () { api.set(input.value); });
    tandai();
    return api;
  };

  // ---------- satu foto: kotak pilih, tempel, dan area kerja ----------
  // cb(kanvas, file) dipanggil setiap foto baru terbuka.
  A.satuFoto = function (root, cb, opsi) {
    opsi = opsi || {};
    var drop = root.querySelector('[data-drop]'), kerja = root.querySelector('[data-kerja]'), msg = root.querySelector('[data-msg]'), out = root.querySelector('[data-out]'), st = { file: null, kanvas: null };
    async function terima(fs) {
      var f = fs.filter(function (x) { return A.isImage(x) || /svg/.test(x.type); })[0];
      if (!f) { A.msg(msg, 'Pilih file gambar, misalnya JPG, PNG, WebP, atau HEIC.', 'crit'); return; }
      A.msg(msg, A.isHeic(f) ? 'Membuka foto HEIC…' : ''); if (out) out.hidden = true;
      try {
        var k = await A.bukaFoto(f, opsi.maksPx);
        st.file = f; st.kanvas = k; A.msg(msg, k.asalW && k.asalW > k.width * 1.02 && opsi.kabari !== false ? 'Foto diperkecil ke ' + k.width + '×' + k.height + ' px supaya lancar di perangkat ini.' : '');
        drop.classList.add('kecil'); drop.querySelector('b').textContent = f.name; var sp = drop.querySelector('span'); if (sp) sp.textContent = 'klik untuk mengganti foto';
        if (kerja) kerja.hidden = false;
        A.$$('[data-run]', root).forEach(function (b) { b.disabled = false; });
        cb(k, f);
      } catch (e) { A.msg(msg, e.user ? e.message : 'Gambar tidak bisa dibuka: ' + e.message, 'crit'); }
    }
    A.drop(drop, terima);
    A.tempelFoto(terima);
    st.terima = terima;
    return st;
  };
  A.tempelFoto = function (cb) {
    document.addEventListener('paste', function (e) {
      if (/^(input|textarea)$/i.test((e.target || {}).tagName || '')) return;
      var fs = Array.prototype.slice.call((e.clipboardData && e.clipboardData.files) || []).filter(A.isImage);
      if (fs.length) { e.preventDefault(); cb(fs); }
    });
  };

  // ---------- simpan ----------
  A.simpanKanvas = async function (c, nama, tipe, mutu, latar) {
    tipe = tipe || 'image/png';
    if (tipe === 'image/jpeg') { var t = A.canvas(c.width, c.height), x = t.getContext('2d'); x.fillStyle = latar || '#ffffff'; x.fillRect(0, 0, t.width, t.height); x.drawImage(c, 0, 0); c = t; }
    var b = await A.toBlob(c, tipe, mutu || 0.92);
    if (b.type && b.type !== tipe) throw A.userError('Browser ini belum bisa membuat format itu. Pilih JPG atau PNG.');
    return { blob: b, name: nama + A.EXT[tipe] };
  };
  A.tipeAsal = function (f) { return /png|svg|gif/i.test(f.type) ? 'image/png' : /webp/i.test(f.type) ? 'image/webp' : 'image/jpeg'; };
  A.adaTransparan = function (c) { var k = A.draw(c, Math.min(160, c.width), Math.min(160, c.height)), d = k.getContext('2d').getImageData(0, 0, k.width, k.height).data; for (var i = 3; i < d.length; i += 4) if (d[i] < 250) return true; return false; };

  // Hasil satu gambar: pratinjau, ukuran, tombol unduh, bagikan, dan salin.
  A.hasilFoto = function (out, r, teks, w, h) {
    if (out._u) URL.revokeObjectURL(out._u);
    out._u = URL.createObjectURL(r.blob);
    var tb = [{ label: 'Unduh', onClick: function () { A.save(r.blob, r.name); } }];
    var fl = null; try { fl = new File([r.blob], r.name, { type: r.blob.type }); } catch (e) { /* abaikan */ }
    if (fl && navigator.canShare && navigator.canShare({ files: [fl] })) tb.push({ label: 'Bagikan', ghost: true, onClick: function () { navigator.share({ files: [fl] }).catch(function () {}); } });
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write && r.blob.type === 'image/png') tb.push({ label: 'Salin gambar', ghost: true, onClick: function () { navigator.clipboard.write([new ClipboardItem({ 'image/png': r.blob })]).then(function () { A.toast('Gambar tersalin'); }, function () { A.toast('Browser tidak mengizinkan menyalin gambar.'); }); } });
    A.result(out, { chip: { text: 'Selesai', kind: 'good' }, detail: (teks ? teks + ' · ' : '') + (w ? w + '×' + h + ' px · ' : '') + A.bytes(r.blob.size), body: A.h('img', { class: 'preview papan-catur', src: out._u, alt: 'Hasil' }), buttons: tb });
  };

  // ---------- banyak foto sekaligus ----------
  // olah(file, kanvas, i) -> {blob, name, meta?}; hasil ditampilkan dengan tombol ZIP.
  A.banyakFoto = function (root, o) {
    var run = root.querySelector('[data-run]'), msg = root.querySelector('[data-msg]'), out = root.querySelector('[data-out]'), prog = A.progress(root.querySelector('[data-progress]')), drop = root.querySelector('[data-drop]'), files = [];
    var judul = drop.querySelector('b').textContent;
    function terima(fs) {
      files = fs.filter(o.saring || function (f) { return A.isImage(f) || /svg/.test(f.type); }); A.msg(msg, files.length < fs.length ? (fs.length - files.length) + ' file dilewati karena formatnya tidak cocok.' : '', 'warn'); out.hidden = true;
      drop.querySelector('b').textContent = files.length ? files.length + ' file dipilih, ' + A.bytes(files.reduce(function (s, f) { return s + f.size; }, 0)) : judul;
      var sp = drop.querySelector('span'); if (sp && files.length) sp.textContent = 'klik untuk mengganti pilihan'; run.disabled = !files.length;
      if (o.onPilih) o.onPilih(files);
    }
    A.drop(drop, terima); A.tempelFoto(terima);
    run.addEventListener('click', async function () {
      if (!files.length) return;
      A.busy(run, true); A.msg(msg, ''); out.hidden = true; var hs = [], gagal = 0;
      try {
        if (o.sebelum) await o.sebelum();
        for (var i = 0; i < files.length; i++) {
          prog.set(i / files.length, 'Memproses ' + (i + 1) + ' dari ' + files.length + ': ' + files[i].name);
          await new Promise(function (r) { setTimeout(r, 0); });
          try { var c = o.tanpaBuka ? null : await A.bukaFoto(files[i], o.maksPx || A.MAX_PX), r = await o.olah(files[i], c, i); (Array.isArray(r) ? r : [r]).forEach(function (x) { hs.push(Object.assign({ file: files[i] }, x)); }); if (c) c.width = c.height = 0; }
          catch (e) { if (e.stop) throw e; gagal++; hs.push({ file: files[i], error: e.user ? e.message : 'Gagal: ' + e.message }); }
        }
        A.daftarHasil(out, hs, { zipName: o.zip || 'hasil-alatku.zip', chip: gagal ? { text: gagal + ' gagal', kind: 'warn' } : { text: 'Selesai', kind: 'good' }, detail: o.detail ? o.detail(hs) : (hs.length - gagal) + ' gambar siap diunduh' });
      } catch (e) { A.msg(msg, e.user ? e.message : 'Terjadi kesalahan: ' + e.message, 'crit'); }
      prog.hide(); A.busy(run, false);
    });
    return { get files() { return files; } };
  };
  A.daftarHasil = function (out, hs, o) {
    (out._urls || []).forEach(URL.revokeObjectURL); out._urls = [];
    var ok = hs.filter(function (r) { return r.blob; }), daftar = A.h('div', { class: 'outlist' });
    hs.forEach(function (r) {
      if (!r.blob) { daftar.appendChild(A.h('div', { class: 'out-item' }, [A.h('div', { class: 'o-main' }, [A.h('div', { class: 'o-name', text: r.file.name }), A.h('div', { class: 'o-meta', style: 'color:var(--crit)', text: r.error })])])); return; }
      var u = null; if (/^image\/(?!vnd|x-)/.test(r.blob.type)) { u = URL.createObjectURL(r.blob); out._urls.push(u); }
      daftar.appendChild(A.h('div', { class: 'out-item' }, [u ? A.h('img', { src: u, alt: '' }) : null, A.h('div', { class: 'o-main' }, [A.h('div', { class: 'o-name', text: r.name }), A.h('div', { class: 'o-meta', text: r.meta || A.bytes(r.blob.size) })]), A.iconBtn('dl', 'Unduh ' + r.name, false, function () { A.save(r.blob, r.name); })]));
    });
    var tb = [];
    if (ok.length > 1) tb.push({ label: 'Unduh semua (ZIP)', onClick: async function () { A.toast('Menyiapkan ZIP…'); A.save(await A.zip(ok), o.zipName); } });
    else if (ok.length === 1) tb.push({ label: 'Unduh', onClick: function () { A.save(ok[0].blob, ok[0].name); } });
    A.result(out, { chip: o.chip, detail: o.detail, body: daftar, buttons: tb });
  };

  // ---------- kabur cepat (box blur tiga kali) untuk satu kanal Float32 atau Uint8 ----------
  A.boxBlur = function (src, w, h, r, kali) {
    var a = Float32Array.from(src), b = new Float32Array(w * h); r = Math.max(1, Math.round(r));
    function jalan(s, d, w, h) { // horizontal, hasil ditulis berputar supaya lintasan kedua tetap runtut di memori
      var n = 1 / (2 * r + 1);
      for (var y = 0; y < h; y++) {
        var o = y * w, sum = s[o] * (r + 1); for (var i = 1; i <= r; i++) sum += s[o + Math.min(w - 1, i)];
        for (var x = 0; x < w; x++) { d[x * h + y] = sum * n; sum += s[o + Math.min(w - 1, x + r + 1)] - s[o + Math.max(0, x - r)]; }
      }
    }
    for (var k = 0; k < (kali || 3); k++) { jalan(a, b, w, h); jalan(b, a, h, w); }
    return a;
  };
})();

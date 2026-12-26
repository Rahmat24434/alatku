/* Alatku: hapus background foto. Pemisahan dikerjakan latar-worker.js, di sini tampilan, kuas perapi, dan latar baru. */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(r, s) { return r.querySelector(s); }
  // ---------- jembatan ke pekerja ----------
  var pk = null;
  A.pekerjaLatar = function (lapor) {
    if (!pk) {
      var w = new Worker(A.url('latar-worker.js?v=' + A.v), { type: 'module' }), j = {}, n = 0;
      pk = { lapor: null };
      w.onmessage = function (e) { var d = e.data; if (d.id == null) { if (pk.lapor) pk.lapor(d); return; } var f = j[d.id]; delete j[d.id]; if (f) d.galat ? f[1](/UNDUH|fetch|network/i.test(d.galat) ? A.userError('Model pemisah gagal diunduh. Periksa koneksi internet, lalu coba lagi.') : /BROWSER_LAMA/.test(d.galat) ? A.userError('Browser ini terlalu lama untuk alat ini. Perbarui Chrome, Edge, Firefox, atau Safari.') : new Error(d.galat)) : f[0](d.hasil); };
      w.onerror = function (e) { Object.keys(j).forEach(function (k) { j[k][1](A.userError('Alat ini gagal dimuat di browser ini. Perbarui browser, lalu coba lagi.')); delete j[k]; }); pk = null; if (window.console) console.error(e.message); };
      var minta = function (p, tr) { return new Promise(function (a, b) { p.id = ++n; j[p.id] = [a, b]; w.postMessage(p, tr); }); };
      var data = function (k, W, H, isi) { var c = A.canvas(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; isi(x); return x.getImageData(0, 0, W, H).data; };
      var kotakW = function (k) { var s = Math.min(320 / k.width, 240 / k.height); return { s: s, px: data(k, 320, 240, function (x) { x.drawImage(A.draw(k, k.width * s, k.height * s), 0, 0); }) }; };
      pk.wajah = async function (k) { var f = kotakW(k), h = await minta({ cara: 'wajah', wajah: f.px }, [f.px.buffer]); return h.map(function (z) { return { x: z.x1 / f.s, y: z.y1 / f.s, w: (z.x2 - z.x1) / f.s, h: (z.y2 - z.y1) / f.s }; }); };
      // topeng orang yang cepat dan kecil, untuk bingkai video. sisi: panjang sisi pendek masukan model (kelipatan 32)
      pk.topeng = function (k, sisi) { var s = sisi / Math.min(k.width, k.height), ow = Math.max(32, Math.round(k.width * s / 32) * 32), oh = Math.max(32, Math.round(k.height * s / 32) * 32), po = data(k, ow, oh, function (x) { x.drawImage(k, 0, 0, ow, oh); }); return minta({ cara: 'topeng', orang: { w: ow, h: oh, px: po } }, [po.buffer]); };
      pk.pisah = async function (k, jenis) {
        var kr = A.fit(k.width, k.height, 1600, 1.5e6), kc = A.draw(k, kr.w, kr.h), px = kc.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, kr.w, kr.h).data, s = 512 / Math.min(k.width, k.height), ow = Math.max(32, Math.round(k.width * s / 32) * 32), oh = Math.max(32, Math.round(k.height * s / 32) * 32);
        if (Math.max(ow, oh) > 1024) { s = 1024 / Math.max(k.width, k.height); ow = Math.max(32, Math.round(k.width * s / 32) * 32); oh = Math.max(32, Math.round(k.height * s / 32) * 32); }
        var f = kotakW(k), po = data(k, ow, oh, function (x) { x.drawImage(A.draw(k, ow, oh), 0, 0); }), pb = data(k, 320, 320, function (x) { x.drawImage(A.draw(k, 320, 320), 0, 0); });
        return minta({ cara: 'pisah', jenis: jenis, wajah: f.px, orang: { w: ow, h: oh, px: po }, benda: pb, kerja: { w: kr.w, h: kr.h, px: px } }, [f.px.buffer, po.buffer, pb.buffer, px.buffer]);
      };
    }
    pk.lapor = lapor || null; return Promise.resolve(pk);
  };

  // Menyatukan foto, mask, dan perkiraan warna latar lama: warna tepi dibersihkan supaya tidak ada garis halo.
  function potongan(k, mask, latar, W, H) {
    var c = A.canvas(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(k.width / W > 2 ? A.draw(k, W, H) : k, 0, 0, W, H);
    var m = A.canvas(W, H), mx = m.getContext('2d', { willReadFrequently: true }); mx.imageSmoothingQuality = 'high'; mx.drawImage(mask, 0, 0, W, H); var b = A.canvas(W, H), bx = b.getContext('2d', { willReadFrequently: true }); bx.drawImage(latar, 0, 0, W, H);
    var im = x.getImageData(0, 0, W, H), d = im.data, a = mx.getImageData(0, 0, W, H).data, l = bx.getImageData(0, 0, W, H).data;
    for (var i = 0; i < d.length; i += 4) { var t = a[i + 3]; if (t > 4 && t < 250 && l[i + 3] > 200) { var al = t / 255, s = 1 - al, q0 = Math.max(al, 0.25); d[i] = (d[i] - s * l[i]) / q0; d[i + 1] = (d[i + 1] - s * l[i + 1]) / q0; d[i + 2] = (d[i + 2] - s * l[i + 2]) / q0; } d[i + 3] = t; }
    x.putImageData(im, 0, 0); return c;
  }
  // Dipakai studio desain: kanvas foto -> kanvas yang sama dengan latar transparan.
  A.potongLatar = async function (k, maju) {
    var w = await A.pekerjaLatar(function (d) { if (!maju) return; if (d.unduh != null) maju(0.05 + d.unduh * 0.6, 'Mengunduh model pemisah, sekali saja (' + Math.round(d.unduh * 100) + '%)'); else if (d.tahap === 'pisah') maju(0.74, 'Memisahkan objek dari latarnya…'); }), h = await w.pisah(k, 'auto'), m = A.canvas(h.w, h.h), im = new ImageData(h.w, h.h), n = 0;
    for (var i = 0; i < h.a.length; i++) { im.data[i * 4 + 3] = h.a[i]; if (h.a[i] > 128) n++; } if (n < h.a.length * 0.004) throw A.userError('Objeknya tidak terdeteksi dengan jelas. Coba foto lain yang objeknya lebih tegas.'); m.getContext('2d').putImageData(im, 0, 0);
    var l = A.canvas(h.latar.w, h.latar.h); l.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(h.latar.px), h.latar.w, h.latar.h), 0, 0); return potongan(k, m, l, k.width, k.height);
  };
  A.register('hapus-background', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); }, kanvas = q(root, '[data-stage]'), ctx = kanvas.getContext('2d'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), prog = A.progress(q(root, '[data-progress]')), foto = null, mask = null, maskAwal = null, latarLama = null, latarFoto = null, pratinjau = null, lalu = [], S = { w: 1, h: 1 }, kuas = 'pindah', giliran = 0;
    var jenis = A.seg(root, 'jenis', function () { if (foto) pisah(); }), isi = A.seg(root, 'latar', segar), warna = A.warna(q(root, '[data-warna=latar]'), '#ffffff', segar), kasar = by('kuas'), geser = by('tepi');
    A.slider(kasar); A.slider(geser, function (v) { return +v ? (v > 0 ? '+' : '') + v : '0'; });
    var gb = q(root, '[data-kuas]'); gb.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (!b) return; kuas = b.dataset.v; A.$$('button[data-v]', gb).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); kanvas.style.touchAction = kuas === 'pindah' ? 'auto' : 'none'; kanvas.style.cursor = kuas === 'pindah' ? 'default' : 'crosshair'; });
    async function pisah() {
      var g = ++giliran; run.disabled = true; A.msg(msg, ''); out.hidden = true; prog.set(0.03, 'Menyiapkan…'); q(root, '[data-kerja]').classList.add('menunggu');
      try {
        var w = await A.pekerjaLatar(function (d) { if (g !== giliran) return; if (d.unduh != null) prog.set(0.05 + d.unduh * 0.6, 'Mengunduh model pemisah, sekali saja (' + Math.round(d.unduh * 100) + '%)'); else if (d.tahap === 'pisah') prog.set(0.72, d.jenis === 'orang' ? 'Memisahkan orang dari latar…' : 'Memisahkan objek dari latar…'); else if (d.tahap === 'rapikan') prog.set(0.9, 'Merapikan tepi…'); });
        var h = await w.pisah(foto, jenis.value); if (g !== giliran) return;
        maskAwal = A.canvas(h.w, h.h); var im = new ImageData(h.w, h.h), n = 0; for (var i = 0; i < h.a.length; i++) { im.data[i * 4 + 3] = h.a[i]; if (h.a[i] > 128) n++; } maskAwal.getContext('2d').putImageData(im, 0, 0);
        latarLama = A.canvas(h.latar.w, h.latar.h); latarLama.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(h.latar.px), h.latar.w, h.latar.h), 0, 0); mask = salin(maskAwal); lalu = []; geser.value = 0; geser.dispatchEvent(new Event('change')); q(geser.parentNode, 'output').textContent = '0';
        if (n < h.a.length * 0.004) A.msg(msg, 'Objeknya tidak terdeteksi dengan jelas. Coba pilih jenis yang lain, atau pakai kuas Kembalikan untuk menandainya sendiri.', 'warn'); run.disabled = false; baru();
      } catch (e) { if (g === giliran) A.msg(msg, e.user ? e.message : 'Gagal memisahkan latar: ' + e.message, 'crit'); }
      if (g === giliran) { prog.hide(); q(root, '[data-kerja]').classList.remove('menunggu'); }
    }
    function salin(c) { var x = A.canvas(c.width, c.height); x.getContext('2d').drawImage(c, 0, 0); return x; }
    function maskJadi() { var g = +geser.value; if (!g) return mask; // geser tepi ke dalam atau ke luar
      var c = salin(mask), x = c.getContext('2d', { willReadFrequently: true }), im = x.getImageData(0, 0, c.width, c.height), d = im.data, a = new Float32Array(c.width * c.height), i; for (i = 0; i < a.length; i++) a[i] = d[i * 4 + 3]; var b = A.boxBlur(a, c.width, c.height, Math.max(1, Math.abs(g) * Math.max(c.width, c.height) / 1600), 2), at = g < 0 ? 200 : 12, bt = g < 0 ? 250 : 90; for (i = 0; i < a.length; i++) { var v = Math.max(0, Math.min(1, (b[i] - at) / (bt - at))) * 255; d[i * 4 + 3] = g < 0 ? Math.min(a[i], v) : Math.max(a[i], v); } x.putImageData(im, 0, 0); return c; }
    function baru() { if (!mask) return; var z = A.fit(foto.width, foto.height, 1000, 8e5); S = z; pratinjau = potongan(foto, maskJadi(), latarLama, z.w, z.h); segar(); }
    var tb = 0; geser.addEventListener('input', function () { clearTimeout(tb); tb = setTimeout(baru, 60); });
    function lukisLatar(c, W, H) {
      if (isi.value === 'warna') { c.fillStyle = warna.value; c.fillRect(0, 0, W, H); }
      else if (isi.value === 'kabur') { c.drawImage(kaburAsli(W, H), 0, 0, W, H); }
      else if (isi.value === 'foto' && latarFoto) { var z = Math.max(W / latarFoto.width, H / latarFoto.height); c.imageSmoothingQuality = 'high'; c.drawImage(latarFoto, (W - latarFoto.width * z) / 2, (H - latarFoto.height * z) / 2, latarFoto.width * z, latarFoto.height * z); }
    }
    function kaburAsli(W, H) { var n = Math.max(W, H), k = A.draw(foto, Math.max(2, W / n * 46), Math.max(2, H / n * 46)); while (Math.max(k.width, k.height) < n / 2) { var t = A.canvas(k.width * 2, k.height * 2), x = t.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(k, 0, 0, t.width, t.height); k = t; } return k; }
    function segar() { if (!foto) return; kanvas.width = S.w; kanvas.height = S.h; kanvas.classList.toggle('papan-catur', isi.value === 'kosong' || isi.value === 'foto' && !latarFoto); q(root, '[data-latar-foto]').hidden = isi.value !== 'foto'; if (!pratinjau) { ctx.drawImage(foto, 0, 0, S.w, S.h); return; } lukisLatar(ctx, S.w, S.h); ctx.drawImage(pratinjau, 0, 0); }
    A.drop(q(root, '[data-latar-foto]'), async function (fs) { try { latarFoto = await A.bukaFoto(fs[0], 6e6); q(root, '[data-latar-foto] b').textContent = fs[0].name; segar(); } catch (e) { A.msg(msg, e.message, 'crit'); } });
    // ---------- kuas ----------
    var gores = null;
    function pos(e) { var r = kanvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, r.width]; }
    kanvas.addEventListener('pointerdown', function (e) { if (kuas === 'pindah' || !mask || e.button) return; e.preventDefault(); lalu.push(salin(mask)); if (lalu.length > 12) lalu.shift(); gores = pos(e); try { kanvas.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } sapu(gores, gores); });
    kanvas.addEventListener('pointermove', function (e) { if (!gores) return; var b = pos(e); sapu(gores, b); gores = b; });
    ['pointerup', 'pointercancel'].forEach(function (n) { kanvas.addEventListener(n, function () { if (gores) { gores = null; baru(); } }); });
    function sapu(a, b) {
      var lebar = kasar.value / a[2], x = mask.getContext('2d'); x.save(); x.globalCompositeOperation = kuas === 'hapus' ? 'destination-out' : 'source-over'; x.lineCap = 'round'; x.lineWidth = lebar * mask.width; x.strokeStyle = '#000'; x.beginPath(); x.moveTo(a[0] * mask.width, a[1] * mask.height); x.lineTo(b[0] * mask.width + 0.01, b[1] * mask.height); x.stroke(); x.restore();
      // umpan balik cepat di pratinjau tanpa menghitung ulang seluruh gambar
      var r = Math.ceil(lebar * S.w / 2) + 2, x0 = Math.max(0, Math.floor(Math.min(a[0], b[0]) * S.w - r)), y0 = Math.max(0, Math.floor(Math.min(a[1], b[1]) * S.h - r)), w = Math.min(S.w - x0, Math.ceil(Math.abs(a[0] - b[0]) * S.w + r * 2)), h = Math.min(S.h - y0, Math.ceil(Math.abs(a[1] - b[1]) * S.h + r * 2)), y = pratinjau.getContext('2d'); if (w < 1 || h < 1) return;
      y.save(); y.beginPath(); y.rect(x0, y0, w, h); y.clip(); if (kuas === 'hapus') { y.globalCompositeOperation = 'destination-out'; y.lineCap = 'round'; y.lineWidth = lebar * S.w; y.beginPath(); y.moveTo(a[0] * S.w, a[1] * S.h); y.lineTo(b[0] * S.w + 0.01, b[1] * S.h); y.stroke(); } else { var t = A.canvas(w, h), tx = t.getContext('2d'); tx.drawImage(mask, x0 / S.w * mask.width, y0 / S.h * mask.height, w / S.w * mask.width, h / S.h * mask.height, 0, 0, w, h); tx.globalCompositeOperation = 'source-in'; tx.drawImage(foto, x0 / S.w * foto.width, y0 / S.h * foto.height, w / S.w * foto.width, h / S.h * foto.height, 0, 0, w, h); y.clearRect(x0, y0, w, h); y.drawImage(t, x0, y0); } y.restore(); segar();
    }
    q(root, '[data-urung]').addEventListener('click', function () { if (lalu.length) { mask = lalu.pop(); baru(); } }); q(root, '[data-awal]').addEventListener('click', function () { if (maskAwal) { lalu.push(mask); mask = salin(maskAwal); baru(); } });
    var st = A.satuFoto(root, function (k) { foto = k; pratinjau = null; mask = null; S = A.fit(k.width, k.height, 1000, 8e5); segar(); pisah(); }, { maksPx: 12e6 });
    function batas(c) { var d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data, a = c.width, b = c.height, e = 0, f = 0; for (var y = 0; y < c.height; y++) for (var x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 12) { if (x < a) a = x; if (x > e) e = x; if (y < b) b = y; if (y > f) f = y; } return e >= a ? { x: a, y: b, w: e - a + 1, h: f - b + 1 } : null; }
    run.addEventListener('click', async function () {
      A.busy(run, true); A.msg(msg, ''); await new Promise(function (r) { setTimeout(r, 30); });
      try {
        var W = foto.width, H = foto.height, c = potongan(foto, maskJadi(), latarLama, W, H), kosong = isi.value === 'kosong' || isi.value === 'foto' && !latarFoto;
        if (by('pas').checked) { var b = batas(c); if (b) { var m = Math.round(Math.max(b.w, b.h) * 0.03), t = A.canvas(b.w + m * 2, b.h + m * 2); t.getContext('2d').drawImage(c, m - b.x, m - b.y); c = t; } }
        if (!kosong) { var u = A.canvas(c.width, c.height), x = u.getContext('2d'); lukisLatar(x, u.width, u.height); x.drawImage(c, 0, 0); c = u; }
        var r = await A.simpanKanvas(c, A.baseName(st.file.name) + (kosong ? '-tanpa-latar' : '-latar-baru'), kosong ? 'image/png' : 'image/jpeg', 0.94); A.hasilFoto(out, r, kosong ? 'Latar transparan' : '', c.width, c.height);
      } catch (e) { A.msg(msg, e.message, 'crit'); }
      A.busy(run, false);
    });
  });
})();

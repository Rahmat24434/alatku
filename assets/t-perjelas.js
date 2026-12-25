/* Alatku: perjelas dan perbesar foto dengan jaringan peningkat resolusi (sr-gl.js), atau penajam biasa bila tidak ada kartu grafis. */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(r, s) { return r.querySelector(s); }
  // Pembanding sebelum/sesudah: dua kanvas bertumpuk dengan garis yang bisa digeser.
  A.pembanding = function (wadah, sebelum, sesudah) {
    wadah.textContent = ''; var a = A.h('div', { class: 'banding' }), r = A.h('input', { type: 'range', min: 0, max: 100, value: 50, 'aria-label': 'Geser untuk membandingkan sebelum dan sesudah' }), g = A.h('i', { 'aria-hidden': 'true' }), t1 = A.h('span', { class: 'b-ket kiri', text: 'Sebelum' }), t2 = A.h('span', { class: 'b-ket kanan', text: 'Sesudah' });
    sesudah.className = 'b-dasar'; sebelum.className = 'b-atas'; [sesudah, sebelum, g, t1, t2, r].forEach(function (x) { a.appendChild(x); }); function atur() { sebelum.style.clipPath = 'inset(0 ' + (100 - r.value) + '% 0 0)'; g.style.left = r.value + '%'; } r.addEventListener('input', atur); atur(); wadah.appendChild(a); wadah.hidden = false;
  };
  function biasa(k, W, H, ku) { // tanpa kartu grafis: perbesar halus lalu tajamkan terang-gelapnya
    var c = A.canvas(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(k, 0, 0, W, H); var im = x.getImageData(0, 0, W, H), d = im.data, n = W * H, L = new Float32Array(n), i, j; for (i = 0, j = 0; i < n; i++, j += 4) L[i] = d[j] * 0.299 + d[j + 1] * 0.587 + d[j + 2] * 0.114;
    var r = Math.max(1, Math.round(W / k.width * 1.2)), b = A.boxBlur(L, W, H, r, 2), b2 = A.boxBlur(L, W, H, r * 6, 2); for (i = 0, j = 0; i < n; i++, j += 4) { var s = (L[i] - b[i]) * 1.6 * ku + (L[i] - b2[i]) * 0.25 * ku; if (Math.abs(L[i] - b[i]) < 1.2) s *= 0.2; d[j] += s; d[j + 1] += s; d[j + 2] += s; } x.putImageData(im, 0, 0); return c;
  }
  A.register('perjelas-foto', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); }, foto = null, msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), batal = q(root, '[data-batal]'), prog = A.progress(q(root, '[data-progress]')), hasil = q(root, '[data-hasil]'), stop = false, ket = q(root, '[data-ket]'), kini = null; // kini: { ai, dasar, W, H }
    var kuat = by('kuat'), skala = by('skala'); A.slider(kuat, function (v) { return v + '%'; });
    function target() { var s = +skala.value, W = foto.width * (s || 1), H = foto.height * (s || 1), f = A.fit(W, H, 8000, matchMedia('(max-width:760px)').matches ? 16e6 : 28e6); return { W: f.w, H: f.h, s: s }; }
    function terang() { if (!foto) return; var t = target(); ket.textContent = 'Foto asli ' + foto.width + '×' + foto.height + ' px, hasilnya ' + t.W + '×' + t.H + ' px.'; }
    skala.addEventListener('input', terang);
    var st = A.satuFoto(root, function (k) { foto = k; kini = null; hasil.hidden = true; skala.value = Math.max(k.width, k.height) > 1800 ? '0' : Math.max(k.width, k.height) > 700 ? '2' : '4'; terang(); }, { maksPx: 16e6, kabari: false });
    batal.addEventListener('click', function () { stop = true; batal.disabled = true; });
    run.addEventListener('click', async function () {
      if (!foto) return; A.busy(run, true, 'Memperjelas…'); A.msg(msg, ''); out.hidden = true; hasil.hidden = true; stop = false; batal.hidden = false; batal.disabled = false; prog.set(0.02, 'Menyiapkan…'); await new Promise(function (r) { setTimeout(r, 30); });
      var t = target(), ai = null, t0 = 0, cat = '';
      try {
        // ukuran masukan jaringan: keluarannya selalu 4x, jadi untuk foto besar masukannya dikecilkan dulu
        var z = Math.min(1, t.W / (foto.width * 4) * (t.s === 4 ? 1 : 2)), px = foto.width * foto.height * z * z, maks = matchMedia('(max-width:760px)').matches ? 6e5 : 1.4e6; if (px > maks) z *= Math.sqrt(maks / px); if (foto.width * z * 4 < t.W * 0.98 && t.s !== 4) z = Math.min(1, t.W / (foto.width * 4));
        var masuk = A.draw(foto, foto.width * z, foto.height * z, '#ffffff');
        try { var y = await A.superRes(masuk, function (f, th) { if (th === 'unduh') prog.set(0.02 + f * 0.13, 'Mengunduh model penajam 2,4 MB, sekali saja'); else { if (!t0) t0 = performance.now() - 1; var sisa = f > 0.08 && f < 1 ? Math.ceil((performance.now() - t0) / f * (1 - f) / 1000) : 0; prog.set(0.15 + f * 0.83, 'Memperjelas ' + Math.round(f * 100) + '%' + (sisa > 2 ? ', sekitar ' + sisa + ' detik lagi' : '')); } }, function () { return stop; }); ai = y.width === t.W && y.height === t.H ? y : A.draw(y, t.W, t.H); }
        catch (e) { if (e.message !== 'TANPA_GPU' && !/shader|link/.test(e.message)) throw e; ai = biasa(foto, t.W, t.H, 1); cat = 'Browser ini tidak bisa memakai kartu grafis, jadi dipakai penajam biasa. Hasil terbaik ada di Chrome atau Edge terbaru.'; }
        var d = A.canvas(t.W, t.H), dx = d.getContext('2d'); dx.fillStyle = '#fff'; dx.fillRect(0, 0, t.W, t.H); dx.imageSmoothingQuality = 'high'; dx.drawImage(foto, 0, 0, t.W, t.H); kini = { ai: ai, dasar: d, W: t.W, H: t.H }; tampil(); if (cat) A.msg(msg, cat, 'warn');
      } catch (e) { A.msg(msg, e.user && e.message === 'Dibatalkan.' ? 'Dibatalkan.' : e.user ? e.message : 'Gagal memperjelas: ' + e.message, e.message === 'Dibatalkan.' ? 'warn' : 'crit'); }
      prog.hide(); batal.hidden = true; A.busy(run, false);
    });
    function campur() { var c = A.canvas(kini.W, kini.H), x = c.getContext('2d'); x.drawImage(kini.dasar, 0, 0); x.globalAlpha = kuat.value / 100; x.drawImage(kini.ai, 0, 0); return c; }
    async function tampil() {
      var c = campur(), f = A.fit(kini.W, kini.H, 1600, 2.4e6), a = A.canvas(f.w, f.h), b = A.canvas(f.w, f.h); a.getContext('2d').drawImage(kini.dasar, 0, 0, f.w, f.h); b.getContext('2d').imageSmoothingQuality = 'high'; b.getContext('2d').drawImage(c, 0, 0, f.w, f.h); A.pembanding(hasil, a, b);
      try { var r = await A.simpanKanvas(c, A.baseName(st.file.name) + '-jelas', by('fmt').value, 0.93); A.result(out, { chip: { text: 'Selesai', kind: 'good' }, detail: kini.W + '×' + kini.H + ' px · ' + A.bytes(r.blob.size), buttons: [{ label: 'Unduh', onClick: function () { A.save(r.blob, r.name); } }] }); } catch (e) { A.msg(msg, e.message, 'crit'); }
    }
    var tk = 0; [kuat, by('fmt')].forEach(function (x) { x.addEventListener('input', function () { if (!kini) return; clearTimeout(tk); tk = setTimeout(tampil, 160); }); });
  });
})();

/* Alatku — nulis online: teks ketikan menjadi gambar tulisan tangan di atas kertas bergaris. */
(function () {
  'use strict';
  var A = window.Alatku, W = 1240, H = 1754;
  // [kode, nama, ukuran dasar terhadap jarak garis, geser garis dasar]
  var F = { biasa: ['nothing-you-could-do', 0.72, 0.1], santai: ['over-the-rainbow', 0.66, 0.1], bulat: ['indie-flower', 0.8, 0.12], sambung: ['cedarville-cursive', 0.72, 0.1], hias: ['homemade-apple', 0.52, 0.1], cepat: ['reenie-beanie', 1.02, 0.12], cetak: ['patrick-hand', 0.86, 0.14] };
  var dimuat = {};
  function muat(k) { return dimuat[k] || (dimuat[k] = new FontFace('tulis-' + k, 'url(' + A.url('tulis-' + F[k][0] + '.woff2') + ')').load().then(function (f) { document.fonts.add(f); return 'tulis-' + k; })); }
  function acakDari(b) { return function () { b = (b * 1664525 + 1013904223) % 4294967296; return b / 4294967296 - 0.5; }; }
  A.register('nulis-online', function (root) {
    var isi = root.querySelector('[data-isi]'), wadah = root.querySelector('[data-lembar]'), ket = root.querySelector('[data-ket]'), font = root.querySelector('[data-font]'), kertas = root.querySelector('[data-kertas]'), uk = root.querySelector('[data-ukuran]'), tinta = A.seg(root, 'tinta', tunda), rapi = root.querySelector('[data-rapi]'), t = 0, lembar = [], ke = 0;
    A.slider(uk, function (v) { return v + '%'; }); A.slider(rapi, function (v) { return ['rapi', 'biasa', 'agak miring', 'terburu-buru'][v]; });
    function alas(x) {
      var g = kertas.value, jarak = 54, y; x.fillStyle = '#fdfdfa'; x.fillRect(0, 0, W, H);
      if (g === 'polos') return jarak;
      x.lineWidth = 1.6; x.strokeStyle = '#a9c3e6';
      if (g === 'kotak') { for (y = 14; y < H; y += 54) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); } for (y = 26; y < W; y += 54) { x.beginPath(); x.moveTo(y, 0); x.lineTo(y, H); x.stroke(); } return jarak; }
      for (y = 176; y < H - 60; y += jarak) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
      x.strokeStyle = '#e58f8f'; x.beginPath(); x.moveTo(148, 0); x.lineTo(148, H); if (g === 'folio') { x.moveTo(W - 90, 0); x.lineTo(W - 90, H); } x.stroke();
      return jarak;
    }
    function lukis() {
      var n = ++ke;
      muat(font.value).then(function (nama) {
        if (n !== ke) return;
        var f = F[font.value], jarak = 54, px = Math.round(jarak * f[1] * uk.value / 100), kiri = kertas.value === 'polos' ? 110 : kertas.value === 'kotak' ? 80 : 172, kanan = W - (kertas.value === 'folio' ? 104 : 70), g = +rapi.value, R = acakDari(20271), awalY = kertas.value === 'kotak' ? 14 + 54 * 3 : 176, x, c, y = 1e9, baris = 0;
        lembar = [];
        function baru() { c = A.canvas(W, H); x = c.getContext('2d'); alas(x); x.font = px + 'px "' + nama + '"'; x.fillStyle = { hitam: '#23262e', biru: '#1c3f9e', merah: '#b3262e' }[tinta.value]; x.textBaseline = 'alphabetic'; y = awalY; lembar.push(c); }
        function turun() { y += jarak; baris++; if (y > H - 70) baru(); }
        baru();
        var spasi = x.measureText('n').width * 0.75;
        isi.value.replace(/\t/g, '      ').split('\n').forEach(function (b, i) {
          if (i) turun();
          if (lembar.length > 12) return;
          var masuk = /^ */.exec(b)[0].length, px0 = kiri + masuk * spasi * 0.6 + R() * 6 * g;
          b.trim().split(/ +/).forEach(function (k) {
            if (!k) return; var lb = x.measureText(k).width;
            if (px0 + lb > kanan && px0 > kiri + 20) { turun(); if (lembar.length > 12) return; px0 = kiri + R() * 8 * g; }
            while (lb > kanan - px0 && k.length > 1) { var m = k.length - 1; while (m > 1 && x.measureText(k.slice(0, m)).width > kanan - px0) m--; gores(k.slice(0, m), px0); k = k.slice(m); turun(); px0 = kiri; lb = x.measureText(k).width; }
            gores(k, px0); px0 += lb + spasi * (1 + R() * 0.35 * g);
          });
        });
        function gores(k, a) { x.save(); x.translate(a, y - jarak * f[2] + R() * 3.2 * g); x.rotate(R() * 0.012 * g); x.fillText(k, 0, 0); x.restore(); }
        wadah.textContent = ''; lembar.slice(0, 12).forEach(function (l, i) { l.setAttribute('role', 'img'); l.setAttribute('aria-label', 'Lembar ' + (i + 1)); wadah.appendChild(l); });
        ket.textContent = lembar.length > 12 ? 'Teksnya lebih dari 12 lembar. Yang ditampilkan 12 lembar pertama.' : lembar.length + ' lembar.'; lembar = lembar.slice(0, 12);
      }).catch(function () { A.msg(root.querySelector('[data-msg]'), 'Huruf tulisan tangan gagal dimuat. Periksa koneksi internet, lalu coba lagi.', 'crit'); });
    }
    function tunda() { clearTimeout(t); t = setTimeout(lukis, 220); }
    [isi, uk, rapi].forEach(function (n) { n.addEventListener('input', tunda); }); [font, kertas].forEach(function (n) { n.addEventListener('change', tunda); });
    root.addEventListener('click', async function (e) {
      var g = e.target.closest('[data-png]'), d = e.target.closest('[data-pdf]'); if (!g && !d) return;
      var b = g || d; A.busy(b, true);
      try {
        if (g) { var it = []; for (var i = 0; i < lembar.length; i++) it.push({ name: 'tulisan-' + (i + 1) + '.png', blob: await A.toBlob(lembar[i], 'image/png') }); if (it.length === 1) await A.save(it[0].blob, 'tulisan.png'); else await A.save(await A.zip(it), 'tulisan.zip'); }
        else { var L = await A.lib('pdflib'), pdf = await L.PDFDocument.create(); for (var k = 0; k < lembar.length; k++) { var j = await pdf.embedJpg(await (await A.toBlob(lembar[k], 'image/jpeg', 0.88)).arrayBuffer()), h = pdf.addPage([595.28, 841.89]); h.drawImage(j, { x: 0, y: 0, width: 595.28, height: 841.89 }); } await A.save(new Blob([await pdf.save()], { type: 'application/pdf' }), 'tulisan.pdf'); }
      } catch (err) { A.msg(root.querySelector('[data-msg]'), A.pdfError(err), 'crit'); }
      A.busy(b, false);
    });
    lukis();
  });
})();

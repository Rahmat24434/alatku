/* Alatku: pembuat barcode dan pembaca QR/barcode dari kamera atau foto. */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(r, s) { return r.querySelector(s); }
  function muat(f, g) { return window[g] ? Promise.resolve(window[g]) : new Promise(function (res, rej) { var s = document.createElement('script'); s.src = A.url(f); s.onload = function () { res(window[g]); }; s.onerror = function () { rej(A.userError('Komponen alat gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.')); }; document.head.appendChild(s); }); }

  // ======================= BARCODE =======================
  var JENIS = {
    CODE128: { n: 'Code 128', contoh: 'BRG-00125', ket: 'Huruf, angka, dan simbol. Cocok untuk kode barang toko, gudang, dan inventaris.', cek: function (v) { return /^[\x20-\x7e]{1,60}$/.test(v) || 'Hanya huruf latin, angka, dan simbol biasa.'; } },
    EAN13: { n: 'EAN-13 (kemasan produk)', contoh: '899123456789', ket: '12 atau 13 angka. Kode 899 adalah awalan Indonesia, tetapi nomor resminya hanya dari GS1 Indonesia.', cek: function (v) { return cekDigit(v, 13); } },
    EAN8: { n: 'EAN-8 (kemasan kecil)', contoh: '8991234', ket: '7 atau 8 angka.', cek: function (v) { return cekDigit(v, 8); } },
    UPC: { n: 'UPC-A', contoh: '01234567890', ket: '11 atau 12 angka, dipakai di Amerika.', cek: function (v) { return cekDigit(v, 12); } },
    CODE39: { n: 'Code 39', contoh: 'ASET-2027', ket: 'Huruf besar, angka, dan - . $ / + % spasi. Banyak dipakai untuk label aset.', cek: function (v) { return /^[0-9A-Z\-. $/+%]{1,40}$/.test(v.toUpperCase()) || 'Code 39 hanya menerima huruf besar, angka, dan - . $ / + %.'; }, ubah: function (v) { return v.toUpperCase(); } },
    ITF14: { n: 'ITF-14 (kardus)', contoh: '1899123456789', ket: '13 atau 14 angka untuk kemasan karton.', cek: function (v) { return cekDigit(v, 14); } },
    ITF: { n: 'Interleaved 2 of 5', contoh: '123456', ket: 'Angka dengan jumlah digit genap.', cek: function (v) { return /^(\d\d)+$/.test(v) || 'Isi angka dengan jumlah digit genap.'; } },
    codabar: { n: 'Codabar', contoh: 'A12345B', ket: 'Angka yang diapit huruf A sampai D. Dipakai perpustakaan lama.', cek: function (v) { return /^[A-D]?[0-9\-$:/.+]+[A-D]?$/i.test(v) || 'Isi angka, boleh diapit huruf A sampai D.'; } },
  };
  function digit(d) { var s = 0; for (var i = d.length - 1, b = 3; i >= 0; i--, b = 4 - b) s += +d[i] * b; return (10 - s % 10) % 10; }
  function cekDigit(v, n) { if (!/^\d+$/.test(v) || (v.length !== n && v.length !== n - 1)) return 'Isi ' + (n - 1) + ' atau ' + n + ' angka.'; if (v.length === n && digit(v.slice(0, -1)) !== +v[n - 1]) return 'Angka terakhir (angka cek) seharusnya ' + digit(v.slice(0, -1)) + '.'; return true; }
  A.register('buat-barcode', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); }, isi = by('isi'), jns = by('jenis'), msg = q(root, '[data-msg]'), pra = q(root, '[data-pra]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), JB = null, t = 0;
    [isi, jns, by('teks'), by('tinggi'), by('tebal')].forEach(function (x) { x.addEventListener('input', function () { clearTimeout(t); t = setTimeout(lihat, 120); }); });
    jns.addEventListener('change', function () { var J = JENIS[jns.value]; q(root, '[data-ket]').textContent = J.ket; if (JENIS[jns.value].cek(baris()[0] || '') !== true) isi.value = J.contoh; lihat(); });
    A.slider(by('tinggi'), function (v) { return v + ' px'; }); A.slider(by('tebal'));
    function baris() { return isi.value.split('\n').map(function (x) { var s = x.trim(), J = JENIS[jns.value]; return J.ubah ? J.ubah(s) : s; }).filter(Boolean); }
    function svg(v) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); JB(s, v, { format: jns.value, displayValue: by('teks').checked, height: +by('tinggi').value, width: +by('tebal').value, margin: 12, fontOptions: '', font: 'monospace', fontSize: 18, background: '#ffffff', lineColor: '#000000' }); return s; }
    function kanvas(v, z) { var c = document.createElement('canvas'); JB(c, v, { format: jns.value, displayValue: by('teks').checked, height: by('tinggi').value * z, width: by('tebal').value * z, margin: 12 * z, font: 'monospace', fontSize: 18 * z, background: '#ffffff', lineColor: '#000000' }); return c; }
    async function lihat() {
      out.hidden = true; try { JB = JB || await muat('jsbarcode.js', 'JsBarcode'); } catch (e) { A.msg(msg, e.message, 'crit'); return; }
      var b = baris(), J = JENIS[jns.value], sal = b.map(function (v) { return [v, J.cek(v)]; }).filter(function (x) { return x[1] !== true; }); pra.textContent = ''; run.disabled = !b.length || !!sal.length;
      if (!b.length) { A.msg(msg, ''); return; } if (sal.length) { A.msg(msg, '"' + sal[0][0] + '": ' + sal[0][1], 'warn'); return; } A.msg(msg, '');
      try { pra.appendChild(svg(b[0])); if (b.length > 1) pra.appendChild(A.h('p', { class: 'hint', text: 'Contoh dari baris pertama. Total ' + b.length + ' barcode.' })); } catch (e) { A.msg(msg, 'Isi ini tidak bisa dibuat menjadi ' + J.n + '.', 'warn'); run.disabled = true; }
    }
    run.addEventListener('click', async function () {
      A.busy(run, true); try {
        var b = baris(), it = []; for (var i = 0; i < b.length; i++) it.push({ blob: await A.toBlob(kanvas(b[i], 3), 'image/png'), name: 'barcode-' + b[i].replace(/[^\w.-]+/g, '-') + '.png' });
        var tb = b.length > 1 ? [{ label: 'Unduh semua PNG (ZIP)', onClick: async function () { A.save(await A.zip(it), 'barcode.zip'); } }] : [{ label: 'Unduh PNG', onClick: function () { A.save(it[0].blob, it[0].name); } }, { label: 'Unduh SVG', ghost: true, onClick: function () { A.save(new Blob([new XMLSerializer().serializeToString(svg(b[0]))], { type: 'image/svg+xml' }), it[0].name.replace('.png', '.svg')); } }];
        tb.push({ label: 'Lembar label A4 (PDF)', ghost: true, onClick: function () { lembar(b); } }); A.result(out, { chip: { text: 'Selesai', kind: 'good' }, detail: b.length + ' barcode ' + JENIS[jns.value].n, buttons: tb });
      } catch (e) { A.msg(msg, 'Gagal membuat barcode: ' + e.message, 'crit'); } A.busy(run, false);
    });
    async function lembar(b) { // 3 kolom x 8 baris label; satu barcode memenuhi satu lembar
      var L = await A.lib('pdflib'), doc = await L.PDFDocument.create(), mm = 72 / 25.4, W = 210 * mm, H = 297 * mm, kol = 3, bar = 8, lw = 63.5 * mm, lh = 33.9 * mm, x0 = (W - kol * lw) / 2, y0 = (H - bar * lh) / 2, isiL = b.length === 1 ? Array(kol * bar).fill(b[0]) : b, sm = {}, pg = null; doc.setProducer('Alatku');
      for (var i = 0; i < isiL.length; i++) { var k = i % (kol * bar); if (!k) pg = doc.addPage([W, H]); if (!sm[isiL[i]]) { var c = kanvas(isiL[i], 4); sm[isiL[i]] = [await doc.embedPng(new Uint8Array(await (await A.toBlob(c, 'image/png')).arrayBuffer())), c.width / c.height]; } var s = sm[isiL[i]], w = lw * 0.9, h = w / s[1]; if (h > lh * 0.86) { h = lh * 0.86; w = h * s[1]; } pg.drawImage(s[0], { x: x0 + (k % kol) * lw + (lw - w) / 2, y: H - y0 - (Math.floor(k / kol) + 1) * lh + (lh - h) / 2, width: w, height: h }); }
      A.save(new Blob([await doc.save()], { type: 'application/pdf' }), 'label-barcode-a4.pdf');
    }
    q(root, '[data-ket]').textContent = JENIS[jns.value].ket; lihat();
  });

  // ======================= SCAN QR / BARCODE =======================
  function tlv(s) { var o = {}, i = 0; while (i + 4 <= s.length) { var n = parseInt(s.substr(i + 2, 2), 10); if (isNaN(n)) return null; o[s.substr(i, 2)] = s.substr(i + 4, n); i += 4 + n; } return i === s.length ? o : null; }
  // Mengenali isi kode: tautan, WiFi, kontak, QRIS, email, telepon, lokasi, atau teks.
  function kenali(t) {
    var m, h = { jenis: 'Teks', baris: [], tombol: [] };
    if (/^https?:\/\//i.test(t)) { var u; try { u = new URL(t); } catch (e) { return h; } h.jenis = 'Tautan'; h.baris = [['Situs', u.hostname]]; if (/^xn--|\.xn--/.test(u.hostname)) h.awas = 'Alamat ini memakai huruf tiruan. Hati-hati, bisa jadi situs palsu.'; else if (/^(bit\.ly|s\.id|tinyurl\.com|t\.co|cutt\.ly|shorturl\.at|rb\.gy|is\.gd|goo\.su|tiny\.cc)$/i.test(u.hostname)) h.awas = 'Ini tautan pendek, jadi tujuan aslinya tidak terlihat. Buka hanya kalau kamu percaya sumbernya.'; else if (u.protocol === 'http:') h.awas = 'Tautan ini tidak memakai koneksi aman (https). Jangan mengisi kata sandi di sana.'; h.tombol.push(['Buka tautan', function () { window.open(t, '_blank', 'noopener'); }]); return h; }
    if (/^WIFI:/i.test(t)) { var g = function (k) { var x = t.match(new RegExp('[:;]' + k + ':((?:\\\\.|[^;\\\\])*)', 'i')); return x ? x[1].replace(/\\(.)/g, '$1') : ''; }; h.jenis = 'WiFi'; h.baris = [['Nama WiFi', g('S')], ['Kata sandi', g('P') || 'tanpa sandi'], ['Keamanan', g('T') || 'terbuka']]; if (g('P')) h.tombol.push(['Salin sandi', function () { A.copy(g('P')); }]); return h; }
    if (/^000201/.test(t) && (m = tlv(t))) { h.jenis = m['26'] || m['51'] ? 'QRIS' : 'Kode pembayaran'; h.baris = [['Nama penerima', m['59'] || '-'], ['Kota', m['60'] || '-'], ['Jenis', m['01'] === '12' ? 'dinamis (sekali pakai)' : 'statis (dipakai berulang)']]; if (m['54']) h.baris.push(['Nominal', 'Rp' + A.num(+m['54'])]); if (m['51']) { var y = tlv(m['51']); if (y && y['02']) h.baris.push(['NMID', y['02']]); } h.awas = 'Cocokkan nama penerima dengan nama tokonya sebelum membayar. Halaman ini hanya membaca, tidak melakukan pembayaran.'; return h; }
    if (/^BEGIN:VCARD/i.test(t)) { var f = function (k) { var x = t.match(new RegExp('^' + k + '[^:\\n]*:(.*)$', 'im')); return x ? x[1].trim().replace(/;/g, ' ') : ''; }; h.jenis = 'Kontak'; h.baris = [['Nama', f('FN') || f('N')], ['Telepon', f('TEL')], ['Email', f('EMAIL')], ['Organisasi', f('ORG')]].filter(function (r) { return r[1]; }); h.tombol.push(['Simpan kontak (.vcf)', function () { A.save(new Blob([t], { type: 'text/vcard' }), (f('FN') || 'kontak') + '.vcf'); }]); return h; }
    if (/^(mailto:|MATMSG:)/i.test(t)) { h.jenis = 'Email'; m = t.match(/(?:mailto:|TO:)([^?;]+)/i); h.baris = [['Alamat', m ? m[1] : t]]; return h; }
    if (/^tel:/i.test(t)) { h.jenis = 'Nomor telepon'; h.baris = [['Nomor', t.slice(4)]]; return h; }
    if (/^geo:/i.test(t)) { h.jenis = 'Lokasi'; m = t.match(/geo:(-?[\d.]+),(-?[\d.]+)/i); if (m) { h.baris = [['Koordinat', m[1] + ', ' + m[2]]]; h.tombol.push(['Buka peta', function () { window.open('https://www.google.com/maps?q=' + m[1] + ',' + m[2], '_blank', 'noopener'); }]); } return h; }
    return h;
  }
  A._kenaliKode = kenali;
  A.register('scan-qr', function (root) {
    var msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), video = q(root, 'video'), kotak = q(root, '[data-kamera]'), mulai = q(root, '[data-mulai]'), alur = null, jalan = false, Z = null, det = null, akhir = '', riw = [], sinyal = q(root, '[data-senter]');
    async function pembaca() {
      if (Z || det) return;
      if ('BarcodeDetector' in window) { try { var fs = await window.BarcodeDetector.getSupportedFormats(); if (fs.indexOf('qr_code') >= 0 && fs.indexOf('ean_13') >= 0) { det = new window.BarcodeDetector({ formats: fs.filter(function (f) { return f !== 'unknown'; }) }); } } catch (e) { det = null; } }
      Z = await muat('zxing.js', 'ZXingWASM'); await Z.prepareZXingModule({ overrides: { locateFile: function (f, pre) { return /\.wasm$/.test(f) ? A.url('zxing_reader.wasm') : pre + f; } }, fireImmediately: true });
    }
    var NF = { qr_code: 'QR', QRCode: 'QR', ean_13: 'EAN-13', EAN13: 'EAN-13', 'EAN-13': 'EAN-13', code_128: 'Code 128', Code128: 'Code 128', data_matrix: 'Data Matrix', pdf417: 'PDF417', aztec: 'Aztec' };
    async function bacaKanvas(c, teliti) {
      if (det && !teliti) { try { var d = await det.detect(c); if (d.length) return d.map(function (x) { return { t: x.rawValue, f: NF[x.format] || x.format }; }); } catch (e) { /* lanjut ke zxing */ } }
      var im = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height), r = await Z.readBarcodes(im, { tryHarder: !!teliti, tryRotate: true, tryInvert: !!teliti, tryDownscale: true, maxNumberOfSymbols: teliti ? 10 : 2 }); return r.filter(function (x) { return x.isValid !== false && x.text; }).map(function (x) { return { t: x.text, f: NF[x.format] || x.format }; });
    }
    function tampil(hs) {
      out.textContent = ''; out.hidden = false;
      hs.forEach(function (x) { var k = kenali(x.t), dl = A.h('dl', { class: 'k-rinci' }, k.baris.map(function (r) { return A.h('div', null, [A.h('dt', { text: r[0] }), A.h('dd', { text: r[1] })]); })); out.appendChild(A.h('div', { class: 'hasil-kode' }, [A.h('div', { class: 'result-head' }, [A.h('span', { class: 'chip good', text: k.jenis }), A.h('span', { class: 'result-detail', text: x.f })]), k.baris.length ? dl : null, A.h('p', { class: 'big-out mono', text: x.t }), k.awas ? A.h('p', { class: 'msg warn', text: k.awas }) : null, A.h('div', { class: 'actions' }, k.tombol.map(function (b) { return A.h('button', { type: 'button', class: 'btn btn-primary btn-sm', text: b[0], onclick: b[1] }); }).concat(A.h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Salin isi', onclick: function () { A.copy(x.t); } })))])); if (riw.indexOf(x.t) < 0) riw.unshift(x.t); });
      var rw = q(root, '[data-riwayat]'); rw.hidden = riw.length < 2; q(rw, 'ol').textContent = ''; riw.slice(0, 50).forEach(function (t) { q(rw, 'ol').appendChild(A.h('li', { class: 'mono', text: t.length > 120 ? t.slice(0, 120) + '…' : t })); });
      try { out.scrollIntoView({ block: 'nearest' }); } catch (e) { /* abaikan */ }
    }
    q(root, '[data-salin-riwayat]').addEventListener('click', function () { A.copy(riw.join('\n')); });
    A.drop(q(root, '[data-drop]'), gambar); A.tempelFoto(gambar);
    async function gambar(fs) {
      henti(); A.msg(msg, 'Membaca kode…'); var hs = [];
      try { await pembaca(); for (var i = 0; i < fs.length; i++) { var k = await A.bukaFoto(fs[i]), f = A.fit(k.width, k.height, 1600), r = await bacaKanvas(A.draw(k, f.w, f.h), true); if (!r.length && k.width > 1700) r = await bacaKanvas(A.draw(k, k.width, k.height), true); if (!r.length) { var c2 = A.draw(k, A.fit(k.width, k.height, 700).w, A.fit(k.width, k.height, 700).h); r = await bacaKanvas(c2, true); } hs = hs.concat(r); }
        if (hs.length) { A.msg(msg, ''); tampil(hs); } else { out.hidden = true; A.msg(msg, 'Tidak ada QR atau barcode yang terbaca. Coba potong fotonya supaya kodenya lebih besar, atau foto ulang dengan cahaya cukup.', 'warn'); }
      } catch (e) { A.msg(msg, e.user ? e.message : 'Gagal membaca: ' + e.message, 'crit'); }
    }
    function henti() { jalan = false; if (alur) alur.getTracks().forEach(function (t) { t.stop(); }); alur = null; kotak.hidden = true; mulai.textContent = 'Buka kamera'; }
    mulai.addEventListener('click', async function () {
      if (alur) { henti(); return; } A.msg(msg, '');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { A.msg(msg, 'Browser ini tidak bisa membuka kamera. Pilih foto QR-nya saja.', 'crit'); return; }
      try { alur = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false }); } catch (e) { A.msg(msg, e.name === 'NotAllowedError' ? 'Izin kamera ditolak. Izinkan lewat ikon gembok di bilah alamat, atau pilih foto QR-nya.' : 'Kamera tidak bisa dibuka. Pilih foto QR-nya saja.', 'crit'); return; }
      mulai.textContent = 'Tutup kamera'; kotak.hidden = false; video.srcObject = alur; try { await video.play(); } catch (e) { /* abaikan */ } var tr = alur.getVideoTracks()[0], cap = tr.getCapabilities ? tr.getCapabilities() : {}; sinyal.hidden = !cap.torch; var nyala = false; sinyal.onclick = function () { nyala = !nyala; tr.applyConstraints({ advanced: [{ torch: nyala }] }).catch(function () {}); };
      try { await pembaca(); } catch (e) { A.msg(msg, e.message, 'crit'); henti(); return; }
      jalan = true; akhir = ''; var c = A.canvas(4, 4);
      (async function putar() { while (jalan && alur) { if (video.videoWidth) { var f = A.fit(video.videoWidth, video.videoHeight, 960); c.width = f.w; c.height = f.h; c.getContext('2d', { willReadFrequently: true }).drawImage(video, 0, 0, f.w, f.h); try { var r = await bacaKanvas(c, false); if (jalan && r.length && r[0].t !== akhir) { akhir = r[0].t; if (navigator.vibrate) navigator.vibrate(60); tampil(r); if (!q(root, '[data-terus]').checked) { henti(); return; } } } catch (e) { /* bingkai berikutnya */ } } await new Promise(function (s) { setTimeout(s, 90); }); } })();
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden && alur) henti(); });
  });
})();

/* Alatku: potong, putar, foto kotak tanpa crop, watermark, edit warna, dan efek sketsa. */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(r, s) { return r.querySelector(s); }
  function atur(root) { try { return JSON.parse(root.dataset.atur || '{}'); } catch (e) { return {}; } }
  // Memutar/membalik kanvas sumber: putar dalam 90 derajat, miring dalam derajat bebas.
  function ubahArah(k, putar, bh, bv, miring) {
    var p = ((putar % 4) + 4) % 4, W = p % 2 ? k.height : k.width, H = p % 2 ? k.width : k.height;
    if (!p && !bh && !bv && !miring) return k;
    var c = A.canvas(W, H), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.translate(W / 2, H / 2);
    if (miring) { var a = miring * Math.PI / 180, z = Math.max(Math.abs(Math.cos(a)) + Math.abs(Math.sin(a)) * H / W, Math.abs(Math.cos(a)) + Math.abs(Math.sin(a)) * W / H); x.rotate(a); x.scale(z, z); }
    x.scale(bh ? -1 : 1, bv ? -1 : 1); x.rotate(p * Math.PI / 2); x.drawImage(k, -k.width / 2, -k.height / 2);
    return c;
  }

  // ======================= POTONG =======================
  A.register('crop-foto', function (root, p) {
    var o = atur(root), kanvas = q(root, '[data-stage]'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]');
    var ar = { p: 0, h: false, v: false }, asal = null, kini = null, rasio = o.bulat ? 1 : null;
    var iw = document.getElementById(p + 'w'), ih = document.getElementById(p + 'h'), fmt = document.getElementById(p + 'fmt'), mir = document.getElementById(p + 'miring'), tepi = document.getElementById(p + 'tepi');
    var bidang = A.potong(kanvas, { onUbah: function (k) { if (iw && document.activeElement !== iw) iw.value = k.w; if (ih && document.activeElement !== ih) ih.value = k.h; } });
    function susun(kotak) {
      kini = ubahArah(asal, ar.p, ar.h, ar.v, +(mir ? mir.value : 0));
      bidang.isi({ W: kini.width, H: kini.height, rasio: rasio, bulat: !!o.bulat, kotak: kotak, latar: function (c, w, h) { c.drawImage(kini, 0, 0, w, h); } });
    }
    var st = A.satuFoto(root, function (k, f) { asal = k; ar = { p: 0, h: false, v: false }; if (mir) { mir.value = 0; mir.dispatchEvent(new Event('input')); } if (fmt) fmt.value = A.tipeAsal(f); susun(); });
    if (mir) A.slider(mir, function (v) { return v + '°'; });
    if (mir) mir.addEventListener('input', function () { if (asal) susun(bidang.kotak); });
    if (tepi) A.slider(tepi, function (v) { return +v ? v + '%' : 'tanpa'; });
    A.$$('[data-rasio] button', root).forEach(function (b) { b.addEventListener('click', function () { A.$$('[data-rasio] button', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); var v = b.dataset.v.split(':'); rasio = v.length === 2 ? v[0] / v[1] : null; if (asal) bidang.rasio(rasio); }); });
    A.$$('[data-arah]', root).forEach(function (b) { b.addEventListener('click', function () { if (!asal) return; var d = b.dataset.arah; if (d === 'kiri') ar.p--; else if (d === 'kanan') ar.p++; else if (d === 'h') ar.h = !ar.h; else if (d === 'v') ar.v = !ar.v; else { ar = { p: 0, h: false, v: false }; if (mir) { mir.value = 0; mir.dispatchEvent(new Event('input')); } } susun(); }); });
    [iw, ih].forEach(function (inp) { if (inp) inp.addEventListener('change', function () { if (!asal) return; var k = bidang.kotak, w = Math.max(1, +iw.value || k.w), h = Math.max(1, +ih.value || k.h); if (rasio) { if (inp === iw) h = w / rasio; else w = h * rasio; } bidang.set({ x: k.x, y: k.y, w: w, h: h }); iw.value = bidang.kotak.w; ih.value = bidang.kotak.h; }); });
    var wt = q(root, '[data-warna=tepi]'), wTepi = wt ? A.warna(wt, '#ffffff') : null;
    run.addEventListener('click', async function () {
      A.msg(msg, '');
      try {
        var k = bidang.kotak, c = A.canvas(k.w, k.h), x = c.getContext('2d'), nm = A.baseName(st.file.name);
        if (o.bulat) { var t = (+tepi.value || 0) / 100 * k.w; x.beginPath(); x.ellipse(k.w / 2, k.h / 2, k.w / 2, k.h / 2, 0, 0, 7); x.clip(); x.drawImage(kini, -k.x, -k.y); if (t) { x.lineWidth = t * 2; x.strokeStyle = wTepi.value; x.beginPath(); x.ellipse(k.w / 2, k.h / 2, k.w / 2, k.h / 2, 0, 0, 7); x.stroke(); } }
        else x.drawImage(kini, -k.x, -k.y);
        var r = await A.simpanKanvas(c, nm + (o.bulat ? '-bulat' : '-potong'), o.bulat ? 'image/png' : fmt.value);
        A.hasilFoto(out, r, '', k.w, k.h);
      } catch (e) { A.msg(msg, e.message, 'crit'); }
    });
  });

  // ======================= PUTAR / BALIK =======================
  A.register('putar-foto', function (root, p) {
    var ar = { p: 0, h: false, v: false }, pra = q(root, '[data-pra]'), contoh = null;
    function lihat() { if (!contoh) return; var c = ubahArah(contoh, ar.p, ar.h, ar.v, 0); pra.textContent = ''; c.className = 'preview papan-catur'; pra.appendChild(c); pra.hidden = false; }
    A.$$('[data-arah]', root).forEach(function (b) { b.addEventListener('click', function () { var d = b.dataset.arah; if (d === 'kiri') ar.p--; else if (d === 'kanan') ar.p++; else if (d === 'balik') ar.p += 2; else ar[d] = !ar[d]; lihat(); }); });
    A.banyakFoto(root, {
      zip: 'foto-diputar.zip',
      onPilih: async function (fs) { contoh = null; pra.hidden = true; if (fs[0]) try { var k = await A.bukaFoto(fs[0]); contoh = A.draw(k, A.fit(k.width, k.height, 720).w, A.fit(k.width, k.height, 720).h); lihat(); } catch (e) { /* ditangani saat diproses */ } },
      olah: async function (f, k) { if (!(ar.p % 4) && !ar.h && !ar.v) throw Object.assign(A.userError('Pilih dulu arah putar atau baliknya.'), { stop: true }); var c = ubahArah(k, ar.p, ar.h, ar.v, 0), r = await A.simpanKanvas(c, A.baseName(f.name) + '-putar', A.tipeAsal(f)); r.meta = c.width + '×' + c.height + ' px, ' + A.bytes(r.blob.size); return r; },
    });
  });

  // ======================= FOTO TANPA CROP =======================
  function latarKabur(k, W, H) { // latar dari foto itu sendiri, dikaburkan dan sedikit digelapkan
    var c = A.canvas(W, H), x = c.getContext('2d'), z = Math.max(W / k.width, H / k.height) * 1.12, n = 28, kec = A.draw(k, Math.max(4, Math.round(k.width * z / (Math.max(W, H) / n))), Math.max(4, Math.round(k.height * z / (Math.max(W, H) / n)))), b = kec;
    while (Math.max(b.width, b.height) < Math.max(W, H) / 2) { var t = A.canvas(b.width * 2, b.height * 2), tx = t.getContext('2d'); tx.imageSmoothingQuality = 'high'; tx.drawImage(b, 0, 0, t.width, t.height); b = t; }
    x.imageSmoothingQuality = 'high'; x.drawImage(b, (W - k.width * z) / 2, (H - k.height * z) / 2, k.width * z, k.height * z); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, 0, W, H); return c;
  }
  A.latarKabur = latarKabur;
  A.register('foto-tanpa-crop', function (root, p) {
    var warna = A.warna(q(root, '[data-warna=latar]'), '#ffffff', lihat), cara = A.seg(root, 'cara', lihat), pra = q(root, '[data-pra]'), contoh = null, ruang = document.getElementById(p + 'ruang'), rasio = document.getElementById(p + 'rasio'), sudut = document.getElementById(p + 'sudut');
    A.slider(ruang, function (v) { return v + '%'; }); A.slider(sudut, function (v) { return v + '%'; });
    [ruang, rasio, sudut].forEach(function (x) { x.addEventListener('input', lihat); });
    function buat(k, sisi) {
      var r = rasio.value.split(':'), rr = r[0] / r[1], W = rr >= 1 ? sisi : Math.round(sisi * rr), H = rr >= 1 ? Math.round(sisi / rr) : sisi, m = 1 - ruang.value / 100, z = Math.min(W * m / k.width, H * m / k.height), w = k.width * z, h = k.height * z;
      var c = cara.value === 'kabur' ? latarKabur(k, W, H) : A.canvas(W, H), x = c.getContext('2d');
      if (cara.value === 'warna') { x.fillStyle = warna.value; x.fillRect(0, 0, W, H); }
      x.save(); A.kotakBulat(x, (W - w) / 2, (H - h) / 2, w, h, Math.min(w, h) * sudut.value / 100); x.clip(); x.drawImage(A.draw(k, w, h), (W - w) / 2, (H - h) / 2, w, h); x.restore();
      return c;
    }
    function lihat() { if (!contoh) return; var c = buat(contoh, 640); pra.textContent = ''; c.className = 'preview'; pra.appendChild(c); pra.hidden = false; }
    A.banyakFoto(root, {
      zip: 'foto-tanpa-crop.zip',
      onPilih: async function (fs) { contoh = null; pra.hidden = true; if (fs[0]) try { var k = await A.bukaFoto(fs[0]), f = A.fit(k.width, k.height, 900); contoh = A.draw(k, f.w, f.h); lihat(); } catch (e) { /* ditangani saat diproses */ } },
      olah: async function (f, k) { var sisi = Math.min(3000, Math.max(1080, k.width, k.height)), c = buat(k, sisi), r = await A.simpanKanvas(c, A.baseName(f.name) + '-tanpa-crop', 'image/jpeg', 0.92); r.meta = c.width + '×' + c.height + ' px, ' + A.bytes(r.blob.size); return r; },
    });
  });

  // ======================= WATERMARK =======================
  A.register('watermark-foto', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); }, jenis = A.seg(root, 'jenis', lihat), pola = by('pola'), teks = by('teks'), besar = by('besar'), pekat = by('pekat'), huruf = by('huruf'), logo = null, contoh = null, pra = q(root, '[data-pra]');
    var warna = A.warna(q(root, '[data-warna=teks]'), '#ffffff', lihat);
    A.presets(q(root, '[data-presets]'), teks, function () { lihat(); });
    A.slider(besar, function (v) { return v + '%'; }); A.slider(pekat, function (v) { return v + '%'; });
    [pola, teks, besar, pekat].forEach(function (x) { x.addEventListener('input', lihat); }); huruf.addEventListener('change', function () { A.muatHuruf(huruf.value).then(lihat); });
    var ktp = q(root, '[data-ktp]');
    if (ktp) q(ktp, 'button').addEventListener('click', function () { var u = by('untuk').value.trim() || 'pendaftaran', t = new Date(); teks.value = 'HANYA UNTUK ' + u.toUpperCase() + ' ' + t.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }); teks.dispatchEvent(new Event('input')); pola.value = 'ulang'; lihat(); });
    A.drop(q(root, '[data-logo]'), async function (fs) { try { logo = await A.bukaFoto(fs[0], 2e6); q(root, '[data-logo] b').textContent = fs[0].name; lihat(); } catch (e) { A.toast(e.message); } });
    function cap(W, H) { // satu cap watermark pada kanvas sendiri
      var m = Math.min(W, H) * besar.value / 100;
      if (jenis.value === 'logo') { if (!logo) return null; var z = m * 2.4 / Math.max(logo.width, logo.height); return A.draw(logo, logo.width * z, logo.height * z); }
      var baris = teks.value.split('\n').filter(function (b) { return b.trim(); }); if (!baris.length) return null;
      var c = A.canvas(4, 4), x = c.getContext('2d'), u = Math.max(8, m * 0.45); x.font = A.fontCss(huruf.value, u); var w = 0; baris.forEach(function (b) { w = Math.max(w, x.measureText(b).width); });
      c.width = Math.ceil(w + u); c.height = Math.ceil(baris.length * u * 1.25 + u * 0.4); x.font = A.fontCss(huruf.value, u); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
      var gelap = parseInt(warna.value.slice(1, 3), 16) * 0.3 + parseInt(warna.value.slice(3, 5), 16) * 0.59 + parseInt(warna.value.slice(5, 7), 16) * 0.11 < 128;
      baris.forEach(function (b, i) { var y = u * 0.8 + i * u * 1.25; x.strokeStyle = gelap ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.45)'; x.lineWidth = u * 0.07; x.strokeText(b, c.width / 2, y); x.fillStyle = warna.value; x.fillText(b, c.width / 2, y); });
      return c;
    }
    function tempel(k) {
      var W = k.width, H = k.height, c = A.canvas(W, H), x = c.getContext('2d'); x.drawImage(k, 0, 0); var m = cap(W, H); if (!m) return c;
      x.globalAlpha = pekat.value / 100; var a = Math.min(W, H) * 0.03;
      if (pola.value === 'ulang') {
        x.translate(W / 2, H / 2); x.rotate(-Math.PI / 7); var R = Math.hypot(W, H) / 2, dx = m.width * 1.18, dy = m.height * 2.1, baris = 0;
        for (var y = -R; y < R + dy; y += dy, baris++) for (var xx = -R - (baris % 2 ? dx / 2 : 0); xx < R + dx; xx += dx) x.drawImage(m, xx, y - m.height / 2);
      } else if (pola.value === 'miring') { var z = Math.min(1.6, Math.hypot(W, H) * 0.8 / m.width); x.translate(W / 2, H / 2); x.rotate(-Math.atan2(H, W)); x.drawImage(m, -m.width * z / 2, -m.height * z / 2, m.width * z, m.height * z); }
      else { var s = Math.min(1, (W - 2 * a) / m.width), mw = m.width * s, mh = m.height * s, v = pola.value; x.drawImage(m, v === 'tengah' ? (W - mw) / 2 : /kiri/.test(v) ? a : W - mw - a, v === 'tengah' ? (H - mh) / 2 : /atas/.test(v) ? a : H - mh - a, mw, mh); }
      return c;
    }
    function lihat() { if (!contoh) return; var c = tempel(contoh); pra.textContent = ''; c.className = 'preview'; pra.appendChild(c); pra.hidden = false; }
    A.muatHuruf(huruf.value).then(lihat);
    A.banyakFoto(root, {
      zip: 'foto-watermark.zip', sebelum: async function () { await A.muatHuruf(huruf.value); if (jenis.value === 'logo' && !logo) throw A.userError('Pilih dulu gambar logonya.'); if (jenis.value === 'teks' && !teks.value.trim()) throw A.userError('Tulis dulu teks watermarknya.'); },
      onPilih: async function (fs) { contoh = null; pra.hidden = true; if (fs[0]) try { var k = await A.bukaFoto(fs[0]), f = A.fit(k.width, k.height, 900); contoh = A.draw(k, f.w, f.h); lihat(); } catch (e) { /* ditangani saat diproses */ } },
      olah: async function (f, k) { var c = tempel(k), r = await A.simpanKanvas(c, A.baseName(f.name) + '-watermark', A.tipeAsal(f)); r.meta = c.width + '×' + c.height + ' px, ' + A.bytes(r.blob.size); return r; },
    });
  });

  // ======================= EDIT WARNA =======================
  var SETELAN = [['terang', 'Kecerahan'], ['kontras', 'Kontras'], ['bayangan', 'Area gelap'], ['sorotan', 'Area terang'], ['warna', 'Kepekatan warna'], ['hangat', 'Suhu warna'], ['pudar', 'Pudar'], ['tajam', 'Ketajaman'], ['vinyet', 'Tepi gelap']];
  var FILTER = {
    asli: ['Asli', {}], cerah: ['Cerah', { terang: 14, kontras: 8, bayangan: 18, warna: 12 }], hd: ['Jernih', { kontras: 16, bayangan: 14, sorotan: -10, warna: 14, tajam: 45 }], hangat: ['Hangat', { hangat: 26, terang: 6, warna: 8 }], dingin: ['Dingin', { hangat: -26, kontras: 6 }],
    hp: ['Hitam putih', { warna: -100, kontras: 12 }], noir: ['Noir', { warna: -100, kontras: 42, vinyet: 40, bayangan: -14 }], lawas: ['Lawas', { warna: -34, hangat: 34, pudar: 34, kontras: -6, vinyet: 22 }], sepia: ['Sepia', { warna: -100, sepia: 100, kontras: 6 }], pudar: ['Pudar', { pudar: 46, warna: -18, kontras: -10 }], dramatis: ['Dramatis', { kontras: 24, warna: -14, bayangan: 4, tajam: 34, vinyet: 34 }], pop: ['Pop', { warna: 52, kontras: 18, terang: 4 }],
  };
  function olahWarna(k, a) {
    var W = k.width, H = k.height, c = A.canvas(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(k, 0, 0);
    var im = x.getImageData(0, 0, W, H), d = im.data, L = new Float32Array(256), n = function (s) { return (a[s] || 0) / 100; };
    var kk = n('kontras'), f = kk >= 0 ? 1 + kk * 1.4 : 1 + kk * 0.8;
    for (var i = 0; i < 256; i++) {
      var v = i / 255; v = Math.pow(v, 1 - n('terang') * 0.55); // kecerahan lewat gamma supaya putih tidak langsung hangus
      var g = Math.pow(1 - v, 2.2), t = Math.pow(v, 2.2); v += n('bayangan') * 0.34 * g * Math.min(1, v * 6 + 0.25) + n('sorotan') * 0.3 * t;
      v = (v - 0.5) * f + 0.5; if (kk > 0) { var sv = Math.max(0, Math.min(1, v)); v = v * (1 - kk * 0.4) + (sv * sv * (3 - 2 * sv)) * kk * 0.4; }
      var pd = Math.max(0, n('pudar')); v = v * (1 - pd * 0.3) + pd * 0.14; L[i] = Math.max(0, Math.min(1, v)) * 255;
    }
    var sat = 1 + n('warna') * (n('warna') > 0 ? 1.2 : 1), h = n('hangat'), rr = 1 + h * 0.22, gg = 1 + h * 0.03, bb = 1 - h * 0.24, sp = n('sepia'), vg = n('vinyet'), cx = W / 2, cy = H / 2, md = cx * cx + cy * cy;
    for (var y = 0, j = 0; y < H; y++) for (var xx = 0; xx < W; xx++, j += 4) {
      var r = L[d[j]] * rr, gr = L[d[j + 1]] * gg, b = L[d[j + 2]] * bb, l = r * 0.299 + gr * 0.587 + b * 0.114;
      r = l + (r - l) * sat; gr = l + (gr - l) * sat; b = l + (b - l) * sat;
      if (sp) { r += (l * 1.07 + 18 - r) * sp; gr += (l * 0.93 + 6 - gr) * sp; b += (l * 0.74 - b) * sp; }
      if (vg) { var q2 = ((xx - cx) * (xx - cx) + (y - cy) * (y - cy)) / md, m = 1 - Math.max(0, q2 - 0.18) * 1.2 * vg; if (vg < 0) { m = Math.max(0, q2 - 0.18) * -1.2 * vg; r += (255 - r) * m; gr += (255 - gr) * m; b += (255 - b) * m; } else { r *= m; gr *= m; b *= m; } }
      d[j] = r; d[j + 1] = gr; d[j + 2] = b;
    }
    var tj = n('tajam');
    if (tj) { // unsharp mask pada terang-gelapnya saja, supaya warna tidak ikut berpinggir
      var lum = new Float32Array(W * H); for (i = 0, j = 0; i < lum.length; i++, j += 4) lum[i] = d[j] * 0.299 + d[j + 1] * 0.587 + d[j + 2] * 0.114;
      var bl = A.boxBlur(lum, W, H, Math.max(1, Math.round(Math.min(W, H) / 900)), 2), ku = tj > 0 ? tj * 1.5 : tj * 0.9;
      for (i = 0, j = 0; i < lum.length; i++, j += 4) { var s = (lum[i] - bl[i]) * ku; if (tj > 0 && Math.abs(lum[i] - bl[i]) < 1.5) continue; d[j] += s; d[j + 1] += s; d[j + 2] += s; }
    }
    x.putImageData(im, 0, 0); return c;
  }
  A.olahWarna = olahWarna;
  A.register('edit-foto', function (root, p) {
    var o = atur(root), kanvas = q(root, '[data-stage]'), a = {}, kecil = null, bersih = null, lihatAsli = false, st, msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), fmt = document.getElementById(p + 'fmt'), jadwal = 0;
    var isian = {}; SETELAN.forEach(function (s) { var x = document.getElementById(p + s[0]); if (!x) return; isian[s[0]] = x; A.slider(x, function (v) { return (v > 0 ? '+' : '') + v; }); x.addEventListener('input', function () { a[s[0]] = +x.value; gambar(); }); });
    var ft = q(root, '[data-filter]');
    function pakai(id, f) { a = Object.assign({}, FILTER[id][1]); SETELAN.forEach(function (s) { if (isian[s[0]]) { isian[s[0]].value = a[s[0]] || 0; isian[s[0]].dispatchEvent(new Event('input')); } }); a = Object.assign({}, FILTER[id][1]); A.$$('button', ft).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === id)); }); gambar(); }
    ft.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (b) pakai(b.dataset.v); });
    function gambar() { if (!jadwal) jadwal = requestAnimationFrame(function () { jadwal = 0; if (!kecil) return; var c = lihatAsli ? kecil : olahWarna(kecil, a); kanvas.width = c.width; kanvas.height = c.height; kanvas.getContext('2d').drawImage(c, 0, 0); }); }
    st = A.satuFoto(root, function (k, f) {
      var z = A.fit(k.width, k.height, 1000, 7e5); kecil = A.draw(k, z.w, z.h); fmt.value = A.tipeAsal(f) === 'image/png' && A.adaTransparan(k) ? 'image/png' : 'image/jpeg';
      A.$$('button', ft).forEach(function (b) { var t = A.fit(k.width, k.height, 96), c = olahWarna(A.draw(k, t.w, t.h), FILTER[b.dataset.v][1]), i = b.querySelector('canvas'); i.width = c.width; i.height = c.height; i.getContext('2d').drawImage(c, 0, 0); });
      pakai(o.filter || 'asli');
    });
    var bd = q(root, '[data-banding]');
    ['pointerdown', 'pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { bd.addEventListener(n, function () { lihatAsli = n === 'pointerdown'; gambar(); }); });
    q(root, '[data-reset]').addEventListener('click', function () { pakai('asli'); });
    run.addEventListener('click', async function () { A.busy(run, true); A.msg(msg, ''); await new Promise(function (r) { setTimeout(r, 30); }); try { var c = olahWarna(st.kanvas, a), r = await A.simpanKanvas(c, A.baseName(st.file.name) + '-edit', fmt.value); A.hasilFoto(out, r, '', c.width, c.height); } catch (e) { A.msg(msg, e.message, 'crit'); } A.busy(run, false); });
  });

  // ======================= SKETSA =======================
  function sketsa(k, gaya, tebal, halus) {
    var W = k.width, H = k.height, n = W * H, c = A.canvas(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(k, 0, 0);
    var im = x.getImageData(0, 0, W, H), d = im.data, L = new Float32Array(n), i, j, u = Math.min(W, H);
    for (i = 0, j = 0; i < n; i++, j += 4) L[i] = d[j] * 0.299 + d[j + 1] * 0.587 + d[j + 2] * 0.114;
    var t = tebal / 50; // 1 = sedang
    if (gaya === 'tinta' || gaya === 'kartun') {
      var r1 = Math.max(1, Math.round(u / 1100 * (0.6 + halus / 60))), a = A.boxBlur(L, W, H, r1, 2), b = A.boxBlur(L, W, H, Math.max(r1 + 1, Math.round(r1 * 2.4)), 2), tepi = new Float32Array(n);
      for (i = 0; i < n; i++) { var g = (1 + 14 * t) * a[i] - 14 * t * b[i], ep = gaya === 'tinta' ? 118 : 70; tepi[i] = g > ep ? 1 : 1 + Math.tanh((g - ep) * 0.035); }
      if (gaya === 'tinta') for (i = 0, j = 0; i < n; i++, j += 4) d[j] = d[j + 1] = d[j + 2] = Math.max(0, Math.min(1, tepi[i])) * 255;
      else {
        // penghalusan ala bilateral (guided filter terhadap diri sendiri), lalu terang-gelap dibagi beberapa tingkat
        var ch = [0, 1, 2].map(function (o) { var s = new Float32Array(n); for (i = 0; i < n; i++) s[i] = d[i * 4 + o]; for (var z = 0; z < 2; z++) s = tuntun(s, W, H, Math.max(2, Math.round(u / 130)), 500); return s; }), tk = 7;
        for (i = 0, j = 0; i < n; i++, j += 4) { var l = ch[0][i] * 0.299 + ch[1][i] * 0.587 + ch[2][i] * 0.114, lp = l / 255 * tk, fl = Math.floor(lp), fr = lp - fl, sm = fr < 0.4 ? 0 : fr > 0.6 ? 1 : (fr - 0.4) * 5, lq = (fl + sm) / tk * 255, m = l > 1 ? lq / l : 1, e = Math.max(0, Math.min(1, tepi[i])); for (var o2 = 0; o2 < 3; o2++) { var v = lq + (ch[o2][i] * m - lq) * 1.35; d[j + o2] = v * (0.15 + 0.85 * e); } }
      }
      x.putImageData(im, 0, 0); return c;
    }
    var bl = A.boxBlur(L, W, H, Math.max(2, u / (150 - halus)), 3), gam = 0.7 + t * 1.5;
    for (i = 0, j = 0; i < n; i++, j += 4) {
      var s = Math.min(1, (L[i] + 14) / (bl[i] + 14)); s = Math.pow(s, gam * 1.6); var nada = Math.pow(L[i] / 255, 0.55); s *= 0.5 + 0.5 * Math.min(1, nada * 1.12);
      if (gaya === 'warna') { for (var q3 = 0; q3 < 3; q3++) { var w = d[j + q3], lebih = 255 - (255 - w) * 0.62; d[j + q3] = lebih * s; } } else d[j] = d[j + 1] = d[j + 2] = Math.min(255, s * 262);
    }
    x.putImageData(im, 0, 0); return c;
  }
  // guided filter terhadap diri sendiri: menghaluskan tekstur, menjaga tepi
  function tuntun(I, W, H, r, eps) {
    var n = W * H, m = A.boxBlur(I, W, H, r, 1), II = new Float32Array(n), i; for (i = 0; i < n; i++) II[i] = I[i] * I[i]; var mm = A.boxBlur(II, W, H, r, 1), a = new Float32Array(n), b = new Float32Array(n);
    for (i = 0; i < n; i++) { var v = mm[i] - m[i] * m[i]; a[i] = v / (v + eps); b[i] = m[i] * (1 - a[i]); } a = A.boxBlur(a, W, H, r, 1); b = A.boxBlur(b, W, H, r, 1); for (i = 0; i < n; i++) II[i] = a[i] * I[i] + b[i]; return II;
  }
  A.register('foto-ke-sketsa', function (root, p) {
    var kanvas = q(root, '[data-stage]'), gaya = A.seg(root, 'gaya', jadwalkan), tb = document.getElementById(p + 'tebal'), hl = document.getElementById(p + 'halus'), kecil = null, t = 0, run = q(root, '[data-run]'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]');
    A.slider(tb); A.slider(hl); tb.addEventListener('input', jadwalkan); hl.addEventListener('input', jadwalkan);
    function jadwalkan() { clearTimeout(t); t = setTimeout(function () { if (!kecil) return; var c = sketsa(kecil, gaya.value, +tb.value, +hl.value); kanvas.width = c.width; kanvas.height = c.height; kanvas.getContext('2d').drawImage(c, 0, 0); }, 40); }
    var st = A.satuFoto(root, function (k) { var z = A.fit(k.width, k.height, 1100, 8e5); kecil = A.draw(k, z.w, z.h); jadwalkan(); }, { maksPx: 9e6 });
    run.addEventListener('click', async function () { A.busy(run, true, 'Menggambar…'); A.msg(msg, ''); await new Promise(function (r) { setTimeout(r, 40); }); try { var c = sketsa(st.kanvas, gaya.value, +tb.value, +hl.value), r = await A.simpanKanvas(c, A.baseName(st.file.name) + '-sketsa', 'image/jpeg', 0.93); A.hasilFoto(out, r, '', c.width, c.height); } catch (e) { A.msg(msg, e.message, 'crit'); } A.busy(run, false); });
  });
})();

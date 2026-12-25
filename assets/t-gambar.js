/* Alatku: ubah format gambar, SVG ke PNG, ikon ICO, GIF, kode warna, barcode, dan pembaca QR. */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(r, s) { return r.querySelector(s); }
  function atur(root) { try { return JSON.parse(root.dataset.atur || '{}'); } catch (e) { return {}; } }

  // ======================= UBAH FORMAT =======================
  A.register('ubah-format', function (root, p) {
    var o = atur(root), mutu = document.getElementById(p + 'mutu'), warna = q(root, '[data-warna=latar]') ? A.warna(q(root, '[data-warna=latar]'), '#ffffff') : null, sisi = document.getElementById(p + 'sisi');
    if (mutu) A.slider(mutu, function (v) { return v + '%'; });
    A.banyakFoto(root, {
      zip: 'hasil-' + A.EXT[o.ke].slice(1) + '.zip',
      saring: function (f) { return A.isImage(f); },
      olah: async function (f, k) {
        var m = sisi ? +sisi.value : 0, c = k; if (m && Math.max(k.width, k.height) > m) { var z = A.fit(k.width, k.height, m); c = A.draw(k, z.w, z.h); }
        var r = await A.simpanKanvas(c, A.baseName(f.name), o.ke, mutu ? mutu.value / 100 : 1, warna && warna.value); r.meta = c.width + '×' + c.height + ' px, ' + A.bytes(f.size) + ' jadi ' + A.bytes(r.blob.size); return r;
      },
    });
  });

  // ======================= SVG KE PNG =======================
  A.register('svg-ke-png', function (root, p) {
    var lebar = document.getElementById(p + 'lebar'), fmt = document.getElementById(p + 'fmt'), latar = A.warna(q(root, '[data-warna=latar]'), '');
    A.presets(q(root, '[data-presets]'), lebar);
    async function bacaSvg(teks) { // memastikan SVG punya ukuran supaya bisa digambar tajam pada ukuran berapa pun
      var d = new DOMParser().parseFromString(teks, 'image/svg+xml'), s = d.documentElement; if (!s || s.nodeName.toLowerCase() !== 'svg' || d.querySelector('parsererror')) throw A.userError('Isi file ini bukan SVG yang valid.');
      var vb = (s.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number), w = parseFloat(s.getAttribute('width')), h = parseFloat(s.getAttribute('height')); if (/%/.test(s.getAttribute('width') || '')) w = NaN; if (/%/.test(s.getAttribute('height') || '')) h = NaN;
      if (vb.length !== 4 || vb.some(isNaN)) { vb = [0, 0, w || 300, h || 150]; s.setAttribute('viewBox', vb.join(' ')); } if (!w && !h) { w = vb[2]; h = vb[3]; } else if (!w) w = h * vb[2] / vb[3]; else if (!h) h = w * vb[3] / vb[2];
      s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); return { s: s, w: w, h: h };
    }
    async function buat(teks, nama) {
      var x = await bacaSvg(teks), L = Math.max(1, Math.min(8000, +lebar.value || 1024)), T = Math.round(L * x.h / x.w); if (L * T > 40e6) throw A.userError('Ukuran hasil terlalu besar. Kecilkan lebarnya.'); x.s.setAttribute('width', L); x.s.setAttribute('height', T);
      var u = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(x.s)], { type: 'image/svg+xml' })), im = new Image(); await new Promise(function (res, rej) { im.onload = res; im.onerror = function () { rej(A.userError('SVG ini tidak bisa digambar oleh browser.')); }; im.src = u; }); var c = A.canvas(L, T); c.getContext('2d').drawImage(im, 0, 0, L, T); URL.revokeObjectURL(u);
      if (latar.value || fmt.value === 'image/jpeg') { var t = A.canvas(L, T), tx = t.getContext('2d'); tx.fillStyle = latar.value || '#ffffff'; tx.fillRect(0, 0, L, T); tx.drawImage(c, 0, 0); c = t; }
      var r = await A.simpanKanvas(c, nama, fmt.value); r.meta = L + '×' + T + ' px, ' + A.bytes(r.blob.size); return r;
    }
    A.banyakFoto(root, { zip: 'svg-ke-png.zip', tanpaBuka: true, saring: function (f) { return /svg/.test(f.type) || /\.svg$/i.test(f.name); }, olah: async function (f) { return buat(await f.text(), A.baseName(f.name)); } });
    var kd = document.getElementById(p + 'kode'), tb = q(root, '[data-kode]'); if (tb) tb.addEventListener('click', async function () { try { var r = await buat(kd.value, 'gambar'); A.hasilFoto(q(root, '[data-out]'), r, r.meta); } catch (e) { A.msg(q(root, '[data-msg]'), e.user ? e.message : 'Gagal: ' + e.message, 'crit'); } });
  });

  // ======================= ICO / FAVICON =======================
  A.register('gambar-ke-ico', function (root, p) {
    var sudut = document.getElementById(p + 'sudut'), latar = A.warna(q(root, '[data-warna=latar]'), '', lihat), pra = q(root, '[data-pra]'), foto = null, msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]');
    A.slider(sudut, function (v) { return v + '%'; }); sudut.addEventListener('input', lihat);
    function ikon(n) { var c = A.canvas(n, n), x = c.getContext('2d'), z = Math.min(n / foto.width, n / foto.height), w = foto.width * z, h = foto.height * z; if (+sudut.value) { A.kotakBulat(x, 0, 0, n, n, n * sudut.value / 100); x.clip(); } if (latar.value) { x.fillStyle = latar.value; x.fillRect(0, 0, n, n); } x.drawImage(A.draw(foto, w, h), (n - w) / 2, (n - h) / 2, w, h); return c; }
    function lihat() { if (!foto) return; pra.textContent = ''; [16, 32, 48, 128].forEach(function (n) { pra.appendChild(A.h('figure', null, [ikon(n), A.h('figcaption', { text: n + ' px' })])); }); pra.hidden = false; }
    var st = A.satuFoto(root, function (k) { foto = k; lihat(); });
    run.addEventListener('click', async function () {
      A.busy(run, true); A.msg(msg, '');
      try {
        var uk = A.$$('[data-uk] input:checked', root).map(function (x) { return +x.value; }); if (!uk.length) throw A.userError('Pilih minimal satu ukuran.');
        var png = []; for (var i = 0; i < uk.length; i++) png.push(new Uint8Array(await (await A.toBlob(ikon(uk[i]), 'image/png')).arrayBuffer()));
        var off = 6 + 16 * uk.length, dv = new DataView(new ArrayBuffer(off)); dv.setUint16(2, 1, true); dv.setUint16(4, uk.length, true);
        uk.forEach(function (n, j) { var b = 6 + j * 16; dv.setUint8(b, n >= 256 ? 0 : n); dv.setUint8(b + 1, n >= 256 ? 0 : n); dv.setUint16(b + 4, 1, true); dv.setUint16(b + 6, 32, true); dv.setUint32(b + 8, png[j].length, true); dv.setUint32(b + 12, off, true); off += png[j].length; });
        var ico = new Blob([dv.buffer].concat(png), { type: 'image/x-icon' }), nm = A.baseName(st.file.name), html = '<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">';
        A.result(out, { chip: { text: 'Selesai', kind: 'good' }, detail: 'ICO berisi ' + uk.length + ' ukuran · ' + A.bytes(ico.size), body: [A.h('p', { class: 'hint', text: 'Untuk situs web, unduh paketnya lalu tempel kode ini di dalam <head>:' }), A.h('pre', { class: 'big-out mono kode', text: html })], buttons: [{ label: 'Unduh .ico', onClick: function () { A.save(ico, nm + '.ico'); } }, { label: 'Unduh paket situs (ZIP)', ghost: true, onClick: async function () { var it = [{ name: 'favicon.ico', blob: ico }]; for (var z of [[16, 'favicon-16.png'], [32, 'favicon-32.png'], [180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png']]) it.push({ name: z[1], blob: await A.toBlob(ikon(z[0]), 'image/png') }); it.push({ name: 'kode-head.html', blob: new Blob([html], { type: 'text/html' }) }); A.save(await A.zip(it), 'favicon.zip'); } }, { label: 'Salin kode', ghost: true, onClick: function () { A.copy(html); } }] });
      } catch (e) { A.msg(msg, e.message, 'crit'); }
      A.busy(run, false);
    });
  });

  // ======================= GIF =======================
  A.buatGif = async function (bingkai, lebar, tinggi, jeda, putar, prog) { // bingkai: fungsi async i -> kanvas; jeda dalam ms
    var G = await import(A.url('gifenc.js')), enc = G.GIFEncoder(), n = bingkai.n;
    for (var i = 0; i < n; i++) {
      if (prog) prog(i / n, i); await new Promise(function (r) { setTimeout(r, 0); });
      var c = await bingkai(i), d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, lebar, tinggi).data, pal = G.quantize(d, 256, { format: 'rgb565' }), idx = G.applyPalette(d, pal, 'rgb565');
      enc.writeFrame(idx, lebar, tinggi, { palette: pal, delay: Array.isArray(jeda) ? jeda[i] : jeda, repeat: putar });
    }
    enc.finish(); return new Blob([enc.bytes()], { type: 'image/gif' });
  };
  A.register('buat-gif', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); }, msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), prog = A.progress(q(root, '[data-progress]')), kanvas = q(root, '[data-stage]'), kerja = q(root, '[data-kerja]'), i = 0, t = 0, latar = A.warna(q(root, '[data-warna=latar]'), '#ffffff');
    A.slider(by('jeda'), function (v) { return A.num(v / 1000, 2) + ' detik'; });
    var daftar = A.fileList(q(root, '[data-list]'), { thumbs: true, onChange: function (it) { kerja.hidden = !it.length; run.disabled = it.length < 2; clearTimeout(t); i = 0; putar(); } });
    async function tambah(fs) { fs = fs.filter(A.isImage); var siap = []; for (var j = 0; j < fs.length; j++) { try { siap.push([fs[j], await A.bukaFoto(fs[j], 3e6)]); } catch (e) { A.msg(msg, fs[j].name + ' tidak bisa dibuka.', 'warn'); } } if (siap.length) { daftar.add(siap.map(function (x) { return x[0]; })).forEach(function (it, j) { it.k = siap[j][1]; }); daftar.render(); } }
    A.drop(q(root, '[data-drop]'), tambah); A.tempelFoto(tambah);
    function ukuran(maks) { var k = daftar.items[0].k, z = Math.min(1, maks / Math.max(k.width, k.height)); return [Math.max(2, Math.round(k.width * z)), Math.max(2, Math.round(k.height * z))]; }
    function satu(it, w, h) { var c = A.canvas(w, h), x = c.getContext('2d', { willReadFrequently: true }), z = by('pas').value === 'penuh' ? Math.max(w / it.k.width, h / it.k.height) : Math.min(w / it.k.width, h / it.k.height); x.fillStyle = latar.value; x.fillRect(0, 0, w, h); x.drawImage(A.draw(it.k, it.k.width * z, it.k.height * z), (w - it.k.width * z) / 2, (h - it.k.height * z) / 2); return c; }
    function urutan() { var it = daftar.items.slice(); if (by('bolak').checked && it.length > 2) it = it.concat(it.slice(1, -1).reverse()); return it; }
    function putar() { clearTimeout(t); var it = urutan(); if (!it.length || it.some(function (x) { return !x.k; })) return; var u = ukuran(420), c = satu(it[i % it.length], u[0], u[1]); kanvas.width = u[0]; kanvas.height = u[1]; kanvas.getContext('2d').drawImage(c, 0, 0); i++; t = setTimeout(putar, +by('jeda').value); }
    run.addEventListener('click', async function () { A.busy(run, true); A.msg(msg, ''); out.hidden = true; try { var it = urutan(), u = ukuran(+by('ukuran').value), f = function (j) { return satu(it[j], u[0], u[1]); }; f.n = it.length; var b = await A.buatGif(f, u[0], u[1], +by('jeda').value, by('sekali').checked ? -1 : 0, function (a, j) { prog.set(a, 'Menyusun gambar ' + (j + 1) + ' dari ' + it.length); }); A.hasilFoto(out, { blob: b, name: 'animasi.gif' }, it.length + ' gambar', u[0], u[1]); } catch (e) { A.msg(msg, 'Gagal membuat GIF: ' + e.message, 'crit'); } prog.hide(); A.busy(run, false); });
  });

  // ======================= KODE WARNA =======================
  function hex2(n) { return ('0' + Math.max(0, Math.min(255, Math.round(n))).toString(16)).slice(-2); }
  function keHex(r, g, b) { return '#' + hex2(r) + hex2(g) + hex2(b); }
  function keHsl(r, g, b) { r /= 255; g /= 255; b /= 255; var x = Math.max(r, g, b), n = Math.min(r, g, b), d = x - n, l = (x + n) / 2, h = 0, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0; if (d) h = x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s * 100, l * 100]; }
  function dariHsl(h, s, l) { s /= 100; l /= 100; var a = s * Math.min(l, 1 - l), f = function (n) { var k = (n + h / 30) % 12; return (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255; }; return [f(0), f(8), f(4)]; }
  function keCmyk(r, g, b) { var k = 1 - Math.max(r, g, b) / 255; if (k === 1) return [0, 0, 0, 100]; return [(1 - r / 255 - k) / (1 - k) * 100, (1 - g / 255 - k) / (1 - k) * 100, (1 - b / 255 - k) / (1 - k) * 100, k * 100]; }
  function lumi(c) { var f = c.map(function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return f[0] * 0.2126 + f[1] * 0.7152 + f[2] * 0.0722; }
  function kontras(a, b) { var x = lumi(a), y = lumi(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  var NAMA = [['hitam', 0, 0, 0], ['putih', 255, 255, 255], ['abu-abu', 128, 128, 128], ['abu-abu muda', 211, 211, 211], ['abu-abu tua', 72, 76, 82], ['merah', 220, 30, 30], ['merah marun', 128, 0, 0], ['merah bata', 178, 80, 50], ['merah muda', 255, 175, 190], ['pink', 255, 80, 150], ['salem', 250, 150, 120], ['oranye', 255, 140, 0], ['emas', 212, 175, 55], ['kuning', 255, 225, 30], ['kuning muda', 255, 245, 170], ['krem', 245, 235, 210], ['cokelat', 130, 80, 40], ['cokelat muda', 200, 160, 120], ['cokelat tua', 70, 40, 20], ['khaki', 195, 176, 145], ['hijau', 40, 160, 60], ['hijau muda', 150, 225, 140], ['hijau tua', 10, 80, 40], ['hijau tosca', 60, 200, 180], ['hijau zaitun', 110, 120, 40], ['hijau stabilo', 180, 255, 60], ['mint', 180, 240, 215], ['cyan', 0, 220, 235], ['biru', 30, 90, 220], ['biru muda', 150, 205, 250], ['biru langit', 90, 180, 240], ['biru tua', 15, 40, 120], ['navy', 15, 25, 70], ['ungu', 125, 50, 180], ['ungu muda', 200, 175, 240], ['ungu tua', 65, 20, 90], ['magenta', 220, 30, 180], ['lavender', 225, 220, 245]];
  function namaWarna(c) { var b = '', d0 = 1e9; NAMA.forEach(function (n) { var rm = (c[0] + n[1]) / 2, dr = c[0] - n[1], dg = c[1] - n[2], db = c[2] - n[3], d = (2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db; if (d < d0) { d0 = d; b = n[0]; } }); return b; }
  function baca(t) { // menerima HEX, rgb(), hsl(), atau nama CSS
    t = String(t).trim(); var m = t.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i); if (m) { var h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1]; return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
    m = t.match(/^(?:rgb\w*\s*\()?\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})\s*\)?$/i); if (m && +m[1] < 256 && +m[2] < 256 && +m[3] < 256) return [+m[1], +m[2], +m[3]];
    var x = document.createElement('canvas').getContext('2d'); x.fillStyle = '#010203'; x.fillStyle = t; if (x.fillStyle !== '#010203' && /^#/.test(x.fillStyle)) return baca(x.fillStyle); return null;
  }
  function paletGambar(k, n) { // pengelompokan sederhana (k-means) pada gambar kecil, di ruang warna yang lebih merata
    var c = A.draw(k, A.fit(k.width, k.height, 110).w, A.fit(k.width, k.height, 110).h), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, px = [], i, j; for (i = 0; i < d.length; i += 4) if (d[i + 3] > 128) px.push([d[i], d[i + 1], d[i + 2]]); if (!px.length) return [];
    var ps = [px[Math.floor(px.length / 2)]]; while (ps.length < n) { var jauh = null, dm = -1; for (i = 0; i < px.length; i += 3) { var m = 1e9; for (j = 0; j < ps.length; j++) m = Math.min(m, jar(px[i], ps[j])); if (m > dm) { dm = m; jauh = px[i]; } } if (dm < 60) break; ps.push(jauh); }
    function jar(a, b) { var r = a[0] - b[0], g = a[1] - b[1], e = a[2] - b[2]; return r * r * 0.7 + g * g * 1.3 + e * e * 0.6; }
    for (var it = 0; it < 9; it++) { var s = ps.map(function () { return [0, 0, 0, 0]; }); px.forEach(function (p) { var b = 0, m = 1e9; for (var z = 0; z < ps.length; z++) { var v = jar(p, ps[z]); if (v < m) { m = v; b = z; } } s[b][0] += p[0]; s[b][1] += p[1]; s[b][2] += p[2]; s[b][3]++; }); ps = ps.map(function (p, z) { return s[z][3] ? [s[z][0] / s[z][3], s[z][1] / s[z][3], s[z][2] / s[z][3], s[z][3]] : p.concat(0); }); }
    return ps.filter(function (p) { return p[3]; }).sort(function (a, b) { return b[3] - a[3]; }).map(function (p) { return { c: p.slice(0, 3).map(Math.round), bagian: p[3] / px.length }; });
  }
  A.register('kode-warna', function (root, p) {
    var isi = document.getElementById(p + 'isi'), pil = document.getElementById(p + 'pilih'), msg = q(root, '[data-msg]'), kanvas = q(root, '[data-stage]'), foto = null, kini = [47, 111, 224], hl = q(root, '[data-hasil]');
    function salinB(t) { return A.h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Salin', 'aria-label': 'Salin ' + t, onclick: function () { A.copy(t); } }); }
    function petak(c, ket) { var h = keHex(c[0], c[1], c[2]), g = kontras(c, [255, 255, 255]) > kontras(c, [0, 0, 0]); return A.h('button', { type: 'button', class: 'petak-warna', style: 'background:' + h + ';color:' + (g ? '#fff' : '#111'), title: 'Pakai ' + h, onclick: function () { set(c); } }, [A.h('b', { text: h.toUpperCase() }), ket ? A.h('small', { text: ket }) : null]); }
    function set(c, diam) {
      kini = c.map(Math.round); var h = keHex(kini[0], kini[1], kini[2]).toUpperCase(), s = keHsl(kini[0], kini[1], kini[2]).map(Math.round), m = keCmyk(kini[0], kini[1], kini[2]).map(Math.round); if (!diam) isi.value = h; pil.value = h.toLowerCase(); A.msg(msg, '');
      var b = q(root, '[data-besar]'); b.style.background = h; b.style.color = kontras(kini, [255, 255, 255]) > kontras(kini, [0, 0, 0]) ? '#fff' : '#111'; b.textContent = ''; b.appendChild(A.h('b', { text: h })); b.appendChild(A.h('span', { text: 'mirip ' + namaWarna(kini) }));
      hl.textContent = ''; [['HEX', h], ['RGB', 'rgb(' + kini.join(', ') + ')'], ['HSL', 'hsl(' + s[0] + ', ' + s[1] + '%, ' + s[2] + '%)'], ['CMYK (perkiraan)', m.map(function (v) { return v + '%'; }).join(', ')]].forEach(function (r) { hl.appendChild(A.h('div', null, [A.h('dt', { text: r[0] }), A.h('dd', { class: 'mono' }, [r[1] + ' ', salinB(r[1])])])); });
      var kp = kontras(kini, [255, 255, 255]), kh = kontras(kini, [0, 0, 0]); hl.appendChild(A.h('div', null, [A.h('dt', { text: 'Tulisan di atas warna ini' }), A.h('dd', { text: (kp >= kh ? 'pakai putih, kontras ' + A.num(kp, 1) : 'pakai hitam, kontras ' + A.num(kh, 1)) + ' banding 1' + (Math.max(kp, kh) >= 4.5 ? ' (terbaca jelas)' : ' (kurang jelas untuk teks kecil)') })]));
      function deret(sel, d) { var e = q(root, sel); e.textContent = ''; d.forEach(function (x) { e.appendChild(petak(x[0], x[1])); }); }
      deret('[data-tingkat]', [92, 80, 65, 50, 35, 22, 12].map(function (l) { return [dariHsl(s[0], s[1], l)]; })); deret('[data-padu]', [[dariHsl((s[0] + 180) % 360, s[1], s[2]), 'berlawanan'], [dariHsl((s[0] + 30) % 360, s[1], s[2]), 'bersebelahan'], [dariHsl((s[0] + 330) % 360, s[1], s[2]), 'bersebelahan'], [dariHsl((s[0] + 120) % 360, s[1], s[2]), 'segitiga'], [dariHsl((s[0] + 240) % 360, s[1], s[2]), 'segitiga']]);
    }
    isi.addEventListener('input', function () { var c = baca(isi.value); if (c) set(c, true); else A.msg(msg, 'Tulis kode HEX seperti #2F6FE0 atau RGB seperti 47, 111, 224.', 'warn'); }); pil.addEventListener('input', function () { set(baca(pil.value)); });
    var pp = q(root, '[data-pipet]'); if (window.EyeDropper) pp.addEventListener('click', function () { new window.EyeDropper().open().then(function (r) { set(baca(r.sRGBHex)); }, function () { /* batal */ }); }); else pp.hidden = true;
    A.satuFoto(root, function (k) { foto = k; var z = A.fit(k.width, k.height, 900); kanvas.width = z.w; kanvas.height = z.h; kanvas.getContext('2d', { willReadFrequently: true }).drawImage(A.draw(k, z.w, z.h), 0, 0); var e = q(root, '[data-palet]'); e.textContent = ''; var pl = paletGambar(k, 8); pl.forEach(function (x) { e.appendChild(petak(x.c, Math.round(x.bagian * 100) + '%')); }); q(root, '[data-salin-palet]').onclick = function () { A.copy(pl.map(function (x) { return keHex(x.c[0], x.c[1], x.c[2]).toUpperCase(); }).join(', ')); }; if (pl[0]) set(pl[0].c); });
    function ambil(e) { if (!foto) return; var r = kanvas.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * kanvas.width), y = Math.floor((e.clientY - r.top) / r.height * kanvas.height), d = kanvas.getContext('2d', { willReadFrequently: true }).getImageData(Math.max(0, Math.min(kanvas.width - 1, x)), Math.max(0, Math.min(kanvas.height - 1, y)), 1, 1).data; if (d[3]) set([d[0], d[1], d[2]]); }
    kanvas.addEventListener('pointerdown', function (e) { ambil(e); try { kanvas.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } }); kanvas.addEventListener('pointermove', function (e) { if (e.buttons || e.pressure) ambil(e); });
    set(kini);
  });
})();

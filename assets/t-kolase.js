/* Alatku: gabung foto (kolase, berjajar, menurun) dan susun foto cetak atau polaroid di kertas A4. */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(r, s) { return r.querySelector(s); }
  function atur(root) { try { return JSON.parse(root.dataset.atur || '{}'); } catch (e) { return {}; } }

  // Susunan: 'b' = baris berisi n sel, 'k' = kolom berisi n sel; w = lebar relatif tiap baris/kolom.
  var SUSUN = {
    1: [['b', [1]]],
    2: [['b', [2]], ['b', [1, 1]], ['k', [1, 1], [2, 1]], ['k', [1, 1], [1, 2]], ['b', [1, 1], [2, 1]], ['b', [1, 1], [1, 2]]],
    3: [['k', [1, 2], [1.4, 1]], ['b', [1, 2], [1.4, 1]], ['b', [3]], ['b', [1, 1, 1]], ['k', [2, 1], [1, 1.4]], ['b', [2, 1], [1, 1.4]]],
    4: [['b', [2, 2]], ['k', [1, 3], [1.8, 1]], ['b', [1, 3], [1.8, 1]], ['k', [2, 2], [1.4, 1]], ['b', [1, 2, 1]], ['b', [4]], ['b', [1, 1, 1, 1]], ['b', [3, 1], [1, 1.8]]],
    5: [['b', [2, 3], [1.4, 1]], ['b', [3, 2], [1, 1.4]], ['k', [2, 3], [1.4, 1]], ['k', [1, 4], [2.4, 1]], ['b', [1, 4], [2.4, 1]], ['b', [2, 1, 2]], ['b', [1, 2, 2], [1.4, 1, 1]]],
    6: [['b', [3, 3]], ['b', [2, 2, 2]], ['b', [1, 2, 3], [1.6, 1.2, 1]], ['k', [1, 2, 3], [1.6, 1.2, 1]], ['b', [2, 4], [1.6, 1]], ['b', [1, 5], [2.6, 1]], ['b', [2, 1, 3], [1.1, 1.3, 1]]],
    7: [['b', [2, 3, 2]], ['b', [3, 4], [1.2, 1]], ['b', [1, 3, 3], [1.5, 1, 1]], ['k', [2, 3, 2]], ['b', [3, 1, 3], [1, 1.5, 1]]],
    8: [['b', [4, 4]], ['b', [2, 2, 2, 2]], ['b', [3, 2, 3], [1, 1.2, 1]], ['b', [2, 3, 3], [1.4, 1, 1]], ['k', [3, 2, 3], [1, 1.2, 1]]],
    9: [['b', [3, 3, 3]], ['b', [2, 3, 4], [1.6, 1.2, 1]], ['b', [1, 4, 4], [2, 1, 1]], ['k', [2, 3, 4], [1.6, 1.2, 1]]],
    10: [['b', [5, 5]], ['b', [3, 4, 3]], ['b', [2, 3, 3, 2]], ['b', [2, 4, 4], [1.6, 1, 1]]], 11: [['b', [3, 4, 4], [1.3, 1, 1]], ['b', [2, 3, 3, 3], [1.4, 1, 1, 1]]], 12: [['b', [4, 4, 4]], ['b', [3, 3, 3, 3]], ['b', [6, 6]]],
  };
  function sel(sn, W, H, jarak, pinggir) {
    var w = sn[2] || sn[1].map(function () { return 1; }), tot = w.reduce(function (a, b) { return a + b; }, 0), out = [], tegak = sn[0] === 'b', Pj = (tegak ? H : W) - pinggir * 2 - jarak * (sn[1].length - 1), Lb = (tegak ? W : H) - pinggir * 2, a = pinggir;
    sn[1].forEach(function (n, i) { var t = Pj * w[i] / tot, l = (Lb - jarak * (n - 1)) / n; for (var j = 0; j < n; j++) { var b = pinggir + j * (l + jarak); out.push(tegak ? { x: b, y: a, w: l, h: t } : { x: a, y: b, w: t, h: l }); } a += t + jarak; });
    return out;
  }

  // ======================= GABUNG FOTO =======================
  A.register('gabung-foto', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); }, kanvas = q(root, '[data-stage]'), ctx = kanvas.getContext('2d'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), kerja = q(root, '[data-kerja]'), pola = q(root, '[data-pola]'), no = 0, pilih = -1, sels = [], D = { W: 1, H: 1 }, seret = null, jari = {};
    var cara = A.seg(root, 'cara', segar), warna = A.warna(q(root, '[data-warna=latar]'), '#ffffff', segar), daftar = A.fileList(q(root, '[data-list]'), { thumbs: true, onChange: function (it) { kerja.hidden = it.length < 2; run.disabled = it.length < 2; if (pilih >= it.length) pilih = -1; polaBaru(); segar(); } });
    ['rasio', 'jarak', 'sudut'].forEach(function (k) { by(k).addEventListener('input', segar); }); A.slider(by('jarak'), function (v) { return v + '%'; }); A.slider(by('sudut'), function (v) { return v + '%'; }); A.slider(by('zoom'), function (v) { return v + '%'; });
    by('zoom').addEventListener('input', function () { var it = daftar.items[pilih]; if (it) { it.z = by('zoom').value / 100; jepit(it, sels[pilih]); segar(); } });
    async function tambah(fs) {
      fs = fs.filter(A.isImage); if (!fs.length) return; A.msg(msg, ''); if (daftar.items.length + fs.length > 12) { A.msg(msg, 'Paling banyak 12 foto dalam satu kolase. Selebihnya dilewati.', 'warn'); fs = fs.slice(0, 12 - daftar.items.length); }
      var siap = []; for (var i = 0; i < fs.length; i++) { try { siap.push([fs[i], await A.bukaFoto(fs[i], 6e6)]); } catch (e) { A.msg(msg, fs[i].name + ' tidak bisa dibuka.', 'warn'); } }
      if (!siap.length) return;
      daftar.add(siap.map(function (x) { return x[0]; })).forEach(function (it, i) { it.k = siap[i][1]; it.z = 1; it.px = it.py = 0; it.meta = it.k.width + '×' + it.k.height + ' px'; if (A.isHeic(it.file)) siap[i][1].toBlob(function (b) { it.thumb = URL.createObjectURL(b); daftar.render(); }, 'image/jpeg', 0.6); }); daftar.render();
    }
    A.drop(q(root, '[data-drop]'), tambah); A.tempelFoto(tambah);
    function polaBaru() {
      var n = daftar.items.length, d = SUSUN[n] || []; pola.textContent = ''; if (no >= d.length) no = 0;
      d.forEach(function (s, i) { var svg = '<svg viewBox="0 0 40 40" aria-hidden="true">' + sel(s, 40, 40, 2, 1).map(function (r) { return '<rect x="' + r.x.toFixed(1) + '" y="' + r.y.toFixed(1) + '" width="' + r.w.toFixed(1) + '" height="' + r.h.toFixed(1) + '" rx="1.5"/>'; }).join('') + '</svg>', b = A.h('button', { type: 'button', 'aria-label': 'Susunan ' + (i + 1), 'aria-pressed': String(i === no), onclick: function () { no = i; A.$$('button', pola).forEach(function (x, j) { x.setAttribute('aria-pressed', String(j === i)); }); segar(); } }); b.innerHTML = svg; pola.appendChild(b); });
    }
    function hitung(sisi) { // ukuran kanvas dan sel untuk lebar/tinggi terbesar = sisi
      var it = daftar.items, W, H, sl = [], j = by('jarak').value / 100;
      if (cara.value === 'kolase') { var r = by('rasio').value.split(':'), rr = r[0] / r[1]; W = rr >= 1 ? sisi : sisi * rr; H = rr >= 1 ? sisi / rr : sisi; var g = j * Math.min(W, H); sl = sel(SUSUN[it.length][no], W, H, g, g); }
      else { // berjajar atau menurun: tidak ada yang terpotong
        var dt = cara.value === 'datar', g2 = j * 1000, pj = g2; it.forEach(function (x) { var l = dt ? 1000 * x.k.width / x.k.height : 1000 * x.k.height / x.k.width; sl.push(dt ? { x: pj, y: g2, w: l, h: 1000 } : { x: g2, y: pj, w: 1000, h: l }); pj += l + g2; });
        W = dt ? pj : 1000 + g2 * 2; H = dt ? 1000 + g2 * 2 : pj; var z = sisi / Math.max(W, H); if (!dt && W * z < 700 && sisi > 1200) z = Math.min(1, 12000 / H); if (dt && H * z < 700 && sisi > 1200) z = Math.min(1, 12000 / W); W *= z; H *= z; sl = sl.map(function (s) { return { x: s.x * z, y: s.y * z, w: s.w * z, h: s.h * z }; });
      }
      return { W: Math.round(W), H: Math.round(H), s: sl };
    }
    function lukis(c, d) {
      c.fillStyle = warna.value; c.fillRect(0, 0, d.W, d.H); c.imageSmoothingQuality = 'high';
      daftar.items.forEach(function (it, i) { var s = d.s[i]; if (!s || !it.k) return; c.save(); A.kotakBulat(c, s.x, s.y, s.w, s.h, Math.min(s.w, s.h) * by('sudut').value / 200); c.clip(); var z = Math.max(s.w / it.k.width, s.h / it.k.height) * (it.z || 1), w = it.k.width * z, h = it.k.height * z; c.drawImage(it.k, s.x + (s.w - w) / 2 + (it.px || 0) * s.w, s.y + (s.h - h) / 2 + (it.py || 0) * s.h, w, h); c.restore(); });
    }
    function jepit(it, s) { if (!s) return; var z = Math.max(s.w / it.k.width, s.h / it.k.height) * (it.z || 1), mx = (it.k.width * z / s.w - 1) / 2, my = (it.k.height * z / s.h - 1) / 2; it.px = Math.max(-mx, Math.min(mx, it.px || 0)); it.py = Math.max(-my, Math.min(my, it.py || 0)); }
    function segar() {
      if (daftar.items.length < 2 || daftar.items.some(function (x) { return !x.k; })) return;
      var lebar = Math.max(200, A.lebarIsi(kanvas.parentNode)), dpr = Math.min(2, window.devicePixelRatio || 1); D = hitung(1000); sels = D.s; daftar.items.forEach(function (it, i) { jepit(it, sels[i]); });
      var z = Math.min(lebar / D.W, Math.max(300, innerHeight * 0.7) / D.H); if (cara.value === 'tegak') z = Math.min(lebar / D.W, 1); if (cara.value === 'datar') z = lebar / D.W;
      kanvas.style.width = Math.round(D.W * z) + 'px'; kanvas.style.height = Math.round(D.H * z) + 'px'; kanvas.width = Math.round(D.W * z * dpr); kanvas.height = Math.round(D.H * z * dpr); ctx.setTransform(kanvas.width / D.W, 0, 0, kanvas.height / D.H, 0, 0); lukis(ctx, D);
      var s = sels[pilih]; q(root, '[data-panel=sel]').hidden = !s || cara.value !== 'kolase'; if (s && cara.value === 'kolase') { ctx.lineWidth = 4; ctx.strokeStyle = '#2f6fe0'; ctx.strokeRect(s.x + 2, s.y + 2, s.w - 4, s.h - 4); }
      kanvas.style.touchAction = pilih >= 0 && cara.value === 'kolase' ? 'none' : 'pan-y';
    }
    function pos(e) { var r = kanvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * D.W, (e.clientY - r.top) / r.height * D.H]; }
    kanvas.addEventListener('pointerdown', function (e) {
      if (cara.value !== 'kolase') return; var t = pos(e), i = sels.findIndex(function (s) { return t[0] >= s.x && t[0] <= s.x + s.w && t[1] >= s.y && t[1] <= s.y + s.h; }); jari[e.pointerId] = t; if (Object.keys(jari).length > 1) return;
      if (i !== pilih) { pilih = i; if (i >= 0) { by('zoom').value = Math.round((daftar.items[i].z || 1) * 100); by('zoom').dispatchEvent(new Event('change')); q(by('zoom').parentNode, 'output').textContent = by('zoom').value + '%'; } segar(); }
      if (i >= 0) { var it = daftar.items[i]; seret = { t: t, px: it.px || 0, py: it.py || 0 }; try { kanvas.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } }
    });
    kanvas.addEventListener('pointermove', function (e) { if (!jari[e.pointerId]) return; var t = pos(e), it = daftar.items[pilih], s = sels[pilih], id = Object.keys(jari), lama = jari[e.pointerId]; if (id.length === 2 && it) { var lain = jari[id[0] === String(e.pointerId) ? id[1] : id[0]], d0 = Math.hypot(lama[0] - lain[0], lama[1] - lain[1]) || 1, d1 = Math.hypot(t[0] - lain[0], t[1] - lain[1]); it.z = Math.max(1, Math.min(4, (it.z || 1) * d1 / d0)); jepit(it, s); by('zoom').value = Math.round(it.z * 100); segar(); } else if (seret && it) { it.px = seret.px + (t[0] - seret.t[0]) / s.w; it.py = seret.py + (t[1] - seret.t[1]) / s.h; jepit(it, s); segar(); } jari[e.pointerId] = t; });
    ['pointerup', 'pointercancel'].forEach(function (n) { kanvas.addEventListener(n, function (e) { delete jari[e.pointerId]; seret = null; }); });
    q(root, '[data-tukar]').addEventListener('click', function () { var it = daftar.items, n = it.length; if (pilih < 0) return; var j = (pilih + 1) % n, t = it[pilih]; it[pilih] = it[j]; it[j] = t; pilih = j; daftar.render(); });
    window.addEventListener('resize', function () { requestAnimationFrame(segar); });
    run.addEventListener('click', async function () { A.busy(run, true); A.msg(msg, ''); await new Promise(function (r) { setTimeout(r, 20); }); try { var d = hitung(+by('mutu').value), c = A.canvas(d.W, d.H); lukis(c.getContext('2d'), d); var r = await A.simpanKanvas(c, 'gabung-foto', by('fmt').value, 0.92); A.hasilFoto(out, r, daftar.items.length + ' foto', c.width, c.height); } catch (e) { A.msg(msg, e.message, 'crit'); } A.busy(run, false); });
  });

  // ======================= CETAK FOTO / POLAROID =======================
  var KERTAS = { a4: [210, 297, 'A4'], f4: [215, 330, 'F4'], a5: [148, 210, 'A5'], a3: [297, 420, 'A3'], r4: [102, 152, 'Kertas foto 4R'], letter: [215.9, 279.4, 'Letter'] };
  // ukuran foto cetak dalam mm: [lebar, tinggi, nama]; polaroid: [lebar luar, tinggi luar, lebar gambar, tinggi gambar, tepi atas, nama]
  A.UKURAN_CETAK = { '2x3': [20, 30, '2×3 cm'], '3x4': [30, 40, '3×4 cm'], '4x6': [40, 60, '4×6 cm'], '2r': [60, 90, '2R (6×9 cm)'], '3r': [89, 127, '3R (8,9×12,7 cm)'], '4r': [102, 152, '4R (10,2×15,2 cm)'], '5r': [127, 178, '5R (12,7×17,8 cm)'], '6r': [152, 203, '6R (15,2×20,3 cm)'], '8r': [203, 254, '8R (20,3×25,4 cm)'], a6: [105, 148, 'A6'], dompet: [54, 86, 'Ukuran dompet (5,4×8,6 cm)'], persegi: [90, 90, 'Persegi 9×9 cm'] };
  var POLA = { klasik: [88, 107, 79, 79, 4.5, 'Polaroid klasik (8,8×10,7 cm)'], mini: [54, 86, 46, 62, 6, 'Mini (5,4×8,6 cm)'], persegi: [72, 86, 62, 62, 5, 'Persegi (7,2×8,6 cm)'], lebar: [108, 86, 99, 62, 6, 'Lebar (10,8×8,6 cm)'], kecil: [44, 54, 39, 39, 2.5, 'Kecil untuk gantungan (4,4×5,4 cm)'] };
  A.register('cetak-foto', function (root, p) {
    var o = atur(root), by = function (k) { return document.getElementById(p + k); }, msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), kerja = q(root, '[data-kerja]'), pra = q(root, '[data-pra]'), hal = 0, prog = A.progress(q(root, '[data-progress]')), t0;
    var warna = o.polaroid ? A.warna(q(root, '[data-warna=bingkai]'), '#ffffff', segar) : null;
    var daftar = A.fileList(q(root, '[data-list]'), { thumbs: true, onChange: function (it) { kerja.hidden = !it.length; run.disabled = !it.length; isiKap(); segar(); } });
    ['ukuran', 'kertas', 'salin', 'jarak', 'potong', 'pas', 'huruf'].forEach(function (k) { if (by(k)) by(k).addEventListener('input', segar); });
    async function tambah(fs) { fs = fs.filter(A.isImage); A.msg(msg, ''); var siap = []; for (var i = 0; i < fs.length; i++) { try { siap.push([fs[i], await A.bukaFoto(fs[i], 5e6)]); } catch (e) { A.msg(msg, fs[i].name + ' tidak bisa dibuka.', 'warn'); } } if (!siap.length) return; daftar.add(siap.map(function (x) { return x[0]; })).forEach(function (it, i) { it.k = siap[i][1]; it.kap = ''; it.meta = it.k.width + '×' + it.k.height + ' px'; if (A.isHeic(it.file)) siap[i][1].toBlob(function (b) { it.thumb = URL.createObjectURL(b); daftar.render(); }, 'image/jpeg', 0.6); }); daftar.render(); }
    A.drop(q(root, '[data-drop]'), tambah); A.tempelFoto(tambah);
    function isiKap() { var b = q(root, '[data-kap]'); if (!b) return; var sama = b._n === daftar.items.map(function (x) { return x.file.name; }).join('|'); if (sama) return; b._n = daftar.items.map(function (x) { return x.file.name; }).join('|'); b.textContent = ''; daftar.items.forEach(function (it, i) { var inp = A.h('input', { type: 'text', maxlength: 40, placeholder: 'Tulisan foto ' + (i + 1) + ' (boleh kosong)', 'aria-label': 'Tulisan foto ' + (i + 1) }); inp.value = it.kap || ''; inp.addEventListener('input', function () { it.kap = inp.value; segar(); }); b.appendChild(inp); }); }
    function ukuran() { if (o.polaroid) { var z = POLA[by('ukuran').value]; return { w: z[0], h: z[1], gw: z[2], gh: z[3], at: z[4] }; } var u = A.UKURAN_CETAK[by('ukuran').value]; return { w: u[0], h: u[1] }; }
    function rencana() { // isi tiap halaman: daftar {item, x, y, putar}
      var K = KERTAS[by('kertas').value], u = ukuran(), j = +by('jarak').value, m = by('kertas').value === 'r4' ? 1 : 5, n = Math.max(1, Math.min(200, +by('salin').value || 1)), isi = [];
      function muat(KW, KH, w, h) { var kol = Math.floor((KW - 2 * m + j + 0.01) / (w + j)), bar = Math.floor((KH - 2 * m + j + 0.01) / (h + j)); return { kol: kol, bar: bar, n: kol * bar }; }
      var c = [[K[0], K[1], u.w, u.h, 0], [K[0], K[1], u.h, u.w, 1]].map(function (x) { return Object.assign({ KW: x[0], KH: x[1], w: x[2], h: x[3], putar: x[4] }, muat(x[0], x[1], x[2], x[3])); }), b = c[1].n > c[0].n ? c[1] : c[0]; if (!b.n) return { galat: 'Ukuran foto itu lebih besar dari kertasnya. Pilih kertas yang lebih besar.' };
      daftar.items.forEach(function (it) { for (var i = 0; i < n; i++) isi.push(it); }); if (by('penuh') && by('penuh').checked && isi.length) { var asal = isi.slice(), sisa = b.n - (isi.length % b.n || b.n); for (var s = 0; s < sisa; s++) isi.push(asal[s % asal.length]); }
      var hs = [], lw = b.kol * b.w + (b.kol - 1) * j, lh = b.bar * b.h + (b.bar - 1) * j, x0 = (b.KW - lw) / 2, y0 = Math.min((b.KH - lh) / 2, 12 + m); isi.forEach(function (it, i) { var k = i % b.n; if (!k) hs.push([]); hs[hs.length - 1].push({ it: it, x: x0 + (k % b.kol) * (b.w + j), y: y0 + Math.floor(k / b.kol) * (b.h + j) }); });
      return { K: K, b: b, u: u, hal: hs, jumlah: isi.length };
    }
    function satu(c, it, u, z) { // satu foto pada titik (0,0), satuan mm dikali z
      var w = u.w * z, h = u.h * z, gx = 0, gy = 0, gw = w, gh = h, k = it.k;
      if (o.polaroid) { c.fillStyle = warna.value; c.fillRect(0, 0, w, h); gw = u.gw * z; gh = u.gh * z; gx = (w - gw) / 2; gy = u.at * z; }
      var pt = !o.polaroid && by('pas').value !== 'utuh' && (k.width > k.height) !== (gw > gh) && by('pas').value === 'putar', kw = pt ? k.height : k.width, kh = pt ? k.width : k.height, utuh = by('pas') && by('pas').value === 'utuh', s = utuh ? Math.min(gw / kw, gh / kh) : Math.max(gw / kw, gh / kh);
      c.save(); c.beginPath(); c.rect(gx, gy, gw, gh); c.clip(); if (utuh) { c.fillStyle = '#fff'; c.fillRect(gx, gy, gw, gh); } c.translate(gx + gw / 2, gy + gh / 2); if (pt) c.rotate(Math.PI / 2); c.imageSmoothingQuality = 'high'; c.drawImage(k, -k.width * s / 2, -k.height * s / 2, k.width * s, k.height * s); c.restore();
      if (o.polaroid && it.kap) { var tb = h - gy - gh, us = tb * 0.42, g = parseInt(warna.value.slice(1, 3), 16) < 110; c.fillStyle = g ? '#fff' : '#23262b'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = A.fontCss(by('huruf').value, us); var tw = c.measureText(it.kap).width; if (tw > gw) c.font = A.fontCss(by('huruf').value, us * gw / tw); c.fillText(it.kap, w / 2, gy + gh + tb * 0.5); }
    }
    function halaman(r, i, z) {
      var c = A.canvas(r.b.KW * z, r.b.KH * z), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      r.hal[i].forEach(function (s) { x.save(); x.translate(s.x * z, s.y * z); if (r.b.putar) { x.translate(r.b.w * z, 0); x.rotate(Math.PI / 2); } satu(x, s.it, r.u, z); x.restore(); if (by('potong').checked) { x.strokeStyle = '#9aa3b0'; x.lineWidth = Math.max(1, 0.18 * z); x.setLineDash([1.6 * z, 1.2 * z]); x.strokeRect(s.x * z, s.y * z, r.b.w * z, r.b.h * z); x.setLineDash([]); } }); return c;
    }
    function segar() { clearTimeout(t0); t0 = setTimeout(async function () { if (!daftar.items.length || daftar.items.some(function (x) { return !x.k; })) return; if (by('huruf')) await A.muatHuruf(by('huruf').value); var r = rencana(); if (r.galat) { A.msg(msg, r.galat, 'crit'); pra.textContent = ''; run.disabled = true; return; } A.msg(msg, ''); run.disabled = false; hal = Math.min(hal, r.hal.length - 1); var c = halaman(r, hal, 3); c.className = 'preview kertas'; pra.textContent = ''; pra.appendChild(c); q(root, '[data-ket]').textContent = r.jumlah + ' foto, ' + r.b.n + ' per lembar, ' + r.hal.length + ' lembar ' + r.K[2] + '.'; var nv = q(root, '[data-nav-hal]'); nv.hidden = r.hal.length < 2; q(nv, 'span').textContent = 'Lembar ' + (hal + 1) + ' dari ' + r.hal.length; }, 60); }
    A.$$('[data-nav-hal] button', root).forEach(function (b, i) { b.addEventListener('click', function () { hal = Math.max(0, hal + (i ? 1 : -1)); segar(); }); });
    async function buat(jenis) {
      A.busy(run, true); A.msg(msg, '');
      try {
        var r = rencana(), z = 300 / 25.4, hs = []; if (r.galat) throw A.userError(r.galat); if (r.b.KW * r.b.KH * z * z > 16e6) z = Math.sqrt(16e6 / (r.b.KW * r.b.KH));
        var L = jenis === 'pdf' ? await A.lib('pdflib') : null, doc = L ? await L.PDFDocument.create() : null; if (doc) { doc.setProducer('Alatku'); doc.setTitle(o.polaroid ? 'Foto polaroid' : 'Cetak foto'); }
        for (var i = 0; i < r.hal.length; i++) { prog.set(i / r.hal.length, 'Menyusun lembar ' + (i + 1) + ' dari ' + r.hal.length); await new Promise(function (s) { setTimeout(s, 0); }); var c = halaman(r, i, z), b = await A.toBlob(c, 'image/jpeg', 0.93); if (doc) { var im = await doc.embedJpg(new Uint8Array(await b.arrayBuffer())), pw = r.b.KW * 72 / 25.4, ph = r.b.KH * 72 / 25.4; doc.addPage([pw, ph]).drawImage(im, { x: 0, y: 0, width: pw, height: ph }); } else hs.push({ blob: b, name: 'lembar-' + (i + 1) + '.jpg', meta: c.width + '×' + c.height + ' px, ' + A.bytes(b.size), file: { name: 'lembar' } }); c.width = c.height = 0; }
        var nm = o.polaroid ? 'foto-polaroid' : 'cetak-foto-' + by('ukuran').value;
        if (doc) { var pb = new Blob([await doc.save()], { type: 'application/pdf' }); A.result(out, { chip: { text: 'Siap dicetak', kind: 'good' }, detail: r.hal.length + ' lembar ' + r.K[2] + ' · ' + A.bytes(pb.size), body: A.h('p', { class: 'hint', text: 'Saat mencetak, pilih skala 100% atau "Ukuran sebenarnya" supaya ukuran fotonya tepat.' }), buttons: [{ label: 'Unduh PDF', onClick: function () { A.save(pb, nm + '.pdf'); } }] }); }
        else A.daftarHasil(out, hs, { zipName: nm + '.zip', chip: { text: 'Selesai', kind: 'good' }, detail: hs.length + ' lembar' });
      } catch (e) { A.msg(msg, e.user ? e.message : 'Terjadi kesalahan: ' + e.message, 'crit'); }
      prog.hide(); A.busy(run, false);
    }
    run.addEventListener('click', function () { buat('pdf'); }); q(root, '[data-jpg]').addEventListener('click', function () { if (daftar.items.length) buat('jpg'); });
  });
})();

/* Alatku: teks dan gambar di atas foto, meme, sensor, dan twibbon. Memakai kanvas berlapis (lapis.js). */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(r, s) { return r.querySelector(s); }
  function atur(root) { try { return JSON.parse(root.dataset.atur || '{}'); } catch (e) { return {}; } }
  function dasar(k) { return function (c, w, h) { c.drawImage(k, 0, 0, w, h); }; }

  // Panel sifat teks, dipakai juga oleh alat PDF. Mengikat isian ke objek yang sedang dipilih.
  A.panelTeks = function (root, L, awal) { var akhir = null;
    var pn = q(root, '[data-panel=teks]'), isi = q(pn, '[data-p=t]'), hrf = q(pn, '[data-p=f]'), besar = q(pn, '[data-p=u]'), S = Object.assign({ f: 'poppins', warna: '#ffffff', tepi: '#000000', latar: null, rata: 'center', a: 1 }, awal || {});
    function o() { var x = L().terpilih; return x && x.j === 'teks' ? x : null; }
    function ganti(sf) { Object.assign(S, sf); if (o()) L().ubah(sf); }
    var ketik = false;
    isi.addEventListener('focus', function () { ketik = false; });
    isi.addEventListener('input', function () { if (!o()) return; if (!ketik) { L().catat(); ketik = true; } L().ubah({ t: isi.value }, true); });
    hrf.addEventListener('change', function () { A.muatHuruf(hrf.value).then(function () { ganti({ f: hrf.value }); }); });
    var wr = A.warna(q(pn, '[data-warna=isi]'), S.warna, function (v) { ganti({ warna: v }); }), tp = q(pn, '[data-warna=tepi]') ? A.warna(q(pn, '[data-warna=tepi]'), S.tepi || '', function (v) { ganti({ tepi: v || null }); }) : null, lt = q(pn, '[data-warna=latar]') ? A.warna(q(pn, '[data-warna=latar]'), S.latar || '', function (v) { ganti({ latar: v || null }); }) : null;
    if (besar) besar.addEventListener('input', function () { var x = o(); if (!x) return; var k = L().dimensi().H / 100; L().ubah({ u: Math.max(4, besar.value * k) }, true); });
    A.$$('[data-rata]', pn).forEach(function (b) { b.addEventListener('click', function () { A.$$('[data-rata]', pn).forEach(function (y) { y.setAttribute('aria-pressed', String(y === b)); }); ganti({ rata: b.dataset.rata }); }); });
    return {
      bawaan: S,
      tampil: function (x) { var ya = x && x.j === 'teks'; pn.hidden = !ya; if (!ya) return; if (x !== akhir || document.activeElement !== isi) isi.value = x.t; akhir = x; hrf.value = x.f; wr.set(x.warna, true); if (tp) tp.set(x.tepi || '', true); if (lt) lt.set(x.latar || '', true); if (besar) besar.value = Math.round(x.u / L().dimensi().H * 1000) / 10; A.$$('[data-rata]', pn).forEach(function (y) { y.setAttribute('aria-pressed', String(y.dataset.rata === (x.rata || 'center'))); }); },
      baru: function (t, lain) { var D = L().dimensi(), z = Object.assign({ j: 'teks', t: t, u: Math.min(D.W * 0.09, D.H * 0.12), lebar: D.W * 0.9 }, S, lain || {}); return A.muatHuruf(z.f).then(function () { return L().tambah(z); }); },
      fokus: function () { isi.focus(); isi.select(); },
    };
  };
  // Panel umum: hapus, gandakan, maju/mundur, transparansi, urung.
  A.panelObjek = function (root, L) {
    var pn = q(root, '[data-panel=objek]'), al = q(root, '[data-p=a]');
    if (al) { A.slider(al, function (v) { return v + '%'; }); al.addEventListener('input', function () { if (L().terpilih) L().ubah({ a: al.value / 100 }, true); }); }
    A.$$('[data-aksi]', root).forEach(function (b) { b.addEventListener('click', function () { var l = L(); ({ hapus: function () { l.hapus(); }, ganda: function () { l.ganda(); }, depan: function () { l.naik(1); }, belakang: function () { l.naik(-1); }, urung: function () { l.urung(); }, ulang: function () { l.ulang(); }, balik: function () { if (l.terpilih) l.ubah({ balik: !l.terpilih.balik }); }, lurus: function () { if (l.terpilih) l.ubah({ r: 0 }); } })[b.dataset.aksi](); }); });
    return { tampil: function (x) { if (pn) pn.hidden = !x; if (x && al) { al.value = Math.round((x.a == null ? 1 : x.a) * 100); al.dispatchEvent(new Event('change')); q(al.parentNode, 'output').textContent = al.value + '%'; } } };
  };
  function denganDimensi(L) { var asli = L.isi, D = { W: 1, H: 1 }; L.isi = function (o) { D.W = o.W; D.H = o.H; asli(o); }; L.dimensi = function () { return D; }; return L; }
  A.lapisD = function (kanvas, opsi) { return denganDimensi(A.lapis(kanvas, opsi)); };

  // ======================= TEKS DI FOTO / MEME =======================
  A.register('teks-di-foto', function (root, p) {
    var o = atur(root), foto = null, L, pt, po, msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), fmt = document.getElementById(p + 'fmt');
    L = A.lapisD(q(root, '[data-stage]'), { onPilih: function (x) { pt.tampil(x); po.tampil(x); }, onUbah: function (x, j) { if (x && x.j === 'teks' && j === 'gerak') pt.tampil(x); }, onKetuk: function (x) { if (x && x.j === 'teks') pt.fokus(); } });
    var G = function () { return L; };
    pt = A.panelTeks(root, G, o.meme ? { f: 'anton', warna: '#ffffff', tepi: '#000000', kapital: true, tt: 0.16, spasi: 1.12 } : { f: 'poppins', warna: '#ffffff', tepi: null, bayang: true }); po = A.panelObjek(root, G);
    var st = A.satuFoto(root, async function (k, f) {
      foto = k; fmt.value = A.tipeAsal(f); L.isi({ W: k.width, H: k.height, latar: dasar(k) }); var W = k.width, H = k.height;
      if (o.meme) { var u = Math.min(W * 0.11, H * 0.13); await pt.baru('Teks atas', { u: u, x: W / 2, y: u * 0.95 }); await pt.baru('Teks bawah', { u: u, x: W / 2, y: H - u * 0.95 }); L.pilih(L.objek[0]); }
      else await pt.baru('Tulis di sini');
    });
    q(root, '[data-tambah=teks]').addEventListener('click', function () { if (foto) pt.baru('Teks baru').then(function () { pt.fokus(); }); });
    var tg = q(root, '[data-tambah=gambar]');
    if (tg) tg.querySelector('input').addEventListener('change', async function (e) { var f = e.target.files[0]; e.target.value = ''; if (!f || !foto) return; try { var k = await A.bukaFoto(f, 4e6), z = Math.min(foto.width, foto.height) * 0.4 / Math.max(k.width, k.height); L.tambah({ j: 'gambar', im: k, w: k.width * z, h: k.height * z }); } catch (x) { A.msg(msg, x.message, 'crit'); } });
    run.addEventListener('click', async function () { A.busy(run, true); A.msg(msg, ''); try { var c = A.canvas(foto.width, foto.height), x = c.getContext('2d'); x.drawImage(foto, 0, 0); L.ekspor(x, 1); var r = await A.simpanKanvas(c, A.baseName(st.file.name) + (o.meme ? '-meme' : '-teks'), fmt.value); A.hasilFoto(out, r, '', c.width, c.height); } catch (e) { A.msg(msg, e.message, 'crit'); } A.busy(run, false); });
  });

  // ======================= SENSOR =======================
  A.register('sensor-foto', function (root, p) {
    var foto = null, msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), kuat = document.getElementById(p + 'kuat'), fmt = document.getElementById(p + 'fmt');
    var cara = A.seg(root, 'cara', function (v) { terapkan({ cara: v }); }), bentuk = A.seg(root, 'bentuk', function (v) { terapkan({ bentuk: v }); }), sm = A.sumberSensor;
    A.slider(kuat, function (v) { return v + '%'; });
    var L = A.lapisD(q(root, '[data-stage]'), { onPilih: function (x) { if (x) { cara.value = x.cara; bentuk.value = x.bentuk; [['cara', x.cara], ['bentuk', x.bentuk]].forEach(function (z) { A.$$('[data-seg=' + z[0] + '] button', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === z[1])); }); }); } } });
    function blok() { return foto ? Math.max(4, Math.min(foto.width, foto.height) * kuat.value / 100) : 20; }
    function modeBaru() { L.mode({ j: 'sensor', cara: cara.value, bentuk: bentuk.value, kuat: blok(), r: 0 }); }
    function terapkan(sf) { if (L.terpilih) L.ubah(sf); else modeBaru(); }
    kuat.addEventListener('input', function () { if (L.terpilih) L.ubah({ kuat: blok() }, true); else if (foto) modeBaru(); });
    var st = A.satuFoto(root, function (k, f) { foto = k; fmt.value = A.tipeAsal(f); var kc = A.draw(k, A.fit(k.width, k.height, 1400).w, A.fit(k.width, k.height, 1400).h); L.isi({ W: k.width, H: k.height, latar: dasar(k), sumber: { kanvas: kc, k: kc.width / k.width } }); modeBaru(); });
    var gb = q(root, '[data-gb]'); gb.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (!b) return; A.$$('button', gb).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); if (b.dataset.v === 'gambar') modeBaru(); else L.mode(null); });
    A.panelObjek(root, function () { return L; });
    var wj = q(root, '[data-wajah]');
    if (wj) wj.addEventListener('click', async function () {
      if (!foto) return; A.busy(wj, true, 'Mencari wajah…'); A.msg(msg, '');
      try { var m = await A.pekerjaLatar(), d = await m.wajah(foto); if (!d.length) A.msg(msg, 'Tidak ada wajah yang ditemukan. Tandai sendiri dengan menyeret di atas foto.', 'warn'); d.forEach(function (w) { L.tambah({ j: 'sensor', cara: cara.value, bentuk: 'bulat', kuat: Math.max(4, Math.max(w.w, w.h) / 7), x: w.x + w.w / 2, y: w.y + w.h / 2 - w.h * 0.04, w: w.w * 1.15, h: w.h * 1.32 }, true); }); if (d.length) A.toast(d.length + ' wajah ditutup'); }
      catch (e) { A.msg(msg, e.user ? e.message : 'Pencari wajah gagal dimuat. Tandai sendiri dengan menyeret di atas foto.', 'crit'); }
      A.busy(wj, false);
    });
    run.addEventListener('click', async function () { if (!L.objek.length) { A.msg(msg, 'Seret di atas bagian yang ingin disensor dulu.', 'warn'); return; } A.busy(run, true); A.msg(msg, ''); try { var c = A.canvas(foto.width, foto.height), x = c.getContext('2d'); x.drawImage(foto, 0, 0); L.objek.forEach(function (ob) { A.gambarObjek(x, ob, { kanvas: foto, k: 1 }); }); var r = await A.simpanKanvas(c, A.baseName(st.file.name) + '-sensor', fmt.value); A.hasilFoto(out, r, '', c.width, c.height); } catch (e) { A.msg(msg, e.message, 'crit'); } A.busy(run, false); });
  });

  // ======================= TWIBBON =======================
  // Bingkai bawaan digambar dari kode: [nama, warna1, warna2, teks atas, teks bawah, gaya]
  var BINGKAI = [
    ['Cincin', '#c0392b', '#ffffff', 'DIRGAHAYU REPUBLIK INDONESIA', 'Merdeka!', 'cincin'], ['Pita bawah', '#0f766e', '#fbbf24', '', 'Selamat Hari Raya Idulfitri', 'pita'], ['Pojok', '#1d4ed8', '#fde047', '', 'Peserta Seminar Nasional', 'pojok'], ['Lengkung', '#166534', '#ffffff', '', 'Selamat Menunaikan Ibadah Puasa', 'lengkung'],
    ['Bingkai ganda', '#7c2d12', '#fcd34d', 'WISUDA', 'Angkatan 2027', 'ganda'], ['Gelombang', '#be185d', '#fff1f2', '', 'Happy Birthday!', 'gelombang'],
  ];
  function teksLengkung(x, t, cx, cy, r, u, warna, bawah) { // menulis mengikuti lingkaran
    x.save(); x.font = A.fontCss('poppins', u); x.fillStyle = warna; x.textAlign = 'center'; x.textBaseline = 'middle'; var w = 0, i; for (i = 0; i < t.length; i++) w += x.measureText(t[i]).width + u * 0.06; var a = (bawah ? 1 : -1) * w / r / 2;
    x.translate(cx, cy); x.rotate(bawah ? a : a); for (i = 0; i < t.length; i++) { var lw = x.measureText(t[i]).width + u * 0.06, d = lw / r / 2; if (bawah) { x.rotate(-d); x.fillText(t[i], 0, r); x.rotate(-d); } else { x.rotate(d); x.fillText(t[i], 0, -r); x.rotate(d); } } x.restore();
  }
  function buatBingkai(n, S, w1, w2, ta, tb) {
    var c = A.canvas(S, S), x = c.getContext('2d'), g = BINGKAI[n][5], u = S * 0.05, i;
    function muat(t, maks, u0, f) { var z = u0; x.font = A.fontCss(f || 'poppins', z); while (x.measureText(t).width > maks && z > 8) { z *= 0.94; x.font = A.fontCss(f || 'poppins', z); } return z; }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (g === 'cincin') {
      x.fillStyle = w1; x.beginPath(); x.rect(0, 0, S, S); x.moveTo(S * 0.86, S / 2); x.arc(S / 2, S / 2, S * 0.36, 0, Math.PI * 2, true); x.fill('evenodd'); x.lineWidth = S * 0.012; x.strokeStyle = w2; x.beginPath(); x.arc(S / 2, S / 2, S * 0.36, 0, 7); x.stroke(); x.beginPath(); x.arc(S / 2, S / 2, S * 0.475, 0, 7); x.stroke();
      if (ta) teksLengkung(x, ta, S / 2, S / 2, S * 0.418, Math.min(u, S * 2.1 / Math.max(14, ta.length)), w2); if (tb) teksLengkung(x, tb, S / 2, S / 2, S * 0.418, Math.min(u, S * 1.5 / Math.max(10, tb.length)), w2, true);
    } else if (g === 'pita') {
      x.fillStyle = w1; x.beginPath(); x.moveTo(0, S * 0.8); x.lineTo(S, S * 0.74); x.lineTo(S, S); x.lineTo(0, S); x.fill(); x.fillStyle = w2; x.beginPath(); x.moveTo(0, S * 0.775); x.lineTo(S, S * 0.715); x.lineTo(S, S * 0.74); x.lineTo(0, S * 0.8); x.fill(); x.fillStyle = w1; x.fillRect(0, 0, S, S * 0.02);
      x.fillStyle = '#fff'; muat(tb, S * 0.88, S * 0.068); x.fillText(tb, S / 2, ta ? S * 0.862 : S * 0.89); if (ta) { x.fillStyle = w2; muat(ta, S * 0.88, S * 0.042); x.fillText(ta, S / 2, S * 0.94); }
    } else if (g === 'pojok') {
      [[0, 0, 1, 1], [S, S, -1, -1]].forEach(function (z) { x.fillStyle = w1; x.beginPath(); x.moveTo(z[0], z[1]); x.lineTo(z[0] + z[2] * S * 0.34, z[1]); x.lineTo(z[0], z[1] + z[3] * S * 0.34); x.fill(); x.strokeStyle = w2; x.lineWidth = S * 0.016; x.beginPath(); x.moveTo(z[0] + z[2] * S * 0.39, z[1]); x.lineTo(z[0], z[1] + z[3] * S * 0.39); x.stroke(); });
      x.lineWidth = S * 0.03; x.strokeStyle = w1; x.strokeRect(S * 0.015, S * 0.015, S * 0.97, S * 0.97); if (tb) { var z = muat(tb, S * 0.8, S * 0.052), lw = x.measureText(tb).width + z * 1.6; x.fillStyle = w1; A.kotakBulat(x, (S - lw) / 2, S * 0.865, lw, z * 1.9, z); x.fill(); x.fillStyle = '#fff'; x.fillText(tb, S / 2, S * 0.865 + z * 0.98); } if (ta) { x.fillStyle = w2; muat(ta, S * 0.55, S * 0.042); x.fillText(ta, S / 2, S * 0.055); }
    } else if (g === 'lengkung') {
      x.fillStyle = w1; x.beginPath(); x.moveTo(0, 0); x.lineTo(S, 0); x.lineTo(S, S); x.lineTo(0, S); x.closePath(); x.moveTo(S * 0.06, S * 0.83); x.lineTo(S * 0.06, S * 0.36); x.bezierCurveTo(S * 0.08, S * 0.16, S * 0.36, S * 0.17, S * 0.5, S * 0.045); x.bezierCurveTo(S * 0.64, S * 0.17, S * 0.92, S * 0.16, S * 0.94, S * 0.36); x.lineTo(S * 0.94, S * 0.83); x.closePath(); x.fill('evenodd');
      x.strokeStyle = w2; x.lineWidth = S * 0.007; x.globalAlpha = 0.85; x.stroke(); x.globalAlpha = 1; [[0.13, 0.12], [0.87, 0.12]].forEach(function (b) { x.fillStyle = w2; x.beginPath(); for (i = 0; i < 16; i++) { var a = i * Math.PI / 8, r = (i % 2 ? 0.022 : 0.046) * S; x.lineTo(b[0] * S + Math.cos(a) * r, b[1] * S + Math.sin(a) * r); } x.fill(); });
      x.fillStyle = w2; muat(tb, S * 0.88, S * 0.056, 'playfair'); x.fillText(tb, S / 2, ta ? S * 0.892 : S * 0.915); if (ta) { muat(ta, S * 0.88, S * 0.036); x.fillText(ta, S / 2, S * 0.955); }
    } else if (g === 'ganda') {
      x.lineWidth = S * 0.05; x.strokeStyle = w1; x.strokeRect(S * 0.025, S * 0.025, S * 0.95, S * 0.95); x.lineWidth = S * 0.008; x.strokeStyle = w2; x.strokeRect(S * 0.065, S * 0.065, S * 0.87, S * 0.87); x.fillStyle = w1; if (ta) { var za = muat(ta, S * 0.6, S * 0.07, 'playfair'), la = x.measureText(ta).width + za * 1.2; x.fillRect((S - la) / 2, 0, la, S * 0.12); x.fillStyle = w2; x.fillText(ta, S / 2, S * 0.062); }
      if (tb) { x.fillStyle = w1; var zb = muat(tb, S * 0.7, S * 0.06, 'dancing'), lb = x.measureText(tb).width + zb * 1.4; x.fillRect((S - lb) / 2, S * 0.88, lb, S * 0.12); x.fillStyle = w2; x.fillText(tb, S / 2, S * 0.938); }
    } else {
      x.fillStyle = w1; x.beginPath(); x.moveTo(0, S * 0.84); for (i = 0; i <= 8; i++) x.quadraticCurveTo((i + 0.5) / 8 * S, S * (i % 2 ? 0.87 : 0.79), (i + 1) / 8 * S, S * 0.83); x.lineTo(S, S); x.lineTo(0, S); x.fill(); x.save(); x.translate(S, S * 0.16); x.rotate(Math.PI); x.beginPath(); x.moveTo(0, S * 0.055); for (i = 0; i <= 8; i++) x.quadraticCurveTo((i + 0.5) / 8 * S, S * (i % 2 ? 0.09 : 0.03), (i + 1) / 8 * S, S * 0.06); x.lineTo(S, S * 0.16); x.lineTo(0, S * 0.16); x.fill(); x.restore();
      x.fillStyle = w2; muat(tb, S * 0.86, S * 0.078, 'pacifico'); x.fillText(tb, S / 2, S * 0.92); if (ta) { muat(ta, S * 0.8, S * 0.044); x.fillText(ta, S / 2, S * 0.05); }
    }
    return c;
  }
  A.register('twibbon', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); }, bingkai = null, foto = null, no = 0, sendiri = false, msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), zm = by('zoom'), mir = by('miring');
    var w1 = A.warna(q(root, '[data-warna=w1]'), BINGKAI[0][1], susun), w2 = A.warna(q(root, '[data-warna=w2]'), BINGKAI[0][2], susun), daftar = q(root, '[data-bingkai]');
    var L = A.lapisD(q(root, '[data-stage]'), { tanpaHapus: true, jepit: false, atas: function (c) { if (bingkai) c.drawImage(bingkai, 0, 0, L.dimensi().W, L.dimensi().H); }, onUbah: function (x, j) { if (x && j === 'gerak') sinkron(x); } });
    function sinkron(x) { zm.value = Math.round(x.w / x.w0 * 100); mir.value = Math.round((x.r || 0) * 180 / Math.PI); zm.dispatchEvent(new Event('change')); [zm, mir].forEach(function (i) { q(i.parentNode, 'output').textContent = i.value + (i === zm ? '%' : '°'); }); }
    A.slider(zm, function (v) { return v + '%'; }); A.slider(mir, function (v) { return v + '°'; });
    zm.addEventListener('input', function () { var x = L.objek[0]; if (x) { x.w = x.w0 * zm.value / 100; x.h = x.h0 * zm.value / 100; L.gambar(); } }); mir.addEventListener('input', function () { var x = L.objek[0]; if (x) { x.r = mir.value * Math.PI / 180; L.gambar(); } });
    function pasang() { var W = bingkai.width, H = bingkai.height, ob = []; if (foto) { var z = Math.max(W / foto.width, H / foto.height); ob = [{ j: 'gambar', im: foto, x: W / 2, y: H / 2, w: foto.width * z, h: foto.height * z, w0: foto.width * z, h0: foto.height * z, r: 0, id: 1 }]; } L.isi({ W: W, H: H, objek: ob, latar: function (c, w, h) { c.fillStyle = '#e9edf3'; c.fillRect(0, 0, w, h); } }); zm.value = 100; mir.value = 0; [zm, mir].forEach(function (i) { i.dispatchEvent(new Event('input')); }); }
    function susun() { if (sendiri) return; bingkai = buatBingkai(no, 1600, w1.value, w2.value, by('ta').value, by('tb').value); if (L.objek.length) L.gambar(); else pasang(); }
    [by('ta'), by('tb')].forEach(function (i) { i.addEventListener('input', susun); });
    BINGKAI.forEach(function (b, i) { var c = A.canvas(4, 4), t = A.h('button', { type: 'button', 'aria-pressed': String(i === 0), 'aria-label': 'Bingkai ' + b[0], title: b[0] }, [c]); daftar.appendChild(t); t._c = c; t.addEventListener('click', function () { no = i; sendiri = false; q(root, '[data-atur-bingkai]').hidden = false; w1.set(b[1], true); w2.set(b[2], true); by('ta').value = b[3]; by('tb').value = b[4]; A.$$('button', daftar).forEach(function (y) { y.setAttribute('aria-pressed', String(y === t)); }); bingkai = null; var ob = L.objek; bingkai = buatBingkai(no, 1600, b[1], b[2], b[3], b[4]); pasang(); if (ob.length) L.gambar(); }); });
    by('ta').value = BINGKAI[0][3]; by('tb').value = BINGKAI[0][4];
    Promise.all(['poppins', 'playfair', 'dancing', 'pacifico'].map(A.muatHuruf)).then(function () { A.$$('button', daftar).forEach(function (t, i) { var b = BINGKAI[i], k = A.draw(buatBingkai(i, 480, b[1], b[2], b[3], b[4]), 120, 120); t._c.width = t._c.height = 120; t._c.getContext('2d').drawImage(k, 0, 0); }); susun(); });
    q(root, '[data-berkas]').querySelector('input').addEventListener('change', async function (e) { var f = e.target.files[0]; e.target.value = ''; if (!f) return; try { var k = await A.bukaFoto(f, 9e6); if (!A.adaTransparan(k)) { A.msg(msg, 'Bingkai ini tidak punya bagian transparan, jadi fotomu akan tertutup. Pakai file PNG yang bagian tengahnya bolong.', 'warn'); } else A.msg(msg, ''); bingkai = k; sendiri = true; q(root, '[data-atur-bingkai]').hidden = true; A.$$('button', daftar).forEach(function (y) { y.setAttribute('aria-pressed', 'false'); }); pasang(); } catch (x) { A.msg(msg, x.message, 'crit'); } });
    var st = A.satuFoto(root, function (k) { foto = k; if (!bingkai) susun(); pasang(); });
    run.addEventListener('click', async function () { if (!foto) { A.msg(msg, 'Pilih fotomu dulu.', 'warn'); return; } A.busy(run, true); A.msg(msg, ''); try { var W = bingkai.width, H = bingkai.height, z = Math.min(1, 2400 / Math.max(W, H)), c = A.canvas(W * z, H * z), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); L.ekspor(x, z); x.imageSmoothingQuality = 'high'; x.drawImage(bingkai, 0, 0, c.width, c.height); var r = await A.simpanKanvas(c, A.baseName(st.file.name) + '-twibbon', 'image/jpeg', 0.93); A.hasilFoto(out, r, '', c.width, c.height); } catch (e) { A.msg(msg, e.message, 'crit'); } A.busy(run, false); });
  });
})();

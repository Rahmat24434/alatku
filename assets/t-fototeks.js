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
})();

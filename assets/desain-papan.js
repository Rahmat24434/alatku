/* Alatku: papan tulis di studio desain. Garis penghubung antarbenda, cabang peta pikiran, dan ukuran papan. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, U = A.ui, tb = U.tb, geser = U.geser, chip = U.chip, warna = U.warna, bg = U.bg, ket = U.ket, DS = A.desain;
  (DS.tambahan = DS.tambahan || []).push(function (S) {
    var L = S.L, bawaan = { cara: 'lengkung', warna: '#334155', tebal: 6, kepala: 'akhir', putus: 0 };
    function baru(x) { return Object.assign({ j: 'sambung', x: 0, y: 0, w: 10, h: 10, r: 0 }, bawaan, { tebal: bawaan.tebal * S.satuan() }, x || {}); }
    // menaruh garis di belakang benda yang dihubungkannya supaya ujungnya tidak menimpa
    function pasang(l) { S.catat(); l.forEach(function (o) { o.id = DS.idBaru(); var i = L.objek.length; L.objek.forEach(function (z, n) { if ((z.id === o.dari || z.id === o.ke) && n < i) i = n; }); L.objek.splice(i, 0, o); }); S.sinkron(); }
    S.hubungkan = function (cara) {
      var l = L.isiPilihan().filter(function (o) { return o.j !== 'sambung' && o.j !== 'coret'; }), x = cara ? { cara: cara } : {}; if (cara) bawaan.cara = cara;
      if (l.length < 2) { var s = S.satuan(), D = S.D, o = baru(Object.assign(x, l.length ? { dari: l[0].id, pa: [l[0].x, l[0].y], pb: [Math.min(D.w * 0.94, l[0].x + l[0].w / 2 + 260 * s), l[0].y] } : { pa: [D.w / 2 - 190 * s, D.h / 2], pb: [D.w / 2 + 190 * s, D.h / 2] })); pasang([o]); L.gambar(); requestAnimationFrame(function () { L.pilih(o); S.segar(); }); S.roti('Seret ujung garisnya ke benda lain supaya menempel.', 3600); return o; }
      // urut dari kiri ke kanan atau atas ke bawah, lalu dihubungkan berantai
      var dx = Math.max.apply(null, l.map(function (o) { return o.x; })) - Math.min.apply(null, l.map(function (o) { return o.x; })), dy = Math.max.apply(null, l.map(function (o) { return o.y; })) - Math.min.apply(null, l.map(function (o) { return o.y; })); l = l.slice().sort(function (a, b) { return dx >= dy ? a.x - b.x : a.y - b.y; });
      var g = []; for (var i = 1; i < l.length; i++) g.push(baru(Object.assign({}, x, { dari: l[i - 1].id, ke: l[i].id }))); pasang(g); S.segar(); S.roti(g.length > 1 ? g.length + ' garis penghubung ditambahkan' : 'Terhubung. Garisnya ikut saat benda digeser.'); return g[0];
    };
    // cabang baru: salinan benda terpilih di sebelah kanan (atau kiri) beserta garisnya
    S.cabang = function () {
      var o = S.pil(); if (!o || o.j === 'banyak' || o.j === 'sambung') return; var masuk = L.objek.filter(function (z) { return z.j === 'sambung' && z.ke === o.id; })[0], ind = masuk && L.objek.filter(function (z) { return z.id === masuk.dari; })[0], arah = ind && ind.x > o.x ? -1 : 1, sdr = L.objek.filter(function (z) { return z.j === 'sambung' && z.dari === o.id; }).map(function (z) { return L.objek.filter(function (q) { return q.id === z.ke; })[0]; }).filter(Boolean), s = S.satuan();
      var b = DS.salinBanyak([o])[0], jr = o.w + 170 * s, y = o.y; if (sdr.length) { var bw = sdr.slice().sort(function (p, q) { return q.y - p.y; })[0], at = sdr.slice().sort(function (p, q) { return p.y - q.y; })[0]; y = sdr.length % 2 ? bw.y + bw.h / 2 + o.h / 2 + 34 * s : at.y - at.h / 2 - o.h / 2 - 34 * s; b.x = bw.x; } else b.x = o.x + jr * arah; b.y = y; if (b.j === 'teks') b.t = 'Cabang baru'; else if (b.anak) DS.tiap(b.anak, function (z) { if (z.j === 'teks') { z.t = 'Cabang baru'; A.ukurTeks(z); } });
      S.catat(); if (b.j === 'teks') A.ukurTeks(b); S.hidupkan(b); L.objek.push(b); var g = baru({ dari: o.id, ke: b.id, id: DS.idBaru(), kepala: '', warna: masuk ? masuk.warna : bawaan.warna, tebal: masuk ? masuk.tebal : bawaan.tebal * s, cara: masuk ? masuk.cara : bawaan.cara }), i = L.objek.indexOf(o); L.objek.splice(i, 0, g); S.sinkron(); S.segar(); L.pilih(b);
      if (!S.hp.matches && b.j === 'teks' && S.sunting) requestAnimationFrame(function () { S.sunting(b); });
    };
    S.alatObjek.sambung = function (a, ap) { ap('atur', 'Gaya garis', 'sambung'); a('ganti', 'Balik arah', function () { S.ubah(function () { L.isiPilihan().forEach(function (o) { if (o.j !== 'sambung') return; var d = o.dari, p = o.pa; o.dari = o.ke; o.pa = o.pb; o.ke = d; o.pb = p; if (!o.dari) delete o.dari; if (!o.ke) delete o.ke; }); }); }); };
    S.panelObjek.sambung = 'sambung'; S.namaObjek.sambung = function () { return 'Garis penghubung'; };
    function u(k, f) { return S.u1(k, function (v, o) { if (o.j !== 'sambung') return; f(v, o); }); }
    S.PANEL.sambung = { n: 'Garis penghubung', butuh: function (o) { return o.j === 'sambung'; }, f: function (s) {
      var o = S.pil(); s(bg('Bentuk', [chip([['lengkung', 'Lengkung'], ['siku', 'Siku'], ['lurus', 'Lurus']], o.cara, u('sc', function (v, x) { x.cara = bawaan.cara = v; }))])); s(bg('Kepala panah', [chip([['', 'Tanpa'], ['akhir', 'Di akhir'], ['awal', 'Di awal'], ['dua', 'Dua arah']], o.kepala == null ? 'akhir' : o.kepala, u('sk', function (v, x) { x.kepala = bawaan.kepala = v; }))])); s(bg('Garis', [chip([[0, 'Penuh'], [1, 'Putus'], [2, 'Titik']], o.putus || 0, u('sp', function (v, x) { x.putus = bawaan.putus = v; }))]));
      s(bg('Warna', [warna(o.warna, u('sw', function (v, x) { x.warna = bawaan.warna = v; }))])); s(geser('Tebal', 1, 40, 0.5, o.tebal / S.satuan(), function (v) { return v.toFixed(v < 10 ? 1 : 0).replace('.', ','); }, u('st', function (v, x) { bawaan.tebal = v; x.tebal = v * S.satuan(); }))); s(ket('Seret titik di ujungnya ke benda lain supaya menempel. Garis ikut bergerak saat bendanya digeser.'));
    } };
    S.menu.push(function (p, m) { if (p && p.j === 'banyak') m.push(null, ['Hubungkan dengan garis', function () { S.hubungkan(); }]); else if (p && /^(teks|bentuk|pil|bulat|grup|vektor|gambar|kotak|ikon)$/.test(p.j)) m.push(null, ['Tambah cabang', S.cabang, 'Tab'], ['Tarik garis dari sini', function () { S.hubungkan(); }]); });
    S.pintas.push(function (e, c) { if (e.key === 'Tab' && !c && !e.altKey && !e.shiftKey && S.pil() && /^(teks|bentuk|pil|bulat|grup)$/.test(S.pil().j) && (document.activeElement === S.E.kv || document.activeElement === document.body)) { S.cabang(); return true; } return false; });
    S.aplikasi.push({ i: 'cabang', n: 'Garis penghubung', k: 'Diagram alur dan peta pikiran', f: function () { S.hubungkan(); }, u: 14 });
  });
})();

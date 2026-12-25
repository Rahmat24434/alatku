/* Alatku: bagan dari tulisan di studio desain. Hasilnya satu grup yang isinya bisa diubah lagi, atau dipisah menjadi benda biasa. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, U = A.ui, tb = U.tb, DS = A.desain;
  (DS.tambahan = DS.tambahan || []).push(function (S) {
    var L = S.L;
    // satu langkah urungkan: benda-bendanya langsung masuk sebagai satu grup
    function jadiGrup(l) { l = DS.salinBanyak(l); A.kaitkan(l); var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; l.forEach(function (o) { if (o.j === 'teks') A.ukurTeks(o); if (o.j === 'sambung') A.jalurSambung(o); var c = Math.abs(Math.cos(o.r || 0)), n = Math.abs(Math.sin(o.r || 0)), w = (o.w * c + o.h * n) / 2, t = (o.w * n + o.h * c) / 2; x0 = Math.min(x0, o.x - w); x1 = Math.max(x1, o.x + w); y0 = Math.min(y0, o.y - t); y1 = Math.max(y1, o.y + t); }); var x = (x0 + x1) / 2, y = (y0 + y1) / 2, g = { id: DS.idBaru(), j: 'grup', x: x, y: y, w: x1 - x0, h: y1 - y0, r: 0, anak: l.map(function (o) { return DS.pindahkan(o, -x, -y); }) }; g.w0 = g.w; return g; }
    S.jadiGrup = jadiGrup;
    S.buatBagan = async function (awal, grup) {
      await A.skrip(['bagan-susun.js']); var B = A.bagan2, D = S.D, P = B.penyusun({ awal: awal || { jenis: 'organisasi' } }), pakai = tb('st-ut', 'cek', grup ? 'Perbarui' : 'Taruh di halaman', function () { pasang(false); }, true), aksi = [pakai]; if (!grup) aksi.push(tb('st-bi', 'tambah', 'Halaman baru', function () { pasang(true); }, true)); var t = S.tirai(grup ? 'Ubah isi bagan' : 'Bagan dari tulisan', [P.el], aksi); t.kb.classList.add('bgn-lebar');
      function pasang(baru) {
        var r = P.hasil(), v = P.nilai(); if (!r) { S.roti('Tulis isinya dulu.'); return; } t.t.remove(); if (baru) S.tambahHal(false); var W = grup ? grup.w : D.w, H = grup ? Math.max(grup.h, grup.w * r.h / r.w * 0.6) : D.h, kosong = !L.objek.length; B.pas(r, W, H, grup ? 1 : kosong ? 0.94 : 0.86); if (!grup && kosong && S.hal().latar.w === '#ffffff' && !S.hal().latar.pola && r.latar.w !== '#ffffff') S.hal().latar = { j: 'warna', w: r.latar.w };
        S.catat(); var g = jadiGrup(grup ? r.ob.map(function (o) { return DS.pindahkan(o, grup.x - W / 2, grup.y - H / 2); }) : r.ob), lama = grup ? L.objek.indexOf(grup) : -1; g.bagan = v; if (lama >= 0) { g.x = grup.x; g.y = grup.y; g.r = grup.r || 0; L.objek.splice(lama, 1, g); } else L.objek.push(g); S.hidupkan(g); S.sinkron(); L.pilih(g); S.segar(); S.roti(grup ? 'Bagan diperbarui' : 'Klik dua kali bagannya untuk mengubah isinya.', 3600);
      }
      return P;
    };
    // tombol "Ubah isi bagan" untuk grup yang dibuat dari sini
    S.alatObjek.grup = function (a, ap, o) { if (o.bagan) a('edit', 'Ubah bagan', function () { S.buatBagan(o.bagan, o); }); a('pisahgrup', 'Pisahkan', S.pisahkan); ap(o.bagan ? 'teks' : 'edit', 'Isi grup', 'grup'); };
    var f0 = S.PANEL.grup.f; S.PANEL.grup.f = function (s, tab) { var o = S.pil(); if (o && o.bagan) s(tb('st-ut', 'edit', 'Ubah isi bagan', function () { S.buatBagan(o.bagan, o); }, true)); f0(s, tab); };
    S.menu.push(function (p, m) { if (p && p.j === 'grup' && p.bagan) m.push(null, ['Ubah isi bagan', function () { S.buatBagan(p.bagan, p); }]); });
    S.E.kv.addEventListener('dblclick', function () { var o = S.pil(); if (o && o.j === 'grup' && o.bagan) S.buatBagan(o.bagan, o); });
    S.aplikasi.push({ i: 'cabang', n: 'Bagan dari tulisan', k: 'Struktur organisasi, peta pikiran, alur', f: function () { S.buatBagan(); }, u: 13 });
  });
})();

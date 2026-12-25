/* Alatku: foto jadi vektor, dan berkas SVG masuk sebagai bentuk yang warnanya bisa diganti, langsung di studio desain. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, U = A.ui, tb = U.tb, bg = U.bg, ket = U.ket, chip = U.chip, geser = U.geser, cek = U.cek, DS = A.desain; DS.tambahan = DS.tambahan || [];
  DS.tambahan.push(function (S) {
    // z: { n nama, w, h, vb: [lebar, tinggi], ps }
    S.tambahVektor = function (z) { var D = S.D, s = Math.min(D.w * 0.62 / z.w, D.h * 0.6 / z.h); return S.tambah({ j: 'vektor', nm: z.n || 'Gambar vektor', vb: z.vb, ps: z.ps, w: z.w * s, h: z.h * s }, 'vektor'); };
    S.terimaSvg = async function (f) { if (f.size > 3e6) return false; try { await A.skrip(['vektor.js', 'svg-baca.js']); var z = A.svgBaca(await f.text()); if (!z || z.ps.length > 1500) return false; S.tambahVektor({ n: (f.name || 'SVG').replace(/\.svg$/i, ''), w: z.w, h: z.h, vb: [z.w, z.h], ps: z.ps }); return true; } catch (e) { return false; } };

    var OP = { cara: 'datar', warna: 0, latar: true }, no = 0;
    function potongan(o) { if (!o.pas) return o.im; var d = A.dims(o.im), k = Math.max(o.w / d.w, o.h / d.h) * (o.pz || 1), sw = o.w / k, sh = o.h / k, c = A.canvas(sw, sh); c.getContext('2d').drawImage(o.im, (d.w - sw) * (o.px == null ? 0.5 : o.px), (d.h - sh) * (o.py == null ? 0.5 : o.py), sw, sh, 0, 0, c.width, c.height); return c; }
    S.PANEL.jejak = { n: 'Jadikan vektor', butuh: function (o) { return o.j === 'gambar' && !o.kosong && !o.vid; }, f: function (s) {
      var o = S.pil(), z = null, t = 0, im = h('img', { alt: 'Contoh hasil vektor', class: 'ds-jejak' }), k = ket('Menjejak…'), ok = tb('st-ut', 'cek', 'Pakai hasilnya', pakai, true); ok.disabled = true;
      s(ket('Cocok untuk logo, tulisan, tanda tangan, dan gambar kartun. Hasilnya tajam di ukuran berapa pun dan warnanya bisa diganti satu per satu.')); s(im); s(k); s(bg('Jenis gambar', [chip([['datar', 'Berwarna'], ['bw', 'Hitam putih']], OP.cara, function (v) { OP.cara = v; S.panel('jejak', null, true); })])); if (OP.cara === 'datar') s(geser('Jumlah warna', 1, 24, 1, Math.max(1, OP.warna), function (v) { return v < 2 ? 'Otomatis' : v; }, function (v) { OP.warna = v < 2 ? 0 : v; jadwal(); })); s(cek('Buang latar', OP.latar, function (v) { OP.latar = v; jadwal(); })); s(h('div', { class: 'stp-aksi' }, [ok])); s(ket('Foto orang dan pemandangan sebaiknya tetap jadi foto.'));
      function jadwal() { clearTimeout(t); t = setTimeout(jejak, 260); }
      async function jejak() { var n = ++no; ok.disabled = true; im.style.opacity = 0.4; k.textContent = 'Menjejak…'; try { await A.skrip(['jejak.js']); var pt = potongan(o), ft = A.jejak.jenis(pt) === 'foto', r = await A.jejak.buat(pt, { cara: OP.cara, warna: OP.warna || (ft ? 6 : 0), bintik: ft ? 8 : 2, latar: OP.latar }); if (n !== no || !im.isConnected) return; z = r; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(A.jejak.svg(z)); var banyak = z.ps.length > 1500; k.textContent = !z.ps.length ? 'Tidak ada bentuk yang tersisa. Coba matikan Buang latar.' : z.ps.length + ' bentuk, ' + z.warna.length + ' warna.' + (banyak ? ' Terlalu rinci untuk diolah di sini, kurangi warnanya.' : ''); ok.disabled = !z.ps.length || banyak; } catch (e) { if (n === no) k.textContent = 'Tidak berhasil: ' + e.message; } im.style.opacity = 1; }
      function pakai() { if (!z || S.pil() !== o) return; S.ubah(function () { var simpan = { id: 1, x: 1, y: 1, w: 1, h: 1, r: 1, a: 1, balik: 1, tegak: 1, tautan: 1, kunci: 1, an: 1 }; Object.keys(o).forEach(function (q) { if (!simpan[q]) delete o[q]; }); o.j = 'vektor'; o.nm = 'Gambar vektor'; o.vb = z.vb; o.ps = z.ps; }); S.L.pilih(o); S.panel('vektor'); S.lukisAlat(); S.roti('Sudah jadi vektor. Warnanya bisa diganti di sini.'); }
      jejak();
    } };
    S.alatSemua.push(function (a, ap, o) { if (o.j === 'gambar' && !o.kosong && !o.vid) ap('pena', 'Jadikan vektor', 'jejak'); });
  });
})();

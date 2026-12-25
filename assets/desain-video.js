/* Alatku: klip video di halaman desain. Objeknya foto biasa (o.j = 'gambar') ditambah o.vid = { d: lama asli, a: mulai, b: selesai, vol, ulang }.
   Di halaman diam yang tampil gambar depannya; saat ditayangkan, dicoba, atau diekspor jadi MP4 dan GIF, klipnya berjalan. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, U = A.ui, tb = U.tb, bg = U.bg, ket = U.ket, geser = U.geser, cek = U.cek, DS = A.desain, DUR = 5; DS.tambahan = DS.tambahan || [];
  function dt(v) { return (Math.round(v * 10) / 10).toFixed(1).replace('.', ',') + ' dtk'; } function persen(v) { return Math.round(v * 100) + '%'; } function lamaKlip(z) { return Math.max(0.2, (z.b || z.d) - (z.a || 0)); }
  DS.klipHal = function (p) { var l = []; (function cari(ob) { ob.forEach(function (o) { if (o.sembunyi) return; if (o.anak) cari(o.anak); else if (o.j === 'gambar' && o.vid && o.m) l.push(o); }); })(p.ob); return l; };

  DS.tambahan.push(function (S) {
    function alamat(m) { return m.url || (m.url = URL.createObjectURL(m.blob)); } S.saatTutup.push(function () { Object.keys(S.G).forEach(function (k) { if (S.G[k].url) { URL.revokeObjectURL(S.G[k].url); S.G[k].url = null; } }); });

    // ---------- menambah klip ----------
    S.adaVideo = function (f) { return /^video\//.test(f.type) || /\.(mp4|mov|m4v|webm|mkv|3gp)$/i.test(f.name); };
    S.tambahVideo = async function (f, latar) {
      if (f.size > 4e8) throw A.userError('Videonya lebih dari 400 MB. Kecilkan dulu lewat alat Kompres Video, atau pakai Editor Video.'); var k; try { k = await DS.gambarKlip(f, 0); } catch (e) { throw A.userError('Video ' + f.name + ' tidak bisa diputar di browser ini. Ubah dulu ke MP4 lewat alat Konversi Video.'); }
      var m = S.catatMedia(f, k.c, f.name, { j: 'video', d: k.d }), z = { d: k.d, a: 0, b: k.d, vol: 1 }, D = S.D; S.ubah(function () { var p = S.hal(); if (k.d > (p.dur || DUR)) p.dur = Math.min(120, Math.ceil(k.d * 2) / 2); });
      var o = S.tambahFoto(m, Object.assign({ vid: z }, latar ? { w: D.w, h: D.h, x: D.w / 2, y: D.h / 2 } : {})); if (latar && S.urut) for (var i = 0; i < 200 && S.L.objek.indexOf(S.pil()) > 0; i++) S.urut(-1); S.panel('klip'); if (f.size > 8e7) S.roti('Klip ini ' + A.bytes(f.size) + '. Tersimpan di perangkat ini, jadi pastikan ruangnya cukup.', 5000); return o;
    };
    // gambar depan mengikuti titik mulai klip
    S.gambarDepan = function (o) { var m = S.G[o.m], a = Math.round((o.vid.a || 0) * 10) / 10; if (!m) return null; m.depan = m.depan || { 0: m.im }; if (m.depan[a]) return m.depan[a]; if (!m.nanti) m.nanti = {}; if (!m.nanti[a]) { m.nanti[a] = 1; DS.gambarKlip(m.blob, a).then(function (k) { m.depan[a] = k.c; if (!S.hidup) return; S.D.hal.forEach(function (p) { p.ob.forEach(S.hidupkan); }); S.L.gambar(); S.lukisHal(true); }, function () { m.depan[a] = m.im; }); } return m.im; };

    // ---------- memutar klip satu halaman (pratinjau dan presentasi) ----------
    S.putarKlip = function (p, suara) {
      var L = DS.klipHal(p).map(function (o) { var m = S.G[o.m], v = document.createElement('video'); if (!m) return null; v.playsInline = true; v.preload = 'auto'; v.volume = o.vid.vol == null ? 1 : o.vid.vol; v.muted = !suara || !v.volume; v.src = alamat(m); try { v.currentTime = o.vid.a || 0; } catch (e) { /* sebentar lagi */ } return { o: o, v: v }; }).filter(Boolean), hidup = true;
      return { ada: L.length > 0, mulai: function () { L.forEach(function (z) { z.v.currentTime = z.o.vid.a || 0; z.v.play().catch(function () { if (!hidup) return; z.v.muted = true; z.v.play().catch(function () { /* tetap gambar depan */ }); }); }); }, jeda: function (ya) { L.forEach(function (z) { if (ya) z.v.pause(); else z.v.play().catch(function () {}); }); },
        bingkai: function (o) { var z = L.filter(function (q) { return q.o.id === o.id; })[0]; if (!z || z.v.readyState < 2) return null; if (z.v.ended || z.v.currentTime >= (o.vid.b || z.v.duration) - 0.04) { if (o.vid.ulang) { z.v.currentTime = o.vid.a || 0; if (z.v.paused) z.v.play().catch(function () {}); } else if (!z.v.paused) z.v.pause(); } return z.v; },
        henti: function () { hidup = false; L.forEach(function (z) { z.v.pause(); z.v.removeAttribute('src'); z.v.load(); }); L = []; } };
    };

    // ---------- klip untuk ekspor: daftar lapisan video di garis waktu, didekode bingkai demi bingkai ----------
    // T: hasil garisWaktu. Hasil: { lapis, G, gagal: [nama], ambil(fn, i, o, y) }
    S.klipEkspor = async function (T, V) {
      var lapis = [], G = {}, peta = {}, gagal = []; for (var i = 0; i < T.T.length; i++) { var z = T.T[i], l = DS.klipHal(z.p); for (var q = 0; q < l.length; q++) { var o = l[q], m0 = S.G[o.m], m = peta[o.m]; if (!m0) continue; if (m === undefined) { try { m = await V.muat(new File([m0.blob], m0.nama || 'klip.mp4', { type: m0.blob.type })); if (m.jenis !== 'video') m = null; } catch (e) { m = null; gagal.push(m0.nama); } peta[o.m] = m; if (m) G[m.id] = m; } if (!m) continue; var a = o.vid.a || 0, pj = Math.min(lamaKlip(o.vid), Math.max(0.1, m.durasi - a)), n = 0; for (var t = z.t0; t < z.t1 - 0.01; t += pj, n++) { lapis.push({ id: i + ':' + o.id + ':' + n, j: 'video', m: m.id, t0: t, t1: Math.min(z.t1, t + pj), a0: a, cepat: 1, w: o.w, h: o.h, penuh: true, vol: o.vid.vol == null ? 1 : o.vid.vol }); if (!o.vid.ulang) break; } } }
      return { lapis: lapis, G: G, gagal: gagal, m: function (o) { return peta[o.m] || null; }, bingkai: function (ambil, i, o, y) { var m = peta[o.m]; if (!m) return null; var pj = Math.min(lamaKlip(o.vid), Math.max(0.1, m.durasi - (o.vid.a || 0))), n = o.vid.ulang ? Math.floor(y / pj + 1e-6) : 0, r = ambil('lapis', { id: i + ':' + o.id + ':' + n, m: m.id }); return r && r.g || null; }, lepas: function () { Object.keys(G).forEach(function (k) { V.lepas(G[k]); }); } };
    };

    // ---------- panel ----------
    S.PANEL.klip = { n: 'Klip video', butuh: function (o) { return o.j === 'gambar' && !!o.vid; }, f: function (s) {
      var o = S.pil(), m = S.G[o.m], z = o.vid, p = S.hal(); if (!m) { s(ket('Berkas videonya tidak ada lagi di perangkat ini.')); return; } function u(x, k) { S.ubah(function () { var q = S.pil(); q.vid = Object.assign({}, q.vid, x); }, k); z = S.pil().vid; } var v = h('video', { controls: true, playsinline: true, preload: 'metadata', class: 'ds-klip', src: alamat(m) + '#t=' + (z.a || 0) }), info = ket(''); v.addEventListener('timeupdate', function () { if (!v.paused && v.currentTime >= z.b) v.pause(); }); s(v);
      function tulis() { var d = p.dur || DUR, l = lamaKlip(z); info.textContent = 'Klip ' + dt(l) + ', halaman ini tampil ' + dt(d) + (l > d + 0.05 ? '. Sisanya terpotong.' : l < d - 0.05 ? z.ulang ? '. Klipnya diulang.' : '. Gambar terakhirnya diam sampai halaman selesai.' : '.'); }
      s(geser('Mulai', 0, Math.max(0.2, z.d - 0.2), 0.1, z.a || 0, dt, function (x) { u({ a: Math.min(x, (z.b || z.d) - 0.2) }, 'klipa'); v.currentTime = z.a; tulis(); })); s(geser('Selesai', 0.2, z.d, 0.1, z.b || z.d, dt, function (x) { u({ b: Math.max(x, (z.a || 0) + 0.2) }, 'klipb'); v.currentTime = Math.max(0, z.b - 0.1); tulis(); })); s(geser('Suara', 0, 1, 0.05, z.vol == null ? 1 : z.vol, persen, function (x) { u({ vol: x }, 'klipv'); v.volume = x; })); s(cek('Ulangi sampai halaman selesai', !!z.ulang, function (x) { u({ ulang: x || undefined }); tulis(); })); s(info); tulis();
      s(h('div', { class: 'stp-aksi' }, [tb('st-ut', 'main', 'Coba di halaman', function () { S.cobaAnim(Math.min(30, p.dur || DUR), true); }, true), tb('st-bi', 'atur', 'Samakan lama halaman', function () { S.ubah(function () { S.hal().dur = Math.min(120, Math.max(1, Math.round(lamaKlip(z) * 10) / 10)); }); tulis(); }, true)])); s(tb('st-bi', 'latar', 'Jadikan latar halaman', function () { S.ubah(function () { var q = S.pil(), D = S.D; q.x = D.w / 2; q.y = D.h / 2; q.w = D.w; q.h = D.h; q.r = 0; q.pas = true; delete q.bentuk; }); for (var i = 0; i < 200 && S.L.objek.indexOf(S.pil()) > 0; i++) S.urut(-1); S.L.gambar(); }, true));
      s(ket('Klip berjalan saat ditayangkan, dan ikut di MP4, GIF, dan PowerPoint. Di PNG, JPG, dan PDF yang tampil gambar di titik mulainya.'));
    } };
    var lamaF = S.PANEL.tambahfoto.f; S.PANEL.tambahfoto.f = function (s, tab) { s(tb('st-bi', 'video', 'Tambah klip video', function () { S.pilihBerkas('foto', 'video/*,.mkv,.mov', false); }, true)); lamaF(s, tab); };
  });
})();

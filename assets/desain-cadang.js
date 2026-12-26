/* Alatku: cadangkan semua desain ke satu berkas ZIP, lalu pulihkan di perangkat lain. Dimuat hanya saat dipakai. */
(function () {
  'use strict';
  var A = window.Alatku, DS = A.desain, KUNCI = ['alatku-merek', 'alatku-hurufku'];
  DS.cadangkan = async function (lapor) {
    var l = await DS.daftar(), Z = new (await A.lib('jszip'))(), M = {}, no = 0, ids = {}; if (!l.length) throw A.userError('Belum ada desain yang tersimpan di perangkat ini.');
    l.forEach(function (r) { (r.media || []).forEach(function (m) { ids[m] = 1; }); });
    var kk = (await DS.idb('media', 'readonly', function (o) { return o.getAllKeys(); })) || []; kk = kk.filter(function (k) { return ids[k] || /^(merek|huruf):/.test(k); });
    for (var i = 0; i < kk.length; i++) { var v = await DS.idb('media', 'readonly', (function (k) { return function (o) { return o.get(k); }; })(kk[i])); if (!v) continue; var b = v.blob || (v.buf ? new Blob([v.buf]) : null); if (!b) continue; var f = 'media/' + (no++); Z.file(f, b, { compression: 'STORE' }); M[kk[i]] = { f: f, nama: v.nama, asal: v.asal, jenis: b.type || '', huruf: !!v.buf }; if (lapor) lapor((i + 1) / kk.length * 0.7, 'Mengumpulkan foto ' + (i + 1) + ' dari ' + kk.length); }
    Z.file('desain.json', JSON.stringify({ aplikasi: 'Desainku', versi: 1, t: Date.now(), desain: l.map(function (r) { var o = Object.assign({}, r); delete o._t; return o; }), media: M, setelan: KUNCI.reduce(function (o, k) { try { o[k] = localStorage.getItem(k); } catch (e) { /* tidak ada */ } return o; }, {}) }), { compression: 'DEFLATE' });
    var bl = await Z.generateAsync({ type: 'blob' }, function (m) { if (lapor) lapor(0.7 + m.percent / 100 * 0.3, 'Menyusun berkas'); }), d = new Date(), n = 'Cadangan Desainku ' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.zip';
    await A.save(bl, n); return { n: l.length, u: bl.size, nama: n };
  };
  // benar kalau ZIP ini cadangan Desainku
  DS.cekCadangan = async function (file) { try { var Z = await (await A.lib('jszip')).loadAsync(file); return Z.file('desain.json') ? Z : null; } catch (e) { return null; } };
  DS.pulihkanSemua = async function (Z, lapor) {
    var j; try { j = JSON.parse(await Z.file('desain.json').async('string')); } catch (e) { throw A.userError('Berkas cadangannya rusak atau tidak lengkap.'); } if (j.aplikasi !== 'Desainku' || !Array.isArray(j.desain)) throw A.userError('Ini bukan cadangan Desainku.');
    var ada = {}, baru = 0, lama = 0, mk = Object.keys(j.media || {}), punya = {}; (await DS.daftar()).forEach(function (r) { ada[r.id] = r; }); ((await DS.idb('media', 'readonly', function (o) { return o.getAllKeys(); })) || []).forEach(function (k) { punya[k] = 1; });
    for (var i = 0; i < mk.length; i++) { var k = mk[i], z = j.media[k], f = Z.file(z.f); if (!f || punya[k]) continue; var isi = z.huruf ? { buf: await f.async('arraybuffer'), nama: z.nama } : { blob: new Blob([await f.async('arraybuffer')], { type: z.jenis }), nama: z.nama, asal: z.asal }; await DS.idb('media', 'readwrite', (function (k2, v2) { return function (o) { o.put(v2, k2); }; })(k, isi)); if (lapor) lapor((i + 1) / mk.length * 0.9, 'Memulihkan foto ' + (i + 1) + ' dari ' + mk.length); }
    for (i = 0; i < j.desain.length; i++) { var r = j.desain[i]; if (!r || !r.id || !r.d) continue; if (ada[r.id] && ada[r.id].t >= r.t) { lama++; continue; } await DS.idb('desain', 'readwrite', (function (x) { return function (o) { o.put(x); }; })(r)); baru++; }
    var st = j.setelan || {}; KUNCI.forEach(function (k) { try { if (st[k] && !localStorage.getItem(k)) localStorage.setItem(k, st[k]); } catch (e) { /* penuh */ } }); return { baru: baru, lama: lama };
  };
})();

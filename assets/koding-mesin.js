/* Mesin permainan koding: susunan blok, jalannya robot, dan ubahannya menjadi kode Python. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, K = A.KD = {}, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], no = 1;
  K.KOND = { d: 'jalan di depan', k: 'jalan di kiri', n: 'jalan di kanan', b: 'ada baterai di sini', D: 'tidak ada jalan di depan' };
  K.WADAH = { u: 1, s: 1, h: 1, j: 1, J: 1 };
  K.blok = function (t) { var b = { id: no++, t: t }; if (t === 'u') { b.n = 3; b.isi = []; } if (t === 's') { b.k = 'd'; b.isi = []; } if (t === 'h') b.isi = []; if (t === 'j') { b.k = 'n'; b.isi = []; } if (t === 'J') { b.k = 'd'; b.isi = []; b.lain = []; } return b; };
  // tulisan pendek -> blok. m maju, l kiri, r kanan, a ambil, f jurus, 3[..] ulang, w(d)[..] selama, h[..] sampai bendera, i(k)[..] jika, i(k)[..]:[..] jika-kalau tidak
  K.baca = function (s) {
    var i = 0, p = String(s || '').split('|'); s = p[0]; function isi() { var o = []; while (i < s.length && s[i] !== ']') { var c = s[i], b, m; if (/\s/.test(c)) { i++; continue; } if (/[mlraf]/.test(c)) { o.push(K.blok(c)); i++; continue; } if ((m = /^(\d+)\[/.exec(s.slice(i)))) { b = K.blok('u'); b.n = +m[1]; i += m[0].length; b.isi = isi(); i++; o.push(b); continue; } if ((m = /^([wi])\((\w)\)\[/.exec(s.slice(i)))) { b = K.blok(m[1] === 'w' ? 's' : 'j'); b.k = m[2]; i += m[0].length; b.isi = isi(); i++; if (s.slice(i, i + 2) === ':[') { i += 2; b.t = 'J'; b.lain = isi(); i++; } o.push(b); continue; } if (s.slice(i, i + 2) === 'h[') { b = K.blok('h'); i += 2; b.isi = isi(); i++; o.push(b); continue; } throw new Error('Tulisan blok salah di ' + s.slice(i)); } return o; }
    var U = isi(), F = []; if (p[1] != null) { s = p[1]; i = 0; F = isi(); } return { u: U, f: F };
  };
  K.tulis = function (P) { function t(l) { return l.map(function (b) { return b.t === 'u' ? b.n + '[' + t(b.isi) + ']' : b.t === 's' ? 'w(' + b.k + ')[' + t(b.isi) + ']' : b.t === 'h' ? 'h[' + t(b.isi) + ']' : b.t === 'j' ? 'i(' + b.k + ')[' + t(b.isi) + ']' : b.t === 'J' ? 'i(' + b.k + ')[' + t(b.isi) + ']:[' + t(b.lain) + ']' : b.t; }).join(''); } return t(P.u) + (P.f.length ? '|' + t(P.f) : ''); };
  K.jumlah = function (l) { return l.reduce(function (a, b) { return a + 1 + (b.isi ? K.jumlah(b.isi) : 0) + (b.lain ? K.jumlah(b.lain) : 0); }, 0); };
  K.semua = function (P) { return K.jumlah(P.u) + K.jumlah(P.f); };
  // peta: { b: baris-baris ('#' bukan jalan, '.' jalan, 'b' baterai), x, y, d, gx, gy }
  K.peta = function (L) {
    if (L.map) { var P = { b: [], d: L.d == null ? 1 : L.d }; L.map.forEach(function (r, y) { P.b.push(r.replace(/[SG]/g, '.')); var s = r.indexOf('S'), g = r.indexOf('G'); if (s >= 0) { P.x = s; P.y = y; } if (g >= 0) { P.gx = g; P.gy = y; } }); return P; }
    var C = {}, d0 = L.d == null ? 1 : L.d, akhir = null; function gali(s, utama) { var x = 0, y = 0, d = d0; C['0,0'] = C['0,0'] || '.'; s.split('').forEach(function (c) { if (c === 'm') { x += DX[d]; y += DY[d]; C[x + ',' + y] = C[x + ',' + y] || '.'; } else if (c === 'l') d = (d + 3) % 4; else if (c === 'r') d = (d + 1) % 4; else if (c === 'b') C[x + ',' + y] = 'b'; }); if (utama) akhir = [x, y]; }
    gali(K.urai(L.p), true); (L.x || []).forEach(function (s) { gali(K.urai(s)); }); var ks = Object.keys(C).map(function (k) { return k.split(',').map(Number); }), x0 = Math.min.apply(null, ks.map(function (k) { return k[0]; })), y0 = Math.min.apply(null, ks.map(function (k) { return k[1]; })), x1 = Math.max.apply(null, ks.map(function (k) { return k[0]; })), y1 = Math.max.apply(null, ks.map(function (k) { return k[1]; })), W = x1 - x0 + 1, H = y1 - y0 + 1, lb = Math.max(5, W + 2), tg = Math.max(5, H + 2), ox = Math.floor((lb - W) / 2) - x0, oy = Math.floor((tg - H) / 2) - y0, B = [];
    for (var y = 0; y < tg; y++) { var r = ''; for (var x = 0; x < lb; x++) r += C[(x - ox) + ',' + (y - oy)] || '#'; B.push(r); } return { b: B, x: ox, y: oy, d: d0, gx: akhir[0] + ox, gy: akhir[1] + oy };
  };
  // "3(mrml)mm" -> "mrmlmrmlmrmlmm"
  K.urai = function (s) { var r = /(\d+)\(([^()]*)\)/; while (r.test(s)) s = s.replace(r, function (_, n, t) { return new Array(+n + 1).join(t); }); return s; };
  // menjalankan program; menghasilkan langkah satu per satu supaya bisa ditayangkan
  K.jalan = function* (P, T, batas) {
    var R = { x: T.x, y: T.y, d: T.d, n: 0, ambil: {}, ingat: 0 }, bt = {}, total = 0, dalam = 0; batas = batas || 1200; T.b.forEach(function (r, y) { r.split('').forEach(function (c, x) { if (c === 'b') { bt[x + ',' + y] = 1; total++; } }); }); R.total = total;
    function ada(d) { var x = R.x + DX[(R.d + d) % 4], y = R.y + DY[(R.d + d) % 4]; return !!T.b[y] && !!T.b[y][x] && T.b[y][x] !== '#'; } function di() { return R.x === T.gx && R.y === T.gy; }
    function kond(k) { return k === 'd' ? ada(0) : k === 'D' ? !ada(0) : k === 'k' ? ada(3) : k === 'n' ? ada(1) : k === 'b' ? !!bt[R.x + ',' + R.y] : false; }
    function* larik(l) { for (var i = 0; i < l.length; i++) { var b = l[i], j; if (++R.n > batas) throw { henti: 'putar' };
      if (b.t === 'm') { if (!ada(0)) { yield { a: 'tabrak', b: b.id, x: R.x + DX[R.d] * 0.32, y: R.y + DY[R.d] * 0.32, d: R.d }; throw { henti: 'tabrak' }; } R.x += DX[R.d]; R.y += DY[R.d]; yield { a: 'maju', b: b.id, x: R.x, y: R.y, d: R.d }; }
      else if (b.t === 'l' || b.t === 'r') { R.d = (R.d + (b.t === 'l' ? 3 : 1)) % 4; yield { a: b.t === 'l' ? 'kiri' : 'kanan', b: b.id, x: R.x, y: R.y, d: R.d }; }
      else if (b.t === 'a') { var k = R.x + ',' + R.y; if (!bt[k]) { yield { a: 'kosong', b: b.id, x: R.x, y: R.y, d: R.d }; throw { henti: 'kosong' }; } delete bt[k]; R.ambil[k] = 1; yield { a: 'ambil', b: b.id, x: R.x, y: R.y, d: R.d, k: k }; }
      else if (b.t === 'u') { for (j = 0; j < b.n; j++) { yield { a: 'cek', b: b.id, ke: j + 1 }; yield* larik(b.isi); } }
      else if (b.t === 's') { while (kond(b.k)) { yield { a: 'cek', b: b.id }; if (++R.n > batas) throw { henti: 'putar' }; yield* larik(b.isi); } }
      else if (b.t === 'h') { while (!di()) { yield { a: 'cek', b: b.id }; if (++R.n > batas) throw { henti: 'putar' }; yield* larik(b.isi); } }
      else if (b.t === 'j') { yield { a: 'cek', b: b.id }; if (kond(b.k)) yield* larik(b.isi); }
      else if (b.t === 'J') { yield { a: 'cek', b: b.id }; yield* larik(kond(b.k) ? b.isi : b.lain); }
      else if (b.t === 'f') { if (++dalam > 60) throw { henti: 'putar' }; yield { a: 'cek', b: b.id }; yield* larik(P.f); dalam--; } } }
    var h; try { yield* larik(P.u); h = !di() ? 'belum' : Object.keys(bt).length ? 'baterai' : 'menang'; } catch (e) { if (!e || !e.henti) throw e; h = e.henti; } return { h: h, n: R.n, sisa: Object.keys(bt).length, total: total };
  };
  K.uji = function (P, T) { var g = K.jalan(P, T), r = g.next(); while (!r.done) r = g.next(); return r.value; };
  K.PESAN = { tabrak: 'Kobi menabrak. Di kotak itu tidak ada jalan.', kosong: 'Tidak ada baterai di kotak ini, jadi tidak ada yang bisa diambil.', belum: 'Programnya selesai, tetapi Kobi belum sampai di bendera.', baterai: 'Kobi sudah di bendera, tetapi masih ada baterai yang tertinggal.', putar: 'Programnya berputar terus tanpa akhir. Periksa isi perulangannya.' };
  // kode Python yang setara
  var FK = { d: 'jalan_di_depan()', D: 'not jalan_di_depan()', k: 'jalan_di_kiri()', n: 'jalan_di_kanan()', b: 'ada_baterai()' };
  K.python = function (P) { function t(l, s) { if (!l.length) return s + 'pass\n'; return l.map(function (b) { var d = s + '    '; switch (b.t) { case 'm': return s + 'maju()\n'; case 'l': return s + 'belok_kiri()\n'; case 'r': return s + 'belok_kanan()\n'; case 'a': return s + 'ambil()\n'; case 'f': return s + 'jurus()\n'; case 'u': return s + 'for i in range(' + b.n + '):\n' + t(b.isi, d); case 's': return s + 'while ' + FK[b.k] + ':\n' + t(b.isi, d); case 'h': return s + 'while not di_bendera():\n' + t(b.isi, d); case 'j': return s + 'if ' + FK[b.k] + ':\n' + t(b.isi, d); default: return s + 'if ' + FK[b.k] + ':\n' + t(b.isi, d) + s + 'else:\n' + t(b.lain, d); } }).join(''); } return (P.f.length ? 'def jurus():\n' + t(P.f, '    ') + '\n' : '') + (P.u.length ? t(P.u, '') : '# belum ada perintah\n'); };
})(typeof window !== 'undefined' ? window : globalThis);

/* Alatku: aturan solitaire (Klondike, Spider, FreeCell) dan pencari jalan keluarnya. Tidak menyentuh layar, jadi bisa diuji sendiri. */
(function (W) {
  'use strict';
  // kartu 0-51: jenis = c / 13 (0 sekop, 1 hati, 2 keriting, 3 wajik), pangkat = c % 13 (0 as, 12 raja). Spider memakai 0-103.
  function acak(s) { var a = s >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function kocok(n, s) { var r = acak(s), a = [], i, j, t; for (i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function larik(n) { return Array.from({ length: n }, function () { return []; }); }
  var LETAK = { klondike: { T: 7, F: 7, S: 11, B: 12, n: 13 }, freecell: { T: 8, C: 8, F: 12, n: 16 }, spider: { T: 10, S: 10, F: 11, n: 19 } };
  // bagikan kartu. o: { jenis, ambil: 1|3, warna: 1|2|4, soal }
  function bagi(o) {
    var L = LETAK[o.jenis], S = { j: o.jenis, n: o.ambil || 1, w: o.warna || 1, soal: o.soal, p: larik(L.n), up: [] }, d, i, k, z = 0;
    if (o.jenis === 'klondike') { d = kocok(52, o.soal); for (i = 0; i < 7; i++) for (k = i; k < 7; k++) S.p[k].push(d[z++]); while (z < 52) S.p[11].push(d[z++]); for (i = 0; i < 52; i++) S.up[i] = 0; for (i = 0; i < 7; i++) S.up[S.p[i][i]] = 1; }
    else if (o.jenis === 'freecell') { // penomoran soal yang sama dengan FreeCell klasik: 1 sampai 1.000.000
      var s = o.soal, dek = [], n = 52, r, J = [2, 3, 1, 0]; for (i = 0; i < 52; i++) dek.push(i); for (i = 0; i < 52; i++) { s = (Math.imul(s, 214013) + 2531011) & 0x7fffffff; r = ((s >> 16) & 0x7fff) % n; k = dek[r]; dek[r] = dek[--n]; S.p[i % 8].push(J[k % 4] * 13 + (k >> 2)); S.up[i] = 1; } }
    else { d = kocok(104, o.soal); for (i = 0; i < 104; i++) S.up[i] = 0; for (i = 0; i < 54; i++) S.p[i % 10].push(d[z++]); while (z < 104) S.p[10].push(d[z++]); for (i = 0; i < 10; i++) S.up[S.p[i][S.p[i].length - 1]] = 1; }
    return S;
  }
  function pangkat(c) { return c % 13; } function jenis(S, c) { var k = (c / 13) | 0; return S.j !== 'spider' ? k : S.w === 1 ? 0 : S.w === 2 ? k % 2 : k % 4; } function merah(S, c) { return jenis(S, c) & 1; }
  function urut(S, a, b) { return pangkat(b) === pangkat(a) - 1 && (S.j === 'spider' ? jenis(S, a) === jenis(S, b) : merah(S, a) !== merah(S, b)); } // b boleh menempel di atas a sebagai satu rangkaian
  function kosong(S, dari, n) { var k = 0; for (var i = dari; i < dari + n; i++) if (!S.p[i].length) k++; return k; }
  // banyak kartu yang boleh dipindah sekaligus di FreeCell
  function muat(S, ke) { var c = kosong(S, 8, 4), t = kosong(S, 0, 8); if (ke != null && ke < 8 && !S.p[ke].length) t--; return (c + 1) * Math.pow(2, t); }
  function angkat(S, pi, ix) { var L = LETAK[S.j], p = S.p[pi], i; if (ix < 0 || ix >= p.length || !S.up[p[ix]]) return false; if (pi >= L.T) { if (pi === L.S) return false; if (S.j === 'spider') return false; return ix === p.length - 1; } for (i = ix; i < p.length - 1; i++) if (!urut(S, p[i], p[i + 1])) return false; return S.j !== 'freecell' || p.length - ix <= muat(S); }
  function taruh(S, pi, ix, ke) {
    var L = LETAK[S.j], a = S.p[pi], b = S.p[ke], c = a[ix], n = a.length - ix; if (pi === ke) return false;
    if (ke >= L.F && ke < L.F + (S.j === 'spider' ? 8 : 4)) { if (S.j === 'spider') return false; if (pi >= L.F && pi < L.F + 4) return false; return n === 1 && (b.length ? jenis(S, b[0]) === jenis(S, c) && pangkat(c) === b.length : pangkat(c) === 0); }
    if (S.j === 'freecell' && ke >= 8 && ke < 12) return n === 1 && !b.length && pi !== ke; if (ke >= L.T) return false;
    if (S.j === 'freecell' && n > muat(S, ke)) return false; if (!b.length) return S.j === 'klondike' ? pangkat(c) === 12 : true;
    var t = b[b.length - 1]; if (!S.up[t]) return false; return S.j === 'spider' ? pangkat(t) === pangkat(c) + 1 : pangkat(t) === pangkat(c) + 1 && merah(S, t) !== merah(S, c);
  }
  function buka(S, pi) { var p = S.p[pi]; if (pi < LETAK[S.j].T && p.length && !S.up[p[p.length - 1]]) { S.up[p[p.length - 1]] = 1; return true; } return false; }
  // pindahkan; mengembalikan { buka: ada kartu tertutup yang terbuka, jadi: tumpukan lengkap di Spider }
  function pindah(S, pi, ix, ke) { var k = S.p[pi].splice(ix), h = {}; Array.prototype.push.apply(S.p[ke], k); h.buka = buka(S, pi); if (S.j === 'spider') h.jadi = lengkap(S, ke); return h; }
  function lengkap(S, t) { var p = S.p[t], n = p.length, i, k; if (t >= 10 || n < 13 || pangkat(p[n - 1]) !== 0) return false; for (i = n - 13; i < n; i++) { if (!S.up[p[i]] || pangkat(p[i]) !== 12 - (i - n + 13) || jenis(S, p[i]) !== jenis(S, p[n - 1])) return false; } for (k = 11; S.p[k].length; k++); S.p[k] = p.splice(n - 13); buka(S, t); return k; }
  // klik tumpukan sisa: 0 = tidak bisa, 1 = kartu dibuka, 2 = tumpukan dibalik lagi
  function stok(S) {
    if (S.j === 'klondike') { var s = S.p[11], b = S.p[12], i, c; if (s.length) { for (i = 0; i < S.n && s.length; i++) { c = s.pop(); S.up[c] = 1; b.push(c); } return 1; } if (!b.length) return 0; while (b.length) { c = b.pop(); S.up[c] = 0; s.push(c); } return 2; }
    if (S.j === 'spider') { if (!S.p[10].length || kosong(S, 0, 10)) return 0; for (var k = 0; k < 10; k++) { var x = S.p[10].pop(); S.up[x] = 1; S.p[k].push(x); } for (k = 0; k < 10; k++) lengkap(S, k); return 1; } return 0;
  }
  function menang(S) { var L = LETAK[S.j], n = 0; for (var i = L.F; i < L.F + (S.j === 'spider' ? 8 : 4); i++) n += S.p[i].length; return n === (S.j === 'spider' ? 104 : 52); }
  function pondasi(S, c) { var L = LETAK[S.j], i, k = -1; for (i = L.F; i < L.F + 4; i++) { if (S.p[i].length && jenis(S, S.p[i][0]) === jenis(S, c)) return i; if (k < 0 && !S.p[i].length) k = i; } return k; }
  function jumlahF(S) { var f = [0, 0, 0, 0], L = LETAK[S.j]; for (var i = L.F; i < L.F + 4; i++) if (S.p[i].length) f[jenis(S, S.p[i][0])] = S.p[i].length; return f; }
  // kartu yang aman dinaikkan: tidak akan pernah dibutuhkan lagi sebagai alas
  function amanF(f, c) { var s = (c / 13) | 0, r = c % 13; return f[s] === r && (r < 2 || f[(s + 1) & 3] >= r - 1 && f[(s + 3) & 3] >= r - 1 && f[(s + 2) & 3] >= r - 2); }
  function tinggalNaik(S) { var i, k, p; if (S.j === 'klondike') { for (i = 0; i < 7; i++) if (S.p[i].length && !S.up[S.p[i][0]]) return false; return S.n === 1 || !(S.p[11].length + S.p[12].length); } if (S.j === 'freecell') { for (i = 0; i < 8; i++) { p = S.p[i]; for (k = 1; k < p.length; k++) if (pangkat(p[k]) > pangkat(p[k - 1])) return false; } return true; } return false; }

  // ---------- Klondike: telusur mendalam dengan ingatan ----------
  var Z1 = null, Z2; function zobrist() { if (Z1) return; var r = acak(20261226); Z1 = new Int32Array(53 * 53 + 200); Z2 = new Int32Array(53 * 53 + 200); for (var i = 0; i < Z1.length; i++) { Z1[i] = r() * 4294967296 | 0; Z2[i] = r() * 4294967296 | 0; } }
  function cariKlondike(S, batas, waktu) {
    zobrist(); var T = [], D = [], F = jumlahF(S), K = S.p[12].concat(S.p[11].slice().reverse()), p = S.p[12].length, n = S.n, i, lihat = new Set(), jalan = [], simpul = 0, henti = false, t0 = Date.now(), tutup = 0;
    for (i = 0; i < 7; i++) { T.push(S.p[i].slice()); D.push(S.p[i].filter(function (c) { return !S.up[c]; }).length); tutup += D[i]; }
    function kunci() { var a = 0, b = 0, i, k, z, t; for (i = 0; i < 7; i++) { t = T[i]; for (k = 0; k < t.length; k++) { z = t[k] * 53 + (k ? t[k - 1] : 52); a ^= Z1[z]; b ^= Z2[z]; if (k < D[i]) { a ^= Z1[53 * 53 + t[k]]; b ^= Z2[53 * 53 + t[k]]; } } } if (n > 1) { a ^= Z1[53 * 53 + 60 + p]; b ^= Z2[53 * 53 + 60 + p]; } return (a >>> 0) * 2097152 + (b & 0x1fffff); }
    function cocok(c, t) { return t.length ? t[t.length - 1] % 13 === c % 13 + 1 && ((t[t.length - 1] / 13 | 0) & 1) !== ((c / 13 | 0) & 1) : c % 13 === 12; }
    function jangkau() { var o = [], i, m = K.length, d = {}; if (n === 1) { for (i = 0; i < m; i++) o.push(i); return o; } function t(x) { if (x >= 0 && x < m && !d[x]) { d[x] = 1; o.push(x); } } t(p - 1); for (i = p + n - 1; i < m; i += n) t(i); if (p < m) t(m - 1); for (i = n - 1; i < m; i += n) t(i); t(m - 1); return o; }
    // satu langkah: [jenis, dari, banyak/indeks, ke]
    function jalankan(g) { var c, k; if (g[0] === 'TF') { c = T[g[1]].pop(); F[c / 13 | 0]++; g[4] = buka2(g[1]); } else if (g[0] === 'TT') { k = T[g[1]].splice(g[2]); T[g[3]] = T[g[3]].concat(k); g[4] = buka2(g[1]); } else { c = K.splice(g[2], 1)[0]; g[5] = p; p = g[2]; if (g[0] === 'KF') F[c / 13 | 0]++; else T[g[3]].push(c); } }
    function buka2(i) { if (D[i] && T[i].length === D[i]) { D[i]--; tutup--; return 1; } return 0; }
    function mundur(g) { var c, k; if (g[0] === 'TF' || g[0] === 'TT') { if (g[4]) { D[g[1]]++; tutup++; } if (g[0] === 'TF') { c = g[6]; T[g[1]].push(c); F[c / 13 | 0]--; } else { k = T[g[3]].splice(T[g[3]].length - g[6]); T[g[1]] = T[g[1]].concat(k); } } else { if (g[0] === 'KF') { c = g[6]; F[c / 13 | 0]--; } else c = T[g[3]].pop(); K.splice(g[2], 0, c); p = g[5]; } }
    function coba(g) { jalankan(g); jalan.push(g); if (cari()) return true; jalan.pop(); mundur(g); return false; }
    function cari() {
      if (!tutup && (n === 1 || !K.length)) return true; if (++simpul > batas || (simpul & 255) === 0 && waktu && Date.now() - t0 > waktu) { henti = true; return false; }
      var i, j, k, c, t, o = [], jk; for (i = 0; i < 7; i++) { t = T[i]; if (t.length && amanF(F, t[t.length - 1])) return coba(['TF', i, 0, 0, 0, 0, t[t.length - 1]]); } if (n === 1) for (i = 0; i < K.length; i++) if (amanF(F, K[i])) return coba(['KF', 0, i, 0, 0, 0, K[i]]);
      k = kunci(); if (lihat.has(k)) return false; lihat.add(k); var raja = false, kos = -1; for (i = 0; i < 7; i++) { if (!T[i].length) kos = i; else if (D[i] && T[i][D[i]] % 13 === 12) raja = true; } for (i = 0; i < K.length; i++) if (K[i] % 13 === 12) raja = true;
      for (i = 0; i < 7; i++) { t = T[i]; if (!t.length) continue; c = t[t.length - 1]; if (F[c / 13 | 0] === c % 13) o.push([t.length - 1 === D[i] && D[i] ? 74 : 22, ['TF', i, 0, 0, 0, 0, c]]); for (k = D[i]; k < t.length; k++) { var sbg = k > D[i]; if (sbg) { var e = t[k - 1]; if (F[e / 13 | 0] !== e % 13) continue; } for (j = 0; j < 7; j++) { if (j === i || !cocok(t[k], T[j])) continue; if (!T[j].length) { if (sbg || !D[i] || j !== kos) continue; o.push([66 + D[i], ['TT', i, k, j, 0, 0, t.length - k]]); } else if (sbg) o.push([34, ['TT', i, k, j, 0, 0, t.length - k]]); else if (D[i]) o.push([80 + D[i], ['TT', i, k, j, 0, 0, t.length - k]]); else if (raja) o.push([40, ['TT', i, k, j, 0, 0, t.length - k]]); } } }
      jk = jangkau(); for (i = 0; i < jk.length; i++) { c = K[jk[i]]; if (F[c / 13 | 0] === c % 13) o.push([50 - i * 0.01, ['KF', 0, jk[i], 0, 0, 0, c]]); for (j = 0; j < 7; j++) if (cocok(c, T[j]) && (T[j].length || j === kos)) o.push([(T[j].length ? 44 : 36) - i * 0.01, ['KT', 0, jk[i], j, 0, 0, c]]); }
      o.sort(function (a, b) { return b[0] - a[0]; }); for (i = 0; i < o.length; i++) { if (coba(o[i][1])) return true; if (henti) return false; } return false;
    }
    var ok = cari(); return { ok: ok, habis: !ok && !henti, simpul: simpul, jalan: ok ? jalan : null, p: S.p[12].length };
  }

  // ---------- FreeCell: selalu melanjutkan posisi yang paling rapi ----------
  function cariFreecell(S, batas, waktu) {
    function ch(c) { return String.fromCharCode(48 + c); } function cd(s, i) { return s.charCodeAt(i) - 48; } var t0 = Date.now(), awal = { k: S.p.slice(0, 8).map(function (p) { return p.map(ch).join(''); }), s: S.p.slice(8, 12).map(function (p) { return p.length ? ch(p[0]) : ''; }).join(''), f: jumlahF(S), i: null, g: null, n: 0 };
    function beda(a, b) { return ((a / 13 | 0) & 1) !== ((b / 13 | 0) & 1); }
    function rapikan(N) { var ada = true, i, c; while (ada) { ada = false; for (i = 0; i < 8; i++) if (N.k[i]) { c = cd(N.k[i], N.k[i].length - 1); if (amanF(N.f, c)) { N.k[i] = N.k[i].slice(0, -1); N.f[c / 13 | 0]++; ada = true; } } for (i = 0; i < N.s.length; i++) { c = cd(N.s, i); if (amanF(N.f, c)) { N.s = N.s.slice(0, i) + N.s.slice(i + 1); N.f[c / 13 | 0]++; ada = true; break; } } } return N; }
    function nilai(N) { var h = 0, i, k, t, c, kos = 0; for (i = 0; i < 8; i++) { t = N.k[i]; if (!t) { kos++; continue; } var kc = 99; for (k = 0; k < t.length; k++) { c = cd(t, k); var r = c % 13; if (k) { var a = cd(t, k - 1); if (!(a % 13 === r + 1 && beda(a, c))) h += 1.1; } if (kc < r) h += 1.6; if (r < kc) kc = r; if (N.f[c / 13 | 0] === r) h += (t.length - 1 - k) * 1.7; } } h += (52 - N.f[0] - N.f[1] - N.f[2] - N.f[3]) * 1.35 + N.s.length * 1.25 - kos * 1.6; return h + N.n * 0.02; }
    var H = []; function dorong(N) { var i = H.length, q; H.push(N); while (i) { q = (i - 1) >> 1; if (H[q].h <= N.h) break; H[i] = H[q]; i = q; } H[i] = N; } function ambil() { var a = H[0], x = H.pop(), i = 0, k; if (H.length) { for (;;) { k = i * 2 + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1].h < H[k].h) k++; if (H[k].h >= x.h) break; H[i] = H[k]; i = k; } H[i] = x; } return a; }
    function kc(N) { return N.k.slice().sort().join('/') + '|' + N.s.split('').sort().join(''); } function selesai(N) { if (N.s.length > 4) return false; for (var i = 0; i < 8; i++) for (var k = 1; k < N.k[i].length; k++) if (cd(N.k[i], k) % 13 > cd(N.k[i], k - 1) % 13) return false; return true; }
    var lihat = new Set(), simpul = 0; rapikan(awal); awal.h = nilai(awal); dorong(awal); lihat.add(kc(awal));
    while (H.length) {
      var N = ambil(); if (selesai(N)) { var j = []; for (var z = N; z.i; z = z.i) j.push(z.g); return { ok: true, simpul: simpul, jalan: j.reverse() }; } if (++simpul > batas || (simpul & 63) === 0 && waktu && Date.now() - t0 > waktu) return { ok: false, habis: false, simpul: simpul };
      var bebas = 4 - N.s.length, kos = 0, i, k, t, c, l, r, sudah; for (i = 0; i < 8; i++) if (!N.k[i]) kos++;
      var anak = function (g, ub) { var M = { k: N.k.slice(), s: N.s, f: N.f.slice(), i: N, g: g, n: N.n + 1 }; ub(M); rapikan(M); var q = kc(M); if (lihat.has(q)) return; lihat.add(q); M.h = nilai(M); dorong(M); };
      for (i = 0; i < 8; i++) { t = N.k[i]; if (!t) continue; l = t.length; c = cd(t, l - 1); if (N.f[c / 13 | 0] === c % 13) anak({ c: c, f: 1 }, function (M) { M.k[i] = t.slice(0, -1); M.f[c / 13 | 0]++; }); if (bebas) anak({ c: c, s: 1 }, function (M) { M.k[i] = t.slice(0, -1); M.s += t[l - 1]; }); var a = l - 1; while (a > 0) { var x = cd(t, a - 1), y = cd(t, a); if (x % 13 === y % 13 + 1 && beda(x, y)) a--; else break; }
        for (r = l - 1; r >= a; r--) { c = cd(t, r); sudah = false; for (k = 0; k < 8; k++) { if (k === i) continue; if (N.k[k]) { var tp = cd(N.k[k], N.k[k].length - 1); if (tp % 13 !== c % 13 + 1 || !beda(tp, c) || l - r > (bebas + 1) * Math.pow(2, kos)) continue; } else { if (sudah || r === 0 || l - r > (bebas + 1) * Math.pow(2, kos - 1)) continue; sudah = true; if (r !== a && l - r < Math.min(l - a, (bebas + 1) * Math.pow(2, kos - 1))) continue; } (function (r, k) { anak({ c: cd(t, r), k: k, a: N.k[k] ? cd(N.k[k], N.k[k].length - 1) : -1 }, function (M) { M.k[k] += t.slice(r); M.k[i] = t.slice(0, r); }); })(r, k); } } }
      for (i = 0; i < N.s.length; i++) { c = cd(N.s, i); var buang = function (M) { M.s = N.s.slice(0, i) + N.s.slice(i + 1); }; if (N.f[c / 13 | 0] === c % 13) anak({ c: c, f: 1 }, function (M) { buang(M); M.f[c / 13 | 0]++; }); sudah = false; for (k = 0; k < 8; k++) { if (N.k[k]) { var tq = cd(N.k[k], N.k[k].length - 1); if (tq % 13 !== c % 13 + 1 || !beda(tq, c)) continue; } else { if (sudah) continue; sudah = true; } (function (k) { anak({ c: c, k: k, a: N.k[k] ? cd(N.k[k], N.k[k].length - 1) : -1 }, function (M) { buang(M); M.k[k] += ch(c); }); })(k); } }
    }
    return { ok: false, habis: true, simpul: simpul };
  }

  // ---------- Spider: per tahap di antara dua pembagian kartu, simpan beberapa posisi terbaik ----------
  function cariSpider(S, lebar, simpul, waktu) {
    function ch(c) { return String.fromCharCode(48 + jenis(S, c) * 13 + c % 13); } function rk(s, i) { return (s.charCodeAt(i) - 48) % 13; } function st(s, i) { return ((s.charCodeAt(i) - 48) / 13) | 0; }
    var t0 = Date.now(), stk = S.p[10].map(ch), n0 = 0, i; for (i = 11; i < 19; i++) if (S.p[i].length) n0++;
    var awal = { d: [], u: [], F: n0, z: stk.length, i: null, g: null }, banyak = 0; for (i = 0; i < 10; i++) { var pp = S.p[i], k0 = pp.filter(function (c) { return !S.up[c]; }).length; awal.d.push(pp.slice(0, k0).map(ch).join('')); awal.u.push(pp.slice(k0).map(ch).join('')); }
    function nilai(N) { var h = N.F * 150, i, k, u, kos = 0, l; for (i = 0; i < 10; i++) { u = N.u[i]; if (!u) { kos++; continue; } h -= N.d[i].length * 9 + (N.d[i].length ? 3 : 0); l = 1; for (k = 1; k < u.length; k++) { if (rk(u, k - 1) === rk(u, k) + 1) { if (st(u, k - 1) === st(u, k)) { l++; h += 2 + l * 0.45; continue; } h -= 1.5; } else h -= 5 + (rk(u, k - 1) < rk(u, k) ? 2 : 0); l = 1; } if (!N.d[i].length && rk(u, 0) === 12) h += 6; } return h + kos * 13; }
    function rapat(N, j) { var u = N.u[j], n = u.length, k; if (n >= 13 && rk(u, n - 1) === 0) { for (k = 1; k < 13; k++) if (rk(u, n - 1 - k) !== k || st(u, n - 1 - k) !== st(u, n - 1)) break; if (k === 13) { N.u[j] = u.slice(0, n - 13); N.F++; } } if (!N.u[j] && N.d[j]) { var d = N.d[j]; N.u[j] = d[d.length - 1]; N.d[j] = d.slice(0, -1); } }
    function salin(N, g) { return { d: N.d.slice(), u: N.u.slice(), F: N.F, z: N.z, i: N, g: g }; } function kunci(N) { var o = []; for (var i = 0; i < 10; i++) o.push(N.d[i].length + N.u[i]); return o.sort().join('/'); }
    function anak(N, cb) { var i, j, u, a, n, r, kos = -1; for (i = 0; i < 10; i++) if (!N.u[i]) { kos = i; break; } for (i = 0; i < 10; i++) { u = N.u[i]; n = u.length; if (!n) continue; a = n - 1; while (a > 0 && rk(u, a - 1) === rk(u, a) + 1 && st(u, a - 1) === st(u, a)) a--; for (j = 0; j < 10; j++) { if (j === i) continue; if (!N.u[j]) { if (j !== kos || a === 0 && !N.d[i]) continue; r = a; } else { var t = N.u[j], tr = rk(t, t.length - 1); r = n - 1 - (tr - 1 - rk(u, n - 1)); if (r < a || r > n - 1) continue; if (r > a) { if (st(t, t.length - 1) !== st(u, r)) continue; var l = 1, q = t.length - 1; while (q > 0 && rk(t, q - 1) === rk(t, q) + 1 && st(t, q - 1) === st(t, q)) { q--; l++; } if (l <= r - a) continue; } } var M = salin(N, [i, n - r, j]); M.u[j] += u.slice(r); M.u[i] = u.slice(0, r); rapat(M, j); rapat(M, i); cb(M); } } }
    function bagikan(N) { var M = salin(N, null), k; for (k = 0; k < 10; k++) M.u[k] += stk[--M.z]; for (k = 0; k < 10; k++) rapat(M, k); return M; }
    var kini = [awal]; awal.h = nilai(awal);
    for (;;) {
      var H = [], lihat = new Set(), simpan = [], hb = 0, batas = simpul * (kini[0].z ? 1 : 3); var dorong = function (N) { var i = H.length, q; H.push(N); while (i) { q = (i - 1) >> 1; if (H[q].h >= N.h) break; H[i] = H[q]; i = q; } H[i] = N; }, ambil = function () { var a = H[0], x = H.pop(), i = 0, k; if (H.length) { for (;;) { k = i * 2 + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1].h > H[k].h) k++; if (H[k].h <= x.h) break; H[i] = H[k]; i = k; } H[i] = x; } return a; };
      kini.forEach(function (N) { var k = kunci(N); if (!lihat.has(k)) { lihat.add(k); dorong(N); } });
      while (H.length && hb < batas) { var N = ambil(); hb++; banyak++; if (N.F === 8) { var j = []; for (var z = N; z.i; z = z.i) j.push(z.g); return { ok: true, jalan: j.reverse(), simpul: banyak }; } if (N.z) { var pn = 0; for (i = 0; i < 10; i++) if (!N.u[i]) pn++; if (!pn) simpan.push(N); } if ((hb & 63) === 0 && waktu && Date.now() - t0 > waktu) return { ok: false, simpul: banyak }; anak(N, function (M) { var k = kunci(M); if (lihat.has(k)) return; lihat.add(k); M.h = nilai(M); dorong(M); }); }
      if (!simpan.length) return { ok: false, simpul: banyak }; simpan.sort(function (a, b) { return b.h - a.h; }); kini = simpan.slice(0, lebar).map(bagikan); kini.forEach(function (N) { N.h = nilai(N); });
    }
  }

  // ---------- saran: { dari, ix, ke } atau { stok: 1 } ----------
  function semua(S) { var L = LETAK[S.j], o = [], i, k, j, p; for (i = 0; i < L.n; i++) { if (i === L.S || S.j === 'spider' && i >= 10) continue; p = S.p[i]; for (k = i < L.T ? 0 : p.length - 1; k < p.length; k++) { if (k < 0 || !angkat(S, i, k)) continue; for (j = 0; j < L.n; j++) if (taruh(S, i, k, j)) o.push({ dari: i, ix: k, ke: j }); } } return o; }
  function rangkai(S, t, ix) { var p = S.p[t], n = 1, i = ix; while (i > 0 && S.up[p[i - 1]] && urut(S, p[i - 1], p[i])) { i--; n++; } return n; }
  function nilaiGerak(S, g) {
    var L = LETAK[S.j], a = S.p[g.dari], b = S.p[g.ke], c = a[g.ix], bawah = g.ix ? a[g.ix - 1] : -1, tb = bawah >= 0 && !S.up[bawah], s = 0; if (S.j === 'spider') { var n = a.length - g.ix; if (bawah >= 0 && S.up[bawah] && urut(S, bawah, c)) return -1; if (!b.length) { if (!g.ix) return -1; s = 6 + n; } else s = jenis(S, b[b.length - 1]) === jenis(S, c) ? 60 + n + rangkai(S, g.ke, b.length - 1) * 2 : 22 + n * 0.5; if (tb) s += 26; else if (!g.ix) s += 24; else if (bawah >= 0 && pangkat(bawah) === pangkat(c) + 1 && b.length && jenis(S, b[b.length - 1]) !== jenis(S, c)) return -1; return s + pangkat(c) * 0.1; }
    if (g.ke >= L.F && g.ke < L.F + 4) return amanF(jumlahF(S), c) ? 100 : tb ? 72 : 48; if (S.j === 'klondike') { if (g.dari >= 7 && g.dari < 11) return -1; if (g.dari === 12) return b.length ? 44 : 40; if (tb) return 70 + g.ix; if (!g.ix) return b.length && S.p.some(function (p, i) { return i < 13 && p.some(function (x, k) { return x % 13 === 12 && k > 0 && S.up[x] && i < 7; }); }) ? 30 : -1; return amanF(jumlahF(S), bawah) || jumlahF(S)[bawah / 13 | 0] === bawah % 13 ? 34 : -1; }
    if (g.ke >= 8 && g.ke < 12) return g.dari >= 8 ? -1 : 6 - a.length * 0.1; if (g.dari >= 8 && b.length) return 52; if (bawah >= 0 && urut(S, bawah, c)) return -1; return b.length ? 40 + (a.length - g.ix) : g.ix ? 14 : -1;
  }
  function sidik(S) { return S.p.map(function (p) { return p.map(function (c) { return String.fromCharCode(48 + c + (S.up[c] ? 0 : 200)); }).join(''); }).join('/'); } function salinan(S) { return { j: S.j, n: S.n, w: S.w, soal: S.soal, p: S.p.map(function (p) { return p.slice(); }), up: S.up.slice() }; }
  // cari jalan sampai selesai, lalu catat langkah berikutnya untuk tiap posisi di sepanjang jalan itu
  function rencana(S, berat, waktu) {
    var h = S.j === 'klondike' ? cariKlondike(S, 60000 * berat, waktu) : S.j === 'freecell' ? cariFreecell(S, 7000 * berat, waktu) : cariSpider(S, S.w === 1 ? 4 : 6, 500 * berat, waktu), P = {}, C, i, k, g, c, hit = 0; if (!h.ok) return { ok: false, habis: !!h.habis, peta: P }; C = salinan(S);
    function catat(m) { P[sidik(C)] = m; hit++; if (m.stok) stok(C); else pindah(C, m.dari, m.ix, m.ke); } function amankan() { var ada = true; while (ada) { ada = false; for (i = 0; i < 12; i++) { k = C.p[i].length - 1; if (k >= 0 && amanF(jumlahF(C), C.p[i][k])) { catat({ dari: i, ix: k, ke: pondasi(C, C.p[i][k]) }); ada = true; } } } }
    if (S.j === 'freecell') amankan();
    h.jalan.forEach(function (g) { if (S.j === 'spider') { if (!g) return catat({ stok: 1 }); return catat({ dari: g[0], ix: C.p[g[0]].length - g[1], ke: g[2] }); }
      if (S.j === 'klondike') { if (g[0] === 'TF') return catat({ dari: g[1], ix: C.p[g[1]].length - 1, ke: pondasi(C, g[6]) }); if (g[0] === 'TT') return catat({ dari: g[1], ix: g[2], ke: g[3] }); for (k = 0; k < 80 && C.p[12][C.p[12].length - 1] !== g[6]; k++) catat({ stok: 1 }); return catat({ dari: 12, ix: C.p[12].length - 1, ke: g[0] === 'KF' ? pondasi(C, g[6]) : g[3] }); }
      c = g.c; for (i = 0; i < 12; i++) if ((k = C.p[i].indexOf(c)) >= 0) break; if (g.s) { for (var z = 8; C.p[z].length; z++); catat({ dari: i, ix: k, ke: z }); } else catat({ dari: i, ix: k, ke: g.f ? pondasi(C, c) : g.k }); amankan(); });
    return { ok: true, peta: P, panjang: hit, akhir: C };
  }
  // tanpa rencana: langkah yang paling masuk akal
  function saran(S) { var o = semua(S).map(function (g) { return [nilaiGerak(S, g), g]; }).filter(function (x) { return x[0] > 0; }).sort(function (a, b) { return b[0] - a[0]; }); if (o.length && (S.j !== 'spider' || o[0][0] >= 40 || !S.p[10].length || kosong(S, 0, 10))) return o[0][1]; if (S.j !== 'freecell' && S.p[LETAK[S.j].S].length + (S.j === 'klondike' ? S.p[12].length : 0) && !(S.j === 'spider' && kosong(S, 0, 10))) return { stok: 1 }; return o.length ? o[0][1] : null; }
  // tujuan terbaik saat kartu diketuk
  function tujuan(S, pi, ix) { if (!angkat(S, pi, ix)) return -1; var L = LETAK[S.j], tb = -1, ns = -1e9, j; for (j = 0; j < L.n; j++) { if (!taruh(S, pi, ix, j)) continue; var s = nilaiGerak(S, { dari: pi, ix: ix, ke: j }), b = S.p[j]; if (j >= L.F && j < L.F + 4 && S.j !== 'spider') s = 200; else if (S.j === 'spider') s = !b.length ? 1 : (jenis(S, b[b.length - 1]) === jenis(S, S.p[pi][ix]) ? 90 + rangkai(S, j, b.length - 1) : 50); else if (S.j === 'freecell') s = j >= 8 ? 2 : b.length ? 80 : pi < 8 && !ix ? -5 : 10; else s = b.length ? 60 : ix || pi > 6 ? 30 : -5; if (s > ns && s > -5) { ns = s; tb = j; } } return tb; }
  var X = { bagi: bagi, LETAK: LETAK, pangkat: pangkat, jenis: jenis, merah: merah, urut: urut, angkat: angkat, taruh: taruh, pindah: pindah, stok: stok, menang: menang, pondasi: pondasi, jumlahF: jumlahF, aman: amanF, tinggalNaik: tinggalNaik, cariKlondike: cariKlondike, cariFreecell: cariFreecell, cariSpider: cariSpider, rencana: rencana, sidik: sidik, salin: salinan, saran: saran, semua: semua, tujuan: tujuan, muat: muat, kosong: kosong, nilai: nilaiGerak };
  // cari soal pertama mulai dari nomor tertentu yang pasti bisa diselesaikan
  function soalBisa(o, dari, maks) { for (var i = 0; i < (maks || 60); i++) { var n = o.jenis === 'freecell' ? (dari + i - 1) % 1000000 + 1 : (dari + i) >>> 0, S = bagi({ jenis: o.jenis, ambil: o.ambil, warna: o.warna, soal: n }), r = rencana(S, 1); if (r.ok) return { soal: n, peta: r.peta, panjang: r.panjang }; } return null; } X.soalBisa = soalBisa;
  // dari sebuah riwayat (paling baru di belakang), posisi terakhir yang masih ada jalannya
  function mundurBisa(S, riw) { for (var i = riw.length - 1; i >= 0; i--) { var C = dari(S, riw[i]), r = rencana(C, 2); if (r.ok || tinggalNaik(C)) return { ke: i, peta: r.peta }; } return null; } X.mundurBisa = mundurBisa;
  function dari(S, t) { var C = salinan(S); C.p = t.split('/').map(function (p) { return Array.from(p, function (h) { var v = h.charCodeAt(0) - 48, c = v >= 200 ? v - 200 : v; C.up[c] = v >= 200 ? 0 : 1; return c; }); }); return C; } X.dari = dari;
  if (typeof module !== 'undefined' && module.exports) module.exports = X; else if (typeof window === 'undefined') W.onmessage = function (e) { var d = e.data, r = d.cari ? soalBisa(d.cari, d.dari, d.maks) : d.mundur ? mundurBisa(d.S, d.mundur) : rencana(d.S, d.berat || 1, d.waktu); W.postMessage({ id: d.id, r: r && { ok: r.ok, habis: r.habis, peta: r.peta, soal: r.soal, panjang: r.panjang, ke: r.ke } }); }; else W.Alatku.SOLI = X;
})(typeof window !== 'undefined' ? window : globalThis);

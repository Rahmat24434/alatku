/* Alatku: mengenali kartu jawaban dari gambar kamera. Kodenya buatan sendiri: kotak 7 x 7, tepi hitam, isi 5 x 5 yang saling berbeda sedikitnya 8 kotak. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, K = A.KJ = {};
  K.KODE = [21747215,1541711,15310983,27611782,26569419,26615466,32944824,8294946,846133,22849988,20504347,33073987,7996506,13966032,17844714,16545100,20789293,20343588,1496537,9366084,8002820,21292987,2510360,2479019,14648684,17211595,3348326,6464489,30564857,21550039,24536302,17150808,15561409,25726450,20767325,4660618,7750213,30694401,31214974,10398961,7457464,22530666,9062071,20469808,25068995,6836138,23684831,30213385,4617873,20871625,11425355,21819558,25834272,20100673,28841696,32292237,26513111,32625102,11758971,6174799];
  K.putar = function (c) { var o = 0, r, k; for (r = 0; r < 5; r++) for (k = 0; k < 5; k++) if (c >> (r * 5 + k) & 1) o |= 1 << (k * 5 + (4 - r)); return o; };
  var SEMUA = []; K.KODE.forEach(function (c, i) { for (var j = 0; j < 4; j++) { SEMUA.push([c, i + 1, j]); c = K.putar(c); } });
  function beda(x) { x -= x >>> 1 & 0x55555555; x = (x & 0x33333333) + (x >>> 2 & 0x33333333); return ((x + (x >>> 4) & 0x0f0f0f0f) * 0x01010101) >>> 24; }
  K.cocok = function (kode) { var b = 99, h = null; for (var i = 0; i < SEMUA.length; i++) { var d = beda(kode ^ SEMUA[i][0]); if (d < b) { b = d; h = SEMUA[i]; } } return b <= 2 ? { id: h[1], j: h[2], beda: b } : null; };
  // abu-abu dari data kanvas RGBA
  K.abu = function (rgba, n) { var g = new Uint8Array(n), i, p; for (i = 0, p = 0; i < n; i++, p += 4) g[i] = (rgba[p] * 77 + rgba[p + 1] * 150 + rgba[p + 2] * 29) >> 8; return g; };
  var bin = null, jum = null, lab = null;
  function ambang(g, W, H) { // hitam kalau lebih gelap dari rata-rata sekitarnya
    var n = W * H, x, y, s, o = (W + 1), R = Math.max(7, W >> 5), C = 8; if (!bin || bin.length !== n) { bin = new Uint8Array(n); jum = new Uint32Array((W + 1) * (H + 1)); lab = new Int32Array(n); }
    for (y = 0; y < H; y++) { s = 0; var a = (y + 1) * o, b = y * o, q = y * W; for (x = 0; x < W; x++) { s += g[q + x]; jum[a + x + 1] = jum[b + x + 1] + s; } }
    for (y = 0; y < H; y++) { var y0 = Math.max(0, y - R), y1 = Math.min(H, y + R + 1), A0 = y0 * o, A1 = y1 * o, t = y1 - y0, p = y * W; for (x = 0; x < W; x++) { var x0 = x > R ? x - R : 0, x1 = x + R + 1 < W ? x + R + 1 : W; s = jum[A1 + x1] - jum[A0 + x1] - jum[A1 + x0] + jum[A0 + x0]; bin[p + x] = (g[p + x] + C) * (x1 - x0) * t < s ? 1 : 0; } }
  }
  function bagian(W, H) { // potongan hitam yang bersambungan beserta kotak pembatasnya
    var P = [0], B = [null], n = 0, x, y; function akar(a) { while (P[a] !== a) { P[a] = P[P[a]]; a = P[a]; } return a; }
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var i = y * W + x; if (!bin[i]) { lab[i] = 0; continue; } var l = 0, m; if (x && lab[i - 1]) l = lab[i - 1]; if (y) { for (var d = -1; d < 2; d++) { if (x + d < 0 || x + d >= W) continue; m = lab[i - W + d]; if (m) { if (!l) l = m; else if (l !== m) { var a = akar(l), b = akar(m); if (a !== b) { if (a > b) { var t = a; a = b; b = t; } P[b] = a; var u = B[a], v = B[b]; if (v[0] < u[0]) u[0] = v[0]; if (v[1] < u[1]) u[1] = v[1]; if (v[2] > u[2]) u[2] = v[2]; if (v[3] > u[3]) u[3] = v[3]; u[4] += v[4]; if (v[5] < u[5]) u[5] = v[5]; } } } } } if (!l) { l = ++n; P[l] = l; B[l] = [x, y, x, y, 0, i]; } lab[i] = l; var c = B[akar(l)]; if (x < c[0]) c[0] = x; if (x > c[2]) c[2] = x; if (y > c[3]) c[3] = y; c[4]++; }
    var o = []; for (x = 1; x <= n; x++) if (P[x] === x) o.push(B[x]); return o;
  }
  var DX = [1, 1, 0, -1, -1, -1, 0, 1], DY = [0, 1, 1, 1, 0, -1, -1, -1];
  function tepi(mulai, W, H, maks) { // menyusuri tepi luar searah jarum jam
    var x = mulai % W, y = mulai / W | 0, x0 = x, y0 = y, arah = 7, l = [], n = 0, i, a, xx, yy, pertama = -1; do { l.push(x, y); for (i = 0; i < 8; i++) { a = (arah + 6 + i) & 7; xx = x + DX[a]; yy = y + DY[a]; if (xx >= 0 && yy >= 0 && xx < W && yy < H && bin[yy * W + xx]) break; } if (i === 8) return null; if (x === x0 && y === y0) { if (pertama < 0) pertama = a; else if (a === pertama) { l.length -= 2; break; } } x = xx; y = yy; arah = a; if (++n > maks) return null; } while (true); return l;
  }
  function garis(l, a, b, cx, cy) { // garis terbaik untuk titik a..b, digeser setengah piksel ke luar
    var n = l.length / 2, m = (b - a + n) % n, s = Math.ceil(m * 0.12), sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0, k = 0, i, q; for (i = s; i <= m - s; i++) { q = (a + i) % n * 2; sx += l[q]; sy += l[q + 1]; sxx += l[q] * l[q]; syy += l[q + 1] * l[q + 1]; sxy += l[q] * l[q + 1]; k++; } if (k < 3) return null; var mx = sx / k, my = sy / k, t = 0.5 * Math.atan2(2 * (sxy / k - mx * my), sxx / k - mx * mx - syy / k + my * my), nx = -Math.sin(t), ny = Math.cos(t); if (nx * (cx - mx) + ny * (cy - my) > 0) { nx = -nx; ny = -ny; } return [nx, ny, nx * mx + ny * my + 0.5];
  }
  function potong(a, b) { var d = a[0] * b[1] - a[1] * b[0]; return Math.abs(d) < 1e-6 ? null : [(a[2] * b[1] - b[2] * a[1]) / d, (a[0] * b[2] - b[0] * a[2]) / d]; }
  function empat(l) { // empat sudut dari tepi yang bentuknya segi empat
    var n = l.length / 2, i, sx = 0, sy = 0, a = 0, b = 0, m = -1, d, x, y; for (i = 0; i < n; i++) { sx += l[i * 2]; sy += l[i * 2 + 1]; } sx /= n; sy /= n;
    for (i = 0; i < n; i++) { x = l[i * 2] - sx; y = l[i * 2 + 1] - sy; d = x * x + y * y; if (d > m) { m = d; a = i; } } m = -1; for (i = 0; i < n; i++) { x = l[i * 2] - l[a * 2]; y = l[i * 2 + 1] - l[a * 2 + 1]; d = x * x + y * y; if (d > m) { m = d; b = i; } }
    var ax = l[a * 2], ay = l[a * 2 + 1], ux = l[b * 2] - ax, uy = l[b * 2 + 1] - ay, L = Math.hypot(ux, uy), p1 = 0, p2 = 0, c1 = -1, c2 = -1; if (L < 12) return null; for (i = 0; i < n; i++) { d = (ux * (l[i * 2 + 1] - ay) - uy * (l[i * 2] - ax)) / L; if (d > p1) { p1 = d; c1 = i; } else if (-d > p2) { p2 = -d; c2 = i; } } if (p1 < L * 0.12 || p2 < L * 0.12) return null;
    var S = [a, c1, b, c2].sort(function (p, q) { return p - q; }), tol, k, e; for (k = 0; k < 4; k++) { var s = S[k], z = S[(k + 1) % 4], x0 = l[s * 2], y0 = l[s * 2 + 1], vx = l[z * 2] - x0, vy = l[z * 2 + 1] - y0, V = Math.hypot(vx, vy); if (V < 7) return null; tol = Math.max(1.6, V * 0.07); for (e = 0, i = s; i !== z; i = (i + 1) % n) { d = Math.abs(vx * (l[i * 2 + 1] - y0) - vy * (l[i * 2] - x0)) / V; if (d > tol && ++e > 2) return null; } }
    var G = S.map(function (s, k) { return garis(l, s, S[(k + 1) % 4], sx, sy); }); if (G.some(function (g) { return !g; })) return null; var P = S.map(function (s, k) { return potong(G[(k + 3) % 4], G[k]); }); if (P.some(function (p, k) { return !p || Math.hypot(p[0] - l[S[k] * 2], p[1] - l[S[k] * 2 + 1]) > Math.max(4, L * 0.15); })) return null; var luas = 0; for (k = 0; k < 4; k++) { var q = P[(k + 1) % 4]; luas += P[k][0] * q[1] - q[0] * P[k][1]; } return luas < 0 ? [P[0], P[3], P[2], P[1]] : P;
  }
  function peta(P) { // satuan 0..1 ke segi empat
    var x0 = P[0][0], y0 = P[0][1], x1 = P[1][0], y1 = P[1][1], x2 = P[2][0], y2 = P[2][1], x3 = P[3][0], y3 = P[3][1], dx = x0 - x1 + x2 - x3, dy = y0 - y1 + y2 - y3, a = x1 - x2, b = x3 - x2, c = y1 - y2, d = y3 - y2, D = a * d - b * c, g = (dx * d - b * dy) / D, h = (a * dy - dx * c) / D; return [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h];
  }
  function ambil(g, W, H, M, u, v) { var z = M[6] * u + M[7] * v + 1, x = (M[0] * u + M[1] * v + M[2]) / z, y = (M[3] * u + M[4] * v + M[5]) / z, a = Math.floor(x), b = Math.floor(y); if (a < 0 || b < 0 || a >= W - 1 || b >= H - 1) return -1; x -= a; y -= b; var p = b * W + a; return (g[p] * (1 - x) + g[p + 1] * x) * (1 - y) + (g[p + W] * (1 - x) + g[p + W + 1] * x) * y; }
  function baca(g, W, H, P) {
    var M = peta(P), Z = [], r, k, s, t, B = 0, U = 0, nu = 0, v; for (r = -1; r < 8; r++) for (k = -1; k < 8; k++) { var luar = r < 0 || k < 0 || r > 6 || k > 6; if (luar && ((r + k) & 1)) continue; s = 0; for (t = 0; t < 5; t++) { v = ambil(g, W, H, M, (k + 0.5 + [0, -0.18, 0.18, -0.18, 0.18][t]) / 7, (r + 0.5 + [0, -0.18, -0.18, 0.18, 0.18][t]) / 7); if (v < 0) return null; s += v; } s /= 5; if (luar) { U += s; nu++; } else { Z[r * 7 + k] = s; if (!r || !k || r === 6 || k === 6) B += s; } }
    B /= 24; U /= nu; if (U - B < 22) return null; var T = (U + B) / 2, salah = 0, kode = 0; for (r = 0; r < 7; r++) for (k = 0; k < 7; k++) { var hit = Z[r * 7 + k] < T; if (!r || !k || r === 6 || k === 6) { if (!hit) salah++; } else if (hit) kode |= 1 << ((r - 1) * 5 + k - 1); } return salah > 2 ? null : K.cocok(kode);
  }
  /* g: abu-abu Uint8Array. Menghasilkan [{ id, j: 'A'|'B'|'C'|'D', p: empat sudut }]. Hurufnya adalah sisi kartu yang sedang di atas. */
  K.deteksi = function (g, W, H) {
    ambang(g, W, H); var B = bagian(W, H), o = [], ada = {}, i; for (i = 0; i < B.length; i++) { var b = B[i], bw = b[2] - b[0] + 1, bh = b[3] - b[1] + 1; if (bw < 13 || bh < 13 || bw > W * 0.9 || bh > H * 0.95 || bw > bh * 4 || bh > bw * 4 || b[4] < bw * bh * 0.16) continue; var l = tepi(b[5], W, H, 4 * (bw + bh)); if (!l || l.length < 80) continue; var P = empat(l); if (!P) continue; var c = baca(g, W, H, P); if (!c) continue; var a = P[c.j], z = P[(c.j + 1) % 4], t = Math.atan2(z[1] - a[1], z[0] - a[0]) / (Math.PI / 2), r = Math.round(t); if (Math.abs(t - r) > 0.42) continue; r = (r + 4) % 4; if (ada[c.id] && ada[c.id].beda <= c.beda) continue; ada[c.id] = { id: c.id, j: 'ADCB'[r], p: P, beda: c.beda }; } for (i in ada) o.push(ada[i]); return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);

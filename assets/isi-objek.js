/* Alatku: mengisi bagian foto yang dihapus dengan tekstur di sekitarnya (pencocokan tambalan bertingkat).
   Dijalankan sebagai pekerja: kirim { id, px (RGBA), mask, w, h, ragam }, balasannya { id, px } atau { maju }. */
'use strict';
(function (G) {
  var R = 3, P = 2 * R + 1;
  function acakan(b) { return function () { b |= 0; b = b + 0x6D2B79F5 | 0; var t = Math.imul(b ^ b >>> 15, 1 | b); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  // memperkecil dua kali, hanya merata-ratakan piksel yang diketahui
  function kecil(L) {
    var w = Math.max(1, L.w >> 1), h = Math.max(1, L.h >> 1), c = new Uint8ClampedArray(w * h * 3), m = new Uint8Array(w * h), n = 0, x, y, i, j, k;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { var r = 0, g = 0, b = 0, s = 0; for (j = 0; j < 2; j++) for (i = 0; i < 2; i++) { k = Math.min(L.h - 1, y * 2 + j) * L.w + Math.min(L.w - 1, x * 2 + i); if (L.m[k]) continue; s++; r += L.c[k * 3]; g += L.c[k * 3 + 1]; b += L.c[k * 3 + 2]; } k = y * w + x; if (s < 2) { m[k] = 1; n++; } if (s) { c[k * 3] = r / s; c[k * 3 + 1] = g / s; c[k * 3 + 2] = b / s; } }
    return { w: w, h: h, c: c, m: m, n: n };
  }
  // jarak tiap piksel lubang ke tepinya (dua lintasan), dipakai untuk bobot kepercayaan
  function jarak(L) { var w = L.w, h = L.h, d = new Float32Array(w * h), x, y, i, B = 1e4; for (i = 0; i < d.length; i++) d[i] = L.m[i] ? B : 0; for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = y * w + x; if (!d[i]) continue; if (x) d[i] = Math.min(d[i], d[i - 1] + 1); if (y) { d[i] = Math.min(d[i], d[i - w] + 1); if (x) d[i] = Math.min(d[i], d[i - w - 1] + 1.41); if (x < w - 1) d[i] = Math.min(d[i], d[i - w + 1] + 1.41); } } for (y = h - 1; y >= 0; y--) for (x = w - 1; x >= 0; x--) { i = y * w + x; if (!d[i]) continue; if (x < w - 1) d[i] = Math.min(d[i], d[i + 1] + 1); if (y < h - 1) { d[i] = Math.min(d[i], d[i + w] + 1); if (x < w - 1) d[i] = Math.min(d[i], d[i + w + 1] + 1.41); if (x) d[i] = Math.min(d[i], d[i + w - 1] + 1.41); } } return d; }
  // sahS: pusat tambalan sumber yang seluruhnya diketahui. T: pusat tambalan sasaran yang menyentuh lubang
  function siapkan(L) {
    var w = L.w, h = L.h, I = new Int32Array((w + 1) * (h + 1)), x, y, s; for (y = 0; y < h; y++) { s = 0; for (x = 0; x < w; x++) { s += L.m[y * w + x]; I[(y + 1) * (w + 1) + x + 1] = I[y * (w + 1) + x + 1] + s; } }
    function lubang(x0, y0, x1, y1) { return I[y1 * (w + 1) + x1] - I[y0 * (w + 1) + x1] - I[y1 * (w + 1) + x0] + I[y0 * (w + 1) + x0]; }
    L.sah = new Uint8Array(w * h); var S = [], T = []; for (y = R; y < h - R; y++) for (x = R; x < w - R; x++) { var n = lubang(x - R, y - R, x + R + 1, y + R + 1), i = y * w + x; if (!n) { L.sah[i] = 1; S.push(i); } else T.push(i); } L.S = Int32Array.from(S); L.T = Int32Array.from(T); L.nn = new Int32Array(w * h).fill(-1); L.d = new Float32Array(w * h);
    var dj = jarak(L); L.b = new Float32Array(w * h); for (i = 0; i < w * h; i++) L.b[i] = L.m[i] ? Math.max(0.12, Math.pow(1.22, -dj[i])) : 1; L.lb = 0; return L;
  }
  function beda(L, a, b, batas) { var c = L.c, w = L.w, W = L.b, s = 0; for (var y = -R; y <= R; y++) { var i = a + y * w - R, j = b + y * w - R; for (var x = 0; x < P; x++, i++, j++) { var p = i * 3, q = j * 3, r = c[p] - c[q], g = c[p + 1] - c[q + 1], l = c[p + 2] - c[q + 2]; s += (r * r + g * g + l * l) * W[i]; } if (s >= batas) return s; } return s; }
  function cari(L, kali, acak, jauh) {
    var w = L.w, h = L.h, T = L.T, n = T.length, nn = L.nn, D = L.d, i, k; for (i = 0; i < n; i++) { k = T[i]; if (nn[k] < 0 || !L.sah[nn[k]]) nn[k] = L.S[Math.floor(acak() * L.S.length)]; D[k] = beda(L, k, nn[k], Infinity); }
    for (var it = 0; it < kali; it++) {
      var maju = it % 2 === 0, dx = maju ? -1 : 1, dy = maju ? -w : w; for (var z = 0; z < n; z++) {
        k = T[maju ? z : n - 1 - z]; var t = nn[k], d = D[k], c, e, u;
        u = nn[k + dx]; if (u >= 0) { c = u - dx; if (c >= 0 && c < w * h && L.sah[c] && c !== t) { e = beda(L, k, c, d); if (e < d) { d = e; t = c; } } } u = nn[k + dy]; if (u >= 0) { c = u - dy; if (c >= 0 && c < w * h && L.sah[c] && c !== t) { e = beda(L, k, c, d); if (e < d) { d = e; t = c; } } }
        for (var r = Math.min(jauh, Math.max(w, h)); r >= 1; r *= 0.5) { var sx = t % w, sy = (t - sx) / w, x = Math.round(sx + (acak() * 2 - 1) * r), y = Math.round(sy + (acak() * 2 - 1) * r); if (x < R || y < R || x >= w - R || y >= h - R) continue; c = y * w + x; if (!L.sah[c] || c === t) continue; e = beda(L, k, c, d); if (e < d) { d = e; t = c; } }
        nn[k] = t; D[k] = d;
      }
    }
  }
  // tiap piksel lubang diisi rata-rata berbobot dari semua tambalan yang menutupinya
  function pilih(L, tajam) {
    var w = L.w, h = L.h, T = L.T, n = T.length, sum = new Float32Array(w * h * 4), i, k, x, y, ct = []; for (i = 0; i < n; i += Math.max(1, Math.floor(n / 2000))) ct.push(L.d[T[i]]); ct.sort(function (a, b) { return a - b; }); var sg = Math.max(P * P * 6, ct[Math.floor(ct.length * 0.6)] || 1) * (tajam ? 0.35 : 1);
    for (i = 0; i < n; i++) { k = T[i]; var t = L.nn[k], b = Math.exp(-L.d[k] / (2 * sg)) * L.b[k] + 1e-6; for (y = -R; y <= R; y++) { var a = k + y * w - R, s = t + y * w - R; for (x = 0; x < P; x++, a++, s++) { if (!L.m[a]) continue; var q = tajam && (x < 1 || x > P - 2 || y < 1 - R || y > R - 1) ? b * 0.3 : b, j = a * 4, z = s * 3; sum[j] += L.c[z] * q; sum[j + 1] += L.c[z + 1] * q; sum[j + 2] += L.c[z + 2] * q; sum[j + 3] += q; } } }
    var ub = 0, jm = 0; for (i = 0; i < w * h; i++) if (L.m[i] && sum[i * 4 + 3]) { var v = sum[i * 4 + 3]; for (z = 0; z < 3; z++) { var bb = sum[i * 4 + z] / v; ub += Math.abs(bb - L.c[i * 3 + z]); L.c[i * 3 + z] = bb; } jm++; } return jm ? ub / jm / 3 : 0;
  }
  // sesudah naik tingkat: rincian halus langsung diambil dari sumbernya, bukan dari gambar kecil yang diperbesar
  function suara(L) { var w = L.w, n = L.T.length, sum = new Float32Array(w * L.h * 4), i, k, x, y, z; for (i = 0; i < n; i++) { k = L.T[i]; var t = L.nn[k]; if (t < 0) continue; for (y = -1; y <= 1; y++) for (x = -1; x <= 1; x++) { var a = k + y * w + x; if (!L.m[a]) continue; var q = x || y ? 0.35 : 1, s = (t + y * w + x) * 3; sum[a * 4] += L.c[s] * q; sum[a * 4 + 1] += L.c[s + 1] * q; sum[a * 4 + 2] += L.c[s + 2] * q; sum[a * 4 + 3] += q; } } for (i = 0; i < w * L.h; i++) if (L.m[i] && sum[i * 4 + 3]) for (z = 0; z < 3; z++) L.c[i * 3 + z] = sum[i * 4 + z] / sum[i * 4 + 3]; }
  // isian awal halus: menyebar dari tepi lubang ke dalam
  function sebar(L) { var w = L.w, h = L.h, m = L.m.slice(), c = L.c, sisa = 1, i, x, y; while (sisa) { sisa = 0; var baru = []; for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = y * w + x; if (!m[i]) continue; var r = 0, g = 0, b = 0, n = 0; for (var j = -1; j <= 1; j++) for (var k = -1; k <= 1; k++) { var X = x + k, Y = y + j; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; var q = Y * w + X; if (m[q]) continue; r += c[q * 3]; g += c[q * 3 + 1]; b += c[q * 3 + 2]; n++; } if (n) { baru.push(i, r / n, g / n, b / n); } else sisa = 1; } if (!baru.length) break; for (i = 0; i < baru.length; i += 4) { q = baru[i]; c[q * 3] = baru[i + 1]; c[q * 3 + 1] = baru[i + 2]; c[q * 3 + 2] = baru[i + 3]; m[q] = 0; } } }
  // isian awal di tingkat terkecil: tambalan utuh disalin mulai dari tepi yang paling yakin dan paling jelas garisnya, supaya garis dan batas warna ikut tersambung
  function rintis(L, rg) {
    var dk = [420, 110, 1500, 300][rg % 4], br = [1.6, 0.7, 2.6, 0.25][rg % 4], w = L.w, h = L.h, c = L.c, m = L.m.slice(), C = new Float32Array(w * h), S = L.S, sisa = 0, i, x, y, a, b, jm = S.length; for (i = 0; i < w * h; i++) { C[i] = m[i] ? 0 : 1; if (m[i]) sisa++; } function abu(k) { return c[k * 3] * 0.3 + c[k * 3 + 1] * 0.59 + c[k * 3 + 2] * 0.11; }
    while (sisa > 0) {
      var pl = -1, pp = -1, pc = 0; for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = y * w + x; if (!m[i]) continue; if (!((x && !m[i - 1]) || (x < w - 1 && !m[i + 1]) || (y && !m[i - w]) || (y < h - 1 && !m[i + w]))) continue; var kc = 0, n = 0, gx = 0, gy = 0, gb = -1, nx = 0, ny = 0; for (b = -R; b <= R; b++) for (a = -R; a <= R; a++) { var X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; n++; var k = Y * w + X; if (m[k]) { nx += a; ny += b; continue; } kc += C[k]; if (X > 0 && Y > 0 && X < w - 1 && Y < h - 1 && !m[k - 1] && !m[k + 1] && !m[k - w] && !m[k + w]) { var ga = (abu(k + 1) - abu(k - 1)) / 2, gd = (abu(k + w) - abu(k - w)) / 2, g = ga * ga + gd * gd; if (g > gb) { gb = g; gx = ga; gy = gd; } } } var pn = Math.sqrt(nx * nx + ny * ny) || 1, dt = Math.abs(-gy * nx / pn + gx * ny / pn) / 40 + 0.06, pr = kc / n * dt; if (pr > pl) { pl = pr; pp = i; pc = kc / n; } }
      if (pp < 0) break; x = pp % w; y = (pp - x) / w; var tb = Infinity, ts = S[0], O = [], tk = []; for (b = -R; b <= R; b++) for (a = -R; a <= R; a++) { X = x + a; Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; k = Y * w + X; (m[k] ? tk : O).push(k, b * w + a); }
      for (var z = 0; z < jm; z++) { var s = S[z], e = 0, sx = s % w, sy = (s - sx) / w, jh = ((sx - x) * (sx - x) + (sy - y) * (sy - y)) / (w * w + h * h) * O.length * dk; e = jh; for (var q = 0; q < O.length && e < tb; q += 2) { var p1 = O[q] * 3, p2 = (s + O[q + 1]) * 3, r = c[p1] - c[p2], gg = c[p1 + 1] - c[p2 + 1], bb = c[p1 + 2] - c[p2 + 2]; e += r * r + gg * gg + bb * bb; }
        if (e < tb && tk.length) { var bt = (tb - e) * tk.length / O.length * br, bv = 0; for (q = 0; q < tk.length && bv < bt; q += 2) { p2 = (s + tk[q + 1]) * 3; var mn = 1e9, c0 = c[p2], c1 = c[p2 + 1], c2 = c[p2 + 2]; for (var u = 0; u < O.length && mn > 60; u += 2) { p1 = O[u] * 3; r = c[p1] - c0; gg = c[p1 + 1] - c1; bb = c[p1 + 2] - c2; var v = r * r + gg * gg + bb * bb; if (v < mn) mn = v; } bv += mn; } if (bv < bt) { tb = e + bv * O.length / tk.length / br; ts = s; } } } // warna yang belum ada di sekitarnya diberi harga, supaya tidak muncul benda baru
      for (q = 0; q < tk.length; q += 2) { k = tk[q]; var sm = ts + tk[q + 1]; c[k * 3] = c[sm * 3]; c[k * 3 + 1] = c[sm * 3 + 1]; c[k * 3 + 2] = c[sm * 3 + 2]; L.nn[k] = L.sah[sm] ? sm : ts; m[k] = 0; C[k] = pc * 0.97; sisa--; }
    }
  }
  function isi(px, mask, w, h, lapor, rg) {
    var L0 = { w: w, h: h, c: new Uint8ClampedArray(w * h * 3), m: new Uint8Array(w * h), n: 0 }, i, acak = acakan(7 + (rg || 0) * 13); for (i = 0; i < w * h; i++) { L0.c[i * 3] = px[i * 4]; L0.c[i * 3 + 1] = px[i * 4 + 1]; L0.c[i * 3 + 2] = px[i * 4 + 2]; if (mask[i]) { L0.m[i] = 1; L0.n++; } } if (!L0.n) return px;
    var Y = [L0]; while (true) { var a = Y[Y.length - 1]; if (Math.max(a.w, a.h) <= 110 || Math.min(a.w, a.h) < P * 5 || a.n < 60) break; var b = kecil(a); if (b.n === b.w * b.h) break; Y.push(b); }
    var kerja = 0, tot = 0, bobot = Y.map(function (L, l) { var v = L.n * (l === 0 ? 1.2 : 1 + l); tot += v; return v; }), dulu = null;
    for (var l = Y.length - 1; l >= 0; l--) {
      var L = siapkan(Y[l]); if (!L.S.length) { sebar(L); dulu = null; continue; } var besar = L.n > 300000, em = l === 0 ? (besar ? 1 : 2) : Math.min(9, 2 + l * 2), nf = l === 0 ? (besar ? 1 : 2) : Math.min(5, 2 + l);
      if (!dulu) { rintis(L, rg || 0); } else { for (i = 0; i < L.T.length; i++) { var k = L.T[i], x = k % L.w, y = (k - x) / L.w, kx = Math.min(dulu.w - 1 - R, Math.max(R, x >> 1)), ky = Math.min(dulu.h - 1 - R, Math.max(R, y >> 1)), s = dulu.nn[ky * dulu.w + kx]; if (s < 0) { continue; } var sx = s % dulu.w, sy = (s - sx) / dulu.w, tx = sx * 2 + (x - kx * 2), ty = sy * 2 + (y - ky * 2); if (tx < R || ty < R || tx >= L.w - R || ty >= L.h - R) continue; k = ty * L.w + tx; if (L.sah[k]) L.nn[L.T[i]] = k; } awal(L, dulu); suara(L); }
      for (var e = 0; e < em; e++) { cari(L, nf, acak, l === 0 ? (besar ? 4 : 24) : 1e5); var ub = pilih(L, l === 0 && e === em - 1); if (lapor) lapor(Math.min(0.99, (kerja + bobot[l] * (e + 1) / em) / tot)); if (e > 2 && ub < 0.35) break; } kerja += bobot[l]; dulu = L; if (l < Y.length - 1) Y[l + 1] = null;
    }
    var out = new Uint8ClampedArray(px); for (i = 0; i < w * h; i++) if (L0.m[i]) { out[i * 4] = L0.c[i * 3]; out[i * 4 + 1] = L0.c[i * 3 + 1]; out[i * 4 + 2] = L0.c[i * 3 + 2]; out[i * 4 + 3] = 255; } return out;
  }
  // lubang di tingkat ini diisi dari hasil tingkat sebelumnya yang diperbesar
  function awal(L, D) { for (var y = 0; y < L.h; y++) for (var x = 0; x < L.w; x++) { var i = y * L.w + x; if (!L.m[i]) continue; var fx = Math.min(D.w - 1.001, Math.max(0, (x - 0.5) / 2)), fy = Math.min(D.h - 1.001, Math.max(0, (y - 0.5) / 2)), a = Math.floor(fx), b = Math.floor(fy), u = fx - a, v = fy - b, k = b * D.w + a; for (var z = 0; z < 3; z++) L.c[i * 3 + z] = (D.c[k * 3 + z] * (1 - u) + D.c[(k + 1) * 3 + z] * u) * (1 - v) + (D.c[(k + D.w) * 3 + z] * (1 - u) + D.c[(k + D.w + 1) * 3 + z] * u) * v; } }
  if (typeof module !== 'undefined' && module.exports) { module.exports = isi; return; }
  G.onmessage = function (e) { var d = e.data, akh = 0; try { var o = isi(d.px, d.mask, d.w, d.h, function (v) { var t = performance.now(); if (t - akh > 90) { akh = t; G.postMessage({ id: d.id, maju: v }); } }, d.ragam); G.postMessage({ id: d.id, px: o }, [o.buffer]); } catch (x) { G.postMessage({ id: d.id, galat: x.message }); } };
})(typeof self !== 'undefined' ? self : globalThis);

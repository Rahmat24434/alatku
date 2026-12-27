/* Alatku: hitungan uji statistik untuk skripsi. Semua fungsi murni (tanpa halaman) supaya bisa diuji terpisah.
   Memakai A.sebar dari k-statistik.js untuk peluang t, F, dan chi-square. */
(function (w) {
  'use strict';
  var A = w.Alatku, S = A.sebar, U = A.UJI = {};
  function jml(x) { var s = 0; for (var i = 0; i < x.length; i++) s += x[i]; return s; }
  function rata(x) { return jml(x) / x.length; }
  function jk(x) { var m = rata(x), s = 0; for (var i = 0; i < x.length; i++) s += (x[i] - m) * (x[i] - m); return s; }
  function sd(x) { return Math.sqrt(jk(x) / (x.length - 1)); }
  function urut(x) { return x.slice().sort(function (a, b) { return a - b; }); }
  function duaSisi(t, d) { return Math.min(1, 2 * S.t(Math.abs(t), d)); }
  // peluang normal baku sampai x (algoritma Hart, ketelitian ganda)
  function phi(z) {
    var a = Math.abs(z), c; if (a > 37) c = 0; else { var e = Math.exp(-a * a / 2);
      if (a < 7.07106781186547) { var b = 3.52624965998911e-2 * a + 0.700383064443688; b = b * a + 6.37396220353165; b = b * a + 33.912866078383; b = b * a + 112.079291497871; b = b * a + 221.213596169931; b = b * a + 220.206867912376; c = e * b; b = 8.83883476483184e-2 * a + 1.75566716318264; b = b * a + 16.064177579207; b = b * a + 86.7807322029461; b = b * a + 296.564248779674; b = b * a + 637.333633378831; b = b * a + 793.826512519948; b = b * a + 440.413735824752; c /= b; }
      else { var f = a + 0.65; f = a + 4 / f; f = a + 3 / f; f = a + 2 / f; f = a + 1 / f; c = e / f / 2.506628274631; } }
    return z > 0 ? 1 - c : c;
  }
  function ekorZ(z) { return phi(-z); }
  function qnorm(p) { // kebalikan phi, dihaluskan dengan satu langkah Halley
    if (p <= 0) return -Infinity; if (p >= 1) return Infinity;
    var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00], b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01],
      c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00], d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00], q, r, x;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else if (p <= 0.97575) { q = p - 0.5; r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
    else { q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    var e = phi(x) - p, u = e * Math.sqrt(2 * Math.PI) * Math.exp(x * x / 2); return x - u / (1 + x * u / 2);
  }
  U.phi = phi; U.qnorm = qnorm; U.rata = rata; U.sd = sd; U.urut = urut;

  // ---------- gambaran data ----------
  function kuantil(s, p) { var h = (s.length + 1) * p, k = Math.floor(h), f = h - k; if (k < 1) return s[0]; if (k >= s.length) return s[s.length - 1]; return s[k - 1] + f * (s[k] - s[k - 1]); } // cara SPSS
  U.gambaran = function (x) {
    var n = x.length, s = urut(x), m = rata(x), v = n > 1 ? jk(x) / (n - 1) : NaN, d = Math.sqrt(v), m3 = 0, m4 = 0, i, md = {}, mx = 0, mo = [];
    for (i = 0; i < n; i++) { var z = (x[i] - m) / d; m3 += z * z * z; m4 += z * z * z * z; md[x[i]] = (md[x[i]] || 0) + 1; mx = Math.max(mx, md[x[i]]); }
    for (var k in md) if (md[k] === mx) mo.push(+k); mo.sort(function (a, b) { return a - b; });
    var g1 = n > 2 ? n / ((n - 1) * (n - 2)) * m3 : NaN, s1 = n > 2 ? Math.sqrt(6 * n * (n - 1) / ((n - 2) * (n + 1) * (n + 3))) : NaN, g2 = n > 3 ? n * (n + 1) / ((n - 1) * (n - 2) * (n - 3)) * m4 - 3 * (n - 1) * (n - 1) / ((n - 2) * (n - 3)) : NaN, s2 = n > 3 ? 2 * s1 * Math.sqrt((n * n - 1) / ((n - 3) * (n + 5))) : NaN;
    return { n: n, jumlah: jml(x), rata: m, median: n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, modus: mx > 1 ? mo : [], sering: mx, sd: d, varian: v, se: d / Math.sqrt(n), min: s[0], maks: s[n - 1], q1: kuantil(s, 0.25), q3: kuantil(s, 0.75), skew: g1, seSkew: s1, kurt: g2, seKurt: s2 };
  };

  // ---------- normalitas ----------
  U.lilliefors = function (x) { // Kolmogorov-Smirnov dengan koreksi Lilliefors
    var n = x.length, s = urut(x), m = rata(x), d = sd(x), a = 0, b = 0; if (n < 4 || !(d > 0)) return null;
    for (var i = 0; i < n; i++) { var p = phi((s[i] - m) / d); a = Math.max(a, (i + 1) / n - p); b = Math.max(b, p - i / n); }
    // Dallal dan Wilkinson 1986 untuk p sampai 0,10. Antara 0,10 dan 0,20 diinterpolasi dari nilai kritis Stephens, di atas itu hanya ditulis batas bawah 0,200 seperti SPSS.
    var D = Math.max(a, b), K = D, nd = n, pv; if (n > 100) { K = D * Math.pow(n / 100, 0.49); nd = 100; }
    function dw(k) { return Math.exp(-7.01256 * k * k * (nd + 2.78019) + 2.99587 * k * Math.sqrt(nd + 2.78019) - 0.122119 + 0.974598 / Math.sqrt(nd) + 1.67997 / nd); }
    pv = dw(K); if (pv > 0.1) {
      var A0 = -7.01256 * (nd + 2.78019), B0 = 2.99587 * Math.sqrt(nd + 2.78019), C0 = 2.1804661 + 0.974598 / Math.sqrt(nd) + 1.67997 / nd, d10 = (-B0 - Math.sqrt(B0 * B0 - 4 * A0 * C0)) / (2 * A0); if (n > 100) d10 /= Math.pow(n / 100, 0.49);
      var bg = Math.sqrt(n) - 0.01 + 0.85 / Math.sqrt(n), d15 = 0.775 / bg, d20 = 0.741 / bg; d15 = Math.min(d15, d10); pv = D >= d10 ? 0.1 : D >= d15 ? 0.1 + 0.05 * (d10 - D) / Math.max(1e-12, d10 - d15) : D > d20 ? 0.15 + 0.05 * (d15 - D) / (d15 - d20) : 0.2;
    }
    return { D: D, plus: a, minus: b, n: n, p: Math.max(0, pv), batas: pv >= 0.2 };
  };
  function poli(c, x) { var r = 0; for (var i = c.length - 1; i >= 0; i--) r = r * x + c[i]; return r; }
  U.shapiro = function (x) { // Royston 1995 (AS R94)
    var n = x.length, s = urut(x), h = Math.floor(n / 2), a = [], m = [], i, j; if (n < 3 || n > 5000 || s[0] === s[n - 1]) return null;
    if (n === 3) a[1] = Math.SQRT1_2; else {
      var ss = 0; for (i = 1; i <= h; i++) { m[i] = qnorm((i - 0.375) / (n + 0.25)); ss += m[i] * m[i]; } ss *= 2; var r2 = Math.sqrt(ss), rs = 1 / Math.sqrt(n), a1 = poli([0, 0.221157, -0.147981, -2.07119, 4.434685, -2.706056], rs) - m[1] / r2, fk;
      if (n > 5) { j = 3; var a2 = -m[2] / r2 + poli([0, 0.042981, -0.293762, -1.752461, 5.682633, -3.582633], rs); fk = Math.sqrt((ss - 2 * m[1] * m[1] - 2 * m[2] * m[2]) / (1 - 2 * a1 * a1 - 2 * a2 * a2)); a[2] = a2; } else { j = 2; fk = Math.sqrt((ss - 2 * m[1] * m[1]) / (1 - 2 * a1 * a1)); }
      a[1] = a1; for (i = j; i <= h; i++) a[i] = -m[i] / fk;
    }
    var b = 0; for (i = 1; i <= h; i++) b += a[i] * (s[n - i] - s[i - 1]); var W = Math.min(1, b * b / jk(x)), p;
    if (n === 3) p = Math.max(0, 1.90985931710274 * (Math.asin(Math.sqrt(W)) - 1.0471975511966)); else {
      var y = Math.log(1 - W), l = Math.log(n), mu, sg; if (n <= 11) { var g = -2.273 + 0.459 * n; if (y >= g) return { W: W, n: n, p: 0 }; y = -Math.log(g - y); mu = poli([0.544, -0.39978, 0.025054, -6.714e-4], n); sg = Math.exp(poli([1.3822, -0.77857, 0.062767, -0.0020322], n)); } else { mu = poli([-1.5861, -0.31082, -0.083751, 0.0038915], l); sg = Math.exp(poli([-0.4803, -0.082676, 0.0030302], l)); }
      p = ekorZ((y - mu) / sg);
    }
    return { W: W, n: n, p: Math.min(1, p) };
  };

  // ---------- homogenitas dan beda rata-rata ----------
  function anovaDasar(G) { var N = 0, T = 0, k = G.length; G.forEach(function (g) { N += g.length; T += jml(g); }); var gm = T / N, b = 0, d = 0; G.forEach(function (g) { var m = rata(g); b += g.length * (m - gm) * (m - gm); d += jk(g); }); var F = b / (k - 1) / (d / (N - k)); return { jkA: b, jkD: d, jkT: b + d, df1: k - 1, df2: N - k, rkA: b / (k - 1), rkD: d / (N - k), F: F, p: S.F(F, k - 1, N - k), N: N }; }
  U.levene = function (G, tengah) { var r = anovaDasar(G.map(function (g) { var s = urut(g), n = s.length, c = tengah === 'median' ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : rata(g); return g.map(function (x) { return Math.abs(x - c); }); })); return { F: r.F, df1: r.df1, df2: r.df2, p: r.jkD === 0 ? NaN : r.p }; };
  U.tBebas = function (x, y) {
    var a = x.length, b = y.length, ma = rata(x), mb = rata(y), va = jk(x) / (a - 1), vb = jk(y) / (b - 1), d = ma - mb, sp = ((a - 1) * va + (b - 1) * vb) / (a + b - 2), s1 = Math.sqrt(sp * (1 / a + 1 / b)), s2 = Math.sqrt(va / a + vb / b), f1 = a + b - 2, f2 = Math.pow(va / a + vb / b, 2) / (Math.pow(va / a, 2) / (a - 1) + Math.pow(vb / b, 2) / (b - 1));
    function jadi(se, df) { var t = d / se, k = S.tInv(0.025, df); return { t: t, df: df, p: duaSisi(t, df), beda: d, se: se, bawah: d - k * se, atas: d + k * se }; }
    return { sama: jadi(s1, f1), beda: jadi(s2, f2), cohen: d / Math.sqrt(sp) };
  };
  U.tPasang = function (x, y) { var d = x.map(function (v, i) { return v - y[i]; }), n = d.length, m = rata(d), s = sd(d), se = s / Math.sqrt(n), t = m / se, k = S.tInv(0.025, n - 1); return { n: n, rata: m, sd: s, se: se, t: t, df: n - 1, p: duaSisi(t, n - 1), bawah: m - k * se, atas: m + k * se, cohen: m / s, d: d }; };
  U.tSatu = function (x, mu) { var n = x.length, m = rata(x), se = sd(x) / Math.sqrt(n), t = (m - mu) / se; return { n: n, t: t, df: n - 1, p: duaSisi(t, n - 1), beda: m - mu, se: se }; };
  // peluang sebaran rentang (studentized range) untuk Tukey HSD
  var GL = (function () { var n = 64, x = [], b = []; for (var i = 0; i < n; i++) { var z = Math.cos(Math.PI * (i + 0.75) / (n + 0.5)), z1, p; do { var p1 = 1, p2 = 0; for (var j = 1; j <= n; j++) { var p3 = p2; p2 = p1; p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j; } p = n * (z * p1 - p2) / (z * z - 1); z1 = z; z = z1 - p1 / p; } while (Math.abs(z - z1) > 1e-15); x.push(z); b.push(2 / ((1 - z * z) * p * p)); } return [x, b]; })();
  function rentang(q, k) { if (q <= 0) return 0; var s = 0, a = -8, b = 8 + 0, bag = 4, l = (b - a) / bag; for (var g = 0; g < bag; g++) for (var i = 0; i < 64; i++) { var z = a + l * (g + (GL[0][i] + 1) / 2); s += GL[1][i] * l / 2 * Math.exp(-z * z / 2) * Math.pow(Math.max(0, phi(z) - phi(z - q)), k - 1); } return Math.min(1, k * s / 2.5066282746310002); }
  function lgamma(x) { var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5], y = x, t = x + 5.5, s = 1.000000000190015; t -= (x + 0.5) * Math.log(t); for (var i = 0; i < 6; i++) s += c[i] / ++y; return -t + Math.log(2.5066282746310005 * s / x); }
  U.tukeyP = function (q, k, df) { // peluang ekor kanan
    if (df > 25000) return 1 - rentang(q, k); var c = Math.log(2) + df / 2 * Math.log(df / 2) - lgamma(df / 2), lb = 9 / Math.sqrt(2 * df), a = Math.max(0, 1 - lb), b = 1 + lb * (df < 5 ? 1.6 : 1.1), bag = 3, l = (b - a) / bag, s = 0;
    for (var g = 0; g < bag; g++) for (var i = 0; i < 64; i++) { var u = a + l * (g + (GL[0][i] + 1) / 2); if (u > 0) s += GL[1][i] * l / 2 * Math.exp(c + (df - 1) * Math.log(u) - df * u * u / 2) * rentang(q * u, k); } return Math.max(0, Math.min(1, 1 - s));
  };
  U.anova = function (G) {
    var r = anovaDasar(G), k = G.length, P = []; for (var i = 0; i < k; i++) for (var j = i + 1; j < k; j++) { var d = rata(G[i]) - rata(G[j]), se = Math.sqrt(r.rkD * (1 / G[i].length + 1 / G[j].length)), t = Math.abs(d) / se; P.push({ i: i, j: j, beda: d, se: se, tukey: U.tukeyP(t * Math.SQRT2, k, r.df2), bonf: Math.min(1, duaSisi(t, r.df2) * k * (k - 1) / 2) }); }
    r.pasangan = P; r.eta = r.jkA / r.jkT; return r;
  };

  // ---------- uji tanpa syarat normal ----------
  function peringkat(x) { var ix = x.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return a[0] - b[0]; }), r = [], ikat = 0; for (var i = 0; i < ix.length;) { var j = i; while (j < ix.length && ix[j][0] === ix[i][0]) j++; var t = j - i; ikat += t * t * t - t; for (var k = i; k < j; k++) r[ix[k][1]] = (i + 1 + j) / 2; i = j; } return { r: r, ikat: ikat }; }
  U.peringkat = peringkat;
  U.mannWhitney = function (x, y) { var a = x.length, b = y.length, N = a + b, R = peringkat(x.concat(y)), ra = jml(R.r.slice(0, a)), rb = jml(R.r.slice(a)), u1 = a * b + a * (a + 1) / 2 - ra, u = Math.min(u1, a * b - u1), s = Math.sqrt(a * b / 12 * (N + 1 - R.ikat / (N * (N - 1)))), z = (u - a * b / 2) / s; return { U: u, W: a <= b ? (a === b ? Math.min(ra, rb) : ra) : rb, z: z, p: Math.min(1, 2 * phi(z)), rataA: ra / a, rataB: rb / b, jumlahA: ra, jumlahB: rb, r: Math.abs(z) / Math.sqrt(N) }; };
  U.wilcoxon = function (x, y) { var d = x.map(function (v, i) { return y[i] - v; }).filter(function (v) { return Math.abs(v) > 1e-12; }), n = d.length; if (!n) return null; var R = peringkat(d.map(function (v) { return +Math.abs(v).toPrecision(12); })), p = 0, q = 0, np = 0; d.forEach(function (v, i) { if (v > 0) { p += R.r[i]; np++; } else q += R.r[i]; }); var s = Math.sqrt(n * (n + 1) * (2 * n + 1) / 24 - R.ikat / 48), z = (Math.min(p, q) - n * (n + 1) / 4) / s; return { n: n, naik: np, turun: n - np, tetap: x.length - n, jumlahNaik: p, jumlahTurun: q, z: z, p: Math.min(1, 2 * phi(z)), r: Math.abs(z) / Math.sqrt(x.length) }; };
  U.kruskal = function (G) { var L = [], N = 0; G.forEach(function (g) { L = L.concat(g); }); N = L.length; var R = peringkat(L), a = 0, h = 0, rr = []; G.forEach(function (g) { var s = jml(R.r.slice(a, a + g.length)); a += g.length; h += s * s / g.length; rr.push(s / g.length); }); h = (12 / (N * (N + 1)) * h - 3 * (N + 1)) / (1 - R.ikat / (N * N * N - N)); return { H: h, df: G.length - 1, p: S.chi(h, G.length - 1), rata: rr }; };

  // ---------- hubungan ----------
  U.pearson = function (x, y) { var a = rata(x), b = rata(y), s = 0, p = 0, q = 0; for (var i = 0; i < x.length; i++) { s += (x[i] - a) * (y[i] - b); p += (x[i] - a) * (x[i] - a); q += (y[i] - b) * (y[i] - b); } var r = Math.max(-1, Math.min(1, s / Math.sqrt(p * q))), n = x.length, t = r * Math.sqrt((n - 2) / Math.max(1e-300, 1 - r * r)); return { r: r, n: n, t: t, df: n - 2, p: Math.abs(r) >= 1 - 1e-14 ? 0 : duaSisi(t, n - 2) }; };
  U.spearman = function (x, y) { return U.pearson(peringkat(x).r, peringkat(y).r); };
  U.chi = function (T) { // T: tabel jumlah [baris][kolom]
    var b = T.map(jml), k = T[0].map(function (_, j) { return T.reduce(function (a, r) { return a + r[j]; }, 0); }), N = jml(b), E = T.map(function (r, i) { return r.map(function (_, j) { return b[i] * k[j] / N; }); }), x = 0, xy = 0, kecil = 0, mn = Infinity;
    T.forEach(function (r, i) { r.forEach(function (o, j) { var e = E[i][j], d = Math.abs(o - e); x += d * d / e; xy += Math.pow(Math.max(0, d - 0.5), 2) / e; if (e < 5) kecil++; mn = Math.min(mn, e); }); });
    var df = (b.length - 1) * (k.length - 1), r = { chi: x, df: df, p: S.chi(x, df), N: N, harap: E, baris: b, kolom: k, kecil: kecil, sel: b.length * k.length, minHarap: mn, cramer: Math.sqrt(x / (N * Math.min(b.length - 1, k.length - 1))), konting: Math.sqrt(x / (x + N)) };
    if (b.length === 2 && k.length === 2) { r.yates = { chi: xy, p: S.chi(xy, 1) }; r.fisher = fisher(T[0][0], T[0][1], T[1][0], T[1][1]); } return r;
  };
  function fisher(a, b, c, d) { var n = a + b + c + d, r1 = a + b, k1 = a + c, F = [0]; for (var i = 1; i <= n; i++) F[i] = F[i - 1] + Math.log(i); function lp(x) { return F[r1] + F[n - r1] + F[k1] + F[n - k1] - F[n] - F[x] - F[r1 - x] - F[k1 - x] - F[n - r1 - k1 + x]; } var lo = Math.max(0, r1 + k1 - n), hi = Math.min(r1, k1), p0 = lp(a), s = 0; for (var x = lo; x <= hi; x++) if (lp(x) <= p0 + 1e-7) s += Math.exp(lp(x)); return Math.min(1, s); }

  // ---------- regresi ----------
  function inversi(M) { var n = M.length, A2 = M.map(function (r, i) { return r.concat(r.map(function (_, j) { return i === j ? 1 : 0; })); }); for (var i = 0; i < n; i++) { var p = i; for (var r = i + 1; r < n; r++) if (Math.abs(A2[r][i]) > Math.abs(A2[p][i])) p = r; if (Math.abs(A2[p][i]) < 1e-11) return null; var t = A2[i]; A2[i] = A2[p]; A2[p] = t; var v = A2[i][i]; for (var c = 0; c < 2 * n; c++) A2[i][c] /= v; for (r = 0; r < n; r++) if (r !== i) { var f = A2[r][i]; if (f) for (c = 0; c < 2 * n; c++) A2[r][c] -= f * A2[i][c]; } } return A2.map(function (r) { return r.slice(n); }); }
  function kuadratTerkecil(X, y) { // X: daftar kolom. Dibakukan dulu supaya hitungannya stabil.
    var k = X.length, n = y.length, m = X.map(rata), s = X.map(function (x) { return Math.sqrt(jk(x)); }), my = rata(y), sy = Math.sqrt(jk(y)); if (s.some(function (v) { return !(v > 0); }) || !(sy > 0) || n - k - 1 < 1) return null;
    var Z = X.map(function (x, j) { return x.map(function (v) { return (v - m[j]) / s[j]; }); }), zy = y.map(function (v) { return (v - my) / sy; }), R = Z.map(function (a) { return Z.map(function (b) { var t = 0; for (var i = 0; i < n; i++) t += a[i] * b[i]; return t; }); }), iv = inversi(R); if (!iv) return null;
    var ry = Z.map(function (a) { var t = 0; for (var i = 0; i < n; i++) t += a[i] * zy[i]; return t; }), be = iv.map(function (r) { return r.reduce(function (t, v, j) { return t + v * ry[j]; }, 0); }), b = be.map(function (v, j) { return v * sy / s[j]; }), b0 = my - b.reduce(function (t, v, j) { return t + v * m[j]; }, 0), duga = y.map(function (_, i) { return b0 + b.reduce(function (t, v, j) { return t + v * X[j][i]; }, 0); }), sisa = y.map(function (v, i) { return v - duga[i]; }), je = sisa.reduce(function (t, v) { return t + v * v; }, 0), jt = sy * sy;
    var dfe = n - k - 1, mse = je / dfe, seb = b.map(function (_, j) { return Math.sqrt(mse * iv[j][j]) / s[j]; }), v0 = 1 / n; for (var i = 0; i < k; i++) for (var j = 0; j < k; j++) v0 += iv[i][j] * m[i] * m[j] / (s[i] * s[j]);
    return { n: n, k: k, b0: b0, b: b, beta: be, se0: Math.sqrt(mse * v0), se: seb, vif: iv.map(function (r, j) { return r[j]; }), duga: duga, sisa: sisa, jkR: jt - je, jkE: je, jkT: jt, df1: k, df2: dfe, mse: mse };
  }
  U.regresi = function (X, y) {
    var r = kuadratTerkecil(X, y); if (!r) return null; r.R2 = r.jkR / r.jkT; r.R = Math.sqrt(Math.max(0, r.R2)); r.adj = 1 - (1 - r.R2) * (r.n - 1) / r.df2; r.see = Math.sqrt(r.mse); r.F = r.jkR / r.df1 / r.mse; r.p = S.F(r.F, r.df1, r.df2); r.t0 = r.b0 / r.se0; r.p0 = duaSisi(r.t0, r.df2); r.t = r.b.map(function (v, j) { return v / r.se[j]; }); r.pt = r.t.map(function (t) { return duaSisi(t, r.df2); });
    var a = 0; for (var i = 1; i < r.n; i++) a += Math.pow(r.sisa[i] - r.sisa[i - 1], 2); r.dw = a / r.jkE; r.normal = U.lilliefors(r.sisa); r.shapiro = U.shapiro(r.sisa);
    var g = kuadratTerkecil(X, r.sisa.map(Math.abs)); r.glejser = g ? g.b.map(function (v, j) { var t = v / g.se[j]; return { b: v, t: t, p: duaSisi(t, g.df2) }; }) : null; r.run = U.runs(r.sisa); return r;
  };
  U.runs = function (x) { var s = urut(x), n = s.length, m = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, k = x.map(function (v) { return v >= m; }), a = k.filter(Boolean).length, b = n - a, r = 1; for (var i = 1; i < n; i++) if (k[i] !== k[i - 1]) r++; if (!a || !b) return null; var mu = 2 * a * b / n + 1, sg = Math.sqrt(2 * a * b * (2 * a * b - n) / (n * n * (n - 1))), d = r - mu, z = n < 50 ? (Math.abs(d) <= 0.5 ? 0 : (d - (d > 0 ? 0.5 : -0.5)) / sg) : d / sg; return { runs: r, z: z, p: Math.min(1, 2 * phi(-Math.abs(z))) }; };
  U.linearitas = function (x, y) { // penyimpangan dari garis lurus, perlu nilai X yang berulang
    var G = {}; x.forEach(function (v, i) { (G[v] = G[v] || []).push(y[i]); }); var K = Object.keys(G).map(function (k) { return G[k]; }), k = K.length, n = x.length; if (k < 3 || n - k < 1) return null; var a = anovaDasar(K), r = U.pearson(x, y), jl = r.r * r.r * a.jkT, jd = Math.max(0, a.jkA - jl), md = jd / (k - 2); if (!(a.rkD > 0)) return null; return { jkA: a.jkA, dfA: k - 1, FA: a.F, pA: a.p, jkL: jl, FL: jl / a.rkD, pL: S.F(jl / a.rkD, 1, n - k), jkD: jd, dfD: k - 2, FD: md / a.rkD, pD: S.F(md / a.rkD, k - 2, n - k), jkW: a.jkD, dfW: n - k, rkW: a.rkD, jkT: a.jkT };
  };
  U.ngain = function (a, b, maks) { var g = a.map(function (v, i) { return maks - v === 0 ? NaN : (b[i] - v) / (maks - v); }), s = g.filter(function (v) { return !isNaN(v); }); return { g: g, rata: rata(s), n: s.length, tinggi: s.filter(function (v) { return v >= 0.7; }).length, sedang: s.filter(function (v) { return v >= 0.3 && v < 0.7; }).length, rendah: s.filter(function (v) { return v < 0.3; }).length }; };
})(typeof window !== 'undefined' ? window : globalThis);

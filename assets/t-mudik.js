/* Alatku: perencana mudik. Rute kasar antar kota, jam berangkat dan istirahat, matahari, serta biaya. Semua dihitung di perangkat. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, M = A.MUDIK = {}, D = A.MUDIK_DATA, K = A.KOTA, J = A.JARAK, R = Math.PI / 180;
  M.LEBARAN = '2027-03-10'; M.PUASA = ['2027-02-08', '2027-03-09'];
  // harga Pertamina DKI Jakarta, Desember 2026
  M.BBM = [['pertalite', 'Pertalite', 10000], ['pertamax', 'Pertamax', 15950], ['green', 'Pertamax Green 95', 19150], ['turbo', 'Pertamax Turbo', 19600], ['biosolar', 'Biosolar', 6800], ['dexlite', 'Dexlite', 23700], ['dex', 'Pertamina Dex', 25200]];
  // pengali jarak lurus ke jarak jalan, dan laju rata-rata di jalan biasa (km/jam). Jalan yang naik turun dihitung lebih panjang dan lebih pelan
  var SIFAT = { p0: [1.18, 46], p3: [1.07, 41], p4: [1.3, 36], p6: [1.35, 43], p7: [1.28, 45], p8: [1.34, 43] }, LN = [1.38, 41], LTOL = 80;
  function sifat(i) { return SIFAT[J.pulau(K.d[i])] || LN; }
  M.pendek = function (k) { return k[1].replace(/^(Kabupaten|Kota) (Administrasi )?/, ''); };
  M.label = function (k) { return k[1] + ', ' + K.p[k[0]]; };
  // nama tempat untuk ditulis: ibu kota kabupaten kalau namanya berbeda dari kabupatennya
  M.tempat = function (k) { var p = M.pendek(k), c = k[2]; return /^Kota /.test(k[1]) || c.toLowerCase().indexOf(p.toLowerCase()) >= 0 ? p : c + ', ' + p; };

  var G = null, n0 = 0;
  function graf() {
    if (G) return G; n0 = K.d.length; G = []; var i; for (i = 0; i < n0 + D.s.length; i++) G.push([]);
    function sambung(a, b, e) { G[a].push([b, e]); G[b].push([a, e]); }
    D.tepi.split(',').forEach(function (t) { var x = t.split('-'), a = +x[0], b = +x[1], s = sifat(a), d = J.km(K.d[a], K.d[b]), g = Math.min(25, Math.abs(K.d[a][5] - K.d[b][5]) / d), km = d * s[0] * (1 + 0.012 * g); sambung(a, b, { j: 'jalan', km: km, jam: km / s[1] * (1 + 0.018 * g) }); });
    D.s.forEach(function (s, k) { s[3].forEach(function (c) { var f = sifat(c), km = J.km([0, 0, 0, s[1], s[2]], K.d[c]) * f[0]; sambung(n0 + k, c, { j: 'jalan', km: km, jam: km / f[1] + 0.08, akses: 1 }); }); });
    D.t.forEach(function (t, i) { sambung(n0 + t[0], n0 + t[1], { j: 'tol', km: t[2], jam: t[2] / LTOL, r: i }); });
    D.f.forEach(function (t, i) { sambung(n0 + t[0], n0 + t[1], { j: 'kapal', km: t[2], jam: t[3], r: i }); }); return G;
  }
  M.titik = function (i) { if (i < n0) { var k = K.d[i]; return { lat: k[3], lon: k[4], n: M.pendek(k), k: k }; } var s = D.s[i - n0]; return { lat: s[1], lon: s[2], n: s[0] }; };
  // rute tercepat antara dua kota. o.tol: boleh lewat tol. Hasil null kalau tidak tersambung jalan darat atau penyeberangan
  M.rute = function (a, b, o) {
    graf(); o = o || {}; var n = G.length, d = new Float64Array(n).fill(1e9), pr = new Int32Array(n).fill(-1), pe = [], v = new Uint8Array(n), u, i; d[a] = 0;
    for (;;) { u = -1; for (i = 0; i < n; i++) if (!v[i] && d[i] < 1e9 && (u < 0 || d[i] < d[u])) u = i; if (u < 0 || u === b) break; v[u] = 1; G[u].forEach(function (x) { var e = x[1]; if (e.j === 'tol' && !o.tol) return; var c = d[u] + e.jam; if (c < d[x[0]]) { d[x[0]] = c; pr[x[0]] = u; pe[x[0]] = e; } }); }
    if (d[b] >= 1e9) return null; var L = [], x = b; while (x !== a) { L.unshift({ a: pr[x], b: x, j: pe[x].j, km: pe[x].km, jam: pe[x].jam, r: pe[x].r }); x = pr[x]; }
    return { kaki: L, km: L.reduce(function (s, l) { return s + (l.j === 'kapal' ? 0 : l.km); }, 0), jam: L.reduce(function (s, l) { return s + l.jam; }, 0), tol: L.filter(function (l) { return l.j === 'tol'; }).map(function (l) { return l.r; }), kapal: L.filter(function (l) { return l.j === 'kapal'; }).map(function (l) { return l.r; }) };
  };
  // kota yang dilewati, tanpa nama kembar berurutan
  M.lewat = function (r) { var o = [], p = ''; r.kaki.forEach(function (l, i) { var t = M.titik(l.b); if (i === r.kaki.length - 1) return; var n = t.n.replace(/ (Kalikangkung|Colomadu|Warugunung)$/, ''); if (o.indexOf(n) < 0 && n !== p) o.push(n); p = n; }); var a = M.titik(r.kaki[0].a).n, b = M.titik(r.kaki[r.kaki.length - 1].b).n; return o.filter(function (n) { return n !== a && n !== b && a.indexOf(n) && b.indexOf(n); }); };
  M.dekat = function (lat, lon, hanya) { var m = 1e9, z = null; K.d.forEach(function (k) { if (hanya && J.pulau(k) !== hanya) return; var d = J.km([0, 0, 0, lat, lon], k); if (d < m) { m = d; z = k; } }); return z; };

  // ---------- matahari ----------
  M.hariKe = function (t) { var d = new Date(t + 'T00:00:00Z'); return Math.round((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5) + 1; };
  function surya(n) { var g = 2 * Math.PI / 365 * (n - 1); return { e: 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g)), d: 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g) }; }
  M.tinggi = function (lat, lon, z, n, jam) { var s = surya(n), t = (jam - 12) * 60 + s.e + 4 * (lon - z * 15), h = t / 4 * R; return Math.asin(Math.sin(lat * R) * Math.sin(s.d) + Math.cos(lat * R) * Math.cos(s.d) * Math.cos(h)) / R; };
  // jam saat matahari berada di ketinggian tertentu: [pagi, sore]
  M.saat = function (lat, lon, z, n, alt) { var s = surya(n), c = (Math.sin(alt * R) - Math.sin(lat * R) * Math.sin(s.d)) / (Math.cos(lat * R) * Math.cos(s.d)), h = Math.acos(Math.max(-1, Math.min(1, c))) / R / 15, t = 12 - s.e / 60 - (lon - z * 15) / 15; return [t - h, t + h]; };

  // ---------- jadwal ----------
  function tambahHari(t, n) { var d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); } M.tambahHari = tambahHari;
  // o: tgl, jam (0..24), tiap (jam menyetir), lama (menit), kondisi, faktor jarak, inap
  M.jadwal = function (r, o) {
    var z0 = M.titik(r.kaki[0].a).k[6], t = o.jam, c = 0, L = [], kali = (o.kondisi || 1) * (o.faktor || 1), sisa = r.kaki.reduce(function (s, l) { return s + (l.j === 'kapal' ? 0 : l.jam * kali); }, 0), setir = 0, gelap = 0, rawan = 0, blok = [], malam = 0, sudah = {}, km = 0;
    var pj = o.puasa !== false; function puasa(h) { var x = tambahHari(o.tgl, h); return pj && x >= M.PUASA[0] && x <= M.PUASA[1]; }
    function tempat(l, f) { var a = M.titik(l.a), b = M.titik(l.b), lat = a.lat + (b.lat - a.lat) * f, lon = a.lon + (b.lon - a.lon) * f, k = M.dekat(lat, lon, J.pulau((a.k || b.k || M.dekat(a.lat, a.lon)))); return { lat: lat, lon: lon, k: k }; }
    function acara(l, f) { // buka puasa dan sahur terdekat sesudah t
      var p = tempat(l, f), z = p.k[6], h = Math.floor(t / 24), i, x, q, n, y = null; for (i = h - 1; i <= h + 1; i++) { n = M.hariKe(tambahHari(o.tgl, i)); if (puasa(i)) { x = i * 24 + M.saat(p.lat, p.lon, z, n, -0.833)[1] + 0.03 - (z - z0); if (x >= t - 0.02 && !sudah['b' + i] && (!y || x < y.t)) y = { t: x, j: 'buka', h: i }; q = i * 24 + M.saat(p.lat, p.lon, z, n, -20)[0] - 0.9 - (z - z0); if (q >= t - 0.02 && !sudah['s' + i] && (!y || q < y.t)) y = { t: q, j: 'sahur', h: i }; } } return y;
    }
    L.push({ j: 'berangkat', t: t, k: M.titik(r.kaki[0].a).k });
    function jalanKan(l, f0, dj) { var n = Math.max(1, Math.ceil(dj / 0.25)), i, p = tempat(l, f0), z = p.k[6]; for (i = 0; i < n; i++) { var j = t + dj * (i + 0.5) / n + z - z0, h = ((j % 24) + 24) % 24; if (M.tinggi(p.lat, p.lon, z, M.hariKe(tambahHari(o.tgl, Math.floor(j / 24))), h) < -4) gelap += dj / n; if (h < 5) rawan += dj / n; } blok.push({ a: t, b: t + dj, j: l.j }); t += dj; c += dj; setir += dj; sisa -= dj; }
    r.kaki.forEach(function (l) {
      if (l.j === 'kapal') { L.push({ j: 'kapal', t: t, lama: l.jam, n: D.f[l.r][4] }); blok.push({ a: t, b: t + l.jam, j: 'kapal' }); t += l.jam; c = 0; return; }
      var tot = l.jam * kali, f = 0;
      while (tot - f > 1e-6) {
        var y = acara(l, f / tot), kr = o.tiap - c, ky = y ? Math.max(0, y.t - t) : 1e9, st = tot - f;
        if (o.inap) { var hh = Math.floor((t - 4) / 24), mt = hh * 24 + 21; if (t >= mt && sisa > 1.5 && t < hh * 24 + 28) { var p0 = tempat(l, f / tot), bg = (hh + 1) * 24 + 5; L.push({ j: 'inap', t: t, lama: bg - t, k: p0.k, lat: p0.lat, lon: p0.lon, h: hh }); blok.push({ a: t, b: bg, j: 'inap' }); malam++; t = bg; c = 0; sudah['b' + hh] = 1; sudah['s' + (hh + 1)] = 1; continue; } if (mt > t) { ky = Math.min(ky, mt - t + 1e-4); if (mt - t <= kr + 1) kr = 1e9; } }
        // istirahat digeser sedikit kalau buka puasa atau sahur sudah dekat
        if (y && y.t - t > kr && y.t - t <= kr + 1.15 && c + y.t - t <= 4.15) kr = 1e9;
        if (sisa <= Math.max(kr, 0) + 0.6) kr = 1e9;
        var s = Math.min(st, Math.max(0, kr), ky); if (s > 0) { jalanKan(l, f / tot, s); f += s; if (s === st) break; }
        var p = tempat(l, Math.min(1, f / tot));
        if (y && Math.abs(y.t - t) < 0.02) { sudah[(y.j === 'buka' ? 'b' : 's') + y.h] = 1; var lm = y.j === 'buka' ? Math.max(30, o.lama) / 60 : 0.6; if (sisa > 0.25) { L.push({ j: y.j, t: t, lama: lm, k: p.k, lat: p.lat, lon: p.lon }); blok.push({ a: t, b: t + lm, j: 'henti' }); t += lm; c = 0; } }
        else if (c >= o.tiap - 1e-6 && kr < 1e8) { L.push({ j: 'henti', t: t, lama: o.lama / 60, k: p.k, lat: p.lat, lon: p.lon }); blok.push({ a: t, b: t + o.lama / 60, j: 'henti' }); t += o.lama / 60; c = 0; }
      }
    });
    L.push({ j: 'tiba', t: t, k: M.titik(r.kaki[r.kaki.length - 1].b).k });
    L.forEach(function (x) { x.z = x.k ? x.k[6] : null; }); return { titik: L, z0: z0, tiba: t, setir: setir, gelap: gelap, rawan: rawan, blok: blok, malam: malam };
  };
  // tiga jam berangkat yang paling sedikit menyetir dalam gelap, berjarak minimal 3 jam
  M.saran = function (r, o) {
    var H = []; for (var h = 0; h < 24; h++) { var x = M.jadwal(r, Object.assign({}, o, { jam: h })), tb = ((x.tiba % 24) + 24) % 24; H.push({ jam: h, tiba: x.tiba, gelap: x.gelap, nilai: x.rawan * 3 + x.gelap * 1.2 + (tb >= 22 || tb < 5 ? 2.5 : tb >= 20 ? 0.8 : 0) + (h < 3 ? 2 : h < 4 ? 1 : 0) + (h > 21 ? 1 : 0) + (x.tiba - h) * 0.15 }); }
    H.sort(function (a, b) { return a.nilai - b.nilai || a.jam - b.jam; }); var P = []; H.forEach(function (x) { if (P.length < 3 && P.every(function (y) { var d = Math.abs(x.jam - y.jam); return Math.min(d, 24 - d) >= 3; })) P.push(x); }); return P;
  };
  // ---------- biaya ----------
  M.biaya = function (o) {
    var pp = o.pp ? 2 : 1, x = {}; x.bbm = o.km * pp / o.kmL * o.harga * (o.unit || 1); x.tol = o.tol * pp * (1 - (o.diskon || 0) / 100); x.kapal = (o.kapal || 0) * pp * (o.unit || 1); x.makan = (o.makan || 0) * o.orang * pp; x.inap = (o.inap || 0) * (o.malam || 0) * pp; x.lain = o.lain || 0; var s = x.bbm + x.tol + x.kapal + x.makan + x.inap + x.lain; x.cadangan = s * (o.cadangan || 0) / 100; x.total = s + x.cadangan; x.orang = x.total / o.orang; return x;
  };
  function dua(n) { return (n < 10 ? '0' : '') + n; }
  M.jamTeks = function (t) { var m = Math.round((((t % 24) + 24) % 24) * 60 / 5) * 5; if (m >= 1440) m -= 1440; return dua(Math.floor(m / 60)) + '.' + dua(m % 60); };
  M.lama = function (j) { var m = Math.round(j * 60 / 5) * 5, h = Math.floor(m / 60); m %= 60; return (h ? h + ' jam' : '') + (h && m ? ' ' : '') + (m || !h ? m + ' menit' : ''); };
  var HR = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], BL = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  M.tglTeks = function (t, pendek) { var d = new Date(t + 'T00:00:00Z'); return pendek ? HR[d.getUTCDay()].slice(0, 3) + ' ' + d.getUTCDate() + ' ' + BL[d.getUTCMonth()].slice(0, 3) : HR[d.getUTCDay()] + ', ' + d.getUTCDate() + ' ' + BL[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
  // dekat: indeks kota lain, dipakai memilih kalau ada beberapa nama yang sama (misalnya Tanjung)
  M.cari = function (t, dekat) { t = String(t).toLowerCase().trim(); if (!t) return -1; var z = [99, -1], o = dekat >= 0 ? K.d[dekat] : null; K.d.forEach(function (k, i) { var a = M.pendek(k).toLowerCase(), b = k[2].toLowerCase(), l = M.label(k).toLowerCase(), kt = /^Kota/.test(k[1]), n = l === t ? 0 : k[1].toLowerCase() === t ? 1 : a === t ? (kt ? 2 : 3) : b === t ? 4 : a.indexOf(t) === 0 ? (kt ? 5 : 6) : b.indexOf(t) === 0 ? 7 : l.indexOf(t) >= 0 ? 8 : 99; if (n < 99 && (n < z[0] || n === z[0] && o && J.km(o, k) < J.km(o, K.d[z[1]]))) z = [n, i]; }); return z[1]; };

  // ---------- tampilan (dipakai juga saat halaman dibangun) ----------
  var esc = M.esc = function (x) { return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  function ang(n, d) { return Number(n).toLocaleString('id-ID', { maximumFractionDigits: d || 0 }); }
  function rp(n) { return 'Rp' + ang(Math.round(n)); } M.rp = rp; M.ang = ang;
  function bulat(n) { return n >= 1e5 ? Math.round(n / 1000) * 1000 : Math.round(n / 500) * 500; } M.bulat = bulat;
  var NZ = { 7: 'WIB', 8: 'WITA', 9: 'WIT' };
  M.peta = function (r, jd, lebar) {
    var P = A.PETA, X = function (lo) { return (lo - P.b) * P.s; }, Y = function (la) { return (P.l - la) * P.s; }, T = [M.titik(r.kaki[0].a)].concat(r.kaki.map(function (l) { return M.titik(l.b); })), xs = T.map(function (t) { return X(t.lon); }), ys = T.map(function (t) { return Y(t.lat); });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), W = Math.max(280, lebar || 860), H = W < 560 ? 230 : 270, kh = 26, kw = W < 560 ? 34 : 70, sk = Math.min((W - kw * 2) / Math.max(x1 - x0, 6), (H - kh * 2 - 26) / Math.max(y1 - y0, 3), 26), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 4 / sk;
    function x(v) { return ((v - cx) * sk + W / 2).toFixed(1); } function y(v) { return ((v - cy) * sk + H / 2).toFixed(1); }
    var jalur = '', kini = null, d = ''; r.kaki.forEach(function (l, i) { var a = x(xs[i]) + ' ' + y(ys[i]), b = x(xs[i + 1]) + ' ' + y(ys[i + 1]); if (l.j !== kini) { if (d) jalur += '<path class="md-r ' + kini + '" d="' + d + '"/>'; d = 'M' + a; kini = l.j; } d += 'L' + b; }); jalur += '<path class="md-r ' + kini + '" d="' + d + '"/>';
    var semua = r.kaki.map(function (l, i) { return (i ? 'L' : 'M' + x(xs[0]) + ' ' + y(ys[0]) + 'L') + x(xs[i + 1]) + ' ' + y(ys[i + 1]); }).join(''), no = 0, henti = jd.titik.filter(function (t) { return t.lat != null; }).map(function (t) { no++; return '<g class="md-h ' + t.j + '"><circle cx="' + x(X(t.lon)) + '" cy="' + y(Y(t.lat)) + '" r="10"/><text x="' + x(X(t.lon)) + '" y="' + (+y(Y(t.lat)) + 4.2).toFixed(1) + '">' + no + '</text></g>'; }).join('');
    function nama(i, k) { var px = +x(xs[i]), py = +y(ys[i]), kn = px > W * 0.72, kr = px < W * 0.28, sb = i ? i - 1 : 1, bw = Math.abs(ys[sb] - ys[i]) > 0.4 ? ys[sb] < ys[i] : i ? py >= +y(ys[0]) : py > +y(ys[ys.length - 1]); return '<text class="md-n" x="' + (kn ? Math.min(px + 8, W - 10) : kr ? Math.max(px - 8, 10) : px).toFixed(1) + '" y="' + (bw ? Math.min(py + 28, H - 8) : Math.max(py - 17, 18)).toFixed(1) + '" text-anchor="' + (kn ? 'end' : kr ? 'start' : 'middle') + '">' + esc(k) + '</text>'; }
    var a = r.kaki[0].a, b = r.kaki[r.kaki.length - 1].b;
    return '<svg class="md-peta" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Peta perkiraan jalur dari ' + esc(M.titik(a).n) + ' ke ' + esc(M.titik(b).n) + '"><g transform="translate(' + (W / 2 - cx * sk).toFixed(2) + ' ' + (H / 2 - cy * sk).toFixed(2) + ') scale(' + sk.toFixed(4) + ')"><path class="md-darat" d="' + P.d + '" style="stroke-width:' + (1.2 / sk).toFixed(3) + '"/></g><path class="md-r alas" d="' + semua + '"/>' + jalur + henti + '<circle class="md-u" cx="' + x(xs[0]) + '" cy="' + y(ys[0]) + '" r="7"/><circle class="md-u akhir" cx="' + x(xs[xs.length - 1]) + '" cy="' + y(ys[ys.length - 1]) + '" r="8"/>' + nama(0, M.titik(a).n) + nama(xs.length - 1, M.titik(b).n) + '</svg>';
  };
  // warna langit menurut tinggi matahari
  var LG = [[-90, 10, 18, 51], [-14, 13, 24, 64], [-8, 32, 46, 104], [-3, 104, 84, 132], [0, 229, 138, 92], [5, 250, 203, 134], [13, 176, 217, 240], [40, 107, 184, 234], [90, 84, 170, 228]];
  M.warnaLangit = function (h) { for (var i = 1; i < LG.length; i++) if (h <= LG[i][0]) { var a = LG[i - 1], b = LG[i], f = (h - a[0]) / (b[0] - a[0]); return 'rgb(' + [1, 2, 3].map(function (k) { return Math.round(a[k] + (b[k] - a[k]) * f); }).join(',') + ')'; } return 'rgb(84,170,228)'; };
  M.rentang = function (lama) { return Math.max(36, Math.ceil((24 + lama) / 12) * 12); };
  var MOBIL = '<svg viewBox="0 0 34 20" aria-hidden="true"><path d="M3 13c0-3 1-4 4-4l3-5c.5-1 1.500-1.500 2.600-1.500h8.400c1.100 0 2 .4 2.700 1.300L27 8.500c3 .4 4.500 1.500 4.500 4.500v2H3z" fill="#fff"/><path d="M11.500 8.500l2-3.500h3v3.500zM18.500 5h3l2.500 3.500h-5.500z" fill="#25345c"/><circle cx="10" cy="15.500" r="3.200" fill="#10182e" stroke="#fff" stroke-width="1.400"/><circle cx="25" cy="15.500" r="3.200" fill="#10182e" stroke="#fff" stroke-width="1.400"/></svg>', MOTOR = '<svg viewBox="0 0 34 20" aria-hidden="true"><circle cx="8" cy="14.500" r="4" fill="#10182e" stroke="#fff" stroke-width="1.600"/><circle cx="26" cy="14.500" r="4" fill="#10182e" stroke="#fff" stroke-width="1.600"/><path d="M8 14.500l4-6h9l3-4.500h3.500M12 8.500l4 5h6l2-6" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  M.langit = function (r, jd, o) {
    var H = M.rentang(jd.tiba - o.jam), m = M.titik(r.kaki[Math.floor(r.kaki.length / 2)].b), stop = [], i, z = jd.z0, h, x; function p(t) { return (t / H * 100).toFixed(2) + '%'; }
    for (i = 0; i <= H * 4; i++) { h = i / 4; stop.push(M.warnaLangit(M.tinggi(m.lat, m.lon, z, M.hariKe(M.tambahHari(o.tgl, Math.floor(h / 24))), h % 24)) + ' ' + p(h)); }
    x = '<div class="md-langit" data-geser style="background-image:linear-gradient(90deg,' + stop.join(',') + ')">'; for (i = 0; i < H; i += 24) { x += '<i class="md-sun" style="left:' + p(i + 12) + '"></i>'; if (i) x += '<i class="md-bln" style="left:' + p(i) + '"></i><b class="md-hr" style="left:' + p(i) + '">' + M.tglTeks(M.tambahHari(o.tgl, i / 24), 1) + '</b>'; } x += '<b class="md-hr awal" style="left:0">' + M.tglTeks(o.tgl, 1) + '</b>';
    x += '<div class="md-blok" data-blok style="left:' + p(o.jam) + ';width:' + p(jd.tiba - o.jam) + '">' + jd.blok.map(function (b) { var L = jd.tiba - o.jam; return '<i class="' + b.j + '" style="left:' + ((b.a - o.jam) / L * 100).toFixed(2) + '%;width:' + ((b.b - b.a) / L * 100).toFixed(2) + '%"></i>'; }).join('') + '<span class="md-mobil">' + (o.motor ? MOTOR : MOBIL) + '</span></div><div class="md-skala">'; for (i = 0; i < H; i += 6) x += '<span style="left:' + p(i) + '">' + dua(i % 24) + '</span>'; return x + '</div></div>';
  };
  M.daftar = function (jd) {
    var no = 0, beda = jd.titik.some(function (t) { return t.z && t.z !== jd.z0; }), zk = jd.z0; return '<ol class="md-jadwal">' + jd.titik.map(function (t) {
      if (t.z) zk = t.z; var jam = M.jamTeks(t.t + zk - jd.z0) + (beda ? ' <small>' + NZ[zk] + '</small>' : ''), n = t.k ? esc(M.tempat(t.k)) : '', a = '', b = '', c = ''; if (t.lat != null) { no++; c = '<i>' + no + '</i>'; }
      if (t.j === 'berangkat') { a = 'Berangkat dari ' + n; } else if (t.j === 'tiba') { a = 'Tiba di ' + n; } else if (t.j === 'henti') { a = 'Istirahat di sekitar ' + n; b = M.lama(t.lama); } else if (t.j === 'buka') { a = 'Buka puasa di sekitar ' + n; b = 'Berhenti ' + M.lama(t.lama) + '. Cocokkan jam Magrib setempat'; } else if (t.j === 'sahur') { a = 'Sahur di sekitar ' + n; b = 'Berhenti ' + M.lama(t.lama) + ' sebelum imsak'; } else if (t.j === 'inap') { a = 'Menginap di sekitar ' + n; b = 'Lanjut jam ' + M.jamTeks(t.t + t.lama + zk - jd.z0); } else { a = 'Menyeberang ' + esc(t.n); b = 'Kira-kira ' + M.lama(t.lama) + ', termasuk antre'; }
      return '<li class="' + t.j + '"><time>' + jam + '</time>' + (c || '<i></i>') + '<div><b>' + a + '</b>' + (b ? '<span>' + b + '</span>' : '') + '</div></li>'; }).join('') + '</ol>';
  };
  // ringkasan satu kalimat dan peringatan
  M.ringkas = function (r, jd, o) { var a = M.titik(r.kaki[0].a), b = M.titik(r.kaki[r.kaki.length - 1].b), hr = Math.floor((jd.tiba + b.k[6] - jd.z0) / 24); return '<div class="md-judul"><div><span>Berangkat ' + M.tglTeks(o.tgl, 1) + '</span><strong>' + M.jamTeks(o.jam) + '</strong><small>' + esc(a.n) + '</small></div><div class="md-antar"><b>' + ang(Math.round(r.km * (o.faktor || 1))) + ' km</b><i></i><span>' + M.lama(jd.setir) + ' menyetir</span></div><div><span>Tiba' + (hr ? ' ' + M.tglTeks(M.tambahHari(o.tgl, hr), 1) : ' hari itu') + '</span><strong>' + M.jamTeks(jd.tiba + b.k[6] - jd.z0) + '</strong><small>' + esc(b.n) + '</small></div></div>'; };
  M.pesan = function (r, jd, o) {
    var L = []; if (jd.rawan > 0.4) L.push(['warn', M.lama(jd.rawan) + ' di antaranya menyetir antara tengah malam dan jam 5 pagi, saat kantuk paling berat. Geser jamnya, atau centang menginap di jalan.']); else if (jd.gelap > 2) L.push(['', M.lama(jd.gelap) + ' perjalanannya dalam gelap. Pastikan lampu dan penghapus kaca siap.']);
    if (jd.setir > 10 && !jd.malam) L.push(['warn', 'Menyetir ' + M.lama(jd.setir) + ' terlalu berat untuk satu sopir. Ajak sopir cadangan atau bermalam di tengah jalan.']);
    var tutup = r.kaki.some(function (l) { return l.j === 'kapal' && /Gilimanuk|Padangbai/.test(D.f[l.r][4]); }); if (tutup) { var h = M.hariKe(o.tgl), n = M.hariKe('2027-03-08'); if (o.tgl.slice(0, 4) === '2027' && h >= n - 2 && h <= n + 1) L.push(['warn', 'Senin, 8 Maret 2027 Hari Raya Nyepi. Penyeberangan dari dan ke Bali serta bandaranya tutup saat Nyepi. Cek jam tutup dan bukanya di ASDP sebelum berangkat.']); } return L.map(function (x) { return '<p class="msg ' + x[0] + '">' + x[1] + '</p>'; }).join('');
  };

  M.AWAL = { dari: 'Kota Jakarta Pusat, DKI Jakarta', ke: 'Kota Surakarta, Jawa Tengah', kend: 'mobil', tgl: '2027-03-06', jam: 6, orang: 4, tol: true, tiap: 3, lama: 30, kondisi: 1, inap: false, pp: true, bbm: 'pertamax', harga: 15950, kmL: 12, unit: 1, makan: 50000, hotel: 350000, lain: 0, cadangan: 10, diskon: 0, tarif: {}, kapal: {}, km: 0, tiket: 0, lokal: 0 };
  // hitung semuanya dari satu isian. Dipakai alat, PDF, dan teks WhatsApp
  M.hitung = function (S) {
    var a = M.cari(S.dari), b = M.cari(S.ke, a), H = { a: a, b: b, S: S }; if (a < 0 || b < 0) { H.galat = a < 0 ? 'Kota asalnya belum ditemukan. Ketik nama kota atau kabupaten, lalu pilih dari daftar.' : 'Kota tujuannya belum ditemukan. Ketik nama kota atau kabupaten, lalu pilih dari daftar.'; return H; } if (a === b) { H.galat = 'Asal dan tujuannya sama. Pilih dua kota yang berbeda.'; return H; }
    var motor = S.kend === 'motor', r = M.rute(a, b, { tol: S.tol && !motor }); if (!r) { H.putus = true; return H; }
    H.r = r; H.kira = r.km; H.faktor = S.km > 0 ? S.km / r.km : 1; H.o = { tgl: S.tgl, jam: S.jam, tiap: S.tiap, lama: S.lama, kondisi: S.kondisi, faktor: H.faktor, inap: S.inap, motor: motor }; H.jd = M.jadwal(r, H.o);
    H.tol = r.tol.map(function (i) { var t = D.t[i], v = S.tarif[i]; return { i: i, n: t[4], km: t[2], acuan: t[3], v: v != null ? v : t[3] }; }); H.kosong = H.tol.filter(function (t) { return t.v == null; }).length + r.kapal.filter(function (i) { return !S.kapal[i]; }).length; H.kapal = r.kapal.map(function (i) { return { i: i, n: D.f[i][4], v: S.kapal[i] || 0 }; });
    H.biaya = M.biaya({ km: r.km * H.faktor, kmL: S.kmL || 1, harga: S.harga, unit: motor ? S.unit : 1, tol: H.tol.reduce(function (x, t) { return x + (t.v || 0); }, 0), diskon: S.diskon, kapal: H.kapal.reduce(function (x, t) { return x + t.v; }, 0), makan: S.makan, orang: S.orang, malam: H.jd.malam, inap: S.hotel, lain: S.lain, cadangan: S.cadangan, pp: S.pp }); return H;
  };
  M.struk = function (H) {
    var S = H.S, x = H.biaya, pp = S.pp ? 2 : 1, L = [['BBM', x.bbm, ang(H.r.km * H.faktor * pp) + ' km' + (S.kend === 'motor' && S.unit > 1 ? ', ' + S.unit + ' motor' : '')]]; if (H.tol.length) L.push(['Tol', x.tol, H.tol.length + ' ruas' + (S.diskon ? ', diskon ' + ang(S.diskon) + '%' : '')]); if (H.kapal.length) L.push(['Penyeberangan', x.kapal, H.kapal.map(function (k) { return k.n; }).join(', ')]); if (x.makan) L.push(['Makan di jalan', x.makan, S.orang + ' orang']); if (x.inap) L.push(['Menginap', x.inap, H.jd.malam + ' malam' + (S.pp ? ' tiap arah' : '')]); if (x.lain) L.push(['Lain-lain', x.lain, '']); if (x.cadangan) L.push(['Cadangan', x.cadangan, ang(S.cadangan) + '%']);
    var maks = Math.max.apply(0, L.map(function (l) { return l[1]; })) || 1;
    return '<div class="md-total"><span>' + (S.pp ? 'Pulang pergi' : 'Sekali jalan') + ', ' + S.orang + ' orang</span><strong>' + rp(bulat(x.total)) + '</strong><b>' + rp(bulat(x.orang)) + ' per orang</b></div><ul class="md-rinci">' + L.map(function (l) { return '<li><span>' + l[0] + (l[2] ? ' <small>' + esc(l[2]) + '</small>' : '') + '</span><b>' + rp(bulat(l[1])) + '</b><i style="width:' + (l[1] / maks * 100).toFixed(1) + '%"></i></li>'; }).join('') + '</ul>' + (H.kosong ? '<p class="msg warn">Ada ' + H.kosong + ' tarif yang masih kosong, jadi totalnya belum lengkap. Isi di bagian Tol dan penyeberangan.</p>' : '') + '<p class="md-banding">Naik bus, kereta, atau pesawat lebih hemat kalau tiketnya di bawah <b>' + rp(bulat(x.orang / pp)) + '</b> per orang sekali jalan, sudah termasuk ongkos ke terminalnya.</p>';
  };
  M.teksWa = function (H) {
    var S = H.S, a = M.titik(H.a).n, b = M.titik(H.b).n, L = ['*Rencana mudik ' + a + ' ke ' + b + '*', M.tglTeks(S.tgl), '']; H.jd.titik.forEach(function (t) { var z = t.z || H.jd.z0, j = M.jamTeks(t.t + z - H.jd.z0), n = t.k ? M.tempat(t.k) : ''; L.push(j + '  ' + ({ berangkat: 'Berangkat dari ' + n, tiba: 'Perkiraan tiba di ' + n, henti: 'Istirahat, sekitar ' + n, buka: 'Buka puasa, sekitar ' + n, sahur: 'Sahur, sekitar ' + n, inap: 'Menginap, sekitar ' + n, kapal: 'Menyeberang ' + t.n }[t.j])); });
    L.push('', 'Jarak sekitar ' + ang(H.r.km * H.faktor) + ' km', 'Perkiraan biaya ' + (S.pp ? 'pulang pergi' : 'sekali jalan') + ' ' + rp(bulat(H.biaya.total)) + ', atau ' + rp(bulat(H.biaya.orang)) + ' per orang (' + S.orang + ' orang)'); return L.join('\n');
  };
  M.lembar = function (H) {
    var GA = A.GA, S = H.S, k = new GA.Kertas(), y = 20, x = H.biaya, pp = S.pp ? 2 : 1; k.teks('Rencana mudik', 16, y, 8, { b: 1 }); k.teks(M.titik(H.a).n + ' ke ' + M.titik(H.b).n, 16, y + 9, 5.4, { b: 1 }); k.teks(M.tglTeks(S.tgl) + '. Jarak sekitar ' + ang(H.r.km * H.faktor) + ' km, menyetir ' + M.lama(H.jd.setir) + '.', 16, y + 16, 4); y += 27;
    k.teks('Jadwal', 16, y, 5, { b: 1 }); y += 3; H.jd.titik.forEach(function (t) { var z = t.z || H.jd.z0, n = t.k ? M.tempat(t.k) : ''; k.garis(16, y, 194, y, { garis: '#c9cfdb', tebal: 0.25 }); k.teks(M.jamTeks(t.t + z - H.jd.z0), 16, y + 6, 4.3, { b: 1 }); k.teks({ berangkat: 'Berangkat dari ' + n, tiba: 'Tiba di ' + n, henti: 'Istirahat ' + M.lama(t.lama || 0) + ', sekitar ' + n, buka: 'Buka puasa, sekitar ' + n, sahur: 'Sahur, sekitar ' + n, inap: 'Menginap, sekitar ' + n, kapal: 'Menyeberang ' + (t.n || '') }[t.j], 36, y + 6, 4.1); k.kotak(188, y + 2.3, 4.6, 4.6, 0.6, { garis: '#5b6478', tebal: 0.3 }); y += 9; }); y += 7;
    k.teks('Biaya ' + (S.pp ? 'pulang pergi' : 'sekali jalan'), 16, y, 5, { b: 1 }); k.teks('Nyatanya', 194, y, 3.6, { a: 'kanan', w: '#5b6478' }); y += 3; [['BBM', x.bbm], ['Tol', x.tol], ['Penyeberangan', x.kapal], ['Makan di jalan', x.makan], ['Menginap', x.inap], ['Lain-lain', x.lain], ['Cadangan', x.cadangan]].filter(function (l) { return l[1] > 0; }).concat([['Total', x.total]]).forEach(function (l) { var b = l[0] === 'Total'; k.garis(16, y, 194, y, { garis: b ? '#1c1f26' : '#c9cfdb', tebal: b ? 0.5 : 0.25 }); k.teks(l[0], 16, y + 6, 4.1, { b: b }); k.teks(rp(bulat(l[1])), 130, y + 6, 4.1, { a: 'kanan', b: b }); y += 8.4; }); k.teks('Per orang ' + rp(bulat(x.orang)) + ' untuk ' + S.orang + ' orang.', 16, y + 5, 4); y += 16;
    if (y < 236) { k.teks('Sebelum berangkat', 16, y, 5, { b: 1 }); y += 8; ['Ban, rem, oli, air radiator, lampu, dan aki diperiksa', 'Saldo kartu tol cukup: ' + (x.tol ? rp(bulat(x.tol * 1.1)) : 'tidak lewat tol'), 'SIM, STNK, KTP, dan kartu JKN dibawa', 'Rumah dikunci, kompor dan listrik diperiksa, tetangga atau RT dititipi pesan', 'Nomor darurat: polisi 110, ambulans 119'].forEach(function (t) { k.kotak(16, y - 3.6, 4.2, 4.2, 0.6, { garis: '#5b6478', tebal: 0.3 }); k.teks(t, 23, y, 4); y += 7.4; }); }
    k.teks('Jarak, jam, dan tarif di lembar ini perkiraan. Dibuat di urusanku.id/alatku/perencana-mudik.html', 16, 287, 3.2, { w: '#5b6478' }); return k;
  };
  if (!A.register) return;
  var h = A.h;
  A.register('perencana-mudik', function (root) {
    var q = function (s) { return root.querySelector(s); }, qq = function (s) { return A.$$(s, root); }, KY = 'alatku:mudik', S = JSON.parse(JSON.stringify(M.AWAL)), H = null, seret = null;
    try { Object.assign(S, JSON.parse(localStorage.getItem(KY) || '{}')); } catch (e) { /* abaikan */ }
    (function () { var m = /^#r=(.+)$/.exec(location.hash); if (!m) return; try { var o = JSON.parse(decodeURIComponent(m[1])); if (Array.isArray(o)) { S.dari = String(o[0]).slice(0, 90); S.ke = String(o[1]).slice(0, 90); if (/^\d{4}-\d\d-\d\d$/.test(o[2])) S.tgl = o[2]; if (o[3] >= 0 && o[3] < 24) S.jam = +o[3]; if (/^(mobil|motor)$/.test(o[4])) S.kend = o[4]; if (o[5] > 0 && o[5] < 100) S.orang = +o[5]; S.km = 0; } } catch (e) { /* abaikan */ } })();
    q('datalist').innerHTML = K.d.map(function (k) { return '<option value="' + esc(M.label(k)) + '">'; }).join('');
    var kini = new Date(Date.now() + 8 * 36e5).toISOString().slice(0, 10); if (S.tgl < kini) S.tgl = kini <= M.AWAL.tgl ? M.AWAL.tgl : M.tambahHari(kini, 1); // tanggal yang sudah lewat diganti
    function simpan() { try { localStorage.setItem(KY, JSON.stringify(S)); } catch (e) { /* abaikan */ } }
    function angka(v) { return +String(v).replace(/[^\d,]/g, '').replace(',', '.') || 0; }
    function pasang() { qq('[data-f]').forEach(function (el) { var k = el.dataset.f, v = S[k]; if (el.type === 'checkbox') el.checked = !!v; else if (el.dataset.rp != null) el.value = v ? ang(v) : ''; else if (k === 'jam') el.value = dua(Math.floor(v)) + ':' + dua(Math.round(v % 1 * 60)); else if (k === 'km') el.value = v ? ang(v) : ''; else el.value = v; }); qq('[data-seg=kend] button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === S.kend)); }); }
    function gambarSemua(ringan) {
      H = M.hitung(S); var motor = S.kend === 'motor', umum = S.kend === 'umum'; qq('[data-motor]').forEach(function (x) { x.hidden = !motor; }); qq('[data-mobil]').forEach(function (x) { x.hidden = motor || umum; }); qq('[data-sendiri]').forEach(function (x) { x.hidden = umum || !H.r; }); q('[data-umum]').hidden = !umum;
      var g = q('[data-galat]'); g.innerHTML = H.galat ? '<p class="msg warn">' + H.galat + '</p>' : H.putus && !umum ? '<p class="msg warn">Jalur ini tidak tersambung jalan darat atau penyeberangan pendek. Naik pesawat atau kapal, lalu hitung tiketnya lewat pilihan <b>Angkutan umum</b>.</p>' : '';
      q('[data-gambar]').hidden = !H.r || umum; if (umum) { gambarUmum(); simpan(); return; } if (!H.r) { simpan(); return; }
      q('[data-ringkas]').innerHTML = M.ringkas(H.r, H.jd, H.o); q('[data-peta]').innerHTML = M.peta(H.r, H.jd, q('[data-peta]').clientWidth); if (!ringan) q('[data-langit]').innerHTML = M.langit(H.r, H.jd, H.o); q('[data-pesan]').innerHTML = M.pesan(H.r, H.jd, H.o); q('[data-daftar]').innerHTML = M.daftar(H.jd);
      var lw = M.lewat(H.r); q('[data-lewat]').textContent = lw.length ? 'Kira-kira melewati ' + lw.join(', ') + '.' : ''; if (!ringan) saran();
      q('[data-kira]').textContent = 'Perkiraan ' + ang(H.kira) + ' km'; q('[data-maps]').href = 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(M.label(K.d[H.a])) + '&destination=' + encodeURIComponent(M.label(K.d[H.b])); tarif(); struk(); simpan();
    }
    function struk() { H = M.hitung(S); if (H.r) q('[data-struk]').innerHTML = M.struk(H); }
    function saran() { var P = M.saran(H.r, H.o); q('[data-saran]').innerHTML = P.map(function (x) { return '<button type="button" data-jam="' + x.jam + '" aria-pressed="' + (Math.abs(x.jam - S.jam) < 0.01) + '"><b>' + M.jamTeks(x.jam) + '</b> tiba ' + M.jamTeks(x.tiba) + (x.gelap < 0.3 ? ', terang terus' : '') + '</button>'; }).join(''); }
    function tarif() {
      var U = q('[data-tarif]'), kunci = H.tol.map(function (t) { return t.i; }).join() + '|' + H.kapal.map(function (t) { return t.i; }).join(); if (U.dataset.k === kunci) { q('[data-jtol]').textContent = jtol(); return; } U.dataset.k = kunci; U.textContent = '';
      function baris(t, jenis) { var i = h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', placeholder: 'Isi tarifnya', 'aria-label': 'Tarif ' + t.n }); i.value = t.v ? ang(t.v) : ''; i.addEventListener('input', function () { var v = angka(i.value); if (v) S[jenis][t.i] = v; else delete S[jenis][t.i]; if (!v && jenis === 'tarif' && t.acuan != null) S[jenis][t.i] = 0; struk(); q('[data-jtol]').textContent = jtol(); simpan(); }); i.addEventListener('blur', function () { var v = angka(i.value); i.value = v ? ang(v) : ''; }); return h('li', {}, [h('span', { text: t.n }), h('small', { text: jenis === 'tarif' ? t.km + ' km' : 'kapal' }), i]); }
      H.tol.forEach(function (t) { U.appendChild(baris(t, 'tarif')); }); H.kapal.forEach(function (t) { U.appendChild(baris(t, 'kapal')); }); q('[data-ktol]').hidden = !H.tol.length && !H.kapal.length; q('[data-jtol]').textContent = jtol(); q('[data-ferizy]').hidden = !H.kapal.length;
    }
    function jtol() { var n = H.tol.reduce(function (a, t) { return a + (t.v || 0); }, 0); return H.tol.length ? H.tol.length + ' ruas, ' + rp(n) + ' sekali jalan' : 'Tanpa tol'; }
    function gambarUmum() { var pp = S.pp ? 2 : 1, t = (S.tiket * pp + S.lokal * pp) * S.orang, mk = S.makan * S.orang * pp, tot = (t + mk + S.lain) * (1 + S.cadangan / 100), x = q('[data-umumhasil]'); if (!S.tiket) { x.innerHTML = '<p class="msg">Isi harga tiket per orang untuk melihat jumlahnya.</p>'; return; } var L = [['Tiket', S.tiket * pp * S.orang, S.orang + ' orang'], ['Ke dan dari terminal', S.lokal * pp * S.orang, ''], ['Makan di jalan', mk, ''], ['Lain-lain', S.lain, ''], ['Cadangan', (t + mk + S.lain) * S.cadangan / 100, ang(S.cadangan) + '%']].filter(function (l) { return l[1] > 0; }), maks = Math.max.apply(0, L.map(function (l) { return l[1]; })), lain = ''; ['mobil', 'motor'].forEach(function (k) { var Q = M.hitung(Object.assign({}, S, { kend: k, tol: k === 'mobil', kmL: k === 'motor' ? 45 : 12, harga: k === 'motor' ? 10000 : 15950, unit: k === 'motor' ? Math.ceil(S.orang / 2) : 1 })); if (Q.r && (k === 'mobil' ? S.orang <= 7 : S.orang <= 6)) lain += '<li><span>' + (k === 'mobil' ? 'Mobil sendiri' : Q.S.unit + ' motor') + ' <small>' + ang(Q.r.km * pp) + ' km</small></span><b>' + rp(bulat(Q.biaya.total)) + '</b></li>'; });
      x.innerHTML = '<div class="md-total"><span>' + (S.pp ? 'Pulang pergi' : 'Sekali jalan') + ', ' + S.orang + ' orang</span><strong>' + rp(bulat(tot)) + '</strong><b>' + rp(bulat(tot / S.orang)) + ' per orang</b></div><ul class="md-rinci">' + L.map(function (l) { return '<li><span>' + l[0] + (l[2] ? ' <small>' + l[2] + '</small>' : '') + '</span><b>' + rp(bulat(l[1])) + '</b><i style="width:' + (l[1] / maks * 100).toFixed(1) + '%"></i></li>'; }).join('') + '</ul>' + (lain ? '<h3 class="k-judul">Kalau naik kendaraan sendiri</h3><ul class="md-rinci polos">' + lain + '</ul>' : ''); }
    // ---------- geser jam berangkat di langit ----------
    function setJam(j, akhir) { j = Math.max(0, Math.min(23.75, Math.round(j * 4) / 4)); if (j === S.jam && !akhir) return; S.jam = j; q('[data-f=jam]').value = dua(Math.floor(j)) + ':' + dua(Math.round(j % 1 * 60)); gambarSemua(!akhir); if (!akhir) { var b = q('[data-blok]'), RT = +q('[data-langit]').dataset.h; b.style.left = (j / RT * 100) + '%'; b.style.width = ((H.jd.tiba - j) / RT * 100) + '%'; } }
    q('[data-langit]').addEventListener('pointerdown', function (e) { var L = e.target.closest('[data-geser]'); if (!L || e.button) return; var R0 = L.getBoundingClientRect(), RT = M.rentang(H.jd.tiba - H.o.jam), b = e.target.closest('[data-blok]'), j = (e.clientX - R0.left) / R0.width * RT; q('[data-langit]').dataset.h = RT; seret = { r: R0, h: RT, d: b ? j - S.jam : 0, x: e.clientX, y: e.clientY, mulai: !!b }; if (!b) { if (j < 24) setJam(j, true); seret = null; } else { try { q('[data-langit]').setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } e.preventDefault(); } });
    q('[data-langit]').addEventListener('pointermove', function (e) { if (seret) setJam((e.clientX - seret.r.left) / seret.r.width * seret.h - seret.d); }); ['pointerup', 'pointercancel'].forEach(function (n) { q('[data-langit]').addEventListener(n, function () { if (!seret) return; seret = null; gambarSemua(); }); });
    root.addEventListener('input', function (e) { var el = e.target.closest('[data-f]'); if (!el || el.type === 'checkbox' || el.tagName === 'SELECT' || el.dataset.f === 'dari' || el.dataset.f === 'ke') return; var k = el.dataset.f; if (k === 'jam') { if (!/^\d\d:\d\d$/.test(el.value)) return; S.jam = +el.value.slice(0, 2) + el.value.slice(3) / 60; } else if (k === 'tgl') { if (!/^\d{4}-\d\d-\d\d$/.test(el.value)) return; S.tgl = el.value; } else { var v = angka(el.value); if (k === 'orang') v = Math.max(1, Math.min(60, Math.round(v) || 1)); if (k === 'unit') v = Math.max(1, Math.min(30, Math.round(v) || 1)); if (k === 'kmL') v = Math.max(1, v || 1); if (k === 'cadangan' || k === 'diskon') v = Math.min(90, v); S[k] = v; if (k === 'orang' && S.kend === 'motor') { S.unit = Math.ceil(v / 2); q('[data-f=unit]').value = S.unit; } } clearTimeout(root._t); root._t = setTimeout(gambarSemua, 160); });
    root.addEventListener('change', function (e) { var el = e.target.closest('[data-f]'); if (!el) return; var k = el.dataset.f; if (el.type === 'checkbox') S[k] = el.checked; else if (k === 'dari' || k === 'ke') { S[k] = el.value; S.km = 0; q('[data-f=km]').value = ''; var c = M.cari(el.value, M.cari(k === 'ke' ? S.dari : S.ke)); if (c >= 0) { S[k] = el.value = M.label(K.d[c]); } } else if (el.tagName === 'SELECT') { if (k === 'bbm') { S.bbm = el.value; M.BBM.forEach(function (b) { if (b[0] === el.value) S.harga = b[2]; }); q('[data-f=harga]').value = ang(S.harga); } else S[k] = +el.value; } else if (el.dataset.rp != null) { el.value = S[k] ? ang(S[k]) : ''; return; } gambarSemua(); });
    qq('[data-f=dari],[data-f=ke]').forEach(function (i) { i.addEventListener('focus', function () { i.select(); }); });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; if (b.parentNode.dataset && b.parentNode.dataset.seg === 'kend') { S.kend = b.dataset.v; if (S.kend === 'motor') { S.kmL = 45; S.bbm = 'pertalite'; S.harga = 10000; S.tiap = 2; S.unit = Math.ceil(S.orang / 2); } else if (S.kend === 'mobil') { S.kmL = 12; S.bbm = 'pertamax'; S.harga = 15950; S.tiap = 3; } pasang(); gambarSemua(); return; }
      if (b.dataset.jam != null) { setJam(+b.dataset.jam, true); return; } var a = b.dataset.aksi; if (!a) return; if (a === 'tukar') { var t = S.dari; S.dari = S.ke; S.ke = t; pasang(); gambarSemua(); return; } if (!H || !H.r || S.kend === 'umum') return;
      if (a === 'wa') A.copy(M.teksWa(H)); else if (a === 'tautan') A.copy(location.origin + location.pathname + '#r=' + encodeURIComponent(JSON.stringify([S.dari, S.ke, S.tgl, S.jam, S.kend, S.orang]))); else if (a === 'pdf') { A.busy(b, true, 'Membuat PDF…'); A.GA.pdf([M.lembar(H)], 'Rencana mudik').then(function (x) { A.save(x, 'rencana-mudik.pdf'); }, function () { A.toast('PDF gagal dibuat. Coba lagi.'); }).then(function () { A.busy(b, false); }); } else if (a === 'cetak') A.GA.cetak([M.lembar(H)]);
    });
    var lb = 0; new ResizeObserver(function () { var x = q('[data-peta]').clientWidth; if (H && H.r && Math.abs(x - lb) > 30) { lb = x; q('[data-peta]').innerHTML = M.peta(H.r, H.jd, x); } }).observe(q('[data-peta]'));
    pasang(); gambarSemua();
  });
})(typeof window !== 'undefined' ? window : globalThis);

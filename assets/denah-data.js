/* Alatku: data dan gambar denah rumah. Satuan sentimeter, y ke bawah, sisi bawah menghadap jalan.
   Benda: ruang { j:'r', n, x, y, w, h, c, d (berdinding) }, pintu { j:'p', x, y, r, l, a, b, t }, jendela { j:'w', x, y, r, l }, bukaan { j:'b', x, y, r, l },
   perabot { j:'f', p, x, y, w, h, r } (x, y pusat), tulisan { j:'t', x, y, n, u }, dinding { j:'d', x, y, r, l }. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, D = A.DENAH = {}, TB = D.TB = 14;
  function e(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  D.WARNA = { tidur: '#fdebd2', tamu: '#e3eefc', keluarga: '#e8e6fb', makan: '#fbe4e4', dapur: '#fdf3c9', mandi: '#d3eef2', luar: '#e9ecef', taman: '#dcf0d5', kerja: '#e6f1e4', putih: '#ffffff', kayu: '#f0e0cb' };
  // jenis ruang: nama, lebar, panjang, warna, berdinding
  D.RUANG = [['Kamar tidur', 300, 300, 'tidur', 1], ['Kamar mandi', 150, 200, 'mandi', 1], ['Ruang tamu', 300, 300, 'tamu', 1], ['Ruang keluarga', 400, 300, 'keluarga', 1], ['Dapur', 300, 200, 'dapur', 1], ['Ruang makan', 300, 250, 'makan', 1], ['Mushola', 200, 200, 'kerja', 1], ['Ruang kerja', 250, 250, 'kerja', 1], ['Gudang', 200, 200, 'kayu', 1], ['Tempat cuci', 200, 150, 'mandi', 1], ['Garasi', 300, 500, 'luar', 1], ['Teras', 300, 150, 'luar', 0], ['Carport', 300, 500, 'luar', 0], ['Taman', 300, 200, 'taman', 0], ['Ruang kosong', 300, 300, 'putih', 1]];
  // perabot: nama, lebar, dalam, kelompok, gambar tampak atas (kotak satuan 100 x 100)
  var S = 'fill="#fff" stroke="#5a6474" stroke-width="2.4" vector-effect="non-scaling-stroke"', H = 'fill="#eef1f5" stroke="#5a6474" stroke-width="2" vector-effect="non-scaling-stroke"', N = 'fill="none" stroke="#5a6474" stroke-width="2" vector-effect="non-scaling-stroke"';
  function k(x, y, a, b, r, z) { return '<rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + b + '" rx="' + (r || 0) + '" ' + (z || S) + '/>'; } function o(x, y, a, b, z) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + (b || a) + '" ' + (z || S) + '/>'; } function g(d, z) { return '<path d="' + d + '" ' + (z || N) + '/>'; }
  D.PERABOT = {
    kasur2: ['Kasur dobel', 160, 200, 'Kamar', k(0, 0, 100, 100, 3) + k(8, 5, 38, 17, 5, H) + k(54, 5, 38, 17, 5, H) + g('M0 34H100M62 34 100 62')], kasur1: ['Kasur single', 100, 200, 'Kamar', k(0, 0, 100, 100, 4) + k(16, 5, 68, 16, 7, H) + g('M0 34H100')], lemari: ['Lemari', 150, 60, 'Kamar', k(0, 0, 100, 100) + g('M50 0V100M4 12H96')], meja: ['Meja kerja', 120, 60, 'Kamar', k(0, 0, 100, 100, 3) + k(32, 12, 36, 30, 2, H)], nakas: ['Nakas', 45, 45, 'Kamar', k(0, 0, 100, 100, 6) + o(50, 50, 24, 24, H)],
    sofa3: ['Sofa 3 dudukan', 200, 85, 'Keluarga', k(0, 0, 100, 100, 6) + k(0, 0, 100, 26, 4, H) + k(0, 0, 9, 100, 4, H) + k(91, 0, 9, 100, 4, H) + g('M36 26V100M64 26V100')], sofa1: ['Sofa single', 85, 85, 'Keluarga', k(0, 0, 100, 100, 8) + k(0, 0, 100, 27, 6, H) + k(0, 0, 20, 100, 6, H) + k(80, 0, 20, 100, 6, H)], sofal: ['Sofa L', 230, 160, 'Keluarga', g('M0 0H100V100H64V53H0Z', S) + g('M0 0H100V100', N) + g('M0 14H88V100M30 14V53M58 14V53M64 53H88', N)], mejatamu: ['Meja tamu', 100, 55, 'Keluarga', k(0, 0, 100, 100, 8) + k(8, 14, 84, 72, 6, N)], tv: ['Meja TV', 160, 40, 'Keluarga', k(0, 0, 100, 100, 3) + k(16, 30, 68, 26, 2, 'fill="#3b4454"')], makan4: ['Meja makan 4 kursi', 130, 150, 'Keluarga', k(8, 0, 34, 20, 5, H) + k(58, 0, 34, 20, 5, H) + k(8, 80, 34, 20, 5, H) + k(58, 80, 34, 20, 5, H) + k(0, 17, 100, 66, 4)], makan6: ['Meja makan 6 kursi', 190, 150, 'Keluarga', k(5, 0, 24, 20, 5, H) + k(38, 0, 24, 20, 5, H) + k(71, 0, 24, 20, 5, H) + k(5, 80, 24, 20, 5, H) + k(38, 80, 24, 20, 5, H) + k(71, 80, 24, 20, 5, H) + k(0, 17, 100, 66, 4)], sajadah: ['Sajadah', 60, 110, 'Keluarga', k(0, 0, 100, 100, 3) + g('M18 92V38Q18 14 50 8 82 14 82 38V92Z', H)],
    dapur: ['Meja dapur', 200, 60, 'Dapur', k(0, 0, 100, 100) + k(8, 18, 24, 62, 6, H) + o(20, 30, 2.4, 8) + k(58, 14, 32, 72, 3, N) + o(66, 50, 5.4, 18) + o(82, 50, 5.4, 18)], kompor: ['Kompor', 75, 55, 'Dapur', k(0, 0, 100, 100, 4) + o(28, 50, 17, 23) + o(72, 50, 17, 23) + o(28, 50, 7, 9) + o(72, 50, 7, 9)], kulkas: ['Kulkas', 60, 65, 'Dapur', k(0, 0, 100, 100, 4) + g('M0 86H100M12 86V100')], cucipiring: ['Bak cuci piring', 80, 50, 'Dapur', k(0, 0, 100, 100, 3) + k(12, 24, 76, 64, 10, H) + o(50, 12, 4, 7)],
    kloset: ['Kloset duduk', 40, 65, 'Kamar mandi', k(6, 0, 88, 27, 5) + o(50, 62, 40, 37) + o(50, 62, 26, 25, H)], jongkok: ['Kloset jongkok', 45, 60, 'Kamar mandi', k(0, 0, 100, 100, 10) + o(50, 54, 20, 36, H) + k(6, 22, 16, 56, 6, H) + k(78, 22, 16, 56, 6, H)], wastafel: ['Wastafel', 50, 42, 'Kamar mandi', k(0, 0, 100, 100, 12) + o(50, 56, 34, 32, H) + o(50, 14, 6, 7)], shower: ['Shower', 90, 90, 'Kamar mandi', k(0, 0, 100, 100) + g('M0 0 100 100M100 0 0 100') + o(50, 50, 14, 14)], bak: ['Bak mandi', 80, 80, 'Kamar mandi', k(0, 0, 100, 100) + k(12, 12, 76, 76, 3, 'fill="#cfe9f5" stroke="#5a6474" stroke-width="2" vector-effect="non-scaling-stroke"')], cuci: ['Mesin cuci', 60, 60, 'Kamar mandi', k(0, 0, 100, 100, 6) + o(50, 54, 33, 33, H) + g('M8 12H60')],
    mobil: ['Mobil', 175, 430, 'Luar', '<path d="M14 6Q50 -4 86 6L96 26V88Q92 100 80 100H20Q8 100 4 88V26Z" ' + S + '/>' + g('M14 32Q50 22 86 32L80 44H20ZM20 78H80L86 90Q50 96 14 90ZM20 44V78M80 44V78', H)], motor: ['Motor', 75, 190, 'Luar', o(50, 12, 9, 12) + o(50, 88, 9, 12) + '<path d="M36 26H64L60 78H40Z" ' + S + '/>' + g('M8 26Q50 18 92 26')], tangga: ['Tangga', 100, 280, 'Luar', k(0, 0, 100, 100) + g('M0 10H100M0 20H100M0 30H100M0 40H100M0 50H100M0 60H100M0 70H100M0 80H100M0 90H100M50 96V8M38 15 50 6 62 15')], pohon: ['Pohon', 180, 180, 'Luar', o(50, 50, 49, 49, 'fill="#c9e7bd" stroke="#4f8a45" stroke-width="2" vector-effect="non-scaling-stroke"') + g('M50 50 24 26M50 50 78 30M50 50 70 80M50 50 22 72M50 50 50 10', 'fill="none" stroke="#4f8a45" stroke-width="2" vector-effect="non-scaling-stroke"')], pot: ['Pot tanaman', 45, 45, 'Luar', o(50, 50, 48, 48) + o(50, 50, 32, 32, 'fill="#c9e7bd" stroke="#4f8a45" stroke-width="2" vector-effect="non-scaling-stroke"')], kolam: ['Kolam', 200, 120, 'Luar', k(0, 0, 100, 100, 16) + k(6, 10, 88, 80, 12, 'fill="#cfe9f5" stroke="#5a6474" stroke-width="2" vector-effect="non-scaling-stroke"')], sumur: ['Sumur', 100, 100, 'Luar', o(50, 50, 49, 49) + o(50, 50, 36, 36, 'fill="#cfe9f5" stroke="#5a6474" stroke-width="2" vector-effect="non-scaling-stroke"')], septik: ['Septic tank', 200, 150, 'Luar', k(0, 0, 100, 100, 0, 'fill="none" stroke="#5a6474" stroke-width="2.4" stroke-dasharray="9 6" vector-effect="non-scaling-stroke"') + g('M0 0 100 100M100 0 0 100', 'fill="none" stroke="#5a6474" stroke-width="1.4" stroke-dasharray="9 6" vector-effect="non-scaling-stroke"')]
  };
  function m(v) { return (Math.round(v) / 100).toString().replace('.', ','); } D.m = m;
  D.luas = function (l, dalam) { return l.o.reduce(function (a, z) { return a + (z.j === 'r' && (dalam ? z.d : true) ? z.w * z.h : 0); }, 0) / 1e4; };
  D.batas = function (os, tanah) { var a = 1e9, b = 1e9, c = -1e9, d = -1e9; function t(x, y) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } if (tanah) { t(tanah.x, tanah.y); t(tanah.x + tanah.w, tanah.y + tanah.h); } os.forEach(function (z) { if (z.j === 'r') { t(z.x, z.y); t(z.x + z.w, z.y + z.h); } else { var r = Math.max(z.w || z.l || 60, z.h || 0) / 2; t(z.x - r, z.y - r); t(z.x + r, z.y + r); } }); return c < a ? { x: 0, y: 0, w: 600, h: 600 } : { x: a, y: b, w: c - a, h: d - b }; };
  function balik(z) { return 'translate(' + z.x + ' ' + z.y + ')' + (z.r ? ' rotate(' + z.r + ')' : ''); }
  // satu benda menjadi svg
  D.benda = function (z) {
    if (z.j === 'r') return '<rect x="' + z.x + '" y="' + z.y + '" width="' + z.w + '" height="' + z.h + '" fill="' + (z.c || '#fff') + '"' + (z.d ? '' : ' stroke="#8a94a3" stroke-width="3" stroke-dasharray="14 9"') + '/>';
    if (z.j === 'f') { var P = D.PERABOT[z.p]; return P ? '<g transform="' + balik(z) + ' translate(' + -z.w / 2 + ' ' + -z.h / 2 + ') scale(' + z.w / 100 + ' ' + z.h / 100 + ')">' + P[4] + '</g>' : ''; }
    if (z.j === 'p') { var l = z.l, a = z.a ? -1 : 1, b = z.b ? -1 : 1, q = '<g transform="' + balik(z) + '"><rect x="' + -l / 2 + '" y="' + (-TB / 2 - 1.5) + '" width="' + l + '" height="' + (TB + 3) + '" fill="#fff"/>'; if (z.t === 'geser') return q + '<path d="M' + -l / 2 + ' -3.5H4M-4 3.5H' + l / 2 + '" fill="none" stroke="#2b3240" stroke-width="5"/></g>'; if (z.t === 'dua') { var s = l / 2; return q + '<g transform="scale(1 ' + b + ')"><path d="M' + -s + ' 0V' + s + 'M' + s + ' 0V' + s + '" fill="none" stroke="#2b3240" stroke-width="4"/><path d="M' + -s + ' ' + s + 'A' + s + ' ' + s + ' 0 0 0 0 0A' + s + ' ' + s + ' 0 0 0 ' + s + ' ' + s + '" fill="none" stroke="#7a8494" stroke-width="2"/></g></g>'; } return q + '<g transform="scale(' + a + ' ' + b + ')"><path d="M' + -l / 2 + ' 0V' + l + '" fill="none" stroke="#2b3240" stroke-width="4"/><path d="M' + -l / 2 + ' ' + l + 'A' + l + ' ' + l + ' 0 0 0 ' + l / 2 + ' 0" fill="none" stroke="#7a8494" stroke-width="2"/></g></g>'; }
    if (z.j === 'w') return '<g transform="' + balik(z) + '"><rect x="' + -z.l / 2 + '" y="' + -TB / 2 + '" width="' + z.l + '" height="' + TB + '" fill="#fff" stroke="#2b3240" stroke-width="2.4"/><path d="M' + -z.l / 2 + ' 0H' + z.l / 2 + '" stroke="#3d8fd1" stroke-width="3.4"/></g>';
    if (z.j === 'b') return '<g transform="' + balik(z) + '"><rect x="' + -z.l / 2 + '" y="' + (-TB / 2 - 1.5) + '" width="' + z.l + '" height="' + (TB + 3) + '" fill="#fff"/></g>';
    if (z.j === 'd') return '<g transform="' + balik(z) + '"><rect x="' + -z.l / 2 + '" y="' + -TB / 2 + '" width="' + z.l + '" height="' + TB + '" fill="#2b3240"/></g>';
    if (z.j === 't') return '<text x="' + z.x + '" y="' + z.y + '" font-family="Arial,Helvetica,sans-serif" font-size="' + (z.u || 28) + '" text-anchor="middle" fill="#1d2430">' + e(z.n) + '</text>'; return '';
  };
  // kotak yang ditempati benda, untuk menaruh tulisan di tempat kosong
  D.kotak = function (z) { var q = z.r % 180 === 0, a = q ? z.w || z.l : z.h || TB, b = q ? z.h || TB : z.w || z.l; if (z.j === 'r') return [z.x, z.y, z.w, z.h]; if (z.j === 'p' && z.t !== 'geser') { var l = z.t === 'dua' ? z.l / 2 : z.l; return z.r === 0 ? [z.x - z.l / 2, z.b ? z.y - l : z.y, z.l, l] : [z.b ? z.x : z.x - l, z.y - z.l / 2, l, z.l]; } if (z.j === 't') { a = (z.u || 28) * 0.55 * String(z.n).length; b = z.u || 28; return [z.x - a / 2, z.y - b, a, b * 1.3]; } return [z.x - a / 2, z.y - b / 2, a, b]; };
  function letak(z, bw, bh, hal) { var tb = null; for (var i = 0; i <= 8; i++) for (var j = 0; j <= 10; j++) { var x = z.x + 12 + (z.w - 24 - bw) * i / 8, y = z.y + 12 + (z.h - 24 - bh) * j / 10, s = (Math.abs(i - 4) / 4 + Math.abs(j - 5) / 5) * bw * bh * 0.05; hal.forEach(function (k) { var a = Math.min(x + bw, k[0] + k[2]) - Math.max(x, k[0]), b = Math.min(y + bh, k[1] + k[3]) - Math.max(y, k[1]); if (a > 0 && b > 0) s += a * b; }); if (!tb || s < tb[0]) tb = [s, x + bw / 2, y]; } return tb; }
  function nama(z, hal) { var t = z.n || '', kata = t.split(' '), b1 = [t], fs, pj; function uk(l) { return Math.min(30, (z.w - 26) / Math.max.apply(null, l.map(function (x) { return x.length; })) / 0.56, (z.h - 20) / (l.length + 0.9) / 1.15); } if (kata.length > 1 && uk([t]) < 24) { var tb = null; for (var i = 1; i < kata.length; i++) { var l = [kata.slice(0, i).join(' '), kata.slice(i).join(' ')]; if (!tb || uk(l) > uk(tb)) tb = l; } if (uk(tb) > uk([t]) * 1.08) b1 = tb; } fs = Math.max(11, uk(b1)); var bw = Math.max.apply(null, b1.map(function (x) { return x.length; })) * fs * 0.58, bh = b1.length * fs * 1.16 + fs * 0.95, L = letak(z, bw, bh, hal || []); if (L[0] > bw * bh * 0.25 && fs > 17) { var f2 = Math.max(15, fs * 0.76), b2 = kata.length > 1 && b1.length === 1 && z.h > 150 ? [kata.slice(0, Math.ceil(kata.length / 2)).join(' '), kata.slice(Math.ceil(kata.length / 2)).join(' ')] : b1, w2 = Math.max.apply(null, b2.map(function (x) { return x.length; })) * f2 * 0.58, h2 = b2.length * f2 * 1.16 + f2 * 0.95, L2 = letak(z, w2, h2, hal || []); if (L2[0] / w2 / h2 < L[0] / bw / bh * 0.9) { fs = f2; b1 = b2; L = L2; } } var cx = L[1]; pj = L[2] + fs * 0.9; return '<g font-family="Arial,Helvetica,sans-serif" text-anchor="middle" fill="#1d2430" stroke="#fff" stroke-opacity=".78" stroke-width="' + fs * 0.24 + '" stroke-linejoin="round" paint-order="stroke">' + b1.map(function (x, i) { return '<text x="' + cx + '" y="' + (pj + i * fs * 1.16) + '" font-size="' + fs + '" font-weight="700">' + e(x) + '</text>'; }).join('') + '<text x="' + cx + '" y="' + (pj + (b1.length - 1) * fs * 1.16 + fs * 1.05) + '" font-size="' + fs * 0.8 + '" fill="#4a5464">' + m(z.w) + ' × ' + m(z.h) + '</text></g>'; }
  function ukur(a, b, y, tegak, u) { var t = m(b - a), c = (a + b) / 2; return tegak ? '<path d="M' + y + ' ' + a + 'V' + b + 'M' + (y - 7) + ' ' + a + 'h14M' + (y - 7) + ' ' + b + 'h14"/><text transform="translate(' + (y - 8) + ' ' + c + ') rotate(-90)" font-size="' + u + '">' + t + '</text>' : '<path d="M' + a + ' ' + y + 'H' + b + 'M' + a + ' ' + (y - 7) + 'v14M' + b + ' ' + (y - 7) + 'v14"/><text x="' + c + '" y="' + (y - 8) + '" font-size="' + u + '">' + t + '</text>'; }
  // isi gambar satu lantai; o: { tanah, ukuran, nama, bayang }
  D.isi = function (l, o) {
    o = o || {}; var R = l.o.filter(function (z) { return z.j === 'r'; }), h = ''; if (o.tanah) h += '<rect x="' + o.tanah.x + '" y="' + o.tanah.y + '" width="' + o.tanah.w + '" height="' + o.tanah.h + '" fill="#f7f9f4" stroke="#6b8f5a" stroke-width="4" stroke-dasharray="26 12"/>'; R.filter(function (z) { return !z.d; }).concat(R.filter(function (z) { return z.d; })).forEach(function (z) { h += D.benda(z); });
    var W = R.filter(function (z) { return z.d; }); h += '<g fill="none" stroke="#2b3240" stroke-width="' + TB + '" stroke-linejoin="miter">' + W.map(function (z) { return '<path d="M' + z.x + ' ' + z.y + 'h' + z.w + 'v' + z.h + 'h-' + z.w + 'z"/>'; }).join('') + '</g>'; ['d', 'b', 'w', 'p', 'f'].forEach(function (j) { l.o.forEach(function (z) { if (z.j === j) h += D.benda(z); }); }); if (o.nama !== false) { var hal = l.o.filter(function (z) { return z.j === 'f' || z.j === 'p' || z.j === 't'; }).map(D.kotak); R.forEach(function (z) { h += nama(z, hal); }); } l.o.forEach(function (z) { if (z.j === 't') h += D.benda(z); });
    if (o.ukuran !== false && W.length) { var B = D.batas(W), xs = {}, ys = {}; W.forEach(function (z) { xs[z.x] = xs[z.x + z.w] = 1; ys[z.y] = ys[z.y + z.h] = 1; }); var X = Object.keys(xs).map(Number).sort(function (a, b) { return a - b; }), Y = Object.keys(ys).map(Number).sort(function (a, b) { return a - b; }), T = o.tanah ? D.batas(R, o.tanah) : D.batas(R), y0 = Math.min(B.y, T.y) - 34, x0 = Math.min(B.x, T.x) - 34; h += '<g fill="none" stroke="#5b6b85" stroke-width="2">'; var u = 21, gb = '<g font-family="Arial,Helvetica,sans-serif" text-anchor="middle" fill="#334155">'; h = h.replace(/<g fill="none" stroke="#5b6b85" stroke-width="2">$/, ''); var q = ''; if (X.length > 2) X.slice(1).forEach(function (v, i) { if (v - X[i] >= 45) q += ukur(X[i], v, y0, false, u); }); q += ukur(B.x, B.x + B.w, y0 - (X.length > 2 ? 40 : 0), false, u + 3); if (Y.length > 2) Y.slice(1).forEach(function (v, i) { if (v - Y[i] >= 45) q += ukur(Y[i], v, x0, true, u); }); q += ukur(B.y, B.y + B.h, x0 - (Y.length > 2 ? 40 : 0), true, u + 3); h += gb + q.replace(/<path /g, '<path fill="none" stroke="#5b6b85" stroke-width="2" ') + '</g>'; }
    return h;
  };
  D.bingkai = function (l, o) { var B = D.batas(l.o, o && o.tanah), t = o && o.ukuran === false ? 24 : 110; return { x: B.x - t, y: B.y - t, w: B.w + t + 34, h: B.h + t + 34 }; };
  D.svg = function (l, o, atr) { var B = D.bingkai(l, o); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [B.x, B.y, B.w, B.h].join(' ') + '"' + (atr || '') + '><rect x="' + B.x + '" y="' + B.y + '" width="' + B.w + '" height="' + B.h + '" fill="#fff"/>' + D.isi(l, o) + '</svg>'; };
  /* contoh: tiap lantai ditulis ringkas dalam meter.  "Nama|x,y,l,p|warna" (warna luar/taman = tanpa dinding), "P x,y,arah,lebar,balikX,balikY[,jenis]", "J x,y,arah,lebar", "B x,y,arah,lebar", "perabot x,y,putar" */
  D.baca = function (t) { var id = 0; return t.trim().split('\n').map(function (b) { b = b.trim(); var m2, v; if (!b) return null; if (b.indexOf('|') > 0) { var p = b.split('|'); v = p[1].split(',').map(function (x) { return Math.round(+x * 100); }); return { i: ++id, j: 'r', n: p[0], x: v[0], y: v[1], w: v[2], h: v[3], c: D.WARNA[p[2]] || p[2] || '#fff', d: p[2] === 'luar' || p[2] === 'taman' ? 0 : 1 }; } m2 = /^(\S+) (.+)$/.exec(b); v = m2[2].split(','); var x = Math.round(+v[0] * 100), y = Math.round(+v[1] * 100); if (m2[1] === 'P') return { i: ++id, j: 'p', x: x, y: y, r: v[2] === 'v' ? 90 : 0, l: Math.round(+v[3] * 100), a: +v[4] || 0, b: +v[5] || 0, t: v[6] || 'satu' }; if (m2[1] === 'J') return { i: ++id, j: 'w', x: x, y: y, r: v[2] === 'v' ? 90 : 0, l: Math.round(+v[3] * 100) }; if (m2[1] === 'B') return { i: ++id, j: 'b', x: x, y: y, r: v[2] === 'v' ? 90 : 0, l: Math.round(+v[3] * 100) }; var F = D.PERABOT[m2[1]]; return { i: ++id, j: 'f', p: m2[1], x: x, y: y, w: v[3] ? Math.round(+v[3] * 100) : F[1], h: v[4] ? Math.round(+v[4] * 100) : F[2], r: +v[2] || 0 }; }).filter(Boolean); };
  D.CONTOH = [
    { id: '6x10', n: 'Rumah 6 × 10 m, 2 kamar tidur', t: [6, 10], k: 'Setara tipe 36: dua kamar 3 × 3 meter dan sisa tanah 1 meter di belakang untuk cahaya dan jemuran.', l: [`
Taman belakang|0,0,6,1|taman
Dapur|0,1,1.5,3|dapur
Kamar mandi|1.5,1,1.5,1.5|mandi
Ruang makan|1.5,2.5,1.5,1.5|makan
Kamar tidur 2|3,1,3,3|tidur
Ruang tamu|0,4,3,3|tamu
Kamar tidur utama|3,4,3,3|tidur
Teras|0,7,3,1.2|luar
Taman depan|0,8.2,3,1.8|taman
Parkir motor|3,7,3,3|luar
P 0.75,1,h,0.8,0,0
P 2.45,2.5,h,0.7,0,1
B 1.5,3.25,v,1.1
B 2.2,4,h,1.2
P 3,3.3,v,0.8,0,1
P 3,4.75,v,0.8,1,1
P 0.75,7,h,0.9,0,1
J 2.1,7,h,1
J 4.5,7,h,1.4
J 4.5,1,h,1.2
J 2.25,1,h,0.5
kasur2 4.93,5.95,90
lemari 5.05,4.36,0,1.5,0.55
kasur1 5.42,2.08,0
lemari 5.1,3.65,180,1.4,0.55
sofa3 0.45,5.2,270,1.7,0.75
mejatamu 1.35,5.2,90,0.9,0.5
tv 2.75,6.1,90,1.3,0.35
dapur 0.35,2.92,270,1.9,0.55
kloset 2.68,1.42,0,0.38,0.6
shower 1.88,1.38,0,0.6,0.6
motor 3.9,8.4,0
motor 5,8.4,0`] },
    { id: '6x12', n: 'Rumah 6 × 12 m, 3 kamar tidur', t: [6, 12], k: 'Tiga kamar di satu lantai. Kamar tengah menempel ke dinding tetangga, jadi siapkan jendela atap untuk cahayanya.', l: [`
Taman belakang|0,0,6,1|taman
Dapur|0,1,1.6,2.6|dapur
Kamar mandi|1.6,1,1.4,1.6|mandi
Lorong|1.6,2.6,1.4,1|putih
Kamar tidur 3|3,1,3,2.6|tidur
Ruang keluarga|0,3.6,3,2.7|keluarga
Kamar tidur 2|3,3.6,3,2.7|tidur
Ruang tamu|0,6.3,3,2.7|tamu
Kamar tidur utama|3,6.3,3,2.7|tidur
Teras|0,9,3,1.2|luar
Taman depan|0,10.2,3,1.8|taman
Parkir|3,9,3,3|luar
P 0.65,1,h,0.8,0,0
P 2.45,2.6,h,0.7,0,1
B 1.6,3.1,v,0.8
B 2.3,3.6,h,1.1
P 3,3.1,v,0.8,0,1
P 3,4.15,v,0.8,1,1
B 1.5,6.3,h,2
P 3,6.85,v,0.8,1,1
P 0.75,9,h,0.9,0,1
J 2.1,9,h,1
J 4.5,9,h,1.4
J 4.5,1,h,1.2
J 2.3,1,h,0.5
J 1.3,1,h,0.4
kasur2 4.93,8,90
lemari 5.05,6.65,0,1.5,0.5
kasur1 4.93,5.7,90
lemari 5.2,3.95,0,1.2,0.5
kasur1 5.42,2.08,0
meja 3.75,1.36,0,1.1,0.5
sofa3 0.45,4.95,270,1.8,0.75
tv 2.75,5.4,90,1.3,0.35
sofa1 0.5,7,270,0.8,0.8
sofa1 2.45,7.95,90,0.8,0.8
mejatamu 1.45,7.4,90,0.8,0.5
dapur 0.35,2.68,270,1.65,0.55
kloset 2.7,1.42,0,0.38,0.6
shower 1.95,1.36,0,0.55,0.55`] },
    { id: '5x12', n: 'Rumah 5 × 12 m, 2 kamar tidur', t: [5, 12], k: 'Untuk tanah sempit memanjang. Ruang tamu dan ruang keluarga menyambung supaya tidak terasa sesak.', l: [`
Taman belakang|0,0,5,1|taman
Dapur|0,1,3,2|dapur
Kamar mandi|3,1,2,2|mandi
Ruang keluarga|0,3,2.2,3|keluarga
Kamar tidur 2|2.2,3,2.8,3|tidur
Ruang tamu|0,6,2.2,3|tamu
Kamar tidur utama|2.2,6,2.8,3|tidur
Teras|0,9,2.2,1.2|luar
Taman depan|0,10.2,2.2,1.8|taman
Parkir|2.2,9,2.8,3|luar
P 0.65,1,h,0.8,0,0
P 3,2.45,v,0.7,0,1
B 1.1,3,h,1.5
P 2.2,3.6,v,0.8,1,1
B 1.1,6,h,1.6
P 2.2,6.6,v,0.8,1,1
P 0.7,9,h,0.9,0,1
J 1.68,9,h,0.6
J 3.6,9,h,1.4
J 2,1,h,0.9
J 4,1,h,0.5
kasur2 3.93,7.95,90
lemari 4.05,6.35,0,1.5,0.5
kasur1 3.93,5.35,90
lemari 4.2,3.35,0,1.3,0.5
sofa3 0.42,4.5,270,1.7,0.7
tv 1.96,5.2,90,1.1,0.3
sofa1 0.45,7.1,270,0.75,0.75
sofa1 1.72,7.7,90,0.75,0.75
dapur 2.05,1.36,0,1.7,0.55
kloset 4.6,1.42,0,0.38,0.6
bak 3.45,1.4,0,0.6,0.6`] },
    { id: '7x9', n: 'Rumah 7 × 9 m, 2 kamar tidur', t: [7, 9], k: 'Cocok untuk tanah yang tidak terlalu dalam. Ruang makan dan ruang tamu menyatu selebar 4 meter.', l: [`
Taman belakang|0,0,7,1|taman
Dapur|0,1,2.4,1.9|dapur
Kamar mandi|2.4,1,1.6,1.9|mandi
Kamar tidur 2|4,1,3,2.8|tidur
Ruang makan|0,2.9,4,1.6|makan
Ruang tamu|0,4.5,4,2.5|tamu
Kamar tidur utama|4,3.8,3,3.2|tidur
Teras|0,7,4,2|luar
Parkir|4,7,3,2|luar
P 0.6,1,h,0.8,0,0
B 1.2,2.9,h,1.5
P 3.25,2.9,h,0.7,0,1
P 4,3.36,v,0.8,0,1
B 2,4.5,h,3.2
P 4,5.05,v,0.8,1,1
P 0.8,7,h,0.9,0,1
J 2.7,7,h,1.6
J 5.5,7,h,1.4
J 5.5,1,h,1.2
J 3.2,1,h,0.5
J 1.7,1,h,0.8
kasur2 5.93,6.1,90
lemari 6.1,4.16,0,1.5,0.55
kasur1 6.42,2.08,0
lemari 5.55,3.44,180,0.95,0.55
makan4 1.6,3.68,90,0.95,1.2
sofa3 0.45,5.3,270,1.4,0.75
mejatamu 1.35,5.3,90,0.9,0.5
tv 3.75,6.25,90,1.2,0.35
dapur 1.65,1.35,0,1.3,0.55
kloset 3.65,1.42,0,0.38,0.6
shower 2.8,1.4,0,0.65,0.65`] },
    { id: '8x10', n: 'Rumah 8 × 10 m, 3 kamar tidur dan carport', t: [8, 10], k: 'Tiga kamar berjajar di sisi kiri, carport 4,2 meter di kanan depan, dan ruang keluarga di tengah.', l: [`
Taman belakang|0,0,8,1|taman
Kamar tidur 3|0,1,3,2.6|tidur
Kamar tidur 2|0,3.6,3,2.6|tidur
Kamar tidur utama|0,6.2,3,2.8|tidur
Taman depan|0,9,3,1|taman
Kamar mandi|3,1,2,1.6|mandi
Dapur|5,1,3,1.6|dapur
Ruang keluarga|3,2.6,5,3.2|keluarga
Ruang tamu|3,5.8,2.2,3.2|tamu
Teras|3,9,2.2,1|luar
Carport|5.2,5.8,2.8,4.2|luar
P 3,3.1,v,0.8,0,0
P 3,4.15,v,0.8,1,0
P 3,6.8,v,0.8,1,0
P 4.4,2.6,h,0.7,0,1
B 6.4,2.6,h,2.2
P 7.4,1,h,0.8,1,0
B 4.1,5.8,h,1.7
P 3.7,9,h,0.9,0,1
J 4.7,9,h,0.7
J 5.2,7.4,v,1.2
J 6.6,5.8,h,1.6
J 1.5,9,h,1.4
J 1.5,1,h,1.2
J 3.7,1,h,0.5
J 6.2,1,h,1
kasur2 1.07,7.9,270
lemari 1.1,6.55,0,1.5,0.5
kasur1 1.07,5.6,270
lemari 0.9,3.95,0,1.3,0.5
kasur1 0.57,2.08,0
meja 1.9,1.36,0,1.1,0.5
sofal 6.75,3.45,0,2.2,1.4
tv 6.7,5.5,180,1.6,0.35
makan4 4.1,4.4,0,1.1,1.3
sofa3 4.76,7.55,90,1.5,0.7
dapur 5.95,1.36,0,1.7,0.55
kloset 4.6,1.42,0,0.38,0.6
shower 3.4,1.42,0,0.65,0.65
mobil 6.6,7.95,0,1.7,4`] },
    { id: '10x12', n: 'Rumah 10 × 12 m, 3 kamar tidur, garasi, dan ruang kerja', t: [10, 12], k: 'Kamar utama punya kamar mandi sendiri. Garasi tersambung ke ruang tamu.', l: [`
Taman belakang|0,0,10,1.5|taman
Kamar tidur 2|0,1.5,3,3|tidur
Kamar tidur 3|0,4.5,3,3|tidur
Ruang kerja|0,7.5,3,2.5|kerja
Kamar mandi|3,1.5,1.6,2|mandi
Dapur|4.6,1.5,1.9,2|dapur
Ruang keluarga|3,3.5,3.5,4|keluarga
Ruang tamu|3,7.5,3.5,2.5|tamu
Kamar tidur utama|6.5,1.5,3.5,4|tidur
Kamar mandi utama|6.5,5.5,3.5,1.6|mandi
Garasi|6.5,7.1,3.5,4.9|putih
Taman depan|0,10,3,2|taman
Teras|3,10,3.5,1.2|luar
Halaman|3,11.2,3.5,0.8|taman
P 3,4,v,0.8,0,0
P 3,5.15,v,0.8,1,0
P 3,8.1,v,0.8,1,0
P 4.05,3.5,h,0.7,0,1
B 5.55,3.5,h,1.5
P 5.1,1.5,h,0.8,0,0
P 6.5,4.95,v,0.8,0,1
P 7.1,5.5,h,0.7,0,0
P 6.5,8.1,v,0.8,1,1
P 8.25,12,h,2.8,0,0,geser
B 4.75,7.5,h,2.4
P 3.9,10,h,0.9,0,1
J 5.45,10,h,1.4
J 1.5,10,h,1.4
J 1.5,1.5,h,1.2
J 8.25,1.5,h,1.8
J 6,1.5,h,0.6
J 3.8,1.5,h,0.5
J 10,6.3,v,0.6
J 0,6,v,1.2
kasur2 8.93,3.4,90
lemari 7.35,1.86,0,1.4,0.55
lemari 9.1,5.13,180,1.5,0.55
kasur1 0.57,2.58,0
lemari 2.1,1.86,0,1.3,0.5
kasur1 1.07,6.9,270
lemari 1,4.87,0,1.4,0.5
meja 1.5,9.6,180,1.3,0.6
sofal 4.25,4.8,0,2.2,1.4
tv 5.86,7.2,180,1.1,0.35
sofa3 5.4,9.55,180,1.7,0.75
mejatamu 5.4,8.8,0,0.9,0.5
dapur 6.1,2.55,90,1.6,0.55
kloset 4.25,1.95,0,0.38,0.6
shower 3.42,1.93,0,0.7,0.7
kloset 9.6,5.95,0,0.38,0.6
bak 9.3,6.7,0,0.9,0.6
wastafel 8.4,5.8,0
mobil 8.35,9.65,0`] },
    { id: '6x12-2-lantai', n: 'Rumah 2 lantai 6 × 12 m, 3 kamar tidur', t: [6, 12], k: 'Lantai bawah untuk berkumpul dan carport 5,5 meter, lantai atas untuk tiga kamar tidur.', l: [`
Taman belakang|0,0,6,1|taman
Dapur|0,1,3,2.4|dapur
Kamar mandi 1|3,1,1.5,1.8|mandi
Lorong|3,2.8,1.5,0.6|putih
Tangga|4.5,1,1.5,3.6|kayu
Ruang keluarga|0,3.4,4.5,3.1|keluarga
Mushola|4.5,4.6,1.5,1.9|kerja
Ruang tamu|0,6.5,3,2.5|tamu
Carport|3,6.5,3,5.5|luar
Teras|0,9,3,1.2|luar
Taman depan|0,10.2,3,1.8|taman
P 0.65,1,h,0.8,0,0
J 2,1,h,1
J 3.75,1,h,0.5
P 3.9,2.8,h,0.7,0,1
B 3.75,3.4,h,1.2
B 1.5,3.4,h,2
B 4.5,4.05,v,0.9
P 4.5,5.5,v,0.7,1,1
B 1.5,6.5,h,2
J 3.75,6.5,h,1
P 0.75,9,h,0.9,0,1
J 2.1,9,h,1
dapur 1.95,1.36,0,1.8,0.55
kulkas 2.6,2.2,90,0.55,0.55
kloset 3.35,1.42,0,0.38,0.6
shower 4.1,1.4,0,0.6,0.6
tangga 5.25,2.55,0,1.2,2.8
sofal 1.25,4.25,0,2.2,1.4
tv 1.3,6.2,180,1.4,0.35
makan4 3.55,5,0,1.1,1.3
sajadah 5.6,5.7,0
sofa3 0.45,7.33,270,1.5,0.7
mejatamu 1.35,7.33,90,0.8,0.5
mobil 4.5,9.2,0`, `
Kamar tidur 2|0,1,3,2.6|tidur
Kamar mandi 2|3,1,1.5,2.6|mandi
Tangga|4.5,1,1.5,3.6|kayu
Ruang santai|0,3.6,4.5,2.2|keluarga
Gudang|4.5,4.6,1.5,1.2|kayu
Kamar tidur utama|0,5.8,3.4,3.2|tidur
Kamar tidur 3|3.4,5.8,2.6,3.2|tidur
Balkon|0,9,3.4,1|luar
P 2.45,3.6,h,0.8,0,1
P 3.85,3.6,h,0.7,0,1
B 4.5,4.1,v,0.8
P 4.5,5.2,v,0.7,0,1
P 2.75,5.8,h,0.8,0,0
P 3.95,5.8,h,0.8,1,0
P 1.1,9,h,1.4,0,0,geser
J 2.7,9,h,1
J 4.7,9,h,1.4
J 1.4,1,h,1.4
J 3.75,1,h,0.5
kasur1 0.57,2.08,0
lemari 2.1,1.36,0,1.4,0.5
kloset 4.15,1.42,0,0.38,0.6
shower 3.45,1.45,0,0.7,0.7
wastafel 3.3,2.5,270
tangga 5.25,2.55,0,1.2,2.8
sofa3 1.2,4.06,0,1.8,0.75
tv 1.2,5.52,180,1.4,0.35
kasur2 1.07,7.3,270
lemari 0.95,6.13,0,1.4,0.5
kasur1 5.42,7.9,180
lemari 5.65,6.4,90,1,0.5`] },
    { id: 'kos-6-kamar', n: 'Kos 6 kamar, 8 × 13 m', t: [8, 13], k: 'Kamar 3,2 × 3 meter di kiri dan kanan lorong, dengan dapur dan dua kamar mandi bersama. Sisakan jarak dari batas tanah supaya setiap kamar punya jendela.', l: [`
Dapur bersama|0,0,3.2,3|dapur
Cuci dan jemur|3.2,0,1.6,3|luar
Kamar mandi 1|4.8,0,3.2,1.5|mandi
Kamar mandi 2|4.8,1.5,3.2,1.5|mandi
Kamar 1|0,3,3.2,3|tidur
Kamar 2|0,6,3.2,3|tidur
Kamar 3|0,9,3.2,3|tidur
Lorong|3.2,3,1.6,9|putih
Kamar 4|4.8,3,3.2,3|tidur
Kamar 5|4.8,6,3.2,3|tidur
Kamar 6|4.8,9,3.2,3|tidur
Teras|0,12,8,1|luar
P 3.2,2.4,v,0.8,0,0
P 4.8,0.6,v,0.7,1,1
P 4.8,2.1,v,0.7,1,1
B 4,3,h,1.2
P 3.2,3.6,v,0.8,1,0
P 3.2,6.6,v,0.8,1,0
P 3.2,9.6,v,0.8,1,0
P 4.8,3.6,v,0.8,1,1
P 4.8,6.6,v,0.8,1,1
P 4.8,9.6,v,0.8,1,1
P 4,12,h,1.2,0,1,dua
J 0,4.6,v,1.2
J 0,7.6,v,1.2
J 0,10.6,v,1.2
J 8,4.6,v,1.2
J 8,7.6,v,1.2
J 8,10.6,v,1.2
J 1.5,0,h,1.2
J 8,0.75,v,0.5
J 8,2.25,v,0.5
dapur 1.3,0.36,0,2.2,0.55
cuci 3.65,0.45,0
kloset 7.6,0.45,0,0.38,0.6
bak 6.5,0.45,0,0.7,0.6
kloset 7.6,1.95,0,0.38,0.6
bak 6.5,1.95,0,0.7,0.6
kasur1 1.07,5.4,270
lemari 1.2,3.36,0,1.2,0.5
kasur1 1.07,8.4,270
lemari 1.2,6.36,0,1.2,0.5
kasur1 1.07,11.4,270
lemari 1.2,9.36,0,1.2,0.5
kasur1 6.93,5.4,90
lemari 6.8,3.36,0,1.2,0.5
kasur1 6.93,8.4,90
lemari 6.8,6.36,0,1.2,0.5
kasur1 6.93,11.4,90
lemari 6.8,9.36,0,1.2,0.5`] },
    { id: 'kontrakan-3-pintu', n: 'Kontrakan 3 pintu, 9 × 10 m', t: [9, 10], k: 'Setiap petak 3 × 7 meter: ruang depan, kamar, dapur, dan kamar mandi sendiri.', l: ['Jemuran|0,0,9,1|taman\n' + [0, 3, 6].map(function (x, i) { function X(v) { return Math.round((x + v) * 100) / 100; } return 'Ruang depan ' + (i + 1) + '|' + x + ',5.2,3,2.8|tamu\nKamar ' + (i + 1) + '|' + x + ',2.6,3,2.6|tidur\nDapur|' + x + ',1,1.7,1.6|dapur\nKM|' + X(1.7) + ',1,1.3,1.6|mandi\nTeras|' + x + ',8,3,1.2|luar\nP ' + X(0.75) + ',8,h,0.9,0,1\nJ ' + X(2.1) + ',8,h,1\nP ' + X(2.45) + ',5.2,h,0.8,1,1\nP ' + X(1.1) + ',2.6,h,0.8,0,1\nP ' + X(1.7) + ',1.55,v,0.7,1,1\nJ ' + X(0.7) + ',1,h,0.7\nJ ' + X(2.35) + ',1,h,0.4\nkasur2 ' + X(1.07) + ',4.25,270,1.5,2\nsofa3 ' + X(0.45) + ',6.3,270,1.5,0.7\ndapur ' + X(0.35) + ',1.75,270,1.3,0.5\nkloset ' + X(2.65) + ',1.42,0,0.38,0.6'; }).join('\n') + '\nHalaman|0,9.2,9,0.8|taman'] }
  ];
})(typeof window !== 'undefined' ? window : globalThis);

/* Kalkulator bangunan lanjutan: plafon, paving, plester dan acian, pondasi batu kali, tanah urug, dan lampu ruangan. */
(function (w) {
  'use strict';
  var A = w.Alatku, f = A.fmt, rp = A.rp;
  function LG() { return w.innerWidth && w.innerWidth < 620 ? 340 : 620; } // di HP gambarnya dibuat sempit supaya tulisannya tetap terbaca
  function atas(x) { return Math.ceil(x - 1e-9); }
  function sak(kg) { return f(atas(kg / 50)) + ' sak 50 kg, atau ' + f(atas(kg / 40)) + ' sak 40 kg'; }
  function gambar(W, H, isi, ket) { return '<div class="kg-g"><svg class="kg-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + A.esc(ket) + '">' + isi + '</svg></div>'; }
  function tx(x, y, t, a, u) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (a || 'middle') + '" font-size="' + (u || 15) + '" fill="var(--ink)" stroke="none">' + A.esc(t) + '</text>'; }
  function gr(x1, y1, x2, y2, c, t, p) { return '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="' + c + '" stroke-width="' + t + '"' + (p ? ' stroke-dasharray="' + p + '"' : '') + '/>'; }

  // ---------- plafon ----------
  var PLF = { gypsum: [1.2, 2.4, 'Gypsum'], grc: [1.22, 2.44, 'GRC'], triplek: [1.22, 2.44, 'Triplek'] };
  A.kalk('kebutuhan-plafon', {
    isian: [
      { n: 'p', l: 'Panjang ruangan', v: 4, s: 'm' }, { n: 'l', l: 'Lebar ruangan', v: 3, s: 'm' },
      { n: 'j', t: 'pilih', l: 'Bahan plafon', v: 'gypsum', o: [['gypsum', 'Gypsum 120 × 240 cm'], ['grc', 'GRC atau kalsiboard 122 × 244 cm'], ['triplek', 'Triplek 122 × 244 cm'], ['pvc', 'PVC lebar 20 cm']] },
      { n: 'pp', t: 'pilih', l: 'Panjang satu lembar PVC', v: '4', o: [['3', '3 meter'], ['4', '4 meter'], ['6', '6 meter']], jika: 'j=pvc' },
      { n: 'k', l: 'Jarak rangka', v: 60, s: 'cm', cip: [40, 50, 60] }, { n: 'b', t: 'pilih', l: 'Panjang sebatang hollow', v: '4', o: [['4', '4 meter'], ['6', '6 meter']] },
      { n: 'c', l: 'Cadangan', v: 5, s: '%', cip: [0, 5, 10] }, { n: 'h', t: 'rp', l: 'Harga per lembar (boleh kosong)', v: '' }, { n: 'hh', t: 'rp', l: 'Harga hollow per batang (boleh kosong)', v: '' }
    ],
    hitung: function (v) {
      var P = Math.max(v.p, v.l), L = Math.min(v.p, v.l), c = 1 + (v.c || 0) / 100, S = P * L; if (!(S > 0)) return { galat: 'Isi panjang dan lebar ruangannya dulu.' }; if (!(v.k >= 20 && v.k <= 120)) return { galat: 'Jarak rangka diisi antara 20 dan 120 cm.' };
      var n1 = Math.max(0, atas(P * 100 / v.k) - 1), n2 = Math.max(1, atas(L / 1.2) - 1), kel = 2 * (P + L), m24 = n1 * L + kel, m44 = n2 * P, pj = +v.b, b24 = atas(m24 * c / pj), b44 = atas(m44 * c / pj), gt = n2 * Math.max(1, atas(P / 1.2) - 1), n, R = [], K = [], u = PLF[v.j];
      if (u) { n = atas(S * c / (u[0] * u[1])); K.push(u[2] + ' = ' + f(S, 2) + ' m² + cadangan ' + f(v.c || 0) + '% ÷ ' + f(u[0] * u[1], 2) + ' m² per lembar = ' + n + ' lembar'); } else { var lp = +v.pp, baris = atas(P / 0.2), isi = Math.floor(lp / L + 1e-9); n = isi >= 1 ? atas(baris / isi * c) : atas(baris * L / lp * c); K.push('Lajur PVC = ' + f(P, 2) + ' m ÷ 0,2 m = ' + baris + ' lajur sepanjang ' + f(L, 2) + ' m', isi >= 1 ? 'Satu lembar ' + lp + ' m menjadi ' + isi + ' lajur, jadi ' + baris + ' ÷ ' + isi + ' + cadangan = ' + n + ' lembar' : 'Ruangannya lebih lebar daripada lembarnya, jadi PVC disambung: ' + baris + ' × ' + f(L, 2) + ' ÷ ' + lp + ' + cadangan = ' + n + ' lembar'); }
      R.push(['Luas plafon', f(S, 2) + ' m²'], ['Hollow 4 × 4 (rangka utama)', b44 + ' batang, ' + f(m44, 1) + ' m'], ['Hollow 2 × 4 (rangka pembagi dan tepi)', b24 + ' batang, ' + f(m24, 1) + ' m'], ['Titik gantungan', gt + ' titik'], ['Lis keliling', f(kel, 1) + ' m']);
      if (v.j === 'gypsum' || v.j === 'grc') R.push(['Sekrup papan', 'sekitar ' + f(n * 25, 0) + ' buah'], ['Kompon sambungan', 'sekitar ' + f(atas(S * 0.35), 0) + ' kg']);
      if (v.h > 0 || v.hh > 0) { var bi = n * (v.h || 0) + (b24 + b44) * (v.hh || 0); R.push(['Perkiraan biaya papan dan rangka', rp(bi), 'tebal']); }
      K.push('Rangka utama membujur setiap 120 cm: ' + n2 + ' jalur × ' + f(P, 2) + ' m', 'Rangka pembagi melintang setiap ' + f(v.k) + ' cm: ' + n1 + ' jalur × ' + f(L, 2) + ' m, ditambah keliling ' + f(kel, 1) + ' m');
      var W = LG(), sk = Math.min((W - 24) / P, 260 / L), x0 = (W - P * sk) / 2, y0 = 14, G = '<rect x="' + x0.toFixed(1) + '" y="' + y0 + '" width="' + (P * sk).toFixed(1) + '" height="' + (L * sk).toFixed(1) + '" fill="var(--surface)" stroke="#c2410c" stroke-width="4"/>', i;
      if (n1 <= 80) for (i = 1; i <= n1; i++) { var x = x0 + i * v.k / 100 * sk; if (x < x0 + P * sk - 2) G += gr(x, y0, x, y0 + L * sk, '#c2410c', 2.2); } for (i = 1; i <= n2; i++) { var y = y0 + L * sk * i / (n2 + 1); G += gr(x0, y, x0 + P * sk, y, '#1d5fbf', 5); } var yb = y0 + L * sk + 28, xl = W < 400 ? 12 : W / 2 - 160; G += gr(xl, yb - 5, xl + 24, yb - 5, '#1d5fbf', 5) + tx(xl + 32, yb, 'utama 4 × 4', 'start') + gr(xl + 146, yb - 5, xl + 170, yb - 5, '#c2410c', 3) + tx(xl + 178, yb, 'pembagi 2 × 4', 'start');
      return { label: v.j === 'pvc' ? 'PVC yang perlu dibeli' : u[2] + ' yang perlu dibeli', utama: n + ' lembar', ket: 'Untuk plafon ' + f(v.p, 2) + ' × ' + f(v.l, 2) + ' m, termasuk cadangan ' + f(v.c || 0) + '%.', html: gambar(W, yb + 12, G, 'Denah rangka plafon dilihat dari bawah'), rinci: R, langkah: K, catatan: 'Jumlah sekrup dan kompon adalah perkiraan umum. Plafon bertingkat (drop ceiling) perlu rangka tambahan di sekeliling turunannya.' };
    }
  });

  // ---------- paving ----------
  var HX = Math.sqrt(3) / 2 * 0.202 * 0.202, PV = { bata: ['Bata 21 × 10,5 cm', 1 / (0.212 * 0.107)], hexa: ['Segi enam 20 cm', 1 / HX], cacing: ['Cacing atau zigzag', 39], ubin: ['Ubin 21 × 21 cm', 1 / (0.212 * 0.212)], sendiri: ['Ukuran sendiri', 0] };
  A.kalk('kebutuhan-paving', {
    isian: [
      { n: 'p', l: 'Panjang halaman', v: 8, s: 'm' }, { n: 'l', l: 'Lebar halaman', v: 5, s: 'm' },
      { n: 'j', t: 'pilih', l: 'Bentuk paving', v: 'bata', o: Object.keys(PV).map(function (k) { return [k, PV[k][0] + (PV[k][1] ? ' (' + f(Math.round(PV[k][1])) + ' per m²)' : '')]; }) },
      { n: 'a', l: 'Panjang paving', v: 20, s: 'cm', jika: 'j=sendiri' }, { n: 'b', l: 'Lebar paving', v: 10, s: 'cm', jika: 'j=sendiri' },
      { n: 't', t: 'pilih', l: 'Tebal paving', v: '6', o: [['6', '6 cm (jalan kaki dan motor)'], ['8', '8 cm (mobil)'], ['10', '10 cm (truk)']] }, { n: 's', l: 'Tebal alas abu batu atau pasir', v: 5, s: 'cm', cip: [4, 5, 7, 10] },
      { n: 'k', t: 'centang', l: 'Pakai kanstin di sekelilingnya', v: true }, { n: 'c', l: 'Cadangan pecah dan potongan', v: 5, s: '%', cip: [3, 5, 10] }, { n: 'h', t: 'rp', l: 'Harga per m² (boleh kosong)', v: '' }
    ],
    hitung: function (v) {
      var S = v.p * v.l, per = v.j === 'sendiri' ? 1e4 / ((v.a + 0.2) * (v.b + 0.2)) : PV[v.j][1]; if (!(S > 0)) return { galat: 'Isi panjang dan lebar halamannya dulu.' }; if (!(per > 0) || !isFinite(per)) return { galat: 'Isi ukuran pavingnya dulu.' };
      var n = atas(S * per * (1 + (v.c || 0) / 100)), al = S * (v.s || 0) / 100 * 1.2, kel = 2 * (v.p + v.l), brt = S * (+v.t) / 100 * 2200, R = [['Luas halaman', f(S, 2) + ' m²'], ['Isi per m²', 'sekitar ' + f(per, 0) + ' buah'], ['Abu batu atau pasir alas', f(al, 2) + ' m³'], ['Pasir pengisi celah', 'sekitar ' + f(S * 0.005, 2) + ' m³']]; if (v.k) R.push(['Kanstin panjang 40 cm', atas(kel / 0.4) + ' buah']); R.push(['Berat pavingnya', 'sekitar ' + f(brt / 1000, 1) + ' ton']); if (v.h > 0) R.push(['Perkiraan biaya paving', rp(S * (1 + (v.c || 0) / 100) * v.h), 'tebal']);
      return { label: 'Paving yang dibutuhkan', utama: f(n) + ' buah', ket: 'Untuk ' + f(S, 2) + ' m², termasuk cadangan ' + f(v.c || 0) + '%.', rinci: R, langkah: ['Luas = ' + f(v.p, 2) + ' × ' + f(v.l, 2) + ' = ' + f(S, 2) + ' m²', 'Paving = ' + f(S, 2) + ' × ' + f(per, 1) + ' + cadangan = ' + f(n) + ' buah', 'Alas = ' + f(S, 2) + ' × ' + f((v.s || 0) / 100, 3) + ' m × 1,2 (susut saat dipadatkan) = ' + f(al, 2) + ' m³'], catatan: 'Jumlah per m² sudah termasuk celah sekitar 2 mm. Ukuran tiap pabrik sedikit berbeda, jadi cocokkan dengan penjualnya.' };
    }
  });

  // ---------- plester dan acian ---------- SNI 2837:2008, plesteran tebal 15 mm per m²: semen (kg), pasir (m³)
  var PLS = { '2': [10.224, 0.020], '3': [7.776, 0.023], '4': [6.24, 0.024], '5': [5.184, 0.026], '6': [4.416, 0.027] };
  A.kalk('kebutuhan-plester', {
    isian: [
      { n: 'p', l: 'Panjang dinding', v: 10, s: 'm' }, { n: 't', l: 'Tinggi dinding', v: 3, s: 'm' }, { n: 'b', l: 'Luas pintu dan jendela', v: 3, s: 'm²' }, { n: 's', t: 'seg', l: 'Yang diplester', v: '2', o: [['1', 'Satu sisi'], ['2', 'Dua sisi']] },
      { n: 'm', t: 'seg', l: 'Bahan', v: 'biasa', o: [['biasa', 'Semen dan pasir'], ['instan', 'Mortar instan']] }, { n: 'c', t: 'pilih', l: 'Campuran semen dan pasir', v: '4', o: [['2', '1 : 2 (kamar mandi, kedap air)'], ['3', '1 : 3 (dinding luar dan lembap)'], ['4', '1 : 4 (umum)'], ['5', '1 : 5 (dinding dalam)'], ['6', '1 : 6']], jika: 'm=biasa' },
      { n: 'd', l: 'Tebal plester', v: 15, s: 'mm', cip: [10, 15, 20] }, { n: 'e', l: 'Satu sak plester instan untuk', v: 2.4, s: 'm² (tebal 10 mm)', b: 'Tertulis di kemasannya.', jika: 'm=instan' }, { n: 'a', t: 'centang', l: 'Diaci juga', v: true }, { n: 'g', l: 'Satu sak acian instan untuk', v: 20, s: 'm²', jika: 'm=instan' }
    ],
    hitung: function (v) {
      var S = (v.p * v.t - (v.b || 0)) * +v.s, R, K; if (!(S > 0) || !(v.d > 0)) return { galat: 'Isi ukuran dinding dan tebal plesternya dulu.' }; K = ['Luas = (' + f(v.p, 2) + ' × ' + f(v.t, 2) + ' - ' + f(v.b || 0, 2) + ') × ' + v.s + ' sisi = ' + f(S, 2) + ' m²'];
      if (v.m === 'instan') { if (!(v.e > 0) || (v.a && !(v.g > 0))) return { galat: 'Isi daya sebar mortar instannya dulu.' }; var n = atas(S * v.d / 10 / v.e), na = v.a ? atas(S / v.g) : 0; K.push('Plester = ' + f(S, 2) + ' × ' + f(v.d) + ' mm ÷ 10 mm ÷ ' + f(v.e, 2) + ' = ' + n + ' sak'); if (na) K.push('Acian = ' + f(S, 2) + ' ÷ ' + f(v.g, 1) + ' = ' + na + ' sak'); return { label: 'Mortar instan yang dibutuhkan', utama: n + ' sak plester' + (na ? ', ' + na + ' sak acian' : ''), ket: 'Untuk ' + f(S, 2) + ' m² dinding.', rinci: [['Luas yang dikerjakan', f(S, 2) + ' m²']], langkah: K, catatan: 'Plester instan tinggal ditambah air, tidak perlu pasir. Dinding yang tidak rata menghabiskan lebih banyak.' }; }
      var q = PLS[v.c], sm = S * q[0] * v.d / 15, ps = S * q[1] * v.d / 15, ac = v.a ? S * 3.25 : 0; R = [['Semen untuk plester', f(sm, 1) + ' kg'], ['Pasir pasang', f(ps, 2) + ' m³']]; if (ac) R.push(['Semen untuk acian', f(ac, 1) + ' kg']); R.push(['Luas yang dikerjakan', f(S, 2) + ' m²']);
      K.push('Semen plester = ' + f(S, 2) + ' × ' + f(q[0] * v.d / 15, 2) + ' kg = ' + f(sm, 1) + ' kg', 'Pasir = ' + f(S, 2) + ' × ' + f(q[1] * v.d / 15, 4) + ' m³ = ' + f(ps, 2) + ' m³'); if (ac) K.push('Acian = ' + f(S, 2) + ' × 3,25 kg = ' + f(ac, 1) + ' kg semen');
      return { label: 'Semen yang dibutuhkan', utama: f(atas((sm + ac) / 50)) + ' sak', ket: 'Sak 50 kg. Kalau memakai sak 40 kg, belilah ' + f(atas((sm + ac) / 40)) + ' sak.', rinci: R, langkah: K, tabel: { judul: 'Bahan per 1 m² plester tebal 15 mm (SNI 2837:2008)', kepala: ['Campuran', 'Semen', 'Pasir'], kanan: [1, 2], baris: Object.keys(PLS).map(function (k) { return { sel: ['1 : ' + k, f(PLS[k][0], 2) + ' kg', f(PLS[k][1], 3) + ' m³'], aktif: k === v.c }; }) } };
    }
  });

  // ---------- pondasi batu kali ---------- SNI 2836:2008 per m³ pasangan: batu belah 1,2 m³, semen (kg), pasir (m³)
  var PDS = { '3': [202, 0.485], '4': [163, 0.52], '5': [136, 0.544], '6': [117, 0.561] };
  A.kalk('kebutuhan-pondasi', {
    isian: [
      { n: 'p', l: 'Panjang semua pondasi', v: 36, s: 'm', b: 'Jumlahkan semua dinding yang memakai pondasi.' }, { n: 'a', l: 'Lebar atas', v: 30, s: 'cm' }, { n: 'b', l: 'Lebar bawah', v: 60, s: 'cm' }, { n: 't', l: 'Tinggi', v: 70, s: 'cm' },
      { n: 'c', t: 'pilih', l: 'Campuran semen dan pasir', v: '5', o: [['3', '1 : 3'], ['4', '1 : 4'], ['5', '1 : 5 (umum)'], ['6', '1 : 6']] }, { n: 'k', l: 'Tebal batu kosong di bawahnya', v: 15, s: 'cm', cip: [0, 15, 20] }, { n: 's', l: 'Tebal pasir urug', v: 5, s: 'cm', cip: [0, 5, 10] }
    ],
    hitung: function (v) {
      var L = v.p, a = v.a / 100, b = v.b / 100, t = v.t / 100, k = (v.k || 0) / 100, s = (v.s || 0) / 100; if (!(L > 0 && a > 0 && b > 0 && t > 0)) return { galat: 'Isi panjang, lebar, dan tinggi pondasinya dulu.' }; if (b < a) return { galat: 'Lebar bawah biasanya lebih besar daripada lebar atas. Periksa lagi.' };
      var V = (a + b) / 2 * t * L, q = PDS[v.c], lk = b + 0.2, Vk = lk * k * L, Vs = lk * s * L, gl = (b + 0.4) * (t + k + s) * L, sm = V * q[0], ps = V * q[1], bt = V * 1.2 + Vk * 1.2, pu = Vs * 1.2 + Vk * 0.432, R = [['Batu kali atau batu belah', f(bt, 2) + ' m³', 'tebal'], ['Semen', sak(sm), 'tebal'], ['Pasir pasang', f(ps, 2) + ' m³', 'tebal'], ['Pasir urug', f(pu, 2) + ' m³'], ['Galian tanah', 'sekitar ' + f(gl, 1) + ' m³']];
      var W = LG(), sk = Math.min((W < 400 ? 140 : 300) / (b + 0.2), 250 / (t + k + s)), cx = W < 400 ? 78 : 230, y0 = 16, h = t * sk, hk = k * sk, hs = s * sk, G = '<path d="M' + (cx - a * sk / 2).toFixed(1) + ' ' + y0 + 'H' + (cx + a * sk / 2).toFixed(1) + 'L' + (cx + b * sk / 2).toFixed(1) + ' ' + (y0 + h).toFixed(1) + 'H' + (cx - b * sk / 2).toFixed(1) + 'Z" fill="#8a8f98" stroke="var(--ink)" stroke-width="2"/>'; if (hk) G += '<rect x="' + (cx - lk * sk / 2).toFixed(1) + '" y="' + (y0 + h).toFixed(1) + '" width="' + (lk * sk).toFixed(1) + '" height="' + hk.toFixed(1) + '" fill="#b9a58b" stroke="var(--ink)" stroke-width="1.5"/>'; if (hs) G += '<rect x="' + (cx - lk * sk / 2).toFixed(1) + '" y="' + (y0 + h + hk).toFixed(1) + '" width="' + (lk * sk).toFixed(1) + '" height="' + hs.toFixed(1) + '" fill="#f0d58a" stroke="var(--ink)" stroke-width="1.5"/>';
      var xr = cx + lk * sk / 2 + 12, yk = y0 + h + hk / 2 + 5, ys = Math.max(hk ? yk + 20 : 0, y0 + h + hk + hs / 2 + 5); G += tx(xr, y0 + h / 2, 'pasangan batu, ' + f(v.t) + ' cm', 'start') + tx(xr, y0 + 14, 'lebar atas ' + f(v.a) + ' cm', 'start') + tx(xr, y0 + h - 10, 'lebar bawah ' + f(v.b) + ' cm', 'start'); if (hk) G += tx(xr, yk + 8, 'batu kosong, ' + f(v.k) + ' cm', 'start'); if (hs) G += tx(xr, ys + 8, 'pasir urug, ' + f(v.s) + ' cm', 'start');
      return { label: 'Volume pondasi', utama: f(V, 2) + ' m³', ket: 'Sepanjang ' + f(L, 1) + ' m, campuran 1 : ' + v.c + '.', html: gambar(W, y0 + h + hk + hs + 30, G, 'Potongan melintang pondasi batu kali'), rinci: R, langkah: ['Volume = (' + f(a, 2) + ' + ' + f(b, 2) + ') ÷ 2 × ' + f(t, 2) + ' × ' + f(L, 1) + ' = ' + f(V, 2) + ' m³', 'Semen = ' + f(V, 2) + ' × ' + q[0] + ' kg = ' + f(sm, 0) + ' kg', 'Pasir pasang = ' + f(V, 2) + ' × ' + f(q[1], 3) + ' = ' + f(ps, 2) + ' m³', 'Batu = ' + f(V, 2) + ' × 1,2' + (Vk ? ' + batu kosong ' + f(Vk, 2) + ' × 1,2' : '') + ' = ' + f(bt, 2) + ' m³'], catatan: 'Ukuran pondasi mengikuti jenis tanah dan jumlah lantai. Untuk tanah lunak atau rumah bertingkat, minta hitungan ahli konstruksi.' };
    }
  });

  // ---------- tanah urug ----------
  A.kalk('urugan-tanah', {
    isian: [
      { n: 'p', l: 'Panjang lahan', v: 15, s: 'm' }, { n: 'l', l: 'Lebar lahan', v: 10, s: 'm' }, { n: 't', l: 'Tinggi urugan setelah padat', v: 50, s: 'cm' }, { n: 'c', l: 'Tambahan karena menyusut saat dipadatkan', v: 20, s: '%', cip: [10, 20, 30], b: 'Pasir sekitar 10%, tanah merah dan sirtu sekitar 20 sampai 30%.' },
      { n: 'k', t: 'pilih', l: 'Angkutan', v: '7', o: [['1', 'Pikap, sekitar 1 m³'], ['4', 'Truk engkel, sekitar 4 m³'], ['7', 'Truk diesel, sekitar 7 m³'], ['12', 'Truk besar, sekitar 12 m³'], ['20', 'Tronton, sekitar 20 m³'], ['x', 'Isi sendiri']] }, { n: 'x', l: 'Isi bak', v: 5, s: 'm³', jika: 'k=x' }, { n: 'h', t: 'rp', l: 'Harga per rit (boleh kosong)', v: '' }
    ],
    hitung: function (v) {
      var V = v.p * v.l * v.t / 100, k = v.k === 'x' ? v.x : +v.k; if (!(V > 0)) return { galat: 'Isi panjang, lebar, dan tinggi urugannya dulu.' }; if (!(k > 0)) return { galat: 'Isi kapasitas baknya dulu.' }; var g = V * (1 + (v.c || 0) / 100), n = atas(g / k), R = [['Volume setelah padat', f(V, 2) + ' m³'], ['Volume yang dibeli', f(g, 2) + ' m³', 'tebal'], ['Isi satu rit', f(k, 1) + ' m³']]; if (v.h > 0) R.push(['Perkiraan biaya', rp(n * v.h), 'tebal'], ['Biaya per m³ padat', rp(n * v.h / V)]);
      return { label: 'Tanah yang harus didatangkan', utama: n + ' rit', ket: f(g, 2) + ' m³ tanah gembur untuk lahan ' + f(v.p * v.l, 1) + ' m².', rinci: R, langkah: ['Volume padat = ' + f(v.p, 2) + ' × ' + f(v.l, 2) + ' × ' + f(v.t / 100, 2) + ' = ' + f(V, 2) + ' m³', 'Tanah gembur = ' + f(V, 2) + ' + ' + f(v.c || 0) + '% = ' + f(g, 2) + ' m³', 'Rit = ' + f(g, 2) + ' ÷ ' + f(k, 1) + ' = ' + n], catatan: 'Isi bak berbeda di tiap daerah. Ukur panjang, lebar, dan tinggi baknya sebelum menyepakati harga per rit.' };
    }
  });

  // ---------- lampu ruangan ----------
  var LUX = [['teras', 'Teras', 60], ['garasi', 'Garasi', 60], ['tidur', 'Kamar tidur', 120], ['tamu', 'Ruang tamu atau keluarga', 150], ['makan', 'Ruang makan', 150], ['dapur', 'Dapur', 250], ['mandi', 'Kamar mandi', 250], ['kerja', 'Ruang belajar atau kerja', 250], ['kelas', 'Ruang kelas', 250], ['masjid', 'Masjid atau musala', 200], ['kantor', 'Kantor', 350], ['toko', 'Toko', 300]];
  A.kalk('kebutuhan-lampu', {
    isian: [
      { n: 'p', l: 'Panjang ruangan', v: 4, s: 'm' }, { n: 'l', l: 'Lebar ruangan', v: 3, s: 'm' }, { n: 'r', t: 'pilih', l: 'Ruangan', v: 'tamu', o: LUX.map(function (x) { return [x[0], x[1] + ' (' + x[2] + ' lux)']; }) }, { n: 'w', l: 'Watt satu lampu LED', v: 9, s: 'watt', cip: [5, 7, 9, 12, 15, 18] },
      { n: 'm', l: 'Lumen per watt', v: 100, s: 'lm/W', b: 'Lihat angka lumen di kardus, lalu bagi dengan wattnya. LED umumnya 80 sampai 120.' }, { n: 'd', t: 'pilih', l: 'Warna dinding', v: '0.6', o: [['0.6', 'Terang (putih, krem)'], ['0.5', 'Sedang'], ['0.4', 'Gelap']] }
    ],
    hitung: function (v) {
      var S = v.p * v.l, x = LUX.filter(function (q) { return q[0] === v.r; })[0]; if (!(S > 0) || !(v.w > 0) || !(v.m > 0)) return { galat: 'Isi ukuran ruangan, watt, dan lumennya dulu.' }; var kp = +v.d, lm = S * x[2] / (kp * 0.8), n = atas(lm / (v.w * v.m)), dp = n * v.w * v.m * kp * 0.8 / S;
      return { label: 'Lampu yang dibutuhkan', utama: n + ' lampu ' + f(v.w) + ' watt', ket: x[1] + ' ' + f(S, 1) + ' m², terangnya menjadi sekitar ' + f(dp, 0) + ' lux.', rinci: [['Cahaya yang dibutuhkan', f(lm, 0) + ' lumen'], ['Jumlah daya', f(n * v.w) + ' watt'], ['Anjuran terang', x[2] + ' lux']], tabel: { judul: 'Kalau memakai watt lain', kepala: ['Lampu LED', 'Jumlah', 'Jumlah daya'], kanan: [1, 2], baris: [5, 7, 9, 12, 15, 18, 24].map(function (w) { var j = atas(lm / (w * v.m)); return { sel: [w + ' watt', j + ' lampu', f(j * w) + ' watt'], aktif: w === v.w }; }) }, langkah: ['Lumen = luas × lux ÷ (kegunaan ' + f(kp, 1) + ' × penyusutan 0,8)', '= ' + f(S, 2) + ' × ' + x[2] + ' ÷ ' + f(kp * 0.8, 2) + ' = ' + f(lm, 0) + ' lumen', 'Jumlah = ' + f(lm, 0) + ' ÷ (' + f(v.w) + ' × ' + f(v.m) + ') = ' + n + ' lampu'], catatan: 'Beberapa lampu kecil yang tersebar lebih rata terangnya daripada satu lampu besar di tengah.' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

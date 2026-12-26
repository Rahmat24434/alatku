/* Kalkulator dapur, tani, dan rumah: takaran bahan, skala resep, berat sapi, panen padi, jarak tanam, tetesan infus, panel surya, lama aki, dan kain gorden. */
(function (w) {
  'use strict';
  var A = w.Alatku, f = A.fmt, rp = A.rp;

  // ---------- takaran bahan kue dan masakan: gram dalam satu cup (240 ml), diratakan ----------
  var BAHAN = A.BAHAN = [['Tepung terigu', 125], ['Tepung tapioka (kanji)', 128], ['Tepung maizena', 128], ['Tepung beras', 158], ['Tepung ketan', 130], ['Gula pasir', 200], ['Gula halus', 120], ['Gula merah sisir', 200], ['Garam halus', 288], ['Mentega atau margarin', 227], ['Minyak goreng', 218], ['Air', 240], ['Susu cair', 245], ['Susu bubuk', 128], ['Susu kental manis', 306], ['Santan', 230], ['Cokelat bubuk', 86], ['Baking powder', 221], ['Baking soda', 221], ['Ragi instan', 149], ['Madu', 340], ['Kecap manis', 320], ['Saus tomat', 272], ['Mayones', 220], ['Beras', 185], ['Oat', 81], ['Keju parut', 113], ['Kelapa parut', 85], ['Kopi bubuk', 85], ['Kacang tanah', 146], ['Merica atau ketumbar bubuk', 110], ['Selai kacang', 258]];
  var TAK = { sdt: ['sendok teh', 5], sdm: ['sendok makan', 15], sdmm: ['sendok makan munjung', 25], cup: ['cup', 240], gelas: ['gelas belimbing', 200], ml: ['ml', 1], l: ['liter', 1000] }, BRT = { g: ['gram', 1], ons: ['ons', 100], kg: ['kg', 1000] };
  // 2,53 -> "2½": pembulatan ke seperempat supaya gampang ditakar
  function takar(n) { if (n >= 20) return f(n, 0); var q = Math.round(n * 4) / 4, b = Math.floor(q), p = q - b; if (!q) return f(n, 2); return (Math.abs(q - n) / n > 0.02 ? 'sekitar ' : '') + (b || !p ? b : '') + ({ 0.25: '¼', 0.5: '½', 0.75: '¾' }[p] || ''); }
  A.takar = takar;
  A.kalk('konversi-takaran', {
    isian: [{ n: 'j', l: 'Jumlah', v: 1 }, { n: 's', t: 'pilih', l: 'Takaran', v: 'sdm', o: [['sdt', 'Sendok teh (sdt)'], ['sdm', 'Sendok makan (sdm), rata'], ['sdmm', 'Sendok makan munjung'], ['cup', 'Cup (240 ml)'], ['gelas', 'Gelas belimbing (200 ml)'], ['ml', 'Mililiter (ml)'], ['l', 'Liter'], ['g', 'Gram'], ['ons', 'Ons'], ['kg', 'Kilogram']] }, { n: 'b', t: 'pilih', l: 'Bahan', v: 'Gula pasir', o: BAHAN.map(function (b) { return b[0]; }) }],
    hitung: function (v) {
      if (!(v.j > 0)) return { galat: 'Isi jumlahnya dengan angka lebih dari 0.' }; var b = BAHAN.filter(function (x) { return x[0] === v.b; })[0], d = b[1] / 240, brt = BRT[v.s], g = brt ? v.j * brt[1] : v.j * TAK[v.s][1] * d, ml = g / d, asal = (brt || TAK[v.s])[0], n = v.b.toLowerCase();
      return { label: f(v.j, 2) + ' ' + asal + ' ' + n, utama: brt ? takar(ml / 15) + ' sendok makan' : f(g, g < 100 ? 1 : 0) + ' gram', ket: brt ? 'Atau ' + takar(ml / 5) + ' sendok teh, diratakan.' : 'Sama dengan ' + f(ml, ml < 10 ? 1 : 0) + ' ml.', rinci: [['Gram', f(g, g < 100 ? 1 : 0) + ' gram'], ['Sendok teh (5 ml)', takar(ml / 5) + ' sdt'], ['Sendok makan (15 ml)', takar(ml / 15) + ' sdm'], ['Cup (240 ml)', takar(ml / 240) + ' cup'], ['Gelas belimbing (200 ml)', takar(ml / 200) + ' gelas'], ['Mililiter', f(ml, ml < 10 ? 1 : 0) + ' ml']], catatan: 'Sendoknya diratakan, tidak munjung. Untuk kue, timbangan tetap paling tepat karena kepadatan bahan bisa berbeda.' };
    }
  });

  // ---------- mengalikan resep ----------
  var PEC = { '¼': 0.25, '½': 0.5, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125 };
  function luas(b, a, c) { return b === 'bulat' ? Math.PI * a * a / 4 : b === 'persegi' ? a * a : a * c; }
  A.skalaBaris = function (s, k) { // angka takaran di awal baris atau setelah nama bahan dikalikan k; suhu, menit, dan ukuran cm dibiarkan
    return s.replace(/(\d+(?:[.,]\d+)?)?\s?([¼½¾⅓⅔⅛])|(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+)|\d+(?:[.,]\d+)*/g, function (m, a, p, c, d, e2, g1, g2, i, semua) {
      var sesudah = semua.slice(i + m.length), sebelum = semua.slice(0, i); if (/^\s*(°|derajat|menit|jam|detik|cm|mm|x\s*\d|%)/i.test(sesudah) || /[a-z]$/i.test(sebelum)) return m; var n = p ? (a ? A.angka(a) : 0) + PEC[p] : c ? +c + d / e2 : g1 ? g1 / g2 : A.angka(m); if (!(n >= 0)) return m; n *= k; var st = (/^\s*([a-z]+)/i.exec(sesudah) || [])[1] || '', kasar = /^(g|gr|gram|ml|cc)$/i.test(st);
      if (kasar) return f(n >= 50 ? Math.round(n / 5) * 5 : n >= 10 ? Math.round(n) : n, 1) + (/^\s/.test(sesudah) || !sesudah ? '' : ''); if (/^(kg|kilo|liter|l|ons)$/i.test(st)) return f(n, 2); var q = Math.round(n * 4) / 4; if (!q) return f(n, 2); var bl = Math.floor(q), pc = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[q - bl] || ''; return (bl || !pc ? f(bl, 0) : '') + pc;
    });
  };
  A.kalk('skala-resep', {
    isian: [
      { n: 'm', t: 'seg', l: 'Sesuaikan menurut', v: 'porsi', o: [['porsi', 'Jumlah porsi'], ['loyang', 'Ukuran loyang']] },
      { n: 'p1', l: 'Resep asli untuk', v: 4, s: 'porsi', jika: 'm=porsi' }, { n: 'p2', l: 'Mau dibuat', v: 10, s: 'porsi', jika: 'm=porsi' },
      { n: 'b1', t: 'pilih', l: 'Loyang di resep', v: 'bulat', o: [['bulat', 'Bulat'], ['persegi', 'Persegi'], ['panjang', 'Persegi panjang']], jika: 'm=loyang' }, { n: 'a1', l: 'Diameter, sisi, atau panjangnya', v: 20, s: 'cm', jika: 'm=loyang' }, { n: 'c1', l: 'Lebarnya', v: 10, s: 'cm', jika: 'm=loyang&b1=panjang' },
      { n: 'b2', t: 'pilih', l: 'Loyang yang kamu punya', v: 'bulat', o: [['bulat', 'Bulat'], ['persegi', 'Persegi'], ['panjang', 'Persegi panjang']], jika: 'm=loyang' }, { n: 'a2', l: 'Diameter, sisi, atau panjangnya', v: 24, s: 'cm', jika: 'm=loyang' }, { n: 'c2', l: 'Lebarnya', v: 10, s: 'cm', jika: 'm=loyang&b2=panjang' },
      { n: 't', t: 'area', rows: 7, l: 'Bahan-bahannya', v: '250 g tepung terigu\n150 g gula pasir\n4 butir telur\n100 ml susu cair\n1 sdt baking powder\n½ sdt garam', b: 'Satu bahan per baris, tempel langsung dari resep.' }
    ],
    hitung: function (v) {
      var k; if (v.m === 'porsi') { if (!(v.p1 > 0) || !(v.p2 > 0)) return { galat: 'Isi jumlah porsi keduanya.' }; k = v.p2 / v.p1; } else { var l1 = luas(v.b1, v.a1, v.c1), l2 = luas(v.b2, v.a2, v.c2); if (!(l1 > 0) || !(l2 > 0)) return { galat: 'Isi ukuran kedua loyangnya.' }; k = l2 / l1; }
      var B = String(v.t || '').split('\n').filter(function (x) { return x.trim(); }), T = B.map(function (x) { return [x.trim(), A.skalaBaris(x.trim(), k)]; });
      return { label: 'Kalikan semua bahan dengan', utama: f(k, 2) + ' kali', chip: ['info', k > 1.02 ? 'Resepnya diperbesar' : k < 0.98 ? 'Resepnya diperkecil' : 'Hampir sama'], ket: v.m === 'loyang' ? 'Luas loyang di resep ' + f(l1, 0) + ' cm², loyangmu ' + f(l2, 0) + ' cm².' : 'Dari ' + f(v.p1, 1) + ' menjadi ' + f(v.p2, 1) + ' porsi.', tabel: T.length ? { judul: 'Bahan yang disesuaikan', kepala: ['Resep asli', 'Menjadi'], baris: T } : null, catatan: 'Suhu oven biasanya tetap. Kalau adonannya lebih tebal atau loyangnya lebih besar, waktu panggangnya bertambah, jadi periksa dengan tusuk gigi. Baking powder, garam, dan bumbu tajam boleh ditambah sedikit demi sedikit.' };
    }
  });

  // ---------- berat sapi dan kambing dari lingkar dada ----------
  A.kalk('kalkulator-berat-sapi', {
    isian: [{ n: 'j', t: 'seg', l: 'Ternak', v: 'sapi', o: [['sapi', 'Sapi'], ['kambing', 'Kambing atau domba']] }, { n: 'd', l: 'Lingkar dada', v: 165, s: 'cm', b: 'Ukur melingkar tepat di belakang kaki depan.' }, { n: 'p', l: 'Panjang badan', v: 140, s: 'cm', b: 'Dari tonjolan bahu sampai tulang duduk. Boleh dikosongkan.' }, { n: 'h', t: 'rp', l: 'Harga per kg berat hidup', v: 55000, b: 'Boleh dikosongkan.' }, { n: 'k', l: 'Persentase karkas', v: 50, s: '%', b: 'Sapi umumnya 47 sampai 55%, kambing 40 sampai 48%.' }],
    hitung: function (v) {
      if (!(v.d >= 30 && v.d <= 320)) return { galat: 'Isi lingkar dada dalam cm, misalnya 165.' }; var s = v.j === 'sapi', W = v.p > 0 ? v.d * v.d * v.p / 10815.15 : null, S = Math.pow(v.d + 22, 2) / 100, D = Math.pow(v.d + 18, 2) / 100, L = v.p > 0 ? v.d * v.d * v.p / 10840 : null, R = [];
      if (s) { if (W) R.push(['Rumus Winter (pakai panjang badan)', f(W, 0) + ' kg']); R.push(['Rumus Schoorl', f(S, 0) + ' kg'], ['Rumus Denmark', f(D, 0) + ' kg']); } else { if (!W) return { galat: 'Untuk kambing, isi juga panjang badannya.' }; R.push(['Rumus Winter', f(W, 0) + ' kg']); }
      var b = s ? (W || (S + D) / 2) : W, dg = b * (v.k > 0 && v.k < 80 ? v.k : 50) / 100; R.push(['Perkiraan karkas', f(dg, 0) + ' kg'], ['Perkiraan daging tanpa tulang', f(dg * (s ? 0.75 : 0.7), 0) + ' kg']); if (v.h > 0) R.push(['Perkiraan harga', rp(Math.round(b * v.h / 1e4) * 1e4), 'tebal']);
      return { label: 'Perkiraan berat ' + (s ? 'sapi' : 'kambing'), utama: f(b, 0) + ' kg', ket: 'Bisa meleset sekitar 10%, jadi kisarannya ' + f(b * 0.9, 0) + ' sampai ' + f(b * 1.1, 0) + ' kg.', rinci: R, langkah: W ? ['Rumus Winter: lingkar dada² × panjang badan ÷ 10.815', f(v.d, 1) + '² × ' + f(v.p, 1) + ' ÷ 10.815 = ' + f(W, 1) + ' kg'] : ['Rumus Schoorl: (lingkar dada + 22)² ÷ 100', '(' + f(v.d, 1) + ' + 22)² ÷ 100 = ' + f(S, 1) + ' kg'], catatan: 'Ukur saat ternak berdiri tegak di tempat rata. Untuk jual beli, timbangan tetap yang paling adil.' };
    }
  });

  // ---------- hasil panen padi dari ubinan ----------
  A.kalk('kalkulator-panen-padi', {
    isian: [{ n: 'u', l: 'Berat gabah ubinan', v: 3.8, s: 'kg', b: 'Gabah dari petak contoh 2,5 × 2,5 m.' }, { n: 'pj', l: 'Panjang petak contoh', v: 2.5, s: 'm' }, { n: 'lb', l: 'Lebar petak contoh', v: 2.5, s: 'm' }, { n: 'l', l: 'Luas sawah', v: 1500, s: 'm²', cip: [[1000, '1.000 m²'], [7000, '1 bahu'], [10000, '1 hektare']] }, { n: 'a', l: 'Kadar air gabah saat panen', v: 24, s: '%' }, { n: 'h', t: 'rp', l: 'Harga gabah kering panen per kg', v: 6500 }],
    hitung: function (v) {
      var lp = v.pj * v.lb; if (!(v.u > 0) || !(lp > 0) || !(v.l > 0)) return { galat: 'Isi berat ubinan, ukuran petak, dan luas sawahnya.' }; var ha = v.u / lp * 10000, gkp = v.u / lp * v.l, a = v.a > 0 && v.a < 60 ? v.a : 25, gkg = gkp * (100 - a) / 86, br = gkg * 0.6402;
      return { label: 'Perkiraan panen sawahmu', utama: f(gkp, 0) + ' kg gabah', ket: 'Setara ' + f(ha / 1000, 2) + ' ton per hektare, gabah kering panen.', rinci: [['Gabah kering panen (GKP)', f(gkp, 0) + ' kg'], ['Gabah kering giling (GKG), kadar air 14%', f(gkg, 0) + ' kg'], ['Perkiraan beras', f(br, 0) + ' kg'], ['Nilai gabah kering panen', v.h > 0 ? rp(gkp * v.h) : '-', 'tebal']], langkah: ['Panen per hektare = berat ubinan ÷ luas petak × 10.000', f(v.u, 2) + ' ÷ ' + f(lp, 2) + ' × 10.000 = ' + f(ha, 0) + ' kg per hektare', 'Untuk ' + f(v.l, 0) + ' m²: ' + f(gkp, 0) + ' kg'], catatan: 'Ambil dua atau tiga petak contoh di tempat berbeda, lalu isi rata-ratanya. Beras dihitung dengan rendemen 64,02% dari gabah kering giling.' };
    }
  });

  // ---------- jumlah tanaman dari jarak tanam ----------
  A.kalk('jarak-tanam', {
    isian: [{ n: 'l', l: 'Luas lahan', v: 10000, s: 'm²', cip: [[10000, '1 hektare'], [100, '1 are'], [1000, '1.000 m²']] }, { n: 'a', l: 'Jarak antartanaman', v: 9, s: 'm' }, { n: 'b', l: 'Jarak antarbaris', v: 9, s: 'm', jika: 'p=petak' }, { n: 'p', t: 'seg', l: 'Pola tanam', v: 'segitiga', o: [['petak', 'Segi empat'], ['segitiga', 'Segitiga sama sisi']] }, { n: 'c', l: 'Cadangan untuk sulaman', v: 5, s: '%' }],
    hitung: function (v) {
      if (!(v.l > 0) || !(v.a > 0) || (v.p === 'petak' && !(v.b > 0))) return { galat: 'Isi luas lahan dan jarak tanamnya.' }; var br = v.p === 'petak' ? v.b : v.a * Math.sqrt(3) / 2, n = v.l / (v.a * br), c = v.c > 0 ? v.c : 0;
      return { label: 'Jumlah tanaman', utama: f(Math.floor(n + 1e-9), 0) + ' batang', ket: 'Bibit yang disiapkan ' + f(Math.ceil(n * (1 + c / 100)), 0) + ' batang, termasuk sulaman ' + f(c, 1) + '%.', rinci: [['Per hektare', f(10000 / (v.a * br), 0) + ' batang'], ['Luas satu tanaman', f(v.a * br, 2) + ' m²'], ['Jarak antarbaris', f(br, 2) + ' m']], catatan: 'Jalan panen, parit, dan pinggiran lahan mengurangi jumlahnya, biasanya sekitar 5 sampai 10%.' };
    }
  });

  // ---------- tetesan infus ----------
  A.kalk('kalkulator-tetesan-infus', {
    isian: [{ n: 'c', t: 'seg', l: 'Yang dicari', v: 'tpm', o: [['tpm', 'Tetes per menit'], ['jam', 'Lama habis']] }, { n: 'v', l: 'Volume cairan', v: 500, s: 'ml', cip: [[100, '100 ml'], [250, '250 ml'], [500, '500 ml'], [1000, '1.000 ml']] }, { n: 'j', l: 'Waktu pemberian', v: 8, s: 'jam', jika: 'c=tpm' }, { n: 't', l: 'Tetes per menit', v: 20, s: 'tpm', jika: 'c=jam' }, { n: 'f', t: 'pilih', angka: true, l: 'Faktor tetes', v: 20, o: [[20, 'Makro 20 tetes/ml'], [15, 'Makro 15 tetes/ml'], [10, 'Makro 10 tetes/ml'], [60, 'Mikro 60 tetes/ml']], b: 'Tertulis di kemasan selang infus.' }],
    hitung: function (v) {
      if (!(v.v > 0)) return { galat: 'Isi volume cairannya.' }; if (v.c === 'tpm') { if (!(v.j > 0)) return { galat: 'Isi waktu pemberiannya.' }; var t = v.v * v.f / (v.j * 60), dt = 60 / t; return { label: 'Kecepatan infus', utama: f(t, 0) + ' tetes per menit', ket: 'Satu tetes setiap ' + f(dt, 1) + ' detik.', rinci: [['Tetes dalam 15 detik', f(t / 4, 0)], ['Volume per jam', f(v.v / v.j, 1) + ' ml/jam']], langkah: ['Rumus: volume × faktor tetes ÷ (waktu dalam jam × 60)', f(v.v, 0) + ' × ' + v.f + ' ÷ (' + f(v.j, 2) + ' × 60) = ' + f(t, 2)], catatan: 'Untuk belajar dan memeriksa ulang. Pemberian infus mengikuti instruksi dokter dan dipantau tenaga kesehatan.' }; }
      if (!(v.t > 0)) return { galat: 'Isi tetes per menitnya.' }; var m = v.v * v.f / v.t, J = Math.floor(m / 60), M = Math.round(m % 60); if (M === 60) { J++; M = 0; } return { label: 'Infus habis dalam', utama: (J ? J + ' jam ' : '') + (M || !J ? M + ' menit' : ''), ket: f(v.v / (m / 60), 1) + ' ml setiap jam.', langkah: ['Rumus: volume × faktor tetes ÷ tetes per menit', f(v.v, 0) + ' × ' + v.f + ' ÷ ' + f(v.t, 0) + ' = ' + f(m, 0) + ' menit'], catatan: 'Untuk belajar dan memeriksa ulang. Pemberian infus mengikuti instruksi dokter dan dipantau tenaga kesehatan.' };
    }
  });

  // ---------- panel surya ----------
  A.kalk('kalkulator-panel-surya', {
    isian: [{ n: 'c', t: 'seg', l: 'Hitung dari', v: 'kwh', o: [['kwh', 'Pemakaian per bulan'], ['rp', 'Tagihan listrik']] }, { n: 'k', l: 'Pemakaian listrik', v: 300, s: 'kWh/bulan', jika: 'c=kwh' }, { n: 'r', t: 'rp', l: 'Tagihan per bulan', v: 450000, jika: 'c=rp' }, { n: 't', t: 'rp', l: 'Tarif listrik per kWh', v: 1444.7, b: 'Tarif rumah tangga 1.300 VA ke atas Rp1.444,70, dan 900 VA Rp1.352.' }, { n: 'p', l: 'Bagian yang ingin dipasok panel', v: 50, s: '%' }, { n: 'm', l: 'Matahari efektif per hari', v: 4, s: 'jam', b: 'Di Indonesia umumnya 3,5 sampai 5 jam.' }, { n: 'w', t: 'pilih', angka: true, l: 'Ukuran satu panel', v: 550, o: [[100, '100 Wp'], [200, '200 Wp'], [330, '330 Wp'], [450, '450 Wp'], [550, '550 Wp'], [600, '600 Wp']] }, { n: 'h', t: 'rp', l: 'Biaya pasang per kWp', v: 15000000, b: 'Tanyakan ke pemasang. Tanpa baterai biasanya Rp13 juta sampai Rp18 juta.' }, { n: 'b', l: 'Jam cadangan dari baterai', v: 0, s: 'jam', b: 'Isi 0 kalau tidak memakai baterai.' }],
    hitung: function (v) {
      var kwh = v.c === 'kwh' ? v.k : v.r / v.t; if (!(kwh > 0) || !(v.t > 0) || !(v.m > 0) || !(v.p > 0)) return { galat: 'Isi pemakaian, tarif, dan jam mataharinya.' }; var perlu = kwh * Math.min(100, v.p) / 100 / 30, kwp = perlu / (v.m * 0.8), n = Math.ceil(kwp * 1000 / v.w - 1e-9), pas = n * v.w / 1000, hasil = pas * v.m * 0.8 * 30, hemat = Math.min(hasil, kwh) * v.t, biaya = pas * (v.h > 0 ? v.h : 0), bln = biaya / hemat, bat = v.b > 0 ? kwh / 30 / 24 * v.b / 0.8 : 0;
      var R = [['Kapasitas panel', f(pas, 2) + ' kWp'], ['Luas atap yang diperlukan', 'sekitar ' + f(pas * 5, 0) + ' m²'], ['Listrik yang dihasilkan', f(hasil, 0) + ' kWh per bulan'], ['Hemat per bulan', rp(hemat), 'tebal']]; if (biaya) R.push(['Perkiraan biaya pasang', rp(biaya)], ['Balik modal', f(bln / 12, 1) + ' tahun']); if (bat) R.push(['Baterai untuk ' + f(v.b, 1) + ' jam', f(bat, 1) + ' kWh']);
      return { label: 'Panel yang dibutuhkan', utama: n + ' panel ' + v.w + ' Wp', ket: 'Untuk memasok ' + f(v.p, 0) + '% dari ' + f(kwh, 0) + ' kWh per bulan.', rinci: R, langkah: ['Kebutuhan per hari = ' + f(kwh, 0) + ' × ' + f(v.p, 0) + '% ÷ 30 = ' + f(perlu, 2) + ' kWh', 'Kapasitas = ' + f(perlu, 2) + ' ÷ (' + f(v.m, 1) + ' jam × 0,8) = ' + f(kwp, 2) + ' kWp', 'Angka 0,8 memperhitungkan panas, debu, dan rugi kabel.'], catatan: 'Tanpa baterai, panel hanya menghemat pemakaian siang hari. Pemasangan yang terhubung ke PLN perlu izin dan mengikuti kuota PLTS atap yang berlaku.' };
    }
  });

  // ---------- lama pemakaian aki ----------
  A.kalk('kalkulator-aki', {
    isian: [{ n: 'v', t: 'pilih', angka: true, l: 'Tegangan aki', v: 12, o: [[6, '6 volt'], [12, '12 volt'], [24, '24 volt'], [48, '48 volt']] }, { n: 'a', l: 'Kapasitas aki', v: 45, s: 'Ah', cip: [[5, '5 Ah'], [35, '35 Ah'], [45, '45 Ah'], [70, '70 Ah'], [100, '100 Ah']] }, { n: 'n', l: 'Jumlah aki sejenis', v: 1, s: 'buah' }, { n: 'w', l: 'Beban yang dipakai', v: 60, s: 'watt', b: 'Jumlahkan watt semua alat, misalnya lampu 10 W dan kipas 50 W.' }, { n: 'j', t: 'pilih', angka: true, l: 'Jenis aki', v: 50, o: [[50, 'Aki basah atau kering biasa'], [70, 'Aki deep cycle (VRLA, gel)'], [90, 'Lithium (LiFePO4)']] }, { n: 'i', t: 'centang', l: 'Memakai inverter ke 220 volt', v: true }],
    hitung: function (v) {
      if (!(v.a > 0) || !(v.w > 0) || !(v.n > 0)) return { galat: 'Isi kapasitas aki dan beban wattnya.' }; var wh = v.v * v.a * v.n, pakai = wh * v.j / 100 * (v.i ? 0.85 : 1), jam = pakai / v.w, J = Math.floor(jam), M = Math.round((jam - J) * 60); if (M === 60) { J++; M = 0; }
      return { label: 'Aki bertahan sekitar', utama: (J ? J + ' jam ' : '') + (M || !J ? M + ' menit' : ''), ket: 'Dengan beban ' + f(v.w, 0) + ' watt terus-menerus.', rinci: [['Energi penuh', f(wh, 0) + ' Wh'], ['Energi yang aman dipakai', f(pakai, 0) + ' Wh'], ['Arus dari aki', f(v.w / v.v / (v.i ? 0.85 : 1), 1) + ' ampere'], ['Waktu isi ulang dengan charger ' + f(Math.max(1, v.a * v.n / 10), 1) + ' A', 'sekitar ' + f(v.j / 100 * 10 * 1.2, 0) + ' jam']], langkah: ['Energi = ' + v.v + ' V × ' + f(v.a, 1) + ' Ah × ' + f(v.n, 0) + ' = ' + f(wh, 0) + ' Wh', 'Dipakai ' + v.j + '%' + (v.i ? ', lalu dikurangi rugi inverter 15%' : '') + ' = ' + f(pakai, 0) + ' Wh', f(pakai, 0) + ' Wh ÷ ' + f(v.w, 0) + ' W = ' + f(jam, 2) + ' jam'], catatan: 'Aki biasa cepat rusak kalau sering dihabiskan, karena itu hanya setengah kapasitasnya yang dihitung. Aki tua menyimpan lebih sedikit.' };
    }
  });

  // ---------- kain gorden ----------
  A.kalk('kebutuhan-gorden', {
    isian: [{ n: 'l', l: 'Lebar jendela atau rel', v: 200, s: 'cm' }, { n: 't', l: 'Tinggi gorden jadi', v: 250, s: 'cm', b: 'Dari rel sampai ujung bawah yang kamu mau.' }, { n: 'm', t: 'pilih', angka: true, l: 'Model', v: 2.5, o: [[2, 'Smokering (2 kali lebar)'], [2.5, 'Lipit biasa (2,5 kali lebar)'], [3, 'Lipit rapat (3 kali lebar)'], [1.2, 'Polos tanpa lipit (1,2 kali lebar)']] }, { n: 'k', t: 'pilih', angka: true, l: 'Lebar kain di toko', v: 280, o: [[150, '150 cm'], [160, '160 cm'], [280, '280 cm']] }, { n: 'j', l: 'Jumlah jendela', v: 1 }, { n: 'h', t: 'rp', l: 'Harga kain per meter', v: 65000 }],
    hitung: function (v) {
      if (!(v.l > 0) || !(v.t > 0) || !(v.j > 0)) return { galat: 'Isi lebar jendela dan tinggi gordennya.' }; var lebar = v.l * v.m + 20, tinggi = v.t + 25, m, cara, putar = v.k >= 280 && tinggi <= v.k; if (putar) { m = lebar / 100; cara = 'Kain dipasang melintang karena lebarnya cukup untuk tinggi gorden, jadi tidak ada sambungan.'; } else { var p = Math.ceil(lebar / v.k); m = p * tinggi / 100; cara = p + ' lembar kain setinggi ' + f(tinggi, 0) + ' cm disambung ke samping.'; } m = Math.ceil(m * 10) / 10; var tot = m * v.j;
      return { label: 'Kain yang dibeli', utama: f(tot, 1) + ' meter', ket: cara, rinci: [['Per jendela', f(m, 1) + ' meter'], ['Lebar kain setelah dilipit', f(lebar, 0) + ' cm'], ['Tinggi potongan, termasuk kelim 25 cm', f(tinggi, 0) + ' cm'], ['Perkiraan harga kain', v.h > 0 ? rp(tot * v.h) : '-', 'tebal']], catatan: 'Untuk kain bermotif, tambahkan satu ulangan motif di setiap lembar supaya gambarnya menyambung. Ongkos jahit dan rel belum termasuk.' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

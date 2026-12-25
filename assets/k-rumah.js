/* Kebutuhan bahan bangunan dan ukuran sepatu. */
(function (w) {
  'use strict';
  var A = w.Alatku, fmt = A.fmt, rp = A.rp;
  A.kalk('kebutuhan-keramik', {
    isian: [
      { n: 'p', l: 'Panjang ruangan', v: 4, s: 'm' }, { n: 'l', l: 'Lebar ruangan', v: 3, s: 'm' },
      { n: 'u', t: 'pilih', l: 'Ukuran keramik', v: '40x40x6', o: [['20x20x25', '20 × 20 cm (isi 25)'], ['20x25x20', '20 × 25 cm (isi 20)'], ['25x40x10', '25 × 40 cm (isi 10)'], ['30x30x11', '30 × 30 cm (isi 11)'], ['40x40x6', '40 × 40 cm (isi 6)'], ['50x50x4', '50 × 50 cm (isi 4)'], ['60x60x4', '60 × 60 cm (isi 4)'], ['60x120x2', '60 × 120 cm (isi 2)'], ['80x80x3', '80 × 80 cm (isi 3)']], b: 'Isi per dus bisa berbeda tiap merek.' },
      { n: 'c', l: 'Cadangan untuk potongan dan pecah', v: 10, s: '%', cip: [5, 10, 15] },
      { n: 'h', t: 'rp', l: 'Harga per dus (boleh kosong)', v: '' }
    ],
    hitung: function (v) {
      var u = v.u.split('x').map(Number), L = v.p * v.l; if (!(L > 0)) return { galat: 'Isi panjang dan lebar ruangannya dulu.' };
      var perlu = L / (u[0] * u[1] / 1e4), kep = Math.ceil(perlu * (1 + (v.c || 0) / 100)), dus = Math.ceil(kep / u[2]);
      return { label: 'Keramik yang perlu dibeli', utama: fmt(dus) + ' dus', ket: fmt(kep) + ' keping untuk ' + fmt(L) + ' m², sudah termasuk cadangan ' + fmt(v.c || 0) + '%.', rinci: [['Tanpa cadangan', fmt(Math.ceil(perlu)) + ' keping'], ['Luas satu dus', fmt(u[0] * u[1] * u[2] / 1e4, 2) + ' m²'], ['Sisa setelah dipasang', fmt(dus * u[2] - Math.ceil(perlu)) + ' keping']].concat(v.h > 0 ? [['Perkiraan biaya keramik', rp(dus * v.h), 'tebal']] : []), langkah: ['Luas lantai = ' + fmt(v.p) + ' × ' + fmt(v.l) + ' = ' + fmt(L) + ' m²', 'Luas satu keping = ' + fmt(u[0] * u[1] / 1e4, 4) + ' m²', 'Keping = ' + fmt(L) + ' ÷ ' + fmt(u[0] * u[1] / 1e4, 4) + ' + cadangan = ' + fmt(kep), 'Dus = ' + fmt(kep) + ' ÷ ' + u[2] + ' = ' + fmt(dus)] };
    }
  });
  A.kalk('kebutuhan-cat', {
    isian: [
      { n: 'p', l: 'Panjang ruangan', v: 4, s: 'm' }, { n: 'l', l: 'Lebar ruangan', v: 3, s: 'm' }, { n: 't', l: 'Tinggi dinding', v: 3, s: 'm' },
      { n: 'b', l: 'Luas pintu dan jendela', v: 4, s: 'm²' }, { n: 'pl', t: 'centang', l: 'Cat juga plafonnya', v: false },
      { n: 'n', l: 'Berapa lapis', v: 2, s: 'lapis', cip: [1, 2, 3] }, { n: 's', l: 'Daya sebar cat', v: 10, s: 'm² per liter', b: 'Tertulis di kaleng, biasanya 8 sampai 12.' }
    ],
    hitung: function (v) {
      var L = 2 * (v.p + v.l) * v.t - (v.b || 0) + (v.pl ? v.p * v.l : 0); if (!(L > 0) || !(v.s > 0) || !(v.n > 0)) return { galat: 'Isi ukuran ruangan, lapis, dan daya sebarnya dulu.' };
      var lt = L * v.n / v.s, kg = lt * 1.4, g = Math.floor(kg / 25), s = kg - g * 25, k5 = Math.ceil(s / 5); if (k5 >= 5) { g++; k5 = 0; }
      return { label: 'Cat yang dibutuhkan', utama: fmt(lt, 1) + ' liter', ket: 'Kira-kira ' + fmt(kg, 1) + ' kg: beli ' + [g ? g + ' pail 25 kg' : '', k5 ? k5 + ' galon 5 kg' : ''].filter(Boolean).join(' dan ') + '.', rinci: [['Luas yang dicat', fmt(L) + ' m²'], ['Total luas ' + fmt(v.n) + ' lapis', fmt(L * v.n) + ' m²']], langkah: ['Luas dinding = 2 × (' + fmt(v.p) + ' + ' + fmt(v.l) + ') × ' + fmt(v.t) + ' - ' + fmt(v.b || 0) + (v.pl ? ' + plafon ' + fmt(v.p * v.l) : '') + ' = ' + fmt(L) + ' m²', 'Cat = ' + fmt(L) + ' × ' + fmt(v.n) + ' lapis ÷ ' + fmt(v.s) + ' = ' + fmt(lt, 1) + ' liter'], catatan: 'Berat dihitung dengan 1 liter cat tembok sekitar 1,4 kg. Dinding baru dan acian kasar menyerap lebih banyak cat.' };
    }
  });
  A.kalk('kebutuhan-bata', {
    isian: [
      { n: 'p', l: 'Panjang dinding', v: 10, s: 'm' }, { n: 't', l: 'Tinggi dinding', v: 3, s: 'm' }, { n: 'b', l: 'Luas pintu dan jendela', v: 0, s: 'm²' },
      { n: 'j', t: 'pilih', l: 'Jenis bata', v: '70', o: [['70', 'Bata merah (70 per m²)'], ['12.5', 'Batako 40 × 20 cm (12,5 per m²)'], ['8.33', 'Bata ringan (hebel) 60 × 20 cm (8,33 per m²)']] },
      { n: 'c', l: 'Cadangan pecah', v: 5, s: '%', cip: [3, 5, 10] }, { n: 'h', t: 'rp', l: 'Harga per buah (boleh kosong)', v: '' }
    ],
    hitung: function (v) {
      var L = v.p * v.t - (v.b || 0), j = +v.j; if (!(L > 0)) return { galat: 'Isi panjang dan tinggi dindingnya dulu.' };
      var n = Math.ceil(L * j * (1 + (v.c || 0) / 100)); 
      return { label: 'Bata yang dibutuhkan', utama: fmt(n) + ' buah', ket: 'Untuk dinding ' + fmt(L) + ' m², termasuk cadangan ' + fmt(v.c || 0) + '%.', rinci: [['Tanpa cadangan', fmt(Math.ceil(L * j)) + ' buah']].concat(j === 70 ? [['Semen (campuran 1:4)', fmt(Math.ceil(L * 11.5 / 50)) + ' sak 50 kg'], ['Pasir pasang', fmt(L * 0.043, 2) + ' m³']] : [], v.h > 0 ? [['Perkiraan biaya bata', rp(n * v.h), 'tebal']] : []), langkah: ['Luas dinding = ' + fmt(v.p) + ' × ' + fmt(v.t) + ' - ' + fmt(v.b || 0) + ' = ' + fmt(L) + ' m²', 'Bata = ' + fmt(L) + ' × ' + fmt(j) + ' + cadangan = ' + fmt(n)], catatan: j === 70 ? 'Semen dan pasir hanya untuk pasangan setengah bata, belum termasuk plester dan acian.' : 'Belum termasuk perekat, plester, dan acian.' };
    }
  });
  // SNI 7394:2008, kebutuhan bahan per m³ beton: semen, pasir, kerikil (kg), air (liter)
  var MUTU = { K100: [247, 869, 999], K125: [276, 828, 1012], K150: [299, 799, 1017], K175: [326, 760, 1029], K200: [352, 731, 1031], K225: [371, 698, 1047], K250: [384, 692, 1039], K275: [406, 684, 1026], K300: [413, 681, 1021], K325: [439, 670, 1006], K350: [448, 667, 1000] };
  A.kalk('kebutuhan-beton', {
    isian: [
      { n: 'p', l: 'Panjang', v: 6, s: 'm' }, { n: 'l', l: 'Lebar', v: 4, s: 'm' }, { n: 't', l: 'Tebal atau tinggi', v: 10, s: 'cm' }, { n: 'n', l: 'Jumlah bagian yang sama', v: 1, s: 'buah' },
      { n: 'm', t: 'pilih', l: 'Mutu beton', v: 'K225', o: Object.keys(MUTU).map(function (k) { return [k, k.replace('K', 'K-') + (k === 'K125' ? ' (lantai kerja)' : k === 'K175' ? ' (rabat, jalan setapak)' : k === 'K225' ? ' (rumah tinggal, sloof, kolom)' : k === 'K300' ? ' (lantai bertingkat, jalan)' : '')]; }) },
      { n: 'c', l: 'Cadangan tumpah', v: 5, s: '%' }
    ],
    hitung: function (v) {
      var V = v.p * v.l * v.t / 100 * Math.max(1, v.n || 1); if (!(V > 0)) return { galat: 'Isi panjang, lebar, dan tebalnya dulu.' };
      var W = V * (1 + (v.c || 0) / 100), m = MUTU[v.m];
      return { label: 'Volume cor', utama: fmt(V, 2) + ' m³', ket: 'Bahan di bawah dihitung untuk ' + fmt(W, 2) + ' m³, termasuk cadangan.', rinci: [['Semen', fmt(Math.ceil(W * m[0] / 50)) + ' sak 50 kg (' + fmt(W * m[0], 0) + ' kg)', 'tebal'], ['Pasir', fmt(W * m[1] / 1400, 2) + ' m³ (' + fmt(W * m[1], 0) + ' kg)'], ['Kerikil', fmt(W * m[2] / 1350, 2) + ' m³ (' + fmt(W * m[2], 0) + ' kg)'], ['Air', fmt(W * 215, 0) + ' liter']], tabel: { judul: 'Bahan per 1 m³ beton (SNI 7394:2008)', kepala: ['Mutu', 'Semen', 'Pasir', 'Kerikil', 'Air'], kanan: [1, 2, 3, 4], baris: Object.keys(MUTU).map(function (k) { return { sel: [k.replace('K', 'K-')].concat(MUTU[k].map(function (x) { return fmt(x) + ' kg'; }), ['215 liter']), aktif: k === v.m }; }) }, catatan: 'Belum termasuk besi tulangan. Untuk struktur rumah bertingkat, minta hitungan ahli konstruksi.' };
    }
  });
  A.kalk('ukuran-sepatu', {
    isian: [{ n: 'c', l: 'Panjang kaki', v: 25, s: 'cm', b: 'Ukur dari tumit sampai ujung jari terpanjang, sebaiknya sore hari.' }, { n: 'j', t: 'seg', l: 'Untuk', v: 'pria', o: [['pria', 'Pria'], ['wanita', 'Wanita']] }],
    hitung: function (v) {
      if (!(v.c >= 9 && v.c <= 32)) return { galat: 'Isi panjang kaki antara 9 dan 32 cm.' };
      function eu(c) { return 1.5 * (c + 1.5); }
      function uk(c) { return c / 2.54 * 3 - 23 ; }
      function us(c, j) { return uk(c) + (j === 'pria' ? 1 : 2.5); }
      function b(x) { return Math.round(x * 2) / 2; }
      var e = eu(v.c), baris = []; for (var c = v.j === 'pria' ? 24 : 22; c <= (v.j === 'pria' ? 30 : 27); c += 0.5) baris.push({ sel: [fmt(c, 1) + ' cm', fmt(Math.round(eu(c)), 0), fmt(b(uk(c)), 1), fmt(b(us(c, v.j)), 1)], aktif: Math.abs(c - v.c) < 0.25 });
      return { label: 'Ukuran sepatu', utama: 'EU ' + fmt(Math.round(e), 0), ket: 'Ukuran EU inilah yang biasa dipakai di Indonesia.', rinci: [['UK', fmt(b(uk(v.c)), 1)], ['US ' + v.j, fmt(b(us(v.c, v.j)), 1)]], tabel: { judul: 'Tabel ukuran sepatu ' + v.j, kepala: ['Panjang kaki', 'EU', 'UK', 'US'], baris: baris }, catatan: 'Tiap merek bisa berbeda setengah sampai satu nomor. Kalau ragu di antara dua ukuran, ambil yang lebih besar.' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

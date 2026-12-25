/* Kalkulator uang, usaha, listrik, dan perjalanan. */
(function (w) {
  'use strict';
  var A = w.Alatku, rp = A.rp, fmt = A.fmt;
  function anuitas(p, i, n) { return i ? p * i / (1 - Math.pow(1 + i, -n)) : p / n; }
  A.anuitas = anuitas;
  // bunga efektif per bulan dari cicilan tetap (bagi dua)
  function lajuDari(p, c, n) { var a = 0, b = 1, m = 0, k; for (k = 0; k < 80; k++) { m = (a + b) / 2; if (anuitas(p, m, n) > c) b = m; else a = m; } return m; }

  A.kalk('kalkulator-ppn', {
    isian: [
      { n: 'mode', t: 'seg', l: 'Harga yang kamu punya', v: 'belum', o: [['belum', 'Belum termasuk PPN'], ['sudah', 'Sudah termasuk PPN']] },
      { n: 'h', t: 'rp', l: 'Harga', v: 1000000 },
      { n: 'j', t: 'pilih', l: 'Jenis barang atau jasa', v: 'umum', o: [['umum', 'Umum (PPN efektif 11%)'], ['mewah', 'Barang mewah kena PPnBM (12%)']] }
    ],
    hitung: function (v) {
      if (!(v.h > 0)) return { galat: 'Isi harganya dulu.' };
      var ef = v.j === 'mewah' ? 0.12 : 0.11, dasar = v.mode === 'sudah' ? v.h / (1 + ef) : v.h, dpp = v.j === 'mewah' ? dasar : dasar * 11 / 12, ppn = dpp * 0.12;
      return {
        label: 'PPN', utama: rp(ppn), ket: v.mode === 'sudah' ? 'Sudah ada di dalam harga ' + rp(v.h) + '.' : 'Ditambahkan ke harga ' + rp(v.h) + '.',
        rinci: [['Harga sebelum PPN', rp(dasar)], ['Dasar pengenaan pajak (DPP)', rp(dpp)], ['Tarif PPN', '12%'], ['PPN', rp(ppn)], ['Harga termasuk PPN', rp(dasar + ppn), 'tebal']],
        langkah: v.j === 'mewah' ? ['PPN = 12% × ' + rp(dasar) + ' = ' + rp(ppn)] : ['DPP nilai lain = 11/12 × ' + rp(dasar) + ' = ' + rp(dpp), 'PPN = 12% × ' + rp(dpp) + ' = ' + rp(ppn), 'Hasilnya sama dengan 11% × ' + rp(dasar)]
      };
    }
  });

  A.kalk('kalkulator-harga-jual', {
    isian: [
      { n: 'bahan', t: 'rp', l: 'Total modal bahan', v: 300000 },
      { n: 'lain', t: 'rp', l: 'Biaya lain (kemasan, gas, tenaga)', v: 100000 },
      { n: 'jml', l: 'Jumlah produk jadi', v: 40, s: 'pcs' },
      { n: 'cara', t: 'seg', l: 'Cara menentukan harga', v: 'margin', o: [['margin', 'Margin dari harga jual'], ['markup', 'Untung dari modal'], ['jual', 'Saya sudah punya harga']] },
      { n: 'm', l: 'Untung yang diinginkan', v: 30, s: '%', cip: [20, 30, 40, 50], jika: 'cara=margin|markup' },
      { n: 'j', t: 'rp', l: 'Harga jual per pcs', v: 15000, jika: 'cara=jual' },
      { n: 'admin', l: 'Potongan marketplace', v: 0, s: '%', b: 'Isi kalau dijual di Shopee, Tokopedia, atau TikTok Shop. Lihat persennya di halaman penjual.' }
    ],
    hitung: function (v) {
      var modal = (v.bahan || 0) + (v.lain || 0), ad = (v.admin || 0) / 100, m = (v.m || 0) / 100;
      if (!(modal > 0) || !(v.jml > 0)) return { galat: 'Isi modal dan jumlah produknya dulu.' };
      var hpp = modal / v.jml, jual;
      if (v.cara === 'jual') jual = v.j;
      else if (v.cara === 'margin') { if (m + ad >= 1) return { galat: 'Margin ditambah potongan marketplace harus di bawah 100%.' }; jual = hpp / (1 - m - ad); }
      else jual = hpp * (1 + m) / (1 - ad);
      if (!(jual > 0)) return { galat: 'Isi harga jualnya dulu.' };
      var pot = jual * ad, laba = jual - pot - hpp, bulat = Math.ceil(jual / 500) * 500;
      return {
        label: v.cara === 'jual' ? 'Laba per pcs' : 'Harga jual per pcs', utama: rp(v.cara === 'jual' ? laba : jual), chip: laba <= 0 ? ['crit', 'Rugi'] : null,
        ket: v.cara === 'jual' ? '' : 'Dibulatkan ke atas menjadi ' + rp(bulat) + '.',
        rinci: [['HPP per pcs', rp(hpp), 'tebal'], ['Harga jual', rp(jual)], ['Potongan marketplace', rp(pot)], ['Laba bersih per pcs', rp(laba)], ['Margin dari harga jual', A.pct(laba / jual * 100, 1)], ['Untung dari modal', A.pct(laba / hpp * 100, 1)], ['Laba kalau habis terjual', rp(laba * v.jml), 'tebal'], ['Balik modal setelah terjual', laba > 0 ? Math.ceil(modal / (jual - pot)) + ' pcs' : '-']],
        langkah: ['HPP per pcs = ' + rp(modal) + ' ÷ ' + fmt(v.jml) + ' = ' + rp(hpp), v.cara === 'margin' ? 'Harga jual = HPP ÷ (100% - ' + fmt(v.m) + '%' + (ad ? ' - ' + fmt(v.admin) + '%' : '') + ') = ' + rp(jual) : v.cara === 'markup' ? 'Harga jual = HPP × ' + fmt(100 + v.m) + '%' + (ad ? ' ÷ ' + fmt(100 - v.admin) + '%' : '') + ' = ' + rp(jual) : 'Laba = harga jual - potongan - HPP = ' + rp(laba)]
      };
    }
  });

  A.kalk('kalkulator-cicilan', {
    isian: [
      { n: 'p', t: 'rp', l: 'Jumlah pinjaman', v: 20000000 },
      { n: 'b', l: 'Bunga per tahun', v: 12, s: '%' },
      { n: 'n', l: 'Lama cicilan', v: 24, s: 'bulan', cip: [6, 12, 24, 36, 48, 60] },
      { n: 'cara', t: 'seg', l: 'Cara menghitung bunga', v: 'anuitas', o: [['flat', 'Flat'], ['anuitas', 'Anuitas'], ['efektif', 'Efektif menurun']], b: 'Flat biasa dipakai kredit motor dan barang. Anuitas dipakai bank untuk KPR, KUR, dan kredit multiguna.' }
    ],
    hitung: function (v) {
      var n = Math.round(v.n);
      if (!(v.p > 0) || !(n > 0) || !(v.b >= 0)) return { galat: 'Isi pinjaman, bunga, dan lama cicilannya dulu.' };
      if (n > 480) return { galat: 'Lama cicilan paling panjang 480 bulan.' };
      var i = v.b / 1200, sisa = v.p, tot = 0, bunga = 0, baris = [], c = v.cara === 'flat' ? v.p / n + v.p * i : anuitas(v.p, i, n), awal = 0, akhir = 0, thn = [0, 0, 0];
      for (var k = 1; k <= n; k++) {
        var bg = v.cara === 'flat' ? v.p * i : sisa * i, pk = v.cara === 'anuitas' ? c - bg : v.p / n, byr = pk + bg;
        sisa = Math.max(0, sisa - pk); tot += byr; bunga += bg; if (k === 1) awal = byr; akhir = byr;
        thn[0] += pk; thn[1] += bg; thn[2] += byr;
        if (n <= 60) baris.push([k, rp(pk), rp(bg), rp(byr), rp(sisa)]);
        else if (k % 12 === 0 || k === n) { baris.push(['Tahun ' + Math.ceil(k / 12), rp(thn[0]), rp(thn[1]), rp(thn[2]), rp(sisa)]); thn = [0, 0, 0]; }
      }
      var ef = v.cara === 'flat' && i ? lajuDari(v.p, c, n) * 1200 : null;
      return {
        label: v.cara === 'efektif' ? 'Cicilan bulan pertama' : 'Cicilan per bulan', utama: rp(awal), ket: v.cara === 'efektif' ? 'Turun terus sampai ' + rp(akhir) + ' di bulan terakhir.' : ef ? 'Bunga flat ' + fmt(v.b) + '% setara bunga efektif ' + A.pct(ef, 1) + ' per tahun.' : '',
        rinci: [['Total bunga', rp(bunga)], ['Total yang dibayar', rp(tot), 'tebal'], ['Bunga dibanding pinjaman', A.pct(bunga / v.p * 100, 1)]],
        tabel: { judul: 'Jadwal cicilan', kepala: [n <= 60 ? 'Bulan' : 'Tahun', 'Pokok', 'Bunga', 'Dibayar', 'Sisa pinjaman'], kanan: [1, 2, 3, 4], baris: baris },
        catatan: 'Belum termasuk biaya administrasi, provisi, dan asuransi. Pembulatan tiap bank bisa sedikit berbeda.'
      };
    }
  });

  function bungaKur(p) { return p <= 10e6 ? 3 : 6; }
  A.kalk('simulasi-kur', {
    isian: [
      { n: 'p', t: 'rp', l: 'Jumlah pinjaman (plafon)', v: 50000000, cip: [[10000000, '10 juta'], [25000000, '25 juta'], [50000000, '50 juta'], [100000000, '100 juta'], [200000000, '200 juta'], [500000000, '500 juta']] },
      { n: 'n', l: 'Lama cicilan', v: 36, s: 'bulan', cip: [12, 18, 24, 36, 48, 60] }
    ],
    hitung: function (v) {
      var n = Math.round(v.n);
      if (!(v.p > 0) || !(n > 0) || n > 120) return { galat: 'Isi plafon dan lama cicilannya dulu.' };
      if (v.p > 500e6) return { galat: 'Plafon KUR paling tinggi Rp500 juta.' };
      var b = bungaKur(v.p), c = anuitas(v.p, b / 1200, n), jenis = v.p <= 10e6 ? 'KUR Super Mikro' : v.p <= 100e6 ? 'KUR Mikro' : 'KUR Kecil', T = [12, 24, 36, 48, 60];
      var P = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 300, 500].map(function (x) { return x * 1e6; });
      return {
        label: 'Cicilan per bulan', utama: rp(c), chip: ['info', jenis], ket: 'Bunga ' + b + '% efektif per tahun, dihitung anuitas.',
        rinci: [['Total bunga selama ' + n + ' bulan', rp(c * n - v.p)], ['Total yang dibayar', rp(c * n), 'tebal']],
        tabel: { judul: 'Tabel angsuran KUR per bulan', kepala: ['Plafon'].concat(T.map(function (t) { return t + ' bulan'; })), kanan: [1, 2, 3, 4, 5], baris: P.map(function (p) { var s = [rp(p)].concat(T.map(function (t) { return rp(anuitas(p, bungaKur(p) / 1200, t)); })); return { sel: s, aktif: p === v.p }; }) },
        catatan: 'Bunga 3% untuk plafon sampai Rp10 juta dan 6% di atasnya berlaku untuk pengajuan pertama. Penerima KUR berulang di luar sektor produksi bisa kena bunga lebih tinggi. Tanyakan angka pastinya ke bank penyalur.'
      };
    }
  });

  A.kalk('kalkulator-investasi', {
    isian: [
      { n: 'a', t: 'rp', l: 'Uang awal', v: 5000000 },
      { n: 's', t: 'rp', l: 'Setoran setiap bulan', v: 500000 },
      { n: 'r', l: 'Imbal hasil per tahun', v: 6, s: '%', cip: [3, 5, 6, 8, 10] },
      { n: 't', l: 'Lama', v: 10, s: 'tahun', cip: [1, 3, 5, 10, 20] },
      { n: 'inf', l: 'Perkiraan inflasi', v: 3, s: '%', b: 'Untuk melihat nilainya setara uang sekarang. Isi 0 untuk mengabaikan.' }
    ],
    hitung: function (v) {
      var n = Math.round(v.t * 12), i = (v.r || 0) / 1200, s = v.a || 0, setor = v.a || 0, baris = [];
      if (!(n > 0) || n > 720 || !(s + (v.s || 0) > 0)) return { galat: 'Isi uang awal atau setoran, dan lama antara 1 bulan sampai 60 tahun.' };
      for (var k = 1; k <= n; k++) { s = s * (1 + i) + (v.s || 0); setor += v.s || 0; if (k % 12 === 0 || k === n) baris.push(['Tahun ' + Math.ceil(k / 12), rp(setor), rp(s - setor), rp(s)]); }
      var riil = s / Math.pow(1 + (v.inf || 0) / 100, n / 12);
      return {
        label: 'Perkiraan nilai akhir', utama: rp(s), ket: v.inf ? 'Setara ' + rp(riil) + ' dengan daya beli sekarang.' : '',
        rinci: [['Total uang yang kamu setor', rp(setor)], ['Hasil bunga berbunga', rp(s - setor), 'tebal'], ['Hasil dibanding setoran', A.pct((s - setor) / setor * 100, 1)]],
        tabel: { judul: 'Perkembangan per tahun', kepala: ['', 'Total setoran', 'Hasil', 'Nilai'], kanan: [1, 2, 3], baris: baris },
        catatan: 'Ini hitungan matematika dengan imbal hasil tetap, bukan janji keuntungan dan bukan saran investasi. Hasil sebenarnya bisa naik, turun, atau rugi.'
      };
    }
  });

  A.kalk('kalkulator-deposito', {
    isian: [
      { n: 'p', t: 'rp', l: 'Uang yang didepositokan', v: 50000000 },
      { n: 'b', l: 'Bunga per tahun', v: 4, s: '%' },
      { n: 'n', l: 'Jangka waktu', v: 12, s: 'bulan', cip: [1, 3, 6, 12, 24] },
      { n: 'aro', t: 'centang', l: 'Bunga ditambahkan ke pokok setiap jatuh tempo bulanan', v: false }
    ],
    hitung: function (v) {
      var n = Math.round(v.n); if (!(v.p > 0) || !(v.b >= 0) || !(n > 0) || n > 360) return { galat: 'Isi pokok, bunga, dan jangka waktunya dulu.' };
      var pajak = v.p > 7500000 ? 0.2 : 0, i = v.b / 1200, kotor, bersih;
      if (v.aro) { bersih = v.p * (Math.pow(1 + i * (1 - pajak), n) - 1); kotor = pajak < 1 ? bersih / (1 - pajak) : 0; } else { kotor = v.p * i * n; bersih = kotor * (1 - pajak); }
      return {
        label: 'Bunga bersih yang diterima', utama: rp(bersih), ket: 'Rata-rata ' + rp(bersih / n) + ' per bulan.',
        rinci: [['Bunga sebelum pajak', rp(kotor)], ['Pajak bunga ' + (pajak * 100) + '%', rp(kotor - bersih)], ['Uang kembali di akhir', rp(v.p + bersih), 'tebal'], ['Bunga bersih setara', A.pct(bersih / v.p / n * 1200, 2) + ' per tahun']],
        catatan: 'Bunga deposito dikenai PPh final 20%. Simpanan yang jumlahnya tidak lebih dari Rp7,5 juta dan tidak dipecah-pecah bebas pajak ini. Bank bisa menghitung bunga per hari, jadi hasilnya berbeda sedikit.'
      };
    }
  });

  /* ---------- listrik ---------- */
  var TARIF = [['415', '450 VA bersubsidi, Rp415'], ['605', '900 VA bersubsidi, Rp605'], ['1352', '900 VA nonsubsidi (RTM), Rp1.352'], ['1444.7', '1.300 VA dan 2.200 VA, Rp1.444,70'], ['1699.53', '3.500 VA ke atas, Rp1.699,53'], ['lain', 'Tulis tarif sendiri']];
  function tarif(v) { return v.g === 'lain' ? v.tl : +v.g; }
  var CATTARIF = 'Tarif per kWh yang dipakai berlaku sampai 31 Desember 2026. Tarif Januari sampai Maret 2027 belum diumumkan saat halaman ini diperbarui (25 Desember 2026); kalau berubah, pilih "Tulis tarif sendiri".';
  A.kalk('kalkulator-token-listrik', {
    isian: [
      { n: 'mode', t: 'seg', l: 'Yang mau dihitung', v: 'token', o: [['token', 'Token dapat berapa kWh'], ['pakai', 'kWh jadi berapa rupiah']] },
      { n: 'n', t: 'rp', l: 'Nominal token', v: 100000, cip: [[20000, '20 ribu'], [50000, '50 ribu'], [100000, '100 ribu'], [200000, '200 ribu'], [500000, '500 ribu']], jika: 'mode=token' },
      { n: 'k', l: 'Pemakaian', v: 150, s: 'kWh', jika: 'mode=pakai' },
      { n: 'g', t: 'pilih', l: 'Daya listrik rumahmu', v: '1444.7', o: TARIF },
      { n: 'tl', t: 'angka', l: 'Tarif per kWh', v: 1444.7, p: 'Rp', jika: 'g=lain' },
      { n: 'ppj', l: 'Pajak listrik daerah', v: 10, s: '%', b: 'Paling tinggi 10%, berbeda tiap daerah. Lihat baris PPJ atau PBJT di struk tokenmu.' },
      { n: 'hari', l: 'Pemakaian per hari (boleh kosong)', v: '', s: 'kWh', jika: 'mode=token' }
    ],
    hitung: function (v) {
      var t = tarif(v), pj = (v.ppj || 0) / 100; if (!(t > 0)) return { galat: 'Isi tarif per kWh-nya dulu.' };
      function kwh(n) { return n / (1 + pj) / t; }
      var tab = { judul: 'Token yang sering dibeli', kepala: ['Nominal', 'Pajak daerah', 'Untuk listrik', 'Dapat'], kanan: [1, 2, 3], baris: [20000, 50000, 100000, 200000, 500000, 1000000].map(function (n) { return { sel: [rp(n), rp(n - n / (1 + pj)), rp(n / (1 + pj)), fmt(kwh(n), 1) + ' kWh'], aktif: v.mode === 'token' && n === v.n }; }) };
      if (v.mode === 'pakai') {
        if (!(v.k > 0)) return { galat: 'Isi pemakaiannya dulu.' };
        var b = v.k * t;
        return { label: 'Perkiraan biaya', utama: rp(b * (1 + pj)), rinci: [['Biaya listrik', fmt(v.k) + ' kWh × ' + rp(t, 2) + ' = ' + rp(b)], ['Pajak daerah', rp(b * pj)]], tabel: tab, catatan: CATTARIF };
      }
      if (!(v.n > 0)) return { galat: 'Isi nominal tokennya dulu.' };
      var k = kwh(v.n);
      return { label: 'Token ' + rp(v.n) + ' dapat', utama: fmt(k, 1) + ' kWh', ket: v.hari > 0 ? 'Cukup untuk sekitar ' + fmt(k / v.hari, 0) + ' hari kalau sehari memakai ' + fmt(v.hari) + ' kWh.' : 'Biaya admin aplikasi atau bank tidak termasuk.', rinci: [['Pajak daerah', rp(v.n - v.n / (1 + pj))], ['Yang jadi listrik', rp(v.n / (1 + pj))], ['Tarif per kWh', rp(t, 2)]], tabel: tab, catatan: CATTARIF };
    }
  });

  var ALAT = [['ac05', 'AC 1/2 PK', 400, 8], ['ac1', 'AC 1 PK', 800, 8], ['kulkas', 'Kulkas 1 pintu', 80, 24, 0.5], ['ricecooker', 'Penanak nasi (menghangatkan)', 65, 20], ['setrika', 'Setrika', 350, 1], ['tv', 'TV LED 32 inci', 50, 6], ['kipas', 'Kipas angin', 45, 10], ['pompa', 'Pompa air', 250, 2], ['cuci', 'Mesin cuci', 300, 1], ['dispenser', 'Dispenser panas dingin', 350, 6], ['laptop', 'Laptop', 65, 8], ['pc', 'Komputer meja', 250, 6], ['lampu', 'Lampu LED', 9, 12], ['heater', 'Pemanas air', 600, 1], ['wifi', 'Modem WiFi', 10, 24], ['cas', 'Pengisi daya HP', 15, 3]];
  A.kalk('biaya-listrik-alat', {
    isian: [
      { n: 'a', t: 'pilih', l: 'Alat', v: 'ac1', o: ALAT.map(function (x) { return [x[0], x[1]]; }).concat([['lain', 'Alat lain']]) },
      { n: 'w', l: 'Daya', v: 800, s: 'watt', b: 'Lihat label di badan alat. Angka bawaan hanya contoh umum.' },
      { n: 'j', l: 'Dipakai per hari', v: 8, s: 'jam' },
      { n: 'n', l: 'Jumlah alat', v: 1, s: 'unit' },
      { n: 'g', t: 'pilih', l: 'Daya listrik rumahmu', v: '1444.7', o: TARIF },
      { n: 'tl', l: 'Tarif per kWh', v: 1444.7, p: 'Rp', jika: 'g=lain' }
    ],
    mulai: function (root, ulang) {
      var s = root.querySelector('[name=a]');
      s.addEventListener('change', function () { var x = ALAT.filter(function (y) { return y[0] === s.value; })[0]; if (!x) return; root.querySelector('[name=w]').value = fmt(x[2] * (x[4] || 1)); root.querySelector('[name=j]').value = fmt(x[3]); ulang(); });
    },
    hitung: function (v) {
      var t = tarif(v), k = v.w * v.j * (v.n || 1) / 1000; if (!(k > 0) || !(t > 0)) return { galat: 'Isi daya dan lama pemakaiannya dulu.' };
      if (v.j > 24) return { galat: 'Satu hari paling lama 24 jam.' };
      return { label: 'Biaya per bulan', utama: rp(k * 30 * t), ket: fmt(k * 30, 1) + ' kWh dalam 30 hari, belum termasuk pajak daerah.', rinci: [['Per hari', rp(k * t)], ['Per tahun', rp(k * 365 * t)], ['Pemakaian per hari', fmt(k, 2) + ' kWh']],
        tabel: { judul: 'Perkiraan biaya alat rumah lain', kepala: ['Alat', 'Daya', 'Per hari', 'Per bulan'], kanan: [1, 2, 3], baris: ALAT.map(function (x) { var w2 = x[2] * (x[4] || 1); return { sel: [x[1], fmt(w2) + ' W', x[3] + ' jam', rp(w2 * x[3] * 30 / 1000 * t)], aktif: x[0] === v.a }; }) }, catatan: CATTARIF };
    }
  });

  A.kalk('kalkulator-bensin', {
    isian: [
      { n: 'km', l: 'Jarak sekali jalan', v: 120, s: 'km' },
      { n: 'pp', t: 'centang', l: 'Pulang pergi', v: true },
      { n: 'k', l: 'Irit kendaraan', v: 12, s: 'km per liter', cip: [[50, 'Motor bebek 50'], [45, 'Matic 45'], [16, 'Mobil kecil 16'], [12, 'MPV 12'], [9, 'SUV 9']] },
      { n: 'h', t: 'rp', l: 'Harga BBM per liter', v: 10000, b: 'Angka contoh. Sesuaikan dengan harga di SPBU.' },
      { n: 'x', t: 'rp', l: 'Tol dan parkir', v: 0 },
      { n: 'o', l: 'Dibagi berapa orang', v: 4, s: 'orang' }
    ],
    hitung: function (v) {
      var km = v.km * (v.pp ? 2 : 1), l = km / v.k, b = l * v.h, tot = b + (v.x || 0), o = Math.max(1, Math.round(v.o || 1));
      if (!(l > 0) || !(v.h > 0)) return { galat: 'Isi jarak, irit kendaraan, dan harga BBM dulu.' };
      return { label: 'Biaya perjalanan', utama: rp(tot), ket: o > 1 ? 'Patungan ' + o + ' orang: ' + rp(Math.ceil(tot / o / 100) * 100) + ' per orang.' : '', rinci: [['Total jarak', fmt(km) + ' km'], ['BBM yang dibutuhkan', fmt(l, 1) + ' liter'], ['Biaya BBM', rp(b)], ['Tol dan parkir', rp(v.x || 0)], ['Biaya BBM per km', rp(b / km)]], langkah: ['Liter = ' + fmt(km) + ' km ÷ ' + fmt(v.k) + ' km per liter = ' + fmt(l, 2) + ' liter', 'Biaya = ' + fmt(l, 2) + ' × ' + rp(v.h) + ' = ' + rp(b)] };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Kalkulator kesehatan sederhana. Semuanya perkiraan umum untuk orang dewasa, bukan diagnosis. */
(function (w) {
  'use strict';
  var A = w.Alatku, fmt = A.fmt;
  function kelasImt(i) { return i < 17 ? ['Sangat kurus', 'warn'] : i < 18.5 ? ['Kurus', 'warn'] : i <= 25 ? ['Normal', 'good'] : i <= 27 ? ['Gemuk', 'warn'] : ['Obesitas', 'crit']; }

  A.kalk('kalkulator-bmi', {
    isian: [{ n: 'bb', l: 'Berat badan', v: 60, s: 'kg' }, { n: 'tb', l: 'Tinggi badan', v: 162, s: 'cm' }],
    hitung: function (v) {
      if (!(v.bb >= 20 && v.bb <= 400) || !(v.tb >= 100 && v.tb <= 250)) return { galat: 'Isi berat 20 sampai 400 kg dan tinggi 100 sampai 250 cm.' };
      var m = v.tb / 100, i = v.bb / (m * m), k = kelasImt(Math.round(i * 10) / 10), a = 18.5 * m * m, b = 25 * m * m;
      return { label: 'Indeks massa tubuh (IMT/BMI)', utama: fmt(i, 1), chip: [k[1], k[0]], ket: 'Untuk tinggi ' + fmt(v.tb) + ' cm, berat yang masuk kelompok normal antara ' + fmt(a, 1) + ' dan ' + fmt(b, 1) + ' kg.',
        langkah: ['Tinggi dalam meter: ' + fmt(v.tb) + ' ÷ 100 = ' + fmt(m, 2), 'IMT = berat ÷ (tinggi × tinggi) = ' + fmt(v.bb) + ' ÷ ' + fmt(m * m, 4) + ' = ' + fmt(i, 1)],
        tabel: { judul: 'Kelompok IMT orang dewasa', kepala: ['Kelompok', 'IMT'], baris: [['Sangat kurus', 'di bawah 17,0'], ['Kurus', '17,0 sampai 18,4'], ['Normal', '18,5 sampai 25,0'], ['Gemuk', '25,1 sampai 27,0'], ['Obesitas', 'di atas 27,0']].map(function (x) { return { sel: x, aktif: x[0] === k[0] }; }) },
        catatan: 'Berlaku untuk umur 18 tahun ke atas. Tidak cocok untuk anak, ibu hamil, dan atlet berotot. IMT hanya penyaring awal; bicarakan dengan dokter atau ahli gizi kalau kamu khawatir dengan berat badanmu.' };
    }
  });

  A.kalk('berat-badan-ideal', {
    isian: [{ n: 'jk', t: 'seg', l: 'Jenis kelamin', v: 'l', o: [['l', 'Laki-laki'], ['p', 'Perempuan']] }, { n: 'tb', l: 'Tinggi badan', v: 165, s: 'cm' }],
    hitung: function (v) {
      if (!(v.tb >= 120 && v.tb <= 230)) return { galat: 'Isi tinggi antara 120 dan 230 cm.' };
      var pendek = v.jk === 'l' ? v.tb < 160 : v.tb < 150, d = v.tb - 100, ideal = pendek ? d : 0.9 * d, m = v.tb / 100;
      return { label: 'Berat badan ideal', utama: fmt(ideal, 1) + ' kg', ket: 'Kisaran wajar 10% di bawah sampai 10% di atasnya: ' + fmt(ideal * 0.9, 1) + ' sampai ' + fmt(ideal * 1.1, 1) + ' kg.',
        rinci: [['Rentang normal menurut IMT', fmt(18.5 * m * m, 1) + ' sampai ' + fmt(25 * m * m, 1) + ' kg']],
        langkah: pendek ? ['Tinggi di bawah ' + (v.jk === 'l' ? 160 : 150) + ' cm: berat ideal = tinggi - 100 = ' + fmt(d) + ' kg'] : ['Tinggi - 100 = ' + fmt(d), 'Berat ideal = 90% × ' + fmt(d) + ' = ' + fmt(ideal, 1) + ' kg'],
        catatan: 'Memakai rumus Broca yang disesuaikan untuk orang Indonesia dewasa. Tubuh setiap orang berbeda, jadi pakai angka ini sebagai gambaran saja.' };
    }
  });

  A.kalk('kebutuhan-kalori', {
    isian: [
      { n: 'jk', t: 'seg', l: 'Jenis kelamin', v: 'l', o: [['l', 'Laki-laki'], ['p', 'Perempuan']] },
      { n: 'u', l: 'Umur', v: 30, s: 'tahun' }, { n: 'bb', l: 'Berat badan', v: 65, s: 'kg' }, { n: 'tb', l: 'Tinggi badan', v: 168, s: 'cm' },
      { n: 'a', t: 'pilih', l: 'Kegiatan sehari-hari', v: '1.375', o: [['1.2', 'Banyak duduk, jarang olahraga'], ['1.375', 'Olahraga ringan 1-3 hari seminggu'], ['1.55', 'Olahraga sedang 3-5 hari seminggu'], ['1.725', 'Olahraga berat 6-7 hari seminggu'], ['1.9', 'Kerja fisik berat atau latihan dua kali sehari']], lebar: true }
    ],
    hitung: function (v) {
      if (!(v.u >= 18 && v.u <= 100)) return { galat: 'Kalkulator ini untuk umur 18 sampai 100 tahun.' };
      if (!(v.bb >= 30 && v.bb <= 300) || !(v.tb >= 120 && v.tb <= 230)) return { galat: 'Isi berat 30 sampai 300 kg dan tinggi 120 sampai 230 cm.' };
      var b = 10 * v.bb + 6.25 * v.tb - 5 * v.u + (v.jk === 'l' ? 5 : -161), t = b * +v.a;
      return { label: 'Perkiraan kebutuhan energi per hari', utama: fmt(Math.round(t / 10) * 10, 0) + ' kkal', ket: 'Kira-kira sebanyak ini supaya berat badan tetap.', rinci: [['Energi dasar saat istirahat (BMR)', fmt(b, 0) + ' kkal'], ['Faktor kegiatan', fmt(+v.a, 3)]],
        langkah: ['BMR = 10 × berat + 6,25 × tinggi - 5 × umur ' + (v.jk === 'l' ? '+ 5' : '- 161') + ' = ' + fmt(b, 0) + ' kkal', 'Kebutuhan harian = BMR × ' + fmt(+v.a, 3) + ' = ' + fmt(t, 0) + ' kkal'],
        catatan: 'Memakai rumus Mifflin-St Jeor. Hasilnya bisa meleset sekitar 10%. Tidak berlaku untuk anak, ibu hamil atau menyusui, dan orang dengan penyakit tertentu. Untuk rencana makan, tanyakan ke ahli gizi atau dokter.' };
    }
  });

  A.kalk('hari-perkiraan-lahir', {
    isian: [
      { n: 'cara', t: 'seg', l: 'Yang kamu tahu', v: 'hpht', o: [['hpht', 'Hari pertama haid terakhir'], ['usg', 'Usia kehamilan dari USG']] },
      { n: 'h', t: 'tanggal', l: 'Hari pertama haid terakhir (HPHT)', v: function (A) { return A.iso(A.tambahHari(A.hariIni(), -84)); }, jika: 'cara=hpht' },
      { n: 's', l: 'Lama siklus haid', v: 28, s: 'hari', b: 'Rata-rata 28 hari. Dihitung dari hari pertama haid ke hari pertama haid berikutnya.', jika: 'cara=hpht' },
      { n: 'd', t: 'tanggal', l: 'Tanggal USG', v: function (A) { return A.iso(A.hariIni()); }, jika: 'cara=usg' },
      { n: 'm', l: 'Usia kehamilan saat USG', v: 8, s: 'minggu', jika: 'cara=usg' }, { n: 'x', l: 'Lebih berapa hari', v: 0, s: 'hari', jika: 'cara=usg' }
    ],
    hitung: function (v) {
      var awal, s = 28;
      if (v.cara === 'usg') { if (!v.d || !(v.m >= 0 && v.m <= 42)) return { galat: 'Isi tanggal USG dan usia kehamilannya (0 sampai 42 minggu).' }; awal = A.tambahHari(v.d, -(Math.round(v.m) * 7 + Math.round(v.x || 0))); }
      else { if (!v.h) return { galat: 'Isi tanggal hari pertama haid terakhir.' }; s = v.s; if (!(s >= 20 && s <= 45)) return { galat: 'Lama siklus biasanya 20 sampai 45 hari.' }; awal = A.tambahHari(v.h, Math.round(s) - 28); }
      var hpl = A.tambahHari(awal, 280), kini = A.bedaHari(awal, A.hariIni());
      if (kini < 0) return { galat: 'Tanggalnya ada di masa depan. Periksa lagi.' };
      if (kini > 320) return { galat: 'Tanggal itu sudah lebih dari 45 minggu lalu. Periksa lagi tahunnya.' };
      var mg = Math.floor(kini / 7), hr = kini % 7, tri = kini < 98 ? 1 : kini < 196 ? 2 : 3;
      return { label: 'Hari perkiraan lahir (HPL)', utama: A.tglPanjang(hpl, true), ket: kini <= 294 ? 'Hari ini usia kehamilan sekitar ' + mg + ' minggu ' + hr + ' hari, trimester ' + tri + '.' : 'Sudah melewati 42 minggu. Segera hubungi bidan atau dokter.',
        rinci: [['Sisa waktu', A.bedaHari(A.hariIni(), hpl) >= 0 ? A.bedaHari(A.hariIni(), hpl) + ' hari lagi' : 'lewat ' + -A.bedaHari(A.hariIni(), hpl) + ' hari'], ['Trimester 2 mulai', A.tglPanjang(A.tambahHari(awal, 98))], ['Trimester 3 mulai', A.tglPanjang(A.tambahHari(awal, 196))], ['Cukup bulan (37 minggu)', A.tglPanjang(A.tambahHari(awal, 259))], ['40 minggu', A.tglPanjang(hpl)], ['42 minggu', A.tglPanjang(A.tambahHari(awal, 294))]],
        langkah: v.cara === 'usg' ? ['HPL = tanggal USG + (280 hari - usia kehamilan saat USG)'] : ['HPL = HPHT + 280 hari' + (s !== 28 ? ', disesuaikan ' + (s > 28 ? '+' : '') + (Math.round(s) - 28) + ' hari karena siklusmu ' + Math.round(s) + ' hari' : '')],
        catatan: 'Hanya sebagian kecil bayi lahir tepat di hari perkiraan; lahir beberapa hari sebelum atau sesudahnya itu wajar. Tanggal dari USG trimester pertama lebih tepat. Tetap periksa kehamilan ke bidan atau dokter.' };
    }
  });

  A.kalk('kalkulator-masa-subur', {
    isian: [
      { n: 'h', t: 'tanggal', l: 'Hari pertama haid terakhir', v: function (A) { return A.iso(A.tambahHari(A.hariIni(), -10)); } },
      { n: 's', l: 'Lama siklus haid', v: 28, s: 'hari', b: 'Dari hari pertama haid ke hari pertama haid berikutnya.' }
    ],
    hitung: function (v) {
      var s = Math.round(v.s); if (!v.h) return { galat: 'Isi tanggal hari pertama haid terakhir.' }; if (!(s >= 21 && s <= 40)) return { galat: 'Perkiraan ini cocok untuk siklus 21 sampai 40 hari. Di luar itu, tanyakan ke bidan atau dokter.' };
      var baris = [], kini = A.hariIni(), d = v.h, n = 0, utama = null;
      while (A.bedaHari(A.tambahHari(d, s), kini) > 0 && n++ < 60) d = A.tambahHari(d, s);
      for (var i = 0; i < 6; i++) { var a = A.tambahHari(d, s * i), o = A.tambahHari(a, s - 14), x = { a: A.tambahHari(o, -5), b: A.tambahHari(o, 1), o: o, h: A.tambahHari(a, s) }; if (!utama && A.bedaHari(kini, x.b) >= 0) utama = x; baris.push({ sel: [A.tglPanjang(x.a) + ' - ' + A.tglPanjang(x.b), A.tglPanjang(x.o), A.tglPanjang(x.h)], aktif: x === utama }); }
      var pas = A.bedaHari(utama.a, kini) >= 0 && A.bedaHari(kini, utama.b) >= 0;
      return { label: pas ? 'Hari ini termasuk perkiraan masa subur' : 'Masa subur berikutnya', utama: utama.a.getUTCDate() + ' ' + A.BULAN[utama.a.getUTCMonth()] + ' - ' + A.tglPanjang(utama.b), ket: 'Perkiraan ovulasi ' + A.tglPanjang(utama.o, true) + '. Haid berikutnya sekitar ' + A.tglPanjang(utama.h) + '.', tabel: { judul: 'Enam siklus ke depan', kepala: ['Masa subur', 'Ovulasi', 'Haid berikutnya'], baris: baris }, langkah: ['Ovulasi terjadi sekitar 14 hari sebelum haid berikutnya: hari ke-' + (s - 14 + 1) + ' siklus', 'Masa subur = 5 hari sebelum ovulasi sampai 1 hari sesudahnya'], catatan: 'Hanya perkiraan. Siklus bisa maju atau mundur karena lelah, sakit, atau stres. Jangan dipakai sebagai satu-satunya cara mencegah kehamilan. Kalau siklusmu tidak teratur atau sudah setahun mencoba hamil, periksa ke dokter.' };
    }
  });

  A.kalk('umur-kucing-anjing', {
    isian: [{ n: 'j', t: 'seg', l: 'Hewan', v: 'kucing', o: [['kucing', 'Kucing'], ['kecil', 'Anjing kecil'], ['sedang', 'Anjing sedang'], ['besar', 'Anjing besar']] }, { n: 't', l: 'Umur', v: 3, s: 'tahun' }, { n: 'b', l: 'Lebih berapa bulan', v: 0, s: 'bulan' }],
    hitung: function (v) {
      var u = (v.t || 0) + (v.b || 0) / 12, k = { kucing: 4, kecil: 4, sedang: 5, besar: 6 }[v.j]; if (!(u > 0 && u <= 40)) return { galat: 'Isi umurnya antara 1 bulan dan 40 tahun.' };
      function m(x) { return x <= 1 ? 15 * x : x <= 2 ? 15 + 9 * (x - 1) : 24 + k * (x - 2); }
      var fase = v.j === 'kucing' ? (u < 1 ? 'anak' : u < 7 ? 'dewasa muda' : u < 11 ? 'dewasa matang' : 'lansia') : (u < 1 ? 'anak' : u < (v.j === 'besar' ? 6 : 8) ? 'dewasa' : 'lansia');
      return { label: 'Setara umur manusia', utama: fmt(m(u), 0) + ' tahun', chip: ['info', fase], tabel: { judul: 'Tabel umur', kepala: ['Umur hewan', 'Setara manusia'], baris: [0.5, 1, 2, 3, 5, 7, 10, 12, 15, 18].map(function (x) { return [x < 1 ? '6 bulan' : x + ' tahun', fmt(m(x), 0) + ' tahun']; }) }, langkah: ['Tahun pertama setara 15 tahun manusia', 'Tahun kedua menambah 9 tahun', 'Setiap tahun berikutnya menambah ' + k + ' tahun'], catatan: 'Pedoman umum yang dipakai dokter hewan. Ras, makanan, dan perawatan ikut menentukan.' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

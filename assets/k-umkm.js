/* Kalkulator PPh final UMKM 0,5% menurut PP 55/2022 yang diubah PP 20/2026. */
(function (w) {
  'use strict';
  var A = w.Alatku, f = A.fmt, B = A.BULAN, BATAS = 4.8e9, BEBAS = 5e8;
  function tahun() { var h = A.hariIni(); return h.getUTCMonth() === 11 && h.getUTCDate() > 15 ? h.getUTCFullYear() + 1 : h.getUTCFullYear(); }
  A.kalk('pph-final-umkm', {
    isian: [
      { n: 'j', t: 'pilih', l: 'Jenis usahamu', v: 'op', o: [['op', 'Usaha pribadi (orang pribadi)'], ['ptop', 'PT perorangan'], ['kop', 'Koperasi'], ['cv', 'CV, firma, atau BUMDes'], ['pt', 'PT biasa']] },
      { n: 'th', t: 'pilih', l: 'Tahun pajak', v: tahun, angka: 1, o: [2025, 2026, 2027, 2028, 2029, 2030].map(function (x) { return [String(x), String(x)]; }) }, { n: 'dt', t: 'teks', l: 'Tahun terdaftar NPWP badan', v: '2024', jika: 'j=kop|cv|pt', b: 'Lihat di surat keterangan terdaftar.' },
      { n: 'lalu', t: 'rp', l: 'Omzet tahun sebelumnya (boleh kosong)', v: '', b: 'Gabungkan omzet suami, istri, dan PT perorangan milik kalian.' },
      { n: 'c', t: 'seg', l: 'Omzet tahun ini', o: [['rata', 'Rata-rata per bulan'], ['bulan', 'Isi tiap bulan']], v: 'rata' }, { n: 'r', t: 'rp', l: 'Omzet per bulan', v: 60000000, jika: 'c=rata', b: 'Seluruh penjualan sebelum dikurangi modal.' }
    ].concat(B.map(function (b, i) { return { n: 'b' + i, t: 'rp', l: b, v: [42e6, 45e6, 70e6, 88e6, 51e6, 48e6, 55e6, 60e6, 52e6, 58e6, 62e6, 80e6][i], jika: 'c=bulan' }; })),
    cetak: true,
    hitung: function (v) {
      var th = Math.round(v.th) || tahun(), op = v.j === 'op', X = B.map(function (_, i) { var x = v.c === 'rata' ? v.r : v['b' + i]; return x > 0 ? x : 0; }), S = X.reduce(function (a, b) { return a + b; }, 0), habis = 0, L = [], ct = '';
      if (!(S > 0)) return { galat: 'Isi omzetnya dulu, yaitu seluruh penjualan sebelum dikurangi modal.' }; 
      if (v.j === 'cv' || v.j === 'pt' || v.j === 'kop') {
        var d = Math.round(+String(v.dt).trim()); if (!(d >= 1950 && d <= 2035)) return { galat: 'Isi tahun terdaftarnya, misalnya 2024.' }; var lama = v.j === 'pt' ? 3 : 4; habis = Math.max(d, 2018) + lama - 1; if (v.j === 'kop' && d <= 2026 && habis >= 2024 && habis <= 2029) habis = 2029;
        if (v.j !== 'kop' && d > 2026) return { label: 'PPh final 0,5%', utama: 'Tidak bisa dipakai', chip: ['bad', 'Pakai tarif umum'], ket: (v.j === 'pt' ? 'PT biasa' : 'CV, firma, dan BUMDes') + ' yang terdaftar sejak 22 April 2026 tidak termasuk lagi menurut PP 20 Tahun 2026.', catatan: 'Untuk badan dengan omzet sampai Rp50 miliar ada pengurangan tarif Pasal 31E. Tanyakan ke kantor pajak atau konsultan pajakmu.' };
        if (th > habis) return { label: 'PPh final 0,5%', utama: 'Sudah berakhir', chip: ['bad', 'Pakai tarif umum'], ket: 'Untuk ' + (v.j === 'pt' ? 'PT biasa' : v.j === 'kop' ? 'koperasi' : 'CV, firma, dan BUMDes') + ' yang terdaftar tahun ' + d + ', tarif ini bisa dipakai sampai tahun pajak ' + habis + '.', catatan: 'Badan usaha yang masa pakainya habis memakai pembukuan dan tarif umum PPh badan.' };
        ct = 'Tarif 0,5% bisa kamu pakai sampai tahun pajak ' + habis + (d === 2026 && v.j !== 'kop' ? ', asalkan terdaftar sebelum 22 April 2026' : '') + '. ';
      }
      if (v.lalu > BATAS) return { label: 'PPh final 0,5%', utama: 'Tidak bisa dipakai', chip: ['bad', 'Omzet di atas Rp4,8 miliar'], ket: 'Yang dilihat adalah omzet tahun sebelumnya. Karena sudah lewat Rp4,8 miliar, tahun ' + th + ' memakai tarif umum.', catatan: op ? 'Usaha pribadi dengan omzet di atas Rp4,8 miliar setahun juga wajib menyelenggarakan pembukuan.' : '' };
      var kum = 0, T = [], tot = 0, mulai = -1; X.forEach(function (x, i) { var a = kum; kum += x; var kena = op ? Math.max(0, kum - BEBAS) - Math.max(0, a - BEBAS) : x, p = Math.floor(kena * 0.005); if (kena > 0 && mulai < 0) mulai = i; tot += p; T.push({ sel: [B[i], f(x, 0), f(kum, 0), f(kena, 0), f(p, 0), p > 0 ? '15 ' + B[(i + 1) % 12] + ' ' + (th + (i === 11 ? 1 : 0)) : '-'], aktif: i === mulai }); });
      if (S > BATAS) ct += 'Omzet tahun ini lewat Rp4,8 miliar. Tarif 0,5% masih berlaku sampai Desember ' + th + ', lalu mulai ' + (th + 1) + ' memakai tarif umum. ';
      L = op ? ['Omzet setahun = Rp' + f(S, 0), 'Yang bebas pajak = Rp500.000.000 pertama', 'Yang kena pajak = Rp' + f(S, 0) + ' - Rp500.000.000 = Rp' + f(Math.max(0, S - BEBAS), 0), 'PPh = 0,5% × Rp' + f(Math.max(0, S - BEBAS), 0) + ' = Rp' + f(tot, 0)] : ['Omzet setahun = Rp' + f(S, 0), 'Batas bebas Rp500 juta hanya untuk orang pribadi, jadi semua omzetnya dihitung', 'PPh = 0,5% × Rp' + f(S, 0) + ' = Rp' + f(tot, 0)];
      return { label: 'PPh final tahun ' + th, utama: A.rp(tot), chip: tot ? null : ['ok', 'Bebas pajak'], ket: tot ? (op ? 'Baru mulai dibayar untuk omzet bulan ' + B[mulai] + ', setelah totalnya lewat Rp500 juta.' : 'Kira-kira ' + A.rp(tot / 12) + ' per bulan.') : 'Omzet setahunnya belum lewat Rp500 juta. Tidak ada yang disetor, tetapi tetap dilaporkan di SPT Tahunan.',
        rinci: [['Omzet setahun', A.rp(S)]].concat(op ? [['Bebas pajak', A.rp(Math.min(S, BEBAS))], ['Kena pajak', A.rp(Math.max(0, S - BEBAS))]] : [], [['Tarif', '0,5% dari omzet'], ['Dibandingkan omzet', f(tot / S * 100, 2) + '%']]), langkah: L, tabel: { judul: 'Setoran tiap bulan', kepala: ['Bulan', 'Omzet', 'Jumlah sampai bulan ini', 'Kena pajak', 'PPh 0,5%', 'Setor paling lambat'], kanan: [1, 2, 3, 4], baris: T }, catatan: ct + 'Hitungan ini memakai PP 55 Tahun 2022 yang diubah dengan PP 20 Tahun 2026. Untuk keputusan resmi, tanyakan ke Kring Pajak 1500200 atau kantor pajakmu.' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

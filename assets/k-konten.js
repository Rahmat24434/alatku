/* Kalkulator konten: engagement rate, syarat monetisasi YouTube, dan perkiraan penghasilan YouTube. */
(function (w) {
  'use strict';
  var A = w.Alatku, rp = A.rp, fmt = A.fmt;

  A.kalk('engagement-rate', {
    isian: [
      { n: 'cara', t: 'seg', l: 'Dihitung dari', v: 'pengikut', o: [['pengikut', 'Jumlah pengikut'], ['jangkauan', 'Jangkauan atau tayangan']], b: 'Pakai jangkauan untuk menilai satu postingan, pakai pengikut untuk membandingkan akun.' },
      { n: 'pg', l: 'Jumlah pengikut', v: 5000, jika: 'cara=pengikut' },
      { n: 'jk', l: 'Jangkauan atau tayangan', v: 12000, jika: 'cara=jangkauan' },
      { n: 'ps', l: 'Jumlah postingan yang dihitung', v: 10, b: 'Isi 1 kalau hanya menilai satu postingan.' },
      { n: 'sk', l: 'Total suka', v: 1800 }, { n: 'km', l: 'Total komentar', v: 120 }, { n: 'bg', l: 'Total dibagikan', v: 60 }, { n: 'sm', l: 'Total disimpan', v: 90 }
    ],
    hitung: function (v) {
      var i = (v.sk || 0) + (v.km || 0) + (v.bg || 0) + (v.sm || 0), n = v.ps || 1, dasar = v.cara === 'pengikut' ? v.pg : v.jk; if (!(dasar > 0)) return { galat: v.cara === 'pengikut' ? 'Isi jumlah pengikutnya dulu.' : 'Isi jangkauan atau tayangannya dulu.' };
      var per = i / n, er = v.cara === 'pengikut' ? per / dasar * 100 : i / dasar * 100;
      return { label: 'Engagement rate', utama: A.pct(er, 2), ket: v.cara === 'pengikut' ? 'Rata-rata ' + fmt(Math.round(per)) + ' interaksi per postingan dari ' + fmt(dasar) + ' pengikut.' : 'Dari ' + fmt(dasar) + ' orang yang melihat, ' + fmt(i) + ' kali berinteraksi.', rinci: [['Total interaksi', fmt(i), 'tebal'], ['Rata-rata per postingan', fmt(Math.round(per))], ['Porsi suka', i ? A.pct((v.sk || 0) / i * 100, 0) : '-'], ['Porsi komentar, bagikan, dan simpan', i ? A.pct((i - (v.sk || 0)) / i * 100, 0) : '-'], ['Interaksi per postingan untuk naik 1%', fmt(Math.ceil((er + 1) / 100 * dasar / (v.cara === 'pengikut' ? 1 : n)))]], langkah: ['Interaksi = ' + [v.sk || 0, v.km || 0, v.bg || 0, v.sm || 0].map(function (x) { return fmt(x); }).join(' + ') + ' = ' + fmt(i), v.cara === 'pengikut' ? 'Engagement rate = (' + fmt(i) + ' ÷ ' + fmt(n) + ' postingan) ÷ ' + fmt(dasar) + ' × 100% = ' + A.pct(er, 2) : 'Engagement rate = ' + fmt(i) + ' ÷ ' + fmt(dasar) + ' × 100% = ' + A.pct(er, 2)] };
    }
  });

  A.kalk('monetisasi-youtube', {
    isian: [
      { n: 'kapan', t: 'seg', l: 'Kapan mendaftar', v: 'baru', o: [['lama', 'Sebelum 1 Februari 2027'], ['baru', 'Mulai 1 Februari 2027']] },
      { n: 'sub', l: 'Subscriber sekarang', v: 640 }, { n: 'jam', l: 'Jam tayang publik 12 bulan terakhir', v: 2100, s: 'jam', b: 'Lihat di YouTube Studio, menu Penghasilan. Tayangan dari feed Shorts tidak dihitung.' }, { n: 'sh', l: 'Tayangan Shorts 90 hari terakhir', v: 150000 },
      { n: 'ts', l: 'Tambahan subscriber per bulan', v: 80 }, { n: 'tj', l: 'Tambahan jam tayang per bulan', v: 450, s: 'jam' }
    ],
    hitung: function (v) {
      var bj = v.kapan === 'baru' ? 8000 : 4000, bs = v.kapan === 'baru' ? 20e6 : 10e6, s = v.sub || 0, j = v.jam || 0, h = v.sh || 0, ok = s >= 1000 && (j >= bj || h >= bs), fan = s >= 500 && (j >= 3000 || h >= 3e6);
      function bln(k, t) { return k <= 0 ? 0 : t > 0 ? Math.ceil(k / t) : Infinity; } var ms = bln(1000 - s, v.ts), mj = j >= bj || h >= bs ? 0 : bln(bj - j, v.tj), tj12 = (v.tj || 0) * 12, sulit = mj > 0 && tj12 < bj && j < bj, m = Math.max(ms, sulit ? Infinity : mj);
      function st(a, b) { return a >= b ? 'terpenuhi' : fmt(Math.min(100, a / b * 100), 0) + '%, kurang ' + fmt(b - a, 0); }
      return { label: 'Bagi hasil iklan', utama: ok ? 'Sudah memenuhi' : 'Belum memenuhi', chip: ok ? ['good', 'Bisa mendaftar'] : null, ket: ok ? 'Daftarkan kanalmu lewat YouTube Studio, menu Penghasilan. Kontennya masih ditinjau sebelum diterima.' : isFinite(m) ? 'Dengan tambahan sebanyak itu, syaratnya terpenuhi sekitar ' + m + ' bulan lagi.' : sulit ? 'Tambahan ' + fmt(v.tj || 0) + ' jam per bulan baru ' + fmt(tj12) + ' jam setahun, masih di bawah ' + fmt(bj) + ' jam. Jam yang lebih tua dari 12 bulan hangus, jadi tambahannya perlu sekitar ' + fmt(Math.ceil(bj / 12)) + ' jam per bulan.' : 'Isi tambahan per bulannya untuk melihat perkiraan waktunya.', rinci: [['Subscriber, syarat 1.000', st(s, 1000)], ['Jam tayang publik, syarat ' + fmt(bj), st(j, bj)], ['atau tayangan Shorts, syarat ' + fmt(bs / 1e6) + ' juta', st(h, bs)], ['Fitur dukungan penonton dan belanja', fan ? 'angkanya terpenuhi' : 'belum: 500 subscriber dan 3.000 jam atau 3 juta tayangan Shorts', 'tebal']] };
    }
  });

  A.kalk('penghasilan-youtube', {
    isian: [
      { n: 'tv', l: 'Tayangan video panjang per bulan', v: 100000, cip: [10000, 50000, 100000, 1000000] }, { n: 'rv', t: 'rp', l: 'RPM video panjang', v: 12000, b: 'Pendapatan per 1.000 tayangan setelah dipotong YouTube. Angka awal hanya contoh, lihat angkamu di YouTube Studio, menu Analytics, tab Penghasilan.' },
      { n: 'ts', l: 'Tayangan Shorts per bulan', v: 0 }, { n: 'rs', t: 'rp', l: 'RPM Shorts', v: 500, b: 'Biasanya jauh lebih kecil daripada video panjang.' }, { n: 'ln', t: 'rp', l: 'Penghasilan lain per bulan', v: 0, b: 'Misalnya sponsor, membership, atau afiliasi.' }, { n: 'by', t: 'rp', l: 'Biaya membuat konten per bulan', v: 0 }
    ],
    hitung: function (v) {
      var a = (v.tv || 0) / 1000 * (v.rv || 0), b = (v.ts || 0) / 1000 * (v.rs || 0), t = a + b + (v.ln || 0), n = t - (v.by || 0); if (!(t > 0)) return { galat: 'Isi tayangan dan RPM-nya dulu.' };
      function perlu(x) { return v.rv > 0 ? fmt(Math.ceil(Math.max(0, x - b - (v.ln || 0)) / v.rv * 1000)) + ' tayangan' : '-'; }
      return { label: 'Perkiraan per bulan', utama: rp(n), chip: n < 0 ? ['crit', 'Masih rugi'] : null, ket: 'Sekitar ' + rp(n * 12) + ' setahun, sebelum pajak dan biaya bank.', rinci: [['Iklan video panjang', rp(a)], ['Iklan Shorts', rp(b)], ['Penghasilan lain', rp(v.ln || 0)], ['Biaya konten', rp(v.by || 0)], ['Per 1.000 tayangan video panjang', rp(v.rv || 0)], ['Untuk Rp1 juta per bulan perlu', perlu(1e6), 'tebal'], ['Untuk Rp5 juta per bulan perlu', perlu(5e6), 'tebal'], ['Untuk Rp10 juta per bulan perlu', perlu(1e7), 'tebal']], langkah: ['Video panjang = ' + fmt(v.tv || 0) + ' ÷ 1.000 × ' + rp(v.rv || 0) + ' = ' + rp(a)].concat(b ? ['Shorts = ' + fmt(v.ts) + ' ÷ 1.000 × ' + rp(v.rs) + ' = ' + rp(b)] : []) };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Simulasi kredit motor dan mobil: bunga flat dari brosur, uang muka, biaya awal, dan pemeriksa brosur. */
(function (w) {
  'use strict';
  var A = w.Alatku, rp = A.rp, f = A.fmt;
  function anuitas(p, i, n) { return i ? p * i / (1 - Math.pow(1 + i, -n)) : p / n; }
  function laju(p, c, n) { var a = 0, b = 1, m = 0; for (var k = 0; k < 80; k++) { m = (a + b) / 2; if (anuitas(p, m, n) > c) b = m; else a = m; } return m; }
  function naik(n) { return Math.ceil(n / 1000 - 1e-9) * 1000; }
  function spek(o) {
    return {
      isian: [
        { n: 'mode', t: 'seg', l: 'Mau menghitung apa?', v: 'hitung', o: [['hitung', 'Angsuran per bulan'], ['brosur', 'Bunga dari brosur dealer']] },
        { n: 'h', t: 'rp', l: 'Harga ' + o.nama + ' (OTR)', v: o.harga },
        { n: 'dp', t: 'rp', l: 'Uang muka murni', v: o.dp, b: 'Yang mengurangi harga, bukan total bayar pertama.' },
        { n: 'n', l: 'Lama kredit', v: o.tenor, s: 'bulan', cip: o.pilihan },
        { n: 'b', l: 'Bunga flat', v: o.bunga, s: o.per === 'bulan' ? '% per bulan' : '% per tahun', jika: 'mode=hitung', b: 'Tanyakan ke dealer. Kalau yang tertulis hanya angsurannya, pakai pilihan Bunga dari brosur dealer.' },
        { n: 'c', t: 'rp', l: 'Angsuran di brosur', v: o.angsur, jika: 'mode=brosur' },
        { n: 'adm', t: 'rp', l: 'Biaya admin dan asuransi yang dibayar di awal', v: o.admin },
        { n: 'muka', t: 'seg', l: 'Angsuran pertama', v: o.muka, o: [['ya', 'Dibayar di awal'], ['tidak', 'Sebulan kemudian']] }
      ],
      hitung: function (v) {
        var n = Math.round(v.n), pokok = v.h - v.dp; if (!(v.h > 0) || !(n > 0)) return { galat: 'Isi harga dan lama kreditnya dulu.' }; if (!(v.dp >= 0) || pokok <= 0) return { galat: 'Uang mukanya harus lebih kecil dari harga.' }; if (n > 120) return { galat: 'Lama kredit paling panjang 120 bulan.' };
        var bl = o.per === 'bulan' ? v.b / 100 : v.b / 1200, c, brosur = v.mode === 'brosur';
        if (brosur) { c = v.c; if (!(c * n >= pokok)) return { galat: 'Angsuran kali lama kredit lebih kecil dari utangnya. Periksa lagi angka di brosur.' }; bl = (c * n - pokok) / pokok / n; } else { if (!(v.b >= 0)) return { galat: 'Isi bunga flatnya.' }; c = naik((pokok + pokok * bl * n) / n); }
        // angsuran di awal berarti utang yang berjalan sebenarnya lebih kecil
        var depan = v.muka === 'ya', ef = c * n > pokok ? (depan ? laju(pokok - c, c, n - 1) : laju(pokok, c, n)) * 1200 : 0, awal = v.dp + v.adm + (depan ? c : 0), total = v.dp + v.adm + c * n, lebih = total - v.h;
        return {
          label: brosur ? 'Bunga flat di brosur itu' : 'Angsuran per bulan', utama: brosur ? A.pct(bl * 100, 2) + ' per bulan' : rp(c), ket: brosur ? 'Sama dengan ' + A.pct(bl * 1200, 1) + ' per tahun flat, atau bunga efektif ' + A.pct(ef, 1) + ' per tahun.' : 'Selama ' + n + ' bulan. Bunga flat itu setara bunga efektif ' + A.pct(ef, 1) + ' per tahun.',
          rinci: [['Uang muka', rp(v.dp) + ' (' + A.pct(v.dp / v.h * 100, 1) + ')'], ['Utang pokok', rp(pokok)], ['Total bunga', rp(c * n - pokok)], ['Dibayar di awal', rp(awal), 'tebal'], ['Total sampai lunas', rp(total), 'tebal'], ['Lebih mahal dari tunai', rp(lebih) + ' (' + A.pct(lebih / v.h * 100, 1) + ')'], ['Penghasilan yang disarankan', 'mulai ' + rp(naik(c / 0.3)) + ' per bulan']],
          tabel: brosur ? null : { judul: 'Perbandingan lama kredit', kepala: ['Lama', 'Angsuran', 'Total bunga', 'Total sampai lunas'], kanan: [1, 2, 3], baris: o.pilihan.map(function (t) { var a = naik((pokok + pokok * bl * t) / t); return [t + ' bulan', rp(a), rp(a * t - pokok), rp(v.dp + v.adm + a * t)]; }) },
          catatan: 'Penghasilan yang disarankan memakai patokan cicilan paling banyak 30% dari penghasilan. Angka resmi tetap dari perjanjian kredit leasing atau bank.'
        };
      }
    };
  }
  A.kalk('simulasi-kredit-motor', spek({ nama: 'motor', harga: 20000000, dp: 4000000, tenor: 35, pilihan: [11, 17, 23, 29, 35], bunga: 2, per: 'bulan', angsur: 850000, admin: 500000, muka: 'tidak' }));
  A.kalk('simulasi-kredit-mobil', spek({ nama: 'mobil', harga: 250000000, dp: 50000000, tenor: 48, pilihan: [12, 24, 36, 48, 60], bunga: 5, per: 'tahun', angsur: 5200000, admin: 10000000, muka: 'ya' }));
})(typeof window !== 'undefined' ? window : globalThis);

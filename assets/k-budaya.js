/* Weton Jawa, zodiak, dan shio. Hari pasaran dan wuku dihitung dari penanggalan; tafsirnya hanya tradisi. */
(function (w) {
  'use strict';
  var A = w.Alatku;
  var PAS = ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'], NP = [5, 9, 7, 4, 8], NH = [5, 4, 3, 7, 8, 6, 9];
  var WUKU = ['Sinta', 'Landep', 'Wukir', 'Kurantil', 'Tolu', 'Gumbreg', 'Warigalit', 'Warigagung', 'Julungwangi', 'Sungsang', 'Galungan', 'Kuningan', 'Langkir', 'Mandasiya', 'Julungpujut', 'Pahang', 'Kuruwelut', 'Marakeh', 'Tambir', 'Medangkungan', 'Maktal', 'Wuye', 'Manahil', 'Prangbakat', 'Bala', 'Wugu', 'Wayang', 'Kulawu', 'Dukut', 'Watugunung'];
  // 17 Agustus 1945 = Jumat Legi; 20 April 2025 = Minggu awal wuku Galungan
  A.weton = function (d) { var j = A.jdn(d), h = d.getUTCDay(), p = j % 5; var min = Date.UTC(2025, 3, 20) / 86400000 + 2440588; return { hari: A.HARI[h], pasaran: PAS[p], nama: A.HARI[h] + ' ' + PAS[p], nh: NH[h], np: NP[p], neptu: NH[h] + NP[p], wuku: WUKU[(((Math.floor((j - min) / 7) + 10) % 30) + 30) % 30] }; };
  var JODOH = [['Pesthi', 'rukun dan tenteram sampai tua'], ['Pegat', 'sering diuji masalah, perlu banyak bicara terbuka'], ['Ratu', 'disegani tetangga dan hidupnya serasi'], ['Jodoh', 'cocok dan bisa saling menerima'], ['Topo', 'susah di awal, membaik setelah sabar melewatinya'], ['Tinari', 'mudah mencari rezeki dan jarang kekurangan'], ['Padu', 'sering beda pendapat, tetapi jarang sampai berpisah'], ['Sujanan', 'rawan cemburu dan salah paham, jaga kepercayaan']];
  A.kalk('kalkulator-weton', {
    isian: [
      { n: 'd', t: 'tanggal', l: 'Tanggal lahir', v: '1995-08-17' },
      { n: 'm', t: 'centang', l: 'Lahir setelah magrib', v: false, b: 'Dalam hitungan Jawa hari berganti saat magrib.' },
      { n: 'p', t: 'tanggal', l: 'Tanggal lahir pasangan (boleh kosong)', v: '' }
    ],
    hitung: function (v) {
      if (!v.d) return { galat: 'Isi tanggal lahirnya dulu.' };
      var x = A.weton(v.m ? A.tambahHari(v.d, 1) : v.d), kini = A.hariIni(), sel = ((A.jdn(kini) - A.jdn(v.m ? A.tambahHari(v.d, 1) : v.d)) % 35 + 35) % 35, lanjut = [];
      for (var i = 0; i < 6; i++) lanjut.push([A.tglPanjang(A.tambahHari(kini, (sel ? 35 - sel : 0) + 35 * i)), x.nama]);
      var r = { label: 'Weton', utama: x.nama, chip: ['info', 'Neptu ' + x.neptu], ket: 'Lahir ' + A.tglPanjang(v.d, true) + (v.m ? ' setelah magrib, jadi dihitung hari berikutnya.' : '.'), rinci: [['Neptu hari ' + x.hari, String(x.nh)], ['Neptu pasaran ' + x.pasaran, String(x.np)], ['Jumlah neptu', String(x.neptu), 'tebal'], ['Wuku', x.wuku]], tabel: { judul: 'Weton berikutnya (setiap 35 hari)', kepala: ['Tanggal', 'Weton'], baris: lanjut } };
      if (v.p) { var y = A.weton(v.p), j = x.neptu + y.neptu, k = JODOH[j % 8]; r.rinci.push(['Weton pasangan', y.nama + ' (neptu ' + y.neptu + ')'], ['Jumlah neptu berdua', String(j)], ['Menurut primbon', k[0] + ': ' + k[1], 'penuh']); r.catatan = 'Tafsir jodoh berasal dari primbon Jawa dan hanya tradisi, bukan penentu nasib. Cocok tidaknya pasangan bergantung pada kalian berdua.'; }
      else r.catatan = 'Isi tanggal lahir pasangan untuk melihat jumlah neptu berdua menurut primbon.';
      return r;
    }
  });

  var ZOD = [[120, 'Capricorn'], [219, 'Aquarius'], [321, 'Pisces'], [420, 'Aries'], [521, 'Taurus'], [621, 'Gemini'], [723, 'Cancer'], [823, 'Leo'], [923, 'Virgo'], [1023, 'Libra'], [1122, 'Scorpio'], [1222, 'Sagitarius'], [1300, 'Capricorn']];
  var RENT = { Capricorn: '22 Desember - 19 Januari', Aquarius: '20 Januari - 18 Februari', Pisces: '19 Februari - 20 Maret', Aries: '21 Maret - 19 April', Taurus: '20 April - 20 Mei', Gemini: '21 Mei - 20 Juni', Cancer: '21 Juni - 22 Juli', Leo: '23 Juli - 22 Agustus', Virgo: '23 Agustus - 22 September', Libra: '23 September - 22 Oktober', Scorpio: '23 Oktober - 21 November', Sagitarius: '22 November - 21 Desember' };
  var SHIO = ['Tikus', 'Kerbau', 'Macan', 'Kelinci', 'Naga', 'Ular', 'Kuda', 'Kambing', 'Monyet', 'Ayam', 'Anjing', 'Babi'], UNSUR = ['Kayu', 'Kayu', 'Api', 'Api', 'Tanah', 'Tanah', 'Logam', 'Logam', 'Air', 'Air'];
  // tanggal Tahun Baru Imlek 1930-2040 (bulan*100 + tanggal)
  var IMLEK = [130, 217, 206, 126, 214, 204, 124, 211, 131, 219, 208, 127, 215, 205, 125, 213, 202, 122, 210, 129, 217, 206, 127, 214, 203, 124, 212, 131, 218, 208, 128, 215, 205, 125, 213, 202, 121, 209, 130, 217, 206, 127, 215, 203, 123, 211, 131, 218, 207, 128, 216, 205, 125, 213, 202, 220, 209, 129, 217, 206, 127, 215, 204, 123, 210, 131, 219, 207, 128, 216, 205, 124, 212, 201, 122, 209, 129, 218, 207, 126, 214, 203, 123, 210, 131, 219, 208, 128, 216, 205, 125, 212, 201, 122, 210, 129, 217, 206, 126, 213, 203, 123, 211, 131, 219, 208, 128, 215, 204, 124, 212];
  A.kalk('cek-zodiak-shio', {
    isian: [{ n: 'd', t: 'tanggal', l: 'Tanggal lahir', v: '1998-10-05' }],
    hitung: function (v) {
      if (!v.d) return { galat: 'Isi tanggal lahirnya dulu.' };
      var t = v.d.getUTCFullYear(), md = (v.d.getUTCMonth() + 1) * 100 + v.d.getUTCDate(), z = ZOD.filter(function (x) { return md < x[0]; })[0][1], kini = A.hariIni();
      if (t < 1930 || t > 2040) return { galat: 'Tahun lahir yang didukung 1930 sampai 2040.' };
      var im = IMLEK[t - 1930], y = md < im ? t - 1 : t, s = SHIO[((y - 4) % 12 + 12) % 12], u = UNSUR[((y - 4) % 10 + 10) % 10];
      var umur = kini.getUTCFullYear() - t - ((kini.getUTCMonth() + 1) * 100 + kini.getUTCDate() < md ? 1 : 0), ul = new Date(Date.UTC(kini.getUTCFullYear(), v.d.getUTCMonth(), v.d.getUTCDate())); if (ul < kini) ul = new Date(Date.UTC(kini.getUTCFullYear() + 1, v.d.getUTCMonth(), v.d.getUTCDate()));
      return { label: 'Zodiak dan shio', utama: z + ', shio ' + s, ket: 'Lahir ' + A.tglPanjang(v.d, true) + '.', rinci: [['Rentang ' + z, RENT[z]], ['Unsur shio', u + ' (' + u + ' ' + s + ')'], ['Tahun Imlek saat lahir', String(y) + ', mulai ' + (function () { var q = y === t ? im : IMLEK[y - 1930]; return q ? (q % 100) + ' ' + A.BULAN[Math.floor(q / 100) - 1] + ' ' + y : String(y); })()], ['Weton', A.weton(v.d).nama], ['Umur sekarang', umur >= 0 ? umur + ' tahun' : 'belum lahir'], ['Ulang tahun berikutnya', A.tglPanjang(ul, true)]], catatan: md < im ? 'Kamu lahir sebelum Imlek ' + t + ', jadi shionya masih mengikuti tahun ' + y + '.' : null };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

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
  // ---------- shio menghadapi tahun tertentu ----------
  // hubungan antarshio menurut tradisi: 0 Tikus ... 11 Babi
  function ada(L, a, b) { return L.some(function (p) { return p.indexOf(a) >= 0 && p.indexOf(b) >= 0 && a !== b; }); }
  A.SHIO = { nama: SHIO, imlek: IMLEK, hubungan: function (s, y) {
    var R = []; if (s === y) R.push('tahun'); if ((s - y + 12) % 12 === 6) R.push('chong'); if (ada([[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]], s, y)) R.push('hai'); if (ada([[0, 3], [2, 5, 8], [1, 7, 10]], s, y) || (s === y && [4, 6, 9, 11].indexOf(s) >= 0)) R.push('xing'); if (ada([[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]], s, y)) R.push('po');
    if (ada([[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]], s, y)) R.push('liuhe'); if (s !== y && (s - y + 12) % 4 === 0) R.push('sanhe'); return R; } };
  var HUB = { tahun: ['Tahun shio sendiri', 'Disebut tahun kelahiran. Tradisi menyarankan tidak terburu-buru mengambil keputusan besar.'], chong: ['Ciong besar', 'Shio yang berseberangan dengan shio tahun ini. Tradisi mengaitkannya dengan banyak perubahan, misalnya pindah kerja atau pindah rumah.'], hai: ['Ciong kecil (hai)', 'Tradisi menyarankan lebih hati-hati memilih rekan dan menjaga ucapan.'], xing: ['Ciong kecil (xing)', 'Tradisi menyarankan menjaga kesehatan, aturan, dan surat-surat penting.'], po: ['Ciong kecil (po)', 'Tradisi menyarankan menjaga hubungan dan pengeluaran.'], liuhe: ['Pasangan serasi', 'Shio yang dianggap paling cocok dengan shio tahun ini, sering dikaitkan dengan bertemu orang yang membantu.'], sanhe: ['Satu kelompok serasi', 'Shio yang dianggap sejalan dengan shio tahun ini, baik untuk bekerja sama.'] };
  var LAHIR = { Kayu: 'Api', Api: 'Tanah', Tanah: 'Logam', Logam: 'Air', Air: 'Kayu' }, TAKLUK = { Kayu: 'Tanah', Tanah: 'Air', Air: 'Api', Api: 'Logam', Logam: 'Kayu' };
  A.kalk('shio-2027', {
    isian: [{ n: 'd', t: 'tanggal', l: 'Tanggal lahir', v: '1997-08-17' }, { n: 't', t: 'pilih', angka: true, l: 'Tahun yang dilihat', v: 2027, o: [[2026, '2026 (Kuda Api)'], [2027, '2027 (Kambing Api)'], [2028, '2028 (Monyet Tanah)'], [2029, '2029 (Ayam Tanah)'], [2030, '2030 (Anjing Logam)']] }],
    hitung: function (v) {
      if (!v.d) return { galat: 'Isi tanggal lahirnya dulu.' }; var t = v.d.getUTCFullYear(), md = (v.d.getUTCMonth() + 1) * 100 + v.d.getUTCDate(); if (t < 1930 || t > 2030) return { galat: 'Tahun lahir yang didukung 1930 sampai 2030.' };
      var im = IMLEK[t - 1930], y = md < im ? t - 1 : t, s = ((y - 4) % 12 + 12) % 12, u = UNSUR[((y - 4) % 10 + 10) % 10], ys = ((v.t - 4) % 12 + 12) % 12, yu = UNSUR[((v.t - 4) % 10 + 10) % 10], H = A.SHIO.hubungan(s, ys), buruk = H.filter(function (x) { return ['tahun', 'chong', 'hai', 'xing', 'po'].indexOf(x) >= 0; }), m = IMLEK[v.t - 1930], a = IMLEK[v.t + 1 - 1930], hr = function (n, th) { return (n % 100) + ' ' + A.BULAN[Math.floor(n / 100) - 1] + ' ' + th; }, akhir = A.tambahHari(new Date(Date.UTC(v.t + 1, Math.floor(a / 100) - 1, a % 100)), -1);
      var un = u === yu ? 'sama, jadi saling menguatkan' : LAHIR[u] === yu ? u + ' menghidupkan ' + yu : LAHIR[yu] === u ? yu + ' menghidupkan ' + u : TAKLUK[u] === yu ? u + ' mengendalikan ' + yu : yu + ' mengendalikan ' + u;
      var R = [['Shio dan unsurmu', SHIO[s] + ' ' + u], ['Tahun ' + v.t, SHIO[ys] + ' ' + yu], ['Unsur kalian', un]]; H.forEach(function (x) { R.push([HUB[x][0], HUB[x][1], 'panjang penuh']); }); if (!H.length) R.push(['Hubungan', 'Netral. Tidak ada hubungan khusus dengan shio tahun ini.', 'panjang penuh']);
      return { label: 'Shio ' + SHIO[s] + ' di tahun ' + SHIO[ys], utama: buruk.length ? (H.indexOf('chong') >= 0 ? 'Ciong besar' : H.indexOf('tahun') >= 0 ? 'Tahun shio sendiri' : 'Ciong kecil') : H.length ? 'Cocok' : 'Netral', chip: [buruk.length ? 'warn' : H.length ? 'ok' : 'info', SHIO[s] + ' ' + u], ket: 'Tahun ' + SHIO[ys] + ' ' + yu + ' berlangsung ' + hr(m, v.t) + ' sampai ' + A.tglPanjang(akhir) + '.', rinci: R, catatan: (md < im ? 'Kamu lahir sebelum Imlek ' + t + ', jadi shionya masih ' + SHIO[s] + '. ' : '') + 'Ini tradisi Tionghoa untuk hiburan dan pengingat, bukan kepastian.' };
    }
  });

  // tanggal Hijriah cara hitungan tabel, bisa berbeda satu hari dari ketetapan pemerintah
  A.hijriah = function (d) { var l = A.jdn(d) - 1948440 + 10632, n = Math.floor((l - 1) / 10631); l = l - 10631 * n + 354; var j = Math.floor((10985 - l) / 5316) * Math.floor(50 * l / 17719) + Math.floor(l / 5670) * Math.floor(43 * l / 15238); l = l - Math.floor((30 - j) / 15) * Math.floor(17719 * j / 50) - Math.floor(j / 16) * Math.floor(15238 * j / 43) + 29; var m = Math.floor(24 * l / 709); return { t: l - Math.floor(709 * m / 24), b: m, h: 30 * n + j - 30 }; };
  A.dariHijriah = function (h, b, t) { var j = Math.floor((11 * h + 3) / 30) + 354 * h + 30 * b - Math.floor((b - 1) / 2) + t + 1948440 - 385; return new Date((j - 2440588) * 86400000); };
  var BLH = ['Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jumadilawal', 'Jumadilakhir', 'Rajab', 'Syakban', 'Ramadan', 'Syawal', 'Zulkaidah', 'Zulhijah'];
  A.hijriahPanjang = function (d) { var x = A.hijriah(d); return x.t + ' ' + BLH[x.b - 1] + ' ' + x.h + ' H'; };

  // Tambahan harinya sesuai rumus hari dan pasaran yang dipakai turun-temurun (nelusarlu, mitusaro, masarma, rosarma, patsarpat, jisarlu, nemsarma)
  var ACARA = {
    jawa: [[0, 'Geblag, hari wafat'], [2, 'Nelung dina, hari ke-3'], [6, 'Mitung dina, hari ke-7'], [39, 'Matang puluh, hari ke-40'], [99, 'Nyatus, hari ke-100'], [353, 'Mendhak pisan, setahun Jawa'], [707, 'Mendhak pindho, dua tahun Jawa'], [999, 'Nyewu, hari ke-1.000']],
    banjar: [[0, 'Turun tanah, hari pemakaman'], [2, 'Maniga hari, hari ke-3'], [6, 'Mamitung hari, hari ke-7'], [24, 'Manyalawi, hari ke-25'], [39, 'Mamatang puluh, hari ke-40'], [99, 'Manyaratus, hari ke-100'], ['h1', 'Mahaul, setahun Hijriah']],
    umum: [[0, 'Hari wafat'], [2, 'Hari ke-3'], [6, 'Hari ke-7'], [39, 'Hari ke-40'], [99, 'Hari ke-100'], ['h1', 'Haul pertama'], ['h2', 'Haul kedua'], [999, 'Hari ke-1.000']]
  };
  A.kalk('hitung-selamatan', {
    isian: [
      { n: 'd', t: 'tanggal', l: 'Tanggal wafat', v: function (A) { return A.iso(A.tambahHari(A.hariIni(), -30)); } },
      { n: 'm', t: 'centang', l: 'Wafat setelah magrib', v: false, b: 'Hitungan Jawa dan Hijriah berganti hari saat magrib.' },
      { n: 'a', t: 'seg', l: 'Tradisi', o: [['jawa', 'Jawa'], ['banjar', 'Banjar'], ['umum', 'Umum']], v: 'jawa' }
    ],
    hitung: function (v) {
      if (!v.d) return { galat: 'Isi tanggal wafatnya dulu.' }; var d0 = v.m ? A.tambahHari(v.d, 1) : v.d, kini = A.hariIni(), h = A.hijriah(d0), depan = null, L = [];
      ACARA[v.a].forEach(function (x) { var d; if (typeof x[0] === 'string') { var th = h.h + +x[0].slice(1); d = A.dariHijriah(th, h.b, Math.min(h.t, 29)); } else d = A.tambahHari(d0, x[0]); var s = A.bedaHari(kini, d), w = A.weton(d); if (s >= 0 && !depan && x[0] !== 0) depan = [x[1], d, s, w]; L.push({ sel: [x[1], A.tglPanjang(d, true), w.pasaran, s === 0 ? 'Hari ini' : s > 0 ? A.fmt(s, 0) + ' hari lagi' : 'Sudah lewat'], aktif: depan && depan[1] === d, d: d, n: x[1] }); });
      var r = depan ? { label: depan[0], utama: A.tglPanjang(depan[1], true), chip: ['info', depan[3].nama], ket: depan[2] === 0 ? 'Jatuh hari ini.' : A.fmt(depan[2], 0) + ' hari lagi.' } : { label: 'Semua peringatan sudah lewat', utama: A.fmt(A.bedaHari(d0, kini) + 1, 0) + ' hari', ket: 'sejak hari wafat, dihitung mulai hari itu sebagai hari ke-1.' };
      r.rinci = [['Hari wafat', A.weton(d0).nama + ', ' + A.tglPanjang(d0)], ['Tanggal Hijriah', A.hijriahPanjang(d0)]]; r.tabel = { kepala: ['Peringatan', 'Tanggal', 'Pasaran', 'Keterangan'], baris: L }; r.catatan = 'Hari wafat dihitung sebagai hari ke-1. Banyak keluarga mengadakan tahlilnya malam sebelum tanggal ini, setelah magrib.' + (v.a === 'jawa' ? '' : ' Tanggal haul memakai hitungan Hijriah dan bisa bergeser satu hari.'); r._acara = L; return r;
    },
    sesudah: function (out, r) { if (!r || !r._acara) return; var b = A.h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Simpan semua tanggal ke kalender HP', onclick: function () { A.save(new Blob([A.ics(r._acara.filter(function (x) { return x.d >= A.hariIni(); }).map(function (x) { return [x.d, x.n]; }))], { type: 'text/calendar' }), 'tanggal-selamatan.ics'); } }); out.appendChild(A.h('div', { class: 'actions' }, [b])); }
  });
  A.ics = function (l) { function p(d) { return A.iso(d).replace(/-/g, ''); } return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Alatku//urusanku.id//ID', 'CALSCALE:GREGORIAN'].concat([].concat.apply([], l.map(function (x, i) { return ['BEGIN:VEVENT', 'UID:' + p(x[0]) + '-' + i + '@urusanku.id', 'DTSTAMP:' + p(A.hariIni()) + 'T000000Z', 'DTSTART;VALUE=DATE:' + p(x[0]), 'DTEND;VALUE=DATE:' + p(A.tambahHari(x[0], 1)), 'SUMMARY:' + String(x[1]).replace(/([,;\\])/g, '\\$1'), 'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Besok', 'END:VALARM', 'END:VEVENT']; }))).concat(['END:VCALENDAR', '']).join('\r\n'); };

  A.kalk('hari-jadian', {
    isian: [{ n: 'd', t: 'tanggal', l: 'Tanggal mulai', v: function (A) { return A.iso(A.tambahHari(A.hariIni(), -430)); }, b: 'Tanggal jadian, menikah, mulai kerja, berhenti merokok, atau apa pun.' }, { n: 'n', t: 'teks', l: 'Nama momennya', v: 'Jadian' }],
    hitung: function (v) {
      if (!v.d) return { galat: 'Isi tanggal mulainya dulu.' }; var kini = A.hariIni(), h = A.bedaHari(v.d, kini), nm = (v.n || 'Momen ini').trim(); if (h < 0) return { label: nm + ' dimulai', utama: A.fmt(-h, 0) + ' hari lagi', ket: A.tglPanjang(v.d, true) + '.' };
      var th = kini.getUTCFullYear() - v.d.getUTCFullYear(), bl = kini.getUTCMonth() - v.d.getUTCMonth(), hr = kini.getUTCDate() - v.d.getUTCDate(); if (hr < 0) { bl--; hr += new Date(Date.UTC(kini.getUTCFullYear(), kini.getUTCMonth(), 0)).getUTCDate(); } if (bl < 0) { th--; bl += 12; }
      var L = []; [100, 200, 300, 500, 700, 1000, 1500, 2000, 3000, 5000, 10000].forEach(function (n) { var d = A.tambahHari(v.d, n), s = A.bedaHari(kini, d); if (s >= 0) L.push([s, 'Hari ke-' + A.fmt(n, 0), d]); }); for (var y = th + (bl || hr ? 1 : 0), q = 0; q < 3; q++, y++) if (y > 0) { var t = new Date(Date.UTC(v.d.getUTCFullYear() + y, v.d.getUTCMonth(), v.d.getUTCDate())); L.push([A.bedaHari(kini, t), y + ' tahun', t]); } L.sort(function (a, b) { return a[0] - b[0]; });
      return { label: nm, utama: A.fmt(h, 0) + ' hari', ket: [th ? th + ' tahun' : '', bl ? bl + ' bulan' : '', hr ? hr + ' hari' : ''].filter(Boolean).join(' ') || 'Dimulai hari ini.', rinci: [['Dalam minggu', Math.floor(h / 7) + ' minggu ' + h % 7 + ' hari'], ['Dalam jam', A.fmt(h * 24, 0) + ' jam'], ['Hari mulainya', A.tglPanjang(v.d, true)]], tabel: { judul: 'Tanggal yang bisa dirayakan', kepala: ['Momen', 'Tanggal', 'Lagi'], baris: L.slice(0, 7).map(function (x) { return [x[1], A.tglPanjang(x[2], true), x[0] ? A.fmt(x[0], 0) + ' hari' : 'Hari ini']; }) } };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

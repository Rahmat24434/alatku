/* Kalkulator lemak tubuh, bentuk tubuh, fungsi ginjal, dan lari. */
(function (w) {
  'use strict';
  var A = w.Alatku, f = A.fmt, lg = function (x) { return Math.log(x) / Math.LN10; };
  var LEMAK = { L: [[6, 'Terlalu sedikit', 'warn'], [14, 'Atletis', 'ok'], [18, 'Bugar', 'ok'], [25, 'Rata-rata', 'ok'], [Infinity, 'Berlebih', 'warn']], P: [[14, 'Terlalu sedikit', 'warn'], [21, 'Atletis', 'ok'], [25, 'Bugar', 'ok'], [32, 'Rata-rata', 'ok'], [Infinity, 'Berlebih', 'warn']] };
  A.kalk('lemak-tubuh', {
    isian: [
      { n: 'jk', t: 'seg', l: 'Jenis kelamin', o: [['L', 'Laki-laki'], ['P', 'Perempuan']], v: 'L' },
      { n: 't', l: 'Tinggi badan', v: 168, s: 'cm' }, { n: 'b', l: 'Berat badan', v: 70, s: 'kg' },
      { n: 'p', l: 'Lingkar perut', v: 86, s: 'cm', b: 'Laki-laki diukur di pusar, perempuan di bagian paling ramping.' }, { n: 'e', l: 'Lingkar leher', v: 38, s: 'cm', b: 'Tepat di bawah jakun, pita sedikit miring ke depan.' }, { n: 'g', l: 'Lingkar pinggul', v: 96, s: 'cm', b: 'Bagian paling lebar.' }
    ],
    hitung: function (v) {
      if (!(v.t > 100 && v.t < 230 && v.p > 40 && v.e > 20 && v.b > 25)) return { galat: 'Lengkapi ukurannya dalam sentimeter dan kilogram.' }; if (v.jk === 'L' ? v.p <= v.e : v.p + v.g <= v.e) return { galat: 'Lingkar perut harus lebih besar daripada lingkar leher.' }; if (!(v.g > 50)) return { galat: 'Isi lingkar pinggulnya.' };
      var l = v.jk === 'L' ? 495 / (1.0324 - 0.19077 * lg(v.p - v.e) + 0.15456 * lg(v.t)) - 450 : 495 / (1.29579 - 0.35004 * lg(v.p + v.g - v.e) + 0.221 * lg(v.t)) - 450; if (!(l > 1 && l < 75)) return { galat: 'Hasilnya tidak masuk akal. Periksa lagi ukurannya.' };
      var k = LEMAK[v.jk].filter(function (x) { return l < x[0]; })[0], r = v.p / v.g, bts = v.jk === 'L' ? 90 : 80, br = v.jk === 'L' ? 0.9 : 0.85;
      return { label: 'Lemak tubuh', utama: f(l, 1) + '%', chip: [k[2], k[1]], ket: 'Kira-kira ' + f(v.b * l / 100, 1) + ' kg lemak dan ' + f(v.b * (1 - l / 100), 1) + ' kg bukan lemak.', rinci: [['Lingkar perut', f(v.p, 1) + ' cm, batas aman ' + bts + ' cm: ' + (v.p > bts ? 'lewat batas' : 'aman')], ['Rasio pinggang dan pinggul', f(r, 2) + ', batas ' + f(br, 2) + ': ' + (r > br ? 'lewat batas' : 'aman')]], tabel: { judul: 'Kelompok lemak tubuh ' + (v.jk === 'L' ? 'laki-laki' : 'perempuan'), kepala: ['Kelompok', 'Lemak'], baris: LEMAK[v.jk].map(function (x, i, a) { var s = [x[1], i === 0 ? 'di bawah ' + x[0] + '%' : x[0] === Infinity ? a[i - 1][0] + '% ke atas' : a[i - 1][0] + ' - ' + (x[0] - 1) + '%']; return { sel: s, aktif: x === k }; }) }, catatan: 'Cara ini memakai rumus pita ukur Angkatan Laut Amerika. Selisihnya bisa 3 sampai 4 persen dari alat khusus. Lingkar perut yang lewat batas lebih penting diperhatikan daripada angka persennya.' };
    }
  });

  A.kalk('kalkulator-map', {
    isian: [{ n: 's', l: 'Tekanan atas (sistolik)', v: 120, s: 'mmHg' }, { n: 'd', l: 'Tekanan bawah (diastolik)', v: 80, s: 'mmHg' }],
    hitung: function (v) {
      if (!(v.s >= 50 && v.s <= 300 && v.d >= 20 && v.d <= 200)) return { galat: 'Isi sistolik 50 sampai 300 dan diastolik 20 sampai 200 mmHg.' }; if (v.s <= v.d) return { galat: 'Angka atas harus lebih besar daripada angka bawah.' };
      var m = v.d + (v.s - v.d) / 3, n = v.s - v.d, k = m < 65 ? ['crit', 'Di bawah 65'] : m < 70 ? ['warn', 'Sedikit rendah'] : m <= 100 ? ['good', 'Rentang umum dewasa'] : ['warn', 'Di atas rentang umum'];
      return { label: 'Mean arterial pressure (MAP)', utama: f(m, 1) + ' mmHg', chip: k, ket: 'Tekanan nadi (selisih atas dan bawah) ' + f(n) + ' mmHg.', langkah: ['Selisih = ' + f(v.s) + ' - ' + f(v.d) + ' = ' + f(n), 'MAP = diastolik + selisih ÷ 3 = ' + f(v.d) + ' + ' + f(n) + ' ÷ 3 = ' + f(m, 1) + ' mmHg', 'Cara lain: (sistolik + 2 × diastolik) ÷ 3 = (' + f(v.s) + ' + ' + f(2 * v.d) + ') ÷ 3 = ' + f((v.s + 2 * v.d) / 3, 1)],
        tabel: { judul: 'Membaca angka MAP orang dewasa', kepala: ['MAP', 'Arti umum'], baris: [['di bawah 65 mmHg', 'Perlu dinilai segera oleh tenaga kesehatan'], ['65 sampai 69 mmHg', 'Sedikit di bawah rentang umum'], ['70 sampai 100 mmHg', 'Rentang umum orang dewasa'], ['di atas 100 mmHg', 'Di atas rentang umum']].map(function (x, i) { return { sel: x, aktif: i === (m < 65 ? 0 : m < 70 ? 1 : m <= 100 ? 2 : 3) }; }) },
        catatan: 'Hasil ini hitungan angka, bukan diagnosis. Target MAP tiap pasien ditentukan dokter menurut keadaannya. Pusing berat, pingsan, nyeri dada, atau sesak napas perlu pertolongan segera, berapa pun angkanya.' };
    }
  });

  var BENTUK = { jam: ['Jam pasir', 'Dada dan pinggul seimbang, pinggang jelas lebih kecil. Potongan yang mengikuti pinggang dan ikat pinggang paling menonjolkan bentuknya.'], pir: ['Buah pir', 'Pinggul lebih lebar daripada dada. Atasan berwarna terang atau berdetail di bahu dan bawahan polos berpotongan A membuatnya seimbang.'], apel: ['Buah apel', 'Pinggang hampir sama atau lebih besar daripada dada dan pinggul. Potongan lurus, bukaan leher V, dan kain yang jatuh terasa paling nyaman.'], balik: ['Segitiga terbalik', 'Dada atau bahu lebih lebar daripada pinggul. Rok mengembang atau celana lebar menyeimbangkan bagian atas.'], kotak: ['Persegi', 'Dada, pinggang, dan pinggul hampir sejajar. Ikat pinggang, lipit, atau rok bertingkat memberi kesan berlekuk.'] };
  A.kalk('bentuk-tubuh', {
    isian: [{ n: 'd', l: 'Lingkar dada', v: 88, s: 'cm' }, { n: 'p', l: 'Lingkar pinggang', v: 70, s: 'cm' }, { n: 'g', l: 'Lingkar pinggul', v: 97, s: 'cm' }],
    hitung: function (v) {
      if (!(v.d > 50 && v.p > 40 && v.g > 50)) return { galat: 'Isi ketiga ukurannya dalam sentimeter.' }; var pd = v.p / v.d, pg = v.p / v.g, k;
      if (v.p >= Math.max(v.d, v.g) * 0.97) k = 'apel'; else if (v.g / v.d >= 1.05) k = 'pir'; else if (v.d / v.g >= 1.05) k = 'balik'; else if (pd <= 0.75 || pg <= 0.75) k = 'jam'; else k = 'kotak';
      return { label: 'Bentuk tubuh', utama: BENTUK[k][0], ket: BENTUK[k][1], rinci: [['Pinggang dibanding pinggul', f(pg, 2)], ['Pinggang dibanding dada', f(pd, 2)], ['Pinggul dikurangi dada', f(v.g - v.d, 1) + ' cm']], catatan: 'Ini hanya cara penjahit dan perancang busana mengelompokkan ukuran, bukan ukuran sehat atau bagus tidaknya tubuh.' };
    }
  });

  var G = [[90, 'G1', 'Normal atau tinggi', 'ok'], [60, 'G2', 'Turun ringan', 'ok'], [45, 'G3a', 'Turun ringan sampai sedang', 'warn'], [30, 'G3b', 'Turun sedang sampai berat', 'warn'], [15, 'G4', 'Turun berat', 'bad'], [-1, 'G5', 'Gagal ginjal', 'bad']];
  A.kalk('kalkulator-gfr', {
    isian: [
      { n: 'jk', t: 'seg', l: 'Jenis kelamin', o: [['L', 'Laki-laki'], ['P', 'Perempuan']], v: 'L' }, { n: 'u', l: 'Umur', v: 52, s: 'tahun' },
      { n: 'k', l: 'Kreatinin serum', v: 1.2, b: 'Dari hasil laboratorium.' }, { n: 's', t: 'pilih', l: 'Satuan kreatinin', o: [['mg', 'mg/dL'], ['umol', 'µmol/L']], v: 'mg' }, { n: 'b', l: 'Berat badan (boleh kosong)', v: 68, s: 'kg', b: 'Untuk klirens kreatinin Cockcroft-Gault.' }
    ],
    hitung: function (v) {
      if (!(v.u >= 18 && v.u <= 120)) return { galat: 'Rumus ini untuk umur 18 tahun ke atas.' }; var c = v.s === 'umol' ? v.k / 88.4 : v.k; if (!(c > 0.1 && c < 30)) return { galat: 'Kreatininnya belum masuk akal. Periksa angka dan satuannya.' };
      var p = v.jk === 'P', ka = p ? 0.7 : 0.9, al = p ? -0.241 : -0.302, e = 142 * Math.pow(Math.min(c / ka, 1), al) * Math.pow(Math.max(c / ka, 1), -1.2) * Math.pow(0.9938, v.u) * (p ? 1.012 : 1), q = Math.round(e), g = G.filter(function (x) { return q >= x[0]; })[0], R = [['Rumus', 'CKD-EPI 2021'], ['Kreatinin', f(c, 2) + ' mg/dL (' + f(c * 88.4, 0) + ' µmol/L)']]; if (v.b > 25) R.push(['Klirens kreatinin Cockcroft-Gault', f((140 - v.u) * v.b / (72 * c) * (p ? 0.85 : 1), 0) + ' mL/menit']);
      return { label: 'Perkiraan laju filtrasi ginjal (eGFR)', utama: q + ' mL/menit/1,73 m²', chip: [g[3], g[1]], ket: g[2] + '.', rinci: R, tabel: { judul: 'Tingkat fungsi ginjal', kepala: ['Tingkat', 'eGFR', 'Arti'], baris: G.map(function (x, i) { return { sel: [x[1], i === 0 ? '90 ke atas' : x[0] < 0 ? 'di bawah 15' : x[0] + ' - ' + (G[i - 1][0] - 1), x[2]], aktif: x === g }; }) }, catatan: 'Satu kali hasil belum cukup untuk memastikan penyakit ginjal. Dokter menilainya bersama tes urine, riwayat penyakit, dan pemeriksaan ulang. Rumus ini tidak berlaku untuk ibu hamil dan gagal ginjal mendadak.' };
    }
  });

  function detik(t) { t = String(t || '').trim().replace(',', '.'); if (!t) return NaN; var p = t.split(/[:.]/).map(Number); if (/^\d+(\.\d+)?$/.test(t) && t.indexOf(':') < 0) return p.length === 1 ? p[0] * 60 : p[0] * 60 + +(p[1] < 10 && t.split('.')[1].length === 1 ? p[1] * 10 : p[1]); if (p.some(isNaN)) return NaN; return p.reduce(function (a, b) { return a * 60 + b; }, 0); }
  function jam(s) { s = Math.round(s); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), d = s % 60, z = function (n) { return (n < 10 ? '0' : '') + n; }; return (h ? h + ':' + z(m) : m) + ':' + z(d); }
  A.kalk('kalkulator-pace', {
    isian: [
      { n: 'c', t: 'seg', l: 'Yang dihitung', o: [['pace', 'Pace'], ['waktu', 'Waktu tempuh'], ['jarak', 'Jarak']], v: 'pace' },
      { n: 'j', l: 'Jarak', v: 5, s: 'km', jika: 'c=pace|waktu', cip: [['5', '5K'], ['10', '10K'], ['21,0975', 'Half marathon'], ['42,195', 'Marathon']] }, { n: 'w', t: 'teks', l: 'Waktu', v: '32:30', ph: 'menit:detik atau jam:menit:detik', jika: 'c=pace|jarak', b: 'Tulis 32:30 untuk 32 menit 30 detik, atau 1:58:20.' }, { n: 'p', t: 'teks', l: 'Pace per km', v: '6:30', ph: 'menit:detik', jika: 'c=waktu|jarak' }
    ],
    hitung: function (v) {
      var j = v.j, t = detik(v.w), p = detik(v.p); if (v.c === 'pace') { if (!(j > 0 && t > 0)) return { galat: 'Isi jarak dan waktunya. Contoh waktu: 32:30.' }; p = t / j; } else if (v.c === 'waktu') { if (!(j > 0 && p > 0)) return { galat: 'Isi jarak dan pace. Contoh pace: 6:30.' }; t = p * j; } else { if (!(t > 0 && p > 0)) return { galat: 'Isi waktu dan pace. Contoh: 32:30 dan 6:30.' }; j = t / p; } if (p < 100 || p > 3600) return { galat: 'Pace-nya tidak masuk akal. Periksa jarak dan waktunya.' };
      var u = v.c === 'pace' ? ['Pace', jam(p) + ' /km'] : v.c === 'waktu' ? ['Waktu tempuh', jam(t)] : ['Jarak', f(j, 2) + ' km'], T = [], n = Math.min(Math.ceil(j - 1e-6), 60), lk = n > 30 ? 5 : 1; for (var i = lk; i < j; i += lk) T.push(['KM ' + i, jam(p * i)]); T.push(['Finis, ' + f(j, 2) + ' km', jam(t)]);
      return { label: u[0], utama: u[1], ket: 'Kecepatan rata-rata ' + f(3600 / p, 1) + ' km/jam. Angka ini juga untuk setelan treadmill.', rinci: [['Jarak', f(j, 3) + ' km'], ['Waktu', jam(t)], ['Pace', jam(p) + ' per km, ' + jam(p * 1.609344) + ' per mil'], ['Putaran lintasan 400 m', f(j * 2.5, 1) + ' putaran, ' + jam(p * 0.4) + ' per putaran']], tabel: [{ judul: 'Perkiraan waktu di jarak lain', kepala: ['Jarak', 'Waktu', 'Pace'], baris: [[1, '1 km'], [3, '3 km'], [5, '5K'], [10, '10K'], [21.0975, 'Half marathon'], [42.195, 'Marathon']].map(function (x) { var y = t * Math.pow(x[0] / j, 1.06); return [x[1], jam(y), jam(y / x[0]) + ' /km']; }), kanan: [1, 2] }, { judul: 'Waktu di tiap kilometer', kepala: ['Titik', 'Waktu'], baris: T, kanan: [1] }], catatan: 'Perkiraan di jarak lain memakai rumus Riegel. Untuk half marathon dan marathon, hasilnya hanya tepat kalau latihan jarak jauhmu cukup.' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

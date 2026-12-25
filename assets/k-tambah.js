/* Kalkulator tambahan: pelajaran sekolah, keuangan rumah tangga, kebiasaan sehat, dan ukuran. */
(function (w) {
  'use strict';
  var A = w.Alatku, fmt = A.fmt, rp = A.rp;
  function ada(x) { return typeof x === 'number' && isFinite(x); }

  A.kalk('pythagoras', {
    isian: [{ n: 'a', l: 'Sisi tegak a', v: 3 }, { n: 'b', l: 'Sisi tegak b', v: 4 }, { n: 'c', l: 'Sisi miring c', v: '', b: 'Kosongkan satu sisi yang ingin dicari.' }],
    hitung: function (v) {
      var a = v.a, b = v.b, c = v.c, n = [a, b, c].filter(ada).length, L, x;
      if (n === 3) { var s = Math.abs(a * a + b * b - c * c) < 1e-6 * Math.max(1, c * c); return { label: 'Pemeriksaan', utama: s ? 'Segitiga siku-siku' : 'Bukan segitiga siku-siku', langkah: ['a² + b² = ' + fmt(a * a + b * b), 'c² = ' + fmt(c * c), s ? 'Keduanya sama, jadi sudutnya siku-siku.' : a * a + b * b > c * c ? 'a² + b² lebih besar dari c², jadi segitiganya lancip.' : 'a² + b² lebih kecil dari c², jadi segitiganya tumpul.'] }; }
      if (n !== 2) return { galat: 'Isi dua sisi, kosongkan satu sisi yang dicari.' };
      if ([a, b, c].some(function (z) { return ada(z) && z <= 0; })) return { galat: 'Panjang sisi harus lebih dari 0.' };
      if (!ada(c)) { x = Math.sqrt(a * a + b * b); L = ['c² = a² + b² = ' + fmt(a * a) + ' + ' + fmt(b * b) + ' = ' + fmt(a * a + b * b), 'c = √' + fmt(a * a + b * b) + ' = ' + fmt(x)]; c = x; }
      else { var d = ada(a) ? a : b; if (c <= d) return { galat: 'Sisi miring harus lebih panjang dari sisi tegaknya.' }; x = Math.sqrt(c * c - d * d); var nm = ada(a) ? 'b' : 'a'; L = [nm + '² = c² - ' + (ada(a) ? 'a' : 'b') + '² = ' + fmt(c * c) + ' - ' + fmt(d * d) + ' = ' + fmt(c * c - d * d), nm + ' = √' + fmt(c * c - d * d) + ' = ' + fmt(x)]; if (ada(a)) b = x; else a = x; }
      return { label: 'Sisi yang dicari', utama: fmt(x), langkah: L, rinci: [['Luas segitiga', fmt(a * b / 2)], ['Keliling', fmt(a + b + c)], ['Sudut di depan sisi a', fmt(Math.atan2(a, b) * 180 / Math.PI, 2) + '°'], ['Sudut di depan sisi b', fmt(Math.atan2(b, a) * 180 / Math.PI, 2) + '°']] };
    }
  });

  A.kalk('jarak-kecepatan-waktu', {
    isian: [
      { n: 'cari', t: 'seg', l: 'Yang dicari', v: 'waktu', o: [['waktu', 'Waktu'], ['jarak', 'Jarak'], ['laju', 'Kecepatan']] },
      { n: 's', l: 'Jarak', v: 120, s: 'km', jika: 'cari=waktu|laju' }, { n: 'k', l: 'Kecepatan', v: 60, s: 'km/jam', jika: 'cari=waktu|jarak' },
      { n: 'j', l: 'Lama, jam', v: 2, s: 'jam', jika: 'cari=jarak|laju' }, { n: 'm', l: 'Lama, menit', v: 0, s: 'menit', jika: 'cari=jarak|laju' }, { n: 'b', t: 'jam', l: 'Berangkat pukul', v: '08:00', jika: 'cari=waktu' }
    ],
    hitung: function (v) {
      var t = (v.j || 0) + (v.m || 0) / 60;
      if (v.cari === 'waktu') {
        if (!(v.s > 0) || !(v.k > 0)) return { galat: 'Isi jarak dan kecepatannya dulu.' };
        t = v.s / v.k; var mn = Math.round(t * 60), j = Math.floor(mn / 60), tb = /^(\d\d):(\d\d)$/.exec(v.b || ''), tiba = tb ? +tb[1] * 60 + +tb[2] + mn : null;
        return { label: 'Lama perjalanan', utama: (j ? j + ' jam ' : '') + (mn % 60 || !j ? mn % 60 + ' menit' : ''), ket: tiba == null ? '' : 'Tiba pukul ' + ('0' + Math.floor(tiba / 60) % 24).slice(-2) + '.' + ('0' + tiba % 60).slice(-2) + (tiba >= 1440 ? ' (' + Math.floor(tiba / 1440) + ' hari berikutnya)' : '') + ' kalau tanpa berhenti.', langkah: ['Waktu = jarak ÷ kecepatan = ' + fmt(v.s) + ' ÷ ' + fmt(v.k) + ' = ' + fmt(t) + ' jam', fmt(t) + ' jam × 60 = ' + fmt(t * 60, 1) + ' menit'] };
      }
      if (!(t > 0)) return { galat: 'Isi lamanya dulu.' };
      if (v.cari === 'jarak') { if (!(v.k > 0)) return { galat: 'Isi kecepatannya dulu.' }; return { label: 'Jarak', utama: fmt(v.k * t) + ' km', langkah: ['Ubah waktu ke jam: ' + fmt(t) + ' jam', 'Jarak = kecepatan × waktu = ' + fmt(v.k) + ' × ' + fmt(t) + ' = ' + fmt(v.k * t) + ' km'] }; }
      if (!(v.s > 0)) return { galat: 'Isi jaraknya dulu.' };
      return { label: 'Kecepatan rata-rata', utama: fmt(v.s / t, 2) + ' km/jam', ket: 'Sama dengan ' + fmt(v.s / t / 3.6, 2) + ' m/s.', langkah: ['Ubah waktu ke jam: ' + fmt(t) + ' jam', 'Kecepatan = jarak ÷ waktu = ' + fmt(v.s) + ' ÷ ' + fmt(t) + ' = ' + fmt(v.s / t, 2) + ' km/jam'] };
    }
  });

  function skalaBaca(t) { var m = String(t || '').replace(/\s/g, '').split(':'); return A.angka(m[m.length - 1]); }
  A.kalk('skala-peta', {
    isian: [
      { n: 'cari', t: 'seg', l: 'Yang dicari', v: 'asli', o: [['asli', 'Jarak sebenarnya'], ['peta', 'Jarak pada peta'], ['skala', 'Skala']] },
      { n: 'p', l: 'Jarak pada peta', v: 5, s: 'cm', jika: 'cari=asli|skala' }, { n: 'a', l: 'Jarak sebenarnya', v: 25, s: 'km', jika: 'cari=peta|skala' }, { n: 's', t: 'teks', l: 'Skala', v: '1 : 500.000', jika: 'cari=asli|peta' }
    ],
    hitung: function (v) {
      var s = skalaBaca(v.s);
      if (v.cari !== 'skala' && !(s > 0)) return { galat: 'Tulis skalanya, misalnya 1 : 500.000.' };
      if (v.cari === 'asli') { if (!(v.p > 0)) return { galat: 'Isi jarak pada petanya dulu.' }; var cm = v.p * s; return { label: 'Jarak sebenarnya', utama: cm >= 1e5 ? fmt(cm / 1e5) + ' km' : fmt(cm / 100) + ' m', rinci: [['Dalam meter', fmt(cm / 100) + ' m'], ['Dalam sentimeter', fmt(cm, 0) + ' cm']], langkah: ['Jarak sebenarnya = jarak pada peta × skala = ' + fmt(v.p) + ' × ' + fmt(s, 0) + ' = ' + fmt(cm, 0) + ' cm', 'Ubah ke km, bagi 100.000: ' + fmt(cm / 1e5) + ' km'] }; }
      if (!(v.a > 0)) return { galat: 'Isi jarak sebenarnya dulu.' };
      if (v.cari === 'peta') return { label: 'Jarak pada peta', utama: fmt(v.a * 1e5 / s) + ' cm', langkah: ['Ubah km ke cm: ' + fmt(v.a) + ' km = ' + fmt(v.a * 1e5, 0) + ' cm', 'Jarak pada peta = ' + fmt(v.a * 1e5, 0) + ' ÷ ' + fmt(s, 0) + ' = ' + fmt(v.a * 1e5 / s) + ' cm'] };
      if (!(v.p > 0)) return { galat: 'Isi jarak pada petanya dulu.' };
      return { label: 'Skala peta', utama: '1 : ' + fmt(Math.round(v.a * 1e5 / v.p), 0), langkah: ['Ubah km ke cm: ' + fmt(v.a) + ' km = ' + fmt(v.a * 1e5, 0) + ' cm', 'Skala = jarak pada peta : jarak sebenarnya = ' + fmt(v.p) + ' : ' + fmt(v.a * 1e5, 0), 'Bagi keduanya dengan ' + fmt(v.p) + ' = 1 : ' + fmt(Math.round(v.a * 1e5 / v.p), 0)] };
    }
  });

  A.kalk('kalkulator-perbandingan', {
    isian: [
      { n: 'j', t: 'seg', l: 'Jenis', v: 'senilai', o: [['senilai', 'Senilai'], ['balik', 'Berbalik nilai'], ['bagi', 'Membagi menurut rasio']], b: 'Senilai: makin banyak barang, makin mahal. Berbalik nilai: makin banyak pekerja, makin cepat selesai.' },
      { n: 'a', l: 'Jika ada', v: 3, jika: 'j=senilai|balik' }, { n: 'b', l: 'nilainya', v: 15000, jika: 'j=senilai|balik' }, { n: 'c', l: 'maka untuk', v: 7, jika: 'j=senilai|balik' },
      { n: 't', l: 'Jumlah yang dibagi', v: 600000, jika: 'j=bagi' }, { n: 'r', t: 'teks', l: 'Rasio', v: '1 : 2 : 3', jika: 'j=bagi' }
    ],
    hitung: function (v) {
      if (v.j === 'bagi') {
        var r = String(v.r).split(/[:;\s]+/).filter(Boolean).map(A.angka), t = r.reduce(function (a, b) { return a + b; }, 0); if (r.length < 2 || r.some(function (x) { return !(x > 0); }) || !(v.t > 0)) return { galat: 'Isi jumlahnya dan rasio seperti 1 : 2 : 3.' };
        return { label: 'Pembagian ' + fmt(v.t), utama: r.map(function (x) { return fmt(v.t * x / t); }).join(' : '), langkah: ['Jumlah rasio = ' + r.map(function (x) { return fmt(x); }).join(' + ') + ' = ' + fmt(t)].concat(r.map(function (x, i) { return 'Bagian ke-' + (i + 1) + ' = ' + fmt(x) + '/' + fmt(t) + ' × ' + fmt(v.t) + ' = ' + fmt(v.t * x / t); })) };
      }
      if (!v.a || !ada(v.b) || !ada(v.c) || (v.j === 'balik' && !v.c)) return { galat: 'Isi ketiga angkanya dulu.' };
      var x = v.j === 'senilai' ? v.b * v.c / v.a : v.a * v.b / v.c;
      return { label: 'Hasil untuk ' + fmt(v.c), utama: fmt(x), langkah: v.j === 'senilai' ? [fmt(v.a) + ' / ' + fmt(v.c) + ' = ' + fmt(v.b) + ' / x', 'x = ' + fmt(v.b) + ' × ' + fmt(v.c) + ' ÷ ' + fmt(v.a) + ' = ' + fmt(x)] : [fmt(v.a) + ' × ' + fmt(v.b) + ' = ' + fmt(v.c) + ' × x', 'x = ' + fmt(v.a * v.b) + ' ÷ ' + fmt(v.c) + ' = ' + fmt(x)] };
    }
  });

  A.kalk('deret-aritmetika-geometri', {
    isian: [
      { n: 'j', t: 'seg', l: 'Jenis deret', v: 'a', o: [['a', 'Aritmetika (beda tetap)'], ['g', 'Geometri (rasio tetap)']] },
      { n: 'a', l: 'Suku pertama (a)', v: 5 }, { n: 'b', l: 'Beda (b)', v: 3, jika: 'j=a' }, { n: 'r', l: 'Rasio (r)', v: 2, jika: 'j=g' }, { n: 'n', l: 'Suku ke berapa (n)', v: 10 }
    ],
    hitung: function (v) {
      var n = Math.round(v.n), un, sn, s = []; if (!ada(v.a) || !(n >= 1 && n <= 1e6)) return { galat: 'Isi suku pertama dan nilai n yang bulat positif.' };
      if (v.j === 'a') { if (!ada(v.b)) return { galat: 'Isi bedanya dulu.' }; un = v.a + (n - 1) * v.b; sn = n / 2 * (v.a + un); for (var i = 0; i < Math.min(8, n); i++) s.push(fmt(v.a + i * v.b)); return { label: 'Suku ke-' + n, utama: fmt(un), rinci: [['Jumlah ' + n + ' suku pertama', fmt(sn), 'tebal'], ['Barisan', s.join(', ') + (n > 8 ? ', ...' : '')]], langkah: ['Uₙ = a + (n - 1) × b = ' + fmt(v.a) + ' + ' + (n - 1) + ' × ' + fmt(v.b) + ' = ' + fmt(un), 'Sₙ = n/2 × (a + Uₙ) = ' + n + '/2 × (' + fmt(v.a) + ' + ' + fmt(un) + ') = ' + fmt(sn)] }; }
      if (!ada(v.r)) return { galat: 'Isi rasionya dulu.' }; un = v.a * Math.pow(v.r, n - 1); sn = v.r === 1 ? v.a * n : v.a * (Math.pow(v.r, n) - 1) / (v.r - 1); if (!isFinite(un) || !isFinite(sn)) return { galat: 'Hasilnya terlalu besar. Kecilkan nilai n.' };
      for (var k = 0; k < Math.min(8, n); k++) s.push(A.rapiSatuan(v.a * Math.pow(v.r, k)));
      return { label: 'Suku ke-' + n, utama: A.rapiSatuan(un), rinci: [['Jumlah ' + n + ' suku pertama', A.rapiSatuan(sn), 'tebal'], ['Barisan', s.join(', ') + (n > 8 ? ', ...' : '')]].concat(Math.abs(v.r) < 1 ? [['Jumlah tak hingga', fmt(v.a / (1 - v.r))]] : []), langkah: ['Uₙ = a × rⁿ⁻¹ = ' + fmt(v.a) + ' × ' + fmt(v.r) + '^' + (n - 1) + ' = ' + A.rapiSatuan(un), v.r === 1 ? 'Sₙ = a × n = ' + fmt(sn) : 'Sₙ = a × (rⁿ - 1) ÷ (r - 1) = ' + A.rapiSatuan(sn)] };
    }
  });

  function faktorial(n) { var h = 1; for (var i = 2; i <= n; i++) h *= i; return h; }
  function pasti(x) { return x < 1e15 ? fmt(Math.round(x), 0) : A.rapiSatuan(x); }
  A.kalk('permutasi-kombinasi', {
    isian: [{ n: 'n', l: 'Jumlah semua unsur (n)', v: 10 }, { n: 'r', l: 'Yang diambil (r)', v: 3 }],
    hitung: function (v) {
      var n = v.n, r = v.r; if (!(n >= 0 && r >= 0) || n % 1 || r % 1 || n > 170) return { galat: 'Isi bilangan bulat, dengan n paling besar 170.' }; if (r > n) return { galat: 'Yang diambil tidak boleh lebih banyak dari semua unsur.' };
      var P = 1, C = 1, i; for (i = 0; i < r; i++) P *= n - i; for (i = 1; i <= r; i++) C = C * (n - r + i) / i; C = C < 1e15 ? Math.round(C) : C;
      return { label: 'Kombinasi C(' + n + ', ' + r + ')', utama: pasti(C) + ' cara', ket: 'Permutasi P(' + n + ', ' + r + ') = ' + pasti(P) + ' cara.', rinci: [['Permutasi (urutan penting)', pasti(P)], ['Kombinasi (urutan tidak penting)', pasti(C)], ['Dengan pengulangan nʳ', pasti(Math.pow(n, r))], [n + '! (faktorial)', pasti(faktorial(n))]], langkah: ['P = n! ÷ (n - r)! = ' + n + '! ÷ ' + (n - r) + '! = ' + pasti(P), 'C = n! ÷ (r! × (n - r)!) = ' + pasti(P) + ' ÷ ' + pasti(faktorial(r)) + ' = ' + pasti(C)] };
    }
  });

  function prima(n) { if (n < 2 || n % 1) return false; if (n % 2 === 0) return n === 2; for (var i = 3; i * i <= n; i += 2) if (n % i === 0) return false; return true; }
  A.kalk('bilangan-prima', {
    isian: [{ n: 'n', l: 'Bilangan yang diperiksa', v: 97 }, { n: 'a', l: 'Daftar prima dari', v: 1 }, { n: 'b', l: 'sampai', v: 100 }],
    hitung: function (v) {
      var n = v.n, a = Math.max(0, Math.round(v.a || 0)), b = Math.round(v.b || 0), d = [], f = [], x, p, i; if (!(n >= 0) || n % 1 || n > 1e12) return { galat: 'Isi bilangan bulat positif sampai satu triliun.' }; if (b - a > 20000) return { galat: 'Rentang daftar paling lebar 20.000.' };
      p = prima(n); x = n; if (!p && n > 1) for (i = 2; i * i <= x; i += i === 2 ? 1 : 2) while (x % i === 0) { f.push(i); x /= i; } if (!p && x > 1 && n > 1) f.push(x); for (i = a; i <= b; i++) if (prima(i)) d.push(fmt(i, 0));
      return { label: fmt(n, 0), utama: p ? 'Bilangan prima' : 'Bukan bilangan prima', chip: p ? ['good', 'Prima'] : ['info', n < 2 ? 'Bukan prima' : 'Komposit'], ket: p ? 'Hanya habis dibagi 1 dan dirinya sendiri.' : n < 2 ? 'Bilangan prima dimulai dari 2.' : 'Faktor primanya: ' + f.map(function (y) { return fmt(y, 0); }).join(' × ') + '.', rinci: [[d.length + ' bilangan prima dari ' + fmt(a, 0) + ' sampai ' + fmt(b, 0), d.slice(0, 400).join(', ') + (d.length > 400 ? ', ...' : ''), 'penuh panjang']] };
    }
  });

  A.kalk('debit-air', {
    isian: [
      { n: 'cari', t: 'seg', l: 'Yang dicari', v: 'debit', o: [['debit', 'Debit'], ['waktu', 'Waktu mengisi'], ['volume', 'Volume']] },
      { n: 'v', l: 'Volume', v: 200, s: 'liter', jika: 'cari=debit|waktu' }, { n: 't', l: 'Waktu', v: 10, s: 'menit', jika: 'cari=debit|volume' }, { n: 'q', l: 'Debit', v: 20, s: 'liter/menit', jika: 'cari=waktu|volume' }
    ],
    hitung: function (v) {
      if (v.cari === 'debit') { if (!(v.v > 0 && v.t > 0)) return { galat: 'Isi volume dan waktunya dulu.' }; var q = v.v / v.t; return { label: 'Debit', utama: fmt(q) + ' liter/menit', rinci: [['Per jam', fmt(q * 60) + ' liter'], ['Per detik', fmt(q / 60) + ' liter'], ['Dalam m³ per jam', fmt(q * 0.06) + ' m³']], langkah: ['Debit = volume ÷ waktu = ' + fmt(v.v) + ' ÷ ' + fmt(v.t) + ' = ' + fmt(q) + ' liter/menit'] }; }
      if (!(v.q > 0)) return { galat: 'Isi debitnya dulu.' };
      if (v.cari === 'waktu') { if (!(v.v > 0)) return { galat: 'Isi volumenya dulu.' }; var t = v.v / v.q, d = Math.round(t * 60), j = Math.floor(d / 3600); return { label: 'Waktu sampai penuh', utama: (j ? j + ' jam ' : '') + Math.floor(d % 3600 / 60) + ' menit' + (d % 60 ? ' ' + d % 60 + ' detik' : ''), langkah: ['Waktu = volume ÷ debit = ' + fmt(v.v) + ' ÷ ' + fmt(v.q) + ' = ' + fmt(t) + ' menit'] }; }
      if (!(v.t > 0)) return { galat: 'Isi waktunya dulu.' }; return { label: 'Volume', utama: fmt(v.q * v.t) + ' liter', ket: 'Sama dengan ' + fmt(v.q * v.t / 1000) + ' m³.', langkah: ['Volume = debit × waktu = ' + fmt(v.q) + ' × ' + fmt(v.t) + ' = ' + fmt(v.q * v.t) + ' liter'] };
    }
  });

  A.kalk('nilai-akhir', {
    isian: [
      { n: 't', l: 'Nilai tugas', v: 85 }, { n: 'bt', l: 'Bobot tugas', v: 30, s: '%' }, { n: 'u', l: 'Nilai UTS', v: 78 }, { n: 'bu', l: 'Bobot UTS', v: 30, s: '%' },
      { n: 'a', l: 'Nilai UAS (kosongkan kalau belum)', v: '' }, { n: 'ba', l: 'Bobot UAS', v: 40, s: '%' }, { n: 'h', l: 'Nilai kehadiran atau lainnya', v: '' }, { n: 'bh', l: 'Bobot kehadiran atau lainnya', v: 0, s: '%' }, { n: 'g', l: 'Target nilai akhir', v: 80 }
    ],
    hitung: function (v) {
      var P = [['Tugas', v.t, v.bt || 0], ['UTS', v.u, v.bu || 0], ['UAS', v.a, v.ba || 0], ['Lainnya', v.h, v.bh || 0]].filter(function (x) { return x[2] > 0; }), b = P.reduce(function (s, x) { return s + x[2]; }, 0);
      if (Math.abs(b - 100) > 0.01) return { galat: 'Jumlah bobot sekarang ' + fmt(b) + '%. Harus tepat 100%.' };
      var isi = P.filter(function (x) { return ada(x[1]); }), s = isi.reduce(function (t, x) { return t + x[1] * x[2] / 100; }, 0), kurang = P.filter(function (x) { return !ada(x[1]); }), L = isi.map(function (x) { return x[0] + ': ' + fmt(x[1]) + ' × ' + fmt(x[2]) + '% = ' + fmt(x[1] * x[2] / 100, 2); });
      if (!kurang.length) return { label: 'Nilai akhir', utama: fmt(s, 2), chip: v.g ? [s >= v.g ? 'good' : 'warn', s >= v.g ? 'Target tercapai' : 'Di bawah target'] : null, langkah: L.concat(['Jumlah = ' + fmt(s, 2)]) };
      if (kurang.length > 1) return { galat: 'Isi semua nilai kecuali satu yang ingin dicari.' };
      var butuh = (v.g - s) / (kurang[0][2] / 100);
      return { label: 'Nilai ' + kurang[0][0] + ' yang dibutuhkan', utama: butuh <= 0 ? 'Sudah aman' : fmt(Math.ceil(butuh * 100) / 100, 2), chip: butuh > 100 ? ['crit', 'Tidak mungkin, lebih dari 100'] : null, ket: 'Supaya nilai akhir mencapai ' + fmt(v.g) + '.', rinci: [['Nilai yang sudah terkumpul', fmt(s, 2)], ['Nilai akhir kalau ' + kurang[0][0] + ' 100', fmt(s + kurang[0][2], 2)]], langkah: L.concat(['(' + fmt(v.g) + ' - ' + fmt(s, 2) + ') ÷ ' + fmt(kurang[0][2]) + '% = ' + fmt(butuh, 2)]) };
    }
  });

  /* ---------- keuangan rumah ---------- */
  A.kalk('anggaran-gaji', {
    isian: [
      { n: 'g', t: 'rp', l: 'Penghasilan bersih per bulan', v: 5000000 },
      { n: 'c', t: 'seg', l: 'Cara membagi', v: '50-30-20', o: [['50-30-20', '50 / 30 / 20'], ['40-30-20-10', '40 / 30 / 20 / 10'], ['60-20-20', '60 / 20 / 20']] },
      { n: 'u', t: 'rp', l: 'Cicilan utang sekarang (boleh kosong)', v: '' }
    ],
    hitung: function (v) {
      if (!(v.g > 0)) return { galat: 'Isi penghasilannya dulu.' };
      var N = { '50-30-20': [['Kebutuhan pokok', 50, 'makan, sewa, listrik, transportasi, cicilan'], ['Keinginan', 30, 'jajan, hiburan, belanja'], ['Tabungan dan dana darurat', 20, 'ditransfer di hari gajian']], '40-30-20-10': [['Kebutuhan sehari-hari', 40, 'makan, listrik, transportasi'], ['Cicilan', 30, 'rumah, kendaraan, batas paling tinggi'], ['Tabungan dan investasi', 20, 'termasuk dana darurat'], ['Zakat, sedekah, dan sosial', 10, 'zakat, sumbangan, bantu keluarga']], '60-20-20': [['Kebutuhan pokok', 60, 'cocok untuk penghasilan setara UMR'], ['Tabungan dan utang', 20, 'dana darurat dulu'], ['Keinginan', 20, 'hiburan dan belanja']] }[v.c];
      var r = v.u > 0 ? v.u / v.g * 100 : 0;
      return { label: 'Yang ditabung tiap bulan', utama: rp(v.g * 0.2), tabel: { kepala: ['Pos', 'Bagian', 'Per bulan', 'Per hari'], kanan: [1, 2, 3], baris: N.map(function (x) { return [x[0] + ' (' + x[2] + ')', x[1] + '%', rp(v.g * x[1] / 100), rp(v.g * x[1] / 3000)]; }) }, rinci: r ? [['Cicilan dibanding penghasilan', A.pct(r, 1), 'tebal']] : null, catatan: r > 35 ? 'Cicilanmu di atas 35% penghasilan. Kurangi utang dulu sebelum menambah pengeluaran lain.' : 'Persentasenya hanya patokan. Sesuaikan dengan keadaan rumah, yang penting pengeluaran lebih kecil dari pemasukan.' };
    }
  });
  A.kalk('dana-darurat', {
    isian: [
      { n: 'k', t: 'rp', l: 'Pengeluaran per bulan', v: 4000000 }, { n: 's', t: 'pilih', l: 'Keadaanmu', v: '6', o: [['3', 'Lajang, gaji tetap (3 bulan)'], ['6', 'Menikah belum punya anak (6 bulan)'], ['9', 'Punya anak (9 bulan)'], ['12', 'Penghasilan tidak tetap (12 bulan)']] },
      { n: 'a', t: 'rp', l: 'Yang sudah ada', v: 2000000 }, { n: 'm', t: 'rp', l: 'Bisa menabung per bulan', v: 750000 }
    ],
    hitung: function (v) {
      if (!(v.k > 0)) return { galat: 'Isi pengeluaran per bulannya dulu.' }; var t = v.k * +v.s, k = Math.max(0, t - (v.a || 0)), b = v.m > 0 ? Math.ceil(k / v.m) : 0;
      return { label: 'Dana darurat yang disarankan', utama: rp(t), ket: k === 0 ? 'Sudah cukup.' : 'Masih kurang ' + rp(k) + (b ? ', terkumpul dalam ' + b + ' bulan' + (b > 12 ? ' (' + fmt(b / 12, 1) + ' tahun)' : '') + '.' : '.'), rinci: [['Pengeluaran per bulan', rp(v.k)], ['Lama bertahan', v.s + ' bulan'], ['Dana yang ada sekarang cukup untuk', fmt((v.a || 0) / v.k, 1) + ' bulan']], catatan: 'Simpan di tempat yang mudah diambil dan terpisah dari rekening belanja, misalnya rekening kedua tanpa kartu atau reksa dana pasar uang.' };
    }
  });
  A.kalk('target-menabung', {
    isian: [
      { n: 't', t: 'rp', l: 'Target uang', v: 20000000 }, { n: 'a', t: 'rp', l: 'Uang yang sudah ada', v: 1000000 }, { n: 'n', l: 'Harus tercapai dalam', v: 24, s: 'bulan', cip: [6, 12, 24, 36, 60] }, { n: 'r', l: 'Imbal hasil per tahun', v: 0, s: '%', b: 'Isi 0 kalau disimpan di rumah atau tabungan biasa.' }
    ],
    hitung: function (v) {
      var n = Math.round(v.n), i = (v.r || 0) / 1200, a = v.a || 0; if (!(v.t > 0) || !(n > 0) || n > 600) return { galat: 'Isi target dan lamanya dulu.' };
      var sisa = v.t - a * Math.pow(1 + i, n); if (sisa <= 0) return { label: 'Setoran per bulan', utama: 'Rp0', ket: 'Uang yang ada sudah cukup mencapai target.' };
      var s = i ? sisa * i / (Math.pow(1 + i, n) - 1) : sisa / n;
      return { label: 'Setoran per bulan', utama: rp(Math.ceil(s / 100) * 100), ket: 'Sama dengan ' + rp(Math.ceil(s / 30.4 / 100) * 100) + ' per hari.', rinci: [['Per minggu', rp(s * 12 / 52)], ['Total yang kamu setor', rp(s * n)], ['Dari imbal hasil', rp(v.t - a - s * n)]], langkah: i ? null : ['(' + rp(v.t) + ' - ' + rp(a) + ') ÷ ' + n + ' bulan = ' + rp(s)] };
    }
  });
  A.kalk('kalkulator-emas', {
    isian: [
      { n: 'b', l: 'Berat emas', v: 5 }, { n: 's', t: 'pilih', l: 'Satuan', v: '1', o: [['1', 'gram'], ['3.33', 'mayam (3,33 gram)'], ['6.7', 'suku (6,7 gram)'], ['31.1035', 'troy ounce']] },
      { n: 'k', t: 'pilih', l: 'Kadar', v: '99.99', o: [['99.99', '24 karat (99,99%)'], ['91.6', '22 karat (91,6%)'], ['87.5', '21 karat (87,5%)'], ['75', '18 karat (75%)'], ['70', '17 karat (70%)'], ['58.5', '14 karat (58,5%)'], ['42', '10 karat (42%)'], ['37.5', '9 karat (37,5%)']] },
      { n: 'h', t: 'rp', l: 'Harga emas murni per gram', v: 2500000, b: 'Angka contoh. Lihat harga hari ini di toko emas, Pegadaian, atau Antam.' }, { n: 'p', l: 'Potongan toko saat dijual', v: 5, s: '%' }
    ],
    hitung: function (v) {
      var g = v.b * +v.s, m = g * +v.k / 100, n = m * v.h; if (!(g > 0) || !(v.h > 0)) return { galat: 'Isi berat dan harga emasnya dulu.' };
      return { label: 'Nilai kandungan emasnya', utama: rp(n), ket: 'Kalau dijual dengan potongan ' + fmt(v.p || 0) + '%: ' + rp(n * (1 - (v.p || 0) / 100)) + '.', rinci: [['Berat', fmt(g) + ' gram'], ['Emas murni di dalamnya', fmt(m, 3) + ' gram'], ['Nishab zakat emas 85 gram', m >= 85 ? 'sudah tercapai' : 'belum tercapai']], langkah: ['Emas murni = ' + fmt(g) + ' × ' + fmt(+v.k) + '% = ' + fmt(m, 3) + ' gram', 'Nilai = ' + fmt(m, 3) + ' × ' + rp(v.h) + ' = ' + rp(n)], catatan: 'Harga jual di toko juga memperhitungkan ongkos pembuatan dan kondisi perhiasan.' };
    }
  });

  /* ---------- sehat dan rumah ---------- */
  A.kalk('kebutuhan-air-minum', {
    isian: [{ n: 'b', l: 'Berat badan', v: 60, s: 'kg' }, { n: 'o', l: 'Olahraga hari ini', v: 30, s: 'menit' }, { n: 'p', t: 'centang', l: 'Cuaca panas atau banyak berkeringat', v: false }],
    hitung: function (v) {
      if (!(v.b >= 30 && v.b <= 250)) return { galat: 'Isi berat badan 30 sampai 250 kg (dewasa).' }; var d = v.b * 30, o = Math.max(0, v.o || 0) / 30 * 350, t = d + o + (v.p ? 500 : 0);
      return { label: 'Perkiraan cairan per hari', utama: fmt(t / 1000, 1) + ' liter', ket: 'Kira-kira ' + Math.round(t / 250) + ' gelas ukuran 250 ml, termasuk dari kuah, teh, dan buah.', rinci: [['Kebutuhan dasar (30 ml × berat)', fmt(d) + ' ml'], ['Tambahan olahraga', fmt(o) + ' ml'], ['Tambahan cuaca panas', v.p ? '500 ml' : '0 ml']], catatan: 'Patokan umum untuk orang dewasa sehat. Penderita sakit ginjal, jantung, atau yang diminta membatasi cairan harus mengikuti anjuran dokter. Warna urine kuning muda tanda cairanmu cukup.' };
    }
  });
  A.kalk('detak-jantung-olahraga', {
    isian: [{ n: 'u', l: 'Umur', v: 30, s: 'tahun' }, { n: 'r', l: 'Denyut nadi saat istirahat', v: 70, s: 'per menit', b: 'Hitung setelah bangun tidur selama satu menit.' }],
    hitung: function (v) {
      if (!(v.u >= 15 && v.u <= 90) || !(v.r >= 35 && v.r <= 110)) return { galat: 'Isi umur 15 sampai 90 tahun dan nadi istirahat 35 sampai 110.' }; var m = 220 - v.u, c = m - v.r, Z = [['Sangat ringan', 50, 60, 'pemanasan, jalan santai'], ['Ringan', 60, 70, 'lari pelan, masih bisa mengobrol'], ['Sedang', 70, 80, 'napas mulai berat'], ['Berat', 80, 90, 'hanya bisa bicara satu dua kata'], ['Maksimal', 90, 100, 'sprint pendek']];
      return { label: 'Zona olahraga ringan sampai sedang', utama: Math.round(v.r + c * 0.6) + ' - ' + Math.round(v.r + c * 0.8) + ' per menit', ket: 'Perkiraan denyut maksimal ' + m + ' per menit.', tabel: { kepala: ['Zona', 'Denyut per menit', 'Terasa'], baris: Z.map(function (z) { return [z[0] + ' (' + z[1] + '-' + z[2] + '%)', Math.round(v.r + c * z[1] / 100) + ' - ' + Math.round(v.r + c * z[2] / 100), z[3]]; }) }, langkah: ['Denyut maksimal = 220 - ' + fmt(v.u) + ' = ' + m, 'Cadangan = ' + m + ' - ' + fmt(v.r) + ' = ' + c, 'Zona = nadi istirahat + persen × cadangan'], catatan: 'Rumusnya perkiraan dan bisa meleset 10 denyut lebih. Kalau punya penyakit jantung, sering pusing, atau baru mulai olahraga di atas 40 tahun, periksa ke dokter dulu. Berhenti kalau dada nyeri atau sesak.' };
    }
  });
  A.kalk('prediksi-tinggi-anak', {
    isian: [{ n: 'j', t: 'seg', l: 'Anak', v: 'l', o: [['l', 'Laki-laki'], ['p', 'Perempuan']] }, { n: 'a', l: 'Tinggi ayah', v: 168, s: 'cm' }, { n: 'i', l: 'Tinggi ibu', v: 156, s: 'cm' }],
    hitung: function (v) {
      if (!(v.a >= 130 && v.a <= 220) || !(v.i >= 120 && v.i <= 210)) return { galat: 'Isi tinggi ayah dan ibu dalam cm.' }; var t = (v.a + v.i + (v.j === 'l' ? 13 : -13)) / 2;
      return { label: 'Perkiraan tinggi dewasa', utama: fmt(t, 1) + ' cm', ket: 'Kisaran yang wajar ' + fmt(t - 8.5, 1) + ' sampai ' + fmt(t + 8.5, 1) + ' cm.', langkah: ['Potensi tinggi genetik = (ayah + ibu ' + (v.j === 'l' ? '+' : '-') + ' 13) ÷ 2 = (' + fmt(v.a) + ' + ' + fmt(v.i) + ' ' + (v.j === 'l' ? '+' : '-') + ' 13) ÷ 2 = ' + fmt(t, 1) + ' cm'], catatan: 'Ini potensi dari keturunan. Gizi, tidur, olahraga, dan penyakit ikut menentukan. Ukur tinggi anak rutin di posyandu; kalau garisnya di KIA mendatar atau turun, bawa ke puskesmas.' };
    }
  });
  var GD = { A: ['AA', 'AO'], B: ['BB', 'BO'], AB: ['AB'], O: ['OO'] };
  A.kalk('golongan-darah-anak', {
    isian: [{ n: 'a', t: 'seg', l: 'Golongan darah ayah', v: 'A', o: [['A', 'A'], ['B', 'B'], ['AB', 'AB'], ['O', 'O']] }, { n: 'i', t: 'seg', l: 'Golongan darah ibu', v: 'B', o: [['A', 'A'], ['B', 'B'], ['AB', 'AB'], ['O', 'O']] }, { n: 'r', t: 'seg', l: 'Rhesus ayah dan ibu', v: 'pp', o: [['pp', 'Keduanya positif'], ['pn', 'Salah satu negatif'], ['nn', 'Keduanya negatif']] }],
    hitung: function (v) {
      var m = {}, n = 0; GD[v.a].forEach(function (x) { GD[v.i].forEach(function (y) { [0, 1].forEach(function (p) { [0, 1].forEach(function (q) { var g = [x[p], y[q]].sort().join('').replace(/O/g, '') || 'O', k = g === 'AA' ? 'A' : g === 'BB' ? 'B' : g; m[k] = (m[k] || 0) + 1; n++; }); }); }); });
      var bisa = ['A', 'B', 'AB', 'O'].filter(function (k) { return m[k]; }), tidak = ['A', 'B', 'AB', 'O'].filter(function (k) { return !m[k]; });
      return { label: 'Kemungkinan golongan darah anak', utama: bisa.join(', '), ket: tidak.length ? 'Tidak mungkin: ' + tidak.join(', ') + '.' : 'Semua golongan mungkin muncul.', rinci: bisa.map(function (k) { return ['Golongan ' + k, 'peluang sekitar ' + fmt(m[k] / n * 100, 1) + '%']; }).concat([['Rhesus anak', v.r === 'nn' ? 'negatif' : 'positif atau negatif']]), catatan: 'Peluangnya rata-rata, karena orang bergolongan A bisa bergenotipe AA atau AO. Jangan dipakai untuk memastikan hubungan keluarga; untuk itu perlu tes DNA. Ibu bergolongan rhesus negatif perlu memberi tahu dokter saat hamil.' };
    }
  });
  A.kalk('jam-tidur', {
    isian: [{ n: 'c', t: 'seg', l: 'Yang kamu tahu', v: 'bangun', o: [['bangun', 'Jam bangun'], ['tidur', 'Jam tidur']] }, { n: 'j', t: 'jam', l: 'Pukul', v: '05:00' }, { n: 'l', l: 'Biasanya terlelap setelah', v: 15, s: 'menit' }],
    hitung: function (v) {
      var m = /^(\d\d):(\d\d)$/.exec(v.j || ''); if (!m) return { galat: 'Isi jamnya dulu.' }; var t = +m[1] * 60 + +m[2], l = Math.max(0, v.l || 0); function p(x) { x = ((Math.round(x) % 1440) + 1440) % 1440; return ('0' + Math.floor(x / 60)).slice(-2) + '.' + ('0' + x % 60).slice(-2); }
      var S = [6, 5, 4, 3].map(function (k) { return [k, v.c === 'bangun' ? p(t - k * 90 - l) : p(t + k * 90 + l), k * 1.5]; });
      return { label: v.c === 'bangun' ? 'Mulai berbaring pukul' : 'Pasang alarm pukul', utama: S[0][1] + ' atau ' + S[1][1], ket: 'Untuk 9 atau 7,5 jam tidur. Orang dewasa butuh paling sedikit 7 jam.', tabel: { kepala: ['Pilihan', 'Lama tidur', 'Jumlah siklus'], baris: S.map(function (s, i) { return { sel: [s[1], fmt(s[2]) + ' jam', s[0] + ' siklus' + (s[2] < 7 ? ' (kurang untuk dewasa)' : '')], aktif: i < 2 }; }) }, catatan: 'Satu siklus tidur rata-rata 90 menit, tetapi bisa 70 sampai 120 menit. Jam tidur yang tetap setiap hari lebih penting daripada hitungan siklusnya.' };
    }
  });

  var KT = { F4: [21.5, 33], A4: [21, 29.7], A3: [29.7, 42], A2: [42, 59.4], A1: [59.4, 84.1], A0: [84.1, 118.9], A5: [14.8, 21], A6: [10.5, 14.8], B5: [17.6, 25], B4: [25, 35.3], Letter: [21.59, 27.94], Legal: [21.59, 35.56], 'Kartu nama': [9, 5.5], 'Foto 4R': [10.2, 15.2], 'Foto 10R': [20.3, 25.4], 'Kertas struk 58': [5.8, 20], KTP: [8.56, 5.398] };
  A.kalk('ukuran-kertas', {
    isian: [{ n: 'k', t: 'pilih', l: 'Kertas', v: 'F4', o: Object.keys(KT).map(function (x) { return [x, x === 'F4' ? 'F4 atau folio' : x === 'KTP' ? 'KTP, SIM, kartu ATM' : x === 'Kertas struk 58' ? 'Struk 58 mm (contoh panjang 20 cm)' : x]; }) }, { n: 'd', l: 'Resolusi', v: 300, s: 'dpi', cip: [72, 96, 150, 300, 600] }, { n: 'r', t: 'centang', l: 'Mendatar (landscape)', v: false }],
    hitung: function (v) {
      var u = KT[v.k].slice(); if (!(v.d > 0 && v.d <= 2400)) return { galat: 'Isi resolusi 1 sampai 2.400 dpi.' }; if (v.r) u.reverse(); function px(c) { return Math.round(c / 2.54 * v.d); }
      return { label: 'Ukuran ' + v.k, utama: fmt(u[0]) + ' × ' + fmt(u[1]) + ' cm', ket: fmt(px(u[0]), 0) + ' × ' + fmt(px(u[1]), 0) + ' piksel pada ' + fmt(v.d) + ' dpi.', rinci: [['Milimeter', fmt(u[0] * 10, 1) + ' × ' + fmt(u[1] * 10, 1) + ' mm'], ['Inci', fmt(u[0] / 2.54, 2) + ' × ' + fmt(u[1] / 2.54, 2) + ' inci']], tabel: { judul: 'Semua ukuran', kepala: ['Kertas', 'cm', 'inci', 'piksel 300 dpi'], baris: Object.keys(KT).map(function (k) { var x = KT[k]; return { sel: [k, fmt(x[0]) + ' × ' + fmt(x[1]), fmt(x[0] / 2.54, 2) + ' × ' + fmt(x[1] / 2.54, 2), fmt(Math.round(x[0] / 2.54 * 300), 0) + ' × ' + fmt(Math.round(x[1] / 2.54 * 300), 0)], aktif: k === v.k }; }) } };
    }
  });
  A.kalk('ukuran-cincin', {
    isian: [{ n: 'c', t: 'seg', l: 'Yang diukur', v: 'keliling', o: [['keliling', 'Keliling jari'], ['diameter', 'Diameter dalam cincin']] }, { n: 'x', l: 'Hasil ukur', v: 54, s: 'mm' }],
    hitung: function (v) {
      var k = v.c === 'keliling' ? v.x : v.x * Math.PI; if (!(k >= 38 && k <= 80)) return { galat: v.c === 'keliling' ? 'Keliling jari biasanya 40 sampai 75 mm.' : 'Diameter dalam cincin biasanya 13 sampai 24 mm.' };
      function id(kl) { return Math.max(1, Math.round(kl - 40)); } var us = (k / Math.PI - 11.63) / 0.8128;
      var B = []; for (var n = 8; n <= 30; n++) B.push({ sel: [String(n), fmt((n + 40) / Math.PI, 1) + ' mm', (n + 40) + ' mm', fmt(Math.round((((n + 40) / Math.PI - 11.63) / 0.8128) * 2) / 2, 1)], aktif: n === id(k) });
      return { label: 'Ukuran cincin Indonesia', utama: 'Nomor ' + id(k), ket: 'Setara ukuran US ' + fmt(Math.round(us * 2) / 2, 1) + ' dan EU ' + fmt(Math.round(k), 0) + '.', rinci: [['Diameter dalam', fmt(k / Math.PI, 1) + ' mm'], ['Keliling dalam', fmt(k, 1) + ' mm']], tabel: { judul: 'Tabel ukuran cincin', kepala: ['Indonesia', 'Diameter', 'Keliling', 'US'], baris: B }, catatan: 'Nomor di tiap toko bisa berbeda satu angka. Ukur di sore hari saat jari sedikit membesar, dan coba langsung kalau bisa.' };
    }
  });

  // ---------- diskon ----------
  A.kalk('kalkulator-diskon', {
    isian: [
      { n: 'h', t: 'rp', l: 'Harga sebelum diskon', v: 250000 }, { n: 'j', l: 'Jumlah barang', v: 1 },
      { n: 'a', l: 'Diskon', v: 50, s: '%', cip: [10, 20, 25, 30, 50, 70] }, { n: 'b', l: 'Diskon tambahan', v: 20, s: '%', b: 'Untuk promo seperti 50% + 20%. Isi 0 kalau tidak ada.' },
      { n: 'p', t: 'rp', l: 'Potongan voucher', v: 0 }, { n: 'c', l: 'Cashback', v: 0, s: '%' }, { n: 'm', t: 'rp', l: 'Cashback paling banyak', v: 0, b: 'Isi 0 kalau tidak dibatasi.' }
    ],
    hitung: function (v) {
      if (!(v.h > 0)) return { galat: 'Isi harganya dulu.' }; var a = v.a || 0, b = v.b || 0; if (a < 0 || b < 0 || a > 100 || b > 100) return { galat: 'Diskonnya diisi 0 sampai 100 persen.' };
      var n = Math.max(1, v.j || 1), t = v.h * n, s1 = t * (1 - a / 100), s2 = s1 * (1 - b / 100), by = Math.max(0, s2 - (v.p || 0)), cb = by * (v.c || 0) / 100; if (v.m > 0) cb = Math.min(cb, v.m); var akhir = by - cb, hemat = t - akhir, r = [['Harga awal', rp(t)], ['Diskon ' + fmt(a) + '%', '-' + rp(t - s1)]]; if (b) r.push(['Diskon tambahan ' + fmt(b) + '%', '-' + rp(s1 - s2)]); if (v.p > 0) r.push(['Voucher', '-' + rp(Math.min(v.p, s2))]); r.push(['Dibayar di kasir', rp(by), 'tebal']); if (cb > 0) r.push(['Cashback diterima', rp(cb)]); if (n > 1) r.push(['Harga per barang', rp(akhir / n)]);
      return { label: cb > 0 ? 'Harga sesudah cashback' : 'Yang dibayar', utama: rp(akhir), ket: 'Hemat ' + rp(hemat) + ', setara diskon ' + A.pct(hemat / t * 100, 1) + '.', rinci: r, langkah: [rp(t) + ' × (100% - ' + fmt(a) + '%) = ' + rp(s1)].concat(b ? [rp(s1) + ' × (100% - ' + fmt(b) + '%) = ' + rp(s2)] : []).concat(v.p > 0 ? [rp(s2) + ' - voucher ' + rp(v.p) + ' = ' + rp(by)] : []), catatan: b ? 'Diskon ' + fmt(a) + '% + ' + fmt(b) + '% tidak sama dengan ' + fmt(a + b) + '%. Hasil sebenarnya ' + A.pct((1 - (1 - a / 100) * (1 - b / 100)) * 100, 1) + '.' : '' };
    }
  });

  // ---------- selisih tanggal ----------
  A.kalk('selisih-tanggal', {
    isian: [
      { n: 'c', t: 'seg', l: 'Mau menghitung', v: 'beda', o: [['beda', 'Jarak dua tanggal'], ['tambah', 'Tanggal sesudah atau sebelum']] },
      { n: 'a', t: 'tanggal', l: 'Tanggal mulai', v: function () { return A.iso(A.hariIni()); } }, { n: 'b', t: 'tanggal', l: 'Tanggal selesai', v: function () { return A.iso(A.tambahHari(A.hariIni(), 100)); }, jika: 'c=beda' }, { n: 'i', t: 'centang', l: 'Hari pertama ikut dihitung', v: false, jika: 'c=beda' },
      { n: 'n', l: 'Berapa', v: 40, jika: 'c=tambah' }, { n: 's', t: 'pilih', l: 'Satuan', v: 'hari', o: [['hari', 'hari'], ['minggu', 'minggu'], ['bulan', 'bulan'], ['tahun', 'tahun']], jika: 'c=tambah' }, { n: 'r', t: 'seg', l: 'Arah', v: '1', o: [['1', 'Sesudahnya'], ['-1', 'Sebelumnya']], jika: 'c=tambah' }
    ],
    hitung: function (v) {
      var a = v.a, H = 86400000; if (!a) return { galat: 'Isi tanggal mulainya dulu.' }; function tambahBulan(d, n) { var y = d.getUTCFullYear(), m = d.getUTCMonth() + n, x = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); return new Date(Date.UTC(y, m, Math.min(d.getUTCDate(), x))); }
      if (v.c === 'tambah') { var n = Math.round((v.n || 0) * +v.r); if (Math.abs(n) > 200000) return { galat: 'Angkanya terlalu besar.' }; var h = v.s === 'hari' ? A.tambahHari(a, n) : v.s === 'minggu' ? A.tambahHari(a, n * 7) : tambahBulan(a, v.s === 'tahun' ? n * 12 : n); return { label: fmt(Math.abs(n)) + ' ' + v.s + (n < 0 ? ' sebelum ' : ' sesudah ') + A.tglPanjang(a), utama: A.tglPanjang(h, true), ket: 'Berjarak ' + fmt(Math.abs(A.bedaHari(a, h))) + ' hari.', rinci: [['Tanggal awal', A.tglPanjang(a, true)], ['Dari hari ini', (function (d) { return d === 0 ? 'hari ini' : fmt(Math.abs(d)) + ' hari ' + (d > 0 ? 'lagi' : 'yang lalu'); })(A.bedaHari(A.hariIni(), h))]], catatan: v.s === 'hari' && [40, 100, 1000].indexOf(n) >= 0 ? 'Untuk peringatan 40, 100, atau 1.000 hari, hari wafat biasanya dihitung sebagai hari pertama, jadi tanggalnya satu hari lebih awal dari hasil ini.' : '' }; }
      var b = v.b; if (!b) return { galat: 'Isi tanggal selesainya dulu.' }; var tk = b < a, x = tk ? b : a, y = tk ? a : b, d = A.bedaHari(x, y), t = d + (v.i ? 1 : 0), bl = 0; while (tambahBulan(x, bl + 1) <= y) bl++; var ss = A.bedaHari(tambahBulan(x, bl), y), kr = 0; for (var i = v.i ? 0 : 1; i <= d; i++) { var w = new Date(x.getTime() + i * H).getUTCDay(); if (w && w < 6) kr++; if (i > 80000) break; }
      return { label: 'Jaraknya', utama: fmt(t) + ' hari', ket: [Math.floor(bl / 12) ? Math.floor(bl / 12) + ' tahun' : '', bl % 12 ? bl % 12 + ' bulan' : '', ss ? ss + ' hari' : ''].filter(Boolean).join(' ') || 'Tanggalnya sama.', rinci: [['Mulai', A.tglPanjang(x, true)], ['Selesai', A.tglPanjang(y, true)], ['Dalam minggu', fmt(Math.floor(t / 7)) + ' minggu' + (t % 7 ? ' ' + t % 7 + ' hari' : '')], ['Senin sampai Jumat', fmt(kr) + ' hari'], ['Sabtu dan Minggu', fmt(t - kr) + ' hari'], ['Dalam jam', fmt(t * 24) + ' jam']], catatan: 'Hari Senin sampai Jumat di sini belum dikurangi libur nasional.' };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

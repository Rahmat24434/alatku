/* Konversi satuan. Satu halaman per besaran, memakai mesin yang sama. */
(function (w) {
  'use strict';
  var A = w.Alatku;
  // [kode, nama, faktor ke satuan dasar, singkatan]
  var B = {
    panjang: [['mm', 'Milimeter', 0.001], ['cm', 'Sentimeter', 0.01], ['dm', 'Desimeter', 0.1], ['m', 'Meter', 1], ['km', 'Kilometer', 1000], ['inci', 'Inci', 0.0254], ['kaki', 'Kaki (feet)', 0.3048], ['yard', 'Yard', 0.9144], ['mil', 'Mil', 1609.344], ['mil laut', 'Mil laut', 1852]],
    berat: [['mg', 'Miligram', 1e-6], ['g', 'Gram', 0.001], ['ons', 'Ons', 0.1], ['pon', 'Pon Indonesia (0,5 kg)', 0.5], ['kg', 'Kilogram', 1], ['kuintal', 'Kuintal', 100], ['ton', 'Ton', 1000], ['oz', 'Ounce (oz)', 0.028349523125], ['lb', 'Pound (lb)', 0.45359237], ['mayam', 'Mayam emas (3,33 g)', 0.00333]],
    volume: [['ml', 'Mililiter (cc)', 0.001], ['cl', 'Sentiliter', 0.01], ['dl', 'Desiliter', 0.1], ['liter', 'Liter (dm³)', 1], ['m³', 'Meter kubik', 1000], ['sdt', 'Sendok teh (5 ml)', 0.005], ['sdm', 'Sendok makan (15 ml)', 0.015], ['gelas', 'Gelas takar (240 ml)', 0.24], ['galon air', 'Galon air minum (19 liter)', 19], ['gal AS', 'Galon Amerika', 3.785411784], ['barel', 'Barel minyak', 158.987294928]],
    luas: [['cm²', 'Sentimeter persegi', 1e-4], ['m²', 'Meter persegi', 1], ['are', 'Are', 100], ['ha', 'Hektare', 1e4], ['km²', 'Kilometer persegi', 1e6], ['tumbak', 'Tumbak atau bata (14 m²)', 14], ['ft²', 'Kaki persegi', 0.09290304], ['acre', 'Acre', 4046.8564224]],
    kecepatan: [['km/jam', 'Kilometer per jam', 1 / 3.6], ['m/s', 'Meter per detik', 1], ['mil/jam', 'Mil per jam (mph)', 0.44704], ['knot', 'Knot', 1852 / 3600], ['m/menit', 'Meter per menit', 1 / 60]],
    waktu: [['detik', 'Detik', 1], ['menit', 'Menit', 60], ['jam', 'Jam', 3600], ['hari', 'Hari', 86400], ['minggu', 'Minggu', 604800], ['bulan', 'Bulan (30 hari)', 2592000], ['tahun', 'Tahun (365 hari)', 31536000], ['windu', 'Windu (8 tahun)', 252288000], ['abad', 'Abad (100 tahun)', 3153600000]],
    data: [['bit', 'Bit', 0.125], ['B', 'Byte', 1], ['KB', 'Kilobyte (1.000 B)', 1e3], ['MB', 'Megabyte (1.000 KB)', 1e6], ['GB', 'Gigabyte (1.000 MB)', 1e9], ['TB', 'Terabyte (1.000 GB)', 1e12], ['KiB', 'Kibibyte (1.024 B)', 1024], ['MiB', 'Mebibyte (1.024 KiB)', 1048576], ['GiB', 'Gibibyte (1.024 MiB)', 1073741824], ['Mbit', 'Megabit', 125000]],
    tekanan: [['Pa', 'Pascal', 1], ['kPa', 'Kilopascal', 1e3], ['bar', 'Bar', 1e5], ['psi', 'Psi (ban)', 6894.757293168], ['atm', 'Atmosfer', 101325], ['kg/cm²', 'Kilogram per cm²', 98066.5], ['mmHg', 'Milimeter air raksa', 133.322387415]],
    energi: [['J', 'Joule', 1], ['kJ', 'Kilojoule', 1e3], ['kal', 'Kalori', 4.184], ['kkal', 'Kilokalori (Kal makanan)', 4184], ['Wh', 'Watt jam', 3600], ['kWh', 'Kilowatt jam', 3.6e6], ['BTU', 'BTU', 1055.05585262]],
    daya: [['W', 'Watt', 1], ['kW', 'Kilowatt', 1e3], ['MW', 'Megawatt', 1e6], ['PK', 'PK atau HP mekanis', 745.69987158], ['PS', 'PS (metrik)', 735.49875], ['BTU/jam', 'BTU per jam', 0.29307107]]
  };
  A.SATUAN = B;
  var rapi = A.rapiSatuan;
  function buat(id, jenis, dari, ke, v) {
    A.kalk(id, {
      isian: [{ n: 'x', l: 'Nilai', v: v == null ? 1 : v }, { n: 'dari', t: 'pilih', l: 'Dari', v: dari, o: B[jenis].map(function (s) { return [s[0], s[1] + (s[1].toLowerCase() === s[0] ? '' : ' (' + s[0] + ')').replace(/\((ons|kuintal|ton|liter|are|knot|detik|menit|jam|hari|minggu|bulan|tahun|windu|abad|bar|yard|mil|inci|kaki|acre|mayam|tumbak|gelas|barel|pon|mil laut|galon air)\)/, '').trim()]; }) }, { n: 'ke', t: 'pilih', l: 'Ke', v: ke, o: B[jenis].map(function (s) { return [s[0], s[1]]; }) }],
      hitung: function (h) {
        if (isNaN(h.x)) return { galat: 'Isi nilainya dengan angka.' };
        var D = B[jenis].filter(function (s) { return s[0] === h.dari; })[0], K = B[jenis].filter(function (s) { return s[0] === h.ke; })[0], y = h.x * D[2] / K[2], f = D[2] / K[2];
        return { label: rapi(h.x) + ' ' + D[0] + ' sama dengan', utama: rapi(y) + ' ' + K[0], ket: '1 ' + D[0] + ' = ' + rapi(f) + ' ' + K[0], tabel: { judul: rapi(h.x) + ' ' + D[0] + ' dalam satuan lain', kepala: ['Satuan', 'Nilai'], kanan: [1], baris: B[jenis].filter(function (s) { return s !== D; }).map(function (s) { return { sel: [s[1], rapi(h.x * D[2] / s[2]) + ' ' + s[0]], aktif: s === K }; }) } };
      }
    });
  }
  buat('konversi-panjang', 'panjang', 'cm', 'inci', 10);
  buat('konversi-berat', 'berat', 'kg', 'lb', 1);
  buat('konversi-volume', 'volume', 'ml', 'liter', 500);
  buat('konversi-luas', 'luas', 'ha', 'm²', 1);
  buat('konversi-kecepatan', 'kecepatan', 'km/jam', 'm/s', 60);
  buat('konversi-waktu', 'waktu', 'hari', 'jam', 1);
  buat('konversi-data', 'data', 'GB', 'MB', 1);
  buat('konversi-tekanan', 'tekanan', 'psi', 'bar', 32);
  buat('konversi-daya', 'daya', 'PK', 'W', 1);
  buat('konversi-energi', 'energi', 'kkal', 'kJ', 100);

  function kC(x, s) { return s === 'F' ? (x - 32) * 5 / 9 : s === 'R' ? x * 5 / 4 : s === 'K' ? x - 273.15 : x; }
  function dC(c, s) { return s === 'F' ? c * 9 / 5 + 32 : s === 'R' ? c * 4 / 5 : s === 'K' ? c + 273.15 : c; }
  var N = { C: 'Celsius (°C)', F: 'Fahrenheit (°F)', R: 'Reamur (°R)', K: 'Kelvin (K)' }, T = { C: '°C', F: '°F', R: '°R', K: 'K' };
  var RUM = { CF: '°F = 9/5 × °C + 32', CR: '°R = 4/5 × °C', CK: 'K = °C + 273,15', FC: '°C = 5/9 × (°F - 32)', FR: '°R = 4/9 × (°F - 32)', FK: 'K = 5/9 × (°F - 32) + 273,15', RC: '°C = 5/4 × °R', RF: '°F = 9/4 × °R + 32', RK: 'K = 5/4 × °R + 273,15', KC: '°C = K - 273,15', KF: '°F = 9/5 × (K - 273,15) + 32', KR: '°R = 4/5 × (K - 273,15)' };
  A.kalk('konversi-suhu', {
    isian: [{ n: 'x', l: 'Suhu', v: 37 }, { n: 'dari', t: 'pilih', l: 'Dari', v: 'C', o: Object.keys(N).map(function (k) { return [k, N[k]]; }) }, { n: 'ke', t: 'pilih', l: 'Ke', v: 'F', o: Object.keys(N).map(function (k) { return [k, N[k]]; }) }],
    hitung: function (h) {
      if (isNaN(h.x)) return { galat: 'Isi suhunya dengan angka.' };
      var c = kC(h.x, h.dari); if (c < -273.1500001) return { galat: 'Suhu itu di bawah nol mutlak (-273,15 °C), jadi tidak mungkin ada.' };
      var y = dC(c, h.ke);
      return { label: A.fmt(h.x, 2) + ' ' + T[h.dari] + ' sama dengan', utama: A.fmt(y, 2) + ' ' + T[h.ke], rinci: Object.keys(N).filter(function (k) { return k !== h.dari; }).map(function (k) { return [N[k], A.fmt(dC(c, k), 2) + ' ' + T[k]]; }), langkah: h.dari === h.ke ? null : ['Rumus: ' + RUM[h.dari + h.ke], 'Hasil: ' + A.fmt(y, 2) + ' ' + T[h.ke]] };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

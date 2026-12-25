/* Kalkulator jam: menjumlahkan durasi dan menghitung lama kerja. */
(function (w) {
  'use strict';
  var A = w.Alatku, f = A.fmt;
  function menit(t) { // "8:30", "8.30", "8 jam 30 menit", "90 menit", "45 detik", "8,5 jam" → detik
    t = String(t).trim().toLowerCase(); if (!t) return NaN; var m = /^(\d+)[:.](\d{1,2})(?:[:.](\d{1,2}))?$/.exec(t); if (m) return +m[1] * 3600 + +m[2] * 60 + +(m[3] || 0); var s = 0, ada = false, sisa = t.replace(/(\d+(?:[.,]\d+)?)\s*(jam|j|menit|mnt|m|detik|dtk|d)(?![a-z])/g, function (x, n, u) { ada = true; s += +n.replace(',', '.') * (u[0] === 'j' ? 3600 : u[0] === 'm' ? 60 : 1); return ''; }); return ada && !sisa.replace(/[\s,dan]/g, '') ? s : NaN;
  }
  function tulis(s) { var n = s < 0; s = Math.abs(Math.round(s)); var j = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), d = s % 60; return (n ? '-' : '') + ([j ? j + ' jam' : '', m ? m + ' menit' : '', d ? d + ' detik' : ''].filter(Boolean).join(' ') || '0 menit'); }
  function pj(t) { var m = /^(\d{1,2}):(\d{2})/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : NaN; }
  A.kalk('kalkulator-jam', {
    isian: [
      { n: 'c', t: 'seg', l: 'Yang dihitung', o: [['selisih', 'Dari jam ke jam'], ['jumlah', 'Jumlahkan durasi'], ['geser', 'Tambah atau kurang jam']], v: 'selisih' },
      { n: 'a', t: 'jam', l: 'Mulai', v: '08:00', jika: 'c=selisih|geser' }, { n: 'b', t: 'jam', l: 'Selesai', v: '16:30', jika: 'c=selisih' }, { n: 'i', l: 'Istirahat', v: 60, s: 'menit', jika: 'c=selisih' }, { n: 'h', l: 'Berapa hari', v: 5, s: 'hari', jika: 'c=selisih' }, { n: 'u', t: 'rp', l: 'Upah per jam (boleh kosong)', v: '', jika: 'c=selisih' },
      { n: 'd', t: 'area', l: 'Daftar durasi, satu baris satu', v: '1:45\n2 jam 20 menit\n50 menit\n- 0:30', rows: 6, jika: 'c=jumlah', b: 'Awali dengan tanda minus untuk mengurangi. Boleh menulis 1:45, 1:45:30, 90 menit, atau 1,5 jam.' },
      { n: 'g', t: 'teks', l: 'Ditambah', v: '9 jam 45 menit', jika: 'c=geser', b: 'Awali dengan tanda minus untuk mundur.' }
    ],
    hitung: function (v) {
      if (v.c === 'jumlah') { var s = 0, L = [], sl = []; String(v.d).split(/\n/).forEach(function (b, i) { b = b.trim(); if (!b) return; var n = /^[-−]/.test(b), x = menit(b.replace(/^[-−+]\s*/, '')); if (isNaN(x)) { sl.push(i + 1); return; } s += n ? -x : x; L.push([(n ? '- ' : '') + tulis(x), tulis(s)]); }); if (!L.length) return { galat: 'Tulis durasinya, satu baris satu. Contoh: 1:45' }; return { label: 'Jumlah durasi', utama: tulis(s), ket: f(s / 3600, 2) + ' jam, atau ' + f(s / 60, 1) + ' menit.', tabel: { kepala: ['Durasi', 'Jumlah sampai baris ini'], baris: L }, catatan: sl.length ? 'Baris ' + sl.join(', ') + ' tidak terbaca dan dilewati.' : '' }; }
      var a = pj(v.a); if (isNaN(a)) return { galat: 'Isi jam mulainya.' };
      if (v.c === 'geser') { var n = /^\s*[-−]/.test(v.g), x = menit(String(v.g).replace(/^\s*[-−+]\s*/, '')); if (isNaN(x)) return { galat: 'Durasinya belum terbaca. Contoh: 9 jam 45 menit, atau 9:45.' }; var z = a + (n ? -x : x) / 60, h = Math.floor(z / 1440), q = Math.round(z - h * 1440); if (q === 1440) { q = 0; h++; } return { label: v.a + (n ? ' dikurangi ' : ' ditambah ') + tulis(x), utama: ('0' + Math.floor(q / 60)).slice(-2) + ':' + ('0' + q % 60).slice(-2), ket: h === 0 ? 'Di hari yang sama.' : h > 0 ? h + ' hari berikutnya.' : -h + ' hari sebelumnya.' }; }
      var b = pj(v.b); if (isNaN(b)) return { galat: 'Isi jam selesainya.' }; var lw = b < a || (b === a), l = (b - a + (lw ? 1440 : 0)), i = v.i > 0 ? v.i : 0, bs = l - i; if (bs < 0) return { galat: 'Istirahatnya lebih lama daripada jam kerjanya.' }; var hr = v.h > 0 ? v.h : 1, R = [['Tanpa dikurangi istirahat', tulis(l * 60)], ['Dalam angka desimal', f(bs / 60, 2) + ' jam']]; if (hr !== 1) R.push(['Total ' + f(hr, 1) + ' hari', tulis(bs * hr * 60) + ' (' + f(bs * hr / 60, 2) + ' jam)', 'tebal']); if (v.u > 0) R.push(['Upah per hari', A.rp(v.u * bs / 60)], ['Upah ' + f(hr, 1) + ' hari', A.rp(v.u * bs / 60 * hr), 'tebal']);
      return { label: 'Lama per hari', utama: tulis(bs * 60), ket: v.a + ' sampai ' + v.b + (lw ? ' keesokan harinya' : '') + (i ? ', istirahat ' + f(i, 0) + ' menit.' : '.'), rinci: R };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

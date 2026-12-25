/* Kalkulator pelajaran: pecahan, KPK dan FPB, persamaan kuadrat, bangun datar dan ruang, bilangan, romawi, statistik. */
(function (w) {
  'use strict';
  var A = w.Alatku, fmt = A.fmt;
  function fpb(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  A.fpb = fpb;

  /* ---------- pecahan ---------- */
  function baca(t) {
    t = String(t || '').trim().replace(/\s*\/\s*/, '/').replace(',', '.');
    var m;
    if ((m = /^(-?)(\d+)\s+(\d+)\/(\d+)$/.exec(t))) return +m[4] ? [(m[1] ? -1 : 1) * (+m[2] * +m[4] + +m[3]), +m[4]] : null;
    if ((m = /^(-?\d+)\/(\d+)$/.exec(t))) return +m[2] ? [+m[1], +m[2]] : null;
    if ((m = /^(-?)(\d*)\.(\d{1,6})$/.exec(t))) { var p = Math.pow(10, m[3].length); return [(m[1] ? -1 : 1) * (+(m[2] || 0) * p + +m[3]), p]; }
    if (/^-?\d{1,9}$/.test(t)) return [+t, 1];
    return null;
  }
  function sed(p) { var g = fpb(p[0], p[1]) || 1, s = p[1] < 0 ? -1 : 1; return [s * p[0] / g, s * p[1] / g]; }
  function tulis(p) { return p[1] === 1 ? String(p[0]) : p[0] + '/' + p[1]; }
  function campur(p) { var a = Math.abs(p[0]); if (p[1] === 1 || a < p[1]) return tulis(p); return (p[0] < 0 ? '-' : '') + Math.floor(a / p[1]) + ' ' + a % p[1] + '/' + p[1]; }
  A.kalk('kalkulator-pecahan', {
    isian: [
      { n: 'a', t: 'teks', l: 'Pecahan pertama', v: '1 1/2', b: 'Tulis 3/4, 1 1/2, atau 0,75.' },
      { n: 'op', t: 'seg', l: 'Hitungan', v: '+', o: [['+', 'Tambah'], ['-', 'Kurang'], ['*', 'Kali'], [':', 'Bagi']] },
      { n: 'b', t: 'teks', l: 'Pecahan kedua', v: '2/3' }
    ],
    hitung: function (v) {
      var a = baca(v.a), b = baca(v.b), h, L = [];
      if (!a || !b) return { galat: 'Tulis pecahan seperti 3/4, 1 1/2, atau 0,75. Penyebut tidak boleh 0.' };
      if (v.a.indexOf(' ') > 0 || v.b.indexOf(' ') > 0 || /[.,]/.test(v.a + v.b)) L.push('Ubah ke pecahan biasa: ' + tulis(a) + ' dan ' + tulis(b));
      if (v.op === '+' || v.op === '-') {
        var k = a[1] / fpb(a[1], b[1]) * b[1], x = a[0] * k / a[1], y = b[0] * k / b[1]; h = [v.op === '+' ? x + y : x - y, k];
        if (a[1] !== b[1]) L.push('Samakan penyebut ke ' + k + ' (KPK dari ' + a[1] + ' dan ' + b[1] + '): ' + x + '/' + k + ' dan ' + y + '/' + k);
        L.push((v.op === '+' ? 'Jumlahkan' : 'Kurangkan') + ' pembilangnya: ' + x + ' ' + v.op + ' ' + y + ' = ' + h[0] + ', jadi ' + h[0] + '/' + k);
      } else if (v.op === '*') { h = [a[0] * b[0], a[1] * b[1]]; L.push('Kalikan pembilang dengan pembilang dan penyebut dengan penyebut: (' + a[0] + ' × ' + b[0] + ')/(' + a[1] + ' × ' + b[1] + ') = ' + h[0] + '/' + h[1]); }
      else { if (!b[0]) return { galat: 'Tidak bisa dibagi nol.' }; h = [a[0] * b[1], a[1] * b[0]]; L.push('Balik pecahan kedua lalu kalikan: ' + tulis(a) + ' × ' + b[1] + '/' + b[0] + ' = ' + h[0] + '/' + h[1]); }
      var s = sed(h), g = Math.abs(h[1] / s[1]);
      if (g > 1) L.push('Sederhanakan, bagi keduanya dengan ' + g + ': ' + tulis(s));
      if (campur(s) !== tulis(s)) L.push('Pecahan campurannya: ' + campur(s));
      return { label: 'Hasil', utama: campur(s), rinci: [['Pecahan biasa', tulis(s)], ['Desimal', fmt(s[0] / s[1], 6)], ['Persen', A.pct(s[0] / s[1] * 100, 2)]], langkah: L };
    }
  });

  /* ---------- KPK dan FPB ---------- */
  function faktor(n) { var f = {}, d = 2; while (n > 1 && d * d <= n) { while (n % d === 0) { f[d] = (f[d] || 0) + 1; n /= d; } d += d === 2 ? 1 : 2; } if (n > 1) f[n] = (f[n] || 0) + 1; return f; }
  var ATAS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function pangkat(n) { return n === 1 ? '' : String(n).split('').map(function (c) { return ATAS[+c]; }).join(''); }
  function tulisFaktor(f) { var k = Object.keys(f).map(Number).sort(function (a, b) { return a - b; }); return k.length ? k.map(function (x) { return x + pangkat(f[x]); }).join(' × ') : '1'; }
  A.kalk('kpk-fpb', {
    isian: [{ n: 'n', t: 'teks', l: 'Bilangan', v: '12, 18, 24', b: 'Pisahkan dengan koma atau spasi. Dua sampai delapan bilangan.', lebar: true }],
    hitung: function (v) {
      var n = String(v.n).split(/[\s,;]+/).filter(Boolean).map(Number);
      if (n.length < 2 || n.length > 8 || n.some(function (x) { return !(x > 0) || x % 1 || x > 1e9; })) return { galat: 'Tulis dua sampai delapan bilangan bulat positif, misalnya 12, 18, 24.' };
      var F = n.map(faktor), semua = {}, fp = {}, kp = {};
      F.forEach(function (f) { Object.keys(f).forEach(function (p) { semua[p] = 1; }); });
      Object.keys(semua).forEach(function (p) { var x = F.map(function (f) { return f[p] || 0; }), mn = Math.min.apply(null, x), mx = Math.max.apply(null, x); if (mn) fp[p] = mn; kp[p] = mx; });
      var g = n.reduce(fpb), k = n.reduce(function (a, b) { return a / fpb(a, b) * b; });
      return {
        label: 'KPK dan FPB dari ' + n.join(', '), utama: 'KPK ' + fmt(k, 0) + ', FPB ' + fmt(g, 0),
        langkah: n.map(function (x, i) { return 'Faktorisasi prima ' + fmt(x, 0) + ' = ' + tulisFaktor(F[i]); }).concat(['FPB: ambil faktor yang sama dengan pangkat terkecil = ' + tulisFaktor(fp) + ' = ' + fmt(g, 0), 'KPK: ambil semua faktor dengan pangkat terbesar = ' + tulisFaktor(kp) + ' = ' + fmt(k, 0)]),
        rinci: n.length === 2 ? [['Faktor persekutuan', faktorDari(g).slice(0, 24).join(', ')], ['Kelipatan persekutuan', [1, 2, 3, 4].map(function (x) { return fmt(k * x, 0); }).join(', ') + ', ...']] : null
      };
    }
  });
  function faktorDari(n) { var a = [], b = []; for (var i = 1; i * i <= n; i++) if (n % i === 0) { a.push(i); if (i !== n / i) b.unshift(n / i); } return a.concat(b); }

  /* ---------- persamaan kuadrat ---------- */
  function suku(a, b, c) { function s(k, x, awal) { if (!k) return ''; var t = Math.abs(k) === 1 && x ? x : fmt(Math.abs(k)) + x; return (k < 0 ? (awal ? '-' : ' - ') : awal ? '' : ' + ') + t; } var h = s(a, 'x²', true); h += s(b, 'x', !h); h += s(c, '', !h); return h || '0'; }
  A.kalk('persamaan-kuadrat', {
    isian: [{ n: 'a', l: 'a (angka di depan x²)', v: 1 }, { n: 'b', l: 'b (angka di depan x)', v: -5 }, { n: 'c', l: 'c (angka tanpa x)', v: 6 }],
    hitung: function (v) {
      var a = v.a, b = v.b || 0, c = v.c || 0;
      if (!a) return { galat: 'Nilai a tidak boleh 0. Kalau a = 0, persamaannya linear.' };
      var D = b * b - 4 * a * c, x1, x2, L = ['Persamaan: ' + suku(a, b, c) + ' = 0', 'Diskriminan D = b² - 4ac = (' + fmt(b) + ')² - 4 × (' + fmt(a) + ') × (' + fmt(c) + ') = ' + fmt(D)], u, ket;
      if (D >= 0) {
        x1 = (-b + Math.sqrt(D)) / (2 * a); x2 = (-b - Math.sqrt(D)) / (2 * a);
        u = D === 0 ? 'x = ' + fmt(x1) : 'x₁ = ' + fmt(Math.max(x1, x2)) + ', x₂ = ' + fmt(Math.min(x1, x2)); ket = D === 0 ? 'Dua akar kembar.' : 'Dua akar real yang berbeda.';
        L.push('x = (-b ± √D) ÷ 2a = (' + fmt(-b) + ' ± ' + fmt(Math.sqrt(D)) + ') ÷ ' + fmt(2 * a));
        if (x1 % 1 === 0 && x2 % 1 === 0) L.push('Bentuk faktor: ' + (a === 1 ? '' : fmt(a)) + '(x ' + (x1 < 0 ? '+ ' : '- ') + fmt(Math.abs(x1)) + ')(x ' + (x2 < 0 ? '+ ' : '- ') + fmt(Math.abs(x2)) + ') = 0');
      } else { var re = -b / (2 * a), im = Math.sqrt(-D) / Math.abs(2 * a); u = fmt(re) + ' ± ' + fmt(im) + 'i'; ket = 'D negatif, jadi tidak ada akar real. Grafiknya tidak memotong sumbu x.'; }
      var xp = -b / (2 * a), yp = a * xp * xp + b * xp + c;
      return { label: 'Akar persamaan', utama: u, ket: ket, rinci: [['Diskriminan', fmt(D)], ['Jumlah akar', fmt(-b / a)], ['Hasil kali akar', fmt(c / a)], ['Sumbu simetri', 'x = ' + fmt(xp)], ['Titik puncak', '(' + fmt(xp) + '; ' + fmt(yp) + ')'], ['Arah grafik', a > 0 ? 'terbuka ke atas' : 'terbuka ke bawah'], ['Memotong sumbu y di', '(0; ' + fmt(c) + ')']], langkah: L };
    }
  });

  /* ---------- bangun datar ---------- */
  var S = [['cm', 'cm'], ['m', 'm'], ['mm', 'mm']];
  A.kalk('luas-bangun-datar', {
    isian: [
      { n: 'b', t: 'pilih', l: 'Bangun', v: 'segitiga', o: [['persegi', 'Persegi'], ['panjang', 'Persegi panjang'], ['segitiga', 'Segitiga'], ['lingkaran', 'Lingkaran'], ['jajar', 'Jajar genjang'], ['trapesium', 'Trapesium'], ['belah', 'Belah ketupat'], ['layang', 'Layang-layang']] },
      { n: 'u', t: 'pilih', l: 'Satuan', v: 'cm', o: S },
      { n: 's', l: 'Sisi', v: 8, jika: 'b=persegi' },
      { n: 'p', l: 'Panjang', v: 12, jika: 'b=panjang' }, { n: 'l', l: 'Lebar', v: 7, jika: 'b=panjang' },
      { n: 'r', l: 'Jari-jari', v: 7, jika: 'b=lingkaran' },
      { n: 'a', l: 'Alas', v: 10, jika: 'b=segitiga|jajar' }, { n: 'a1', l: 'Sisi sejajar pertama', v: 8, jika: 'b=trapesium' }, { n: 'a2', l: 'Sisi sejajar kedua', v: 14, jika: 'b=trapesium' },
      { n: 't', l: 'Tinggi', v: 6, jika: 'b=segitiga|jajar|trapesium' },
      { n: 'm', l: 'Sisi miring atau sisi lain (boleh kosong)', v: '', b: 'Untuk keliling.', jika: 'b=segitiga|jajar|trapesium' }, { n: 'm2', l: 'Sisi ketiga (boleh kosong)', v: '', jika: 'b=segitiga|trapesium' },
      { n: 'd1', l: 'Diagonal 1', v: 12, jika: 'b=belah|layang' }, { n: 'd2', l: 'Diagonal 2', v: 16, jika: 'b=belah|layang' },
      { n: 'q1', l: 'Sisi pendek (boleh kosong)', v: '', jika: 'b=layang' }, { n: 'q2', l: 'Sisi panjang (boleh kosong)', v: '', jika: 'b=layang' }
    ],
    hitung: function (v) {
      var u = v.u, L, K = null, l = [], k;
      function ok() { for (var i = 0; i < arguments.length; i++) if (!(arguments[i] > 0)) return false; return true; }
      var f = fmt, G = { galat: 'Isi semua ukurannya dengan angka lebih dari 0.' };
      if (v.b === 'persegi') { if (!ok(v.s)) return G; L = v.s * v.s; K = 4 * v.s; l = ['Luas = sisi × sisi = ' + f(v.s) + ' × ' + f(v.s) + ' = ' + f(L), 'Keliling = 4 × sisi = 4 × ' + f(v.s) + ' = ' + f(K)]; }
      if (v.b === 'panjang') { if (!ok(v.p, v.l)) return G; L = v.p * v.l; K = 2 * (v.p + v.l); l = ['Luas = panjang × lebar = ' + f(v.p) + ' × ' + f(v.l) + ' = ' + f(L), 'Keliling = 2 × (panjang + lebar) = 2 × ' + f(v.p + v.l) + ' = ' + f(K)]; }
      if (v.b === 'lingkaran') { if (!ok(v.r)) return G; L = Math.PI * v.r * v.r; K = 2 * Math.PI * v.r; l = ['Luas = π × r² = 3,14159 × ' + f(v.r) + '² = ' + f(L), 'Keliling = 2 × π × r = ' + f(K)]; if (v.r % 7 === 0) l.push('Dengan π = 22/7: luas ' + f(22 / 7 * v.r * v.r) + ', keliling ' + f(44 / 7 * v.r)); }
      if (v.b === 'segitiga') { if (!ok(v.a, v.t)) return G; L = v.a * v.t / 2; l = ['Luas = ½ × alas × tinggi = ½ × ' + f(v.a) + ' × ' + f(v.t) + ' = ' + f(L)]; if (ok(v.m, v.m2)) { K = v.a + v.m + v.m2; l.push('Keliling = jumlah ketiga sisi = ' + f(K)); } }
      if (v.b === 'jajar') { if (!ok(v.a, v.t)) return G; L = v.a * v.t; l = ['Luas = alas × tinggi = ' + f(v.a) + ' × ' + f(v.t) + ' = ' + f(L)]; if (ok(v.m)) { K = 2 * (v.a + v.m); l.push('Keliling = 2 × (alas + sisi miring) = ' + f(K)); } }
      if (v.b === 'trapesium') { if (!ok(v.a1, v.a2, v.t)) return G; L = (v.a1 + v.a2) * v.t / 2; l = ['Luas = ½ × (jumlah sisi sejajar) × tinggi = ½ × ' + f(v.a1 + v.a2) + ' × ' + f(v.t) + ' = ' + f(L)]; if (ok(v.m, v.m2)) { K = v.a1 + v.a2 + v.m + v.m2; l.push('Keliling = jumlah semua sisi = ' + f(K)); } }
      if (v.b === 'belah') { if (!ok(v.d1, v.d2)) return G; L = v.d1 * v.d2 / 2; k = Math.sqrt(v.d1 * v.d1 + v.d2 * v.d2) / 2; K = 4 * k; l = ['Luas = ½ × d₁ × d₂ = ½ × ' + f(v.d1) + ' × ' + f(v.d2) + ' = ' + f(L), 'Sisi = ½ × √(d₁² + d₂²) = ' + f(k), 'Keliling = 4 × sisi = ' + f(K)]; }
      if (v.b === 'layang') { if (!ok(v.d1, v.d2)) return G; L = v.d1 * v.d2 / 2; l = ['Luas = ½ × d₁ × d₂ = ½ × ' + f(v.d1) + ' × ' + f(v.d2) + ' = ' + f(L)]; if (ok(v.q1, v.q2)) { K = 2 * (v.q1 + v.q2); l.push('Keliling = 2 × (sisi pendek + sisi panjang) = ' + f(K)); } }
      return { label: 'Luas', utama: f(L) + ' ' + u + '²', ket: K ? 'Keliling ' + f(K) + ' ' + u : 'Isi panjang sisinya kalau ingin tahu kelilingnya.', langkah: l };
    }
  });

  A.kalk('volume-bangun-ruang', {
    isian: [
      { n: 'b', t: 'pilih', l: 'Bangun', v: 'tabung', o: [['kubus', 'Kubus'], ['balok', 'Balok'], ['tabung', 'Tabung'], ['kerucut', 'Kerucut'], ['bola', 'Bola'], ['limas', 'Limas alas persegi panjang'], ['prisma', 'Prisma segitiga siku-siku']] },
      { n: 'u', t: 'pilih', l: 'Satuan', v: 'cm', o: S },
      { n: 's', l: 'Rusuk', v: 5, jika: 'b=kubus' },
      { n: 'p', l: 'Panjang', v: 10, jika: 'b=balok|limas' }, { n: 'l', l: 'Lebar', v: 6, jika: 'b=balok|limas' },
      { n: 'a', l: 'Alas segitiga', v: 3, jika: 'b=prisma' }, { n: 'ta', l: 'Tinggi segitiga', v: 4, jika: 'b=prisma' },
      { n: 'r', l: 'Jari-jari', v: 7, jika: 'b=tabung|kerucut|bola' },
      { n: 't', l: 'Tinggi', v: 10, jika: 'b=balok|tabung|kerucut|limas|prisma' }
    ],
    hitung: function (v) {
      var f = fmt, u = v.u, P = Math.PI, V, L, l, perlu = { kubus: ['s'], balok: ['p', 'l', 't'], tabung: ['r', 't'], kerucut: ['r', 't'], bola: ['r'], limas: ['p', 'l', 't'], prisma: ['a', 'ta', 't'] }[v.b], m;
      if (perlu.some(function (k) { return !(v[k] > 0); })) return { galat: 'Isi semua ukurannya dengan angka lebih dari 0.' };
      if (v.b === 'kubus') { V = Math.pow(v.s, 3); L = 6 * v.s * v.s; l = ['Volume = rusuk³ = ' + f(v.s) + '³ = ' + f(V), 'Luas permukaan = 6 × rusuk² = ' + f(L)]; }
      if (v.b === 'balok') { V = v.p * v.l * v.t; L = 2 * (v.p * v.l + v.p * v.t + v.l * v.t); l = ['Volume = p × l × t = ' + f(v.p) + ' × ' + f(v.l) + ' × ' + f(v.t) + ' = ' + f(V), 'Luas permukaan = 2 × (pl + pt + lt) = ' + f(L)]; }
      if (v.b === 'tabung') { V = P * v.r * v.r * v.t; L = 2 * P * v.r * (v.r + v.t); l = ['Volume = π × r² × t = 3,14159 × ' + f(v.r) + '² × ' + f(v.t) + ' = ' + f(V), 'Luas permukaan = 2 × π × r × (r + t) = ' + f(L)]; if (v.r % 7 === 0) l.push('Dengan π = 22/7: volume ' + f(22 / 7 * v.r * v.r * v.t)); }
      if (v.b === 'kerucut') { m = Math.sqrt(v.r * v.r + v.t * v.t); V = P * v.r * v.r * v.t / 3; L = P * v.r * (v.r + m); l = ['Volume = ⅓ × π × r² × t = ' + f(V), 'Garis pelukis s = √(r² + t²) = ' + f(m), 'Luas permukaan = π × r × (r + s) = ' + f(L)]; }
      if (v.b === 'bola') { V = 4 / 3 * P * Math.pow(v.r, 3); L = 4 * P * v.r * v.r; l = ['Volume = 4/3 × π × r³ = ' + f(V), 'Luas permukaan = 4 × π × r² = ' + f(L)]; }
      if (v.b === 'limas') { V = v.p * v.l * v.t / 3; L = v.p * v.l + v.p * Math.sqrt(v.l * v.l / 4 + v.t * v.t) + v.l * Math.sqrt(v.p * v.p / 4 + v.t * v.t); l = ['Volume = ⅓ × luas alas × t = ⅓ × ' + f(v.p * v.l) + ' × ' + f(v.t) + ' = ' + f(V), 'Luas permukaan = luas alas + empat sisi tegak = ' + f(L)]; }
      if (v.b === 'prisma') { m = Math.sqrt(v.a * v.a + v.ta * v.ta); V = v.a * v.ta / 2 * v.t; L = v.a * v.ta + (v.a + v.ta + m) * v.t; l = ['Luas alas = ½ × ' + f(v.a) + ' × ' + f(v.ta) + ' = ' + f(v.a * v.ta / 2), 'Volume = luas alas × tinggi = ' + f(V), 'Luas permukaan = 2 × luas alas + keliling alas × tinggi = ' + f(L)]; }
      var liter = V * { cm: 1e-3, m: 1e3, mm: 1e-6 }[u];
      return { label: 'Volume', utama: f(V) + ' ' + u + '³', ket: 'Setara ' + f(liter) + ' liter.', rinci: [['Luas permukaan', f(L) + ' ' + u + '²']], langkah: l };
    }
  });

  /* ---------- sistem bilangan ---------- */
  A.kalk('konversi-bilangan', {
    isian: [{ n: 'x', t: 'teks', l: 'Bilangan', v: '2027' }, { n: 'b', t: 'pilih', l: 'Dari', v: '10', o: [['10', 'Desimal (basis 10)'], ['2', 'Biner (basis 2)'], ['8', 'Oktal (basis 8)'], ['16', 'Heksadesimal (basis 16)']] }],
    hitung: function (v) {
      var x = String(v.x).trim().toUpperCase().replace(/^0[XBO]/, '').replace(/[\s_]/g, ''), b = +v.b; if (b === 10) x = x.replace(/\./g, '');
      var pola = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^\d+$/, 16: /^[0-9A-F]+$/ }[b];
      if (!pola.test(x) || x.length > 64) return { galat: { 2: 'Bilangan biner hanya berisi 0 dan 1.', 8: 'Bilangan oktal hanya berisi 0 sampai 7.', 10: 'Tulis bilangan bulat tanpa koma.', 16: 'Heksadesimal berisi 0-9 dan A-F.' }[b] };
      var n = BigInt((b === 2 ? '0b' : b === 8 ? '0o' : b === 16 ? '0x' : '') + x), L = [];
      if (b !== 10) L.push('Ke desimal: ' + x.split('').map(function (c, i) { return parseInt(c, 16) + '×' + b + pangkat0(x.length - 1 - i); }).slice(0, 16).join(' + ') + (x.length > 16 ? ' + ...' : '') + ' = ' + n);
      if (b !== 2 && n < 1048576n) { var s = [], y = Number(n); while (y > 0) { s.push(y + ' ÷ 2 = ' + Math.floor(y / 2) + ' sisa ' + y % 2); y = Math.floor(y / 2); } if (s.length) L = L.concat(s, ['Baca sisanya dari bawah ke atas: ' + n.toString(2)]); }
      var bin = n.toString(2), rapi = bin.padStart(Math.ceil(bin.length / 4) * 4, '0').replace(/(.{4})(?=.)/g, '$1 ');
      return { label: 'Desimal', utama: n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'), rinci: [['Biner', rapi, 'penuh'], ['Oktal', n.toString(8)], ['Heksadesimal', n.toString(16).toUpperCase()], ['Jumlah bit', String(bin.length)]], langkah: L, judulLangkah: 'Langkahnya' };
    }
  });
  function pangkat0(n) { return String(n).split('').map(function (c) { return ATAS[+c]; }).join(''); }

  /* ---------- angka romawi ---------- */
  var R = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  A.romawi = function (n) { var s = ''; R.forEach(function (r) { while (n >= r[0]) { s += r[1]; n -= r[0]; } }); return s; };
  A.kalk('angka-romawi', {
    isian: [{ n: 'x', t: 'teks', l: 'Angka biasa atau angka romawi', v: '2027', b: 'Contoh: 14, 1945, XIV, atau MMXXVII.', lebar: true }],
    hitung: function (v) {
      var x = String(v.x).trim().toUpperCase().replace(/\./g, ''), n, urai = [];
      if (/^\d+$/.test(x)) { n = +x; if (n < 1 || n > 3999) return { galat: 'Angka romawi biasa dipakai untuk 1 sampai 3.999.' }; var y = n; R.forEach(function (r) { var j = 0; while (y >= r[0]) { j++; y -= r[0]; } if (j) urai.push(fmt(r[0] * j) + ' = ' + r[1].repeat(j)); }); return { label: 'Angka romawi dari ' + fmt(n), utama: A.romawi(n), langkah: urai }; }
      if (!/^[MDCLXVI]+$/.test(x)) return { galat: 'Pakai huruf I, V, X, L, C, D, dan M saja.' };
      n = 0; var N = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }; for (var i = 0; i < x.length; i++) n += N[x[i]] < (N[x[i + 1]] || 0) ? -N[x[i]] : N[x[i]];
      if (A.romawi(n) !== x) return { galat: 'Penulisan ' + x + ' tidak baku. ' + (n > 0 && n < 4000 ? 'Untuk ' + fmt(n) + ' yang benar ' + A.romawi(n) + '.' : '') };
      var m = 0; y = n; R.forEach(function (r) { var j = 0; while (y >= r[0]) { j++; y -= r[0]; } if (j) urai.push(r[1].repeat(j) + ' = ' + fmt(r[0] * j)); m++; });
      return { label: x + ' adalah', utama: fmt(n), langkah: urai };
    }
  });

  /* ---------- rata-rata ---------- */
  A.kalk('kalkulator-rata-rata', {
    isian: [{ n: 'd', t: 'area', l: 'Data', v: '80 75 90 85 75 95 60', b: 'Pisahkan dengan spasi, baris baru, atau titik koma. Pakai koma untuk desimal, misalnya 7,5.' }],
    hitung: function (v) {
      var d = String(v.d).split(/[\s;]+/).filter(Boolean).map(function (x) { return A.angka(x.replace(/,$/, '')); });
      if (!d.length || d.some(isNaN)) return { galat: 'Ada isian yang bukan angka. Periksa lagi datanya.' };
      var s = d.slice().sort(function (a, b) { return a - b; }), n = d.length, jml = d.reduce(function (a, b) { return a + b; }, 0), r = jml / n;
      function med(a) { var m = a.length; return m % 2 ? a[(m - 1) / 2] : (a[m / 2 - 1] + a[m / 2]) / 2; }
      var c = {}, mx = 0; d.forEach(function (x) { c[x] = (c[x] || 0) + 1; mx = Math.max(mx, c[x]); });
      var mod = mx > 1 ? Object.keys(c).filter(function (k) { return c[k] === mx; }).map(Number).sort(function (a, b) { return a - b; }) : [], vr = d.reduce(function (a, b) { return a + (b - r) * (b - r); }, 0);
      return { label: 'Rata-rata (mean)', utama: fmt(r, 2), rinci: [['Median (nilai tengah)', fmt(med(s))], ['Modus (paling sering)', mod.length ? mod.map(function (x) { return fmt(x); }).join(', ') + ' (' + mx + ' kali)' : 'tidak ada'], ['Banyak data', fmt(n)], ['Jumlah', fmt(jml)], ['Terkecil', fmt(s[0])], ['Terbesar', fmt(s[n - 1])], ['Jangkauan', fmt(s[n - 1] - s[0])], ['Kuartil 1', fmt(med(n > 1 ? s.slice(0, Math.floor(n / 2)) : s))], ['Kuartil 3', fmt(med(n > 1 ? s.slice(Math.ceil(n / 2)) : s))], ['Simpangan baku populasi', fmt(Math.sqrt(vr / n), 3)], ['Simpangan baku sampel', n > 1 ? fmt(Math.sqrt(vr / (n - 1)), 3) : '-']], langkah: ['Jumlah semua data = ' + fmt(jml), 'Rata-rata = ' + fmt(jml) + ' ÷ ' + n + ' = ' + fmt(r, 4), 'Data diurutkan: ' + s.slice(0, 40).map(function (x) { return fmt(x); }).join('; ') + (n > 40 ? '; ...' : '')] };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

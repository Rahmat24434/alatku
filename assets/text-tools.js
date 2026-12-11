/* Alatku — alat teks & hitung. */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(root, s) { return root.querySelector(s); }
  function byId(p, k) { return document.getElementById(p + k); }

  // ======================= HITUNG KATA =======================
  A.register('hitung-kata', function (root, p) {
    var ta = byId(p, 'text');
    function set(k, v) { q(root, '[data-k="' + k + '"]').textContent = v; }
    function count() {
      var t = ta.value, words = (t.match(/\S+/g) || []).length;
      var sent = (t.match(/[^.!?…]+[.!?…]+/g) || []).length;
      if (!sent && t.trim()) sent = 1;
      var para = t.trim() ? t.split(/\n\s*\n/).filter(function (x) { return x.trim(); }).length : 0;
      set('words', A.num(words));
      set('chars', A.num(t.length));
      set('nosp', A.num(t.replace(/\s/g, '').length));
      set('sent', A.num(sent));
      set('para', A.num(para));
      set('read', (words ? Math.max(1, Math.round(words / 200)) : 0) + ' mnt');
    }
    ta.addEventListener('input', count);
    q(root, '[data-copy]').addEventListener('click', function () { if (ta.value) A.copy(ta.value); });
    q(root, '[data-clear]').addEventListener('click', function () { ta.value = ''; count(); ta.focus(); });
    count();
  });

  // ======================= UBAH HURUF & RAPIKAN =======================
  var KECIL = ['di', 'ke', 'dari', 'dan', 'yang', 'untuk', 'pada', 'dengan', 'atau', 'bagi', 'oleh', 'tentang', 'dalam', 'serta', 'tetapi', 'karena', 'agar', 'sehingga', 'per', 'pun', 'si', 'sang'];
  function isAcronym(w) { return w.length > 1 && /^[A-Z0-9]+$/.test(w) && /[A-Z]/.test(w); }
  function capWord(w) { return w.replace(/^([^A-Za-zÀ-ÿ]*)([a-zà-ÿ])/, function (m, pre, ch) { return pre + ch.toUpperCase(); }); }
  function caseText(t, mode) {
    var allUpper = t === t.toUpperCase();
    function keep(w) { return !allUpper && isAcronym(w.replace(/[^A-Za-z0-9]/g, '')); }
    if (mode === 'upper') return t.toUpperCase();
    if (mode === 'lower') return t.toLowerCase();
    if (mode === 'title' || mode === 'judul') {
      return t.split('\n').map(function (line) {
        var first = true;
        return line.split(/(\s+)/).map(function (w) {
          if (!w.trim()) return w;
          var out;
          if (keep(w)) out = w;
          else {
            var lw = w.toLowerCase(), bare = lw.replace(/[^a-zà-ÿ]/g, '');
            out = mode === 'judul' && !first && KECIL.indexOf(bare) >= 0 ? lw : lw.split('-').map(capWord).join('-');
          }
          first = false;
          return out;
        }).join('');
      }).join('\n');
    }
    if (mode === 'sentence') {
      return t.split(/(\s+)/).map(function (w) { return keep(w) ? w : w.toLowerCase(); }).join('')
        .replace(/(^\s*|[.!?]\s+|\n\s*)([a-zà-ÿ])/g, function (m, pre, ch) { return pre + ch.toUpperCase(); });
    }
    return t;
  }
  A.caseText = caseText;
  A.register('alat-teks', function (root, p) {
    var ta = byId(p, 'text'), undo = q(root, '[data-undo]'), stack = [];
    function apply(fn) {
      var before = ta.value, after = fn(before);
      if (after === before) { A.toast('Tidak ada yang berubah'); return; }
      stack.push(before);
      if (stack.length > 40) stack.shift();
      ta.value = after;
      undo.disabled = false;
    }
    var OPS = {
      upper: function (t) { return caseText(t, 'upper'); },
      lower: function (t) { return caseText(t, 'lower'); },
      title: function (t) { return caseText(t, 'title'); },
      judul: function (t) { return caseText(t, 'judul'); },
      sentence: function (t) { return caseText(t, 'sentence'); },
      spasi: function (t) { return t.replace(/[ \t ]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim(); },
      kosong: function (t) { return t.split('\n').filter(function (l) { return l.trim(); }).join('\n'); },
      dupe: function (t) { var seen = {}; return t.split('\n').filter(function (l) { var k = l.trim().toLowerCase(); if (!k) return true; if (seen[k]) return false; seen[k] = 1; return true; }).join('\n'); },
      sort: function (t) { return t.split('\n').sort(function (a, b) { return a.localeCompare(b, 'id', { sensitivity: 'base', numeric: true }); }).join('\n'); },
    };
    q(root, '.tbtns').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-op]');
      if (b) apply(OPS[b.dataset.op]);
    });
    undo.addEventListener('click', function () {
      if (!stack.length) return;
      ta.value = stack.pop();
      undo.disabled = !stack.length;
    });
    q(root, '[data-copy]').addEventListener('click', function () { if (ta.value) A.copy(ta.value); });
  });

  // ======================= TERBILANG =======================
  var SAT = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  function tb(n) {
    if (n < 12) return SAT[n];
    if (n < 20) return tb(n - 10) + ' belas';
    if (n < 100) return tb(Math.floor(n / 10)) + ' puluh' + (n % 10 ? ' ' + tb(n % 10) : '');
    if (n < 200) return 'seratus' + (n > 100 ? ' ' + tb(n - 100) : '');
    if (n < 1000) return tb(Math.floor(n / 100)) + ' ratus' + (n % 100 ? ' ' + tb(n % 100) : '');
    if (n < 2000) return 'seribu' + (n > 1000 ? ' ' + tb(n - 1000) : '');
    if (n < 1e6) return tb(Math.floor(n / 1000)) + ' ribu' + (n % 1000 ? ' ' + tb(n % 1000) : '');
    if (n < 1e9) return tb(Math.floor(n / 1e6)) + ' juta' + (n % 1e6 ? ' ' + tb(n % 1e6) : '');
    if (n < 1e12) return tb(Math.floor(n / 1e9)) + ' miliar' + (n % 1e9 ? ' ' + tb(n % 1e9) : '');
    return tb(Math.floor(n / 1e12)) + ' triliun' + (n % 1e12 ? ' ' + tb(n % 1e12) : '');
  }
  function terbilang(n) { return n === 0 ? 'nol' : tb(n); }
  A.terbilang = terbilang;
  A.register('terbilang', function (root, p) {
    var input = byId(p, 'num'), style = byId(p, 'style'), rp = byId(p, 'rp'), out = q(root, '[data-terbilang]'), fmt = q(root, '[data-fmt]');
    function update() {
      var raw = input.value.trim(), intPart = raw.split(',')[0], digits = intPart.replace(/\D/g, '');
      if (!digits) { out.textContent = '—'; fmt.textContent = 'Ketik angka, misalnya 1.250.000.'; return; }
      digits = digits.replace(/^0+(?=\d)/, '');
      if (digits.length > 15) { out.textContent = '—'; fmt.textContent = 'Angka terlalu besar. Batasnya 999 triliun.'; return; }
      var n = parseInt(digits, 10), t = terbilang(n) + (rp.checked ? ' rupiah' : '');
      if (style.value === 'title') t = t.replace(/(^|\s)([a-z])/g, function (m, s, c) { return s + c.toUpperCase(); });
      else if (style.value === 'sentence') t = t.charAt(0).toUpperCase() + t.slice(1);
      else if (style.value === 'upper') t = t.toUpperCase();
      out.textContent = t;
      fmt.textContent = 'Rp' + A.num(n) + (raw.indexOf(',') >= 0 ? ' · angka di belakang koma diabaikan' : '');
    }
    [input, style, rp].forEach(function (el) { el.addEventListener('input', update); el.addEventListener('change', update); });
    q(root, '[data-copy]').addEventListener('click', function () { if (out.textContent && out.textContent !== '—') A.copy(out.textContent); });
    update();
  });

  // ======================= KATA SANDI =======================
  A.register('buat-sandi', function (root, p) {
    var len = byId(p, 'len'), outEl = q(root, '[data-pw]'), meter = q(root, '[data-meter]'), label = q(root, '[data-strength]');
    var SETS = {
      up: ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'ABCDEFGHJKLMNPQRSTUVWXYZ'],
      low: ['abcdefghijklmnopqrstuvwxyz', 'abcdefghijkmnopqrstuvwxyz'],
      num: ['0123456789', '23456789'],
      sym: ['!@#$%^&*-_=+?.:;~', '!@#$%^&*-_=+?'],
    };
    function randInt(n) {
      var lim = Math.floor(4294967296 / n) * n, b = new Uint32Array(1);
      do { crypto.getRandomValues(b); } while (b[0] >= lim);
      return b[0] % n;
    }
    var pw = '';
    function gen() {
      var amb = byId(p, 'amb').checked ? 1 : 0, sets = [];
      ['up', 'low', 'num', 'sym'].forEach(function (k) { if (byId(p, k).checked) sets.push(SETS[k][amb]); });
      if (!sets.length) { pw = ''; outEl.textContent = 'Pilih minimal satu jenis karakter'; meter.style.width = '6%'; label.textContent = 'Kekuatan: —'; return; }
      var pool = sets.join(''), n = +len.value, chars = [];
      for (var i = 0; i < n; i++) chars.push(pool[randInt(pool.length)]);
      sets.forEach(function (s, k) { if (k < n) chars[k] = s[randInt(s.length)]; });
      for (var j = chars.length - 1; j > 0; j--) { var r = randInt(j + 1), t = chars[j]; chars[j] = chars[r]; chars[r] = t; }
      pw = chars.join('');
      outEl.textContent = pw;
      var bits = Math.round(n * Math.log2(pool.length)), txt, col, w;
      if (bits < 50) { txt = 'Lemah'; col = 'var(--crit)'; w = 25; }
      else if (bits < 72) { txt = 'Sedang'; col = 'var(--warn)'; w = 55; }
      else if (bits < 100) { txt = 'Kuat'; col = 'var(--good)'; w = 80; }
      else { txt = 'Sangat kuat'; col = 'var(--good)'; w = 100; }
      meter.style.width = w + '%';
      meter.style.background = col;
      label.textContent = 'Kekuatan: ' + txt + ' · sekitar ' + bits + ' bit entropi';
    }
    A.slider(len);
    len.addEventListener('input', gen);
    A.$$('input[type=checkbox]', root).forEach(function (c) { c.addEventListener('change', gen); });
    q(root, '[data-gen]').addEventListener('click', gen);
    q(root, '[data-copy]').addEventListener('click', function () { if (pw) A.copy(pw); });
    gen();
  });

  // ======================= UMUR & TANGGAL =======================
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var DAY = 864e5;
  function parseDate(v) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? { y: +m[1], m: +m[2], d: +m[3] } : null; }
  function utc(o) { return Date.UTC(o.y, o.m - 1, o.d); }
  function fromUtc(ms) { var d = new Date(ms); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }; }
  function iso(o) { return o.y + '-' + String(o.m).padStart(2, '0') + '-' + String(o.d).padStart(2, '0'); }
  function dow(o) { return new Date(utc(o)).getUTCDay(); }
  function fmtDate(o) { return HARI[dow(o)] + ', ' + o.d + ' ' + BULAN[o.m - 1] + ' ' + o.y; }
  function dim(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function today() { var d = new Date(); return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() }; }
  function span(a, b) {
    var y = b.y - a.y, m = b.m - a.m, d = b.d - a.d;
    if (d < 0) { m--; var pm = b.m === 1 ? 12 : b.m - 1, py = b.m === 1 ? b.y - 1 : b.y; d += dim(py, pm); }
    if (m < 0) { y--; m += 12; }
    return { y: y, m: m, d: d };
  }
  function spanText(s) {
    var parts = [];
    if (s.y) parts.push(s.y + ' tahun');
    if (s.m) parts.push(s.m + ' bulan');
    if (s.d || !parts.length) parts.push(s.d + ' hari');
    return parts.join(' ');
  }
  function workdays(a, b) { // jumlah Sen–Jum di [a, b)
    var n = 0, t = utc(a), end = utc(b), wd = dow(a);
    for (; t < end; t += DAY, wd = (wd + 1) % 7) if (wd !== 0 && wd !== 6) n++;
    return n;
  }
  A.ageSpan = span;
  A.register('hitung-umur', function (root, p) {
    var mode = A.seg(root, 'mode', update), ans = q(root, '[data-answer]');
    var t = today(), plus30 = fromUtc(utc(t) + 30 * DAY);
    byId(p, 'per').value = iso(t);
    byId(p, 'a').value = iso(t);
    byId(p, 'b').value = iso(plus30);
    byId(p, 'start').value = iso(t);
    function box(big, rows) {
      ans.textContent = '';
      ans.appendChild(A.h('div', { class: 'big', text: big }));
      if (rows && rows.length) ans.appendChild(A.h('dl', null, rows.map(function (r) { return A.h('div', null, [A.h('dt', { text: r[0] }), A.h('dd', { text: r[1] })]); })));
    }
    function update() {
      if (mode.value === 'umur') {
        var b = parseDate(byId(p, 'lahir').value), per = parseDate(byId(p, 'per').value);
        if (!b || !per) return box('Isi tanggal lahir dan tanggal acuan.');
        if (utc(per) < utc(b)) return box('Tanggal acuan harus setelah tanggal lahir.');
        var s = span(b, per), days = Math.round((utc(per) - utc(b)) / DAY);
        var nb = { y: per.y, m: b.m, d: Math.min(b.d, dim(per.y, b.m)) };
        if (utc(nb) < utc(per)) nb = { y: per.y + 1, m: b.m, d: Math.min(b.d, dim(per.y + 1, b.m)) };
        var until = Math.round((utc(nb) - utc(per)) / DAY);
        box(spanText(s), [
          ['Lahir pada hari', fmtDate(b)],
          ['Total umur', A.num(days) + ' hari'],
          ['Ulang tahun berikutnya', until === 0 ? 'Hari ini' : fmtDate(nb) + ' (' + A.num(until) + ' hari lagi)'],
        ]);
      } else if (mode.value === 'selisih') {
        var a = parseDate(byId(p, 'a').value), c = parseDate(byId(p, 'b').value), incl = byId(p, 'incl').checked;
        if (!a || !c) return box('Isi kedua tanggal.');
        var x = a, y = c, neg = utc(c) < utc(a);
        if (neg) { x = c; y = a; }
        var endEx = incl ? fromUtc(utc(y) + DAY) : y;
        var d2 = Math.round((utc(endEx) - utc(x)) / DAY);
        box(A.num(d2) + ' hari' + (neg ? ' (tanggal akhir lebih awal)' : ''), [
          ['Dalam minggu', Math.floor(d2 / 7) + ' minggu ' + (d2 % 7) + ' hari'],
          ['Dalam bulan', spanText(span(x, endEx))],
          ['Hari kerja (Sen–Jum)', A.num(workdays(x, endEx)) + ' hari'],
          ['Dari', fmtDate(x)],
          ['Sampai', fmtDate(y)],
        ]);
      } else {
        var st = parseDate(byId(p, 'start').value), n = parseInt(byId(p, 'days').value, 10), unit = byId(p, 'unit').value;
        if (!st || isNaN(n)) return box('Isi tanggal awal dan jumlah hari.');
        if (Math.abs(n) > 100000) return box('Jumlah hari terlalu besar.');
        var res;
        if (unit === 'kalender') res = fromUtc(utc(st) + n * DAY);
        else {
          var ms = utc(st), left = Math.abs(n), stepMs = n < 0 ? -DAY : DAY;
          while (left > 0) { ms += stepMs; var w = new Date(ms).getUTCDay(); if (w !== 0 && w !== 6) left--; }
          res = fromUtc(ms);
        }
        box(fmtDate(res), [
          ['Tanggal awal', fmtDate(st)],
          ['Perhitungan', (n >= 0 ? 'Ditambah ' : 'Dikurangi ') + A.num(Math.abs(n)) + (unit === 'kalender' ? ' hari kalender' : ' hari kerja')],
        ]);
      }
    }
    A.$$('input, select', root).forEach(function (el) { el.addEventListener('input', update); el.addEventListener('change', update); });
    update();
  });

  // ======================= PERSEN & DISKON =======================
  function parseNum(s) {
    s = String(s || '').replace(/rp/gi, '').replace(/\s|%/g, '');
    if (!s) return NaN;
    if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.');
    else if ((s.match(/\./g) || []).length > 1 || /^\d{1,3}\.\d{3}$/.test(s)) s = s.replace(/\./g, '');
    return /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
  }
  A.parseNum = parseNum;
  A.register('kalkulator-persen', function (root, p) {
    function v(k) { return parseNum(byId(p, k).value); }
    function put(sel, parts) {
      var el = q(root, sel);
      el.textContent = '';
      parts.forEach(function (x) { el.appendChild(typeof x === 'string' ? document.createTextNode(x) : x); });
    }
    function b(t) { return A.h('b', { text: t }); }
    function rp(n) { return 'Rp' + A.num(Math.round(n)); }
    function update() {
      var pc = v('of-p'), n = v('of-n');
      put('[data-out-of]', isNaN(pc) || isNaN(n) ? ['Isi kedua angka.'] : ['Hasil: ', b(A.num(n * pc / 100, 2))]);
      var a = v('is-a'), t = v('is-b');
      put('[data-out-is]', isNaN(a) || isNaN(t) || t === 0 ? ['Isi angka; total tidak boleh nol.'] : [b(A.num(a / t * 100, 2) + '%')]);
      var x = v('ch-a'), y = v('ch-b');
      if (isNaN(x) || isNaN(y) || x === 0) put('[data-out-ch]', ['Isi nilai awal (bukan nol) dan nilai akhir.']);
      else {
        var ch = (y - x) / Math.abs(x) * 100;
        put('[data-out-ch]', [ch >= 0 ? 'Naik ' : 'Turun ', b(A.num(Math.abs(ch), 2) + '%'), ' (selisih ' + A.num(y - x, 2) + ')']);
      }
      var pr = v('d-price'), d1 = v('d-1'), d2 = v('d-2');
      if (isNaN(d2)) d2 = 0;
      if (isNaN(pr) || pr <= 0 || isNaN(d1)) put('[data-out-disc]', ['Isi harga dan diskon.']);
      else {
        var after = pr * (1 - d1 / 100) * (1 - d2 / 100);
        put('[data-out-disc]', ['Harga akhir ', b(rp(after)), ' · hemat ' + rp(pr - after) + ' (total diskon ' + A.num((1 - after / pr) * 100, 2) + '%)']);
      }
    }
    A.$$('input', root).forEach(function (el) { el.addEventListener('input', update); });
    update();
  });
})();

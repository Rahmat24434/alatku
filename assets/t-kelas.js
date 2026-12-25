/* Alatku — bahan kelas: soal matematika SD, tabel dan latihan perkalian, teka-teki silang, cari kata, sudoku. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {};
  function acak(n) { return Math.floor((A.rnd ? A.rnd() : Math.random()) * n); }
  function kocok(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = acak(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  A.rapiKata = function (t) { return String(t).toUpperCase().normalize('NFD').replace(/[^A-Z]/g, ''); };

  /* ---------- soal ---------- */
  A.buatSoal = function (op, tingkat, pinjam) {
    var m = [10, 20, 100, 1000][tingkat], a, b, k = 0; op = op === 'campur' ? ['+', '-', '×', ':'][acak(4)] : op;
    if (op === '+') { do { a = 1 + acak(m); b = 1 + acak(m); } while (++k < 200 && (a + b > m || (!pinjam && a % 10 + b % 10 > 9))); return { t: a + ' + ' + b, j: a + b }; }
    if (op === '-') { do { a = 1 + acak(m); b = 1 + acak(m); } while (++k < 200 && (b > a || (!pinjam && a % 10 < b % 10))); if (b > a) { k = a; a = b; b = k; } return { t: a + ' - ' + b, j: a - b }; }
    var q = [5, 10, 12, 25][tingkat], r = [5, 10, 12, 12][tingkat]; a = 1 + acak(q); b = (op === ':' ? 1 : 1) + acak(r);
    return op === '×' ? { t: a + ' × ' + b, j: a * b } : { t: a * b + ' : ' + b, j: a };
  };

  /* ---------- teka-teki silang ---------- */
  A.susunTts = function (daftar, coba) {
    var N = 41, terbaik = null;
    function satu(urut) {
      var G = {}, pas = [], sisa = [];
      function ambil(r, c) { return G[r * N + c]; }
      function cocok(k, r, c, d) {
        var dr = d ? 1 : 0, dc = d ? 0 : 1, silang = 0; if (r < 0 || c < 0 || r + dr * (k.length - 1) >= N || c + dc * (k.length - 1) >= N) return -1;
        if (ambil(r - dr, c - dc) || ambil(r + dr * k.length, c + dc * k.length)) return -1;
        for (var i = 0; i < k.length; i++) { var y = r + dr * i, x = c + dc * i, g = ambil(y, x); if (g) { if (g !== k[i]) return -1; silang++; } else if (ambil(y + dc, x + dr) || ambil(y - dc, x - dr)) return -1; }
        return silang;
      }
      function taruh(o, r, c, d) { for (var i = 0; i < o.k.length; i++) G[(r + (d ? i : 0)) * N + c + (d ? 0 : i)] = o.k[i]; pas.push({ k: o.k, p: o.p, r: r, c: c, d: d }); }
      urut.forEach(function (o, n) {
        if (!n) { taruh(o, 20, 20 - Math.floor(o.k.length / 2), 0); return; }
        var pilih = []; pas.forEach(function (s) { for (var i = 0; i < s.k.length; i++) for (var j = 0; j < o.k.length; j++) if (s.k[i] === o.k[j]) { var d = s.d ? 0 : 1, r = s.r + (s.d ? i : 0) - (d ? j : 0), c = s.c + (s.d ? 0 : i) - (d ? 0 : j), v = cocok(o.k, r, c, d); if (v > 0) pilih.push([v * 10 - Math.abs(r - 20) * 0.6 - Math.abs(c - 20) * 0.4 + acak(3), r, c, d]); } });
        if (!pilih.length) { sisa.push(o); return; } pilih.sort(function (a, b) { return b[0] - a[0]; }); taruh(o, pilih[0][1], pilih[0][2], pilih[0][3]);
      });
      var lagi = []; sisa.forEach(function (o) { var p = []; pas.forEach(function (s) { for (var i = 0; i < s.k.length; i++) for (var j = 0; j < o.k.length; j++) if (s.k[i] === o.k[j]) { var d = s.d ? 0 : 1, r = s.r + (s.d ? i : 0) - (d ? j : 0), c = s.c + (s.d ? 0 : i) - (d ? 0 : j); if (cocok(o.k, r, c, d) > 0) p.push([r, c, d]); } }); if (p.length) taruh(o, p[0][0], p[0][1], p[0][2]); else lagi.push(o); });
      var r0 = 99, c0 = 99, r1 = 0, c1 = 0; pas.forEach(function (s) { r0 = Math.min(r0, s.r); c0 = Math.min(c0, s.c); r1 = Math.max(r1, s.r + (s.d ? s.k.length - 1 : 0)); c1 = Math.max(c1, s.c + (s.d ? 0 : s.k.length - 1)); });
      return { pas: pas, sisa: lagi, r0: r0, c0: c0, t: r1 - r0 + 1, l: c1 - c0 + 1, nilai: pas.length * 100 - (r1 - r0 + 1) * (c1 - c0 + 1) * 0.3 - Math.max(0, c1 - c0 - 16) * 8 };
    }
    var dasar = daftar.slice().sort(function (a, b) { return b.k.length - a.k.length; });
    for (var i = 0; i < (coba || 40); i++) { var u = i ? [dasar[acak(Math.min(3, dasar.length))]] : [dasar[0]]; u = u.concat(kocok(dasar.filter(function (x) { return x !== u[0]; }))); if (i % 2 === 0) u = [u[0]].concat(u.slice(1).sort(function (a, b) { return b.k.length - a.k.length; })); var h = satu(u); if (!terbaik || h.nilai > terbaik.nilai) terbaik = h; }
    var sel = {}, nomor = 0; terbaik.pas.forEach(function (s) { s.r -= terbaik.r0; s.c -= terbaik.c0; });
    terbaik.pas.sort(function (a, b) { return a.r - b.r || a.c - b.c || a.d - b.d; }).forEach(function (s) { var a = s.r + ',' + s.c; if (!sel[a] || !sel[a].n) { sel[a] = sel[a] || {}; sel[a].n = ++nomor; } s.n = sel[a].n; for (var i = 0; i < s.k.length; i++) { var x = (s.r + (s.d ? i : 0)) + ',' + (s.c + (s.d ? 0 : i)); sel[x] = sel[x] || {}; sel[x].h = s.k[i]; } });
    terbaik.sel = sel; return terbaik;
  };
  A.susunCariKata = function (kata, n, arah) {
    var D = { mudah: [[0, 1], [1, 0]], sedang: [[0, 1], [1, 0], [1, 1], [-1, 1]], sulit: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]] }[arah], G = [], jawab = [], gagal = [], i;
    for (i = 0; i < n * n; i++) G.push('');
    kata.slice().sort(function (a, b) { return b.length - a.length; }).forEach(function (k) {
      for (var c = 0; c < 400; c++) { var d = D[acak(D.length)], r = acak(n), s = acak(n), er = r + d[0] * (k.length - 1), es = s + d[1] * (k.length - 1), ok = er >= 0 && er < n && es >= 0 && es < n; for (var j = 0; ok && j < k.length; j++) { var g = G[(r + d[0] * j) * n + s + d[1] * j]; if (g && g !== k[j]) ok = false; } if (!ok) continue; for (j = 0; j < k.length; j++) G[(r + d[0] * j) * n + s + d[1] * j] = k[j]; jawab.push({ k: k, r: r, s: s, er: er, es: es }); return; }
      gagal.push(k);
    });
    var huruf = kata.join('') + 'AAEIIUNNRSTKLMDGBPAHO'; for (i = 0; i < n * n; i++) if (!G[i]) G[i] = huruf[acak(huruf.length)];
    return { g: G, jawab: jawab, gagal: gagal };
  };

  /* ---------- sudoku ---------- */
  function boleh(g, i, v) { var r = Math.floor(i / 9), c = i % 9, br = r - r % 3, bc = c - c % 3; for (var k = 0; k < 9; k++) if (g[r * 9 + k] === v || g[k * 9 + c] === v || g[(br + Math.floor(k / 3)) * 9 + bc + k % 3] === v) return false; return true; }
  function jawabSudoku(g, batas, urut) { // menghitung jumlah jawaban sampai batas; g terisi jawaban terakhir saat batas = 1
    var pilih = -1, calon = null; for (var i = 0; i < 81; i++) if (!g[i]) { var a = []; for (var v = 1; v <= 9; v++) if (boleh(g, i, v)) a.push(v); if (!calon || a.length < calon.length) { calon = a; pilih = i; if (a.length < 2) break; } }
    if (pilih < 0) return 1; var n = 0; (urut ? kocok(calon) : calon).some(function (v) { g[pilih] = v; n += jawabSudoku(g, batas - n, urut); if (n >= batas) return true; g[pilih] = 0; return false; }); if (n < batas) g[pilih] = 0; return n;
  }
  A.buatSudoku = function (kosong) {
    var penuh = []; for (var i = 0; i < 81; i++) penuh.push(0); jawabSudoku(penuh, 1, true); var g = penuh.slice(), n = 0;
    kocok(penuh.map(function (_, i) { return i; }).slice(0, 41)).forEach(function (i) { if (n >= kosong) return; var j = 80 - i, a = g[i], b = g[j]; g[i] = g[j] = 0; if (jawabSudoku(g.slice(), 2) !== 1) { g[i] = a; g[j] = b; } else n += i === j ? 1 : 2; });
    return { soal: g, jawab: penuh };
  };
  A.selesaikanSudoku = function (g) { for (var i = 0; i < 81; i++) if (g[i]) { var v = g[i]; g[i] = 0; var ok = boleh(g, i, v); g[i] = v; if (!ok) return null; } var h = g.slice(); return jawabSudoku(h, 1) ? h : null; };
  if (!A.register) return;
  var h = A.h;

  /* ---------- halaman ---------- */
  A.register('soal-matematika-sd', function (root) {
    var op = A.seg(root, 'op', buat), tk = root.querySelector('[data-tingkat]'), n = root.querySelector('[data-n]'), judul = root.querySelector('[data-judul]'), pinjam = root.querySelector('[data-pinjam]'), out = root.querySelector('[data-lembar]'), kunci = root.querySelector('[data-kunci]'), S = [];
    function buat() {
      var k = Math.max(5, Math.min(100, Math.round(+n.value) || 20)), ada = {}, i = 0; S = []; while (S.length < k && i++ < 4000) { var s = A.buatSoal(op.value, +tk.value, pinjam.checked); if (ada[s.t] && i < 2500) continue; ada[s.t] = 1; S.push(s); }
      out.textContent = ''; out.appendChild(h('div', { class: 'soal-kepala' }, [h('h2', { text: judul.value || 'Latihan Matematika' }), h('p', { text: 'Nama: ..............................   Kelas: ............   Nilai: ............' })]));
      out.appendChild(h('ol', { class: 'soal' }, S.map(function (s, j) { var a = h('input', { type: 'text', inputmode: 'numeric', 'aria-label': 'Jawaban soal ' + (j + 1), autocomplete: 'off' }); a.addEventListener('input', function () { a.className = a.value === '' ? '' : +a.value === s.j ? 'benar' : String(s.j).length <= a.value.length ? 'salah' : ''; nilai(); }); return h('li', null, [h('span', { text: s.t + ' = ' }), a]); })));
      kunci.textContent = ''; S.forEach(function (s) { kunci.appendChild(h('li', { text: s.t + ' = ' + s.j })); }); nilai();
    }
    function nilai() { var b = A.$$('input.benar', out).length; root.querySelector('[data-nilai]').textContent = b ? b + ' dari ' + S.length + ' benar, nilai ' + A.num(b / S.length * 100) + '.' : 'Bisa dikerjakan langsung di layar atau dicetak.'; }
    [tk, pinjam].forEach(function (x) { x.addEventListener('change', buat); }); n.addEventListener('change', buat); judul.addEventListener('input', function () { out.querySelector('h2').textContent = judul.value; });
    root.addEventListener('click', function (e) { if (e.target.closest('[data-buat]')) buat(); if (e.target.closest('[data-cetak]')) window.print(); if (e.target.closest('[data-lihat]')) { var k = root.querySelector('[data-kotak-kunci]'); k.hidden = !k.hidden; } });
    buat();
  });
  A.register('tabel-perkalian', function (root) {
    var tanya = root.querySelector('[data-tanya]'), jwb = root.querySelector('[data-jawab]'), ket = root.querySelector('[data-ket]'), pilih = root.querySelector('[data-pilih]'), S = null, benar = 0, jumlah = 0, t0 = 0;
    function baru() { var a = pilih.value === '0' ? 1 + acak(10) : +pilih.value, b = 1 + acak(10); if (S && S[0] === a && S[1] === b) return baru(); S = acak(2) || pilih.value !== '0' ? [a, b] : [b, a]; tanya.textContent = S[0] + ' × ' + S[1] + ' = '; jwb.value = ''; }
    jwb.addEventListener('input', function () { if (!t0) t0 = Date.now(); var j = String(S[0] * S[1]); if (jwb.value.length < j.length) return; jumlah++; if (jwb.value === j) { benar++; ket.className = 'msg good'; ket.textContent = 'Benar. ' + benar + ' dari ' + jumlah + ', rata-rata ' + A.num((Date.now() - t0) / 1000 / jumlah, 1) + ' detik per soal.'; } else { ket.className = 'msg warn'; ket.textContent = 'Belum tepat. ' + S[0] + ' × ' + S[1] + ' = ' + j + '.'; } ket.hidden = false; baru(); });
    pilih.addEventListener('change', function () { benar = jumlah = t0 = 0; ket.hidden = true; baru(); });
    root.addEventListener('click', function (e) { if (e.target.closest('[data-cetak]')) window.print(); });
    root.addEventListener('mouseover', function (e) { var c = e.target.closest('td[data-r]'); A.$$('.tk.sorot', root).forEach(function (x) { x.classList.remove('sorot'); }); if (c) A.$$('.tk', root).forEach(function (x) { if ((x.dataset.r === c.dataset.r && +x.dataset.c <= +c.dataset.c) || (x.dataset.c === c.dataset.c && +x.dataset.r <= +c.dataset.r)) x.classList.add('sorot'); }); });
    baru();
  });
  function papan(sel, t, l, buka) { // tabel TTS
    var tb = h('table', { class: 'tts' }), r, c; for (r = 0; r < t; r++) { var tr = h('tr'); for (c = 0; c < l; c++) { var s = sel[r + ',' + c]; if (!s) { tr.appendChild(h('td', { class: 'mati' })); continue; } var td = h('td', { 'data-p': r + ',' + c }, [s.n ? h('sup', { text: String(s.n) }) : null]); if (buka) td.appendChild(h('span', { text: s.h })); else td.appendChild(h('input', { type: 'text', maxlength: 1, autocomplete: 'off', autocapitalize: 'characters', 'aria-label': 'Baris ' + (r + 1) + ' kolom ' + (c + 1) })); tr.appendChild(td); } tb.appendChild(tr); }
    return tb;
  }
  A.register('teka-teki-silang', function (root) {
    var isi = root.querySelector('[data-isi]'), out = root.querySelector('[data-papan]'), petunjuk = root.querySelector('[data-petunjuk]'), msg = root.querySelector('[data-msg]'), T = null, arah = 0, judul = root.querySelector('[data-judul]');
    function baca() { var ada = {}; return isi.value.split('\n').map(function (b) { var m = /^\s*(?:\d+[.)]\s+)?([^:=;]+?)\s*(?:[:=;]\s*(.*))?$/.exec(b); if (!m) return null; var k = A.rapiKata(m[1]); if (k.length < 2 || k.length > 18 || ada[k]) return null; ada[k] = 1; return { k: k, p: (m[2] || '').trim() || '(' + k.length + ' huruf)' }; }).filter(Boolean).slice(0, 40); }
    function buat() {
      var d = baca(); if (d.length < 3) { A.msg(msg, 'Isi minimal tiga baris, contohnya: KUCING: Hewan peliharaan yang mengeong', 'warn'); return; }
      T = A.susunTts(d, 60); A.msg(msg, T.sisa.length ? 'Tidak bisa disambungkan: ' + T.sisa.map(function (x) { return x.k; }).join(', ') + '. Coba acak lagi atau ganti kata yang punya huruf sama dengan kata lain.' : '', 'warn'); gambar(false);
    }
    function gambar(buka) {
      out.textContent = ''; out.appendChild(h('h2', { class: 'tts-judul', text: judul.value || 'Teka-Teki Silang' })); out.appendChild(h('div', { class: 'gulung' }, [papan(T.sel, T.t, T.l, buka)])); petunjuk.textContent = '';
      [[0, 'Mendatar'], [1, 'Menurun']].forEach(function (a) { petunjuk.appendChild(h('div', null, [h('h2', { text: a[1] }), h('ol', null, T.pas.filter(function (s) { return s.d === a[0]; }).map(function (s) { return h('li', { value: s.n, text: s.p }); }))])); });
    }
    function pindah(td, k) { var p = td.dataset.p.split(','), n = out.querySelector('[data-p="' + (+p[0] + (arah ? k : 0)) + ',' + (+p[1] + (arah ? 0 : k)) + '"] input'); if (n) { n.focus(); n.select(); } return !!n; }
    out.addEventListener('input', function (e) { var i = e.target, td = i.closest('td'); i.value = A.rapiKata(i.value).slice(-1); td.classList.remove('salah'); if (i.value && !pindah(td, 1)) { arah = 1 - arah; if (!pindah(td, 1)) arah = 1 - arah; } var semua = A.$$('td[data-p] input', out); if (semua.length && semua.every(function (x) { return x.value === T.sel[x.closest('td').dataset.p].h; })) { A.msg(msg, 'Selesai. Semua jawaban benar!', 'good'); if (A.sorak) A.sorak(); } });
    out.addEventListener('keydown', function (e) { var td = e.target.closest('td'), m = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 1], ArrowUp: [1, -1] }[e.key]; if (m) { e.preventDefault(); arah = m[0]; pindah(td, m[1]); } if (e.key === 'Backspace' && !e.target.value) { e.preventDefault(); pindah(td, -1); } });
    out.addEventListener('click', function (e) { var td = e.target.closest('td[data-p]'); if (!td) return; var p = td.dataset.p.split(','), kanan = T.sel[p[0] + ',' + (+p[1] + 1)] || T.sel[p[0] + ',' + (p[1] - 1)], bawah = T.sel[(+p[0] + 1) + ',' + p[1]] || T.sel[(p[0] - 1) + ',' + p[1]]; if (kanan && bawah) arah = document.activeElement === e.target && e.detail > 1 ? 1 - arah : arah; else arah = kanan ? 0 : 1; });
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-buat]')) buat(); if (!T) return;
      if (e.target.closest('[data-cek]')) { var n = 0; A.$$('td[data-p]', out).forEach(function (td) { var i = td.querySelector('input'); if (i && i.value) { var s = i.value !== T.sel[td.dataset.p].h; td.classList.toggle('salah', s); if (s) n++; } }); A.toast(n ? n + ' huruf belum tepat' : 'Sejauh ini benar'); }
      if (e.target.closest('[data-kunci]')) { var b = e.target.closest('[data-kunci]'), k = b.dataset.kunci === '1'; b.dataset.kunci = k ? '' : '1'; b.textContent = k ? 'Lihat kunci' : 'Tutup kunci'; gambar(!k); }
      if (e.target.closest('[data-cetak]')) window.print();
    });
    buat();
  });
  A.register('cari-kata', function (root) {
    var isi = root.querySelector('[data-isi]'), uk = root.querySelector('[data-ukuran]'), arah = A.seg(root, 'arah', buat), out = root.querySelector('[data-papan]'), daftar = root.querySelector('[data-daftar]'), msg = root.querySelector('[data-msg]'), H = null, n = 12, awal = null, ketemu = {}, judul = root.querySelector('[data-judul]');
    function buat() {
      var ada = {}, k = isi.value.split(/[\n,;]+/).map(A.rapiKata).filter(function (x) { if (x.length < 2 || ada[x]) return false; ada[x] = 1; return true; }).slice(0, 40), pj = Math.max.apply(null, k.map(function (x) { return x.length; }).concat([2])); if (!k.length) { A.msg(msg, 'Isi minimal satu kata.', 'warn'); return; }
      n = Math.max(+uk.value, pj); H = A.susunCariKata(k, n, arah.value); ketemu = {}; A.msg(msg, H.gagal.length ? 'Tidak muat: ' + H.gagal.join(', ') + '. Pilih ukuran kotak yang lebih besar.' : '', 'warn'); gambar();
    }
    function gambar() {
      out.textContent = ''; out.appendChild(h('h2', { class: 'tts-judul', text: judul.value || 'Cari Kata' })); var g = h('div', { class: 'ck', style: '--n:' + n }); H.g.forEach(function (c, i) { g.appendChild(h('span', { 'data-i': i, text: c })); }); out.appendChild(g);
      daftar.textContent = ''; H.jawab.map(function (j) { return j.k; }).sort().forEach(function (k) { daftar.appendChild(h('li', { 'data-k': k, text: k })); });
    }
    function garis(a, b) { var r = Math.floor(a / n), c = a % n, s = Math.floor(b / n), d = b % n, dr = Math.sign(s - r), dc = Math.sign(d - c), l = Math.max(Math.abs(s - r), Math.abs(d - c)); if (!(s === r || d === c || Math.abs(s - r) === Math.abs(d - c))) return [a]; var o = []; for (var i = 0; i <= l; i++) o.push((r + dr * i) * n + c + dc * i); return o; }
    function sel(e) { var x = document.elementFromPoint(e.clientX, e.clientY); return x && x.dataset && x.dataset.i != null && out.contains(x) ? +x.dataset.i : null; }
    function sorot(a) { A.$$('.ck span', out).forEach(function (s, i) { s.classList.toggle('pilih', a.indexOf(i) >= 0); }); }
    out.addEventListener('pointerdown', function (e) { var i = sel(e); if (i == null) return; e.preventDefault(); awal = i; sorot([i]); });
    window.addEventListener('pointermove', function (e) { if (awal == null) return; var i = sel(e); if (i != null) sorot(garis(awal, i)); });
    window.addEventListener('pointerup', function (e) { if (awal == null) return; var i = sel(e), g = i == null ? [] : garis(awal, i), t = g.map(function (x) { return H.g[x]; }).join(''), b = t.split('').reverse().join(''); awal = null; sorot([]); H.jawab.forEach(function (j) { if ((j.k === t || j.k === b) && !ketemu[j.k]) { ketemu[j.k] = 1; g.forEach(function (x) { out.querySelectorAll('.ck span')[x].classList.add('ketemu'); }); daftar.querySelector('[data-k="' + j.k + '"]').className = 'coret'; if (Object.keys(ketemu).length === H.jawab.length) { A.msg(msg, 'Selamat, semua kata ditemukan!', 'good'); if (A.sorak) A.sorak(); } } }); });
    root.addEventListener('click', function (e) { if (e.target.closest('[data-buat]')) buat(); if (e.target.closest('[data-cetak]')) window.print(); if (e.target.closest('[data-kunci]')) H.jawab.forEach(function (j) { garis(j.r * n + j.s, j.er * n + j.es).forEach(function (x) { out.querySelectorAll('.ck span')[x].classList.toggle('kunci'); }); }); });
    uk.addEventListener('change', buat); buat();
  });
  A.register('sudoku', function (root) {
    var out = root.querySelector('[data-papan]'), tk = A.seg(root, 'tingkat', baru), msg = root.querySelector('[data-msg]'), jam = root.querySelector('[data-jam]'), S = null, kini = -1, t0 = 0, selesai = false;
    function baru() { S = A.buatSudoku({ mudah: 38, sedang: 48, sulit: 56 }[tk.value]); S.isi = S.soal.slice(); t0 = Date.now(); selesai = false; A.msg(msg, ''); gambar(); }
    function gambar() { out.textContent = ''; S.soal.forEach(function (v, i) { out.appendChild(h('button', { type: 'button', 'data-i': i, class: v ? 'tetap' : '', text: S.isi[i] ? String(S.isi[i]) : '', 'aria-label': 'Baris ' + (Math.floor(i / 9) + 1) + ' kolom ' + (i % 9 + 1) })); }); sorot(); }
    function sorot() { var k = kini, v = k >= 0 ? S.isi[k] : 0; A.$$('button', out).forEach(function (b, i) { var bentrok = S.isi[i] && !S.soal[i] && (function () { var g = S.isi.slice(); g[i] = 0; return !boleh(g, i, S.isi[i]); })(); b.classList.toggle('kini', i === k); b.classList.toggle('searah', k >= 0 && i !== k && (Math.floor(i / 9) === Math.floor(k / 9) || i % 9 === k % 9)); b.classList.toggle('sama', !!v && S.isi[i] === v && i !== k); b.classList.toggle('salah', !!bentrok); }); }
    function isi(v) { if (kini < 0 || S.soal[kini] || selesai) return; S.isi[kini] = S.isi[kini] === v ? 0 : v; out.children[kini].textContent = S.isi[kini] || ''; sorot(); if (S.isi.every(function (x, i) { return x === S.jawab[i]; })) { selesai = true; A.msg(msg, 'Selesai dalam ' + jam.textContent + '. Hebat!', 'good'); if (A.sorak) A.sorak(); } }
    out.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) { kini = +b.dataset.i; sorot(); } });
    root.addEventListener('keydown', function (e) { if (/^[1-9]$/.test(e.key)) isi(+e.key); if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') isi(0); var m = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -9, ArrowDown: 9 }[e.key]; if (m && kini >= 0) { e.preventDefault(); var k = kini + m; if (k >= 0 && k < 81) { kini = k; out.children[k].focus(); sorot(); } } });
    root.addEventListener('click', function (e) {
      var a = e.target.closest('[data-angka]'); if (a) isi(+a.dataset.angka); if (e.target.closest('[data-baru]')) baru(); if (e.target.closest('[data-cetak]')) window.print();
      if (e.target.closest('[data-bantu]') && !selesai) { var kosong = S.isi.map(function (x, i) { return x !== S.jawab[i] ? i : -1; }).filter(function (i) { return i >= 0; }); if (kosong.length) { kini = kini >= 0 && S.isi[kini] !== S.jawab[kini] ? kini : kosong[acak(kosong.length)]; S.isi[kini] = 0; isi(S.jawab[kini]); } }
      if (e.target.closest('[data-kunci]')) { S.isi = S.jawab.slice(); selesai = true; gambar(); }
    });
    setInterval(function () { if (S && !selesai) { var d = Math.floor((Date.now() - t0) / 1000); jam.textContent = ('0' + Math.floor(d / 60)).slice(-2) + ':' + ('0' + d % 60).slice(-2); } }, 500);
    baru();
  });
})(typeof window !== 'undefined' ? window : globalThis);

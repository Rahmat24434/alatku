/* Alatku — kalkulator ilmiah, kurs mata uang, dan IPK. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {};
  // penilai ekspresi: + - × ÷ ^ ! % kurung, fungsi, konstanta; tidak memakai eval
  A.hitungEkspresi = function (t, o) {
    o = o || {}; t = String(t).replace(/×/g, '*').replace(/[÷:]/g, '/').replace(/−/g, '-').replace(/π/g, 'pi').replace(/√/g, 'akar').replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁻¹/g, '^(-1)').replace(/\s+/g, '').toLowerCase();
    t = t.replace(/(\d)\.(?=\d{3}(?:\D|$))/g, function (m, a, i, s) { return /^\d{1,3}(\.\d{3})+(\D|$)/.test(s.slice(s.slice(0, i + 1).search(/\d+$/))) || /\d\.\d{3}$/.test(s.slice(0, i + 1)) ? a : m; }).replace(/,/g, '.');
    var i = 0, der = o.derajat !== false; function sal(m) { var e = new Error(m); e.user = true; throw e; } function rad(x) { return der ? x * Math.PI / 180 : x; } function dari(x) { return der ? x * 180 / Math.PI : x; }
    var F = { sin: function (x) { return Math.sin(rad(x)); }, cos: function (x) { return Math.cos(rad(x)); }, tan: function (x) { if (der && Math.abs((x % 180 + 180) % 180 - 90) < 1e-12) sal('tan 90° tidak terdefinisi'); return Math.tan(rad(x)); }, asin: function (x) { return dari(Math.asin(x)); }, acos: function (x) { return dari(Math.acos(x)); }, atan: function (x) { return dari(Math.atan(x)); }, log: Math.log10, ln: Math.log, akar: Math.sqrt, sqrt: Math.sqrt, akar3: Math.cbrt, abs: Math.abs, exp: Math.exp };
    function fak(n) { if (n < 0 || n % 1 || n > 170) sal('Faktorial hanya untuk bilangan bulat 0 sampai 170'); var h = 1; for (var k = 2; k <= n; k++) h *= k; return h; }
    function jumlah() { var a = kali(); while (t[i] === '+' || t[i] === '-') { var p = t[i++], b = kali(); if (b && b.persen) b = a * b.v; a = p === '+' ? a + b : a - b; } return a && a.persen ? a.v : a; }
    function nil(x) { return x && x.persen ? x.v : x; }
    function kali() { var a = tanda(); for (;;) { if (t[i] === '*') { i++; a = nil(a) * nil(tanda()); } else if (t[i] === '/') { i++; var b = nil(tanda()); if (b === 0) sal('Tidak bisa dibagi nol'); a = nil(a) / b; } else if (t[i] && /[a-z(]/.test(t[i])) a = nil(a) * nil(pangkat()); else return a; } }
    function tanda() { if (t[i] === '-') { i++; return -nil(tanda()); } if (t[i] === '+') { i++; return tanda(); } return pangkat(); }
    function pangkat() { var a = akhir(); if (t[i] === '^') { i++; a = Math.pow(nil(a), nil(tanda())); } return a; }
    function akhir() { var a = dasar(); for (;;) { if (t[i] === '!') { i++; a = fak(a); } else if (t[i] === '%') { i++; a = { persen: true, v: nil(a) / 100 }; } else return a; } }
    function dasar() {
      if (t[i] === '(') { i++; var a = jumlah(); if (t[i] === ')') i++; else if (i < t.length) sal('Kurung tutupnya belum ada'); return a; }
      var m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(t.slice(i)); if (m) { i += m[0].length; return parseFloat(m[0]); }
      m = /^[a-z]+3?/.exec(t.slice(i)); if (m) { var n = m[0]; if (n === 'pi') { i += 2; return Math.PI; } if (n === 'e') { i++; return Math.E; } if (n === 'ans') { i += 3; return o.ans || 0; } if (!F[n]) { var z = Object.keys(F).concat(['pi', 'e', 'ans']).filter(function (k) { return n.indexOf(k) === 0; }).sort(function (a, b) { return b.length - a.length; })[0]; if (!z) sal('Tidak mengenal "' + n + '"'); n = z; if (n === 'pi') { i += 2; return Math.PI; } if (n === 'e') { i++; return Math.E; } } i += n.length; var x; if (t[i] === '(') { i++; x = jumlah(); if (t[i] === ')') i++; } else x = nil(tanda()); var h = F[n](x); if (isNaN(h)) sal(n + ' tidak bisa dihitung untuk nilai itu'); return h; }
      sal(i >= t.length ? 'Hitungannya belum lengkap' : 'Tidak mengerti "' + t[i] + '"');
    }
    var h = jumlah(); if (i < t.length) sal('Tidak mengerti "' + t.slice(i, i + 6) + '"'); if (!isFinite(h)) sal('Hasilnya terlalu besar'); return Math.abs(h) < 1e-14 ? 0 : parseFloat(h.toPrecision(14));
  };
  A.tulisAngka = function (n) { if (n === 0) return '0'; var a = Math.abs(n); if (a >= 1e15 || a < 1e-9) { var p = n.toExponential(9).split('e'); return A.fmt(+p[0], 9) + ' × 10^' + +p[1]; } return A.fmt(n, 10); };
  if (!A.register) return;
  var h = A.h;
  A.register('kalkulator-ilmiah', function (root) {
    var isi = root.querySelector('[data-isi]'), out = root.querySelector('[data-hasil]'), riw = root.querySelector('[data-riwayat]'), ans = 0, S = []; var sudut = A.seg(root, 'sudut', hitung); try { S = JSON.parse(sessionStorage.getItem('alatku-kalk') || '[]'); } catch (e) { S = []; }
    function hitung() { if (!isi.value.trim()) { out.textContent = '0'; out.className = ''; return null; } try { var v = A.hitungEkspresi(isi.value, { derajat: sudut.value === 'der', ans: ans }); out.textContent = A.tulisAngka(v); out.className = ''; return v; } catch (e) { out.textContent = e.message; out.className = 'salah'; return null; } }
    function sama() { var v = hitung(); if (v == null) return; S.unshift([isi.value, v]); S = S.slice(0, 30); ans = v; try { sessionStorage.setItem('alatku-kalk', JSON.stringify(S)); } catch (e) { /* abaikan */ } gambar(); isi.value = String(A.tulisAngka(v)).indexOf('×') < 0 ? A.fmt(v, 10) : String(v).replace('.', ','); isi.focus(); isi.setSelectionRange(isi.value.length, isi.value.length); }
    function gambar() { riw.textContent = ''; S.forEach(function (x) { riw.appendChild(h('li', null, [h('button', { type: 'button', text: x[0] + ' = ' + A.tulisAngka(x[1]), onclick: function () { isi.value = x[0]; hitung(); } })])); }); if (S[0]) ans = S[0][1]; }
    function sisip(t) { var a = isi.selectionStart, b = isi.selectionEnd; isi.value = isi.value.slice(0, a) + t + isi.value.slice(b); isi.focus(); isi.setSelectionRange(a + t.length, a + t.length); hitung(); }
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) sisip(b.dataset.t); if (e.target.closest('[data-c]')) { isi.value = ''; hitung(); isi.focus(); } if (e.target.closest('[data-del]')) { var a = isi.selectionStart || isi.value.length; isi.value = isi.value.slice(0, a - 1) + isi.value.slice(a); isi.setSelectionRange(a - 1, a - 1); hitung(); } if (e.target.closest('[data-sama]')) sama(); if (e.target.closest('[data-salin]')) A.copy(out.textContent); if (e.target.closest('[data-hapus]')) { S = []; gambar(); } });
    isi.addEventListener('input', hitung); isi.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); sama(); } if (e.key === 'Escape') { isi.value = ''; hitung(); } }); gambar(); hitung();
  });

  A.register('kurs-dollar', function (root) {
    var N = JSON.parse(root.dataset.atur), a = root.querySelector('[data-a]'), b = root.querySelector('[data-b]'), da = root.querySelector('[data-dari]'), ke = root.querySelector('[data-ke]'), ket = root.querySelector('[data-ket]'), tb = root.querySelector('[data-tabel]'), tb2 = root.querySelector('[data-tabel2]'), msg = root.querySelector('[data-msg]'), R = null, K = 'alatku-kurs';
    function pecah(k) { return R.r[ke.value] / R.r[k == null ? da.value : k]; }
    function des(n) { return n >= 1000 ? 0 : n >= 1 ? 2 : n >= 0.01 ? 4 : 8; }
    function tulis(balik) { if (!R) return; var x = A.angka(balik ? b.value : a.value), k = pecah(); if (!isFinite(x)) return; if (balik) a.value = A.fmt(x / k, des(x / k)); else b.value = A.fmt(x * k, des(x * k)); root.querySelector('[data-satu]').textContent = '1 ' + da.value + ' = ' + A.fmt(k, des(k) || 0) + ' ' + ke.value; tabel(); try { sessionStorage.setItem(K + 'p', JSON.stringify([da.value, ke.value])); } catch (e) { /* abaikan */ } }
    function tabel() { tb.textContent = ''; [1, 5, 10, 20, 50, 100, 500, 1000, 5000, 10000].forEach(function (n) { var v = n * pecah(); tb.appendChild(h('tr', null, [h('td', { text: A.fmt(n, 0) + ' ' + da.value }), h('td', { class: 'a', text: A.fmt(v, des(v)) + ' ' + ke.value })])); }); tb2.textContent = ''; N.forEach(function (m) { if (m[0] === 'IDR' || !R.r[m[0]]) return; var v = R.r.IDR / R.r[m[0]]; tb2.appendChild(h('tr', null, [h('td', { text: m[1] + ' (' + m[0] + ')' }), h('td', { class: 'a', text: 'Rp' + A.fmt(v, v < 100 ? 2 : 0) })])); }); }
    function pakai(d, dariSimpan) { R = d; ket.textContent = 'Kurs tengah pasar per ' + new Date(d.t).toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + (dariSimpan ? ', tersimpan dari kunjungan sebelumnya' : '') + '. Sumber: ' + d.s + '.'; tulis(); }
    function ambil() {
      return fetch('https://open.er-api.com/v6/latest/USD').then(function (r) { return r.json(); }).then(function (j) { if (j.result !== 'success' || !j.rates || !j.rates.IDR) throw 0; return { r: j.rates, t: j.time_last_update_unix * 1000, s: 'ExchangeRate-API' }; })
        .catch(function () { return fetch('https://api.frankfurter.dev/v1/latest?base=USD').then(function (r) { return r.json(); }).then(function (j) { if (!j.rates || !j.rates.IDR) throw 0; j.rates.USD = 1; return { r: j.rates, t: Date.parse(j.date + 'T15:00:00Z'), s: 'Bank Sentral Eropa lewat Frankfurter' }; }); })
        .then(function (d) { pakai(d); try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) { /* abaikan */ } })
        .catch(function () { if (!R) { ket.textContent = ''; A.msg(msg, 'Kurs belum bisa diambil. Periksa koneksi internet, lalu muat ulang halaman ini.', 'crit'); } });
    }
    N.forEach(function (m) { [da, ke].forEach(function (s) { s.appendChild(h('option', { value: m[0], text: m[0] + ' - ' + m[1] })); }); }); da.value = 'USD'; ke.value = 'IDR'; try { var p = JSON.parse(sessionStorage.getItem(K + 'p') || 'null'); if (p) { da.value = p[0]; ke.value = p[1]; } } catch (e) { /* abaikan */ } var q = new URLSearchParams(location.search); if (q.get('dari')) da.value = q.get('dari').toUpperCase(); if (!da.value) da.value = 'USD';
    a.addEventListener('input', function () { tulis(); }); b.addEventListener('input', function () { tulis(true); }); [da, ke].forEach(function (s) { s.addEventListener('change', function () { tulis(); }); });
    root.addEventListener('click', function (e) { if (e.target.closest('[data-tukar]')) { var t = da.value; da.value = ke.value; ke.value = t; tulis(); } var c = e.target.closest('[data-mata]'); if (c) { da.value = c.dataset.mata; ke.value = 'IDR'; tulis(); } });
    try { var s = JSON.parse(localStorage.getItem(K) || 'null'); if (s && Date.now() - s.t < 7 * 864e5) pakai(s, true); } catch (e) { /* abaikan */ } ambil();
  });

  var NILAI = [['A', 4], ['A-', 3.7], ['AB', 3.5], ['B+', 3.3], ['B', 3], ['B-', 2.7], ['BC', 2.5], ['C+', 2.3], ['C', 2], ['C-', 1.7], ['D', 1], ['E', 0]];
  A.register('kalkulator-ipk', function (root) {
    var tb = root.querySelector('[data-mk]'), ipL = root.querySelector('[data-ipl]'), sksL = root.querySelector('[data-sksl]'), out = root.querySelector('[data-hasil]'), tg = root.querySelector('[data-target]'), tot = root.querySelector('[data-total]'), S = null; try { S = JSON.parse(localStorage.getItem('alatku-ipk') || 'null'); } catch (e) { S = null; }
    S = S || { m: [['Matematika', 3, 'A'], ['Bahasa Indonesia', 2, 'AB'], ['Pancasila', 2, 'B'], ['', 3, 'B']], ip: '', sks: '', t: '3,5', tot: '144' }; ipL.value = S.ip; sksL.value = S.sks; tg.value = S.t; tot.value = S.tot;
    function baris(x) { var n = h('input', { type: 'text', value: x[0], placeholder: 'Mata kuliah', 'aria-label': 'Nama mata kuliah' }), s = h('input', { type: 'text', inputmode: 'numeric', value: x[1], 'aria-label': 'SKS' }), g = h('select', { 'aria-label': 'Nilai' }, NILAI.map(function (v) { return h('option', { value: v[0], text: v[0] + ' (' + A.fmt(v[1], 1) + ')', selected: v[0] === x[2] || null }); })), tr = h('tr', null, [h('td', null, [n]), h('td', null, [s]), h('td', null, [g]), h('td', null, [A.iconBtn('x', 'Hapus baris', false, function () { tr.remove(); hitung(); })])]); return tr; }
    function hitung() {
      var m = A.$$('tr', tb).map(function (tr) { var i = tr.querySelectorAll('input'); return [i[0].value, A.angka(i[1].value) || 0, tr.querySelector('select').value]; }), s = 0, p = 0; m.forEach(function (x) { s += x[1]; p += x[1] * NILAI.filter(function (v) { return v[0] === x[2]; })[0][1]; });
      var ip = s ? p / s : 0, sl = A.angka(sksL.value) || 0, il = A.angka(ipL.value) || 0, sk = s + sl, ipk = sk ? (p + sl * il) / sk : 0, t = A.angka(tg.value), T = A.angka(tot.value), R = []; if (il > 4) { out.innerHTML = '<p class="msg warn">IPK paling tinggi 4,00.</p>'; return; }
      R.push(['Jumlah SKS semester ini', A.fmt(s)], ['Total SKS', A.fmt(sk)], ['IP semester ini', ip.toFixed(2).replace('.', ',')]); if (T > sk && t > 0) { var b = (t * T - ipk * sk) / (T - sk); R.push(['Rata-rata yang dibutuhkan di ' + A.fmt(T - sk) + ' SKS sisa', b > 4 ? 'lebih dari 4,00, target tidak mungkin' : b <= 0 ? 'target sudah aman' : b.toFixed(2).replace('.', ','), 'tebal']); }
      out.innerHTML = A.kalkHasil({ label: sl ? 'IPK setelah semester ini' : 'IP semester', utama: (sl ? ipk : ip).toFixed(2).replace('.', ','), chip: s ? [(sl ? ipk : ip) >= 3.51 ? 'good' : (sl ? ipk : ip) >= 2.76 ? 'info' : 'warn', (sl ? ipk : ip) > 3.5 ? 'Setara pujian' : (sl ? ipk : ip) >= 3.01 ? 'Setara sangat memuaskan' : (sl ? ipk : ip) >= 2.76 ? 'Setara memuaskan' : 'Di bawah memuaskan'] : null, rinci: R }); try { localStorage.setItem('alatku-ipk', JSON.stringify({ m: m, ip: ipL.value, sks: sksL.value, t: tg.value, tot: tot.value })); } catch (e) { /* abaikan */ }
    }
    S.m.forEach(function (x) { tb.appendChild(baris(x)); }); root.addEventListener('input', hitung); root.addEventListener('change', hitung); root.addEventListener('click', function (e) { if (e.target.closest('[data-tambah]')) { var r = baris(['', 3, 'B']); tb.appendChild(r); r.querySelector('input').focus(); hitung(); } if (e.target.closest('[data-kosong]')) { tb.textContent = ''; tb.appendChild(baris(['', 3, 'A'])); hitung(); } if (e.target.closest('[data-cetak]')) window.print(); }); hitung();
  });
})(typeof window !== 'undefined' ? window : globalThis);

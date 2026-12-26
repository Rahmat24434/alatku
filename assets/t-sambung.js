/* Alatku: pencari kata menurut awalan dan akhiran, serta game sambung kata lawan komputer atau berdua. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, G = A.G, K = A.KS.kata, UMUM = {}, AW = {}, ADA = {}; A.KS.umum.forEach(function (w) { UMUM[w] = 1; });
  K.forEach(function (w) { ADA[w] = 1; for (var n = 1; n <= 3 && n <= w.length; n++) { var a = w.slice(0, n); (AW[a] = AW[a] || []).push(w); } });
  function lanjut(w, n) { var a = w.slice(-n), l = AW[a]; return l ? l.length - (w.slice(0, n) === a ? 1 : 0) : 0; }

  /* ---------- mencari kata ---------- */
  function pencari(root) {
    var $ = function (s) { return root.querySelector(s); }, tampil = 120, L = []; function bersih(t) { return t.toLowerCase().replace(/[^a-z]/g, ''); }
    function cari() {
      var aw = bersih($('[data-awal]').value), ak = bersih($('[data-akhir]').value), is = bersih($('[data-isi]').value), pj = +$('[data-panjang]').value, ur = $('[data-urut]').value, n = +$('[data-n]').value, sumber = aw ? (AW[aw.slice(0, 3)] || []) : K, box = $('[data-hasil]'); L = [];
      if (!aw && !ak && !is) { box.textContent = ''; $('[data-ket]').textContent = 'Isi awalan atau akhirannya. Ada ' + A.num(K.length) + ' kata di sini.'; $('[data-lagi]').hidden = true; return; }
      sumber.forEach(function (w) { if (w.length > 1 && w.slice(0, aw.length) === aw && (!ak || w.slice(-ak.length) === ak) && (!is || w.indexOf(is) >= 0) && (!pj || (pj === 9 ? w.length >= 9 : w.length === pj))) L.push([w, lanjut(w, n)]); });
      L.sort(ur === 'susah' ? function (a, b) { return a[1] - b[1] || a[0].length - b[0].length || (a[0] < b[0] ? -1 : 1); } : ur === 'pendek' ? function (a, b) { return a[0].length - b[0].length || (a[0] < b[0] ? -1 : 1); } : ur === 'panjang' ? function (a, b) { return b[0].length - a[0].length || (a[0] < b[0] ? -1 : 1); } : function (a, b) { return a[0] < b[0] ? -1 : 1; });
      gambar(n);
    }
    function gambar(n) { $('[data-ket]').textContent = L.length ? L.length + ' kata ditemukan. Angka kecilnya jumlah kata yang bisa dipakai lawan untuk menyambung.' : 'Tidak ada kata yang cocok di daftar kami. Coba kurangi hurufnya.'; $('[data-hasil]').replaceChildren.apply($('[data-hasil]'), L.slice(0, tampil).map(function (x) { return h('button', { type: 'button', 'data-kata': x[0], class: x[1] === 0 ? 'buntu' : x[1] < 15 ? 'susah' : '', title: 'Salin ' + x[0] }, [h('span', { text: x[0] }), h('small', { text: String(x[1]) })]); })); $('[data-lagi]').hidden = L.length <= tampil; }
    var tm = 0; root.addEventListener('input', function (e) { if (e.target.closest('[data-cari-kata]')) { clearTimeout(tm); tm = setTimeout(function () { tampil = 120; cari(); }, 90); } });
    root.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.kata) A.copy(b.dataset.kata); else if (b.dataset.pre != null) { $('[data-awal]').value = b.dataset.pre; $('[data-akhir]').value = b.dataset.suf || ''; tampil = 120; cari(); } else if (b.hasAttribute('data-lagi')) { tampil += 300; gambar(+$('[data-n]').value); } else if (b.hasAttribute('data-hapus')) { ['awal', 'akhir', 'isi'].forEach(function (k) { $('[data-' + k + ']').value = ''; }); cari(); $('[data-awal]').focus(); } });
    var q = new URLSearchParams(location.search).get('awalan'); if (q) $('[data-awal]').value = bersih(q).slice(0, 12); cari();
  }

  /* ---------- game ---------- */
  function permainan(root) {
    var $ = function (s) { return root.querySelector(s); }, o = G.baca('sambung', { lawan: 'komputer', n: 1, tingkat: 'sedang', waktu: 20 }), P = null, jam = 0;
    ['lawan', 'tingkat'].forEach(function (k) { var s = A.seg(root, k, function (v) { o[k] = v; simpan(); }); if (s) s.set(o[k]); }); ['n', 'waktu'].forEach(function (k) { var e = $('[data-g' + k + ']'); e.value = String(o[k]); e.addEventListener('change', function () { o[k] = +e.value; simpan(); }); }); function simpan() { G.simpan('sambung', o); }
    function bisa(w) { for (var n = Math.min(o.n, w.length); n > 0; n--) { var a = w.slice(-n), l = (AW[a] || []).filter(function (x) { return x.length > 2 && !P.pakai[x]; }); if (l.length) return { a: a, l: l }; } return null; }
    function mulai() {
      P = { pakai: {}, L: [], giliran: 0, bantu: 3, skor: [0, 0], habis: false }; var w; do w = A.KS.umum[Math.floor(Math.random() * A.KS.umum.length)]; while (w.length < 4 || w.length > 7 || lanjut(w, o.n) < 40); taruh(w, -1); $('[data-awalan]').hidden = true; $('[data-arena]').hidden = false; $('[data-akhiran]').hidden = true; tunggu();
    }
    function taruh(w, siapa) { P.pakai[w] = 1; P.L.push([w, siapa]); P.kini = w; if (siapa >= 0) P.skor[siapa] += w.length; var b = bisa(w); P.a = b ? b.a : ''; P.bisa = b; }
    function lukis() {
      var w = P.kini, a = P.a; $('[data-kini]').replaceChildren(h('span', { text: w.slice(0, w.length - a.length) }), h('mark', { text: a })); $('[data-giliran]').textContent = o.lawan === 'berdua' ? 'Giliran pemain ' + (P.giliran + 1) : P.giliran === 0 ? 'Giliranmu' : 'Komputer berpikir…'; $('[data-minta]').textContent = 'Sambung dengan kata yang diawali "' + a.toUpperCase() + '"'; $('[data-skor]').textContent = (o.lawan === 'berdua' ? 'Pemain 1: ' + P.skor[0] + ', pemain 2: ' + P.skor[1] : 'Kamu ' + P.skor[0] + ', komputer ' + P.skor[1]) + '. Rantai ' + (P.L.length - 1) + ' kata.'; $('[data-rantai]').replaceChildren.apply($('[data-rantai]'), P.L.slice(-24).map(function (x) { return h('span', { class: x[1] === 0 ? 'satu' : x[1] === 1 ? 'dua' : '', text: x[0] }); })); $('[data-rantai]').scrollLeft = 1e5; $('[data-bantu]').textContent = 'Bantuan (' + P.bantu + ')'; $('[data-bantu]').disabled = !P.bantu;
    }
    function tunggu() {
      lukis(); clearInterval(jam); var inp = $('[data-tulis]'); if (!P.bisa) return selesai(P.giliran, 'Tidak ada lagi kata yang diawali huruf itu.'); if (o.lawan === 'komputer' && P.giliran === 1) { inp.disabled = true; return setTimeout(komputer, 700 + Math.random() * 900); } inp.disabled = false; inp.value = ''; inp.placeholder = P.a + '…'; inp.focus({ preventScroll: true }); $('[data-galat]').textContent = '';
      var bar = $('[data-bar]'); bar.parentNode.hidden = !o.waktu; if (!o.waktu) return; var akhir = Date.now() + o.waktu * 1000, lalu = 99; bar.style.width = '100%'; jam = setInterval(function () { if (!root.isConnected) return clearInterval(jam); var s = (akhir - Date.now()) / 1000; bar.style.width = Math.max(0, s / o.waktu * 100) + '%'; bar.classList.toggle('genting', s < 5); if (s < 5 && Math.ceil(s) !== lalu && s > 0) { lalu = Math.ceil(s); G.bunyi(700, 0.05, 'square', 0.04); } if (s <= 0) { clearInterval(jam); selesai(P.giliran, 'Waktunya habis.'); } }, 100);
    }
    function komputer() {
      if (!P || P.habis || !P.bisa) return; var l = P.bisa.l, m = P.L.length, w; if (o.tingkat === 'mudah') { var u = l.filter(function (x) { return UMUM[x]; }); if ((!u.length && Math.random() < 0.7) || Math.random() < 0.02 + m * 0.006) return selesai(1, 'Komputer menyerah.'); l = u.length ? u : l; w = l[Math.floor(Math.random() * l.length)]; }
      else if (o.tingkat === 'sulit') { var c = []; for (var i = 0; i < Math.min(l.length, 400); i++) { var x = l[Math.floor(Math.random() * l.length)]; c.push([x, lanjut(x, o.n) + Math.random() * 3]); } c.sort(function (a, b) { return a[1] - b[1]; }); w = c.filter(function (z) { return z[1] >= 1; }).length && P.L.length < 7 ? c.filter(function (z) { return z[1] >= 12; })[0] || c[c.length - 1] : c[0]; w = w[0]; }
      else { if (Math.random() < Math.max(0, (m - 24) * 0.008)) return selesai(1, 'Komputer menyerah.'); var s = l.filter(function (x) { return UMUM[x]; }); l = s.length > 3 && Math.random() < 0.75 ? s : l; w = l[Math.floor(Math.random() * l.length)]; }
      taruh(w, 1); P.giliran = 0; G.bunyi(420, 0.08, 'triangle', 0.08); tunggu();
    }
    function kirim(paksa) {
      if (!P || P.habis) return; var w = $('[data-tulis]').value.toLowerCase().replace(/[^a-z]/g, ''), g = $('[data-galat]'); g.textContent = ''; if (!w) return; function tolak(t) { g.textContent = t; G.bunyi(170, 0.12, 'sawtooth', 0.06); } if (w.slice(0, P.a.length) !== P.a) return tolak('Katanya harus diawali "' + P.a + '".'); if (w.length < 3) return tolak('Minimal tiga huruf.'); if (P.pakai[w]) return tolak('Kata itu sudah dipakai.');
      if (!ADA[w] && !paksa) { tolak('"' + w + '" tidak ada di daftar kami. '); g.appendChild(h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Kata itu memang ada, tetap pakai', onclick: function () { kirim(true); } })); return; } clearInterval(jam); taruh(w, P.giliran); G.bunyi([523, 659], 0.09, 'triangle', 0.09); P.giliran = 1 - P.giliran; tunggu();
    }
    function selesai(kalah, sebab) {
      if (P.habis) return; P.habis = true; clearInterval(jam); $('[data-tulis]').disabled = true; $('[data-arena]').hidden = true; $('[data-akhiran]').hidden = false; var rantai = P.L.length - 1, menang = kalah === 1, k = o.lawan === 'komputer', r = k ? G.rekor('sambung-' + o.tingkat + o.n, rantai) : null, saran = P.bisa ? P.bisa.l.slice().sort(function (a, b) { return (UMUM[b] || 0) - (UMUM[a] || 0) || a.length - b.length; }).slice(0, 6) : [];
      $('[data-hasil-game]').replaceChildren(h('div', { class: 'k-utama' }, [h('span', { class: 'k-label', text: sebab }), h('strong', { text: k ? (menang ? 'Kamu menang!' : 'Komputer menang') : 'Pemain ' + (2 - kalah) + ' menang!' }), h('span', { class: 'k-ket', text: 'Rantainya ' + rantai + ' kata.' + (r ? r.baru ? ' Rekor baru!' : ' Rekormu ' + r.nilai + ' kata.' : '') })]), saran.length ? h('p', { class: 'hint', text: 'Kata yang masih bisa dipakai: ' + saran.join(', ') + '.' }) : h('span'), h('div', { class: 'smb-rantai penuh' }, P.L.map(function (x) { return h('span', { class: x[1] === 0 ? 'satu' : x[1] === 1 ? 'dua' : '', text: x[0] }); }))); G.bunyi(menang || !k ? [523, 659, 784] : [330, 262], 0.16, 'triangle', 0.1);
    }
    root.addEventListener('submit', function (e) { e.preventDefault(); kirim(); });
    root.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-mulai')) mulai(); else if (b.hasAttribute('data-nyerah') && P) selesai(P.giliran, 'Menyerah.'); else if (b.hasAttribute('data-bantu') && P && P.bisa && P.bantu && !$('[data-tulis]').disabled) { P.bantu--; var l = P.bisa.l.filter(function (x) { return UMUM[x]; }); l = l.length ? l : P.bisa.l; $('[data-tulis]').value = l[Math.floor(Math.random() * l.length)]; b.textContent = 'Bantuan (' + P.bantu + ')'; b.disabled = !P.bantu; $('[data-tulis]').focus(); } else if (b.hasAttribute('data-atur')) { P = null; $('[data-akhiran]').hidden = true; $('[data-arena]').hidden = true; $('[data-awalan]').hidden = false; } });
    G.tombolSuara($('[data-suara]'));
  }
  A.register('sambung-kata', function (root) { var t = A.$$('[data-tab]', root), p = A.$$('[data-isi-tab]', root); function buka(v) { t.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.tab === v)); }); p.forEach(function (x) { x.hidden = x.dataset.isiTab !== v; }); } t.forEach(function (b) { b.addEventListener('click', function () { buka(b.dataset.tab); }); }); pencari(root.querySelector('[data-isi-tab=cari]')); permainan(root.querySelector('[data-isi-tab=main]')); if (location.hash === '#main') buka('main'); });
})();

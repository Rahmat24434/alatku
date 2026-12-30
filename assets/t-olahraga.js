/* Alatku: Olahraga di Rumah. Program latihan dengan peraga bergerak, aba-aba suara, dan catatan mingguan di perangkat. */
(function () {
  'use strict';
  var A = window.Alatku, O = A.OLAH, h = A.h, M = A.main, G = O.GERAK;

  A.register('olahraga-di-rumah', function (root) {
    var q = function (s, r) { return (r || root).querySelector(s); }, D = M.muat('olahraga', {}), dpr = Math.min(2, window.devicePixelRatio || 1), kurang = matchMedia('(prefers-reduced-motion: reduce)').matches, P = null; if (!D || typeof D !== 'object' || Array.isArray(D)) D = {}; D.log = D.log || []; D.set = D.set || {}; D.sendiri = D.sendiri || [];
    function simpan() { if (D.log.length > 400) D.log = D.log.slice(-400); M.simpan('olahraga', D); }
    function peraga() { return O.PERAGA[D.set.peraga] ? D.set.peraga : 'pria'; }
    function semua() { return O.PROGRAM.concat(D.sendiri); }
    function menit(d) { return Math.max(1, Math.round(d / 60)); }

    // ---------- gambar diam yang bergerak saat ditunjuk ----------
    function lukis(c, g, s) { var W = c.clientWidth, H = c.clientHeight; if (!W) return; if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); } var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); O.gambar(x, g, { W: W, H: H, peraga: peraga(), s: s, tepi: 0.07 }); }
    function diam(g) { return g.kunci.length > 3 ? g.kunci[1][0] : g.lama / 2; }
    function lukisSemua(r) { A.$$('canvas[data-g]', r || root).forEach(function (c) { lukis(c, G[c.dataset.g], diam(G[c.dataset.g])); }); }
    var hidup = null; function gerakkan(c) { if (hidup === c || kurang) return; hidup = c; var t0 = performance.now(), g = G[c.dataset.g], m = diam(g); (function f(t) { if (hidup !== c || !c.isConnected) { if (c.isConnected) lukis(c, g, m); return; } lukis(c, g, m + Math.max(0, t - t0) / 1000); requestAnimationFrame(f); })(t0); }
    root.addEventListener('pointerover', function (e) { if (e.pointerType === 'touch') return; var k = e.target.closest('[data-hidup]'), c = k && q('canvas', k); if (c) gerakkan(c); else hidup = null; }); root.addEventListener('focusin', function (e) { var k = e.target.closest('[data-hidup]'); if (k) gerakkan(q('canvas', k)); }); root.addEventListener('pointerleave', function () { hidup = null; });

    // ---------- catatan mingguan ----------
    function hari(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
    function minggu() {
      var kini = new Date(), sen = new Date(kini); sen.setHours(0, 0, 0, 0); sen.setDate(sen.getDate() - (sen.getDay() + 6) % 7); var jml = [0, 0, 0, 0, 0, 0, 0]; D.log.forEach(function (l) { if (l[0] >= sen.getTime()) { var i = (new Date(l[0]).getDay() + 6) % 7; jml[i] += l[2]; } }); var tot = jml.reduce(function (a, b) { return a + b; }, 0), hk = (kini.getDay() + 6) % 7;
      q('[data-minggu]').textContent = tot ? 'Minggu ini ' + A.num(Math.round(tot)) + ' menit' : 'Belum ada latihan minggu ini'; q('[data-hari]').innerHTML = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(function (n, i) { return '<li class="' + (jml[i] ? 'ada' : '') + (i === hk ? ' kini' : '') + '"><b>' + (jml[i] ? Math.round(jml[i]) : '') + '</b><span>' + n + '</span></li>'; }).join('');
      var S = {}, r = 0, t = hari(Date.now()); D.log.forEach(function (l) { S[hari(l[0])] = 1; }); if (!S[t]) t = hari(t - 432e5); while (S[t]) { r++; t = hari(t - 432e5); } q('[data-runtun]').textContent = r > 1 ? r + ' hari berturut-turut.' : ''; q('[data-hapuslog]').hidden = !D.log.length;
    }

    // ---------- daftar program ----------
    function kartu() {
      var U = q('[data-program]'); U.textContent = ''; semua().forEach(function (p, i) { var b = h('button', { type: 'button', 'data-buka': i, 'data-hidup': '' }, [h('canvas', { 'data-g': p.l[Math.min(p.l.length - 1, { tujuh: 9, pemula: 2, senyap: 2, perut: 5, kaki: 2, keringat: 6, kantor: 2, tidur: 3, duduk: 0 }[p.id] || 0)], 'aria-hidden': 'true' }), h('b', { text: p.n }), h('span', { text: p.ket || p.l.length + ' gerakan pilihanmu.' }), h('small', { text: menit(O.lama(p)) + ' menit, ' + (p.tk || 'Buatanmu').toLowerCase() })]); U.appendChild(h('li', {}, [b])); });
      U.appendChild(h('li', {}, [h('button', { type: 'button', class: 'baru', 'data-aksi': 'susun' }, [h('b', { text: 'Susun sendiri' }), h('span', { text: 'Pilih gerakan, lama, dan urutannya.' })])])); lukisSemua(U);
    }
    function lihat(n) { ['rumah', 'rinci', 'susun'].forEach(function (k) { q('[data-lihat=' + k + ']').hidden = k !== n; }); var r = root.getBoundingClientRect(); if (r.top < -40) scrollTo({ top: scrollY + r.top - 12, behavior: 'auto' }); }

    // ---------- rincian satu program ----------
    var aktif = null;
    function atur() { return { l: aktif.l, id: aktif.id, n: aktif.n, kerja: +q('[data-kerja]').value, jeda: +q('[data-jeda]').value, ulang: +q('[data-ulang]').value }; }
    function rinci() { var p = atur(), d = O.lama(p); q('[data-total]').textContent = menit(d) + ' menit, ' + p.l.length * p.ulang + ' gerakan'; }
    function buka(p) {
      aktif = p; q('[data-rn]').textContent = p.n; q('[data-rk]').textContent = p.ket || ''; q('[data-hapusprog]').hidden = q('[data-ubahprog]').hidden = D.sendiri.indexOf(p) < 0; pilihOpsi('[data-kerja]', p.kerja); pilihOpsi('[data-jeda]', p.jeda); q('[data-ulang]').value = p.ulang || 1;
      var L = q('[data-langkah]'); L.textContent = ''; p.l.forEach(function (id) { var g = G[id]; L.appendChild(h('li', {}, [h('button', { type: 'button', 'data-gerak': id, 'data-hidup': '' }, [h('canvas', { 'data-g': id, 'aria-hidden': 'true' }), h('span', {}, [h('b', { text: g.n }), h('small', { text: g.bagian })])])])); }); var x = p.l.filter(function (id) { return G[id].loncat; }).length, k = p.l.some(function (id) { return G[id].kursi != null; }), m = p.l.some(function (id) { return G[id].matras; }), w = p.l.some(function (id) { return G[id].dinding != null; }), B = []; if (k) B.push('kursi yang tidak bergeser'); if (w) B.push('dinding kosong'); if (m) B.push('matras atau karpet'); q('[data-siapkan]').textContent = (B.length ? 'Siapkan ' + B.join(', ').replace(/, ([^,]*)$/, (B.length > 2 ? ', dan ' : ' dan ') + '$1') + '. ' : 'Tidak perlu alat apa pun. ') + (x ? 'Ada ' + x + ' gerakan loncat.' : 'Tidak ada gerakan loncat.'); lihat('rinci'); rinci(); lukisSemua(L); q('[data-aksi=mulai]').focus({ preventScroll: true });
    }
    function pilihOpsi(s, v) { var e = q(s); if (!A.$$('option', e).some(function (o) { return +o.value === v; })) e.appendChild(h('option', { value: v, text: v + ' detik' })); e.value = v; }

    // ---------- jendela satu gerakan ----------
    function contoh(id) { var g = G[id], d = q('dialog'), c = q('canvas', d), jalan = true, t0 = performance.now(); q('h3', d).textContent = g.n; q('[data-dket]', d).textContent = g.ket; q('[data-dring]', d).textContent = g.ringan; q('[data-dbag]', d).textContent = g.bagian + (g.loncat ? ', ada loncatan' : ''); d.showModal(); (function f(t) { if (!jalan) return; lukis(c, g, kurang ? diam(g) : Math.max(0, t - t0) / 1000); requestAnimationFrame(f); })(t0); d.onclose = function () { jalan = false; }; }

    // ---------- susun sendiri ----------
    var pil = [], ubah = null;
    function susun(p) { ubah = p || null; pil = p ? p.l.slice() : []; q('[data-snama]').value = p ? p.n : ''; pilihOpsi('[data-skerja]', p ? p.kerja : 40); pilihOpsi('[data-sjeda]', p ? p.jeda : 15); lihat('susun'); pilihan(); lukisSemua(q('[data-pustaka]')); }
    function pilihan() { var L = q('[data-pilihan]'); L.textContent = ''; pil.forEach(function (id, i) { L.appendChild(h('li', {}, [h('span', { text: G[id].n }), A.iconBtn('up', 'Naikkan ' + G[id].n, !i, function () { tukar(i, i - 1); }), A.iconBtn('down', 'Turunkan ' + G[id].n, i === pil.length - 1, function () { tukar(i, i + 1); }), A.iconBtn('x', 'Keluarkan ' + G[id].n, false, function () { pil.splice(i, 1); pilihan(); })])); }); q('[data-spesan]').textContent = pil.length ? pil.length + ' gerakan, sekitar ' + menit(O.lama({ l: pil, kerja: +q('[data-skerja]').value, jeda: +q('[data-sjeda]').value })) + ' menit.' : 'Ketuk gerakan di bawah untuk menambahkannya.'; }
    function tukar(a, b) { var t = pil[a]; pil[a] = pil[b]; pil[b] = t; pilihan(); }

    // ---------- suara aba-aba ----------
    var suaraId = null; function cariSuara() { if (!window.speechSynthesis) return; var v = speechSynthesis.getVoices().filter(function (x) { return /^id([-_]|$)/i.test(x.lang); }); suaraId = v.filter(function (x) { return x.localService; })[0] || v[0] || null; var n = q('[data-tanpasuara]'); if (n) n.hidden = !!suaraId || !speechSynthesis.getVoices().length; } cariSuara(); if (window.speechSynthesis) speechSynthesis.onvoiceschanged = cariSuara;
    function ucap(t) { if (!q('[data-ucap]').checked || !suaraId) return; try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.voice = suaraId; u.lang = suaraId.lang; u.rate = 1.03; speechSynthesis.speak(u); } catch (e) { /* tanpa suara */ } }

    // ---------- latihan ----------
    function latihan(p) {
      var S = O.susun(p), i = 0, sisa = S[0].d, jeda = false, lalu = performance.now(), dt = 0, akhir = -1, tengah = false, jalan = 0, L = M.layar({ nama: 'Latihan ' + p.n, kelas: 'ol-layar', kiri: [h('b', { class: 'ol-nm', text: p.n })], ukur: function () { ukur(); }, tutup: function () { if (window.speechSynthesis) speechSynthesis.cancel(); document.removeEventListener('visibilitychange', sembunyi); if (jalan >= 60 && !selesaiSudah) catat(); minggu(); }, tekan: function (e) { if (e.key === ' ') { e.preventDefault(); if (e.target.tagName !== 'BUTTON' || e.target.dataset.s === 'jeda') henti(!jeda); } else if (e.key === 'ArrowRight') pindah(1); else if (e.key === 'ArrowLeft') pindah(-1); } }), selesaiSudah = false;
      var E = h('div', { class: 'ol-sesi' }, [h('div', { class: 'ol-pang' }, [h('canvas', { 'aria-hidden': 'true' }), h('p', { class: 'ol-ket' })]), h('div', { class: 'ol-pan' }, [h('div', { class: 'ol-maju', 'aria-hidden': 'true' }), h('div', { class: 'ol-judul' }, [h('small'), h('h2', { 'aria-live': 'polite' }), h('p')]), h('b', { class: 'ol-jam', 'aria-hidden': 'true' }), h('div', { class: 'ol-tb' }, [h('button', { type: 'button', 'data-s': 'mundur', text: 'Sebelumnya' }), h('button', { type: 'button', 'data-s': 'jeda', class: 'utama', text: 'Jeda' }), h('button', { type: 'button', 'data-s': 'maju', text: 'Lewati' })])])]); L.isi.appendChild(E);
      var c = q('canvas', E), x = c.getContext('2d'), kecil = q('small', E), jd = q('h2', E), kt = q('.ol-judul p', E), jam = q('.ol-jam', E), cap = q('.ol-ket', E), maju = q('.ol-maju', E), W = 0, H = 0, atas = 0, gerak = S.filter(function (s) { return s.j === 'gerak'; }); gerak.forEach(function () { maju.appendChild(h('i')); });
      function ukur() { W = c.parentNode.clientWidth; H = c.parentNode.clientHeight; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0); if (S[i]) { var tk = cap.textContent; cap.textContent = G[S[i].g].ket; atas = cap.offsetHeight; cap.textContent = tk; } } ukur();
      function tampil(bicara) { var s = S[i], g = G[s.g], nx = S.slice(i + 1).filter(function (y) { return y.j === 'gerak'; })[0], ke = s.ke || (nx && nx.ke) || 1; E.className = 'ol-sesi ' + s.j; kecil.textContent = s.j === 'gerak' ? 'Gerakan ' + s.ke + ' dari ' + gerak.length : s.j === 'jeda' ? 'Istirahat, berikutnya' : 'Bersiap'; jd.textContent = g.n; kt.textContent = s.j === 'gerak' ? (nx ? 'Berikutnya: ' + G[nx.g].n : 'Gerakan terakhir') : 'Lebih ringan: ' + g.ringan.charAt(0).toLowerCase() + g.ringan.slice(1); cap.textContent = g.ket; atas = cap.offsetHeight; cap.textContent = s.j === 'gerak' ? (g.tahan ? 'Tahan dan tetap bernapas' : '') : g.ket; A.$$('i', maju).forEach(function (b, k) { b.className = k < ke - (s.j === 'gerak' ? 0 : 1) - (s.j === 'gerak' ? 1 : 0) ? 'sudah' : k === ke - 1 && s.j === 'gerak' ? 'kini' : ''; }); akhir = -1; tengah = false; if (bicara) { if (s.j === 'gerak') { M.bunyi('mulai'); ucap(g.tahan ? 'Mulai. Tahan.' : 'Mulai'); } else { M.bunyi('klik'); ucap((s.j === 'siap' ? 'Bersiap. ' : 'Istirahat. Berikutnya, ') + g.n.replace(/-/g, ' ')); } } }
      function pindah(n) { if (n < 0 && S[i].j === 'gerak' && S[i].d - sisa > 3) { sisa = S[i].d; tampil(true); return; } var k = i + n; if (n < 0) { while (k > 0 && S[k].j !== 'gerak') k--; } if (k >= S.length) return selesai(); i = Math.max(0, k); sisa = S[i].d; tampil(true); }
      function henti(v) { jeda = v; q('[data-s=jeda]', E).textContent = v ? 'Lanjutkan' : 'Jeda'; E.classList.toggle('berhenti', v); if (v && window.speechSynthesis) speechSynthesis.cancel(); }
      function catat() { selesaiSudah = true; var n = Math.round(jalan / 6) / 10; if (n >= 0.5) { D.log.push([Date.now(), p.id || 'sendiri', n]); simpan(); } return n; }
      function selesai() { if (selesaiSudah) return; var n = catat(); M.bunyi('menang'); ucap('Selesai. Latihan tuntas.'); M.konfeti(L.isi, 4200); henti(true); M.kartu(L, 'Latihan selesai', [A.num(Math.max(1, Math.round(n))) + ' menit bergerak, ' + gerak.length + ' gerakan. Atur napas dan minum air.'], [['Selesai', function () { L.keluar(); }], ['Ulangi', function () { L.keluar(); setTimeout(function () { latihan(p); }, 60); }]]); }
      function sembunyi() { if (document.hidden && !selesaiSudah) henti(true); } document.addEventListener('visibilitychange', sembunyi);
      E.addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (!b) return; if (b.dataset.s === 'jeda') henti(!jeda); else pindah(b.dataset.s === 'maju' ? 1 : -1); });
      tampil(true); q('[data-s=jeda]', E).focus({ preventScroll: true });
      (function f(t) {
        if (L.selesai()) return; var d = Math.min(0.25, Math.max(0, (t - lalu) / 1000)); lalu = t; if (!jeda && !selesaiSudah) { sisa -= d; if (S[i].j === 'gerak') jalan += d; dt += d; var s = S[i], n = Math.ceil(sisa); if (n !== akhir) { if (n <= 3 && n > 0 && akhir > 0) M.bunyi('hitung'); akhir = n; jam.textContent = Math.max(0, n); } if (s.j === 'gerak' && !tengah && G[s.g].tengah && sisa <= s.d / 2) { tengah = true; M.bunyi('mulai'); ucap(G[s.g].tengah); cap.textContent = G[s.g].tengah; } if (sisa <= 0) { if (i + 1 >= S.length) { selesai(); } else { i++; sisa = S[i].d; tampil(true); } } }
        if (W) O.gambar(x, G[S[i].g], { W: W, H: H, peraga: peraga(), s: kurang ? diam(G[S[i].g]) : dt, kedua: tengah, tepi: 0.06, atas: atas }); requestAnimationFrame(f);
      })(lalu);
      O.uji = { S: S, ke: function () { return i; }, lompat: function (v) { sisa = v; }, L: L };
    }

    // ---------- tombol ----------
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !root.contains(b)) return; var d = b.dataset, a = d.aksi; if (d.buka != null) buka(semua()[+d.buka]); else if (d.gerak) contoh(d.gerak); else if (d.tambah) { pil.push(d.tambah); pilihan(); A.toast(G[d.tambah].n + ' ditambahkan'); }
      else if (a === 'mulai') latihan(atur()); else if (a === 'pulang') { lihat('rumah'); kartu(); } else if (a === 'susun') susun(); else if (a === 'ubah') susun(aktif); else if (a === 'tutup') q('dialog').close();
      else if (a === 'simpan') { if (!pil.length) { A.toast('Tambahkan paling sedikit satu gerakan.'); return; } var p = { id: 'sendiri' + Date.now(), n: q('[data-snama]').value.trim() || 'Latihanku', l: pil.slice(), kerja: +q('[data-skerja]').value, jeda: +q('[data-sjeda]').value, ulang: 1 }; if (ubah) D.sendiri[D.sendiri.indexOf(ubah)] = p; else D.sendiri.push(p); simpan(); buka(p); }
      else if (a === 'hapus') { var k = D.sendiri.indexOf(aktif), l = aktif; D.sendiri.splice(k, 1); simpan(); lihat('rumah'); kartu(); A.toast('Program dihapus', { aksi: function () { D.sendiri.splice(k, 0, l); simpan(); kartu(); } }); }
      else if (a === 'hapuslog') { var g = D.log; D.log = []; simpan(); minggu(); A.toast('Catatan latihan dihapus', { aksi: function () { D.log = g; simpan(); minggu(); } }); }
    });
    ['kerja', 'jeda', 'ulang'].forEach(function (k) { q('[data-' + k + ']').addEventListener('change', rinci); }); ['skerja', 'sjeda'].forEach(function (k) { q('[data-' + k + ']').addEventListener('change', pilihan); });
    A.$$('[data-peraga]', root).forEach(function (s) { s.value = peraga(); s.addEventListener('change', function () { D.set.peraga = s.value; simpan(); A.$$('[data-peraga]', root).forEach(function (z) { z.value = s.value; }); lukisSemua(); }); }); q('[data-ucap]').checked = D.set.ucap !== false; q('[data-ucap]').addEventListener('change', function (e) { D.set.ucap = e.target.checked; simpan(); });
    q('[data-bagian]').addEventListener('change', function (e) { var v = e.target.value; A.$$('[data-kamus] li', root).forEach(function (l) { var g = G[q('button', l).dataset.gerak]; l.hidden = !!v && (v === 'tenang' ? !!g.loncat : g.bagian.toLowerCase().indexOf(v) < 0); }); lukisSemua(q('[data-kamus]')); });
    var lebar = 0; if (window.ResizeObserver) new ResizeObserver(function () { if (Math.abs(root.clientWidth - lebar) > 4) { lebar = root.clientWidth; lukisSemua(); } }).observe(root);
    kartu(); minggu(); lukisSemua(); O.mulai = latihan;
  });
})();

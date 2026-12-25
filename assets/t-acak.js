/* Alatku — undian dan kelas: roda undian, arisan, kelompok, urutan, angka acak, dadu, koin, papan skor, tasbih. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h;
  // bilangan acak dari sumber acak perangkat, tanpa condong
  A.acak = function (n) { if (n <= 1) return 0; var b = new Uint32Array(1), batas = Math.floor(4294967296 / n) * n; do crypto.getRandomValues(b); while (b[0] >= batas); return b[0] % n; };
  A.kocok = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = A.acak(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  function baris(t) { return t.split(/\n/).map(function (x) { return x.replace(/^\s*\d+[.)]\s+/, '').trim(); }).filter(Boolean); }
  function simpan(k, v) { try { localStorage.setItem('alatku-' + k, JSON.stringify(v)); } catch (e) { /* abaikan */ } }
  function ambil(k, d) { try { var v = JSON.parse(localStorage.getItem('alatku-' + k)); return v == null ? d : v; } catch (e) { return d; } }
  A.simpanLokal = simpan; A.ambilLokal = ambil;
  var TENANG = matchMedia('(prefers-reduced-motion: reduce)').matches, ctx;
  function bunyi(f, d, v) { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime; o.frequency.value = f; g.gain.setValueAtTime(v || 0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + d); } catch (e) { /* tanpa bunyi */ } }
  A.bunyi = bunyi;
  function sorak() { [523, 659, 784, 1047].forEach(function (f, i) { setTimeout(function () { bunyi(f, 0.35, 0.14); }, i * 110); }); }
  A.sorak = sorak;
  A.layarPenuh = function (el) { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(function () { A.toast('Layar penuh tidak didukung di browser ini.'); }); else A.toast('Layar penuh tidak didukung di browser ini.'); };

  var WARNA = ['#2f6fe0', '#f2b134', '#0c8771', '#e0604c', '#8656cf', '#1f9bcf', '#d9558f', '#6a9a1f'];
  A.register('roda-undian', function (root) {
    var kanvas = root.querySelector('canvas'), isi = root.querySelector('[data-isi]'), tombol = root.querySelector('[data-putar]'), menang = root.querySelector('[data-menang]'), riwayat = root.querySelector('[data-riwayat]'), buang = root.querySelector('[data-buang]'), senyap = root.querySelector('[data-senyap]'), x = kanvas.getContext('2d'), sudut = 0, jalan = false, daftar = [], catat = [], KUNCI = root.dataset.simpan || 'roda';
    var s = ambil(KUNCI, null); if (s && s.length) isi.value = s.join('\n');
    function lukis() {
      var R = kanvas.width / 2, n = daftar.length || 1, a = 2 * Math.PI / n; x.clearRect(0, 0, 2 * R, 2 * R);
      for (var i = 0; i < n; i++) {
        var p = sudut + i * a - Math.PI / 2 - a / 2, w = WARNA[i % WARNA.length]; if (n > 1 && i === n - 1 && i % WARNA.length === 0) w = WARNA[3];
        x.beginPath(); x.moveTo(R, R); x.arc(R, R, R - 10, p, p + a); x.closePath(); x.fillStyle = daftar.length ? w : '#c9d2e3'; x.fill(); x.lineWidth = 3; x.strokeStyle = 'rgba(255,255,255,.75)'; x.stroke();
        if (!daftar.length) continue;
        x.save(); x.translate(R, R); x.rotate(p + a / 2); x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillStyle = w === '#f2b134' ? '#2b2208' : '#fff';
        var uk = Math.max(13, Math.min(40, 2.4 * R / Math.max(8, n) + 6)), t = daftar[i]; x.font = '700 ' + uk + 'px "Hanken Grotesk",sans-serif'; while (t.length > 2 && x.measureText(t).width > R * 0.68) t = t.slice(0, -2) + '…'; x.fillText(t, R - 30, 0); x.restore();
      }
      x.beginPath(); x.arc(R, R, R * 0.15, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#15203a'; x.stroke();
    }
    function baca() { daftar = baris(isi.value).slice(0, 300); root.querySelector('[data-jumlah]').textContent = daftar.length + ' nama'; tombol.disabled = daftar.length < 2; lukis(); if (daftar.length) simpan(KUNCI, daftar); }
    function selesai(i) {
      jalan = false; tombol.disabled = false; tombol.textContent = 'Putar lagi'; var n = daftar[i]; catat.push(n);
      menang.querySelector('strong').textContent = n; menang.hidden = false; if (!senyap.checked) sorak();
      riwayat.textContent = catat.map(function (c, k) { return (k + 1) + '. ' + c; }).join('   '); riwayat.parentNode.hidden = false;
      if (buang.checked) setTimeout(function () { var b = isi.value.split('\n'), k = b.findIndex(function (z) { return baris(z)[0] === n; }); if (k >= 0) { b.splice(k, 1); isi.value = b.join('\n'); baca(); } }, 1600);
    }
    function putar() {
      if (jalan || daftar.length < 2) return; jalan = true; tombol.disabled = true; menang.hidden = true;
      var n = daftar.length, a = 2 * Math.PI / n, i = A.acak(n), geser = (A.acak(1000) / 1000 - 0.5) * a * 0.8, tuju = -i * a + geser, awal = sudut, putaran = 6 + A.acak(3), akhir = awal + ((tuju - awal) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) + putaran * 2 * Math.PI, lama = TENANG ? 300 : 5200, t0 = performance.now(), detak = 0;
      (function langkah(t) {
        var p = Math.min(1, (t - t0) / lama), e = 1 - Math.pow(1 - p, 4); sudut = awal + (akhir - awal) * e; lukis();
        var k = Math.floor(sudut / a + 0.5); if (k !== detak && !senyap.checked && !TENANG) { detak = k; bunyi(900, 0.03, 0.05); }
        if (p < 1) requestAnimationFrame(langkah); else { sudut %= 2 * Math.PI; selesai(i); }
      })(t0);
    }
    isi.addEventListener('input', baca); tombol.addEventListener('click', putar); kanvas.addEventListener('click', putar);
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-kocok]')) { isi.value = A.kocok(baris(isi.value)).join('\n'); baca(); }
      if (e.target.closest('[data-kosong]')) { isi.value = ''; baca(); isi.focus(); }
      if (e.target.closest('[data-penuh]')) A.layarPenuh(root.querySelector('[data-panggung]'));
      var c = e.target.closest('[data-isi-contoh]'); if (c) { isi.value = c.dataset.isiContoh.replace(/\|/g, '\n'); baca(); }
    });
    if (document.fonts) document.fonts.ready.then(lukis); baca();
  });

  A.register('kocok-arisan', function (root) {
    var isi = root.querySelector('[data-isi]'), layar = root.querySelector('[data-layar]'), ikut = root.querySelector('[data-ikut]'), mode = A.seg(root, 'mode', function () { out.textContent = ''; }), out = root.querySelector('[data-hasil]'), mulai = root.querySelector('[data-mulai]'), iuran = root.querySelector('[data-iuran]'), tombol = root.querySelector('[data-kocok]'), jalan = false;
    var S = ambil('arisan', { sudah: [] }); if (S.nama && S.nama.length) isi.value = S.nama.join('\n'); if (S.iuran) iuran.value = S.iuran;
    var kini = new Date(); if (!mulai.value) mulai.value = kini.getFullYear() + '-' + ('0' + (kini.getMonth() + 1)).slice(-2);
    function semua() { return baris(isi.value); }
    function belum() { return semua().filter(function (n) { return S.sudah.indexOf(n) < 0; }); }
    function tulis() {
      S.nama = semua(); S.iuran = iuran.value; simpan('arisan', S); var n = S.nama.length, u = +iuran.value.replace(/\D/g, '');
      ikut.textContent = n + ' anggota, ' + belum().length + ' belum dapat.' + (u ? ' Uang terkumpul setiap kocokan Rp' + A.num(u * n) + '.' : '');
      root.querySelector('[data-sudah]').textContent = S.sudah.length ? 'Sudah dapat: ' + S.sudah.join(', ') : '';
    }
    isi.addEventListener('input', tulis); iuran.addEventListener('input', function () { var a = iuran.value.replace(/\D/g, ''); iuran.value = a ? A.num(+a) : ''; tulis(); });
    tombol.addEventListener('click', function () {
      if (jalan) return;
      if (mode.value === 'urut') {
        var u = A.kocok(belum()), m = mulai.value.split('-'); if (!u.length) { A.toast('Isi nama anggotanya dulu.'); return; }
        out.innerHTML = '<div class="gulung"><table class="tabel"><thead><tr><th>Urutan</th><th>Bulan</th><th>Nama</th></tr></thead><tbody></tbody></table></div>';
        u.forEach(function (n, i) { var d = new Date(+m[0], +m[1] - 1 + i, 1); out.querySelector('tbody').appendChild(h('tr', null, [h('td', { text: String(i + 1) }), h('td', { text: d.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }) }), h('td', { text: n })])); });
        layar.textContent = 'Urutan sudah jadi'; sorak(); return;
      }
      var b = belum(); if (!b.length) { A.toast(semua().length ? 'Semua anggota sudah dapat. Mulai putaran baru.' : 'Isi nama anggotanya dulu.'); return; }
      jalan = true; tombol.disabled = true; var pemenang = b[A.acak(b.length)], i = 0, putar = TENANG ? 1 : 26;
      (function tik() { layar.textContent = i < putar ? b[A.acak(b.length)] : pemenang; if (i < putar) { bunyi(500 + i * 14, 0.04, 0.05); i++; setTimeout(tik, 40 + i * i * 0.45); } else { jalan = false; tombol.disabled = false; S.sudah.push(pemenang); layar.classList.add('jadi'); setTimeout(function () { layar.classList.remove('jadi'); }, 900); sorak(); tulis(); } })();
    });
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-baru]')) { S.sudah = []; layar.textContent = 'Siap dikocok'; out.textContent = ''; tulis(); }
      if (e.target.closest('[data-batal]')) { var x = S.sudah.pop(); if (x) { layar.textContent = x + ' dibatalkan'; tulis(); } }
      if (e.target.closest('[data-salin]')) { var r = A.$$('tbody tr', out).map(function (t) { return A.$$('td', t).map(function (d) { return d.textContent; }).join('. ').replace('. ', '. '); }); A.copy(r.length ? r.join('\n') : 'Sudah dapat arisan:\n' + S.sudah.map(function (n, i) { return (i + 1) + '. ' + n; }).join('\n')); }
      if (e.target.closest('[data-cetak]')) window.print();
    });
    tulis();
  });

  A.register('bagi-kelompok', function (root) {
    var isi = root.querySelector('[data-isi]'), n = root.querySelector('[data-n]'), out = root.querySelector('[data-hasil]'), cara = A.seg(root, 'cara', function (v) { root.querySelector('[data-label-n]').textContent = v === 'kelompok' ? 'Jumlah kelompok' : 'Anggota tiap kelompok'; }), ketua = root.querySelector('[data-ketua]'), rata = root.querySelector('[data-rata]'), hasil = [];
    var s = ambil('kelompok', null); if (s) isi.value = s;
    function jk(x) { var m = /[\s,(/-]+([LP])\)?$/i.exec(x); return m ? m[1].toUpperCase() : ''; }
    function buat() {
      var a = baris(isi.value), k = Math.max(1, Math.round(+n.value) || 1); simpan('kelompok', isi.value); if (a.length < 2) { A.toast('Isi minimal dua nama.'); return; }
      var g = cara.value === 'kelompok' ? Math.min(k, a.length) : Math.max(1, Math.ceil(a.length / k)), L = A.kocok(a); if (rata.checked) L = L.filter(function (x) { return jk(x) === 'L'; }).concat(L.filter(function (x) { return jk(x) === 'P'; }), L.filter(function (x) { return !jk(x); }));
      hasil = []; for (var i = 0; i < g; i++) hasil.push([]); L.forEach(function (x, i) { hasil[i % g].push(x); }); hasil = hasil.map(function (x) { return A.kocok(x); });
      out.textContent = ''; hasil.forEach(function (x, i) { out.appendChild(h('div', { class: 'kelompok' }, [h('h2', { text: 'Kelompok ' + (i + 1) }), h('ol', null, x.map(function (m, j) { return h('li', { text: m + (ketua.checked && j === 0 ? ' (ketua)' : '') }); }))])); });
    }
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-buat]')) buat();
      if (e.target.closest('[data-salin]') && hasil.length) A.copy(hasil.map(function (x, i) { return 'Kelompok ' + (i + 1) + '\n' + x.map(function (m, j) { return (j + 1) + '. ' + m + (ketua.checked && j === 0 ? ' (ketua)' : ''); }).join('\n'); }).join('\n\n'));
      if (e.target.closest('[data-cetak]')) window.print();
    });
    buat();
  });

  A.register('acak-nama', function (root) {
    var isi = root.querySelector('[data-isi]'), n = root.querySelector('[data-n]'), out = root.querySelector('[data-hasil]'), mode = A.seg(root, 'mode'), hasil = [];
    function buat() { var a = A.kocok(baris(isi.value)); if (!a.length) { A.toast('Isi nama atau pilihannya dulu.'); return; } hasil = mode.value === 'pilih' ? a.slice(0, Math.max(1, Math.round(+n.value) || 1)) : a; out.textContent = ''; hasil.forEach(function (x) { out.appendChild(h('li', { text: x })); }); if (hasil.length <= 3) sorak(); }
    root.addEventListener('click', function (e) { if (e.target.closest('[data-buat]')) buat(); if (e.target.closest('[data-salin]') && hasil.length) A.copy(hasil.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n')); });
    root.addEventListener('click', function () { root.querySelector('[data-kolom-n]').hidden = mode.value !== 'pilih'; });
  });

  A.register('angka-acak', function (root) {
    var a = root.querySelector('[data-a]'), b = root.querySelector('[data-b]'), n = root.querySelector('[data-n]'), unik = root.querySelector('[data-unik]'), urut = root.querySelector('[data-urut]'), out = root.querySelector('[data-hasil]'), ket = root.querySelector('[data-msg]'), riw = [], tombol = root.querySelector('[data-buat]');
    function buat() {
      var lo = Math.round(+a.value), hi = Math.round(+b.value), k = Math.max(1, Math.min(1000, Math.round(+n.value) || 1)); if (hi < lo) { var t = lo; lo = hi; hi = t; }
      if (!isFinite(lo) || !isFinite(hi) || hi - lo > 4e9) { A.msg(ket, 'Isi angka terkecil dan terbesar dengan benar.', 'warn'); return; }
      if (unik.checked && k > hi - lo + 1) { A.msg(ket, 'Hanya ada ' + A.num(hi - lo + 1) + ' angka berbeda di rentang itu.', 'warn'); return; }
      A.msg(ket, ''); var h1 = [], ada = {}; while (h1.length < k) { var x = lo + A.acak(hi - lo + 1); if (unik.checked && ada[x]) continue; ada[x] = 1; h1.push(x); } if (urut.checked) h1.sort(function (p, q) { return p - q; });
      riw.unshift(h1.join(', ')); riw = riw.slice(0, 8); root.querySelector('[data-riwayat]').textContent = riw.slice(1).length ? 'Sebelumnya: ' + riw.slice(1).join(' | ') : '';
      var i = 0; tombol.disabled = true; (function tik() { if (k === 1 && i < 18 && !TENANG) { out.textContent = lo + A.acak(hi - lo + 1); i++; setTimeout(tik, 25 + i * 4); } else { out.textContent = h1.join(k > 20 ? ', ' : '   '); out.classList.toggle('banyak', k > 6); tombol.disabled = false; } })();
    }
    tombol.addEventListener('click', buat);
    root.addEventListener('click', function (e) { if (e.target.closest('[data-salin]')) A.copy(out.textContent.replace(/\s{2,}/g, ', ')); if (e.target.closest('[data-penuh]')) A.layarPenuh(root.querySelector('[data-panggung]')); var c = e.target.closest('[data-rentang]'); if (c) { var r = c.dataset.rentang.split('-'); a.value = r[0]; b.value = r[1]; n.value = r[2] || 1; buat(); } });
  });

  var TITIK = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  A.register('lempar-dadu', function (root) {
    var wadah = root.querySelector('[data-meja]'), n = A.seg(root, 'jumlah', lempar), sisi = root.querySelector('[data-sisi]'), ket = root.querySelector('[data-ket]'), riw = [];
    function dadu(v, s) { if (s !== 6) return h('span', { class: 'dadu lain', text: String(v), 'aria-label': 'Nilai ' + v }); var d = h('span', { class: 'dadu', role: 'img', 'aria-label': 'Dadu ' + v }); for (var i = 1; i <= 9; i++) d.appendChild(h('i', { class: TITIK[v].indexOf(i) >= 0 ? 'on' : '' })); return d; }
    function lempar() {
      var s = +sisi.value, k = +n.value, i = 0, akhir = []; for (var j = 0; j < k; j++) akhir.push(1 + A.acak(s));
      function gambar(a) { wadah.textContent = ''; a.forEach(function (v) { wadah.appendChild(dadu(v, s)); }); }
      (function tik() { if (i++ < 9 && !TENANG) { gambar(akhir.map(function () { return 1 + A.acak(s); })); bunyi(240 + i * 20, 0.03, 0.06); setTimeout(tik, 45 + i * 7); } else { gambar(akhir); var t = akhir.reduce(function (x, y) { return x + y; }, 0); ket.textContent = k > 1 ? 'Jumlah ' + t + ' (' + akhir.join(' + ') + ')' : 'Hasil ' + t; riw.unshift(t); root.querySelector('[data-riwayat]').textContent = 'Riwayat: ' + riw.slice(0, 20).join(', '); } })();
    }
    root.querySelector('[data-lempar]').addEventListener('click', lempar); sisi.addEventListener('change', lempar); wadah.addEventListener('click', lempar); lempar();
  });
  A.register('lempar-koin', function (root) {
    var koin = root.querySelector('[data-koin]'), ket = root.querySelector('[data-ket]'), hit = { angka: 0, gambar: 0 }, putar = 0, jalan = false, tb = root.querySelector('[data-lempar]');
    function tulis() { var t = hit.angka + hit.gambar; root.querySelector('[data-angka]').textContent = hit.angka + (t ? ' (' + A.num(hit.angka / t * 100, 1) + '%)' : ''); root.querySelector('[data-gambar]').textContent = hit.gambar + (t ? ' (' + A.num(hit.gambar / t * 100, 1) + '%)' : ''); }
    function lempar() { if (jalan) return; jalan = true; tb.disabled = true; var g = A.acak(2), s = putar % 2; putar += 8 + (((g - s) % 2) + 2) % 2; koin.style.transform = 'rotateX(' + putar * 180 + 'deg)'; bunyi(1200, 0.12, 0.08); setTimeout(function () { hit[g ? 'gambar' : 'angka']++; ket.textContent = g ? 'Gambar' : 'Angka'; tulis(); jalan = false; tb.disabled = false; bunyi(700, 0.1, 0.08); }, TENANG ? 50 : 1000); }
    tb.addEventListener('click', lempar); koin.parentNode.addEventListener('click', lempar);
    root.querySelector('[data-seratus]').addEventListener('click', function () { for (var i = 0; i < 100; i++) hit[A.acak(2) ? 'gambar' : 'angka']++; ket.textContent = '100 lemparan ditambahkan'; tulis(); });
    root.querySelector('[data-nol]').addEventListener('click', function () { hit = { angka: 0, gambar: 0 }; ket.textContent = 'Siap dilempar'; tulis(); });
    tulis();
  });

  A.register('papan-skor', function (root) {
    var S = ambil('skor', { n: ['Tim A', 'Tim B'], s: [0, 0], g: [0, 0], w: 0 }), jejak = [], jalan = 0, jam = root.querySelector('[data-jam]'), papan = root.querySelector('[data-panggung]');
    function el(k, i) { return root.querySelector('[data-' + k + '="' + i + '"]'); }
    function tulis() { [0, 1].forEach(function (i) { if (document.activeElement !== el('nama', i)) el('nama', i).value = S.n[i]; el('skor', i).textContent = S.s[i]; el('set', i).textContent = S.g[i]; }); var d = Math.floor((S.w + (jalan ? Date.now() - jalan : 0)) / 1000); jam.textContent = ('0' + Math.floor(d / 60)).slice(-2) + ':' + ('0' + d % 60).slice(-2); }
    function ubah(fn) { jejak.push(JSON.stringify([S.s, S.g, S.n])); if (jejak.length > 60) jejak.shift(); fn(); simpan('skor', S); tulis(); }
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-aksi]'); if (!t) return; var a = t.dataset.aksi.split(':'), i = +a[1];
      if (a[0] === 'tambah') { ubah(function () { S.s[i] += +(a[2] || 1); }); bunyi(660, 0.08, 0.06); }
      if (a[0] === 'kurang') ubah(function () { S.s[i] = Math.max(0, S.s[i] - 1); });
      if (a[0] === 'set') ubah(function () { S.g[i]++; S.s = [0, 0]; });
      if (a[0] === 'urung' && jejak.length) { var j = JSON.parse(jejak.pop()); S.s = j[0]; S.g = j[1]; S.n = j[2]; simpan('skor', S); tulis(); }
      if (a[0] === 'tukar') ubah(function () { S.s.reverse(); S.g.reverse(); S.n.reverse(); });
      if (a[0] === 'nol') { ubah(function () { S.s = [0, 0]; S.g = [0, 0]; }); S.w = 0; jalan = 0; tulis(); root.querySelector('[data-aksi="waktu"]').textContent = 'Mulai waktu'; }
      if (a[0] === 'waktu') { if (jalan) { S.w += Date.now() - jalan; jalan = 0; t.textContent = 'Lanjutkan waktu'; simpan('skor', S); } else { jalan = Date.now(); t.textContent = 'Jeda waktu'; } }
      if (a[0] === 'penuh') A.layarPenuh(papan);
    });
    [0, 1].forEach(function (i) { el('nama', i).addEventListener('input', function () { S.n[i] = this.value; simpan('skor', S); }); });
    setInterval(function () { if (jalan) tulis(); }, 500); tulis();
  });

  A.register('tasbih-digital', function (root) {
    var S = ambil('tasbih', { n: 0, t: 33, total: 0, d: 0 }), angka = root.querySelector('[data-angka]'), tekan = root.querySelector('[data-tekan]'), target = A.seg(root, 'target', function (v) { S.t = +v; tulis(); }), getar = root.querySelector('[data-getar]'), suara = root.querySelector('[data-suara]'), bacaan = root.querySelector('[data-bacaan]');
    if (S.d) bacaan.value = String(S.d); if ([33, 34, 99, 100, 0].indexOf(S.t) >= 0) target.set(String(S.t));
    function tulis() { angka.textContent = S.n; root.querySelector('[data-putaran]').textContent = (S.t ? 'Putaran ke-' + (Math.floor(S.n / S.t) + 1) + ', ' + (S.n % S.t) + ' dari ' + S.t + '. ' : '') + 'Total semua ' + A.num(S.total) + '.'; tekan.style.setProperty('--isi', S.t ? (S.n % S.t) / S.t : 0); var o = bacaan.selectedOptions[0]; root.querySelector('[data-tampil=arab]').textContent = o.dataset.arab || ''; root.querySelector('[data-tampil=arti]').textContent = o.dataset.arti || ''; simpan('tasbih', S); }
    function hitung() { S.n++; S.total++; var penuh = S.t && S.n % S.t === 0; if (getar.checked && navigator.vibrate) navigator.vibrate(penuh ? [120, 60, 120] : 25); if (suara.checked) bunyi(penuh ? 880 : 520, penuh ? 0.3 : 0.05, 0.08); tulis(); }
    tekan.addEventListener('click', hitung); bacaan.addEventListener('change', function () { S.d = +bacaan.value; S.n = 0; tulis(); });
    document.addEventListener('keydown', function (e) { if ((e.code === 'Space' || e.key === 'Enter') && !/INPUT|SELECT|BUTTON|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); hitung(); } });
    root.addEventListener('click', function (e) { if (e.target.closest('[data-kurang]') && S.n > 0) { S.n--; S.total--; tulis(); } if (e.target.closest('[data-nol]')) { S.n = 0; tulis(); } if (e.target.closest('[data-nolsemua]')) { S.n = 0; S.total = 0; tulis(); } });
    tulis();
  });
})();

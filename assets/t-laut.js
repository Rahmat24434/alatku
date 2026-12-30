/* Alatku: Laut Terdalam. Menyelam dari permukaan sampai dasar Palung Mariana dengan menggulir. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, U = A.LAUT = {};
  U.DASAR = 10935;
  U.ZONA = [[0, 'Zona terang', 'Cahaya matahari masih cukup untuk tumbuhan laut.'], [200, 'Zona remang', 'Cahaya tinggal sedikit. Tumbuhan tidak bisa hidup lagi di sini.'], [1000, 'Zona tengah malam', 'Cahaya matahari tidak pernah sampai. Satu-satunya cahaya berasal dari hewannya sendiri.'], [4000, 'Zona jurang', 'Gelap total, suhu mendekati beku, dan makanan jatuh dari atas sedikit demi sedikit.'], [6000, 'Zona palung', 'Hanya ada di celah tempat lempeng bumi menyusup. Luasnya sangat kecil dibanding lautan.']];
  // d kedalaman, j judul, t penjelasan, g gambar, w lebar gambar dalam titik, k = penanda kecil
  U.TITIK = [
    { d: 10, j: 'Ikan badut', t: 'Tinggal di antara tentakel anemon yang menyengat ikan lain. Biasanya tidak lebih dalam dari 15 meter.', g: 'badut', g2: 'anemon', w: 170 },
    { d: 28, j: 'Taman karang', t: 'Karang pembangun terumbu butuh cahaya, jadi kebanyakan tumbuh di kedalaman kurang dari 50 meter. Penyu hijau sering terlihat di sekitarnya, termasuk di Kepulauan Derawan, Kalimantan Timur.', g: 'penyu', g2: 'karang', w: 250 },
    { d: 46, j: 'Rata-rata Laut Jawa', t: 'Laut Jawa rata-rata hanya sedalam ini, sekitar 46 meter. Penyelam wisata umumnya dibatasi sampai 40 meter.', g: 'selam', w: 270 },
    { d: 100, k: 1, j: 'Tekanan sebelas kali lipat', t: 'Setiap turun 10 meter, tekanan bertambah kira-kira satu kali tekanan udara di permukaan.' },
    { d: 132, k: 1, j: 'Setinggi Monas', t: 'Monas yang tingginya 132 meter akan tenggelam seluruhnya di sini.' },
    { d: 144, j: 'Raja laut', t: 'Ikan purba yang pernah dikira punah bersama dinosaurus. Pada Oktober 2024 penyelam memotretnya hidup-hidup di Maluku Utara, tepat di kedalaman ini.', g: 'raja', w: 320 },
    { d: 214, j: 'Rekor resmi selam bebas', t: 'Dengan satu tarikan napas dan bantuan pemberat, Herbert Nitsch dari Austria turun sampai 214 meter pada 2007.', g: 'bebas', w: 120 },
    { d: 332, j: 'Rekor selam dengan tabung', t: 'Ahmed Gabr dari Mesir mencapai 332 meter pada 2014. Turunnya sekitar 15 menit, naiknya lebih dari 13 jam supaya tubuhnya selamat.', g: 'selam', w: 280 },
    { d: 450, j: 'Ikan lentera', t: 'Siang hari bersembunyi di kegelapan, malam hari naik mencari makan. Perjalanan naik turun setiap malam ini adalah perpindahan hewan terbesar di Bumi.', g: 'lentera', w: 290 },
    { d: 564, j: 'Penguin kaisar', t: 'Burung yang menyelam paling dalam. Yang tercatat mencapai 564 meter.', g: 'penguin', w: 240 },
    { d: 630, j: 'Cumi-cumi raksasa', t: 'Panjangnya bisa lebih dari 10 meter dengan mata sebesar piring makan. Baru berhasil direkam di habitat aslinya pada 2012, di sekitar kedalaman ini.', g: 'cumi', w: 440 },
    { d: 828, k: 1, j: 'Setinggi Burj Khalifa', t: 'Gedung tertinggi di dunia, 828 meter, akan hilang seluruhnya dari pandangan.' },
    { d: 1100, j: 'Ikan pemancing', t: 'Betinanya memancing mangsa dengan umpan bercahaya di atas kepala. Cahaya itu dibuat bakteri yang hidup di dalamnya.', g: 'pancing', w: 250 },
    { d: 1200, j: 'Penyu belimbing', t: 'Penyu terbesar ini mampu menyelam sampai sekitar 1.200 meter. Salah satu tempat bertelurnya yang terpenting ada di pesisir Papua Barat Daya.', g: 'belimbing', w: 300 },
    { d: 1500, j: 'Ubur-ubur atolla', t: 'Saat diserang, ia menyalakan cahaya biru yang berputar seperti alarm supaya pemangsa yang lebih besar datang dan mengusir penyerangnya.', g: 'atolla', w: 190 },
    { d: 1928, j: 'Hiu paus', t: 'Ikan terbesar di dunia. Biasanya makan plankton di permukaan, seperti di Teluk Cenderawasih, tetapi pernah tercatat menyelam sampai 1.928 meter.', g: 'hiupaus', w: 520 },
    { d: 2250, j: 'Paus sperma', t: 'Turun sejauh ini untuk memburu cumi-cumi, sambil mencari mangsa dengan bunyi klik di tengah gelap.', g: 'sperma', w: 540 },
    { d: 2388, j: 'Gajah laut selatan', t: 'Anjing laut terbesar. Rekornya 2.388 meter.', g: 'gajah', w: 300 },
    { d: 2500, j: 'Cerobong air panas', t: 'Ditemukan pada 1977 dekat Kepulauan Galapagos. Airnya bisa lebih dari 350 derajat, dan makhluk di sekitarnya hidup dari zat kimia, bukan dari cahaya matahari.', g: 'cerobong', w: 330 },
    { d: 2992, j: 'Paus paruh Cuvier', t: 'Pemegang rekor menyelam di antara semua mamalia: 2.992 meter. Pernah pula tercatat menahan napas 3 jam 42 menit.', g: 'paruh', w: 420 },
    { d: 3682, k: 1, j: 'Kedalaman rata-rata lautan', t: 'Seluruh laut di dunia rata-rata sedalam 3.682 meter, hampir sama dengan tinggi Gunung Semeru, 3.676 meter.' },
    { d: 3800, j: 'Bangkai Titanic', t: 'Kapal yang tenggelam pada 1912 ini baru ditemukan pada 1985. Besinya perlahan dimakan bakteri.', g: 'titanic', w: 560 },
    { d: 4884, k: 1, j: 'Setinggi Puncak Jaya', t: 'Gunung tertinggi di Indonesia, 4.884 meter di Papua, kalau dibalik baru sampai di sini.' },
    { d: 5000, j: 'Babi laut', t: 'Bukan babi, melainkan teripang. Ia berjalan di dasar laut dengan kaki berisi air dan memakan sisa-sisa yang jatuh dari atas.', g: 'babi', w: 230 },
    { d: 6957, j: 'Gurita dumbo', t: 'Gurita terdalam yang pernah direkam, di Palung Jawa di selatan Indonesia. Siripnya mirip telinga lebar.', g: 'dumbo', w: 230 },
    { d: 7192, k: 1, j: 'Dasar Palung Jawa', t: 'Titik terdalam Samudra Hindia. Di Laut Banda, cekungan Weber juga sedalam sekitar 7,2 kilometer.' },
    { d: 8336, j: 'Ikan siput', t: 'Ikan terdalam yang pernah direkam, di palung dekat Jepang pada 2022. Lebih dalam dari ini, diperkirakan tidak ada ikan yang sanggup hidup.', g: 'siput', w: 300 },
    { d: 8849, k: 1, j: 'Setinggi Gunung Everest', t: 'Kalau Everest diletakkan di dasar Palung Mariana, puncaknya masih terendam lebih dari 2.000 meter.' },
    { d: 9800, j: 'Amfipoda', t: 'Kerabat udang yang hidup sampai dasar palung terdalam. Peneliti menemukan serat plastik di dalam perutnya, bahkan di Palung Mariana.', g: 'amfi', w: 210 },
    { d: 10500, k: 1, j: 'Setinggi pesawat terbang', t: 'Pesawat penumpang biasanya melintas kira-kira setinggi ini di atas kepalamu.' },
  ];
  // letak dalam titik: dekat permukaan dibuat lebih renggang supaya tidak bertumpuk
  var SK = [[0, 0], [60, 1560], [200, 4080], [1000, 12080], [U.DASAR, 12080 + (U.DASAR - 1000) * 4]]; function petakan(v, a, b) { for (var i = 1; i < SK.length - 1 && v > SK[i][a]; i++); var p = SK[i - 1], q = SK[i]; return p[b] + (v - p[a]) / (q[a] - p[a]) * (q[b] - p[b]); }
  U.y = function (d) { return petakan(d, 0, 1); };
  U.d = function (y) { return y <= 0 ? 0 : Math.min(U.DASAR, petakan(y, 1, 0)); };
  U.tekanan = function (d) { var b = d * (1.0065 + 2.37e-6 * d) / 10.1325, v = 1 + b; return v < 20 ? Math.round(v * 10) / 10 : v < 200 ? Math.round(v) : Math.round(v / 10) * 10; };
  function sela(T, x) { for (var i = 1; i < T.length; i++) if (x <= T[i][0]) { var a = T[i - 1], b = T[i], u = (x - a[0]) / (b[0] - a[0]); return [a, b, u]; } return [T[T.length - 1], T[T.length - 1], 0]; }
  var SUHU = [[0, 29], [50, 28], [100, 25], [200, 15], [500, 8], [1000, 4.5], [2000, 2.5], [4000, 1.6], [7000, 1.9], [11000, 2.5]], WARNA = [[0, [72, 187, 219]], [12, [42, 157, 204]], [45, [20, 118, 174]], [110, [12, 82, 138]], [200, [8, 58, 105]], [400, [6, 39, 74]], [700, [4, 25, 50]], [1000, [3, 16, 34]], [2000, [3, 11, 25]], [4000, [2, 7, 18]], [11000, [1, 4, 11]]];
  U.suhu = function (d) { var s = sela(SUHU, d); return s[0][1] + (s[1][1] - s[0][1]) * s[2]; };
  U.warna = function (d) { var s = sela(WARNA, d); return s[0][1].map(function (v, i) { return Math.round(v + (s[1][1][i] - v) * s[2]); }); };
  U.zona = function (d) { var z = U.ZONA[0]; U.ZONA.forEach(function (x) { if (d >= x[0]) z = x; }); return z; };
  U.cahaya = function (d) { return d < 1 ? 'Terang' : d < 60 ? 'Kebiruan' : d < 200 ? 'Redup' : d < 1000 ? 'Remang' : 'Gelap total'; };
  if (!A.register) return;
  var h = A.h, M = A.main, G = A.LAUTG;

  A.register('laut-terdalam', function (root) {
    var q = function (s, r) { return (r || root).querySelector(s); }, D = M.muat('laut', {}), kurang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function ang(n, d) { return A.num(n, d); }
    function rekor() { var r = D.dalam || 0; q('[data-rekor]').textContent = r >= U.DASAR ? 'Kamu sudah pernah sampai di dasar.' : r > 0 ? 'Penyelaman terdalammu ' + ang(r) + ' meter.' : ''; }

    function menyelam(mulaiDi) {
      var jalan = false, laju = D.laju || 320, dalam = 0, paling = 0, L = M.layar({ nama: 'Laut Terdalam', kelas: 'lt-layar', kiri: [h('b', { class: 'lt-nm', text: 'Laut Terdalam' })], ukur: function () { ukur(); }, tutup: function () { berhentiSuara(); if (paling > (D.dalam || 0)) { D.dalam = Math.round(paling); M.simpan('laut', D); } rekor(); }, tekan: function (e) { if (e.key === ' ' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'SELECT') { e.preventDefault(); atur(!jalan); } } });
      var E = h('div', { class: 'lt-w' }), c = h('canvas', { 'aria-hidden': 'true' }), S = h('div', { class: 'lt-s', tabindex: '0', role: 'region', 'aria-label': 'Laut dari permukaan sampai dasar, gulir ke bawah untuk menyelam' }), I = h('div', { class: 'lt-i' }), H = h('div', { class: 'lt-h', 'aria-hidden': 'true', html: '<b><span data-d>0</span> <small>meter</small></b><span data-z></span>' }), K = h('div', { class: 'lt-k' }), V = h('div', { class: 'lt-v', 'aria-hidden': 'true' }), B = h('dl', { class: 'lt-b', html: '<div><dt>Tekanan</dt><dd data-t></dd></div><div><dt>Suhu</dt><dd data-u></dd></div><div><dt>Cahaya</dt><dd data-c></dd></div>' });
      var bJ = h('button', { type: 'button', class: 'utama', text: 'Menyelam otomatis' }), sL = h('select', { 'aria-label': 'Kecepatan menyelam' }, [['170', 'Pelan'], ['320', 'Sedang'], ['700', 'Cepat']].map(function (o) { return h('option', { value: o[0], text: o[1] }); })), bN = h('button', { type: 'button', text: 'Ke permukaan' }); sL.value = String(laju); K.appendChild(bJ); K.appendChild(sL); K.appendChild(bN);
      [c, S, H, V, B, K].forEach(function (e) { E.appendChild(e); }); S.appendChild(I); L.isi.appendChild(E);
      // isi laut
      var atas = h('div', { class: 'lt-atas', html: '<div class="lt-mh"></div><div class="lt-pr">' + G.perahu + '</div><h2>Siap menyelam?</h2><p>Gulir ke bawah, atau tekan <b>Menyelam otomatis</b>. Dasarnya masih ' + ang(U.DASAR) + ' meter lagi.</p>' }); I.appendChild(atas); var muka = h('div', { class: 'lt-air' }); I.appendChild(muka);
      U.ZONA.forEach(function (z, i) { if (!i) return; var e = h('section', { class: 'lt-z', style: '--y:' + (U.y(z[0]) - 118) + 'px' }, [h('h3', { text: z[1] }), h('p', { text: 'Mulai ' + ang(z[0]) + ' meter. ' + z[2] })]); I.appendChild(e); });
      var kiri = false; U.TITIK.forEach(function (t) { if (!t.k) kiri = !kiri; var e = h('section', { class: 'lt-t' + (t.k ? ' kecil' : kiri ? ' kiri' : ' kanan'), style: '--y:' + U.y(t.d) + 'px', 'data-t': t.d }, [t.g ? h('div', { class: 'lt-g g-' + t.g, style: '--w:' + t.w + 'px', html: '<div class="ayun">' + G[t.g] + '</div>' + (t.g2 ? '<div class="lt-g2">' + G[t.g2] + '</div>' : '') }) : null, h('div', { class: 'lt-x' }, [h('span', { text: ang(t.d) + ' m' }), h('h3', { text: t.j }), h('p', { text: t.t })])]); I.appendChild(e); });
      var dasar = h('section', { class: 'lt-dasar', style: '--y:' + U.y(U.DASAR) + 'px' }, [h('div', { class: 'lt-g', style: '--w:300px', html: G.trieste }), h('div', { class: 'lt-x' }, [h('span', { text: ang(U.DASAR) + ' m' }), h('h3', { text: 'Dasar Palung Mariana' }), h('p', { text: 'Titik terdalam di Bumi, namanya Challenger Deep. Jacques Piccard dan Don Walsh menjadi manusia pertama yang sampai di sini pada 1960 dengan kapal selam Trieste. Tekanannya lebih dari seribu kali tekanan di permukaan, dan airnya sekitar 2,5 derajat.' }), h('div', { class: 'actions' }, [h('button', { type: 'button', class: 'btn btn-primary', text: 'Bagikan', onclick: bagi }), h('button', { type: 'button', class: 'btn btn-ghost', text: 'Naik ke permukaan', onclick: naik })])])]); I.appendChild(dasar);
      function bagi() { var u = location.origin + '/laut', t = 'Aku baru saja menyelam sampai dasar Palung Mariana, ' + ang(U.DASAR) + ' meter.'; if (navigator.share) navigator.share({ title: 'Laut Terdalam', text: t, url: u }).catch(function () {}); else A.copy(t + ' ' + u); }
      // alat ukur di tepi: garis zona dan titik, bisa diketuk untuk melompat
      var peka = h('div', { class: 'lt-vb' }); V.appendChild(peka); U.ZONA.forEach(function (z) { peka.appendChild(h('i', { style: 'top:' + (z[0] / U.DASAR * 100) + '%' })); }); var jarum = h('b'); peka.appendChild(jarum); V.addEventListener('click', function (e) { var r = peka.getBoundingClientRect(), u = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)); lompat(U.y(u * U.DASAR)); });

      var W = 0, T = 0, dpr = Math.min(1.5, window.devicePixelRatio || 1), x = c.getContext('2d'), langit = 0, P = [], i; for (i = 0; i < 110; i++) P.push([Math.random(), Math.random() * 4000, 0.25 + Math.random() * 0.75, Math.random() * 6.3]);
      function ukur() { W = E.clientWidth; T = E.clientHeight; c.width = Math.round(W * dpr); c.height = Math.round(T * dpr); var d = dalam; langit = Math.round(T * 0.86); I.style.setProperty('--langit', langit + 'px'); I.style.height = langit + U.y(U.DASAR) + Math.max(Math.ceil(T / 2), dasar.offsetHeight - 152) + 'px'; S.scrollTop = posisi(d); }
      function posisi(d) { return d <= 0 ? 0 : d >= U.DASAR ? I.offsetHeight - T : langit + U.y(d) - T / 2; }
      function lompat(y) { S.scrollTo({ top: Math.max(0, langit + y - T / 2), behavior: 'auto' }); }
      function naik() { atur(false); S.scrollTo({ top: 0, behavior: 'auto' }); S.focus({ preventScroll: true }); }
      function atur(v) { jalan = v; sisaGulir = 0; bJ.textContent = v ? 'Berhenti' : 'Menyelam otomatis'; bJ.setAttribute('aria-pressed', v); if (v) mulaiSuara(); }
      bJ.addEventListener('click', function () { atur(!jalan); }); bN.addEventListener('click', naik); sL.addEventListener('change', function () { laju = +sL.value; D.laju = laju; M.simpan('laut', D); }); S.addEventListener('wheel', function () { if (jalan) atur(false); }, { passive: true }); S.addEventListener('touchmove', function () { if (jalan) atur(false); }, { passive: true }); S.addEventListener('pointerdown', mulaiSuara, { once: true });
      var letak = U.TITIK.filter(function (t) { return !t.k; }).map(function (t) { return U.y(t.d); }).concat(U.TITIK.filter(function (t) { return t.k; }).map(function (t) { return U.y(t.d); }), U.ZONA.slice(1).map(function (z) { return U.y(z[0]) - 118; })).sort(function (a, b) { return a - b; });
      function dekat(y) { var m = 1e9; for (var k = 0; k < letak.length; k++) { var j = Math.abs(letak[k] - y); if (j < m) m = j; else if (letak[k] > y + m) break; } return m; }
      // hewan hanya bergerak saat terlihat
      var lihat = window.IntersectionObserver ? new IntersectionObserver(function (l) { l.forEach(function (e) { e.target.classList.toggle('hidup', e.isIntersecting); }); }, { root: S, rootMargin: '80px' }) : null; if (lihat) A.$$('.lt-t', I).forEach(function (e) { lihat.observe(e); });

      // ---------- latar ----------
      function rgb(a, k) { return 'rgb(' + a.map(function (v) { return Math.round(v * (k || 1)); }).join(',') + ')'; }
      function gambar(t) {
        var y0 = S.scrollTop - langit, g, k; x.setTransform(dpr, 0, 0, dpr, 0, 0); g = x.createLinearGradient(0, 0, 0, T); for (k = 0; k <= 4; k++) { var yy = y0 + T * k / 4; g.addColorStop(k / 4, rgb(U.warna(U.d(yy)))); } x.fillStyle = g; x.fillRect(0, 0, W, T); if (y0 < 0) { g = x.createLinearGradient(0, -y0 - langit, 0, -y0); g.addColorStop(0, '#8fd0ea'); g.addColorStop(0.75, '#d8f0f3'); g.addColorStop(1, '#fbeccb'); x.fillStyle = g; x.fillRect(0, 0, W, -y0); }
        // berkas cahaya
        var kd = U.d(y0 + T / 2), al = Math.max(0, 1 - kd / 120); if (al > 0) { x.save(); x.beginPath(); x.rect(0, Math.max(0, -y0), W, T); x.clip(); for (k = 0; k < 6; k++) { var bx = W * (0.08 + k * 0.18) + Math.sin(t / 3400 + k * 2) * 34, lb = 26 + (k * 37) % 50; g = x.createLinearGradient(0, -y0, 0, -y0 + 1700); g.addColorStop(0, 'rgba(255,255,255,' + 0.17 * al + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(bx, -y0); x.lineTo(bx + lb, -y0); x.lineTo(bx + lb * 3.4 + 200, -y0 + 1700); x.lineTo(bx + 90, -y0 + 1700); x.fill(); } x.restore(); }
        // sorot lampu di tempat gelap
        if (kd > 500) { g = x.createRadialGradient(W / 2, T / 2, 0, W / 2, T / 2, Math.max(W, T) * 0.62); var la = Math.min(1, (kd - 500) / 700); g.addColorStop(0, 'rgba(92,140,190,' + 0.24 * la + ')'); g.addColorStop(1, 'rgba(92,140,190,0)'); x.fillStyle = g; x.fillRect(0, 0, W, T); }
        // gelembung di dekat permukaan, butiran di tempat dalam
        var gl = Math.max(0, 1 - kd / 70); for (k = 0; k < P.length; k++) { var q2 = P[k], z = q2[2], py = q2[1] - y0 * z * 0.7 + (gl > 0.4 ? -t * 0.045 * z : t * 0.012 * z); py = ((py % (T + 40)) + T + 40) % (T + 40) - 20; if (py < -y0) continue; var px = q2[0] * W + Math.sin(t / 1600 + q2[3]) * 9 * z; if (gl > 0.4) { if (k > 46) continue; x.strokeStyle = 'rgba(255,255,255,' + 0.42 * z + ')'; x.lineWidth = 1.3; x.beginPath(); x.arc(px, py, 2 + z * 5, 0, 7); x.stroke(); } else { x.fillStyle = 'rgba(214,232,244,' + (0.16 + 0.34 * z) + ')'; x.beginPath(); x.arc(px, py, 0.7 + z * 1.5, 0, 7); x.fill(); } }
        // kilau hewan bercahaya
        if (kd > 300 && kd < 7000) for (k = 0; k < 7; k++) { var f = (t / 2600 + k * 0.37) % 1, s2 = Math.floor(t / 2600 + k * 0.37) * 7.13 + k * 3.7, ax = (Math.sin(s2 * 12.9) * 0.5 + 0.5) * W, ay = (Math.sin(s2 * 78.2) * 0.5 + 0.5) * T, a2 = Math.sin(f * Math.PI) * 0.75; g = x.createRadialGradient(ax, ay, 0, ax, ay, 15); g.addColorStop(0, 'rgba(150,245,255,' + a2 + ')'); g.addColorStop(1, 'rgba(90,220,255,0)'); x.fillStyle = g; x.fillRect(ax - 15, ay - 15, 30, 30); }
        // garis ukur tiap 10, 50, atau 100 meter
        var lg = kd < 200 ? 10 : kd < 1000 ? 50 : 100, a1 = Math.floor(U.d(y0) / lg) * lg, a9 = U.d(y0 + T); x.font = '500 13px "Spline Sans Mono",monospace'; x.textBaseline = 'middle'; for (k = Math.max(lg, a1); k <= a9 && k <= U.DASAR; k += lg) { var gy = U.y(k) - y0, besar = k % (lg * 5) === 0; x.fillStyle = 'rgba(255,255,255,' + (besar ? 0.75 : 0.35) + ')'; x.fillRect(0, gy, besar ? 20 : 10, 1.4); if (besar) x.fillText(ang(k), 26, gy); }
      }

      // ---------- suara laut ----------
      var ac = null, nyala = null, sr = 0; function mulaiSuara() { if (ac || L.selesai()) return; try { ac = new (window.AudioContext || window.webkitAudioContext)(); var n = ac.sampleRate * 4, bf = ac.createBuffer(1, n, ac.sampleRate), d = bf.getChannelData(0), v = 0, k; for (k = 0; k < n; k++) { v = (v + (Math.random() * 2 - 1) * 0.02) / 1.02; d[k] = v * 3.2; } for (k = 0; k < 4000; k++) d[k] = d[k] * k / 4000 + d[n - 4000 + k] * (1 - k / 4000); var s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = bf; s.loop = true; s.loopEnd = 4 - 4000 / ac.sampleRate; f.type = 'lowpass'; f.frequency.value = 900; nyala = ac.createGain(); nyala.gain.value = 0; s.connect(f).connect(nyala).connect(ac.destination); s.start(); nyala.saring = f; } catch (e) { ac = null; } }
      function berhentiSuara() { if (ac) { ac.close().catch(function () {}); ac = null; } }

      // ---------- putaran ----------
      var eD = q('[data-d]', H), eZ = q('[data-z]', H), eT = q('[data-t]', B), eU = q('[data-u]', B), eC = q('[data-c]', B), lalu = performance.now(), sisaGulir = 0, akhir = -1;
      ukur(); if (mulaiDi) { dalam = mulaiDi; S.scrollTop = posisi(mulaiDi); }
      (function f(t) {
        if (L.selesai()) return; var dt = Math.min(0.1, Math.max(0, (t - lalu) / 1000)); lalu = t; if (jalan) { var y = S.scrollTop - langit + T / 2, j = dekat(y), v = laju * (j < 90 ? 0.3 : j < 260 ? 0.3 + (j - 90) / 170 * 0.7 : Math.min(2.6, 1 + (j - 260) / 500)); sisaGulir += v * dt; var n = Math.floor(sisaGulir); if (n) { sisaGulir -= n; S.scrollTop += n; } if (S.scrollTop + T >= S.scrollHeight - 2) atur(false); }
        dalam = U.d(S.scrollTop - langit + T / 2); if (S.scrollTop < 6) dalam = 0; E.classList.toggle('gelap', S.scrollTop > langit - 50); if (dalam > paling) paling = dalam; gambar(t); var r = Math.round(dalam); if (r !== akhir) { akhir = r; eD.textContent = ang(r); eZ.textContent = r ? U.zona(r)[1] : 'Permukaan'; eT.textContent = r < 1 ? '1 atm' : ang(U.tekanan(r), 1) + ' atm'; eU.textContent = ang(U.suhu(r), r > 900 ? 1 : 0) + ' °C'; eC.textContent = U.cahaya(r); jarum.style.top = Math.min(100, dalam / U.DASAR * 100) + '%';  }
        if (nyala && t - sr > 400) { sr = t; var bs = M.muat('bisu', false), ds = Math.min(1, dalam / 1200); nyala.gain.setTargetAtTime(bs || (dalam < 0.5 && !jalan) ? 0 : 0.5, ac.currentTime, 0.4); nyala.saring.frequency.setTargetAtTime(900 - 760 * ds, ac.currentTime, 0.5); } requestAnimationFrame(f);
      })(lalu);
      S.focus({ preventScroll: true }); U.uji = { S: S, ke: function (d) { S.scrollTop = posisi(d); }, dalam: function () { return dalam; }, atur: atur, L: L };
    }
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-menyelam]'); if (b) menyelam(+b.dataset.menyelam || 0); }); rekor(); if (kurang) root.classList.add('lt-tenang');
  });
})(typeof window !== 'undefined' ? window : globalThis);

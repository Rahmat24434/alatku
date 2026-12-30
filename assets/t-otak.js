/* Alatku: Tes Otak. Tujuh permainan pendek untuk mengukur reaksi, ingatan, dan ketelitian. Semua hasil disimpan di perangkat. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, O = A.OTAK = {};
  // id, nama, satuan, makin kecil makin baik, [nilai skala 0, nilai skala 100]
  O.TES = [
    { id: 'reaksi', n: 'Reaksi', s: 'milidetik', kecil: true, sk: [520, 180], lama: 'sekitar 30 detik', apa: 'Ketuk secepatnya begitu layar menjadi hijau.', arti: 'Rata-rata dari lima ketukan. Layar dan tetikus ikut menambah beberapa milidetik, jadi bandingkan hanya dengan hasilmu di perangkat yang sama.' },
    { id: 'urutan', n: 'Urutan Kotak', s: 'langkah', sk: [0, 14], lama: 'sekitar 1 menit', apa: 'Ikuti urutan kotak yang menyala. Tiap berhasil, urutannya bertambah satu.', arti: 'Urutan terpanjang yang kamu ulangi dengan benar.' },
    { id: 'angka', n: 'Ingat Angka', s: 'angka', sk: [2, 12], lama: 'sekitar 2 menit', apa: 'Hafalkan sederet angka, lalu ketik kembali. Ada dua kesempatan di tiap panjang.', arti: 'Deret terpanjang yang kamu ketik dengan benar. Psikolog George Miller menulis pada 1956 bahwa kebanyakan orang dewasa mampu sekitar tujuh.' },
    { id: 'kotak', n: 'Ingat Letak', s: 'tingkat', sk: [0, 14], lama: 'sekitar 2 menit', apa: 'Beberapa kotak menyala sebentar. Tunjuk lagi letaknya.', arti: 'Tingkat tertinggi yang selesai. Tiap tingkat menambah satu kotak.' },
    { id: 'sembunyi', n: 'Angka Sembunyi', s: 'angka', sk: [3, 14], lama: 'sekitar 2 menit', apa: 'Ketuk angka dari yang terkecil. Setelah angka 1 diketuk, sisanya ditutup.', arti: 'Jumlah angka terbanyak yang kamu ketuk berurutan tanpa salah.' },
    { id: 'bidik', n: 'Bidik Sasaran', s: 'milidetik per sasaran', kecil: true, sk: [1300, 380], lama: 'sekitar 20 detik', apa: 'Ketuk 25 sasaran yang berpindah-pindah secepat mungkin.', arti: 'Waktu rata-rata untuk satu sasaran. Jari di HP biasanya lebih cepat daripada papan sentuh laptop.' },
    { id: 'kata', n: 'Ingat Kata', s: 'kata', sk: [0, 80], lama: 'sekitar 3 menit', apa: 'Kata muncul satu per satu. Tentukan: baru, atau sudah pernah muncul?', arti: 'Jumlah jawaban benar sebelum tiga kali salah.' },
  ];
  O.cari = function (id) { return O.TES.filter(function (t) { return t.id === id; })[0]; };
  O.skala = function (t, v) { var a = t.sk[0], b = t.sk[1]; return v == null ? 0 : Math.max(0, Math.min(100, (v - a) / (b - a) * 100)); };
  O.terbaik = function (t, l) { return !l || !l.length ? null : l.reduce(function (m, x) { return m == null || (t.kecil ? x[1] < m : x[1] > m) ? x[1] : m; }, null); };
  // ukuran papan dan jumlah kotak untuk tiap tingkat Ingat Letak
  O.papanKotak = function (l) { return { n: l < 3 ? 3 : l < 6 ? 4 : l < 10 ? 5 : l < 16 ? 6 : 7, k: l + 2 }; };
  O.KATA = ('meja kursi lampu jendela pintu lemari cermin bantal selimut ember sapu gelas piring sendok garpu panci wajan kompor korek lilin payung sepatu sandal topi kemeja celana jaket sabuk dompet kacamata jam kalung cincin tas koper sepeda perahu kapal kereta pesawat jembatan terowongan menara gedung pasar warung sekolah masjid kantor stasiun pelabuhan bandara taman kebun sawah ladang hutan gunung bukit lembah sungai danau pantai pulau ombak pasir batu kerikil debu asap awan hujan petir angin kabut pelangi bulan bintang matahari malam pagi siang senja musim ' +
    'padi jagung singkong kedelai kacang bayam kangkung wortel tomat cabai bawang kunyit jahe lengkuas kelapa pisang mangga jeruk apel anggur semangka melon nanas pepaya salak durian rambutan manggis jambu ' +
    'kucing anjing sapi kambing kerbau kuda ayam bebek angsa merpati elang burung gajah harimau singa beruang monyet rusa kelinci tikus ular buaya kadal katak ikan udang kepiting kerang semut lebah kupu nyamuk belalang laba ' +
    'buku pensil kertas pena tinta peta surat amplop perangko koran majalah kamus novel cerita lagu gitar piano gendang suling tarian lukisan patung boneka layang kelereng bola raket jaring gawang pelampung ' +
    'dokter guru petani nelayan pedagang tukang sopir pilot koki penjahit tentara polisi hakim penyanyi pelukis penulis ' +
    'besar kecil tinggi rendah panjang pendek lebar sempit tebal tipis berat ringan cepat lambat panas dingin basah kering terang gelap keras lembut halus kasar manis asin pahit asam gurih harum bersih kotor ramai sepi ' +
    'merah kuning hijau biru ungu putih hitam cokelat jingga abu emas perak besi kayu kaca karet kain benang jarum gunting palu paku gergaji obeng tali rantai kunci gembok roda mesin baterai kabel antena kamera radio telepon').split(' ').filter(function (x, i, a) { return x.length > 2 && a.indexOf(x) === i; });
  if (!A.register) return;
  var h = A.h, M = A.main, ri = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };

  A.register('tes-otak', function (root) {
    var q = function (s) { return root.querySelector(s); }, D = M.muat('otak', {}), papan = q('[data-papan]'), rumah = q('[data-rumah]'), main = q('[data-main]'), hasil = q('[data-hasil]'), jalan = null, semua = null;
    if (!D || typeof D !== 'object' || Array.isArray(D)) D = {};
    function catat(id, v) { (D[id] = D[id] || []).push([Date.now(), v]); if (D[id].length > 60) D[id] = D[id].slice(-60); M.simpan('otak', D); }
    function ang(v) { return v == null ? '–' : A.num(v); }

    // ---------- beranda: kartu tes dan profil ----------
    function kartu() {
      O.TES.forEach(function (t) { var el = q('[data-tes="' + t.id + '"] [data-rekor]'), b = O.terbaik(t, D[t.id]); el.textContent = b == null ? 'Belum dicoba' : 'Rekor ' + ang(b) + (t.s.length < 9 ? ' ' + t.s : t.id === 'bidik' ? ' md per sasaran' : ' md'); el.classList.toggle('ada', b != null); });
      var n = O.TES.filter(function (t) { return D[t.id] && D[t.id].length; }).length; q('[data-profil]').hidden = !n; if (!n) return;
      q('[data-radar]').innerHTML = radar(O.TES.map(function (t) { return O.skala(t, O.terbaik(t, D[t.id])); }), O.TES.map(function (t) { return O.skala(t, D[t.id] && D[t.id].length ? D[t.id][D[t.id].length - 1][1] : null); }));
      q('[data-kelengkapan]').textContent = n === 7 ? 'Ketujuh tes sudah dicoba.' : n + ' dari 7 tes sudah dicoba.';
      var tb = q('[data-tabel]'); tb.textContent = ''; O.TES.forEach(function (t) { var l = D[t.id]; if (!l || !l.length) return; tb.appendChild(h('tr', null, [h('th', { scope: 'row', text: t.n }), h('td', { text: ang(O.terbaik(t, l)) + ' ' + (t.kecil ? 'md' : t.s) }), h('td', { text: ang(l[l.length - 1][1]) }), h('td', { text: l.length + ' kali' })])); });
    }
    function titik(r, i, R) { var a = -Math.PI / 2 + i * 2 * Math.PI / 7; return [150 + Math.cos(a) * R * r, 132 + Math.sin(a) * R * r]; }
    function radar(a, b) {
      var R = 92, o = [], g = function (l) { return l.map(function (v, i) { return titik(0.06 + v / 100 * 0.94, i, R).map(function (x) { return x.toFixed(1); }).join(','); }).join(' '); }; [0.25, 0.5, 0.75, 1].forEach(function (k) { o.push('<polygon points="' + O.TES.map(function (t, i) { return titik(k, i, R).map(function (x) { return x.toFixed(1); }).join(','); }).join(' ') + '" class="r-g"/>'); });
      O.TES.forEach(function (t, i) { var p = titik(1, i, R), l = titik(1.17, i, R), c = Math.cos(-Math.PI / 2 + i * 2 * Math.PI / 7); o.push('<path d="M150 132L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + '" class="r-g"/><text x="' + l[0].toFixed(1) + '" y="' + (l[1] + 4).toFixed(1) + '" text-anchor="' + (Math.abs(c) < 0.2 ? 'middle' : c > 0 ? 'start' : 'end') + '">' + t.n + '</text>'); });
      o.push('<polygon points="' + g(b) + '" class="r-b"/><polygon points="' + g(a) + '" class="r-a"/>'); return '<svg viewBox="-58 0 416 264" role="img" aria-label="Diagram profil tujuh tes">' + o.join('') + '</svg>';
    }

    // ---------- kerangka satu tes ----------
    var pembersih = [];
    function nanti(f, ms) { var id = setTimeout(function () { if (jalan) f(); }, ms); pembersih.push(function () { clearTimeout(id); }); return id; }
    function dengar(el, n, f, o) { el.addEventListener(n, f, o); pembersih.push(function () { el.removeEventListener(n, f, o); }); }
    function berhenti() { jalan = null; pembersih.forEach(function (f) { f(); }); pembersih = []; }
    function pandang(n) { rumah.hidden = n !== 'rumah'; main.hidden = n !== 'main'; hasil.hidden = n !== 'hasil'; }
    function keAtas(el) { var r = el.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight || innerWidth < 760) scrollTo({ top: Math.max(0, scrollY + r.top - 12), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    function kabar(a, b) { q('[data-kiri]').textContent = a || ''; q('[data-kanan]').textContent = b || ''; }
    function mulai(id) { berhenti(); var t = O.cari(id); jalan = id; pandang('main'); q('[data-nama]').textContent = t.n; kabar('', ''); papan.className = 'ot-p p-' + id; papan.textContent = ''; keAtas(main); MAIN[id](t); }
    function bangun(html) { papan.innerHTML = html; }
    function siap(judul, teks, f) { bangun('<div class="ot-tengah"><h3></h3><p></p><button type="button" class="btn btn-primary">Mulai</button></div>'); papan.querySelector('h3').textContent = judul; papan.querySelector('p').textContent = teks; var b = papan.querySelector('button'); b.addEventListener('click', function () { M.bunyi('klik'); f(); }); b.focus({ preventScroll: true }); }
    function nyawa(n) { return 'Kesempatan ' + '●●●'.slice(0, n) + '○○○'.slice(0, 3 - n); }

    // ---------- selesai ----------
    function selesai(v, ket) {
      var t = O.cari(jalan), lama = O.terbaik(t, D[t.id]), baru = v != null && (lama == null || (t.kecil ? v < lama : v > lama)); berhenti(); if (v != null) catat(t.id, v); pandang('hasil');
      q('[data-h-nama]').textContent = t.n; q('[data-h-nilai]').textContent = ang(v); q('[data-h-satuan]').textContent = t.s; q('[data-h-rekor]').textContent = lama == null ? 'Ini catatan pertamamu.' : baru ? 'Rekor baru. Sebelumnya ' + ang(lama) + '.' : v === lama ? 'Sama dengan rekormu.' : 'Rekormu masih ' + ang(lama) + '.'; q('[data-h-ket]').textContent = ket || ''; q('[data-h-arti]').textContent = t.arti; q('[data-h-grafik]').innerHTML = grafik(t, D[t.id] || []);
      var i = O.TES.indexOf(t), b = q('[data-lanjut]'), n; if (semua) { semua = semua.filter(function (x) { return x !== t.id; }); n = semua[0]; } else n = O.TES[(i + 1) % 7].id; b.dataset.id = n || ''; b.textContent = n ? 'Lanjut: ' + O.cari(n).n : 'Lihat profil'; M.bunyi(baru && lama != null ? 'menang' : 'benar'); if (baru && lama != null) M.konfeti(hasil, 2600); keAtas(hasil); b.focus({ preventScroll: true });
    }
    function grafik(t, l) {
      l = l.slice(-20); if (l.length < 2) return ''; var v = l.map(function (x) { return x[1]; }), a = Math.min.apply(null, v), b = Math.max.apply(null, v), W = 320, H = 92, r = b - a || 1, bk = O.terbaik(t, l), p = v.map(function (x, i) { return [10 + i * (W - 20) / (v.length - 1), 14 + (t.kecil ? (x - a) : (b - x)) / r * (H - 34)]; });
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Riwayat ' + l.length + ' percobaan terakhir"><polyline points="' + p.map(function (x) { return x[0].toFixed(1) + ',' + x[1].toFixed(1); }).join(' ') + '"/>' + p.map(function (x, i) { return '<circle cx="' + x[0].toFixed(1) + '" cy="' + x[1].toFixed(1) + '" r="' + (v[i] === bk ? 5 : 3.2) + '"' + (v[i] === bk ? ' class="top"' : '') + '><title>' + A.num(v[i]) + '</title></circle>'; }).join('') + '<text x="10" y="' + (H - 3) + '">' + l.length + ' percobaan terakhir</text><text x="' + (W - 10) + '" y="' + (H - 3) + '" text-anchor="end">makin ke atas makin baik</text></svg>';
    }

    var MAIN = {
      // ---------- 1. reaksi ----------
      reaksi: function () {
        var L = [], ke = 'siap', t0 = 0, tm = 0; bangun('<button type="button" class="ot-reaksi" data-r><b></b><span></span></button>'); var b = papan.firstChild, B = b.firstChild, S = b.lastChild;
        function rata() { return Math.round(L.reduce(function (a, x) { return a + x; }, 0) / L.length); }
        function tampil(k, a, c) { ke = k; b.className = 'ot-reaksi ' + k; B.textContent = a; S.textContent = c; }
        tampil('siap', 'Ketuk untuk mulai', 'Lima kali. Tunggu sampai hijau, baru ketuk.');
        function tunggu() { tampil('tunggu', 'Tunggu hijau', 'Jangan ketuk dulu'); tm = nanti(function () { requestAnimationFrame(function () { if (ke !== 'tunggu') return; tampil('hijau', 'Ketuk!', ''); requestAnimationFrame(function (t) { t0 = t; }); t0 = performance.now(); }); }, 1300 + Math.random() * 2600); }
        function ketuk(e) {
          var s = e.timeStamp && Math.abs(e.timeStamp - performance.now()) < 5000 ? e.timeStamp : performance.now(); if (ke === 'siap' || ke === 'jeda' || ke === 'dini') tunggu();
          else if (ke === 'tunggu') { clearTimeout(tm); M.bunyi('salah'); tampil('dini', 'Terlalu cepat', 'Ketuk untuk mengulang'); }
          else if (ke === 'hijau') { var d = Math.max(1, Math.round(s - t0)); L.push(d); kabar(L.length + ' dari 5', 'Rata-rata ' + rata()); if (L.length === 5) selesai(rata(), 'Tercepat ' + Math.min.apply(null, L) + ', terlambat ' + Math.max.apply(null, L) + ' milidetik.'); else tampil('jeda', d + ' milidetik', 'Ketuk untuk lanjut'); }
        }
        dengar(b, 'pointerdown', function (e) { if (e.button) return; e.preventDefault(); b.focus({ preventScroll: true }); ketuk(e); }); dengar(b, 'keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); ketuk(e); } }); b.focus({ preventScroll: true });
      },
      // ---------- 2. urutan ----------
      urutan: function () {
        siap('Urutan Kotak', 'Perhatikan kotak yang menyala, lalu ketuk dengan urutan yang sama.', function () {
          var U = [], i = 0, boleh = false; bangun('<div class="ot-kisi" style="--n:3">' + '<button type="button"></button>'.repeat(9) + '</div>'); var K = A.$$('button', papan); K.forEach(function (b, n) { b.setAttribute('aria-label', 'Kotak ' + (n + 1)); });
          function nyala(n, l) { K[n].classList.add('on'); nanti(function () { K[n].classList.remove('on'); }, l); }
          function putar() { boleh = false; var x; do { x = ri(0, 8); } while (U.length && x === U[U.length - 1]); U.push(x); i = 0; kabar('Urutan ' + U.length, 'Perhatikan'); var c = Math.max(300, 520 - U.length * 18); U.forEach(function (k, n) { nanti(function () { nyala(k, c * 0.62); M.bunyi('klik'); }, 650 + n * c); }); nanti(function () { boleh = true; kabar('Urutan ' + U.length, 'Giliranmu'); }, 650 + U.length * c); }
          K.forEach(function (b, n) { dengar(b, 'pointerdown', function (e) { e.preventDefault(); tekan(n); }); dengar(b, 'keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tekan(n); } }); });
          function tekan(n) { if (!boleh) return; if (n === U[i]) { nyala(n, 160); i++; M.bunyi('klik'); if (i === U.length) { boleh = false; papan.classList.add('ya'); nanti(function () { papan.classList.remove('ya'); putar(); }, 420); } } else { boleh = false; K[n].classList.add('salah'); K[U[i]].classList.add('benar'); M.bunyi('salah'); nanti(function () { selesai(U.length - 1, 'Berhenti di langkah ke-' + (i + 1) + ' dari ' + U.length + '.'); }, 1100); } }
          putar();
        });
      },
      // ---------- 3. angka ----------
      angka: function () {
        siap('Ingat Angka', 'Angkanya tampil sebentar. Hafalkan, lalu ketik kembali.', function () {
          var p = 3, coba = 0, top = 0; function buat(n) { var s = '', x; for (var i = 0; i < n; i++) { do { x = ri(i ? 0 : 1, 9); } while (i && +s[i - 1] === x); s += x; } return s; }
          function tampil() { var s = buat(p), l = 900 + p * 620; kabar(p + ' angka', coba ? 'Kesempatan terakhir' : ''); bangun('<div class="ot-tengah"><b class="ot-besar"></b><div class="ot-sisa"><i></i></div></div>'); papan.querySelector('b').textContent = s; var bar = papan.querySelector('i'); bar.style.animationDuration = l + 'ms'; nanti(function () { tanya(s); }, l); }
          function tanya(s) { bangun('<form class="ot-tengah"><label for="ot-ang">Angka berapa tadi?</label><input id="ot-ang" inputmode="numeric" pattern="[0-9]*" autocomplete="off" maxlength="' + (p + 2) + '"><button class="btn btn-primary">Periksa</button></form>'); var f = papan.firstChild, n = f.querySelector('input'); n.focus({ preventScroll: true }); f.addEventListener('submit', function (e) { e.preventDefault(); var v = n.value.replace(/\D/g, ''); if (!v) { n.focus(); return; } nilai(s, v); }); }
          function nilai(s, v) { var y = s === v; M.bunyi(y ? 'benar' : 'salah'); if (y) { top = p; p++; coba = 0; } else coba++; if (coba > 1 || p > 20) { if (y) return selesai(top, ''); return banding(s, v, function () { selesai(top || p - 1, 'Deret terakhir ' + s + ', kamu mengetik ' + v + '.'); }); } if (y) { papan.classList.add('ya'); nanti(function () { papan.classList.remove('ya'); tampil(); }, 420); } else banding(s, v, tampil); }
          function banding(s, v, f) { bangun('<div class="ot-tengah"><p>Yang benar</p><b class="ot-besar ot-beda"></b><p>Kamu mengetik</p><b class="ot-besar ot-beda"></b><button type="button" class="btn btn-primary">Lanjut</button></div>'); var B = A.$$('b', papan); B[0].textContent = s; v.split('').forEach(function (x, i) { B[1].appendChild(h(x === s[i] ? 'span' : 'mark', { text: x })); }); var b = papan.querySelector('button'); b.addEventListener('click', f); b.focus({ preventScroll: true }); }
          tampil();
        });
      },
      // ---------- 4. letak kotak ----------
      kotak: function () {
        siap('Ingat Letak', 'Hafalkan kotak yang menyala. Salah tunjuk tiga kali dalam satu tingkat mengurangi satu kesempatan.', function () {
          var l = 1, ny = 3, top = 0; (function putar() {
            var g = O.papanKotak(l), S = {}, sisa = g.k, sal = 0, boleh = false; while (Object.keys(S).length < g.k) S[ri(0, g.n * g.n - 1)] = 1; kabar('Tingkat ' + l, nyawa(ny)); bangun('<div class="ot-kisi" style="--n:' + g.n + '">' + '<button type="button"></button>'.repeat(g.n * g.n) + '</div>'); var K = A.$$('button', papan); K.forEach(function (b, n) { b.setAttribute('aria-label', 'Baris ' + (Math.floor(n / g.n) + 1) + ' kolom ' + (n % g.n + 1)); });
            nanti(function () { Object.keys(S).forEach(function (k) { K[k].classList.add('on'); }); }, 450); nanti(function () { Object.keys(S).forEach(function (k) { K[k].classList.remove('on'); }); boleh = true; }, 1500 + g.k * 70);
            K.forEach(function (b, n) { b.addEventListener('click', function () {
              if (!boleh || b.classList.contains('on') || b.classList.contains('salah')) return; if (S[n]) { b.classList.add('on'); M.bunyi('klik'); if (!--sisa) { boleh = false; top = l; l++; papan.classList.add('ya'); nanti(function () { papan.classList.remove('ya'); putar(); }, 600); } }
              else { b.classList.add('salah'); M.bunyi('salah'); if (++sal === 3) { boleh = false; ny--; Object.keys(S).forEach(function (k) { K[k].classList.add(K[k].classList.contains('on') ? 'on' : 'benar'); }); kabar('Tingkat ' + l, nyawa(ny)); nanti(function () { if (ny) putar(); else selesai(top, top ? 'Tingkat ' + top + ' berisi ' + (top + 2) + ' kotak di papan ' + O.papanKotak(top).n + ' x ' + O.papanKotak(top).n + '.' : ''); }, 1400); } }
            }); });
          })();
        });
      },
      // ---------- 5. angka sembunyi ----------
      sembunyi: function () {
        siap('Angka Sembunyi', 'Lihat baik-baik letak semua angka sebelum mengetuk angka 1.', function () {
          var n = 4, ny = 3, top = 0; (function putar() {
            var hp = papan.clientWidth < 560, C = hp ? 5 : 8, R = hp ? 8 : 5, P = [], i = 1; while (P.length < n) { var x = ri(0, C * R - 1); if (P.indexOf(x) < 0) P.push(x); } kabar(n + ' angka', nyawa(ny)); bangun('<div class="ot-bebas" style="--c:' + C + ';--r:' + R + '"></div>'); var W = papan.firstChild, B = P.map(function (p, k) { var b = h('button', { type: 'button', text: String(k + 1), style: 'grid-column:' + (p % C + 1) + ';grid-row:' + (Math.floor(p / C) + 1) }); return b; }); B.slice().sort(function (a, b) { return P[B.indexOf(a)] - P[B.indexOf(b)]; }).forEach(function (b) { W.appendChild(b); });
            B.forEach(function (b, k) { b.addEventListener('pointerdown', function (e) { e.preventDefault(); tekan(b, k); }); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tekan(b, k); } }); });
            function tekan(b, k) { if (!i || b.classList.contains('hilang')) return; if (k + 1 === i) { b.classList.add('hilang'); M.bunyi('klik'); if (i === 1) { W.classList.add('tutup'); B.forEach(function (x, z) { if (z) x.setAttribute('aria-label', 'Kotak tertutup'); }); } i++; if (i > n) { i = 0; top = n; n++; papan.classList.add('ya'); nanti(function () { papan.classList.remove('ya'); if (n > C * R) selesai(top, ''); else putar(); }, 500); } } else { i = 0; ny--; W.classList.remove('tutup'); b.classList.add('salah'); M.bunyi('salah'); kabar(n + ' angka', nyawa(ny)); nanti(function () { if (ny) putar(); else selesai(top || 3, top ? '' : 'Mulai dari empat angka. Coba lagi pelan-pelan.'); }, 1500); } }
          })();
        });
      },
      // ---------- 6. bidik ----------
      bidik: function () {
        siap('Bidik Sasaran', 'Waktu mulai dihitung sejak sasaran pertama kena.', function () {
          var n = 0, t0 = 0, lep = 0, N = 25, u = papan.clientWidth < 560 ? 58 : 64, x = -1, y = -1; bangun('<button type="button" class="ot-sasar" aria-label="Sasaran"></button>'); var b = papan.firstChild; b.style.width = b.style.height = u + 'px'; kabar('Sisa ' + N, '');
          function pindah() { var W = papan.clientWidth - u - 16, H = papan.clientHeight - u - 16, a, c, k = 0; do { a = 8 + Math.random() * W; c = 8 + Math.random() * H; } while (++k < 30 && x >= 0 && Math.hypot(a - x, c - y) < Math.min(W, H) * 0.35); x = a; y = c; b.style.transform = 'translate(' + a.toFixed(0) + 'px,' + c.toFixed(0) + 'px)'; } pindah();
          function kena(e) { e.preventDefault(); e.stopPropagation(); if (n === 0) t0 = performance.now(); n++; M.bunyi('klik'); kabar('Sisa ' + (N + 1 - n), n > 1 ? Math.round((performance.now() - t0) / (n - 1)) + ' md per sasaran' : ''); if (n > N) { var r = Math.round((performance.now() - t0) / N); return selesai(r, lep ? 'Meleset ' + lep + ' kali. Ketepatan ' + Math.round(N / (N + lep) * 100) + ' persen.' : 'Tidak ada yang meleset.'); } pindah(); }
          dengar(b, 'pointerdown', kena); dengar(b, 'keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) kena(e); }); dengar(papan, 'pointerdown', function (e) { if (e.target === papan && n) { lep++; M.bunyi('salah'); } });
        });
      },
      // ---------- 7. kata ----------
      kata: function () {
        siap('Ingat Kata', 'Tiga kali salah, permainan selesai. Di laptop, panah kiri untuk baru dan panah kanan untuk sudah.', function () {
          var sisa = M.acak(O.KATA), lihat = [], k = '', ny = 3, sk = 0, lalu = ''; bangun('<div class="ot-tengah"><b class="ot-besar ot-kata" aria-live="polite"></b><div class="ot-dua"><button type="button" class="btn btn-primary" data-j="0">Baru</button><button type="button" class="btn btn-ghost" data-j="1">Sudah muncul</button></div></div>'); var B = papan.querySelector('b');
          function soal() { kabar(sk + ' benar', nyawa(ny)); lalu = k; var lama = lihat.filter(function (x) { return x !== lalu; }); if (lama.length && (Math.random() < 0.46 || !sisa.length)) k = M.pilih(lama); else k = sisa.pop() || M.pilih(lihat); B.textContent = k; }
          function jawab(j) { if (!k || !jalan) return; var sudah = lihat.indexOf(k) >= 0; if (sudah === !!j) { sk++; M.bunyi('klik'); B.className = 'ot-besar ot-kata y'; } else { ny--; M.bunyi('salah'); B.className = 'ot-besar ot-kata n'; } if (!sudah) lihat.push(k); if (!ny) { var x = k; k = ''; kabar(sk + ' benar', nyawa(0)); nanti(function () { selesai(sk, 'Kata terakhir "' + x + '" ' + (sudah ? 'sudah pernah muncul.' : 'baru muncul sekali itu.')); }, 700); return; } soal(); }
          A.$$('[data-j]', papan).forEach(function (b) { b.addEventListener('click', function () { jawab(+b.dataset.j); }); }); dengar(document, 'keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); jawab(0); } else if (e.key === 'ArrowRight') { e.preventDefault(); jawab(1); } }); soal();
        });
      },
    };

    // ---------- kartu hasil untuk dibagikan ----------
    async function gambar() {
      var W = 1080, H = 1350, c = A.canvas(W, H), x = c.getContext('2d'), F = '"Bricolage Grotesque",sans-serif', T = '"Hanken Grotesk",sans-serif'; try { await Promise.all([document.fonts.load('700 60px "Bricolage Grotesque"'), document.fonts.load('500 36px "Hanken Grotesk"'), document.fonts.load('600 40px "Hanken Grotesk"')]); } catch (e) { /* memakai huruf bawaan */ }
      x.fillStyle = '#1b2150'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; x.font = '700 78px ' + F; x.fillText('Profil otakku', 80, 150); x.fillStyle = '#b9c1f2'; x.font = '500 36px ' + T; x.fillText(new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), 80, 206);
      var cx = W / 2, cy = 480, R = 205, V = O.TES.map(function (t) { return O.skala(t, O.terbaik(t, D[t.id])); }); function pt(r, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 7; return [cx + Math.cos(a) * R * r, cy + Math.sin(a) * R * r]; } function poli(f) { x.beginPath(); V.forEach(function (v, i) { var p = pt(f(v), i); x[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); x.closePath(); }
      x.strokeStyle = 'rgba(255,255,255,.2)'; x.lineWidth = 2; [0.25, 0.5, 0.75, 1].forEach(function (k) { poli(function () { return k; }); x.stroke(); }); poli(function (v) { return 0.06 + v / 100 * 0.94; }); x.fillStyle = 'rgba(255,199,77,.42)'; x.fill(); x.strokeStyle = '#ffc74d'; x.lineWidth = 6; x.lineJoin = 'round'; x.stroke(); x.font = '600 30px ' + T; x.fillStyle = '#dfe4ff'; O.TES.forEach(function (t, i) { var p = pt(1.13, i), k = Math.cos(-Math.PI / 2 + i * 2 * Math.PI / 7); x.textAlign = Math.abs(k) < 0.2 ? 'center' : k > 0 ? 'left' : 'right'; x.fillText(t.n, p[0], p[1] + 10); });
      var y = 800; O.TES.forEach(function (t) { var b = O.terbaik(t, D[t.id]); x.textAlign = 'left'; x.fillStyle = '#fff'; x.font = '600 38px ' + T; x.fillText(t.n, 80, y); x.textAlign = 'right'; x.fillStyle = b == null ? '#8a93cf' : '#ffc74d'; x.font = '700 42px ' + F; x.fillText(b == null ? 'belum dicoba' : ang(b) + ' ' + (t.kecil ? 'md' : t.s), W - 80, y); x.strokeStyle = 'rgba(255,255,255,.14)'; x.lineWidth = 2; x.beginPath(); x.moveTo(80, y + 20); x.lineTo(W - 80, y + 20); x.stroke(); y += 64; });
      x.textAlign = 'left'; x.fillStyle = '#b9c1f2'; x.font = '500 32px ' + T; x.fillText('Coba juga: urusanku.id/otak', 80, H - 62); return A.toBlob(c, 'image/png');
    }

    // ---------- tombol ----------
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tes],[data-aksi]'); if (!b || !root.contains(b)) return; if (b.dataset.tes) { semua = null; mulai(b.dataset.tes); return; } var a = b.dataset.aksi;
      if (a === 'semua') { semua = O.TES.map(function (t) { return t.id; }); mulai(semua[0]); } else if (a === 'berhenti' || a === 'pulang') { berhenti(); semua = null; kartu(); pandang('rumah'); keAtas(rumah); } else if (a === 'ulang') { var t = O.TES.filter(function (x) { return x.n === q('[data-h-nama]').textContent; })[0]; if (semua && semua.indexOf(t.id) < 0) semua.unshift(t.id); mulai(t.id); } else if (a === 'lanjut') { if (b.dataset.id) mulai(b.dataset.id); else { semua = null; kartu(); pandang('rumah'); keAtas(q('[data-profil]')); } }
      else if (a === 'gambar') gambar().then(function (g) { A.save(g, 'profil-otak.png'); }).catch(function () { A.toast('Gambar tidak bisa dibuat di browser ini.'); }); else if (a === 'hapus') { var lama = D; D = {}; M.simpan('otak', D); kartu(); A.toast('Semua catatan dihapus', { aksi: function () { D = lama; M.simpan('otak', D); kartu(); } }); }
    });
    kartu(); O.uji = { D: function () { return D; }, jalan: function () { return jalan; } };
  });
})(typeof window !== 'undefined' ? window : globalThis);

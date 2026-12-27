/* Alatku: huruf hijaiyah. Data 28 huruf, bentuk sambung, harakat, kuis, dan poster A4. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, H = A.HIJAIYAH = {}, Z = '\u200d';
  // huruf | nama | pedoman transliterasi | bunyi konsonan | tersambung ke depan (1/0) | nama Arab | tempat keluar | contoh | latin | arti
  H.D = `ا|Alif|a||0|أَلِف|Pembawa bunyi vokal. Sebagai huruf panjang keluar dari rongga mulut, sebagai hamzah dari pangkal tenggorokan.|أَسَدٌ|asad|singa
ب|Ba|b|b|1|بَاء|Kedua bibir dirapatkan, lalu dilepas.|بَابٌ|bāb|pintu
ت|Ta|t|t|1|تَاء|Ujung lidah menempel di pangkal gigi seri atas.|تُفَّاحٌ|tuffāḥ|apel
ث|Tsa|ṡ|ts|1|ثَاء|Ujung lidah di antara gigi seri atas dan bawah, udaranya berdesis lembut.|ثَوْبٌ|ṡaub|baju
ج|Jim|j|j|1|جِيم|Tengah lidah menempel di langit-langit.|جَمَلٌ|jamal|unta
ح|Ha|ḥ|h|1|حَاء|Tengah tenggorokan, seperti mengembuskan napas ke kaca.|حِصَانٌ|ḥiṣān|kuda
خ|Kha|kh|kh|1|خَاء|Ujung tenggorokan paling atas, udaranya bergesek.|خُبْزٌ|khubz|roti
د|Dal|d|d|0|دَال|Ujung lidah menempel di pangkal gigi seri atas, seperti Ta tetapi bersuara.|دَجَاجَةٌ|dajājah|ayam
ذ|Dzal|ż|dz|0|ذَال|Ujung lidah di antara gigi seri, seperti Tsa tetapi bersuara.|ذَهَبٌ|żahab|emas
ر|Ra|r|r|0|رَاء|Ujung lidah bergetar di dekat gusi atas.|رَأْسٌ|raʼs|kepala
ز|Zai|z|z|0|زَاي|Ujung lidah dekat gigi seri bawah, bersuara seperti lebah.|زَهْرَةٌ|zahrah|bunga
س|Sin|s|s|1|سِين|Ujung lidah dekat gigi seri bawah, udaranya berdesis.|سَمَكٌ|samak|ikan
ش|Syin|sy|sy|1|شِين|Tengah lidah mendekati langit-langit, udaranya menyebar di mulut.|شَمْسٌ|syams|matahari
ص|Shad|ṣ|sh|1|صَاد|Seperti Sin, tetapi pangkal lidah terangkat sehingga bunyinya tebal.|صَابُونٌ|ṣābūn|sabun
ض|Dhad|ḍ|dh|1|ضَاد|Sisi lidah menekan geraham atas, bunyinya tebal.|ضِفْدَعٌ|ḍifdaʻ|katak
ط|Tha|ṭ|th|1|طَاء|Seperti Ta, tetapi pangkal lidah terangkat sehingga bunyinya tebal.|طَاوِلَةٌ|ṭāwilah|meja
ظ|Zha|ẓ|zh|1|ظَاء|Seperti Dzal, tetapi pangkal lidah terangkat sehingga bunyinya tebal.|ظِلٌّ|ẓill|bayangan
ع|Ain|ʻ|ʻ|1|عَيْن|Tengah tenggorokan, bersuara dan sedikit ditekan.|عَيْنٌ|ʻain|mata
غ|Ghain|g|gh|1|غَيْن|Ujung tenggorokan paling atas, seperti suara berkumur.|غُرْفَةٌ|gurfah|kamar
ف|Fa|f|f|1|فَاء|Gigi seri atas menyentuh bibir bawah.|فِيلٌ|fīl|gajah
ق|Qaf|q|q|1|قَاف|Pangkal lidah menempel di langit-langit lunak, dekat anak lidah.|قَلَمٌ|qalam|pena
ك|Kaf|k|k|1|كَاف|Pangkal lidah menempel di langit-langit, sedikit lebih depan daripada Qaf.|كِتَابٌ|kitāb|buku
ل|Lam|l|l|1|لَام|Ujung lidah dan sisinya menempel di gusi atas.|لَبَنٌ|laban|susu
م|Mim|m|m|1|مِيم|Kedua bibir dirapatkan, suaranya lewat hidung.|مَسْجِدٌ|masjid|masjid
ن|Nun|n|n|1|نُون|Ujung lidah di gusi atas, suaranya lewat hidung.|نَارٌ|nār|api
و|Wau|w|w|0|وَاو|Kedua bibir dibulatkan ke depan.|وَرْدَةٌ|wardah|mawar
ه|Ha|h|h|1|هَاء|Pangkal tenggorokan, hanya embusan napas ringan.|هِلَالٌ|hilāl|bulan sabit
ي|Ya|y|y|1|يَاء|Tengah lidah mendekati langit-langit.|يَدٌ|yad|tangan`.split('\n').map(function (b) { var x = b.split('|'); return { h: x[0], n: x[1], p: x[2], b: x[3], s: x[4] === '1', ar: x[5], m: x[6], c: x[7], cl: x[8], ca: x[9] }; });
  // nama yang sama (Ha besar dan Ha kecil) dibedakan
  H.nama = function (d) { return d.h === 'ح' ? 'Ha (ح)' : d.h === 'ه' ? 'Ha (ه)' : d.n; };
  H.bentuk = function (d) { return { sendiri: d.h, awal: d.s ? d.h + Z : d.h, tengah: d.s ? Z + d.h + Z : Z + d.h, akhir: Z + d.h }; };
  H.HARAKAT = [['َ', 'Fathah', 'a', ''], ['ِ', 'Kasrah', 'i', ''], ['ُ', 'Dhammah', 'u', ''], ['ً', 'Fathatain', 'an', ''], ['ٍ', 'Kasratain', 'in', ''], ['ٌ', 'Dhammatain', 'un', ''], ['ْ', 'Sukun', '', 'a'], ['َّ', 'Tasydid', 'a', 'a']];
  H.baca = function (d, k) { var b = d.b; if (k[1] === 'Sukun') return 'a' + (b || 'ʼ'); if (k[1] === 'Tasydid') return b ? 'a' + b + b + 'a' : 'aʼʼa'; return b + k[2]; };
  H.tulis = function (d, k) { var h = d.h === 'ا' ? (k[1] === 'Kasrah' || k[1] === 'Kasratain' ? 'إ' : 'أ') : d.h; return (k[3] ? (d.h === 'أ' ? '' : 'أَ') : '') + h + k[0]; };
  H.MIRIP = ['بتثني', 'جحخ', 'دذ', 'رز', 'سش', 'صض', 'طظ', 'عغ', 'فق', 'كل', 'حه', 'وم', 'ا'];
  function acak(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  // soal: {t: tampilan besar, arab: bool, tanya, pil: [teks], arabP: bool, k: indeks benar, d}
  H.soal = function (jenis, n) {
    return acak(H.D).slice(0, n || 10).map(function (d) {
      var dekat = acak(H.D.filter(function (x) { return x !== d && H.MIRIP.some(function (g) { return g.indexOf(d.h) >= 0 && g.indexOf(x.h) >= 0; }); })), jauh = acak(H.D.filter(function (x) { return x !== d && dekat.indexOf(x) < 0; })), L = dekat.slice(0, 2).concat(jauh).slice(0, 3);
      if (jenis === 'harakat') { var k = H.HARAKAT[Math.floor(Math.random() * 6)], benar = H.baca(d, k), P = [benar]; acak(L.map(function (x) { return H.baca(x, k); }).concat(H.HARAKAT.slice(0, 6).filter(function (x) { return x !== k; }).map(function (x) { return H.baca(d, x); }))).forEach(function (t) { if (P.length < 4 && P.indexOf(t) < 0) P.push(t); }); P = acak(P); return { t: H.tulis(d, k), arab: true, tanya: 'Bagaimana membacanya?', pil: P, k: P.indexOf(benar), d: d, ket: k[1] }; }
      var O = acak([d].concat(L)); if (jenis === 'cari') return { t: H.nama(d).replace(/ \(.*/, ''), sub: d.h === 'ح' || d.h === 'ه' ? 'transliterasinya ' + d.p : '', tanya: 'Mana hurufnya?', pil: O.map(function (x) { return x.h; }), arabP: true, k: O.indexOf(d), d: d };
      var b = H.bentuk(d), kl = jenis === 'sambung' ? acak(d.s ? ['awal', 'tengah', 'akhir'] : ['akhir'])[0] : 'sendiri'; return { t: b[kl], arab: true, tanya: jenis === 'sambung' ? 'Huruf apa ini, bentuk ' + kl + '?' : 'Huruf apa ini?', pil: O.map(H.nama), k: O.indexOf(d), d: d };
    });
  };
  if (!A.register) return;

  var h = A.h, FONT = null; function huruf() { return FONT || (FONT = new FontFace('Amiri', 'url(' + new URL('assets/huruf-amiri.woff2', document.baseURI) + ')').load().then(function (f) { document.fonts.add(f); return f; })); }
  function suaraArab() { try { return speechSynthesis.getVoices().filter(function (v) { return /^ar/i.test(v.lang); })[0] || null; } catch (e) { return null; } } function ucap(t) { var v = suaraArab(); if (!v) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = 0.75; speechSynthesis.speak(u); }
  A.register('huruf-hijaiyah', function (root) {
    var q = function (s) { return root.querySelector(s); }, kini = 0, rinci = q('[data-rinci]'), kisi = A.$$('[data-huruf]', root), bunyi = q('[data-bunyi]');
    function ar(t, k) { return h('span', { class: 'hj-ar' + (k ? ' ' + k : ''), lang: 'ar', dir: 'rtl', text: t }); }
    function pilih(i, gulir) { kini = i; var d = H.D[i], b = H.bentuk(d); kisi.forEach(function (x, j) { x.setAttribute('aria-pressed', j === i); }); q('[data-besar]').textContent = d.h; q('[data-nama]').textContent = d.n; q('[data-pedoman]').textContent = d.h === 'ا' ? 'Tidak dilambangkan, mengikuti vokalnya' : 'Ditulis ' + d.p + (d.b !== d.p ? ', sering juga ' + d.b : ''); q('[data-tempat]').textContent = d.m; q('[data-bentuk]').replaceChildren.apply(q('[data-bentuk]'), [['Awal', b.awal], ['Tengah', b.tengah], ['Akhir', b.akhir]].map(function (x) { return h('div', null, [ar(x[1]), h('small', { text: x[0] })]); })); q('[data-ketbentuk]').hidden = d.s; q('[data-harakat]').replaceChildren.apply(q('[data-harakat]'), H.HARAKAT.map(function (k) { return h('div', null, [ar(H.tulis(d, k)), h('b', { text: H.baca(d, k) }), h('small', { text: k[1] })]); })); q('[data-contoh]').replaceChildren(ar(d.c, 'cth'), h('span', { text: d.cl + ', ' + d.ca })); if (gulir) rinci.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    kisi.forEach(function (b, i) { b.addEventListener('click', function () { pilih(i, true); }); }); q('[data-prev]').addEventListener('click', function () { pilih((kini + 27) % 28); }); q('[data-next]').addEventListener('click', function () { pilih((kini + 1) % 28); }); bunyi.addEventListener('click', function () { ucap(H.D[kini].ar); }); function cekSuara() { bunyi.hidden = !suaraArab(); } cekSuara(); try { speechSynthesis.addEventListener('voiceschanged', cekSuara); } catch (e) { /* tanpa suara */ } pilih(0);
    // kuis
    var S = [], no = 0, nilai = 0, arena = q('[data-kuis]'), jk = A.seg(root, 'hj-k', mulai), rekor = {}; try { rekor = JSON.parse(localStorage.getItem('alatku:hijaiyah')) || {}; } catch (e) { rekor = {}; }
    function mulai() { S = H.soal(jk.value, 10); no = 0; nilai = 0; tampil(); }
    function tampil() { var s = S[no]; if (!s) { var r = Math.max(rekor[jk.value] || 0, nilai); rekor[jk.value] = r; try { localStorage.setItem('alatku:hijaiyah', JSON.stringify(rekor)); } catch (e) { /* abaikan */ } arena.replaceChildren(h('p', { class: 'hj-skor', text: nilai + ' dari ' + S.length + ' benar' }), h('p', { class: 'hint', text: nilai === S.length ? 'Sempurna. Coba jenis soal yang lain.' : 'Nilai terbaikmu ' + r + '. Perhatikan huruf yang bentuknya mirip.' }), h('button', { type: 'button', class: 'btn btn-primary', text: 'Main lagi', onclick: mulai })); return; }
      var pil = h('div', { class: 'hj-pil' + (s.arabP ? ' arab' : '') }, s.pil.map(function (t, i) { return h('button', { type: 'button', text: t, lang: s.arabP ? 'ar' : null, onclick: function () { jawab(i); } }); })), kt = h('p', { class: 'hj-ket', 'aria-live': 'polite' }), lj = h('button', { type: 'button', class: 'btn btn-primary', text: no + 1 < S.length ? 'Soal berikutnya' : 'Lihat nilai', hidden: '', onclick: function () { no++; tampil(); } });
      function jawab(i) { if (pil.dataset.sudah) return; pil.dataset.sudah = '1'; var ok = i === s.k; if (ok) nilai++; [].forEach.call(pil.children, function (b, j) { b.disabled = true; if (j === s.k) b.classList.add('ya'); else if (j === i) b.classList.add('tidak'); }); kt.textContent = (ok ? 'Benar. ' : 'Belum tepat. ') + (s.ket ? H.nama(s.d) + ' dengan ' + s.ket.toLowerCase() + ' dibaca ' + s.pil[s.k] + '.' : 'Itu huruf ' + H.nama(s.d) + '.'); lj.hidden = false; lj.focus({ preventScroll: true }); }
      arena.replaceChildren(h('p', { class: 'hint', text: 'Soal ' + (no + 1) + ' dari ' + S.length + ', benar ' + nilai }), h('div', { class: s.arab ? 'hj-ar hj-tanya' : 'hj-tanya', lang: s.arab ? 'ar' : null, text: s.t }), s.sub ? h('p', { class: 'hint', text: s.sub }) : '', h('p', { text: s.tanya }), pil, kt, lj); } mulai();
    // poster
    var kv = q('[data-poster]'), TEMA = { hijau: ['#f3f8f2', '#0f5a3c', '#ffffff', '#123026', '#cfe3d5'], biru: ['#eef4fc', '#1f4f9c', '#ffffff', '#14274a', '#cddcf2'], jingga: ['#fff5e8', '#a84d10', '#ffffff', '#3d210c', '#f3dcc0'], polos: ['#ffffff', '#111111', '#ffffff', '#111111', '#bbbbbb'] }, isiP = q('[data-f=isi]'), tema = q('[data-f=tema]'), judul = q('[data-f=judul]');
    async function lukis() { await huruf(); var W = 1240, T = 1754, g = kv.getContext('2d'), C = TEMA[tema.value], m = isiP.value, kol = 4, bar = 7; kv.width = W; kv.height = T; g.fillStyle = C[0]; g.fillRect(0, 0, W, T); g.fillStyle = C[1]; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = 'ltr'; var u = 74; g.font = '800 ' + u + 'px "Bricolage Grotesque",Arial,sans-serif'; while (g.measureText(judul.value).width > W - 160 && u > 30) { u -= 2; g.font = '800 ' + u + 'px "Bricolage Grotesque",Arial,sans-serif'; } g.fillText(judul.value, W / 2, 128); var x0 = 60, y0 = 180, sel = 14, lw = (W - 2 * x0 - (kol - 1) * sel) / kol, lt = (T - y0 - 60 - (bar - 1) * sel) / bar;
      // tulisan sebaris yang tinta gabungannya diletakkan tepat di tengah bidang
      function baris(L, y1, y2, uk) { g.font = uk + 'px Amiri'; var at = 0, bw = 0; L.forEach(function (o) { var m = g.measureText(o[0]); at = Math.max(at, m.actualBoundingBoxAscent); bw = Math.max(bw, m.actualBoundingBoxDescent); }); var yb = (y1 + y2) / 2 + (at - bw) / 2; L.forEach(function (o) { g.fillText(o[0], o[1], yb); }); }
      H.D.forEach(function (d, i) { var x = W - x0 - lw - (i % kol) * (lw + sel), y = y0 + Math.floor(i / kol) * (lt + sel), cx = x + lw / 2, tr = [5, 3, 1].map(function (k) { return x + lw * k / 6; }), kk = y + lt - 42; g.fillStyle = C[2]; g.strokeStyle = C[4]; g.lineWidth = 3; g.beginPath(); g.roundRect(x, y, lw, lt, 20); g.fill(); g.stroke(); g.lineWidth = 2; g.beginPath(); g.moveTo(x + 16, kk); g.lineTo(x + lw - 16, kk); g.stroke(); g.fillStyle = C[3]; g.direction = 'rtl';
        if (m === 'sambung') { var b = H.bentuk(d); baris([[d.h, cx]], y + 4, y + lt * 0.44, 62); baris([[b.awal, tr[0]], [b.tengah, tr[1]], [b.akhir, tr[2]]], y + lt * 0.44, kk - 2, 46); } else if (m === 'harakat') { baris([0, 1, 2].map(function (j) { return [H.tulis(d, H.HARAKAT[j]), tr[j]]; }), y + 4, kk - 34, 56); g.direction = 'ltr'; g.font = '600 23px "Hanken Grotesk",Arial,sans-serif'; [0, 1, 2].forEach(function (j) { g.fillText(H.baca(d, H.HARAKAT[j]), tr[j], kk - 12); }); } else baris([[d.h, cx]], y + 4, kk, 100);
        g.direction = 'ltr'; g.textAlign = 'center'; g.fillStyle = C[1]; g.font = '700 26px "Hanken Grotesk",Arial,sans-serif'; g.fillText(d.n, cx, y + lt - 12); }); g.fillStyle = C[1]; g.font = '500 20px "Hanken Grotesk",Arial,sans-serif'; g.fillText('urusanku.id', W / 2, T - 22); }
    [isiP, tema].forEach(function (x) { x.addEventListener('change', lukis); }); judul.addEventListener('input', lukis); function lembar() { var L = new A.GA.Kertas(210, 297); L.o.push({ k: 'im', c: kv, x: 0, y: 0, w: 210, t: 297 }); return [L]; }
    q('[data-png]').addEventListener('click', async function () { A.save(await A.toBlob(kv, 'image/png'), 'huruf-hijaiyah.png'); }); q('[data-pdf]').addEventListener('click', async function () { try { A.save(await A.GA.pdf(lembar(), 'Poster huruf hijaiyah'), 'huruf-hijaiyah.pdf'); } catch (e) { A.toast('PDF belum bisa dibuat. Coba lagi, atau unduh PNG-nya.'); } }); q('[data-cetak]').addEventListener('click', function () { A.GA.cetak(lembar()); });
    if ('IntersectionObserver' in w) { var io = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { io.disconnect(); lukis(); } }, { rootMargin: '500px' }); io.observe(kv); } else lukis();
  });
})(typeof window !== 'undefined' ? window : globalThis);

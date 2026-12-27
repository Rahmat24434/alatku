/* Alatku: kamus bahasa daerah (Sunda, Banjar, Minang, Batak, Bali, Madura, Aceh, Bugis, Dayak Ngaju): cari kata, ubah kalimat kata per kata, latihan, dan unduh Excel. Datanya di A.KAMUS[id]. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, h = A.h, semua = A.KAMUS || {};
  function polos(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  A.kamusSiap = function (K) { // baris teks jadi entri: {g, i: [arti], k: [[kolom 1], [kolom 2], ...]}; kolom kosong mengikuti kolom di kirinya
    if (K.L) return K; K.L = []; Object.keys(K.D).forEach(function (g) { K.D[g].split('\n').forEach(function (b) { var c = b.split('|'), k = [], i; for (i = 1; i <= K.kolom.length; i++) k.push(c[i] ? c[i].split('/') : k[i - 2] || []); K.L.push({ g: g, i: c[0].split('/'), k: k, asli: c.slice(1) }); }); });
    K.dari = {}; K.balik = {}; K.L.forEach(function (x) { x.i.forEach(function (t) { t = polos(t.replace(/\s*\(.*?\)/g, '')); (K.dari[t] = K.dari[t] || []).push(x); }); x.k.forEach(function (k, n) { k.forEach(function (t) { t = polos(t); var bl = K.balik[t] = K.balik[t] || []; if (bl.indexOf(x) < 0) { if (n) bl.push(x); else { bl.splice(bl.awal || 0, 0, x); bl.awal = (bl.awal || 0) + 1; } } }); }); }); Object.keys(K.utama || {}).forEach(function (t) { var l = K.dari[t]; if (l) l.sort(function (a, b) { return (b.i[0] === K.utama[t]) - (a.i[0] === K.utama[t]); }); }); K.tetapK = {}; (K.tetap || '').split(' ').forEach(function (t) { K.tetapK[polos(t)] = 1; }); return K;
  };
  // kalimat yang persis ada di daftar K.C dipakai utuh
  function rata(t) { return polos(t).replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  A.kamusKalimat = function (K, teks, arah, n) { var t = rata(teks), i, c; if (!t || !K.C) return ''; for (i = 0; i < K.C.length; i++) { c = K.C[i]; if (arah === 'i' && rata(c[0]) === t) return c[n + 1] || (n ? c[2] : '') || c[1] || c[c.length - 1]; if (arah === 'b' && c.slice(1).some(function (x) { return x && rata(x) === t; })) return c[0]; } return ''; };
  /* arah: 'i' Indonesia ke daerah, 'b' daerah ke Indonesia, 'h' ragam akrab ke ragam lain. n: nomor kolom tujuan. Hasil: [{t, o: [pilihan], asal, tanda, tetap}] */
  A.kamusUbah = function (K, teks, arah, n) {
    var utuh = A.kamusKalimat(K, teks, arah, n); if (utuh) return [{ t: utuh, o: [utuh], asal: String(teks).trim(), utuh: 1 }];
    var P = String(teks).match(/[A-Za-zÀ-ÿ'’-]+|[^A-Za-zÀ-ÿ'’-]+/g) || [], o = [], peta = arah === 'i' ? K.dari : K.balik, i = 0; function besar(s, asal) { return /^[A-ZÀ-Þ]/.test(asal) ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
    while (i < P.length) {
      if (!/[A-Za-zÀ-ÿ]/.test(P[i])) { o.push({ t: P[i], tanda: 1 }); i++; continue; } var kena = null, pj = 0, akhir = '', j, g;
      for (j = 7; j >= 1 && !kena; j -= 2) { if (i + j > P.length) continue; var bag = P.slice(i, i + j); if (bag.some(function (x, k) { return k % 2 && !/^\s+$/.test(x); })) continue; g = polos(bag.join(' ').replace(/\s+/g, ' ')); if (peta[g]) { kena = peta[g]; pj = j; } }
      if (!kena) { g = polos(P[i]); var m = arah === 'i' ? /^(.{3,})(nya|ku|mu)$/.exec(g) : (K.akhiran && !/^ /.test(K.akhiran.nya) ? new RegExp('^(.{3,})(' + K.akhiran.nya + ')$') : /^(.{3,})(na|nya)$/).exec(g); if (m && peta[m[1]]) { kena = peta[m[1]]; pj = 1; akhir = m[2]; } }
      if (!kena) { o.push({ t: P[i], tetap: !!K.tetapK[polos(P[i])] }); i++; continue; }
      var pil = []; kena.forEach(function (x) { (arah === 'b' ? [x.i[0].replace(/\s*\(.*?\)/g, '')] : x.k[n]).forEach(function (t) { if (akhir) t = arah === 'b' ? t + 'nya' : K.akhiran ? t.replace(/'$/, /^['a-z]/.test(K.akhiran[akhir]) ? '' : "'") + K.akhiran[akhir] : akhir === 'nya' ? t + (K.bahasa !== 'Sunda' ? 'nya' : /(jeneng|padamel|pagawé|gawé|kadahar|inum|panang|patuang|padahar|kubur|babatur|rerencang|pangkulem|pamondok)an$/.test(t) ? 'ana' : 'na') : K.bahasa === 'Sunda' ? t + ' ' + (akhir === 'ku' ? (n ? 'abdi' : 'kuring') : (n ? 'anjeun' : 'manéh')) : t + akhir; t = besar(t, P[i]); if (pil.indexOf(t) < 0) pil.push(t); }); }); o.push({ t: pil[0], o: pil, asal: P.slice(i, i + pj).join('') }); i += pj;
    } return o;
  };
  if (!A.register) return;
  Object.keys(semua).forEach(function (id) { A.register(id, function (root) {
    var K = A.kamusSiap(semua[id]), q = function (s) { return root.querySelector(s); }, tab = document.querySelector('[data-jw-tabel]') || root, br = A.$$('[data-jw]', tab), kosong = tab.querySelector('[data-jw-kosong]'), cari = q('[data-cari]'), gol = q('[data-gol]');
    function saring() {
      var t = polos(cari.value.trim()), n = 0; br.forEach(function (e) { var ya = (!gol.value || e.dataset.g === gol.value) && (!t || e.dataset.jw.indexOf(t) >= 0); e.hidden = !ya; if (ya) n++; }); if (kosong) kosong.hidden = n > 0; A.$$('[data-jw-judul]', tab).forEach(function (e) { e.hidden = !br.some(function (b) { return !b.hidden && b.dataset.g === e.dataset.jwJudul; }); });
      var c = q('[data-ketemu]'); c.replaceChildren(); if (!t) return; var rapi = function (y) { return polos(y.replace(/\s*\(.*/, '')); }, l = K.L.map(function (x) { var s = x.i.concat.apply(x.i, x.k).map(rapi), v = s.indexOf(t) >= 0 ? 0 : s.some(function (y) { return y.indexOf(t) === 0; }) ? 1 : s.some(function (y) { return y.indexOf(t) >= 0; }) ? 2 : 9; return [v, x]; }).filter(function (z) { return z[0] < 9; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 6);
      l.forEach(function (z) { var x = z[1], kol = []; K.pendek.forEach(function (nm, i) { if (i === 0 || x.asli[i]) kol.push(h('dt', { text: nm }), h('dd', { text: x.k[i].join(', ') })); }); c.append(h('div', { class: 'jw-kartu' }, [h('b', { text: x.i.join(', ') }), h('dl', null, kol)])); }); if (!l.length) c.append(h('p', { class: 'hint', text: 'Belum ada di kamus ini. Coba kata lain yang artinya dekat.' }));
    }
    cari.addEventListener('input', saring); gol.addEventListener('change', saring); A.$$('[data-contoh]', root).forEach(function (b) { b.addEventListener('click', function () { cari.value = b.dataset.contoh; saring(); }); });
    // kalimat
    var ta = q('[data-kalimat]'), out = q('[data-hasil]'), dr = A.seg(root, 'jw-d', function () { ta.value = ta.dataset[dr.value] && ta.value === ta.dataset.lalu ? ta.dataset[dr.value] : ta.value; ta.dataset.lalu = ta.value; ubah(); }), si = A.seg(root, 'jw-s', ubah), kini = []; ta.dataset.lalu = ta.value;
    function ubah() {
      var tuju = dr.value === 'b' ? 0 : +si.value; q('[data-ragam]').hidden = dr.value === 'b' || K.kolom.length < 2; kini = A.kamusUbah(K, ta.value, dr.value, tuju); out.replaceChildren(); var asing = 0;
      kini.forEach(function (x) { if (x.tanda) { out.append(document.createTextNode(x.t)); return; } if (!x.o) { if (!x.tetap) asing++; out.append(h('span', { class: x.tetap ? 'jw-tetap' : 'jw-asing', title: x.tetap ? 'Dipakai apa adanya' : 'Belum ada di kamus', text: x.t })); return; } if (x.o.length < 2) { out.append(h('span', { title: x.asal, text: x.t })); return; } var b = h('button', { type: 'button', class: 'jw-pilih', title: x.asal + '. Klik untuk pilihan lain', text: x.t, onclick: function () { x.t = x.o[(x.o.indexOf(x.t) + 1) % x.o.length]; b.textContent = x.t; } }); out.append(b); });
      q('[data-catatan]').textContent = asing ? asing + ' kata bergaris bawah belum ada di kamus, jadi dibiarkan.' : ''; q('[data-kosonghasil]').hidden = !!ta.value.trim();
    }
    ta.addEventListener('input', ubah); q('[data-salin]').addEventListener('click', function () { if (!ta.value.trim()) return A.toast('Tulis kalimatnya dulu.'); A.copy(kini.map(function (x) { return x.t; }).join('')); });
    // latihan
    var S = null, no = 0, bn = 0, halus = K.kolom.length > 2; function acak(l) { return l.slice().sort(function () { return Math.random() - 0.5; }); }
    function soal() {
      var kl = halus ? (Math.random() < 0.5 ? 2 : 1) : 0, l = K.L.filter(function (x) { return halus ? polos(x.k[kl][0]) !== polos(x.k[0][0]) : polos(x.k[0][0]) !== polos(x.i[0].replace(/ \(.*/, '')); }), x = l[Math.floor(Math.random() * l.length)], b = x.k[kl][0], lain = acak(l.filter(function (z) { return z !== x && z.g === x.g && x.k[kl].indexOf(z.k[kl][0]) < 0; }).map(function (z) { return z.k[kl][0]; }).filter(function (v, i, a) { return v !== b && a.indexOf(v) === i; })).slice(0, 3);
      if (lain.length < 3) lain = lain.concat(acak(l.map(function (z) { return z.k[kl][0]; }).filter(function (v, i, a) { return v !== b && lain.indexOf(v) < 0 && a.indexOf(v) === i; })).slice(0, 3 - lain.length)); S = { b: b, x: x, usai: false };
      q('[data-ltanya]').textContent = halus ? 'Kata halus ' + (kl === 1 ? 'untuk diri sendiri' : 'untuk orang lain') + ' dari "' + x.k[0][0] + '" (' + x.i[0] + ') adalah …' : 'Bahasa ' + K.bahasa + ' dari "' + x.i[0] + '" adalah …'; q('[data-lpilih]').replaceChildren.apply(q('[data-lpilih]'), acak(lain.concat(b)).map(function (v) { return h('button', { type: 'button', text: v, onclick: function () { if (S.usai) return; S.usai = true; no++; var ya = v === b; if (ya) bn++; this.classList.add(ya ? 'ya' : 'salah'); A.$$('button', this.parentNode).forEach(function (e) { if (e.textContent === b) e.classList.add('ya'); }); q('[data-lket]').textContent = x.i.join(', ') + ': ' + K.pendek.map(function (nm, i) { return i === 0 || x.asli[i] ? x.k[i].join(' atau ') + (K.pendek.length > 1 ? ' (' + nm.toLowerCase().replace('banjar', 'Banjar') + ')' : '') : ''; }).filter(Boolean).join(', ') + '.'; q('[data-lskor]').textContent = 'Benar ' + bn + ' dari ' + no; q('[data-llagi]').hidden = false; } }); })); q('[data-lket]').textContent = ''; q('[data-llagi]').hidden = true;
    }
    q('[data-llagi]').addEventListener('click', soal); soal(); K.uji = function () { return S; };
    q('[data-xls]').addEventListener('click', async function () { A.busy(this, true, 'Membuat Excel…'); try { await A.skrip(['xlsx-tulis.js']); var kp = function (t) { return { v: t, tebal: 1, garis: 1, latar: '#DFE9FB' }; }, g = function (t) { return { v: t, garis: 1 }; }; A.save(await A.buatXlsx([{ nama: 'Kamus ' + K.bahasa, baris: [['Golongan', 'Indonesia'].concat(K.kolom).map(kp)].concat(K.L.map(function (x) { return [x.g, x.i.join(' / ')].concat(x.k.map(function (k) { return k.join(' / '); })).map(g); })), lebar: [28, 28].concat(K.kolom.map(function () { return 26; })), beku: 1 }], 'Kamus ' + K.bahasa), 'kamus-' + K.bahasa.toLowerCase() + '.xlsx'); } catch (e) { console.error(e); A.toast('Berkas Excel gagal dibuat.'); } A.busy(this, false); });
    ubah();
  }); });
})(typeof window !== 'undefined' ? window : globalThis);

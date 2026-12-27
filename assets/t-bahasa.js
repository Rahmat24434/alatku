/* Alatku: satu kalimat ke sepuluh bahasa daerah sekaligus. Memakai data kamus-*.js, jawa-data.js, dan mesin t-kamus.js. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, B = A.BAHASA = {};
  // urutan tampil: id kamus, nama, tautan
  B.U = [['kamus-krama', 'Jawa'], ['kamus-sunda', 'Sunda'], ['kamus-minang', 'Minang'], ['kamus-batak', 'Batak Toba'], ['kamus-bali', 'Bali'], ['kamus-madura', 'Madura'], ['kamus-aceh', 'Aceh'], ['kamus-bugis', 'Bugis'], ['kamus-banjar', 'Banjar'], ['kamus-dayak-ngaju', 'Dayak Ngaju']];
  // kalimat Jawa: Indonesia, ngoko, krama
  var FJ = [['Apa kabar?', 'Piye kabare?', 'Kados pundi kabaripun?'], ['Baik-baik saja.', 'Apik-apik wae.', 'Sae-sae kemawon.'], ['Mau ke mana?', 'Arep menyang ngendi?', 'Badhe tindak pundi?'], ['Sudah makan?', 'Wis mangan?', 'Sampun dhahar?'], ['Siapa namamu?', 'Sapa jenengmu?', 'Sinten asmanipun?'], ['Saya tidak tahu.', 'Aku ora ngerti.', 'Kula mboten mangertos.'], ['Rumahmu di mana?', 'Omahmu ing ngendi?', 'Dalemipun wonten pundi?'], ['Kamu dari mana?', 'Kowe saka ngendi?', 'Panjenengan saking pundi?'], ['Berapa harganya?', 'Pira regane?', 'Pinten reginipun?'], ['Saya mau membeli ini.', 'Aku arep tuku iki.', 'Kula badhe tumbas menika.'], ['Tunggu sebentar.', 'Enteni sedhela.', 'Sekedhap, nggih.'], ['Ayo pulang.', 'Ayo mulih.', 'Mangga kondur.'], ['Jangan marah.', 'Aja nesu.', 'Sampun duka.'], ['Saya lapar sekali.', 'Aku luwe banget.', 'Kula luwe sanget.'], ['Enak sekali.', 'Enak banget.', 'Eca sanget.'], ['Cantik sekali.', 'Ayu banget.', 'Ayu sanget.'], ['Aku cinta kamu.', 'Aku tresna kowe.', 'Kula tresna panjenengan.'], ['Terima kasih.', 'Matur nuwun.', 'Matur nuwun sanget.'], ['Selamat pagi.', 'Sugeng enjing.', ''], ['Selamat datang.', 'Sugeng rawuh.', ''], ['Maafkan saya.', 'Sepurane ya.', 'Nyuwun pangapunten.']];
  B.siap = function () {
    var K = A.KAMUS, J = A.JAWA; if (!K['kamus-krama']) { var D = {}, Q = {}; Object.keys(J.S || {}).forEach(function (k) { (Q[J.S[k]] = Q[J.S[k]] || []).push(k); }); J.L.forEach(function (x) { if (!x.n.length) return; (D[x.g] = D[x.g] || []).push([x.i].concat(Q[x.i] || []).join('/') + '|' + x.n.join('/') + '|' + x.k.join('/')); }); Object.keys(D).forEach(function (g) { D[g] = D[g].join('\n'); }); K['kamus-krama'] = { bahasa: 'Jawa', kolom: ['Ngoko', 'Krama'], pendek: ['Ngoko', 'Krama'], D: D, C: FJ, akhiran: { nya: 'ne', ku: 'ku', mu: 'mu' }, tetap: (J.T || []).join(' ') }; }
    return B.U.map(function (u) { return A.kamusSiap(K[u[0]]); });
  };
  // hasil: [{id, nama, k: [token], asing, sama}]
  B.semua = function (teks, halus) {
    var L = B.siap(); return B.U.map(function (u, i) { var K = L[i], n = !halus ? 0 : u[0] === 'kamus-sunda' ? 1 : Math.min(1, K.kolom.length - 1), k = A.kamusUbah(K, teks, 'i', n); return { id: u[0], nama: u[1], k: k, asing: k.filter(function (x) { return !x.tanda && !x.o && !x.tetap; }).length, utuh: !!(k[0] && k[0].utuh), tingkat: K.kolom.length > 1 }; });
  };
  if (!A.register) return;
  A.register('kamus-bahasa-daerah', function (root) {
    var h = A.h, ta = root.querySelector('[data-kalimat]'), out = root.querySelector('[data-hasil]'), ket = root.querySelector('[data-catatan]'), si = A.seg(root, 'bd-s', ubah), kini = [], tm = 0;
    function teks(x) { return x.k.map(function (z) { return z.t; }).join(''); }
    function ubah() {
      var t = ta.value.trim(); out.replaceChildren(); ket.textContent = ''; if (!t) { ket.textContent = 'Tulis satu kata atau kalimat.'; kini = []; return; } kini = B.semua(t, si.value === '1');
      kini.forEach(function (x) {
        var p = h('p', { class: 'bd-t' }); x.k.forEach(function (z) { if (z.tanda) return p.append(document.createTextNode(z.t)); if (!z.o) return p.append(h('span', { class: z.tetap ? '' : 'jw-asing', title: z.tetap ? '' : 'Belum ada di kamus', text: z.t })); if (z.o.length < 2) return p.append(h('span', { title: z.asal, text: z.t })); var b = h('button', { type: 'button', class: 'jw-pilih', title: z.asal + '. Klik untuk pilihan lain', text: z.t, onclick: function () { z.t = z.o[(z.o.indexOf(z.t) + 1) % z.o.length]; b.textContent = z.t; } }); p.append(b); });
        out.append(h('div', { class: 'bd-k', 'data-b': x.id }, [h('a', { class: 'bd-n', href: x.id + '.html', text: x.nama }), p, h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'aria-label': 'Salin bahasa ' + x.nama, text: 'Salin', onclick: function () { A.copy(teks(x)); } })]));
      });
      if (kini.some(function (x) { return x.asing; })) ket.textContent = 'Kata yang bergaris titik belum ada di kamus bahasa itu, jadi dibiarkan.';
    }
    ta.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(ubah, 120); }); A.$$('[data-frasa]', root).forEach(function (b) { b.addEventListener('click', function () { ta.value = b.textContent.trim(); ubah(); }); });
    root.querySelector('[data-salin]').addEventListener('click', function () { if (!kini.length) return A.toast('Tulis kalimatnya dulu.'); A.copy('Indonesia: ' + ta.value.trim() + '\n' + kini.map(function (x) { return x.nama + ': ' + teks(x); }).join('\n')); });
    ubah();
  });
})(typeof window !== 'undefined' ? window : globalThis);

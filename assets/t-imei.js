/* Alatku: memeriksa bentuk nomor IMEI dengan angka cek Luhn. Status pendaftarannya hanya bisa dilihat di situs resmi. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, I = A.IMEI = {};
  I.cek = function (s14) { var n = 0, i, d; for (i = 0; i < 14; i++) { d = +s14[i]; if (i % 2) { d *= 2; if (d > 9) d -= 9; } n += d; } return (10 - n % 10) % 10; };
  I.periksa = function (t) { var s = String(t).replace(/\D/g, ''); if (!s) return null; if (s.length === 16) return { s: s, sv: 1, tac: s.slice(0, 8), seri: s.slice(8, 14), imei: s.slice(0, 14) + I.cek(s) }; if (s.length !== 15) return { s: s, kurang: 15 - s.length }; return { s: s, ok: +s[14] === I.cek(s) && !/^(\d)\1+$/.test(s), harus: I.cek(s), tac: s.slice(0, 8), seri: s.slice(8, 14) }; };
  if (!A.register) return;
  A.register('cek-imei', function (root) {
    var h = A.h, q = function (s) { return root.querySelector(s); }, i = q('[data-imei]'); function gambar() {
      var R = I.periksa(i.value), o = q('[data-keluar]'); o.hidden = !R; if (!R) return; var j = q('[data-judul]'), k = q('[data-ket]'), r = q('[data-rinci]'), a = q('[data-lanjut]'); a.hidden = true; r.replaceChildren(); o.className = 'im-h';
      if (R.kurang) { j.textContent = R.kurang > 0 ? 'Baru ' + R.s.length + ' angka' : 'Terlalu panjang, ' + R.s.length + ' angka'; k.textContent = 'IMEI terdiri dari 15 angka. ' + (R.kurang > 0 ? 'Kurang ' + R.kurang + ' angka lagi.' : 'Periksa lagi salinannya.'); return; }
      if (R.sv) { j.textContent = 'Ini IMEISV, 16 angka'; k.textContent = 'Dua angka terakhirnya versi perangkat lunak. IMEI 15 angkanya: ' + R.imei + '.'; } else if (R.ok) { o.classList.add('ok'); j.textContent = 'Penulisannya benar'; k.textContent = 'Angka terakhirnya cocok dengan hitungan. Sekarang periksa pendaftarannya di situs resmi.'; a.hidden = false; } else { o.classList.add('salah'); j.textContent = 'Ada angka yang salah'; k.textContent = 'Untuk 14 angka di depannya, angka terakhir seharusnya ' + R.harus + ', bukan ' + R.s[14] + '. Salin ulang dari layar HP. Kalau angkanya memang begitu di kotak atau bodi HP, berhati-hatilah.'; }
      r.replaceChildren.apply(r, [['Kode model (TAC)', R.tac], ['Nomor seri', R.seri], ['Angka cek', R.s[14] || '-']].map(function (x) { return h('div', {}, [h('span', { text: x[0] }), h('b', { text: x[1] })]); })); }
    i.addEventListener('input', gambar); A.$$('[data-salinimei]', root).forEach(function (b) { b.addEventListener('click', function () { var s = i.value.replace(/\D/g, ''); if (s) A.copy(s); }); }); gambar();
  });
})(typeof window !== 'undefined' ? window : globalThis);

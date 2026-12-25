/* Alatku — daftar rujukan: pencarian di tabel dan daftar tautan. */
(function () {
  'use strict';
  var A = window.Alatku;
  function polos(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  ['kode-bank', 'plat-nomor', 'kode-telepon', 'layanan-resmi'].forEach(function (id) {
    A.register(id, function (root) {
      var q = root.querySelector('[data-cari]'), B = A.$$('[data-b]', root), kosong = root.querySelector('[data-kosong]'), T = B.map(function (b) { return polos(b.textContent + ' ' + (b.dataset.b || '')); });
      function saring() { var w = polos(q.value).split(/\s+/).filter(Boolean), n = 0; B.forEach(function (b, i) { var ok = w.every(function (x) { return T[i].indexOf(x) >= 0; }); b.hidden = !ok; if (ok) n++; }); A.$$('[data-grup]', root).forEach(function (g) { g.hidden = !A.$$('[data-b]', g).some(function (b) { return !b.hidden; }); }); kosong.hidden = n > 0; }
      q.addEventListener('input', saring); var p = new URLSearchParams(location.search).get('q'); if (p) { q.value = p.slice(0, 40); } if (q.value) saring();
      root.addEventListener('click', function (e) { var s = e.target.closest('[data-salin]'); if (s) A.copy(s.dataset.salin); });
    });
  });
})();

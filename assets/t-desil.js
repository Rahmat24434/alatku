/* Alatku: menampilkan arti desil yang dipilih. */
(function () {
  'use strict';
  var A = window.Alatku;
  A.register('cek-desil', function (root) {
    var b = A.$$('[data-ds]', root); b.forEach(function (e) { e.addEventListener('click', function () { b.forEach(function (x) { x.setAttribute('aria-pressed', String(x === e)); }); A.$$('[data-arti]', root).forEach(function (x) { x.hidden = x.dataset.arti !== e.dataset.ds; }); }); });
  });
})();

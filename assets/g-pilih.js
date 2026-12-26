/* Alatku: tombol pilih acak di halaman kumpulan game. */
(function () {
  'use strict';
  var A = window.Alatku; A.register('game-online', function (root) { var l = A.$$('.gm-kartu', root); root.querySelector('[data-acak]').addEventListener('click', function () { var n = 0, i = 0, b = this; b.disabled = true; var t = setInterval(function () { l.forEach(function (e) { e.classList.remove('kini'); }); i = Math.floor(Math.random() * l.length); l[i].classList.add('kini'); if (++n > 13) { clearInterval(t); setTimeout(function () { b.disabled = false; location.href = l[i].href; }, 550); } }, 80); }); });
})();

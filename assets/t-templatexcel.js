/* Alatku: galeri template Excel (saring, cari, lihat besar) dan daftar rumus Excel. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h;
  function galeri(root) {
    var q = function (s) { return root.querySelector(s); }, d = JSON.parse(q('[data-isi]').textContent), dg = q('[data-dialog]'), ks = A.$$('.xl-kartu', root), kel = '', ci = q('[data-cariinput]');
    function saring() { var t = ci ? ci.value.toLowerCase().trim().split(/\s+/).filter(Boolean) : [], n = 0; ks.forEach(function (k) { var ya = (!kel || k.dataset.k.split(' ').indexOf(kel) >= 0) && t.every(function (z) { return k.dataset.cari.indexOf(z) >= 0; }); k.hidden = !ya; if (ya) n++; }); q('[data-kosong]').hidden = !!n; }
    if (ci) { ci.addEventListener('input', saring); A.$$('[data-kel] button', root).forEach(function (b) { b.addEventListener('click', function () { kel = b.dataset.v; A.$$('[data-kel] button', root).forEach(function (z) { z.setAttribute('aria-pressed', z === b ? 'true' : 'false'); }); saring(); }); }); }
    A.$$('[data-buka]', root).forEach(function (b) { b.addEventListener('click', function () { var f = b.dataset.buka, z = d[f], w = q('[data-badan]'); w.replaceChildren(h('h2', { text: z.n }), h('p', { text: z.d }), h('ul', {}, z.l.map(function (t) { return h('li', { text: t }); })), h('a', { class: 'btn btn-primary', href: 'assets/excel/' + f + '.xlsx', download: f + '.xlsx', text: 'Unduh Excel' }), h('div', { class: 'xl-besar' }, z.g.map(function (g, i) { return h('figure', {}, [h('img', { src: 'assets/excel/pra/' + f + '-' + (i + 1) + '.webp', width: g[1], height: g[2], alt: 'Lembar ' + g[0] }), h('figcaption', { text: 'Lembar ' + g[0] })]); }))); if (dg.showModal) dg.showModal(); else dg.setAttribute('open', ''); dg.scrollTop = 0; }); }); q('[data-tutup]').addEventListener('click', function () { dg.close(); }); dg.addEventListener('click', function (e) { if (e.target === dg) dg.close(); });
  }
  ['template-excel', 'template-keuangan-excel', 'template-stok-barang', 'template-absensi', 'template-jadwal-kerja', 'template-slip-gaji', 'template-rab', 'template-nilai-siswa'].forEach(function (id) { A.register(id, galeri); });
  // mengganti pemisah tanpa menyentuh koma di dalam tanda kutip
  function ganti(r, p) { if (p === ',') return r; var o = '', k = false; for (var i = 0; i < r.length; i++) { var c = r[i]; if (c === '"') k = !k; o += c === ',' && !k ? ';' : c; } return o; }
  A.register('rumus-excel', function (root) {
    var q = function (s) { return root.querySelector(s); }, p = ';', l = A.$$('.rx', root); try { p = localStorage.getItem('alatku-pisah') === ',' ? ',' : ';'; } catch (e) { /* bawaan */ }
    function gb() { A.$$('[data-pisah] button', root).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === p ? 'true' : 'false'); }); A.$$('code[data-r]', root).forEach(function (c) { c.textContent = ganti(c.dataset.r, p); }); } A.$$('[data-pisah] button', root).forEach(function (b) { b.addEventListener('click', function () { p = b.dataset.v; try { localStorage.setItem('alatku-pisah', p); } catch (e) { /* penuh */ } gb(); }); }); gb();
    q('[data-cariinput]').addEventListener('input', function () { var t = this.value.toLowerCase().trim().split(/\s+/).filter(Boolean), n = 0; l.forEach(function (e) { var ya = t.every(function (z) { return e.dataset.cari.indexOf(z) >= 0; }); e.hidden = !ya; if (ya) n++; }); A.$$('.rx-kel', root).forEach(function (k) { k.hidden = !A.$$('.rx', k).some(function (e) { return !e.hidden; }); }); q('[data-kosong]').hidden = !!n; }); root.addEventListener('click', function (e) { var b = e.target.closest('[data-salin]'); if (b) A.copy(b.parentNode.querySelector('code').textContent); });
  });
})();

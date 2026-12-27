/* Alatku: daftar 195 negara. Mencari, menyaring, mengurutkan, dan menghafal dengan menutup kolom. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, N = A.NEGARA = {}, KW = N.KW = { S: 'Asia Tenggara', A: 'Asia', E: 'Eropa', F: 'Afrika', M: 'Amerika', O: 'Oseania' };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  N.susun = function (B, D) { var P = {}; D.d.forEach(function (x) { P[x[0]] = x; }); return B.map(function (b) { var x = P[b[0]]; return { k: b[0], n: b[1], w: b[2], i: b[3], u: x[1].map(function (i) { return D.u[i].slice(4); }), uk: x[1].map(function (i) { return D.u[i].slice(0, 3); }), b: x[2].map(function (i) { return D.b[i]; }), t: '+' + x[3] }; }); };
  N.baris = function (x, malas) { return '<tr data-k="' + x.k + '"><td><span class="ng-b"><img src="assets/bendera/' + x.k + '.webp" alt="" width="36" height="24"' + (malas ? ' loading="lazy"' : '') + '><b>' + esc(x.n) + '</b></span></td><td data-kol="i">' + esc(x.i) + '</td><td data-kol="u">' + esc(x.u.join(', ')) + ' <small>' + x.uk.join(', ') + '</small></td><td data-kol="b">' + esc(x.b.join(', ')) + '</td><td data-kol="t">' + x.t + '</td></tr>'; };
  if (!A.register) return;
  function pasang(root) {
    var q = function (s) { return root.querySelector(s); }, qa = function (s) { return [].slice.call(root.querySelectorAll(s)); }, D = N.susun(A.BND, A.NGR), ic = q('[data-saring]'), kw = q('[data-tabel]').dataset.tabel, tutup = {}, ur = q('[data-urut]');
    function v(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    function lukis() {
      var t = v(ic.value.trim()), pk = kw === 'S' ? ['S'] : kw === 'A' ? ['S', 'A'] : kw ? [kw] : null, L = D.filter(function (x) { return (!pk || pk.indexOf(x.w) >= 0) && (!t || [x.n, x.i, x.u.join(' '), x.uk.join(' '), x.b.join(' '), x.t].some(function (z) { return v(z).indexOf(t) >= 0; })); }), kk = ur.value; L.sort(function (a, b) { var p = kk === 'i' ? a.i : kk === 'u' ? a.u[0] : a.n, r = kk === 'i' ? b.i : kk === 'u' ? b.u[0] : b.n; return p.localeCompare(r, 'id') || a.n.localeCompare(b.n, 'id'); });
      q('tbody').innerHTML = L.map(function (x, i) { return N.baris(x, i > 12); }).join(''); q('[data-jumlah]').textContent = L.length + ' negara'; sembunyi(); q('[data-nihil]').hidden = L.length > 0;
    }
    function sembunyi() { ['i', 'u', 'b'].forEach(function (k) { qa('td[data-kol="' + k + '"]').forEach(function (td) { td.classList.toggle('ng-t', !!tutup[k]); if (tutup[k]) { td.tabIndex = 0; td.setAttribute('role', 'button'); td.setAttribute('aria-label', 'Tampilkan jawabannya'); } else { td.removeAttribute('tabindex'); td.removeAttribute('role'); td.removeAttribute('aria-label'); } }); }); }
    function buka(td) { td.classList.remove('ng-t'); td.removeAttribute('role'); td.removeAttribute('tabindex'); td.removeAttribute('aria-label'); }
    ic.addEventListener('input', lukis); ur.addEventListener('change', lukis); root.addEventListener('click', function (ev) {
      var td = ev.target.closest('td.ng-t'); if (td) return buka(td); var b = ev.target.closest('button'); if (!b) return; if (b.dataset.kw != null) { kw = b.dataset.kw; qa('[data-kw]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); lukis(); }
      else if (b.dataset.tutup) { tutup[b.dataset.tutup] = !tutup[b.dataset.tutup]; b.setAttribute('aria-pressed', String(tutup[b.dataset.tutup])); sembunyi(); } else if ('salin' in b.dataset) A.copy('Negara\tIbu kota\tMata uang\tKode\tBahasa\tKode telepon\n' + qa('tbody tr').map(function (r) { var x = D.filter(function (z) { return z.k === r.dataset.k; })[0]; return [x.n, x.i, x.u.join(', '), x.uk.join(', '), x.b.join(', '), x.t].join('\t'); }).join('\n'));
    }); root.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('ng-t')) { e.preventDefault(); buka(e.target); } });
    var h = decodeURIComponent(location.hash.slice(1)); if (h) { ic.value = h; lukis(); }
  }
  ['negara-di-dunia', 'negara-asean', 'negara-asia', 'negara-eropa', 'negara-afrika', 'negara-amerika', 'negara-oseania'].forEach(function (k) { A.register(k, pasang); });
})(typeof window !== 'undefined' ? window : globalThis);

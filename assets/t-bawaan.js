/* Alatku: daftar bawaan yang jumlahnya mengikuti pilihan. Dipakai semua halaman daftar bawaan. */
(function (w) {
  'use strict';
  var A = w.Alatku;
  // rumus kecil: suku dijumlah, tiap suku perkalian atau pembagian angka dan nama pilihan, batas atas ditulis <=n
  A.rumusBawaan = function (r, v) {
    if (typeof r === 'number') return r;
    var b = String(r).split('<='), n = b[0].split('+').reduce(function (a, s) {
      return a + s.split(/(?=[*/])/).reduce(function (x, f) { var o = /^[*/]/.test(f) ? f[0] : '*', k = f.replace(/^[*/]/, '').trim(), z = isNaN(+k) ? +v[k] || 0 : +k; return o === '/' ? x / (z || 1) : x * z; }, 1);
    }, 0);
    n = Math.ceil(n - 1e-9); return b[1] ? Math.min(n, +b[1]) : n;
  };
  A.syaratBawaan = function (s, v) { if (!s) return true; var p = s.split('='); return p.length < 2 ? !!v[p[0]] : p[1].split(',').indexOf(String(v[p[0]])) >= 0; };
  function rp(n) { return 'Rp' + Math.round(n || 0).toString().replace(/\B(?=(\d{3})+$)/g, '.'); }
  function kg(g) { return (Math.round(g / 100) / 10).toString().replace('.', ',') + ' kg'; }
  function pasang(id) {
    A.register(id, function (root) {
      var q = function (s) { return root.querySelector(s); }, C = JSON.parse(q('[data-atur]').textContent), KY = 'alatku:' + id, S = null;
      var h = function (t, a, k) { return A.h(t, a, (k || []).map(function (x) { return typeof x === 'number' ? String(x) : x; })); };
      try { S = JSON.parse(localStorage.getItem(KY)); } catch (e) { S = null; }
      if (!S || !S.v) S = { v: {}, c: {}, x: {}, t: [], h: {} }; C.opsi.forEach(function (o) { if (S.v[o.k] == null) S.v[o.k] = o.v; });
      function simpan() { try { localStorage.setItem(KY, JSON.stringify(S)); } catch (e) { /* abaikan */ } }
      A.$$('[data-o]', root).forEach(function (el) { var k = el.dataset.o; if (el.type === 'checkbox') el.checked = !!S.v[k]; else el.value = S.v[k]; el.addEventListener(el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input', function () { S.v[k] = el.type === 'checkbox' ? el.checked : el.tagName === 'SELECT' ? el.value : Math.max(+el.min || 0, Math.min(+el.max || 999, Math.round(+el.value) || 0)); simpan(); gambar(); }); });
      function daftar() {
        return C.kel.map(function (g, i) {
          var l = g[1].map(function (b) { return { k: i + ':' + b[0], n: b[0], j: A.rumusBawaan(b[1], S.v), g: b[2] || 0, c: b[3] || '', s: b[4] }; }).filter(function (b) { return A.syaratBawaan(b.s, S.v) && b.j > 0 && !S.x[b.k]; });
          S.t.forEach(function (b) { if (b.i === i) l.push({ k: 't:' + b.id, n: b.n, j: b.j, g: 0, c: '', milik: b.id }); }); return { n: g[0], l: l, i: i };
        }).filter(function (g) { return g.l.length || g.i >= C.kel.length; });
      }
      function satu(b) {
        var cek = h('input', { type: 'checkbox' }), nama = h('span', { class: 'bwn-n' }, [h('b', {}, [b.n]), b.c ? h('small', {}, [b.c]) : null].filter(Boolean)); cek.checked = !!S.c[b.k];
        cek.addEventListener('change', function () { if (cek.checked) S.c[b.k] = 1; else delete S.c[b.k]; simpan(); li.classList.toggle('sudah', cek.checked); ringkas(); });
        var kanan = [h('span', { class: 'bwn-j' }, [b.j > 1 || C.berat ? (b.j > 1 ? '× ' + b.j : '1') : ''])];
        if (C.harga) { var hr = h('input', { type: 'text', inputmode: 'numeric', class: 'bwn-h', placeholder: 'Rp', 'aria-label': 'Harga ' + b.n, autocomplete: 'off' }); hr.value = S.h[b.k] ? S.h[b.k].toString().replace(/\B(?=(\d{3})+$)/g, '.') : ''; hr.addEventListener('input', function () { var n = +hr.value.replace(/\D/g, '') || 0; if (n) S.h[b.k] = n; else delete S.h[b.k]; simpan(); ringkas(); }); hr.addEventListener('blur', function () { hr.value = S.h[b.k] ? S.h[b.k].toString().replace(/\B(?=(\d{3})+$)/g, '.') : ''; }); kanan.push(hr); }
        var li = h('li', { class: S.c[b.k] ? 'sudah' : '' }, [h('label', {}, [cek, nama])].concat(kanan, [h('button', { type: 'button', class: 'bwn-x', 'aria-label': 'Hapus ' + b.n, title: 'Hapus dari daftar', onclick: function () { if (b.milik) S.t = S.t.filter(function (t) { return t.id !== b.milik; }); else S.x[b.k] = 1; delete S.c[b.k]; simpan(); gambar(); } }, ['×'])]));
        return li;
      }
      function gambar() {
        var D = daftar(); q('[data-daftar]').replaceChildren.apply(q('[data-daftar]'), D.map(function (g) {
          var masuk = h('input', { type: 'text', placeholder: 'Tambah barang sendiri', maxlength: '60', 'aria-label': 'Tambah barang ke ' + g.n, autocomplete: 'off' });
          var f = h('form', { class: 'bwn-tambah' }, [masuk, h('button', { type: 'submit', class: 'btn btn-ghost btn-sm' }, ['Tambah'])]);
          f.addEventListener('submit', function (e) { e.preventDefault(); var t = masuk.value.trim(), m = /^(\d{1,3})\s+(.+)$/.exec(t); if (!t) return; S.t.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), i: g.i, n: m ? m[2] : t, j: m ? +m[1] : 1 }); simpan(); gambar(); var z = A.$$('.bwn-tambah input', root)[D.indexOf(g)]; if (z) z.focus(); });
          return h('section', { class: 'bwn-kel' }, [h('h2', { class: 'k-judul' }, [g.n]), h('ul', {}, g.l.map(satu)), f]);
        })); ringkas();
      }
      function ringkas() {
        var D = daftar(), s = 0, n = 0, b = 0, hg = 0; D.forEach(function (g) { g.l.forEach(function (x) { n++; if (S.c[x.k]) s++; b += x.g * x.j; hg += S.h[x.k] || 0; }); });
        q('[data-siap]').textContent = s + ' dari ' + n + ' siap'; q('[data-maju]').style.width = (n ? s / n * 100 : 0) + '%';
        var t = ''; if (C.berat) { t = 'Perkiraan berat ' + kg(b); if (S.v.bb) { var p = b / 1000 / S.v.bb * 100; t += ', ' + Math.round(p) + '% dari berat badanmu.' + (p > 25 ? ' Terlalu berat, kurangi atau bagi dengan teman.' : p > 20 ? ' Masih wajar, tetapi terasa berat untuk pemula.' : ' Nyaman dibawa.'); } else if (S.v.batas) t += b / 1000 > S.v.batas ? ', melebihi batas ' + S.v.batas + ' kg.' : ', sisa ' + kg(S.v.batas * 1000 - b) + ' dari batas bagasi.'; else if (id === 'tas-siaga-bencana') { var o = Math.max(1, S.v.orang); t += '. ' + (b / 1000 > o * 10 ? 'Bagi ke beberapa tas, dan simpan sebagian air di dekat pintu.' : 'Bagi ke dua tas supaya mudah dibawa.'); } else t += '.'; }
        if (C.harga) t = hg ? 'Jumlah belanja ' + rp(hg) : 'Tulis harga di samping barang untuk menjumlahkannya.'; q('[data-info]').textContent = t; q('[data-info]').hidden = !t; q('[data-kembali]').hidden = !Object.keys(S.x).length;
      }
      function judul() { return C.nama.replace(/^Daftar /, ''); }
      function lembar() {
        var GA = A.GA, L = [], k, y, kol, X = [14, 109]; function baru() { k = new GA.Kertas(); L.push(k); k.teks(judul(), 105, 18, 6.6, { b: 1, a: 'tengah' }); y = 30; kol = 0; } baru();
        function turun(n) { if (y + n > 284) { if (!kol) { kol = 1; y = 30; } else baru(); } }
        daftar().forEach(function (g) { if (!g.l.length) return; turun(20); k.teks(g.n, X[kol], y, 4.4, { b: 1 }); y += 6.6; g.l.forEach(function (b) { turun(6.4); k.kotak(X[kol], y - 3.4, 3.8, 3.8, 0.6, { garis: '#3a4152', tebal: 0.3 }); if (S.c[b.k]) k.garis(X[kol] + 0.7, y - 1.5, X[kol] + 3.1, y - 1.5, { tebal: 0.6 }); var t = b.n + (b.j > 1 ? ', ' + b.j : ''), m = 46; k.teks(t.length > m ? t.slice(0, m - 1) + '.' : t, X[kol] + 6, y, 3.7); y += 6.1; }); y += 4.6; });
        L.forEach(function (x, i) { x.teks((i + 1) + ' dari ' + L.length, 196, 291, 3, { a: 'kanan', w: '#6b7280' }); }); return L;
      }
      q('[data-pdf]').addEventListener('click', async function () { A.busy(this, true, 'Membuat PDF…'); try { A.save(await A.GA.pdf(lembar(), judul()), id + '.pdf'); } catch (e) { console.error(e); A.toast('PDF gagal dibuat. Coba lagi.'); } A.busy(this, false); });
      q('[data-print]').addEventListener('click', function () { A.GA.cetak(lembar()); });
      q('[data-salin]').addEventListener('click', function () { A.copy('*' + judul() + '*\n' + daftar().filter(function (g) { return g.l.length; }).map(function (g) { return '\n*' + g.n + '*\n' + g.l.map(function (b) { return (S.c[b.k] ? '✅ ' : '⬜ ') + b.n + (b.j > 1 ? ' (' + b.j + ')' : ''); }).join('\n'); }).join('\n')); });
      q('[data-kosong]').addEventListener('click', function () { S.c = {}; simpan(); gambar(); A.toast('Semua centang dikosongkan'); }); q('[data-kembali]').addEventListener('click', function () { S.x = {}; simpan(); gambar(); });
      gambar();
    });
  }
  (w.ALATKU_BAWAAN || ['tas-persalinan', 'perlengkapan-bayi', 'barang-bawaan-mudik', 'perlengkapan-naik-gunung', 'barang-bawaan-umrah', 'perlengkapan-kemah-pramuka', 'packing-list-liburan', 'perlengkapan-anak-kos', 'tas-siaga-bencana']).forEach(pasang);
})(window);

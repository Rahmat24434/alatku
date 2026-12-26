/* Mesin kalkulator Alatku. Satu kalkulator = daftar isian + fungsi hitung(v) yang mengembalikan hasil.
   Dipakai dua kali: di browser untuk menghitung, dan saat situs dibangun untuk menulis formulir serta contoh hasilnya ke HTML. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {};
  A._kalk = A._kalk || {};
  function e(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  A.esc = e;

  /* ---------- angka gaya Indonesia ---------- */
  // "1.500.000" = 1500000, "2,5" = 2.5, "2.5" = 2.5, "1.500" = 1500
  A.angka = function (t) {
    if (typeof t === 'number') return t;
    t = String(t == null ? '' : t).replace(/\s|Rp|%/gi, '');
    if (!t) return NaN;
    var neg = /^-/.test(t) ? -1 : 1; t = t.replace(/^[-+]/, '');
    if (t.indexOf(',') >= 0) t = t.replace(/\./g, '').replace(',', '.');
    else if ((t.match(/\./g) || []).length > 1 || /^[1-9]\d{0,2}\.\d{3}$/.test(t)) t = t.replace(/\./g, '');
    return /^\d*\.?\d+$|^\d+\.$/.test(t) ? neg * parseFloat(t) : NaN;
  };
  A.fmt = function (n, d) {
    if (n == null || !isFinite(n)) return '-';
    d = d == null ? (Math.abs(n) >= 100 ? 2 : 4) : d;
    var s = Number(n.toFixed(d)); if (Object.is(s, -0)) s = 0;
    var b = Math.abs(s).toFixed(d).split('.'), bul = b[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'), des = (b[1] || '').replace(/0+$/, '');
    return (s < 0 ? '-' : '') + bul + (des ? ',' + des : '');
  };
  A.rp = function (n, d) { return !isFinite(n) ? '-' : (n < 0 && Math.round(n) !== 0 ? '-' : '') + 'Rp' + A.fmt(Math.abs(n), d == null ? 0 : d); };
  // angka yang sangat besar atau kecil ditulis dengan pangkat sepuluh
  A.rapiSatuan = function (n) {
    if (n === 0) return '0';
    var a = Math.abs(n);
    if (a >= 1e15 || a < 1e-9) { var p = n.toExponential(4).split('e'); return A.fmt(+p[0], 4) + ' × 10^' + +p[1]; }
    return A.fmt(n, a >= 1000 ? 2 : a >= 1 ? 4 : Math.min(12, 4 - Math.floor(Math.log10(a))));
  };
  A.pct = function (n, d) { return A.fmt(n, d == null ? 2 : d) + '%'; };

  /* ---------- tanggal (tanpa zona waktu) ---------- */
  var BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  A.BULAN = BLN; A.HARI = HARI;
  A.tgl = function (t) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t || ''); if (!m) return null; var d = new Date(Date.UTC(+m[1], m[2] - 1, +m[3])); return d.getUTCDate() === +m[3] ? d : null; };
  A.iso = function (d) { return d.toISOString().slice(0, 10); };
  A.tambahHari = function (d, n) { return new Date(d.getTime() + n * 86400000); };
  A.bedaHari = function (a, b) { return Math.round((b - a) / 86400000); };
  A.tglPanjang = function (d, hari) { return (hari ? HARI[d.getUTCDay()] + ', ' : '') + d.getUTCDate() + ' ' + BLN[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
  A.hariIni = function () { var n = new Date(Date.now()); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); };
  A.jdn = function (d) { return Math.floor(d.getTime() / 86400000) + 2440588; };

  A.kalk = function (id, spec) {
    A._kalk[id] = spec;
    if (A.register) A.register(id, function (root) { jalankan(root, id, spec); });
  };

  /* ---------- HTML ---------- */
  function nilaiAwal(f) {
    if (typeof f.v === 'function') return f.v(A);
    return f.v == null ? '' : f.v;
  }
  function tampilAwal(f) {
    var v = nilaiAwal(f);
    if (f.t === 'rp' && v !== '') return A.fmt(+v, 0);
    if ((f.t === 'angka' || !f.t) && typeof v === 'number') return A.fmt(v, 6);
    return v;
  }
  function kolom(id, f) {
    var i = id + '--' + f.n, v = tampilAwal(f), label = '<label class="label" for="' + i + '">' + e(f.l) + '</label>', isi, hint = f.b ? '<p class="hint">' + f.b + '</p>' : '';
    var kapan = f.jika ? ' data-jika="' + e(f.jika) + '"' : '';
    if (f.t === 'pilih') isi = '<select id="' + i + '" name="' + f.n + '">' + f.o.map(function (o) { o = Array.isArray(o) ? o : [o, o]; return '<option value="' + e(o[0]) + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + e(o[1]) + '</option>'; }).join('') + '</select>';
    else if (f.t === 'seg') return '<div class="field wide"' + kapan + '><span class="label" id="' + i + '-l">' + e(f.l) + '</span><div class="seg" role="group" aria-labelledby="' + i + '-l" data-isian="' + f.n + '">' + f.o.map(function (o) { return '<button type="button" data-v="' + e(o[0]) + '" aria-pressed="' + (String(o[0]) === String(v)) + '">' + e(o[1]) + '</button>'; }).join('') + '</div>' + hint + '</div>';
    else if (f.t === 'centang') return '<div class="field"' + kapan + '><label class="check"><input type="checkbox" id="' + i + '" name="' + f.n + '"' + (v ? ' checked' : '') + '> ' + e(f.l) + '</label>' + hint + '</div>';
    else if (f.t === 'area') isi = '<textarea id="' + i + '" name="' + f.n + '" rows="' + (f.rows || 4) + '"' + (f.ph ? ' placeholder="' + e(f.ph) + '"' : '') + '>' + e(v) + '</textarea>';
    else {
      var tipe = f.t === 'tanggal' ? 'date' : f.t === 'jam' ? 'time' : 'text', mode = f.t === 'tanggal' || f.t === 'teks' || f.t === 'jam' ? '' : ' inputmode="' + (f.t === 'rp' ? 'numeric' : 'decimal') + '"';
      isi = '<input type="' + tipe + '" id="' + i + '" name="' + f.n + '" value="' + e(v) + '"' + mode + ' autocomplete="off"' + (f.t === 'rp' ? ' data-rp' : '') + (f.ph ? ' placeholder="' + e(f.ph) + '"' : '') + '>';
      if (f.t === 'rp' || f.p || f.s) isi = '<div class="unit">' + (f.t === 'rp' || f.p ? '<span>' + e(f.p || 'Rp') + '</span>' : '') + isi + (f.s ? '<span>' + e(f.s) + '</span>' : '') + '</div>';
    }
    return '<div class="field' + (f.lebar || f.t === 'area' ? ' wide' : '') + '"' + kapan + '>' + label + isi + (f.cip ? '<div class="chips" data-cip="' + f.n + '">' + f.cip.map(function (c) { return '<button type="button" data-v="' + e(Array.isArray(c) ? c[0] : c) + '">' + e(Array.isArray(c) ? c[1] : c) + '</button>'; }).join('') + '</div>' : '') + hint + '</div>';
  }
  A.kalkHasil = function (r) {
    if (!r) return '';
    if (r.galat) return '<p class="msg warn">' + e(r.galat) + '</p>';
    var h = '';
    if (r.utama != null) h += '<div class="k-utama">' + (r.label ? '<span class="k-label">' + e(r.label) + '</span>' : '') + '<strong>' + e(r.utama) + '</strong>' + (r.chip ? '<span class="chip ' + ({ ok: 'good', bad: 'crit' }[r.chip[0]] || r.chip[0]) + '">' + e(r.chip[1]) + '</span>' : '') + (r.ket ? '<span class="k-ket">' + e(r.ket) + '</span>' : '') + '</div>';
    if (r.html) h += r.html;
    if (r.rinci && r.rinci.length) h += '<dl class="k-rinci">' + r.rinci.map(function (x) { var kl = [x[2], /\S{20,}/.test(String(x[1])) ? 'pecah' : ''].filter(Boolean).join(' '); return '<div' + (kl ? ' class="' + kl + '"' : '') + '><dt>' + e(x[0]) + '</dt><dd>' + e(x[1]) + '</dd></div>'; }).join('') + '</dl>';
    if (r.langkah && r.langkah.length) h += '<div class="k-langkah"><h2>' + e(r.judulLangkah || 'Cara menghitungnya') + '</h2><ol>' + r.langkah.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ol></div>';
    (r.tabel ? [].concat(r.tabel) : []).forEach(function (t) { h += (t.judul ? '<h2 class="k-judul">' + e(t.judul) + '</h2>' : '') + A.tabel(t); });
    if (r.catatan) h += '<p class="k-catatan">' + (r.catatanHtml ? r.catatan : e(r.catatan)) + '</p>';
    return h;
  };
  A.tabel = function (t) {
    var kanan = t.kanan || [];
    return '<div class="gulung"><table class="tabel"><thead><tr>' + t.kepala.map(function (k, i) { return '<th' + (kanan.indexOf(i) >= 0 ? ' class="a"' : '') + '>' + e(k) + '</th>'; }).join('') + '</tr></thead><tbody>' + t.baris.map(function (b) {
      var aktif = b.aktif, s = b.sel || b;
      return '<tr' + (aktif ? ' class="aktif"' : '') + '>' + s.map(function (x, i) { return '<td' + (kanan.indexOf(i) >= 0 ? ' class="a"' : '') + '>' + e(x) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
  };
  function nilai(spec, ambil) {
    var v = {};
    spec.isian.forEach(function (f) { var x = ambil(f); v[f.n] = f.t === 'teks' || f.t === 'area' || f.t === 'pilih' || f.t === 'seg' || f.t === 'jam' || f.t === 'centang' ? x : f.t === 'tanggal' ? A.tgl(x) : A.angka(x); if ((f.t === 'pilih' || f.t === 'seg') && f.angka) v[f.n] = +x; });
    return v;
  }
  function hitung(spec, v) {
    try { return spec.hitung(v, A); } catch (err) { if (w.console) w.console.error(err); return { galat: 'Isian belum bisa dihitung. Periksa lagi angkanya.' }; }
  }
  A.kalkHtml = function (id, spec) {
    var v = nilai(spec, nilaiAwal), h = '<form class="opts" data-form novalidate>' + spec.isian.map(function (f) { return kolom(id, f); }).join('') + '</form>\n';
    if (spec.tombol) h += '<div class="actions"><button type="button" class="btn btn-primary" data-hitung>' + e(spec.tombol) + '</button></div>\n';
    h += '<div class="k-hasil" data-hasil aria-live="polite">' + (spec.tundaHasil ? '' : A.kalkHasil(hitung(spec, v))) + '</div>\n';
    h += '<div class="actions k-aksi"><button type="button" class="btn btn-ghost btn-sm" data-salin>Salin hasil</button>' + (spec.cetak ? '<button type="button" class="btn btn-ghost btn-sm" data-cetak>Cetak</button>' : '') + '<button type="button" class="btn btn-ghost btn-sm" data-ulang>Kembalikan contoh</button></div>\n';
    return h;
  };

  /* ---------- di browser ---------- */
  function jalankan(root, id, spec) {
    var form = root.querySelector('[data-form]'), out = root.querySelector('[data-hasil]'), KUNCI = 'kalk:' + id;
    function el(f) { return form.elements[f.n]; }
    function ambil(f) {
      if (f.t === 'seg') { var b = form.querySelector('[data-isian="' + f.n + '"] [aria-pressed="true"]'); return b ? b.dataset.v : ''; }
      return f.t === 'centang' ? el(f).checked : el(f).value;
    }
    function pasang(f, x) {
      if (f.t === 'seg') A.$$('[data-isian="' + f.n + '"] button', form).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === String(x))); });
      else if (f.t === 'centang') el(f).checked = !!x;
      else el(f).value = x;
    }
    function jika() {
      A.$$('[data-jika]', form).forEach(function (n) {
        // 'a=1|2' cocok salah satu nilai; '&' semua syarat harus cocok; ';' cukup salah satu kelompok
        n.hidden = !n.dataset.jika.split(';').some(function (g) { return g.split('&').every(function (c) { var m = c.split('='), f = spec.isian.filter(function (x) { return x.n === m[0]; })[0]; return m[1].split('|').indexOf(String(ambil(f))) >= 0; }); });
      });
      A.$$('[data-cip]', form).forEach(function (c) { var x = form.elements[c.dataset.cip].value; A.$$('button', c).forEach(function (b) { b.setAttribute('aria-pressed', String(A.angka(b.dataset.v) === A.angka(x) || b.dataset.v === x)); }); });
    }
    var tunda = 0;
    function hitungUlang(simpan) {
      jika();
      var r = hitung(spec, nilai(spec, ambil));
      if (r && r.then) { r.then(tulis); return; }
      tulis(r);
      if (simpan) try { var s = {}; spec.isian.forEach(function (f) { s[f.n] = ambil(f); }); sessionStorage.setItem(KUNCI, JSON.stringify(s)); } catch (err) { /* abaikan */ }
    }
    function tulis(r) { out.innerHTML = A.kalkHasil(r); if (spec.sesudah) spec.sesudah(out, r, nilai(spec, ambil), A); }
    form.addEventListener('submit', function (ev) { ev.preventDefault(); hitungUlang(true); });
    form.addEventListener('input', function (ev) {
      var t = ev.target;
      if (t.hasAttribute('data-rp')) {
        var kanan = t.value.length - (t.selectionStart || 0), d = t.value.replace(/\D/g, '').slice(0, 15);
        t.value = d ? A.fmt(+d, 0) : '';
        try { t.selectionStart = t.selectionEnd = Math.max(0, t.value.length - kanan); } catch (err) { /* abaikan */ }
      }
      if (spec.tombol) { jika(); return; }
      clearTimeout(tunda); tunda = setTimeout(function () { hitungUlang(true); }, t.tagName === 'TEXTAREA' ? 200 : 60);
    });
    form.addEventListener('change', function () { if (!spec.tombol) hitungUlang(true); else jika(); });
    form.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-v]'); if (!b) return;
      var s = b.closest('[data-isian]'), c = b.closest('[data-cip]');
      if (s) A.$$('button', s).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      if (c) { var n = form.elements[c.dataset.cip]; n.value = n.hasAttribute('data-rp') ? A.fmt(A.angka(b.dataset.v), 0) : b.dataset.v; }
      if (spec.saatPilih && s) spec.saatPilih(s.dataset.isian, b.dataset.v, function (n, x) { pasang(spec.isian.filter(function (f) { return f.n === n; })[0], x); }, A);
      if (spec.tombol) jika(); else hitungUlang(true);
    });
    var h = root.querySelector('[data-hitung]'); if (h) h.addEventListener('click', function () { hitungUlang(true); });
    root.querySelector('[data-salin]').addEventListener('click', function () { A.copy(out.innerText.replace(/\n{2,}/g, '\n').trim()); });
    var c = root.querySelector('[data-cetak]'); if (c) c.addEventListener('click', function () { window.print(); });
    root.querySelector('[data-ulang]').addEventListener('click', function () { spec.isian.forEach(function (f) { pasang(f, tampilAwal(f)); }); try { sessionStorage.removeItem(KUNCI); } catch (err) { /* abaikan */ } hitungUlang(false); });
    // isian dari alamat (?bb=60&tb=165), lalu isian terakhir di tab ini, lalu nilai awal yang bergantung tanggal hari ini
    var q = new URLSearchParams(location.search), simpanan = null;
    try { simpanan = JSON.parse(sessionStorage.getItem(KUNCI) || 'null'); } catch (err) { /* abaikan */ }
    spec.isian.forEach(function (f) { if (q.has(f.n)) pasang(f, q.get(f.n).slice(0, 200)); else if (simpanan && simpanan[f.n] != null) pasang(f, simpanan[f.n]); else if (typeof f.v === 'function') pasang(f, tampilAwal(f)); });
    if (spec.mulai) spec.mulai(root, function () { hitungUlang(false); }, A);
    hitungUlang(false);
  }
})(typeof window !== 'undefined' ? window : globalThis);

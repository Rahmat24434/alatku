/* Statistik kunjungan anonim untuk semua situs di urusanku.id
   (Alatku, Hitungku, SiapCPNS, CVku, PasFotoku, Suratku, Psikotesku, Tanahku, Pangkatku, Bendaharaku).

   Dicatat di GoatCounter tanpa cookie: alamat halaman, judul, situs perujuk, lebar layar,
   penanda pemakaian fitur, klik ke halaman dukungan Saweria, penekanan tombol bagikan hasil, dan klik
   tautan bertanda data-stat (masing-masing sekali per kunjungan halaman). Isi file, isian formulir, dan hasil
   hitungan TIDAK PERNAH dikirim. Dasbor: https://<KODE>.goatcounter.com

   Berkas ini juga memuat /aset/pantau.js: tombol suka, kolom komentar, dan catatan pesan error teknis.
   Nama alat yang terakhir dibuka disimpan di perangkat pengunjung sendiri (localStorage) dan tidak dikirim ke mana pun.

   Pemilik situs: buka halaman mana pun dengan akhiran #toggle-goatcounter (contoh:
   https://urusanku.id/alatku/#toggle-goatcounter) agar kunjungan dari browser itu
   tidak ikut dihitung. Buka lagi alamat yang sama untuk menghitungnya kembali. */
(function () {
  'use strict';
  var KODE = 'rahmat24434';
  var w = window, d = document;
  if (w.__rStatJalan) return;
  w.__rStatJalan = true;
  if (!KODE || location.hostname !== 'urusanku.id') return;
  var TUJUAN = 'https://' + KODE + '.goatcounter.com/count';

  // ---- error teknis ditampung dulu, dikirim oleh pantau.js; tombol suka dan komentar dimuat setelah halaman siap ----
  w.__rGalat = w.__rGalat || [];
  w.addEventListener('error', function (e) {
    if (!e.message || e.filename && e.filename.indexOf(location.origin) !== 0) return;
    w.__rGalat.push({ m: e.message.replace(/^Uncaught (Error: )?/, ''), l: (e.filename || '').replace(location.origin, '').split('?')[0] + ':' + e.lineno + ':' + e.colno });
  });
  w.addEventListener('unhandledrejection', function (e) {
    var r = e.reason;
    if (!(r instanceof Error)) return;
    var b = String(r.stack || '').split('\n').filter(function (x) { return x.indexOf(location.origin) >= 0; })[0] || '';
    if (b) w.__rGalat.push({ m: r.name + ': ' + r.message, l: b.replace(/^\s*at\s+/, '').replace(location.origin, '').replace(/\?v=\w+/g, '') });
  });
  function muatPantau() {
    var s = d.createElement('script');
    s.src = '/aset/pantau.js?v=1'; s.async = true;
    (d.head || d.documentElement).appendChild(s);
  }
  if (d.readyState === 'complete') setTimeout(muatPantau, 200);
  else w.addEventListener('load', function () { setTimeout(muatPantau, 200); });

  // ---- alat yang terakhir dibuka: hanya disimpan di perangkat pengunjung, untuk baris "Terakhir dibuka" di halaman depan ----
  function ingat() {
    try {
      if (w.self !== w.top) return;
      var p = location.pathname.replace(/index\.html$/, ''), h = d.querySelector('h1');
      if (!/^\/(alatku|hitungku|siapcpns|cvku|pasfotoku|suratku|psikotesku|tanahku|pangkatku|bendaharaku|baca|buku|makalah|perbaikan|lagu|hapus-akun|loker|kodepos|undangan|sim|dokumen)\//.test(p) || /\/(tentang|privasi|kebijakan-privasi)(\.html|\/)$/.test(p) || /^\/(alatku|baca|loker|undangan)\/$/.test(p)) return;
      var n = ((h && h.textContent) || d.title.split(/[:|]/)[0]).replace(/\s+/g, ' ').trim().slice(0, 60);
      var r = JSON.parse(localStorage.getItem('urusanku-riwayat') || '[]').filter(function (x) { return x && x.p !== p; });
      r.unshift({ p: p, n: n, t: Date.now() });
      localStorage.setItem('urusanku-riwayat', JSON.stringify(r.slice(0, 12)));
    } catch (e) { /* penyimpanan ditutup */ }
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', ingat); else ingat();

  function lewati() { try { return localStorage.getItem('skipgc') === 't'; } catch (e) { return false; } }
  function alih() {
    var jadiLewati = !lewati();
    try { if (jadiLewati) localStorage.setItem('skipgc', 't'); else localStorage.removeItem('skipgc'); } catch (e) { /* abaikan */ }
    pesan(jadiLewati ? 'Kunjungan dari browser ini tidak dihitung lagi di statistik.' : 'Kunjungan dari browser ini dihitung lagi di statistik.');
  }
  if (location.hash === '#toggle-goatcounter') alih();
  w.addEventListener('hashchange', function () { if (location.hash === '#toggle-goatcounter') alih(); });
  if (lewati()) return;
  try { if (w.self !== w.top) return; } catch (e) { return; }

  function pesan(t) {
    var tampil = function () {
      var el = d.createElement('div');
      el.textContent = t;
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;background:#1f2937;color:#fff;padding:10px 16px;border-radius:10px;font:600 14px/1.4 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25)';
      d.body.appendChild(el);
      setTimeout(function () { el.remove(); }, 4500);
    };
    if (d.body) tampil(); else d.addEventListener('DOMContentLoaded', tampil);
  }
  function jalur() {
    // memakai link canonical (bila di situs yang sama) seperti GoatCounter; tanpa query agar isian di URL tidak ikut
    var loc = location, c = d.querySelector('link[rel="canonical"][href]');
    if (c) { var a = d.createElement('a'); a.href = c.href; if (a.hostname === location.hostname) loc = a; }
    return loc.pathname || '/';
  }
  function judul() { return (d.title || '').replace(/\s+[|·]\s+[^|·]+$/, '').trim(); }
  function perujuk() {
    // hanya asal + jalur halaman perujuk; query dan tanda # dibuang agar isian di URL tidak ikut terkirim
    var r = d.referrer || '';
    if (!r) return '';
    try { var a = new URL(r); return a.origin + a.pathname; } catch (e) { return r.split(/[?#]/)[0]; }
  }
  function bot() {
    if (w.callPhantom || w._phantom || w.phantom) return 150;
    if (w.__nightmare) return 151;
    if (d.__selenium_unwrapped || d.__webdriver_evaluate || d.__driver_evaluate) return 152;
    if (navigator.webdriver) return 153;
    return 0;
  }
  function kirim(v) {
    if (lewati()) return;
    var q = { p: v.p, t: v.t, r: v.r, e: v.e ? 'true' : '', s: screen.width, b: bot(), rnd: Math.random().toString(36).slice(2, 7) };
    var u = TUJUAN + '?' + Object.keys(q).filter(function (k) { return q[k] !== '' && q[k] != null; })
      .map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
    try { if (navigator.sendBeacon && navigator.sendBeacon(u)) return; } catch (e) { /* jatuh ke gambar */ }
    var img = new Image(1, 1);
    img.src = u;
  }

  // ---- kunjungan halaman ----
  var halaman = jalur();
  var JUDUL = judul(); // diambil sekali saat halaman dibuka, sebelum ada isian apa pun
  function kunjungan() { kirim({ p: halaman, t: JUDUL, r: perujuk() }); }
  if (d.prerendering) d.addEventListener('prerenderingchange', kunjungan, { once: true });
  else kunjungan();

  // ---- pemakaian fitur: sekali per kunjungan halaman, tanpa isi apa pun ----
  var sudah = {};
  function peristiwa(jenis, label) {
    if (sudah[jenis]) return;
    sudah[jenis] = true;
    kirim({ p: jenis + halaman, t: label + ': ' + JUDUL, e: true });
  }
  function pakai() { peristiwa('pakai', 'Pakai'); }
  function luar(el) { return !!el.closest('header, nav, footer, [role="search"], .topbar, .rail, .rail-cat'); }
  var AKSI = /(^|\s)(mulai|hitung|ubah|kompres|gabung|pisah|putar|proses|buat|konversi|terapkan|cek|periksa|ambil|tambah|ganti|pilih foto|ambil foto|cetak|unduh|download|simpan|salin|kirim)/i;
  var UNDUH = /(^|\s)(unduh|download|cetak|print)/i;
  function isian(e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches('input, select, textarea')) return;
    if (t.type === 'file') { pakai(); return; }
    if (t.type === 'search' || /cari|search/i.test((t.id || '') + ' ' + (t.name || '')) || luar(t)) return;
    pakai();
  }
  d.addEventListener('change', isian, true);
  d.addEventListener('input', isian, true);
  d.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button, a, [role="button"], input[type="submit"], input[type="button"]') : null;
    if (!b) return;
    // tombol atau tautan bertanda data-stat dicatat dengan namanya sendiri, misalnya promo-siapcpns
    var nama = b.hasAttribute('data-stat') ? (b.getAttribute('data-stat') || '').replace(/[^a-z0-9-]/gi, '').slice(0, 30) : '';
    if (nama) peristiwa(nama, 'Klik ' + nama);
    // klik ke halaman dukungan Saweria dicatat di mana pun tautannya (termasuk header dan footer)
    if (b.tagName === 'A' && /(^|\.)saweria\.co$/i.test(b.hostname || '')) { peristiwa('saweria', 'Saweria'); return; }
    if (nama) return;
    // tombol "Bagikan hasil" (Psikotesku, SiapCPNS) ditandai data-bagikan; isi hasilnya tidak ikut dikirim
    if (b.hasAttribute('data-bagikan')) { peristiwa('bagikan', 'Bagikan'); return; }
    if (luar(b)) return;
    var teks = ((b.textContent || b.value || b.getAttribute('aria-label') || '') + '').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (b.tagName === 'A') {
      var href = b.getAttribute('href') || '';
      if (!b.hasAttribute('download') && !/^blob:|^data:/.test(href)) return; // tautan biasa = navigasi, bukan pemakaian
    }
    if (b.hasAttribute('download') || UNDUH.test(teks)) { pakai(); peristiwa('unduh', 'Unduh'); return; }
    if (b.hasAttribute('data-run') || AKSI.test(teks)) pakai();
  }, true);
})();

/* Alatku — alat teks: link WhatsApp, format nomor HP, operator, bandingkan teks, teks contoh, daftar pustaka, tulisan tangan. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h;

  /* ---------- nomor HP ---------- */
  // mengembalikan angka internasional tanpa plus: 62812...
  A.nomor62 = function (t) {
    var s = String(t || '').replace(/[^\d+]/g, ''), plus = s.charAt(0) === '+'; s = s.replace(/\D/g, '');
    if (!s) return '';
    if (plus) return s;
    if (s.slice(0, 2) === '00') return s.slice(2);
    if (s.charAt(0) === '0') return '62' + s.slice(1);
    if (s.charAt(0) === '8') return '62' + s;
    if (s.slice(0, 3) === '620') return '62' + s.slice(3);
    return s;
  };
  function sahHp(n) { return /^628\d{7,11}$/.test(n) || (n.slice(0, 2) !== '62' && /^\d{8,15}$/.test(n)); }
  A.register('link-wa', function (root) {
    var no = root.querySelector('[data-no]'), pesan = root.querySelector('[data-pesan]'), link = root.querySelector('[data-link]'), buka = root.querySelector('[data-buka]'), ket = root.querySelector('[data-ket]'), kanvas = root.querySelector('canvas'), kotak = root.querySelector('[data-kotak]');
    function lukis() {
      var n = A.nomor62(no.value), ok = sahHp(n), u = ok ? 'https://wa.me/' + n + (pesan.value.trim() ? '?text=' + encodeURIComponent(pesan.value.trim()) : '') : '';
      kotak.hidden = !ok; link.textContent = u; if (ok) buka.href = u;
      A.msg(ket, !no.value ? '' : ok ? 'Tujuan: +' + n.replace(/^(\d{2})(\d{3})(\d{4})(\d*)$/, '$1 $2-$3-$4') : 'Nomornya belum lengkap. Contoh: 0812 3456 7890.', ok ? '' : 'warn');
      if (ok) A.lib('qrcode').then(function (qr) { var q = qr(0, 'M'); q.addData(u); q.make(); var m = q.getModuleCount(), s = Math.max(4, Math.floor(560 / (m + 8))), x = kanvas.getContext('2d'); kanvas.width = kanvas.height = s * (m + 8); x.fillStyle = '#fff'; x.fillRect(0, 0, kanvas.width, kanvas.width); x.fillStyle = '#111'; for (var r = 0; r < m; r++) for (var c = 0; c < m; c++) if (q.isDark(r, c)) x.fillRect((c + 4) * s, (r + 4) * s, s, s); }).catch(function () { /* pesan terlalu panjang untuk QR */ });
    }
    no.addEventListener('input', lukis); pesan.addEventListener('input', lukis);
    root.addEventListener('click', function (e) {
      var c = e.target.closest('[data-pola]'); if (c) { pesan.value = c.dataset.pola; lukis(); }
      if (e.target.closest('[data-salin]')) A.copy(link.textContent);
      if (e.target.closest('[data-unduh]')) A.toBlob(kanvas, 'image/png').then(function (b) { A.save(b, 'qr-wa-' + A.nomor62(no.value) + '.png'); });
    });
    lukis();
  });
  A.register('ubah-08-jadi-62', function (root, p) {
    var isi = root.querySelector('[data-isi]'), out = root.querySelector('[data-keluar]'), ket = root.querySelector('[data-ket]'), ganda = root.querySelector('[data-ganda]'), f = A.seg(root, 'bentuk', lukis), hasil = [];
    function bentuk(n) { var i = n.slice(0, 2) === '62'; return f.value === 'plus' ? '+' + n : f.value === 'nol' ? (i ? '0' + n.slice(2) : '+' + n) : f.value === 'pisah' ? '+' + (i ? '62 ' + n.slice(2, 5) + '-' + n.slice(5, 9) + '-' + n.slice(9) : n) : n; }
    function lukis() {
      var ada = {}, salah = 0, sama = 0; hasil = [];
      isi.value.split(/\n|;/).forEach(function (b) {
        if (!b.trim()) return;
        var m = b.match(/(\+?[\d][\d\s().-]{7,20}\d)/); if (!m) { salah++; return; }
        var n = A.nomor62(m[1]); if (!sahHp(n)) { salah++; return; }
        if (ada[n]) { sama++; if (ganda.checked) return; }
        ada[n] = 1; hasil.push([n, b.replace(m[1], '').replace(/[,:|\t-]+/g, ' ').trim()]);
      });
      out.value = hasil.map(function (x) { return bentuk(x[0]); }).join('\n');
      ket.textContent = isi.value.trim() ? hasil.length + ' nomor jadi' + (sama ? ', ' + sama + ' nomor ganda' + (ganda.checked ? ' dibuang' : '') : '') + (salah ? ', ' + salah + ' baris tidak terbaca' : '') + '.' : '';
    }
    isi.addEventListener('input', lukis); ganda.addEventListener('change', lukis);
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-salin]')) A.copy(out.value);
      if (!hasil.length) return;
      if (e.target.closest('[data-koma]')) A.copy(hasil.map(function (x) { return bentuk(x[0]); }).join(','));
      if (e.target.closest('[data-vcf]')) A.save(new Blob([hasil.map(function (x, i) { var nm = (x[1] || 'Kontak ' + (i + 1)).replace(/[\r\n;,\\]/g, ' '); return 'BEGIN:VCARD\r\nVERSION:3.0\r\nN:;' + nm + ';;;\r\nFN:' + nm + '\r\nTEL;TYPE=CELL:+' + x[0] + '\r\nEND:VCARD\r\n'; }).join('')], { type: 'text/vcard' }), 'kontak.vcf');
    });
    lukis();
  });
  var OP = [['Telkomsel', '811 812 813 821 822 823 851 852 853'], ['Indosat', '814 815 816 855 856 857 858'], ['XL', '817 818 819 859 877 878'], ['Axis', '831 832 833 838'], ['Tri (3)', '895 896 897 898 899'], ['Smartfren', '881 882 883 884 885 886 887 888 889']];
  A.register('cek-operator', function (root) {
    var no = root.querySelector('[data-no]'), out = root.querySelector('[data-hasil]');
    function lukis() {
      var n = A.nomor62(no.value), a = n.slice(2, 5), o = OP.filter(function (x) { return x[1].split(' ').indexOf(a) >= 0; })[0];
      if (!/^628\d{2}/.test(n)) { out.innerHTML = no.value.trim() ? '<p class="msg warn">Tulis minimal empat angka pertama, misalnya 0812.</p>' : ''; return; }
      out.innerHTML = o ? '<div class="k-utama"><span class="k-label">0' + a + ' adalah nomor</span><strong>' + o[0] + '</strong><span class="k-ket">Awalan ' + o[0] + ': ' + o[1].split(' ').map(function (x) { return '0' + x; }).join(', ') + '.</span></div>' : '<p class="msg warn">Awalan 0' + a + ' tidak ada di daftar operator seluler Indonesia.</p>';
      A.$$('[data-op]', root).forEach(function (r) { r.className = o && r.dataset.op === o[0] ? 'aktif' : ''; });
    }
    no.addEventListener('input', lukis); lukis();
  });

  /* ---------- bandingkan teks ---------- */
  function beda(a, b) { // LCS dengan memotong awal dan akhir yang sama
    var awal = 0, ak = 0, out = [];
    while (awal < a.length && awal < b.length && a[awal] === b[awal]) awal++;
    while (ak < a.length - awal && ak < b.length - awal && a[a.length - 1 - ak] === b[b.length - 1 - ak]) ak++;
    var x = a.slice(awal, a.length - ak), y = b.slice(awal, b.length - ak), n = x.length, m = y.length, i, j;
    for (i = 0; i < awal; i++) out.push([0, a[i]]);
    if (n * m > 25e6) { x.forEach(function (s) { out.push([-1, s]); }); y.forEach(function (s) { out.push([1, s]); }); }
    else {
      var T = []; for (i = 0; i <= n; i++) T.push(new Uint32Array(m + 1));
      for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) T[i][j] = x[i] === y[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
      i = j = 0;
      while (i < n || j < m) { if (i < n && j < m && x[i] === y[j]) { out.push([0, x[i]]); i++; j++; } else if (i < n && (j >= m || T[i + 1][j] >= T[i][j + 1])) out.push([-1, x[i++]]); else out.push([1, y[j++]]); }
    }
    for (i = a.length - ak; i < a.length; i++) out.push([0, a[i]]);
    return out;
  }
  A.bedaTeks = beda;
  A.register('bandingkan-teks', function (root) {
    var a = root.querySelector('[data-a]'), b = root.querySelector('[data-b]'), out = root.querySelector('[data-hasil]'), ket = root.querySelector('[data-ket]'), abai = root.querySelector('[data-abai]'), s = A.seg(root, 'cara', lukis), t;
    function lukis() {
      out.textContent = ''; var x = a.value, y = b.value; if (!x && !y) { ket.textContent = ''; return; }
      if (abai.checked) { x = x.toLowerCase().replace(/[ \t]+/g, ' '); y = y.toLowerCase().replace(/[ \t]+/g, ' '); }
      var pecah = s.value === 'baris' ? function (t) { return t.split(/(?<=\n)/); } : s.value === 'huruf' ? function (t) { return Array.from(t); } : function (t) { return t.match(/\s+|[^\s]+/g) || []; };
      var d = beda(pecah(x), pecah(y)), plus = 0, minus = 0, kini = null, jenis = 9;
      d.forEach(function (v) {
        if (v[0] !== jenis) { jenis = v[0]; kini = h(jenis === 1 ? 'ins' : jenis === -1 ? 'del' : 'span'); out.appendChild(kini); }
        kini.textContent += v[1]; if (v[1].trim()) { if (v[0] === 1) plus++; if (v[0] === -1) minus++; }
      });
      ket.textContent = plus + minus ? plus + ' ' + s.value + ' ditambah, ' + minus + ' ' + s.value + ' dihapus.' : 'Kedua teks sama persis.';
    }
    [a, b].forEach(function (n) { n.addEventListener('input', function () { clearTimeout(t); t = setTimeout(lukis, 180); }); }); abai.addEventListener('change', lukis);
    root.querySelector('[data-tukar]').addEventListener('click', function () { var v = a.value; a.value = b.value; b.value = v; lukis(); });
    lukis();
  });

  /* ---------- teks contoh ---------- */
  var LATIN = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');
  var INDO = ['Pagi itu pasar sudah ramai sebelum matahari benar-benar terbit.', 'Ibu menata piring di meja sambil menunggu air mendidih.', 'Kereta berangkat tepat waktu dan bangku dekat jendela masih kosong.', 'Anak-anak berlari ke halaman begitu bel pulang berbunyi.', 'Hujan turun sebentar, lalu udara kembali segar.', 'Pak Darma memperbaiki sepeda tua di bawah pohon mangga.', 'Daftar belanja minggu ini lebih panjang dari biasanya.', 'Perahu kecil itu kembali membawa ikan yang cukup untuk dijual.', 'Surat dari kota tiba tiga hari lebih cepat.', 'Kami duduk di teras dan membicarakan rencana tahun depan.', 'Warung di ujung jalan selalu buka sampai larut malam.', 'Setiap halaman buku itu menyimpan catatan kecil di pinggirnya.', 'Listrik sempat padam, tetapi pekerjaan tetap selesai.', 'Nenek menyimpan resep itu di laci paling bawah.', 'Rapat dimulai pukul sembilan dan semua orang sudah siap.', 'Jalan menuju desa itu kini lebih mudah dilewati.'];
  A.register('lorem-ipsum', function (root) {
    var n = root.querySelector('[data-n]'), out = root.querySelector('[data-keluar]'), ket = root.querySelector('[data-ket]'), j = A.seg(root, 'jenis', buat), s = A.seg(root, 'satuan', buat), awal = root.querySelector('[data-awal]');
    function acak(a) { return a[Math.floor(Math.random() * a.length)]; }
    function kalimat() { if (j.value === 'indo') return acak(INDO); var k = 7 + Math.floor(Math.random() * 9), w = []; while (w.length < k) { var x = acak(LATIN); if (x !== w[w.length - 1]) w.push(x); } if (k > 10) w[4] += ','; w[0] = w[0].charAt(0).toUpperCase() + w[0].slice(1); return w.join(' ') + '.'; }
    function paragraf() { var k = 4 + Math.floor(Math.random() * 3), p = []; while (p.length < k) { var x = kalimat(); if (p.indexOf(x) < 0) p.push(x); } return p.join(' '); }
    function buat() {
      var k = Math.max(1, Math.min(s.value === 'kata' ? 5000 : 100, Math.round(+n.value) || 1)), t, i, a = [];
      for (i = 0; i < k; i++) a.push(s.value === 'paragraf' ? paragraf() : s.value === 'kalimat' ? kalimat() : j.value === 'indo' ? '' : acak(LATIN));
      if (s.value === 'kata' && j.value === 'indo') { a = []; while (a.length < k) a = a.concat(acak(INDO).split(' ')); a = a.slice(0, k); }
      t = a.join(s.value === 'paragraf' ? '\n\n' : ' ');
      if (awal.checked && j.value === 'latin') t = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' + t;
      out.value = t; ket.textContent = A.num(t.split(/\s+/).length) + ' kata, ' + A.num(t.length) + ' karakter.';
    }
    n.addEventListener('input', buat); awal.addEventListener('change', buat);
    root.addEventListener('click', function (e) { if (e.target.closest('[data-salin]')) A.copy(out.value); if (e.target.closest('[data-lagi]')) buat(); });
    buat();
  });

  /* ---------- daftar pustaka ---------- */
  var JENIS = {
    buku: [['penulis', 'Penulis', 'Pramoedya Ananta Toer'], ['tahun', 'Tahun terbit', '2005'], ['judul', 'Judul buku', 'Bumi Manusia'], ['edisi', 'Edisi (boleh kosong)', ''], ['kota', 'Kota terbit', 'Jakarta'], ['penerbit', 'Penerbit', 'Lentera Dipantara']],
    jurnal: [['penulis', 'Penulis', ''], ['tahun', 'Tahun', ''], ['judul', 'Judul artikel', ''], ['nama', 'Nama jurnal', ''], ['volume', 'Volume', ''], ['nomor', 'Nomor', ''], ['halaman', 'Halaman', ''], ['doi', 'DOI atau tautan', '']],
    web: [['penulis', 'Penulis atau lembaga', ''], ['tanggal', 'Tanggal terbit', '', 'date'], ['judul', 'Judul halaman', ''], ['nama', 'Nama situs', ''], ['url', 'Alamat (URL)', ''], ['akses', 'Tanggal diakses', '', 'date']],
    skripsi: [['penulis', 'Penulis', ''], ['tahun', 'Tahun', ''], ['judul', 'Judul', ''], ['tingkat', 'Jenis (Skripsi, Tesis, Disertasi)', 'Skripsi'], ['kampus', 'Perguruan tinggi', ''], ['kota', 'Kota', ''], ['url', 'Tautan repositori (boleh kosong)', '']]
  };
  var BL = A.BULAN || ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  function tglId(t) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t || ''); return m ? [+m[3], BL[m[2] - 1], m[1]] : null; }
  // "Budi Santoso; Siti Aminah" -> [{b:'Santoso',d:'Budi'}, ...]; lembaga ditulis dengan tanda petik
  function orang(t) { return String(t || '').split(/;|\s+dan\s+|\s+&\s+/i).map(function (x) { x = x.trim(); if (!x) return null; if (/^["“]/.test(x)) return { b: x.replace(/["“”]/g, ''), d: '' }; if (x.indexOf(',') > 0) { var k = x.split(','); return { b: k[0].trim(), d: k.slice(1).join(',').trim() }; } var w = x.split(/\s+/); return w.length === 1 ? { b: x, d: '' } : { b: w.pop(), d: w.join(' ') }; }).filter(Boolean); }
  function inisial(d) { return d.split(/[\s.]+/).filter(Boolean).map(function (x) { return x.charAt(0).toUpperCase() + '.'; }).join(' '); }
  function nama(o, g) {
    var n = o.length; if (!n) return '';
    if (g === 'apa') { var x = o.map(function (p) { return p.d ? p.b + ', ' + inisial(p.d) : p.b; }); return n === 1 ? x[0] : n <= 20 ? x.slice(0, -1).join(', ') + ', & ' + x[n - 1] : x.slice(0, 19).join(', ') + ', … ' + x[n - 1]; }
    if (g === 'harvard') { var y = o.map(function (p) { return p.d ? p.b + ', ' + inisial(p.d).replace(/ /g, '') : p.b; }); return n === 1 ? y[0] : n <= 3 ? y.slice(0, -1).join(', ') + ' dan ' + y[n - 1] : y[0] + ' dkk.'; }
    if (g === 'ieee') { var z = o.map(function (p) { return p.d ? inisial(p.d) + ' ' + p.b : p.b; }); return n === 1 ? z[0] : n <= 6 ? z.slice(0, -1).join(', ') + (n > 2 ? ',' : '') + ' dan ' + z[n - 1] : z[0] + ' dkk.'; }
    var a = o[0].d ? o[0].b + ', ' + o[0].d : o[0].b; // MLA dan Chicago: penulis pertama dibalik
    var lain = o.slice(1).map(function (p) { return p.d ? p.d + ' ' + p.b : p.b; });
    return n === 1 ? a : g === 'mla' && n > 2 ? a + ', dkk.' : n === 2 ? a + ', dan ' + lain[0] : a + ', ' + lain.slice(0, -1).join(', ') + ', dan ' + lain[lain.length - 1];
  }
  function titik(t) { t = String(t || '').trim(); return !t ? '' : /[.?!…]$/.test(t) ? t : t + '.'; }
  // hasil berupa HTML aman; <i> hanya untuk judul
  A.pustaka = function (j, d, g) {
    var e = A.esc || function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }, i = function (t) { return t ? '<i>' + e(t) + '</i>' : ''; }, P = e(nama(orang(d.penulis), g)), t = d.tanggal ? tglId(d.tanggal) : null, th = e(d.tahun || (t ? t[2] : '') || 't.t.'), ak = tglId(d.akses), J = d.judul || '', url = d.url || '', doi = d.doi ? (/^10\./.test(d.doi) ? 'https://doi.org/' + d.doi : d.doi) : '';
    function s() { return Array.prototype.slice.call(arguments).filter(Boolean).join(' '); }
    var V = d.volume ? (g === 'apa' ? i(d.volume) : e(d.volume)) + (d.nomor ? '(' + e(d.nomor) + ')' : '') : d.nomor ? '(' + e(d.nomor) + ')' : '';
    if (g === 'apa') {
      var T = '(' + (t ? t[2] + ', ' + t[0] + ' ' + t[1] : th) + ').';
      if (j === 'buku') return s(titik(P), T, i(J) + (d.edisi ? ' (Edisi ' + e(d.edisi) + ')' : '') + '.', titik(e(d.penerbit)));
      if (j === 'jurnal') return s(titik(P), T, titik(e(J)), i(d.nama) + (V ? ', ' + V : '') + (d.halaman ? ', ' + e(d.halaman) : '') + '.', e(doi));
      if (j === 'web') return s(titik(P || e(d.nama)), T, i(J) + '.', P && d.nama && d.nama !== d.penulis ? titik(e(d.nama)) : '', e(url));
      return s(titik(P), T, i(J), '[' + e(d.tingkat) + ', ' + e(d.kampus) + '].', e(url));
    }
    if (g === 'harvard') {
      if (j === 'buku') return s(P, '(' + th + ')', i(J) + '.', d.edisi ? 'Edisi ' + e(d.edisi) + '.' : '', titik((d.kota ? e(d.kota) + ': ' : '') + e(d.penerbit)));
      if (j === 'jurnal') return s(P, '(' + th + ')', '‘' + e(J) + '’,', i(d.nama) + (V ? ', ' + V : '') + (d.halaman ? ', hlm. ' + e(d.halaman) : '') + '.', doi ? 'Tersedia di: ' + e(doi) + '.' : '');
      if (j === 'web') return s(P || e(d.nama), '(' + th + ')', i(J) + '.', P && d.nama ? titik(e(d.nama)) : '', 'Tersedia di: ' + e(url) + (ak ? ' (Diakses: ' + ak.join(' ') + ')' : '') + '.');
      return s(P, '(' + th + ')', i(J) + '.', titik(e(d.tingkat)), titik(e(d.kampus)), url ? 'Tersedia di: ' + e(url) + '.' : '');
    }
    if (g === 'mla') {
      if (j === 'buku') return s(titik(P), i(J) + '.', d.edisi ? 'Edisi ' + e(d.edisi) + ',' : '', e(d.penerbit) + ', ' + th + '.');
      if (j === 'jurnal') return s(titik(P), '“' + titik(e(J)) + '”', i(d.nama) + (d.volume ? ', vol. ' + e(d.volume) : '') + (d.nomor ? ', no. ' + e(d.nomor) : '') + ', ' + th + (d.halaman ? ', hlm. ' + e(d.halaman) : '') + '.', doi ? titik(e(doi)) : '');
      if (j === 'web') return s(titik(P), '“' + titik(e(J)) + '”', i(d.nama) + ', ' + (t ? t.join(' ') : th) + ', ' + e(url.replace(/^https?:\/\//, '')) + '.', ak ? 'Diakses ' + ak.join(' ') + '.' : '');
      return s(titik(P), i(J) + '.', th + '.', e(d.kampus) + ', ' + titik(e(String(d.tingkat || '').toLowerCase())), url ? titik(e(url.replace(/^https?:\/\//, ''))) : '');
    }
    if (g === 'chicago') {
      if (j === 'buku') return s(titik(P), th + '.', i(J) + '.', d.edisi ? 'Edisi ' + e(d.edisi) + '.' : '', titik((d.kota ? e(d.kota) + ': ' : '') + e(d.penerbit)));
      if (j === 'jurnal') return s(titik(P), th + '.', '“' + titik(e(J)) + '”', i(d.nama) + (d.volume ? ' ' + e(d.volume) : '') + (d.nomor ? ' (' + e(d.nomor) + ')' : '') + (d.halaman ? ': ' + e(d.halaman) : '') + '.', doi ? titik(e(doi)) : '');
      if (j === 'web') return s(titik(P || e(d.nama)), th + '.', '“' + titik(e(J)) + '”', P && d.nama ? e(d.nama) + '.' : '', t ? t[0] + ' ' + t[1] + ' ' + t[2] + '.' : ak ? 'Diakses ' + ak.join(' ') + '.' : '', titik(e(url)));
      return s(titik(P), th + '.', '“' + titik(e(J)) + '”', e(d.tingkat) + ', ' + titik(e(d.kampus)), url ? titik(e(url)) : '');
    }
    if (j === 'buku') return s(P + ',', i(J) + (d.edisi ? ', edisi ' + e(d.edisi) : '') + '.', (d.kota ? e(d.kota) + ': ' : '') + e(d.penerbit) + ', ' + th + '.');
    if (j === 'jurnal') return s(P + ',', '“' + e(J) + ',”', i(d.nama) + (d.volume ? ', vol. ' + e(d.volume) : '') + (d.nomor ? ', no. ' + e(d.nomor) : '') + (d.halaman ? ', hlm. ' + e(d.halaman) : '') + ', ' + th + '.', doi ? 'Tersedia: ' + e(doi) : '');
    if (j === 'web') return s((P || e(d.nama)) + ',', '“' + e(J) + ',”', (P && d.nama ? i(d.nama) + ', ' : '') + (t ? t.join(' ') : th) + '.', 'Tersedia: ' + e(url) + (ak ? ' [Diakses: ' + ak.join(' ') + ']' : '') + '.');
    return s(P + ',', '“' + e(J) + ',”', e(d.tingkat) + ', ' + e(d.kampus) + (d.kota ? ', ' + e(d.kota) : '') + ', ' + th + '.', url ? 'Tersedia: ' + e(url) : '');
  };
  A.register('daftar-pustaka', function (root, p) {
    var form = root.querySelector('[data-form]'), pratinjau = root.querySelector('[data-pratinjau]'), daftar = root.querySelector('[data-daftar]'), semua = [], jenis = A.seg(root, 'jenis', bentuk), gaya = A.seg(root, 'gaya', lukis), KUNCI = 'alatku-pustaka';
    try { semua = JSON.parse(localStorage.getItem(KUNCI) || '[]') || []; } catch (e) { semua = []; }
    function bentuk() { form.textContent = ''; JENIS[jenis.value].forEach(function (f) { form.appendChild(h('div', { class: 'field' + (f[0] === 'judul' || f[0] === 'url' ? ' wide' : '') }, [h('label', { class: 'label', for: p + f[0], text: f[1] }), h('input', { type: f[3] || 'text', id: p + f[0], name: f[0], value: f[2] || null, autocomplete: 'off' })])); }); lukis(); }
    function ambil() { var d = {}; JENIS[jenis.value].forEach(function (f) { d[f[0]] = form.elements[f[0]].value.trim(); }); return d; }
    function bersih(t) { var n = h('div'); n.innerHTML = t; return n.textContent; }
    function isiHtml() { var x = semua.map(function (s) { return A.pustaka(s.j, s.d, gaya.value); }); if (gaya.value !== 'ieee') x.sort(function (a, b) { return bersih(a).localeCompare(bersih(b), 'id'); }); else x = x.map(function (t, i) { return '[' + (i + 1) + '] ' + t; }); return x; }
    function lukis() {
      pratinjau.innerHTML = A.pustaka(jenis.value, ambil(), gaya.value); daftar.textContent = '';
      isiHtml().forEach(function (t) { var li = h('li'); li.innerHTML = t; daftar.appendChild(li); });
      root.querySelector('[data-kotak]').hidden = !semua.length;
      try { localStorage.setItem(KUNCI, JSON.stringify(semua)); } catch (e) { /* abaikan */ }
    }
    function salin(html) {
      var isi = '<div style="font-family:\'Times New Roman\',serif;font-size:12pt">' + html.map(function (t) { return '<p style="margin:0 0 8pt 36pt;text-indent:-36pt">' + t + '</p>'; }).join('') + '</div>', polos = html.map(bersih).join('\n');
      if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([isi], { type: 'text/html' }), 'text/plain': new Blob([polos], { type: 'text/plain' }) })]).then(function () { A.toast('Tersalin. Tempel di Word.'); }, function () { A.copy(polos); });
      else A.copy(polos);
    }
    form.addEventListener('input', lukis);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-tambah]')) { var d = ambil(); if (!d.judul) { A.toast('Isi judulnya dulu.'); return; } semua.push({ j: jenis.value, d: d }); A.$$('input', form).forEach(function (n) { n.value = ''; }); lukis(); }
      if (e.target.closest('[data-salin1]')) salin([pratinjau.innerHTML]);
      if (e.target.closest('[data-salin]')) salin(isiHtml());
      if (e.target.closest('[data-buang]')) { semua.pop(); lukis(); }
    });
    bentuk();
  });
})();

/* Alatku: bagian bersama untuk catatan pesanan, servis, dan rental. Kartu order, baris isian berulang,
   kotak pembayaran, dan nota selebar 80 mm. Memakai buku-data.js. */
(function () {
  'use strict';
  var A = window.Alatku, BD = A.BD, H = BD.H, rp = BD.rp, btn = BD.btn, titik = BD.titik, BO = A.BO = {};

  // "Lewat 2 hari", "Hari ini", "Besok", atau tanggalnya
  BO.janji = function (tgl, awalan) { var d = BD.selisih(BD.kini(), tgl); return d < 0 ? 'Lewat ' + -d + ' hari' : d === 0 ? (awalan ? awalan + ' hari ini' : 'Hari ini') : d === 1 ? (awalan ? awalan + ' besok' : 'Besok') : (awalan ? awalan + ' ' : '') + BD.tgl(tgl); };
  BO.wa = function (teks, hp, pesan, kelas) { return H('a', { class: 'btn ' + (kelas || 'btn-ghost btn-sm'), href: BD.wa(hp, pesan), target: '_blank', rel: 'noopener', text: teks }); };

  // kartu order: { judul, no, sub, isi, st, w, ket, telat, tot, uang, utang, tombol }
  BO.kartu = function (k) {
    return H('article', { class: 'bo-k ' + (k.w || '') + (k.telat ? ' telat' : '') }, [
      H('div', { class: 'bo-a' }, [H('h3', { text: k.judul }), k.no ? H('span', { text: 'No. ' + k.no }) : null]), k.sub ? H('p', { class: 'bo-sub', text: k.sub }) : null, k.isi ? H('p', { text: k.isi }) : null,
      H('p', { class: 'bo-b' }, [H('span', { class: 'bo-s', text: k.st }), k.ket ? H('small', { text: k.ket }) : null]),
      k.tot == null ? null : H('p', { class: 'bo-u' }, [H('b', { text: rp(k.tot) }), k.uang ? H('small', { class: k.utang ? 'utang' : '', text: k.uang }) : null]), H('div', { class: 'bo-t' }, k.tombol),
    ]);
  };
  BO.utang = function (o) { return Math.max(0, (o.tot || 0) - (o.dp || 0)); };
  BO.ketUang = function (o) { var u = BO.utang(o); return !o.tot ? '' : u ? (o.dp ? 'kurang ' + rp(u) : 'belum dibayar') : 'lunas'; };
  BO.rinci = function (it) { return it.map(function (x) { return x.n + ' (' + titik(x.q) + (x.s ? ' ' + x.s : '') + ')'; }).join(', '); };
  BO.jumlah = function (it) { return it.reduce(function (a, x) { return a + Math.round(x.q * x.h); }, 0); };

  // baris isian berulang. o: { kolom: [{ k, l, j: 'teks'|'angka'|'uang'|'pilih', o, daftar, v }], isi, ubah, lengkap, tambah, kelas }
  var no = 0;
  BO.baris = function (o) {
    var w = H('div', { class: 'bo-it ' + (o.kelas || '') }, [H('div', { class: 'bo-b1 bo-h', 'aria-hidden': 'true' }, o.kolom.map(function (k) { return H('span', { text: k.l }); }))]), B = [], id = 'bo' + (++no), dl = [];
    o.kolom.forEach(function (k, i) { if (k.daftar) dl.push(H('datalist', { id: id + i }, k.daftar.map(function (z) { return H('option', { value: z }); }))); });
    function tambah(x) {
      var b = { x: x || {}, e: {} };
      var el = o.kolom.map(function (k, i) {
        var v = b.x[k.k] != null ? b.x[k.k] : k.v, e;
        if (k.j === 'pilih') { e = H('select', { 'aria-label': k.l }, k.o.map(function (z) { return H('option', { value: String(z[0]), text: z[1] }); })); if (v != null) e.value = String(v); } else {
          e = H('input', { type: 'text', 'aria-label': k.l, placeholder: k.l, autocomplete: 'off', maxlength: k.maks || 60, inputmode: k.j === 'uang' ? 'numeric' : k.j === 'angka' ? 'decimal' : 'text' }); if (k.daftar) e.setAttribute('list', id + i);
          e.value = v == null || v === '' ? '' : k.j === 'uang' ? (v ? titik(v) : '') : k.j === 'angka' ? titik(v) : v; if (k.j === 'uang') e.addEventListener('blur', function () { if (e.value.trim()) e.value = titik(BD.uang(e.value)); });
        }
        e.dataset.kol = k.k; b.e[k.k] = e; function u() { if (o.lengkap) o.lengkap(b.e, k.k); if (o.ubah) o.ubah(); } e.addEventListener('input', u); e.addEventListener('change', u); return e;
      });
      el.push(H('button', { type: 'button', class: 'bku-x', 'aria-label': 'Hapus baris', text: '×', onclick: function () { if (B.length < 2) { o.kolom.forEach(function (k) { if (k.j !== 'pilih') b.e[k.k].value = ''; }); } else { B.splice(B.indexOf(b), 1); b.el.remove(); } if (o.ubah) o.ubah(); } }));
      b.el = H('div', { class: 'bo-b1' }, el); B.push(b); w.append(b.el); return b;
    }
    (o.isi && o.isi.length ? o.isi : [null]).forEach(tambah);
    return { el: dl.concat([w, btn(o.tambah || 'Tambah baris', function () { var b = tambah(); b.e[o.kolom[0].k].focus(); })]), tambah: tambah, isi: function () { return B.map(function (b) { var v = {}; o.kolom.forEach(function (k) { var s = b.e[k.k].value; v[k.k] = k.j === 'uang' ? BD.uang(s) : k.j === 'angka' ? BD.angka(s) : s.trim(); }); return v; }); } };
  };

  // terima pembayaran untuk satu order; setelah(v) dipanggil sebelum disimpan
  BO.bayar = function (root, D, o, x) {
    x = x || {}; var u = BO.utang(o);
    BD.isian(root, { judul: x.judul || 'Terima bayaran', ya: x.ya || 'Simpan', kolom: [{ j: 'isi', isi: [H('p', {}, [H('b', { text: o.n }), u ? ', masih kurang ' + rp(u) + '.' : ', sudah lunas.'])] }, u ? { k: 'n', l: 'Dibayar sekarang (Rp)', j: 'uang', v: u } : null, u ? { k: 'c', l: 'Cara bayar', j: 'pilih', o: ['Tunai', 'Transfer', 'QRIS'], v: o.c } : null], simpan: function (v) { if (u) { if (v.n > u) return 'Lebih besar dari kekurangannya.'; o.dp = (o.dp || 0) + v.n; o.c = v.c; } if (x.setelah) x.setelah(); D.catat(); var s = BO.utang(o); A.toast(s ? 'Masih kurang ' + rp(s) + '.' : 'Lunas.'); } });
  };

  // ---------- nota 80 mm ----------
  // { toko, sub: [], judul, no, tgl, nama, ket: [], it: [{ a, b, c }], jum: [[label, nilai, tebal]], besar, kaki: [] }
  BO.struk = function (o) {
    var L = 68, sub = [], ket = [], kaki = [], t = 40; (o.sub || []).filter(Boolean).forEach(function (s) { sub = sub.concat(BD.potong(s, L, 3).slice(0, 2)); }); (o.ket || []).filter(Boolean).forEach(function (s) { ket = ket.concat(BD.potong(s, L + 2, 3.2).slice(0, 4)); }); (o.kaki || []).filter(Boolean).forEach(function (s) { kaki = kaki.concat(BD.potong(s, L, 3).slice(0, 6)); });
    var it = (o.it || []).map(function (x) { return { a: BD.potong(x.a, x.b ? L + 2 : 46, 3.4, 1).slice(0, 3), b: x.b, c: x.c }; });
    t += sub.length * 4 + ket.length * 4.3 + kaki.length * 4 + (o.jum || []).length * 5 + it.reduce(function (a, x) { return a + x.a.length * 4.3 + (x.b ? 5.2 : 1.6); }, 0) + (o.besar ? 8 : 0) + (o.nama ? 6 : 0) + (o.judul ? 6 : 0) + 14;
    var K = new A.GA.Kertas(80, t), y = 9, g = function () { K.garis(5, y - 2.8, 75, y - 2.8, { tebal: 0.25, garis: '#8b93a5' }); };
    BD.potong(o.toko || 'Nota', L, 5, 1).slice(0, 2).forEach(function (s) { K.teks(s, 40, y, 5, { b: 1, a: 'tengah' }); y += 5.6; }); y -= 0.6; sub.forEach(function (s) { K.teks(s, 40, y, 3, { a: 'tengah' }); y += 4; }); y += 2.6; g();
    if (o.judul) { K.teks(o.judul, 40, y + 1, 3.8, { b: 1, a: 'tengah' }); y += 6; } K.teks('No. ' + o.no, 5, y + 1, 3.6, { b: 1 }); K.teks(o.tgl || '', 75, y + 1, 3.4, { a: 'kanan' }); y += 6; if (o.nama) { K.teks(BD.potong(o.nama, L, 3.6)[0], 5, y, 3.6); y += 5; } ket.forEach(function (s) { K.teks(s, 5, y, 3.2); y += 4.3; }); y += 1.6; g();
    it.forEach(function (x) { x.a.forEach(function (s, i) { K.teks(s, 5, y + 1, 3.4, { b: 1 }); if (!x.b && !i) K.teks(x.c || '', 75, y + 1, 3.4, { a: 'kanan' }); y += 4.3; }); if (x.b) { K.teks(x.b, 5, y + 0.7, 3.2); K.teks(x.c || '', 75, y + 0.7, 3.4, { a: 'kanan' }); y += 5.2; } else y += 1.6; }); if (it.length) g();
    (o.jum || []).filter(Boolean).forEach(function (z) { K.teks(z[0], 5, y + 1, 3.6, { b: z[2] }); K.teks(z[1], 75, y + 1, 3.6, { a: 'kanan', b: z[2] }); y += 5; }); if ((o.jum || []).length) { y += 2.6; g(); } if (o.besar) { K.teks(o.besar, 40, y + 1.4, 3.6, { a: 'tengah', b: 1 }); y += 6; } kaki.forEach(function (s) { K.teks(s, 40, y + 0.8, 3, { a: 'tengah' }); y += 4; });
    K.t = Math.max(60, y + 4); return [K];
  };
  // baris jumlah yang umum di nota
  BO.jum = function (o, atas) { var u = BO.utang(o); return (atas || []).filter(Boolean).concat([['Total', rp(o.tot), 1], ['Dibayar', rp(o.dp || 0)], u ? ['Kurang', rp(u), 1] : ['LUNAS', '', 1]]); };
  // kotak nota: { judul, isi: [teks], pesan, hp, lembar, file, tambahan }
  BO.nota = function (root, x) { BD.lihat(root, x.judul, x.isi.filter(Boolean).map(function (t) { return typeof t === 'string' ? H('p', { text: t }) : t; }), (x.tambahan || []).concat([BO.wa('Kirim ke WhatsApp', x.hp, x.pesan, 'btn-ghost'), btn('Cetak', function () { BD.cetak(x.lembar); }, { class: 'btn btn-ghost' }), btn('Unduh PDF', function (e) { BD.unduhPdf(e.currentTarget, x.lembar, x.judul, x.file); }, { class: 'btn btn-primary' })])); };
  // tombol pilihan saringan: kembalikan fungsi untuk membaca pilihan
  BO.saring = function (root, awal, f) { var w = root.querySelector('[data-saring]'), s = awal; function g() { A.$$('button', w).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === s)); }); } w.addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b) { s = b.dataset.s; g(); f(s); } }); g(); return { get s() { return s; }, ke: function (x) { s = x; g(); } }; };
  // pelanggan lama: isi nomor HP otomatis
  BO.pelanggan = function (L) { var P = {}; L.forEach(function (x) { if (x.n) P[x.n] = x.hp || P[x.n] || ''; }); return P; };
  BO.isiHp = function (E, P) { E.n.addEventListener('change', function () { var h = P[E.n.value.trim()]; if (h && !E.hp.value) E.hp.value = h; }); };
})();

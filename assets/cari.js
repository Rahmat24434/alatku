/* Alatku: pencarian alat. Mengenal padanan kata ("bg" = latar), mengabaikan kata umum, dan tahan salah ketik. */
(function () {
  'use strict';
  function himp(s) { var o = {}; s.split(' ').forEach(function (x) { o[x] = 1; }); return o; }
  var HENTI = himp('saya mau ingin aku cara untuk dan yang di ke dari online gratis aplikasi alat html tool tools web situs website pakai tolong jadi menjadi dengan atau buatkan terbaru no tanpa'),
    LUNAK = himp('hitung menghitung hitungan kalkulator calculator buat bikin membuat pembuat cek tes test ubah mengubah konversi convert converter cari lihat daftar berapa hari ini sekarang contoh rumus otomatis cepat mudah generator maker editor edit hp laptop file dokumen a'),
    PADAN = {};
  'rundown:susunan,acara mc:pembawa,acara pewara:acara tahlil:doa,acara miraj:mikraj mikraj:miraj bracket:bagan turnamen:bagan,pertandingan liga:kompetisi,bagan klasemen:kompetisi,bagan pertandingan:bagan,turnamen gemini:chatgpt chatgpt:markdown,ai latex:rumus,markdown equation:rumus awalan:sambung akhiran:sambung kbbi:kata,ejaan galungan:bali kuningan:bali nyepi:bali purnama:bali tilem:bali pasaran:weton,jawa sdm:takaran sdt:takaran sendok:takaran loyang:resep sapi:ternak infus:tetesan aki:baterai baterai:aki gorden:gordyn,kain gordyn:gorden hordeng:gorden folio:bergaris partitur:not paranada:not ubinan:padi kurban:sapi surya:panel solar:surya,bbm lontara:bugis bugis:lontara jawi:melayu melayu:jawi gundul:melayu ipa:fisika,kimia ciong:shio imlek:shio jampel:jadwal roster:jadwal ngeja:membaca mengeja:membaca calistung:membaca,berhitung edukatif:edukasi balita:anak paud:anak tk:anak foto:gambar gambar:foto image:gambar,foto img:gambar,foto picture:foto jpeg:jpg kecilkan:kompres perkecil:kompres mengecilkan:kompres compress:kompres kompress:kompres resize:ukuran,kompres background:latar bg:latar latar:background merge:gabung satukan:gabung menggabungkan:gabung split:pisah pecah:pisah,bagi dolar:dollar,usd dollar:dolar,usd font:huruf,tulisan huruf:font,tulisan keren:aesthetic estetik:aesthetic spin:roda,undian undian:roda,kocok motor:cicilan,bensin mobil:cicilan,bensin hamil:lahir,hpl hpl:lahir potong:crop,pisah crop:potong lagu:audio,mp musik:audio,mp suara:audio,mikrofon wa:whatsapp whatsapp:wa mic:mikrofon mikropon:mikrofon mik:mikrofon wifi:internet,qr speedtest:kecepatan,internet speed:kecepatan password:sandi pasword:sandi sandi:password proteksi:kunci unlock:buka lock:kunci weton:jawa primbon:weton imt:bmi bmi:imt ttd:tanda signature:tanda sign:tanda barcode:qr,kode qr:barcode blur:sensor,buram buram:perjelas,sensor hd:perjelas jernih:perjelas menjernihkan:perjelas upscale:perjelas remini:perjelas remove:hapus delete:hapus hilangkan:hapus menghapus:hapus rotate:putar flip:cermin rupiah:uang excel:xlsx xlsx:excel xls:excel word:docx docx:word doc:word powerpoint:ppt ppt:powerpoint pptx:powerpoint ocr:teks salin:teks scan:pindai,scan scanner:scan camscanner:scan zip:arsip rar:arsip unzip:ekstrak collage:gabung kolase:gabung dadu:lempar koin:lempar timer:waktu alarm:jam umur:usia usia:umur listrik:token,kwh pln:listrik bensin:bbm bbm:bensin emoji:simbol simbol:symbol ktp:foto,scan materai:meterai video:mp mp3:audio translate:aksara slip:gaji capcut:video canva:foto photoshop:foto picsart:foto zikir:dzikir dzikir:zikir salat:sholat solat:sholat shalat:sholat hutang:utang pinjaman:utang,cicilan mens:haid menstruasi:haid quran:dzikir,doa'.split(' ').forEach(function (p) { p = p.split(':'); PADAN[p[0]] = p[1].split(','); });

  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])([0-9])/g, '$1 $2').replace(/([0-9])([a-z])/g, '$1 $2').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function akar(w) { // kemungkinan kata dasar: gabungkan -> gabung, memotong -> potong
    var o = [], b = [w.replace(/(kan|nya|lah)$/, ''), w.replace(/(an|i)$/, '')]; [w].concat(b).forEach(function (x) { var m; o.push(x); if ((m = /^(meny|peny)([aiueo].+)/.exec(x))) o.push('s' + m[2]); if ((m = /^(meng|peng)([aiueo].*)/.exec(x))) o.push(m[2], 'k' + m[2]); else if ((m = /^(meng|peng)(.+)/.exec(x))) o.push(m[2]); if ((m = /^(mem|pem)([aiueo].+)/.exec(x))) o.push('p' + m[2]); else if ((m = /^(mem|pem)(.+)/.exec(x))) o.push(m[2]); if ((m = /^(men|pen)([aiueo].+)/.exec(x))) o.push('t' + m[2]); else if ((m = /^(men|pen)(.+)/.exec(x))) o.push(m[2]); if ((m = /^(me|di|ber|ter|pe)(.+)/.exec(x))) o.push(m[2]); });
    return o.filter(function (x, i) { return x.length > 3 && x !== w && o.indexOf(x) === i; });
  }
  function jarak(a, b, batas) { // jarak ejaan, berhenti bila melebihi batas
    if (Math.abs(a.length - b.length) > batas) return batas + 1; var l = [], l2 = null, i, j; for (j = 0; j <= b.length; j++) l[j] = j;
    for (i = 1; i <= a.length; i++) { var k = [i], m = i; for (j = 1; j <= b.length; j++) { var c = Math.min(l[j] + 1, k[j - 1] + 1, l[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (l2 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c = Math.min(c, l2[j - 2] + 1); k[j] = c; if (c < m) m = c; } if (m > batas) return batas + 1; l2 = l; l = k; }
    return l[b.length];
  }

  // items: [{ nama, kata }] -> fungsi(q) yang mengembalikan [{ i, v }] dari yang paling cocok
  window.AlatkuCari = function (items) {
    var data = items.map(function (t) { var n = norm(t.nama).split(' '); return { n: n, k: norm(t.kata || '').split(' '), pjg: n.length }; }), kosa = null;
    function token(q) {
      var semua = norm(q).split(' ').filter(Boolean), isi = semua.filter(function (t) { return !HENTI[t]; }); if (!isi.length) isi = semua;
      var keras = isi.some(function (t) { return !LUNAK[t]; }); return isi.slice(0, 8).map(function (t) { return { q: [t].concat(PADAN[t] || []), lunak: keras && !!LUNAK[t] }; });
    }
    function kena(daftar, q, asli, penuh, awal) { var b = 0; for (var i = 0; i < daftar.length; i++) { var w = daftar[i]; if (w === q) b = Math.max(b, asli ? penuh : penuh * 0.6); else if (q.length >= 2 && w.indexOf(q) === 0) b = Math.max(b, asli ? awal : awal * 0.6); } return b; }
    function nilai(d, tk) { var tot = 0; for (var t = 0; t < tk.length; t++) { var b = 0; var bk = 0, bl = 0; tk[t].q.forEach(function (q, a) { var x = kena(d.n, q, !a, 4, 2.8), y = kena(d.k, q, !a, 2, 1.4); bl = Math.max(bl, x); bk = Math.max(bk, y); }); b = Math.max(bl, bk) + 0.3 * Math.min(bl, bk); if (!b) { if (tk[t].lunak) { tot -= 0.6; continue; } return 0; } tot += tk[t].lunak ? b * 0.6 : b; } return tot - d.pjg * 0.05; }
    function cocok(tk) { var o = []; data.forEach(function (d, i) { var v = nilai(d, tk); if (v > 0) o.push({ i: i, v: v }); }); return o; }
    function perbaiki(tk) {
      if (!kosa) { kosa = {}; data.forEach(function (d) { d.n.forEach(function (w) { if (w.length > 3) kosa[w] = (kosa[w] || 0) + 3; }); d.k.forEach(function (w) { if (w.length > 3) kosa[w] = (kosa[w] || 0) + 1; }); }); }
      var kt = Object.keys(kosa), ada = false, baru = tk.map(function (a) { var q = a.q[0]; if (q.length < 4 || a.q.length > 1 || kt.some(function (k) { return k.indexOf(q) === 0; })) return a; var ak = akar(q).filter(function (x) { return PADAN[x] || kt.some(function (k) { return k === x; }); })[0]; if (ak) { ada = true; return { q: [ak].concat(PADAN[ak] || []), lunak: !!LUNAK[ak] }; } var bt = q.length >= 7 ? 2 : 1, tb = null, nt = 99; kt.concat(Object.keys(PADAN)).forEach(function (k) { if (k.length < 4) return; var j = jarak(q, k, bt); if (j <= bt) { var n = j - Math.min(0.5, (kosa[k] || 0) / 60); if (n < nt) { nt = n; tb = k; } } }); if (!tb) return a; ada = true; return { q: [tb].concat(PADAN[tb] || []), lunak: a.lunak }; });
      return ada ? baru : null;
    }
    return function (q) {
      var tk = token(q), h; if (!tk.length) return []; h = cocok(tk);
      if (!h.length) { var t2 = perbaiki(tk); if (t2) { tk = t2; h = cocok(tk); } }
      if (!h.length && tk.length > 1) { var satu = tk.filter(function (a) { return !a.lunak; }).map(function (a) { return cocok([a]); }).filter(function (c) { return c.length; }).sort(function (a, b) { return a.length - b.length; }); if (satu.length) h = satu[0]; }
      return h.sort(function (a, b) { return b.v - a.v || a.i - b.i; });
    };
  };
})();

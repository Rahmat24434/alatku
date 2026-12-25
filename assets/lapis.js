/* Alatku: kanvas berlapis. Objek teks, gambar, bentuk, sensor, dan coretan yang bisa digeser, diputar, dan diubah
   ukurannya dengan jari atau mouse. Dipakai alat foto dan alat PDF. Koordinat objek memakai satuan gambar asli. */
(function () {
  'use strict';
  var A = window.Alatku;

  // ---------- huruf ----------
  // kunci: [nama, keluarga CSS, berkas woff2 (atau null), tebal bawaan]
  var HURUF = (A.HURUF = {
    poppins: ['Poppins', 'Alatku Poppins', 'huruf-poppins.woff2', 600],
    montserrat: ['Montserrat tebal', 'Alatku Montserrat', 'huruf-montserrat.woff2', 800],
    anton: ['Anton (meme)', 'Alatku Anton', 'huruf-anton.woff2', 400],
    bebas: ['Bebas Neue', 'Alatku Bebas', 'huruf-bebas.woff2', 400],
    playfair: ['Playfair', 'Alatku Playfair', 'huruf-playfair.woff2', 700],
    lobster: ['Lobster', 'Alatku Lobster', 'huruf-lobster.woff2', 400],
    pacifico: ['Pacifico', 'Alatku Pacifico', 'huruf-pacifico.woff2', 400],
    dancing: ['Dancing Script', 'Alatku Dancing', 'huruf-dancing.woff2', 700],
    sans: ['Arial', 'Alatku Sans', 'LiberationSans-Regular.ttf', 400],
    sansb: ['Arial tebal', 'Alatku Sans B', 'LiberationSans-Bold.ttf', 700],
    serif: ['Times New Roman', 'Alatku Serif', 'huruf-serif.woff2', 400],
    serifb: ['Times tebal', 'Alatku Serif B', 'huruf-serif-tebal.woff2', 700],
    mono: ['Courier', 'Alatku Mono', 'huruf-mono.woff2', 400],
    monob: ['Courier tebal', 'Alatku Mono B', 'huruf-mono-tebal.woff2', 700],
    sansi: ['Arial miring', 'Alatku Sans I', 'LiberationSans-Italic.ttf', 400],
    sansbi: ['Arial tebal miring', 'Alatku Sans BI', 'LiberationSans-BoldItalic.ttf', 700],
    serifi: ['Times miring', 'Alatku Serif I', 'huruf-serif-miring.woff2', 400],
    serifbi: ['Times tebal miring', 'Alatku Serif BI', 'huruf-serif-tebal-miring.woff2', 700],
    ttd1: ['Tulisan 1', 'Alatku Ttd1', 'tulis-homemade-apple.woff2', 400],
    ttd2: ['Tulisan 2', 'Alatku Ttd2', 'tulis-cedarville-cursive.woff2', 400],
    ttd3: ['Tulisan 3', 'Alatku Ttd3', 'tulis-over-the-rainbow.woff2', 400],
    ttd4: ['Tulisan 4', 'Alatku Ttd4', 'tulis-reenie-beanie.woff2', 400],
  });
  var sudah = {};
  A.muatHuruf = function (k) {
    var h = HURUF[k];
    if (!h || !h[2]) return Promise.resolve();
    if (sudah[k]) return sudah[k];
    var f = new FontFace(h[1], 'url("' + A.url(h[2]) + '")', { weight: '100 900' });
    sudah[k] = f.load().then(function (x) { document.fonts.add(x); }).catch(function () { delete sudah[k]; });
    return sudah[k];
  };
  A.fontCss = function (k, px) { var h = HURUF[k] || HURUF.poppins; return h[3] + ' ' + px + 'px "' + h[1] + '", "Hanken Grotesk", Arial, sans-serif'; };

  // ---------- teks ----------
  var uk = document.createElement('canvas').getContext('2d');
  function pecahBaris(o) {
    uk.font = A.fontCss(o.f, 100);
    var batas = o.lebar ? o.lebar / o.u * 100 : Infinity, out = [];
    String(o.kapital ? o.t.toUpperCase() : o.t).split('\n').forEach(function (p) {
      var kata = p.split(' '), b = '';
      kata.forEach(function (w) {
        var c = b ? b + ' ' + w : w;
        if (b && uk.measureText(c).width > batas) { out.push(b); b = w; } else b = c;
        // kata yang lebih panjang dari batas dipotong per huruf
        while (uk.measureText(b).width > batas && b.length > 1) { var n = b.length - 1; while (n > 1 && uk.measureText(b.slice(0, n)).width > batas) n--; out.push(b.slice(0, n)); b = b.slice(n); }
      });
      out.push(b);
    });
    return out;
  }
  A.ukurTeks = function (o) {
    o.br = pecahBaris(o);
    var w = 0;
    o.br.forEach(function (b) { w = Math.max(w, uk.measureText(b).width); });
    var pad = o.latar ? 0.28 : 0.06;
    o.w = Math.max(o.u * 0.4, w * o.u / 100 + o.u * pad * 2);
    o.h = o.br.length * o.u * (o.spasi || 1.22) + (o.latar ? o.u * 0.18 : 0);
    return o;
  };

  // ---------- menggambar satu objek (konteks sudah dalam satuan gambar asli) ----------
  function kotakBulat(c, x, y, w, h, r) { r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  A.kotakBulat = kotakBulat;
  function garisPena(c, ps, w, h) {
    c.beginPath();
    if (ps.length < 3) { c.moveTo(ps[0][0] * w, ps[0][1] * h); var z = ps[ps.length - 1]; c.lineTo(z[0] * w + 0.01, z[1] * h); return; }
    c.moveTo(ps[0][0] * w, ps[0][1] * h);
    for (var i = 1; i < ps.length - 1; i++) c.quadraticCurveTo(ps[i][0] * w, ps[i][1] * h, (ps[i][0] + ps[i + 1][0]) / 2 * w, (ps[i][1] + ps[i + 1][1]) / 2 * h);
    c.lineTo(ps[ps.length - 1][0] * w, ps[ps.length - 1][1] * h);
  }
  // Versi kabur atau kotak-kotak dari sumber, seluas kotak pembatas objek.
  function sensor(c, o, sb) {
    var cos = Math.abs(Math.cos(o.r || 0)), sin = Math.abs(Math.sin(o.r || 0)), bw = o.w * cos + o.h * sin, bh = o.w * sin + o.h * cos;
    var x0 = o.x - bw / 2, y0 = o.y - bh / 2, k = sb.k || 1; // k: piksel sumber per satuan gambar
    c.save();
    c.translate(o.x, o.y); c.rotate(o.r || 0); c.beginPath();
    if (o.bentuk === 'bulat') c.ellipse(0, 0, o.w / 2, o.h / 2, 0, 0, 7); else c.rect(-o.w / 2, -o.h / 2, o.w, o.h);
    c.rotate(-(o.r || 0)); c.translate(-o.x, -o.y);
    c.clip();
    if (o.cara === 'hitam') { c.fillStyle = o.warna || '#000'; c.fillRect(x0, y0, bw, bh); c.restore(); return; }
    var blok = Math.max(2, o.kuat), nw = Math.max(1, Math.round(bw / blok)), nh = Math.max(1, Math.round(bh / blok));
    if (o.cara === 'kabur') { nw = Math.max(1, Math.round(bw / blok * 1.6)); nh = Math.max(1, Math.round(bh / blok * 1.6)); }
    var t = A.canvas(bw * k, bh * k), tx = t.getContext('2d');
    tx.drawImage(sb.kanvas, x0 * k, y0 * k, bw * k, bh * k, 0, 0, t.width, t.height);
    var kecil = A.draw(t, nw, nh);
    if (o.cara === 'kabur') {
      while (kecil.width < bw * k / 2) { var b2 = A.canvas(kecil.width * 2, kecil.height * 2), bx = b2.getContext('2d'); bx.imageSmoothingQuality = 'high'; bx.drawImage(kecil, 0, 0, b2.width, b2.height); kecil = b2; }
      c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    } else c.imageSmoothingEnabled = false;
    c.drawImage(kecil, x0, y0, bw, bh);
    c.restore();
  }
  A.gambarObjek = function (c, o, sumber) {
    if (o.j === 'sensor') { if (sumber) sensor(c, o, sumber); return; }
    c.save();
    c.globalAlpha = o.a == null ? 1 : o.a;
    c.translate(o.x, o.y); if (o.r) c.rotate(o.r);
    var w = o.w, h = o.h;
    if (o.balik) c.scale(-1, 1);
    if (o.j === 'gambar') {
      if (o.kali) c.globalCompositeOperation = 'multiply';
      c.imageSmoothingQuality = 'high'; c.drawImage(o.im, -w / 2, -h / 2, w, h);
    } else if (o.j === 'teks') {
      if (o.latar) { c.fillStyle = o.latar; kotakBulat(c, -w / 2, -h / 2, w, h, o.u * 0.22); c.fill(); }
      c.font = A.fontCss(o.f, o.u); c.textBaseline = 'middle'; c.textAlign = o.rata || 'center'; c.lineJoin = 'round';
      var pad = o.latar ? o.u * 0.28 : o.u * 0.06, tx = o.rata === 'left' ? -w / 2 + pad : o.rata === 'right' ? w / 2 - pad : 0, lh = o.u * (o.spasi || 1.22), y0 = -(o.br.length - 1) / 2 * lh;
      if (o.bayang) { c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = o.u * 0.18; c.shadowOffsetY = o.u * 0.05; }
      o.br.forEach(function (b, i) {
        if (o.tepi) { c.strokeStyle = o.tepi; c.lineWidth = o.u * (o.tt || 0.14); c.strokeText(b, tx, y0 + i * lh); c.shadowColor = 'transparent'; }
        c.fillStyle = o.warna; c.fillText(b, tx, y0 + i * lh);
        if (o.garis) { var tw = c.measureText(b).width, lx = o.rata === 'left' ? tx : o.rata === 'right' ? tx - tw : -tw / 2; c.fillRect(lx, y0 + i * lh + o.u * 0.44, tw, Math.max(1, o.u * 0.06)); }
      });
    } else if (o.j === 'coret') {
      if (o.kali) c.globalCompositeOperation = 'multiply';
      c.strokeStyle = o.warna; c.lineWidth = o.tebal; c.lineCap = 'round'; c.lineJoin = 'round';
      c.translate(-w / 2, -h / 2); (o.jalur || [o.ps]).forEach(function (ps) { garisPena(c, ps, w, h); c.stroke(); });
    } else if (o.j === 'kotak' || o.j === 'bulat') {
      if (o.kali) c.globalCompositeOperation = 'multiply';
      c.beginPath();
      if (o.j === 'bulat') c.ellipse(0, 0, w / 2, h / 2, 0, 0, 7); else c.rect(-w / 2, -h / 2, w, h);
      if (o.isi) { c.fillStyle = o.isi; c.fill(); }
      if (o.warna && o.tebal) { c.strokeStyle = o.warna; c.lineWidth = o.tebal; c.stroke(); }
    } else if (o.j === 'garis' || o.j === 'panah') {
      c.strokeStyle = c.fillStyle = o.warna; c.lineWidth = o.tebal; c.lineCap = 'round';
      var kep = o.j === 'panah' ? Math.min(w * 0.45, o.tebal * 4.2) : 0;
      c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(w / 2 - kep * 0.7, 0); c.stroke();
      if (kep) { c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2 - kep, -kep * 0.55); c.lineTo(w / 2 - kep, kep * 0.55); c.closePath(); c.fill(); }
    } else if (o.j === 'centang' || o.j === 'silang') {
      c.strokeStyle = o.warna; c.lineWidth = Math.min(w, h) * 0.16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
      if (o.j === 'centang') { c.moveTo(-w * 0.36, h * 0.02); c.lineTo(-w * 0.1, h * 0.3); c.lineTo(w * 0.38, -h * 0.32); }
      else { c.moveTo(-w * 0.32, -h * 0.32); c.lineTo(w * 0.32, h * 0.32); c.moveTo(w * 0.32, -h * 0.32); c.lineTo(-w * 0.32, h * 0.32); }
      c.stroke();
    }
    c.restore();
  };

  // ---------- panggung ----------
  var BEBAS = { kotak: 1, bulat: 1, sensor: 1 }; // boleh dilebarkan dan ditinggikan terpisah
  A.lapis = function (kanvas, opsi) {
    opsi = opsi || {};
    var W = 1, H = 1, latar = null, sumber = null, ob = [], pilih = null, mode = null, lalu = [], nanti = [], s = 1, dpr = 1, ctx = kanvas.getContext('2d');
    var jadwal = 0, jari = {}, gerak = null, baru = null, seri = 1;
    kanvas.tabIndex = 0;
    if (!kanvas.getAttribute('aria-label')) kanvas.setAttribute('aria-label', 'Bidang sunting. Ketuk objek untuk memilih, seret untuk memindahkan.');
    var api = { zoom: 1, get objek() { return ob; }, get terpilih() { return pilih; }, get skala() { return s; } };

    function ukur() {
      var wadah = kanvas.parentNode, lebar = A.lebarIsi(wadah), maks = opsi.tinggiMaks ? opsi.tinggiMaks() : Math.max(280, window.innerHeight * 0.68);
      if (!lebar) return;
      var k = Math.min(lebar / W, maks / H, opsi.maksSkala || 6) * api.zoom;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      var cw = Math.round(W * k), ch = Math.round(H * k);
      kanvas.style.width = cw + 'px'; kanvas.style.height = ch + 'px';
      kanvas.width = Math.max(1, Math.round(cw * dpr)); kanvas.height = Math.max(1, Math.round(ch * dpr));
      s = kanvas.width / W;
    }
    function gambar() { if (!jadwal) jadwal = requestAnimationFrame(function () { jadwal = 0; lukis(); }); }
    function lukis() {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, kanvas.width, kanvas.height);
      if (latar) { ctx.imageSmoothingQuality = 'high'; latar(ctx, kanvas.width, kanvas.height); }
      ctx.setTransform(s, 0, 0, s, 0, 0);
      ob.forEach(function (o) { A.gambarObjek(ctx, o, sumber); });
      if (baru) A.gambarObjek(ctx, baru, sumber);
      if (opsi.atas) opsi.atas(ctx, s);
      if (pilih) bingkai();
    }
    // titik pegangan dalam koordinat lokal objek
    function pegangan(o) {
      var p = [['ukur', 1, 1], ['putar', 0, -1]];
      if (!opsi.tanpaHapus) p.push(['hapus', 1, -1]);
      if (BEBAS[o.j]) p.push(['kiriatas', -1, -1], ['kananbawah', 1, 1], ['kiribawah', -1, 1]);
      if (o.j === 'teks') p.push(['lebar', 1, 0]);
      if (o.j === 'garis' || o.j === 'panah') p = [['ujung', 1, 0], ['pangkal', -1, 0]].concat(opsi.tanpaHapus ? [] : [['hapus', 0, -1]]);
      return p;
    }
    function titik(o, p) {
      var jr = 13 * dpr / s, dx = p[1] * o.w / 2, dy = p[2] * o.h / 2;
      if (o.j === 'garis' || o.j === 'panah') { if (p[0] === 'hapus') dy = -jr * 2.4; else dy = 0; }
      else { if (p[1]) dx += p[1] * jr * 0.35; if (p[2]) dy += p[2] * jr * 0.35; if (p[0] === 'putar') dy -= jr * 1.9; }
      var c = Math.cos(o.r || 0), n = Math.sin(o.r || 0);
      return [o.x + dx * c - dy * n, o.y + dx * n + dy * c];
    }
    function bingkai() {
      var o = pilih, t = dpr / s, m = 3 * t;
      ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.r || 0);
      ctx.lineWidth = 1.6 * t; ctx.strokeStyle = '#fff'; ctx.strokeRect(-o.w / 2 - m, -o.h / 2 - m, o.w + m * 2, o.h + m * 2);
      ctx.setLineDash([5 * t, 4 * t]); ctx.strokeStyle = '#2f6fe0'; ctx.strokeRect(-o.w / 2 - m, -o.h / 2 - m, o.w + m * 2, o.h + m * 2);
      ctx.restore(); ctx.setLineDash([]);
      pegangan(o).forEach(function (p) {
        if (p[0] === 'kananbawah') return;
        var q = titik(o, p), r = (p[0] === 'hapus' || p[0] === 'putar' || p[0] === 'ukur' ? 11 : 7.5) * t;
        ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fillStyle = p[0] === 'hapus' ? '#d23b2f' : '#2f6fe0'; ctx.fill(); ctx.lineWidth = 2 * t; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.lineWidth = 1.8 * t; ctx.lineCap = 'round'; ctx.beginPath(); var a = r * 0.42;
        if (p[0] === 'hapus') { ctx.moveTo(q[0] - a, q[1] - a); ctx.lineTo(q[0] + a, q[1] + a); ctx.moveTo(q[0] + a, q[1] - a); ctx.lineTo(q[0] - a, q[1] + a); }
        else if (p[0] === 'putar') { ctx.arc(q[0], q[1], a * 1.05, -2.4, 2.0); ctx.moveTo(q[0] - a * 0.95, q[1] + a * 0.55); ctx.lineTo(q[0] - a * 0.35, q[1] + a * 1.2); ctx.lineTo(q[0] + a * 0.35, q[1] + a * 0.4); }
        else if (p[0] === 'ukur') { ctx.moveTo(q[0] - a, q[1] - a); ctx.lineTo(q[0] + a, q[1] + a); ctx.moveTo(q[0] + a, q[1] - a * 0.1); ctx.lineTo(q[0] + a, q[1] + a); ctx.lineTo(q[0] - a * 0.1, q[1] + a); }
        ctx.stroke();
      });
    }
    function posisi(e) { var r = kanvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
    function lokal(o, p) { var dx = p[0] - o.x, dy = p[1] - o.y, c = Math.cos(-(o.r || 0)), n = Math.sin(-(o.r || 0)); return [dx * c - dy * n, dx * n + dy * c]; }
    function kenaPegang(p, sentuh) {
      if (!pilih) return null;
      var bat = (sentuh ? 24 : 14) * dpr / s, terbaik = null, d0 = bat;
      pegangan(pilih).forEach(function (g) { var q = titik(pilih, g), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < d0) { d0 = d; terbaik = g[0]; } });
      return terbaik;
    }
    function kenaObjek(p, sentuh) {
      var m = (sentuh ? 10 : 4) * dpr / s;
      for (var i = ob.length - 1; i >= 0; i--) {
        var o = ob[i]; if (o.kunci) continue;
        var l = lokal(o, p), hh = Math.max(o.h / 2, o.j === 'garis' || o.j === 'panah' ? 8 * dpr / s : 0);
        if (Math.abs(l[0]) <= o.w / 2 + m && Math.abs(l[1]) <= hh + m) return o;
      }
      return null;
    }
    function salin(d) { return d.map(function (o) { return Object.assign({}, o); }); }
    function catat() { lalu.push(salin(ob)); if (lalu.length > 60) lalu.shift(); nanti = []; }
    function lapor(jenis) { if (opsi.onUbah) opsi.onUbah(pilih, jenis); }
    api.catat = catat;
    api.pilih = function (o) { if (pilih !== o) { pilih = o || null; if (opsi.onPilih) opsi.onPilih(pilih); } gambar(); };
    api.tambah = function (o, tanpaPilih) { catat(); o.id = seri++; if (o.x == null) { o.x = W / 2; o.y = H / 2; } o.r = o.r || 0; if (o.j === 'teks') A.ukurTeks(o); ob.push(o); if (!tanpaPilih) { pilih = null; api.pilih(o); } lapor('tambah'); gambar(); return o; };
    api.hapus = function (o) { o = o || pilih; if (!o) return; catat(); ob = ob.filter(function (x) { return x !== o; }); if (pilih === o) { pilih = null; if (opsi.onPilih) opsi.onPilih(null); } lapor('hapus'); gambar(); };
    api.ubah = function (sifat, tanpaCatat) { if (!pilih) return; if (!tanpaCatat) catat(); var w0 = pilih.w, h0 = pilih.h, tetap = pilih.j === 'teks' && pilih.rata !== 'center' && (!sifat.rata || sifat.rata === pilih.rata); Object.assign(pilih, sifat);
      if (pilih.j === 'teks') { A.ukurTeks(pilih); if (tetap && w0) { // teks rata kiri atau kanan: tepi dan baris pertamanya tidak ikut bergeser
        var gx = (pilih.w - w0) / 2 * (pilih.rata === 'right' ? -1 : 1), gy = (pilih.h - h0) / 2, c = Math.cos(pilih.r || 0), n = Math.sin(pilih.r || 0); pilih.x += gx * c - gy * n; pilih.y += gx * n + gy * c; } }
      lapor('ubah'); gambar(); };
    function pulih(dari, ke) { if (!dari.length) return; var id = pilih && pilih.id; ke.push(salin(ob)); ob = dari.pop(); pilih = ob.filter(function (o) { return o.id === id; })[0] || null; if (opsi.onPilih) opsi.onPilih(pilih); lapor('urung'); gambar(); }
    api.urung = function () { pulih(lalu, nanti); };
    api.ulang = function () { pulih(nanti, lalu); };
    api.naik = function (d) { if (!pilih) return; var i = ob.indexOf(pilih), j = Math.max(0, Math.min(ob.length - 1, i + d)); if (i === j) return; catat(); ob.splice(i, 1); ob.splice(j, 0, pilih); lapor('urut'); gambar(); };
    api.ganda = function () { if (!pilih) return; var o = Object.assign({}, pilih); o.x += 18 * dpr / s; o.y += 18 * dpr / s; api.tambah(o); };
    // mode: null (pilih) atau {j:'sensor'|'kotak'|'coret'|..., ...sifat bawaan}
    api.mode = function (m) { mode = m || null; kanvas.style.cursor = mode ? 'crosshair' : 'default'; if (mode) api.pilih(null); gambar(); };
    api.modeKini = function () { return mode; };
    api.isi = function (o) { W = o.W; H = o.H; latar = o.latar; sumber = o.sumber || null; ob = o.objek || []; pilih = null; lalu = o.lalu || []; nanti = []; gerak = baru = null; ukur(); if (opsi.onPilih) opsi.onPilih(null); gambar(); };
    api.riwayat = function () { return lalu; };
    api.segar = function () { ukur(); gambar(); };
    api.gambar = gambar;
    api.ekspor = function (c, k) { c.save(); c.setTransform(k, 0, 0, k, 0, 0); ob.forEach(function (o) { A.gambarObjek(c, o, sumber); }); c.restore(); };

    function mulaiBaru(p) {
      baru = Object.assign({ r: 0 }, mode); delete baru.sekali;
      if (mode.j === 'coret') { gerak = { cara: 'coret', ps: [p] }; baru.jalur = [[[0, 0]]]; perbaruiCoret(); }
      else { gerak = { cara: 'bentuk', p0: p }; baru.x = p[0]; baru.y = p[1]; baru.w = baru.h = 0; }
    }
    function perbaruiCoret() {
      var ps = gerak.ps, a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
      ps.forEach(function (p) { a = Math.min(a, p[0]); b = Math.min(b, p[1]); c = Math.max(c, p[0]); d = Math.max(d, p[1]); });
      var w = Math.max(c - a, 0.5), h = Math.max(d - b, 0.5);
      baru.x = a + w / 2; baru.y = b + h / 2; baru.w = w; baru.h = h;
      baru.jalur = [ps.map(function (p) { return [(p[0] - a) / w, (p[1] - b) / h]; })];
    }
    function turun(e) {
      if (e.button) return;
      kanvas.focus({ preventScroll: true });
      var p = posisi(e), sentuh = e.pointerType !== 'mouse';
      jari[e.pointerId] = p;
      var ids = Object.keys(jari);
      if (ids.length === 2 && pilih && !mode) { // dua jari: ubah ukuran dan putar
        var q = ids.map(function (i) { return jari[i]; });
        if (!gerak) catat();
        gerak = { cara: 'cubit', d0: Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]) || 1, a0: Math.atan2(q[1][1] - q[0][1], q[1][0] - q[0][0]), o0: Object.assign({}, pilih) };
        return;
      }
      if (ids.length > 1) return;
      if (mode) { try { kanvas.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } mulaiBaru(p); e.preventDefault(); gambar(); return; }
      var g = kenaPegang(p, sentuh), o;
      if (g === 'hapus') { api.hapus(); return; }
      if (g) { catat(); gerak = { cara: g, p0: p, o0: Object.assign({}, pilih) }; }
      else {
        o = kenaObjek(p, sentuh);
        if (!o) { api.pilih(null); return; }
        var sama = o === pilih; api.pilih(o); gerak = { cara: 'pindah', p0: p, o0: Object.assign({}, o), belum: true, sama: sama };
      }
      try { kanvas.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ }
      e.preventDefault();
    }
    function geser(e) {
      var p = posisi(e);
      if (!jari[e.pointerId]) { if (!mode && e.pointerType === 'mouse') { var g = kenaPegang(p); kanvas.style.cursor = g ? (g === 'putar' ? 'grab' : g === 'hapus' ? 'pointer' : 'nwse-resize') : kenaObjek(p) ? 'move' : 'default'; } return; }
      jari[e.pointerId] = p;
      if (!gerak) return;
      var o = pilih, o0 = gerak.o0;
      if (gerak.cara === 'coret') {
        (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).concat(e).forEach(function (x) { var t = posisi(x), z = gerak.ps[gerak.ps.length - 1]; if (Math.hypot(t[0] - z[0], t[1] - z[1]) > 1.2 * dpr / s) gerak.ps.push(t); });
        perbaruiCoret(); gambar(); return;
      }
      if (gerak.cara === 'bentuk') {
        var a = gerak.p0, dx = p[0] - a[0], dy = p[1] - a[1];
        if (baru.j === 'garis' || baru.j === 'panah') { baru.w = Math.hypot(dx, dy); baru.h = baru.tebal; baru.r = Math.atan2(dy, dx); }
        else { if (e.shiftKey) { var m = Math.max(Math.abs(dx), Math.abs(dy)); dx = m * Math.sign(dx || 1); dy = m * Math.sign(dy || 1); } baru.w = Math.abs(dx); baru.h = Math.abs(dy); }
        baru.x = a[0] + dx / 2; baru.y = a[1] + dy / 2; gambar(); return;
      }
      if (!o) return;
      if (gerak.cara === 'cubit') {
        var ids = Object.keys(jari); if (ids.length < 2) return;
        var q0 = jari[ids[0]], q1 = jari[ids[1]], k = Math.max(0.05, (Math.hypot(q0[0] - q1[0], q0[1] - q1[1]) || 1) / gerak.d0);
        skalakan(o, o0, k); o.r = tepatkan(o0.r + Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) - gerak.a0);
      } else if (gerak.cara === 'pindah') {
        if (gerak.belum) { if (Math.hypot(p[0] - gerak.p0[0], p[1] - gerak.p0[1]) < 3 * dpr / s) return; gerak.belum = false; catat(); }
        o.x = o0.x + p[0] - gerak.p0[0]; o.y = o0.y + p[1] - gerak.p0[1];
        if (opsi.jepit !== false) { o.x = Math.max(0, Math.min(W, o.x)); o.y = Math.max(0, Math.min(H, o.y)); }
        var t = 6 * dpr / s; if (Math.abs(o.x - W / 2) < t && !e.altKey) o.x = W / 2; if (Math.abs(o.y - H / 2) < t && !e.altKey) o.y = H / 2;
      } else if (gerak.cara === 'putar') {
        o.r = tepatkan(Math.atan2(p[1] - o.y, p[0] - o.x) + Math.PI / 2);
      } else if (gerak.cara === 'ujung' || gerak.cara === 'pangkal') {
        var si = gerak.cara === 'ujung' ? 1 : -1, c0 = Math.cos(o0.r), n0 = Math.sin(o0.r), dm = [o0.x - si * o0.w / 2 * c0, o0.y - si * o0.w / 2 * n0], vx = (p[0] - dm[0]) * si, vy = (p[1] - dm[1]) * si;
        o.w = Math.max(4, Math.hypot(vx, vy)); o.r = Math.atan2(vy, vx); o.x = (p[0] + dm[0]) / 2; o.y = (p[1] + dm[1]) / 2;
      } else if (gerak.cara === 'lebar') {
        var l = lokal(o0, p); o.lebar = Math.max(o.u * 1.2, Math.abs(l[0]) * 2 - o.u * (o.latar ? 0.56 : 0.12)); A.ukurTeks(o);
      } else if (BEBAS[o.j]) {
        var sx = gerak.cara === 'kiriatas' || gerak.cara === 'kiribawah' ? -1 : 1, sy = gerak.cara === 'kiriatas' ? -1 : 1, q = lokal(o0, p), tx = -sx * o0.w / 2, ty = -sy * o0.h / 2;
        var nw = Math.max(4, (q[0] - tx) * sx), nh = Math.max(4, (q[1] - ty) * sy), cx = tx + sx * nw / 2, cy = ty + sy * nh / 2, c = Math.cos(o0.r), n = Math.sin(o0.r);
        o.w = nw; o.h = nh; o.x = o0.x + cx * c - cy * n; o.y = o0.y + cx * n + cy * c;
      } else if (gerak.cara === 'ukur') {
        skalakan(o, o0, Math.max(0.03, Math.hypot(p[0] - o0.x, p[1] - o0.y) / (Math.hypot(o0.w, o0.h) / 2)));
      }
      lapor('gerak'); gambar();
    }
    function skalakan(o, o0, k) {
      if (o.j === 'teks') { o.u = Math.max(4, o0.u * k); if (o0.lebar) o.lebar = o0.lebar * k; A.ukurTeks(o); }
      else { var m = Math.max(k, 6 / Math.max(o0.w, o0.h)); o.w = o0.w * m; o.h = o0.h * m; if (o0.j === 'coret') o.tebal = o0.tebal * m; }
    }
    function tepatkan(r) { var d = Math.PI / 2, n = Math.round(r / d) * d; if (Math.abs(r - n) < 0.06) r = n; r = Math.atan2(Math.sin(r), Math.cos(r)); return Math.abs(r) < 1e-6 ? 0 : r; }
    function lepas(e) {
      delete jari[e.pointerId];
      if (!gerak) return;
      if (gerak.cara === 'cubit') { if (Object.keys(jari).length < 2) { gerak = null; lapor('selesai'); } return; }
      if (baru) {
        var b = baru, cukup = b.j === 'coret' || Math.max(b.w, b.h) > 6 * dpr / s; baru = null;
        var cara = mode; gerak = null;
        if (cukup) { if (cara.sekali) api.mode(null); api.tambah(b, !cara.sekali); } else gambar();
        if (opsi.onSelesaiGambar) opsi.onSelesaiGambar(cukup ? b : null);
        return;
      }
      var ketuk = gerak.cara === 'pindah' && gerak.belum && gerak.sama; gerak = null; lapor('selesai');
      if (ketuk && opsi.onKetuk) opsi.onKetuk(pilih);
    }
    kanvas.addEventListener('pointerdown', turun);
    kanvas.addEventListener('pointermove', geser);
    kanvas.addEventListener('pointerup', lepas);
    kanvas.addEventListener('pointercancel', lepas);
    // di layar sentuh halaman tetap bisa digulir kecuali jari menyentuh objek atau sedang menggambar
    kanvas.addEventListener('touchstart', function (e) {
      if (mode || e.touches.length > 1 && pilih) { e.preventDefault(); return; }
      var t = e.touches[0], p = posisi(t); if (kenaPegang(p, true) || kenaObjek(p, true)) e.preventDefault();
    }, { passive: false });
    kanvas.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && /^[zy]$/i.test(e.key)) { e.preventDefault(); if (/y/i.test(e.key) || e.shiftKey) api.ulang(); else api.urung(); return; }
      if (!pilih) return;
      var g = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], j = (e.shiftKey ? 12 : 2) * dpr / s;
      if (g) { e.preventDefault(); catat(); pilih.x += g[0] * j; pilih.y += g[1] * j; lapor('gerak'); gambar(); }
      else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); api.hapus(); }
      else if (e.key === 'Escape') api.pilih(null);
    });
    var tUkur; window.addEventListener('resize', function () { clearTimeout(tUkur); tUkur = setTimeout(function () { if (latar) api.segar(); }, 120); });
    return api;
  };

  // ---------- bidang potong (crop) ----------
  // opsi: { onUbah(kotak) }. isi({W, H, latar, rasio, bulat, kotak}); kotak dalam satuan gambar asli.
  A.potong = function (kanvas, opsi) {
    opsi = opsi || {};
    var W = 1, H = 1, latar = null, rasio = null, bulat = false, k = { x: 0, y: 0, w: 1, h: 1 }, s = 1, dpr = 1, ctx = kanvas.getContext('2d'), gerak = null, jadwal = 0;
    kanvas.tabIndex = 0; kanvas.style.touchAction = 'none';
    if (!kanvas.getAttribute('aria-label')) kanvas.setAttribute('aria-label', 'Bidang potong. Seret sudut atau tepi kotak, atau pakai tombol panah untuk menggeser.');
    var api = { get kotak() { return { x: Math.round(k.x), y: Math.round(k.y), w: Math.max(1, Math.round(k.w)), h: Math.max(1, Math.round(k.h)) }; } };
    function ukur() {
      var lebar = A.lebarIsi(kanvas.parentNode); if (!lebar) return;
      var z = Math.min(lebar / W, Math.max(260, window.innerHeight * 0.62) / H, 6); dpr = Math.min(2, window.devicePixelRatio || 1);
      kanvas.style.width = Math.round(W * z) + 'px'; kanvas.style.height = Math.round(H * z) + 'px';
      kanvas.width = Math.round(W * z * dpr); kanvas.height = Math.round(H * z * dpr); s = kanvas.width / W;
    }
    function gambar() { if (!jadwal) jadwal = requestAnimationFrame(function () { jadwal = 0; lukis(); }); }
    function lukis() {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, kanvas.width, kanvas.height); ctx.imageSmoothingQuality = 'high'; latar(ctx, kanvas.width, kanvas.height);
      var x = k.x * s, y = k.y * s, w = k.w * s, h = k.h * s;
      ctx.fillStyle = 'rgba(10,14,22,.58)'; ctx.beginPath(); ctx.rect(0, 0, kanvas.width, kanvas.height);
      if (bulat) ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2, true); else { ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.closePath(); }
      ctx.fill('evenodd');
      ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 1.5 * dpr; ctx.strokeRect(x, y, w, h);
      if (bulat) { ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7); ctx.stroke(); }
      else { ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = dpr; ctx.beginPath(); [1 / 3, 2 / 3].forEach(function (t) { ctx.moveTo(x + w * t, y); ctx.lineTo(x + w * t, y + h); ctx.moveTo(x, y + h * t); ctx.lineTo(x + w, y + h * t); }); ctx.stroke(); }
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2f6fe0'; ctx.lineWidth = 2 * dpr;
      titikTitik().forEach(function (t) { ctx.beginPath(); ctx.arc(t[1] * s, t[2] * s, (t[0].length === 2 ? 7.5 : 5.5) * dpr, 0, 7); ctx.fill(); ctx.stroke(); });
    }
    function titikTitik() {
      var x = k.x, y = k.y, w = k.w, h = k.h, t = [['ab', x, y], ['ak', x + w, y], ['bb', x, y + h], ['bk', x + w, y + h]];
      if (!rasio) t.push(['a', x + w / 2, y], ['b', x + w / 2, y + h], ['i', x, y + h / 2], ['k', x + w, y + h / 2]);
      return t;
    }
    function lapor() { if (opsi.onUbah) opsi.onUbah(api.kotak); }
    function pas(r) { // kotak terbesar dengan rasio r di tengah
      if (!r) return { x: W * 0.06, y: H * 0.06, w: W * 0.88, h: H * 0.88 };
      var w = Math.min(W, H * r) * 0.96, h = w / r; return { x: (W - w) / 2, y: (H - h) / 2, w: w, h: h };
    }
    api.isi = function (o) { W = o.W; H = o.H; latar = o.latar; rasio = o.rasio || null; bulat = !!o.bulat; k = o.kotak ? Object.assign({}, o.kotak) : pas(rasio); ukur(); gambar(); lapor(); };
    api.rasio = function (r) { rasio = r || null; if (rasio) { var cx = k.x + k.w / 2, cy = k.y + k.h / 2, w = Math.min(k.w, k.h * rasio, W, H * rasio); w = Math.max(w, Math.min(W, H * rasio) * 0.3); var h = w / rasio; k = { x: Math.max(0, Math.min(W - w, cx - w / 2)), y: Math.max(0, Math.min(H - h, cy - h / 2)), w: w, h: h }; } gambar(); lapor(); };
    api.penuh = function () { k = rasio ? pas(rasio) : { x: 0, y: 0, w: W, h: H }; if (rasio) { var w = Math.min(W, H * rasio), h = w / rasio; k = { x: (W - w) / 2, y: (H - h) / 2, w: w, h: h }; } gambar(); lapor(); };
    api.set = function (b) { k.w = Math.max(1, Math.min(W, b.w)); k.h = Math.max(1, Math.min(H, b.h)); k.x = Math.max(0, Math.min(W - k.w, b.x)); k.y = Math.max(0, Math.min(H - k.h, b.y)); gambar(); };
    api.segar = function () { ukur(); gambar(); };
    function posisi(e) { var r = kanvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
    function kena(p, sentuh) {
      var b = (sentuh ? 26 : 13) * dpr / s, g = null, d0 = b;
      titikTitik().forEach(function (t) { var d = Math.hypot(t[1] - p[0], t[2] - p[1]); if (d < d0) { d0 = d; g = t[0]; } });
      if (!g && p[0] > k.x && p[0] < k.x + k.w && p[1] > k.y && p[1] < k.y + k.h) g = 'geser';
      return g;
    }
    kanvas.addEventListener('pointerdown', function (e) {
      var p = posisi(e), g = kena(p, e.pointerType !== 'mouse');
      if (!g) { g = 'bk'; k = { x: Math.max(0, Math.min(W, p[0])), y: Math.max(0, Math.min(H, p[1])), w: 1, h: 1 }; }
      gerak = { g: g, p0: p, k0: Object.assign({}, k) }; try { kanvas.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } e.preventDefault(); kanvas.focus({ preventScroll: true });
    });
    var KUR = { ab: 'nwse-resize', bk: 'nwse-resize', ak: 'nesw-resize', bb: 'nesw-resize', a: 'ns-resize', b: 'ns-resize', i: 'ew-resize', k: 'ew-resize', geser: 'move' };
    kanvas.addEventListener('pointermove', function (e) {
      var p = posisi(e); if (!gerak) { kanvas.style.cursor = KUR[kena(p)] || 'crosshair'; return; }
      var o = gerak.k0, dx = p[0] - gerak.p0[0], dy = p[1] - gerak.p0[1], g = gerak.g, min = Math.max(4, 14 * dpr / s);
      if (g === 'geser') { k.x = Math.max(0, Math.min(W - o.w, o.x + dx)); k.y = Math.max(0, Math.min(H - o.h, o.y + dy)); }
      else {
        var x1 = o.x, y1 = o.y, x2 = o.x + o.w, y2 = o.y + o.h, kiri = g === 'ab' || g === 'bb' || g === 'i', kanan = g === 'ak' || g === 'bk' || g === 'k', atas = g === 'ab' || g === 'ak' || g === 'a', bawah = g === 'bb' || g === 'bk' || g === 'b';
        if (kiri) x1 = Math.max(0, Math.min(x2 - min, x1 + dx)); if (kanan) x2 = Math.min(W, Math.max(x1 + min, x2 + dx));
        if (atas) y1 = Math.max(0, Math.min(y2 - min, y1 + dy)); if (bawah) y2 = Math.min(H, Math.max(y1 + min, y2 + dy));
        if (rasio) {
          var w = x2 - x1, h = y2 - y1; if (w / h > rasio) h = w / rasio; else w = h * rasio;
          var mw = kiri ? x2 : W - x1, mh = atas ? y2 : H - y1, z = Math.min(1, mw / w, mh / h); w *= z; h *= z;
          if (kiri) x1 = x2 - w; else x2 = x1 + w; if (atas) y1 = y2 - h; else y2 = y1 + h;
        }
        k = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
      }
      gambar(); lapor();
    });
    function lepas() { gerak = null; }
    kanvas.addEventListener('pointerup', lepas); kanvas.addEventListener('pointercancel', lepas);
    kanvas.addEventListener('keydown', function (e) {
      var g = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!g) return; e.preventDefault(); var j = (e.shiftKey ? 20 : 2) * dpr / s;
      if (e.altKey && !rasio) { k.w = Math.max(4, Math.min(W - k.x, k.w + g[0] * j)); k.h = Math.max(4, Math.min(H - k.y, k.h + g[1] * j)); } else { k.x = Math.max(0, Math.min(W - k.w, k.x + g[0] * j)); k.y = Math.max(0, Math.min(H - k.h, k.y + g[1] * j)); }
      gambar(); lapor();
    });
    var tU; window.addEventListener('resize', function () { clearTimeout(tU); tU = setTimeout(function () { if (latar) api.segar(); }, 120); });
    return api;
  };
})();

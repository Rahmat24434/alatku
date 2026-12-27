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
    oswald: ['Oswald', 'Alatku Oswald', 'huruf-oswald.woff2', 700],
    abril: ['Abril (majalah)', 'Alatku Abril', 'huruf-abril.woff2', 400],
    greatvibes: ['Great Vibes', 'Alatku Vibes', 'huruf-greatvibes.woff2', 400],
    cinzel: ['Cinzel', 'Alatku Cinzel', 'huruf-cinzel.woff2', 700],
    fredoka: ['Fredoka (imut)', 'Alatku Fredoka', 'huruf-fredoka.woff2', 600],
    bangers: ['Bangers (komik)', 'Alatku Bangers', 'huruf-bangers.woff2', 400],
    righteous: ['Righteous', 'Alatku Righteous', 'huruf-righteous.woff2', 400],
    marker: ['Spidol', 'Alatku Marker', 'huruf-marker.woff2', 400],
    caveat: ['Caveat (catatan)', 'Alatku Caveat', 'huruf-caveat.woff2', 700],
    pixel: ['Pixel', 'Alatku Pixel', 'huruf-pixel.woff2', 400],
    hanken: ['Hanken Grotesk', 'Alatku Hanken', 'hanken-grotesk-latin-500-normal.woff2', 500],
    hankenb: ['Hanken tebal', 'Alatku Hanken B', 'hanken-grotesk-latin-700-normal.woff2', 700],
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
    sambung: ['Tegak bersambung', 'Alatku Sambung', 'huruf-sambung.woff2', 400],
  });
  [['inter', 'Inter', 400, 'r'], ['interb', 'Inter tebal', 800, 'r'], ['lato', 'Lato', 400, 'r'], ['latob', 'Lato tebal', 900, 'r'], ['nunito', 'Nunito', 700, 'r'], ['quicksand', 'Quicksand', 700, 'r'], ['raleway', 'Raleway', 700, 'r'], ['josefin', 'Josefin Sans', 600, 'r'], ['comfortaa', 'Comfortaa', 700, 'r'], ['grotesk', 'Space Grotesk', 700, 'r'], ['spartan', 'League Spartan', 800, 't'], ['archivo', 'Archivo Black', 400, 't'], ['passion', 'Passion One', 700, 't'], ['titan', 'Titan One', 400, 't'], ['staat', 'Staatliches', 400, 't'], ['slab', 'Alfa Slab', 400, 't'], ['luckiest', 'Luckiest Guy', 400, 't'], ['bungee', 'Bungee', 400, 't'], ['baloo', 'Baloo', 800, 't'], ['robotoslab', 'Roboto Slab', 700, 'k'], ['merri', 'Merriweather', 400, 'k'], ['merrib', 'Merriweather tebal', 800, 'k'], ['dmserif', 'DM Serif', 400, 'k'], ['cormorant', 'Cormorant', 600, 'k'], ['italiana', 'Italiana', 400, 'k'], ['satisfy', 'Satisfy', 400, 's'], ['sacramento', 'Sacramento', 400, 's'], ['allura', 'Allura', 400, 's'], ['kaushan', 'Kaushan', 400, 's'], ['yellowtail', 'Yellowtail', 400, 's'], ['pinyon', 'Pinyon', 400, 's'], ['amatic', 'Amatic', 700, 's'], ['shadows', 'Shadows Into Light', 400, 's'], ['patrick', 'Patrick Hand', 400, 's'], ['indie', 'Indie Flower', 400, 's'], ['elite', 'Mesin tik', 400, 'u'], ['monoton', 'Monoton', 400, 'u'], ['orbitron', 'Orbitron', 800, 'u'], ['creepster', 'Creepster', 400, 'u'], ['fraktur', 'Fraktur', 700, 'u'], ['chewy', 'Chewy', 400, 'u'], ['amiri', 'Amiri (Arab)', 400, 'u']].forEach(function (z) { HURUF[z[0]] = [z[1], 'Alatku ' + z[1].replace(/[^\w ]/g, ''), 'huruf-' + z[0] + '.woff2', z[2], z[3]]; });
  // huruf setara Office: lebar hurufnya sama, jadi PowerPoint yang dibuka di studio tidak berubah susunannya
  [['calibri', 'Calibri (Carlito)', 'carlito', 'b i bi'], ['cambria', 'Cambria (Caladea)', 'caladea', 'b i bi'], ['georgia', 'Georgia (Gelasio)', 'gelasio', 'b i bi'], ['antiqua', 'Book Antiqua (Pagella)', 'pagella', 'b i bi'], ['gothic', 'Century Gothic (Adventor)', 'adventor', 'b'], ['bookman', 'Bookman (Bonum)', 'bonum', 'b'], ['schola', 'Century (Schola)', 'schola', 'b'], ['tahoma', 'Tahoma (DejaVu)', 'tahoma', 'b'], ['verdana', 'Verdana (DejaVu)', 'dejavu', 'b'], ['sempit', 'Arial Narrow', 'sempit', 'b'], ['corsiva', 'Corsiva (Chorus)', 'chorus', '']].forEach(function (z) { [''].concat(z[3] ? z[3].split(' ') : []).forEach(function (g) { HURUF[z[0] + g] = [z[1].replace(/( \(|$)/, (g[0] === 'b' ? ' tebal' : '') + (/i$/.test(g) ? ' miring' : '') + '$1'), 'Alatku ' + z[2] + g.toUpperCase(), 'dok/' + z[2] + '-' + (g || 'r') + '.ttf', g[0] === 'b' ? 700 : 400, 'o']; }); });
  // kelompok huruf: r rapi, t tebal untuk judul, k berkait, s tulisan tangan dan sambung, u unik
  Object.keys(HURUF).forEach(function (k) { if (!HURUF[k][4]) HURUF[k][4] = /^(montserrat|anton|bebas|oswald|bangers|righteous|fredoka)$/.test(k) ? 't' : /^(playfair|abril|cinzel|serif|serifb|serifi|serifbi)$/.test(k) ? 'k' : /^(lobster|pacifico|dancing|greatvibes|marker|caveat|ttd\d|sambung)$/.test(k) ? 's' : /^(pixel|mono|monob)$/.test(k) ? 'u' : 'r'; });
  A.KEL_HURUF = [['', 'Semua'], ['t', 'Judul tebal'], ['r', 'Rapi'], ['k', 'Berkait'], ['s', 'Tulisan tangan'], ['o', 'Office'], ['u', 'Unik']];
  var sudah = {};
  A.muatHuruf = function (k) {
    var h = HURUF[k];
    if (!h || !h[2]) return Promise.resolve();
    if (sudah[k]) return sudah[k];
    var f = new FontFace(h[1], typeof h[2] === 'string' ? 'url("' + A.url(h[2]) + '")' : h[2], { weight: '100 900' });
    sudah[k] = f.load().then(function (x) { document.fonts.add(x); }).catch(function () { delete sudah[k]; });
    return sudah[k];
  };
  A.fontCss = function (k, px) { var h = HURUF[k] || HURUF.poppins; return h[3] + ' ' + px + 'px "' + h[1] + '", "Hanken Grotesk", Arial, sans-serif'; };

  // ---------- teks ----------
  var uk = document.createElement('canvas').getContext('2d');
  // jarak antarhuruf (dalam em); browser lama yang belum mengenalnya memakai jarak biasa
  function jarakHuruf(c, j, u) { if ('letterSpacing' in c) c.letterSpacing = j ? (j * u).toFixed(2) + 'px' : '0px'; }
  // ---------- gaya sebagian kata: o.rg = [[awal, akhir, { w: warna, b: tebal, i: miring, g: garis bawah, l: stabilo }]] menurut letak huruf di o.t ----------
  function hurufGaya(f, m) { // huruf tebal dan miring yang asli kalau ada; kalau tidak, ditebalkan atau dimiringkan sendiri
    var d = /^(sans|serif|calibri|cambria|georgia|antiqua)(b?i?)$/.exec(f), t = !!m.b, i = !!m.i; if (d) { var k = d[1] + (t || /b/.test(d[2]) ? 'b' : '') + (i || /i/.test(d[2]) ? 'i' : ''); if (HURUF[k]) return { f: k }; }
    if (t && f === 'hanken') return { f: 'hankenb', condong: i }; if (t && !/b$/.test(f) && HURUF[f + 'b'] && HURUF[f + 'b'][3] >= 600) return { f: f + 'b', condong: i }; return { f: f, tbl: t && !(HURUF[f] && /b$/.test(f) && HURUF[f][3] >= 700 && /^(hanken|inter|lato|merri|mono|gothic|bookman|schola|tahoma|verdana|sempit)b$/.test(f)), condong: i };
  }
  function potongan(o, s, str) { var out = [], i = 0, n = str.length, R = o.rg || []; while (i < n) { var g = null, z = n; for (var q = 0; q < R.length; q++) { var a = R[q][0] - s, b = R[q][1] - s; if (a <= i && b > i) { g = R[q][2]; z = Math.min(n, b); break; } if (a > i) z = Math.min(z, a); } out.push([str.slice(i, z), g]); i = z; } return out; }
  function lebarPotong(c, o, s, str, u) { var t = 0; potongan(o, s, str).forEach(function (p) { c.font = A.fontCss(p[1] ? hurufGaya(o.f, p[1]).f : o.f, u); t += c.measureText(p[0]).width; }); c.font = A.fontCss(o.f, u); return t; }
  function urai(rg, n) { var h = new Array(n); (rg || []).forEach(function (r) { var s = JSON.stringify(r[2]); for (var i = Math.max(0, r[0]); i < Math.min(n, r[1]); i++) h[i] = s; }); return h; }
  function padat(h) { var o = [], i = 0; while (i < h.length) { if (!h[i] || h[i] === '{}') { i++; continue; } var j = i; while (j < h.length && h[j] === h[i]) j++; o.push([i, j, JSON.parse(h[i])]); i = j; } return o.length ? o : undefined; }
  // g: sifat yang dipasang; nilai null menghapus sifat itu
  A.gayaiRentang = function (o, a, b, g) { var h = urai(o.rg, o.t.length); for (var i = Math.max(0, a); i < Math.min(b, h.length); i++) { var st = h[i] ? JSON.parse(h[i]) : {}, u = {}; Object.keys(g).forEach(function (k) { st[k] = g[k]; }); ['w', 'b', 'i', 'g', 'l'].forEach(function (k) { if (st[k]) u[k] = st[k]; }); h[i] = JSON.stringify(u); } o.rg = padat(h); return o.rg; };
  // letak gaya ikut bergeser waktu tulisannya diubah: bagian depan dan belakang yang sama dipertahankan
  A.geserRentang = function (rg, lama, baru) { if (!rg || !rg.length) return undefined; if (lama === baru) return rg; var p = 0, m = Math.min(lama.length, baru.length), s = 0; while (p < m && lama[p] === baru[p]) p++; while (s < m - p && lama[lama.length - 1 - s] === baru[baru.length - 1 - s]) s++; var h = urai(rg, lama.length), isi = p && h[p - 1] && (p >= lama.length - s || h[p] === h[p - 1] || !/\s/.test(baru[p] || '')) ? h[p - 1] : lama.length - s > p ? h[p] : undefined, o = h.slice(0, p); for (var i = 0; i < baru.length - p - s; i++) o.push(isi); return padat(o.concat(h.slice(lama.length - s, lama.length))); };
  A.gayaDi = function (o, a, b) { var h = urai(o.rg, o.t.length), r = null; for (var i = a; i < Math.min(b, h.length); i++) { if (/\s/.test(o.t[i])) continue; var g = h[i] ? JSON.parse(h[i]) : {}; if (!r) r = Object.assign({}, g); else Object.keys(r).forEach(function (k) { if (r[k] !== g[k]) delete r[k]; }); } return r || {}; };
  A.hurufRentang = function (o) { return (o.rg || []).map(function (r) { return hurufGaya(o.f, r[2]).f; }); }; A.potonganTeks = potongan; A.hurufGaya = hurufGaya;
  // jarak dari tengah huruf (cara kanvas menulis) ke garis dasarnya, dalam em; dipakai saat mencocokkan letak dengan PDF dan PowerPoint
  var td = {}; A.tengahHuruf = function (f) { if (td[f] != null) return td[f]; uk.font = A.fontCss(f, 100); uk.textBaseline = 'alphabetic'; var a = uk.measureText('x').fontBoundingBoxAscent; uk.textBaseline = 'middle'; var b = uk.measureText('x').fontBoundingBoxAscent; uk.textBaseline = 'alphabetic'; var v = a > 0 && b > 0 ? (a - b) / 100 : 0.32; if (document.fonts && document.fonts.check && document.fonts.check(A.fontCss(f, 20))) td[f] = v; return v; };
  function pecahBaris(o) {
    uk.font = A.fontCss(o.f, 100); jarakHuruf(uk, o.jarak, 100);
    var ind = o.daftar ? (o.daftar === 'angka' ? (String(o.t).split('\n').length > 9 ? 200 : 152) : 124) : 0, batas = o.lebar ? Math.max(100, o.lebar / o.u * 100 - ind) : Infinity, out = [], tanda = [], no = 0, po = [], op = 0, rg = o.rg && o.rg.length; function lb(t, s) { return rg ? lebarPotong(uk, o, s, t, 100) : uk.measureText(t).width; }
    String(o.kapital ? o.t.toUpperCase() : o.t).split('\n').forEach(function (p) { var n0 = out.length, isi = p.trim(), p0 = op; op += p.length + 1; if (o.daftar) { p0 += p.length; p = p.replace(/^\s+/, ''); p0 -= p.length; }
      var kata = p.split(' '), b = '', sb = p0, pw = p0;
      kata.forEach(function (w) {
        var c = b ? b + ' ' + w : w; if (!b) sb = pw;
        if (b && lb(c, sb) > batas) { out.push(b); po.push(sb); b = w; sb = pw; } else b = c; pw += w.length + 1;
        // kata yang lebih panjang dari batas dipotong per huruf
        while (lb(b, sb) > batas && b.length > 1) { var n = b.length - 1; while (n > 1 && lb(b.slice(0, n), sb) > batas) n--; out.push(b.slice(0, n)); po.push(sb); b = b.slice(n); sb += n; }
      });
      out.push(b); po.push(sb); if (ind) for (var q = n0; q < out.length; q++) tanda.push(q > n0 || !isi ? '' : o.daftar === 'angka' ? ++no + '.' : o.daftar);
    });
    if (rg) o.po = po; else if (o.po) delete o.po; if (ind) { o.dft = tanda; o.ind = ind / 100; } else if (o.dft) { delete o.dft; delete o.ind; }
    return out;
  }
  A.ukurTeks = function (o) {
    o.br = pecahBaris(o);
    var w = 0;
    o.br.forEach(function (b, i) { w = Math.max(w, o.po ? lebarPotong(uk, o, o.po[i], b, 100) : uk.measureText(b).width); });
    var pad = o.latar ? 0.28 : 0.06;
    o.w = Math.max(o.u * 0.4, w * o.u / 100 + o.u * pad * 2 + (o.dft ? o.ind * o.u : 0));
    o.h = o.br.length * o.u * (o.spasi || 1.22) + (o.latar ? o.u * 0.18 : 0);
    if (Math.abs(o.busur || 0) >= 0.02 && !o.daftar) ukurBusur(o); else delete o.bs;
    return o;
  };
  // Teks melengkung: tiap huruf diletakkan di busur lingkaran. busur -1..1; positif = seperti pelangi, negatif = seperti senyum.
  function ukurBusur(o) {
    var lb = o.br.map(function (b) { return uk.measureText(b).width * o.u / 100; }), w = Math.max(o.u * 0.5, Math.max.apply(null, lb)), th = Math.abs(o.busur) * Math.PI * 1.86, R = w / th, na = o.busur > 0, lh = o.u * (o.spasi || 1.22), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, hr = [];
    o.br.forEach(function (b, i) {
      var r = Math.max(o.u * 0.3, na ? R + (o.br.length - 1) * lh / 2 - i * lh : R - (o.br.length - 1) * lh / 2 + i * lh), z = Array.from(b), pj = 0;
      z.forEach(function (k, n) { var a = uk.measureText(z.slice(0, n).join('')).width, c = uk.measureText(z.slice(0, n + 1).join('')).width, t = ((a + c) / 2 * o.u / 100 - lb[i] / 2) / r, px = Math.sin(t) * r, py = na ? -Math.cos(t) * r : Math.cos(t) * r, rt = na ? t : -t, cw = (c - a) * o.u / 100; pj = c;
        [[-cw / 2, -o.u * 0.56], [cw / 2, -o.u * 0.56], [-cw / 2, o.u * 0.5], [cw / 2, o.u * 0.5]].forEach(function (q) { var X = px + q[0] * Math.cos(rt) - q[1] * Math.sin(rt), Y = py + q[0] * Math.sin(rt) + q[1] * Math.cos(rt); x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); });
        if (k !== ' ') hr.push([k, px, py, rt, cw]); });
    });
    if (!hr.length) { delete o.bs; return; }
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; hr.forEach(function (q) { q[1] -= cx; q[2] -= cy; }); o.bc = [cx, cy]; o.bs = hr; o.w = x1 - x0; o.h = y1 - y0;
  }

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
  // Teks dengan gaya. Selain sifat dasar: grad [warna, warna], neon (warna cahaya), timbul (warna bayangan tegas),
  // baris (kotak latar mengikuti tiap baris), tampil (jumlah huruf yang sudah muncul), sorot { i, w, l } (kata ke-i diwarnai), kata (jumlah kata yang muncul)
  function gambarTeks(c, o, w, h) {
    var rata = o.dft ? 'left' : o.rata || 'center', pad = o.latar ? o.u * 0.28 : o.u * 0.06, tx = rata === 'left' ? -w / 2 + pad : rata === 'right' ? w / 2 - pad : 0, lh = o.u * (o.spasi || 1.22), y0 = -(o.br.length - 1) / 2 * lh, m = c.getTransform(), sk = Math.hypot(m.a, m.b) || 1; // bayangan kanvas tidak ikut skala, jadi dihitung sendiri
    if (o.condong) c.transform(1, 0, -0.21, 1, 0, 0);
    c.font = A.fontCss(o.f, o.u); c.textBaseline = 'middle'; c.lineJoin = 'round'; c.textAlign = 'left'; jarakHuruf(c, o.bs ? 0 : o.jarak, o.u);
    var rg = o.po && !o.bs, lebar = o.br.map(function (b, i) { return (rg ? lebarPotong(c, o, o.po[i], b, o.u) : c.measureText(b).width) - (o.bs ? 0 : (o.jarak || 0) * o.u); }), awal = lebar.map(function (l) { return rata === 'left' ? tx : rata === 'right' ? tx - l : -l / 2; }), sisa = o.tampil == null ? Infinity : o.tampil, ke = 0; if (o.dft) awal = awal.map(function (v) { return v + o.ind * o.u; });
    if (o.bs) { /* teks melengkung tidak memakai kotak latar */ } else if (o.latar && o.baris) { c.fillStyle = o.latar; o.br.forEach(function (b, i) { if (!b.trim() || sisa <= 0) return; var n = sisa === Infinity ? lebar[i] : lebar[i] * Math.min(1, sisa / Math.max(1, b.length)); sisa -= b.length + 1; kotakBulat(c, awal[i] - pad, y0 + i * lh - lh / 2 - o.u * 0.03, n + pad * 2, lh + o.u * 0.06, o.u * 0.2); c.fill(); }); sisa = o.tampil == null ? Infinity : o.tampil; }
    else if (o.latar) { c.fillStyle = o.latar; kotakBulat(c, -w / 2, -h / 2, w, h, o.u * 0.22); c.fill(); }
    function tulis(b, x, y, warna, polos) {
      if (polos) { c.fillStyle = warna; c.fillText(b, x, y); return; }
      if (o.timbul) { c.fillStyle = o.timbul; var g = Math.min(70, Math.max(1, Math.ceil(o.u * 0.07 * sk))); for (var q = g; q > 0; q--) c.fillText(b, x + o.u * 0.07 * q / g, y + o.u * 0.07 * q / g); }
      if (o.neon) { c.shadowColor = o.neon; c.shadowBlur = o.u * 0.42 * sk; c.fillStyle = o.neon; c.fillText(b, x, y); c.shadowBlur = o.u * 0.16 * sk; c.fillText(b, x, y); }
      else if (o.bayang) { c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = o.u * 0.18 * sk; c.shadowOffsetY = o.u * 0.05 * sk; }
      if (o.tepi) { c.strokeStyle = o.tepi; c.lineWidth = o.u * (o.tt || 0.14); c.strokeText(b, x, y); c.shadowColor = 'transparent'; }
      if (o.grad && !warna) { var gr = c.createLinearGradient(0, y - o.u * 0.42, 0, y + o.u * 0.42); gr.addColorStop(0, o.grad[0]); gr.addColorStop(1, o.grad[1]); c.fillStyle = gr; } else c.fillStyle = warna || o.warna;
      if (o.tbl && !o.tepi) { c.strokeStyle = c.fillStyle; c.lineWidth = o.u * 0.05; c.strokeText(b, x, y); }
      c.fillText(b, x, y); c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
    }
    var nHuruf = 0, iHuruf = 0; if (o.huruf) nHuruf = o.br.join('').replace(/ /g, '').length; // animasi per huruf
    function berwarna(b, i, x, y) { // baris yang sebagian katanya bergaya lain: stabilo dulu, lalu tulisannya
      var P = potongan(o, o.po[i], b), xs = [], xx = x; P.forEach(function (p) { var g = p[1], hg = g && hurufGaya(o.f, g); if (hg) c.font = A.fontCss(hg.f, o.u); var lw = c.measureText(p[0]).width; xs.push([xx, lw, hg]); if (g && g.l) { c.fillStyle = g.l; kotakBulat(c, xx - o.u * 0.05, y - o.u * 0.55, lw + o.u * 0.1, o.u * 1.12, o.u * 0.12); c.fill(); } xx += lw; if (hg) c.font = A.fontCss(o.f, o.u); });
      P.forEach(function (p, n) { var g = p[1], q = xs[n], hg = q[2], t0 = o.tbl; if (!g) { tulis(p[0], q[0], y, null); return; } c.font = A.fontCss(hg.f, o.u); if (hg.tbl) o.tbl = true; if (hg.condong) { c.save(); c.transform(1, 0, -0.21, 1, 0.21 * y, 0); } tulis(p[0], q[0], y, g.w || null); if (hg.condong) c.restore(); if (t0) o.tbl = t0; else delete o.tbl; if (g.g) { c.fillStyle = g.w || o.warna; c.fillRect(q[0], y + o.u * 0.44, q[1], Math.max(1, o.u * 0.06)); } c.font = A.fontCss(o.f, o.u); });
    }
    function warnaKe(i, n) { if (!rg) return null; var g = potongan(o, o.po[i] + n, o.br[i][n] || ' ')[0]; return g && g[1] && g[1].w || null; }
    function satu(k, x, y, cw, wr) { var z = o.huruf(iHuruf++, nHuruf) || {}; if (z.a != null && z.a <= 0.004) return; var a0 = c.globalAlpha; c.save(); c.translate(x + (z.x || 0) * o.u, y + (z.y || 0) * o.u); if (z.r) c.rotate(z.r); c.scale((z.s == null ? 1 : z.s) * (z.sx == null ? 1 : z.sx), z.s == null ? 1 : z.s); if (z.a != null) c.globalAlpha = a0 * z.a; tulis(z.t || k, -cw / 2, 0, z.w || wr || null); c.restore(); }
    if (o.bs) { o.bs.forEach(function (q) { c.save(); c.translate(q[1], q[2]); c.rotate(q[3]); if (o.huruf) satu(q[0], 0, 0, q[4]); else tulis(q[0], -q[4] / 2, 0, null); c.restore(); }); return; }
    if (o.huruf) { o.br.forEach(function (b, i) { var z = Array.from(b), y = y0 + i * lh, sb = 0; z.forEach(function (k, n) { var kn = c.measureText(z.slice(0, n + 1).join('')).width, cw = kn - sb; if (k !== ' ') satu(k, awal[i] + sb + cw / 2, y, cw, warnaKe(i, z.slice(0, n).join('').length)); sb = kn; }); }); return; }
    o.br.forEach(function (b, i) {
      var y = y0 + i * lh, x = awal[i], utuh = b;
      if (sisa <= 0) return; if (o.dft && o.dft[i] && (o.kata == null || ke < o.kata)) tandaDaftar(c, o, o.dft[i], tx, y);
      if (sisa !== Infinity) { b = Array.from(b).slice(0, sisa).join(''); sisa -= utuh.length + 1; if (!b) return; }
      if (o.sorot || o.kata != null) { utuh.split(' ').forEach(function (k, n, z) { var u = ke++, x1 = x + (n ? c.measureText(z.slice(0, n).join(' ') + ' ').width : 0), lw; if (!k || o.kata != null && u >= o.kata) return; var kena = o.sorot && o.sorot.i === u; if (kena && o.sorot.l) { lw = c.measureText(k).width; c.fillStyle = o.sorot.l; kotakBulat(c, x1 - o.u * 0.14, y - lh * 0.47, lw + o.u * 0.28, lh * 0.94, o.u * 0.18); c.fill(); } tulis(k, x1, y, kena ? o.sorot.w : null, kena && o.sorot.l); }); }
      else if (rg) berwarna(b, i, x, y); else tulis(b, x, y, null);
      if (o.garis) { c.fillStyle = o.warna; c.fillRect(x, y + o.u * 0.44, rg ? lebar[i] : c.measureText(b).width, Math.max(1, o.u * 0.06)); }
    });
    if (o.kilap > 0 && o.kilap < 1) { var kx = -w * 0.8 + w * 1.6 * o.kilap, kg = c.createLinearGradient(kx - o.u * 0.9, -o.u * 0.3, kx + o.u * 0.9, o.u * 0.3); kg.addColorStop(0, 'rgba(255,255,255,0)'); kg.addColorStop(0.5, 'rgba(255,255,255,.95)'); kg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = kg; o.br.forEach(function (b, i) { c.fillText(b, awal[i], y0 + i * lh); }); }
  }
  A.gambarTeks = gambarTeks;
  // tanda di depan tiap butir daftar, digambar sebagai bentuk supaya sama di semua perangkat
  function tandaDaftar(c, o, d, x, y) {
    var u = o.u, w = o.wtanda || (o.grad ? o.grad[0] : o.warna); c.save(); c.fillStyle = c.strokeStyle = w; c.lineCap = c.lineJoin = 'round'; c.beginPath();
    if (d === 'titik') { c.arc(x + u * 0.42, y + u * 0.02, u * 0.15, 0, 7); c.fill(); }
    else if (d === 'strip') { c.lineWidth = u * 0.1; c.moveTo(x + u * 0.2, y + u * 0.02); c.lineTo(x + u * 0.66, y + u * 0.02); c.stroke(); }
    else if (d === 'centang') { c.lineWidth = u * 0.13; c.moveTo(x + u * 0.12, y + u * 0.04); c.lineTo(x + u * 0.36, y + u * 0.27); c.lineTo(x + u * 0.8, y - u * 0.27); c.stroke(); }
    else if (d === 'kotak') { c.lineWidth = u * 0.08; kotakBulat(c, x + u * 0.1, y - u * 0.33, u * 0.7, u * 0.7, u * 0.12); c.stroke(); }
    else if (d === 'panah') { c.lineWidth = u * 0.11; c.moveTo(x + u * 0.12, y + u * 0.02); c.lineTo(x + u * 0.76, y + u * 0.02); c.moveTo(x + u * 0.5, y - u * 0.22); c.lineTo(x + u * 0.76, y + u * 0.02); c.lineTo(x + u * 0.5, y + u * 0.26); c.stroke(); }
    else { c.textAlign = 'left'; c.fillText(d, x, y); }
    c.restore();
  }
  // jalur bentuk topeng, berpusat di (0,0)
  A.jalurBentuk = function (c, j, w, h, lk) {
    c.beginPath(); var m = Math.min(w, h), i, s, q;
    if (j === 'bulat') c.ellipse(0, 0, w / 2, h / 2, 0, 0, 7);
    else if (j === 'tumpul') kotakBulat(c, -w / 2, -h / 2, w, h, m * (lk == null ? 0.1 : lk));
    else if (j === 'lengkung') { q = w / 2; c.moveTo(-w / 2, h / 2); c.lineTo(-w / 2, -h / 2 + q); c.arc(0, -h / 2 + q, q, Math.PI, 0); c.lineTo(w / 2, h / 2); c.closePath(); }
    else if (j === 'hati') { c.moveTo(0, h * 0.5); c.bezierCurveTo(-w * 0.85, -h * 0.08, -w * 0.42, -h * 0.72, 0, -h * 0.22); c.bezierCurveTo(w * 0.42, -h * 0.72, w * 0.85, -h * 0.08, 0, h * 0.5); }
    else if (j === 'bintang') { for (i = 0; i < 10; i++) { q = i % 2 ? 0.46 : 1; s = -Math.PI / 2 + i * Math.PI / 5; c[i ? 'lineTo' : 'moveTo'](Math.cos(s) * q * w * 0.52, Math.sin(s) * q * h * 0.52); } c.closePath(); }
    else if (j === 'segienam') { for (i = 0; i < 6; i++) { s = -Math.PI / 2 + i * Math.PI / 3; c[i ? 'lineTo' : 'moveTo'](Math.cos(s) * w * 0.577, Math.sin(s) * h * 0.5); } c.closePath(); }
    else if (j === 'gumpal') { for (i = 0; i <= 48; i++) { s = i / 48 * Math.PI * 2; q = 0.44 + 0.035 * Math.sin(s * 3 + 0.6) + 0.025 * Math.cos(s * 5); c[i ? 'lineTo' : 'moveTo'](Math.cos(s) * w * q, Math.sin(s) * h * q); } c.closePath(); }
    else if (j === 'miring') { q = w * 0.14; c.moveTo(-w / 2 + q, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2 - q, h / 2); c.lineTo(-w / 2, h / 2); c.closePath(); }
    else c.rect(-w / 2, -h / 2, w, h);
  };
  function isiFotoKe(c, o) { return function (c2, x, y, w, h) { if (o.kosong || !o.im) { c2.fillStyle = o.warna || '#cbd5e5'; c2.fillRect(x, y, w, h); var u = Math.min(w, h) * 0.14, a = x + w / 2, b = y + h / 2; c2.strokeStyle = 'rgba(30,41,66,.4)'; c2.lineWidth = u * 0.13; c2.lineJoin = c2.lineCap = 'round'; c2.beginPath(); c2.moveTo(a - u, b); c2.lineTo(a + u, b); c2.moveTo(a, b - u); c2.lineTo(a, b + u); c2.stroke(); return; } var d = A.dims(o.im), z = Math.max(w / d.w, h / d.h) * (o.pz || 1), sw = w / z, sh = h / z; c2.imageSmoothingQuality = 'high'; c2.drawImage(o.im, (d.w - sw) * (o.px == null ? 0.5 : o.px), (d.h - sh) * (o.py == null ? 0.5 : o.py), sw, sh, x, y, w, h); }; }
  // foto yang latarnya tembus pandang (hasil potong, logo PNG): bayangannya mengikuti bentuk isinya, bukan kotaknya
  var TP = new WeakMap(); A.tembusPandang = function (im) { if (!im || typeof im !== 'object') return false; if (TP.has(im)) return TP.get(im); var r = false; try { var c = A.canvas(24, 24), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 24, 24); var d = x.getImageData(0, 0, 24, 24).data, n = 0; for (var i = 3; i < d.length; i += 4) if (d[i] < 200) n++; r = n > 18; } catch (e) { r = false; } TP.set(im, r); return r; };
  function gambarFoto(c, o, w, h) {
    if (o.bentuk && A.bingkaiKhusus && A.bingkaiKhusus(c, o, w, h, isiFotoKe(c, o))) return;
    var m = c.getTransform(), sk = Math.hypot(m.a, m.b) || 1, d, tb = o.bayangan && !o.kosong && !o.tepi && A.tembusPandang(o.im); if (o.bayangan && !tb) { c.save(); c.shadowColor = 'rgba(0,0,0,.42)'; c.shadowBlur = Math.min(w, h) * 0.09 * sk; c.shadowOffsetY = Math.min(w, h) * 0.035 * sk; A.jalurBentuk(c, o.bentuk, w, h, o.lengkung); c.fillStyle = o.tepi || '#888'; c.fill(); c.restore(); }
    c.save(); if (tb) { c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = Math.min(w, h) * 0.07 * sk; c.shadowOffsetY = Math.min(w, h) * 0.03 * sk; } if (o.bentuk) { A.jalurBentuk(c, o.bentuk, w, h, o.lengkung); c.clip(); }
    if (o.kosong || !o.im) { c.fillStyle = o.warna || '#cbd5e5'; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = 'rgba(30,41,66,.38)'; c.lineWidth = Math.min(w, h) * 0.018; var u = Math.min(w, h) * 0.15; c.lineJoin = c.lineCap = 'round'; c.beginPath(); c.rect(-u, -u * 0.8, u * 2, u * 1.6); c.moveTo(-u, u * 0.5); c.lineTo(-u * 0.25, -u * 0.12); c.lineTo(u * 0.3, u * 0.42); c.lineTo(u * 0.55, u * 0.2); c.lineTo(u, u * 0.55); c.stroke(); c.beginPath(); c.arc(u * 0.42, -u * 0.32, u * 0.17, 0, 7); c.stroke(); }
    else if (o.pas) { d = A.dims(o.im); var z = Math.max(w / d.w, h / d.h) * (o.pz || 1), sw = w / z, sh = h / z, sx = (d.w - sw) * (o.px == null ? 0.5 : o.px), sy = (d.h - sh) * (o.py == null ? 0.5 : o.py); c.drawImage(o.im, sx, sy, sw, sh, -w / 2, -h / 2, w, h); }
    else c.drawImage(o.im, -w / 2, -h / 2, w, h);
    c.restore(); if (o.tepi) { A.jalurBentuk(c, o.bentuk, w, h, o.lengkung); c.strokeStyle = o.tepi; c.lineWidth = Math.min(w, h) * (o.tt || 0.03); c.lineJoin = 'round'; c.stroke(); }
  }
  // Jenis objek tambahan didaftarkan di sini oleh berkas lain: A.JENIS[j] = { gambar(c, o, w, h, sumber), bebas }
  A.JENIS = A.JENIS || {};
  A.JENIS.grup = { gambar: function (c, o, w, h, sumber) { var k = w / (o.w0 || w); c.scale(k, k); A.kaitkan(o.anak || []); (o.anak || []).forEach(function (a) { A.gambarObjek(c, a, sumber); }); } };
  // garis penghubung perlu tahu benda lain di halaman yang sama; dipanggil sebelum menggambar
  A.kaitkan = function (l) { l.forEach(function (o) { if (o.j === 'sambung') o._l = l; }); };
  A.gambarObjek = function (c, o, sumber) {
    if (o.sembunyi || o._sunting) return; if (o.j === 'sensor') { if (sumber) sensor(c, o, sumber); return; }
    c.save();
    c.globalAlpha = o.a == null ? 1 : o.a; if (o.menyatu) c.globalCompositeOperation = o.menyatu;
    c.translate(o.x, o.y); if (o.r) c.rotate(o.r);
    var w = o.w, h = o.h;
    if (o.balik || o.tegak) c.scale(o.balik ? -1 : 1, o.tegak ? -1 : 1);
    if (o.bayangan && o.j !== 'gambar' && o.j !== 'teks') { var mb = c.getTransform(), kb = Math.hypot(mb.a, mb.b) || 1, sb2 = Math.min(Math.max(w, h) * 0.05, Math.min(w, h) * 0.2); c.shadowColor = 'rgba(0,0,0,.38)'; c.shadowBlur = sb2 * 1.6 * kb; c.shadowOffsetY = sb2 * 0.6 * kb; }
    if (A.JENIS[o.j]) A.JENIS[o.j].gambar(c, o, w, h, sumber);
    else if (o.j === 'gambar') {
      if (o.kali) c.globalCompositeOperation = 'multiply';
      c.imageSmoothingQuality = 'high'; if (o.bentuk || o.pas || o.tepi || o.bayangan || o.kosong) gambarFoto(c, o, w, h); else c.drawImage(o.im, -w / 2, -h / 2, w, h);
    } else if (o.j === 'hias') {
      if (A.HIAS && A.HIAS[o.id2]) { c.lineJoin = c.lineCap = 'round'; A.HIAS[o.id2].f(c, w, h, o.warna, o.warna2, o.warna3); }
    } else if (o.j === 'ikon') {
      c.scale(w / 24, h / 24); c.translate(-12, -12); c.strokeStyle = o.warna; c.lineWidth = o.tebal || 2; c.lineJoin = c.lineCap = 'round'; var jl = o._p || (o._p = new Path2D(o.d)); jl._d = o.d; if (o.isi) { c.fillStyle = o.isi; c.fill(jl); } c.stroke(jl);
    } else if (o.j === 'teks') {
      gambarTeks(c, o, w, h);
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
      if (o.putus) c.setLineDash(o.putus === 2 ? [0.01, o.tebal * 2] : [o.tebal * 2.6, o.tebal * 2.2]); c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(w / 2 - kep * 0.7, 0); c.stroke(); c.setLineDash([]);
      if (kep) { c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2 - kep, -kep * 0.55); c.lineTo(w / 2 - kep, kep * 0.55); c.closePath(); c.fill(); }
    } else if (o.j === 'hati' || o.j === 'bintang' || o.j === 'balon' || o.j === 'segitiga' || o.j === 'pil') {
      if (o.kali) c.globalCompositeOperation = 'multiply';
      c.beginPath();
      if (o.j === 'hati') { c.moveTo(0, h * 0.5); c.bezierCurveTo(-w * 0.85, -h * 0.08, -w * 0.42, -h * 0.72, 0, -h * 0.22); c.bezierCurveTo(w * 0.42, -h * 0.72, w * 0.85, -h * 0.08, 0, h * 0.5); }
      else if (o.j === 'bintang') { for (var bi = 0; bi < 10; bi++) { var bq = bi % 2 ? 0.44 : 1, bs = -Math.PI / 2 + bi * Math.PI / 5; c[bi ? 'lineTo' : 'moveTo'](Math.cos(bs) * bq * w * 0.525, Math.sin(bs) * bq * h * 0.525 + h * 0.025); } }
      else if (o.j === 'segitiga') { c.moveTo(0, -h / 2); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); }
      else if (o.j === 'pil') kotakBulat(c, -w / 2, -h / 2, w, h, Math.min(w, h) * (o.lengkung == null ? 0.5 : o.lengkung));
      else { var bh = h * 0.8, br = Math.min(w, bh) * 0.22; kotakBulat(c, -w / 2, -h / 2, w, bh, br); c.moveTo(-w * 0.26, -h / 2 + bh - 1); c.lineTo(-w * 0.3, h / 2); c.lineTo(-w * 0.06, -h / 2 + bh - 1); }
      c.closePath(); if (o.isi) { if (o.isi2) { var gb = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); gb.addColorStop(0, o.isi); gb.addColorStop(1, o.isi2); c.fillStyle = gb; } else c.fillStyle = o.isi; c.fill(); } if (o.warna && o.tebal) { c.strokeStyle = o.warna; c.lineWidth = o.tebal; c.lineJoin = 'round'; c.stroke(); }
    } else if (o.j === 'centang' || o.j === 'silang') {
      c.strokeStyle = o.warna; c.lineWidth = Math.min(w, h) * 0.16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
      if (o.j === 'centang') { c.moveTo(-w * 0.36, h * 0.02); c.lineTo(-w * 0.1, h * 0.3); c.lineTo(w * 0.38, -h * 0.32); }
      else { c.moveTo(-w * 0.32, -h * 0.32); c.lineTo(w * 0.32, h * 0.32); c.moveTo(w * 0.32, -h * 0.32); c.lineTo(-w * 0.32, h * 0.32); }
      c.stroke();
    }
    c.restore();
  };

  // ---------- panggung ----------
  var BEBAS = { kotak: 1, bulat: 1, sensor: 1, balon: 1, segitiga: 1, pil: 1 }; function bebas(o) { return BEBAS[o.j] || o.bebas || o.j === 'gambar' && o.pas || A.JENIS[o.j] && A.JENIS[o.j].bebas; } // boleh dilebarkan dan ditinggikan terpisah
  A.lapis = function (kanvas, opsi) {
    opsi = opsi || {};
    var W = 1, H = 1, latar = null, sumber = null, ob = [], pilih = null, mode = null, lalu = [], nanti = [], s = 1, dpr = 1, ctx = kanvas.getContext('2d');
    var jadwal = 0, jari = {}, gerak = null, baru = null, seri = 1, T = 0; // T: tepi di sekeliling halaman (piksel CSS), tempat pegangan objek yang melewati halaman
    kanvas.tabIndex = 0;
    if (!kanvas.getAttribute('aria-label')) kanvas.setAttribute('aria-label', 'Bidang sunting. Ketuk objek untuk memilih, seret untuk memindahkan.');
    var api = { zoom: 1, get objek() { return ob; }, get terpilih() { return pilih; }, get skala() { return s; } };

    function ukur() {
      var wadah = kanvas.parentNode, lebar = opsi.lebarMaks ? opsi.lebarMaks() : A.lebarIsi(wadah), maks = opsi.tinggiMaks ? opsi.tinggiMaks() : Math.max(280, window.innerHeight * 0.68);
      if (!lebar) return; T = opsi.tepi ? opsi.tepi() : 0;
      var k = Math.min((lebar - T * 2) / W, (maks - T * 2) / H, opsi.maksSkala || 6) * api.zoom;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      var cw = Math.max(1, Math.round(W * k)), ch = Math.max(1, Math.round(H * k));
      kanvas.style.width = cw + T * 2 + 'px'; kanvas.style.height = ch + T * 2 + 'px';
      kanvas.width = Math.max(1, Math.round((cw + T * 2) * dpr)); kanvas.height = Math.max(1, Math.round((ch + T * 2) * dpr));
      s = (kanvas.width - T * 2 * dpr) / W; api.kotak = { x: T, y: T, w: cw, h: ch };
    }
    function gambar() { if (!jadwal) jadwal = requestAnimationFrame(function () { jadwal = 0; lukis(); }); }
    function lukis() {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, kanvas.width, kanvas.height);
      var tp = T * dpr, lw = kanvas.width - tp * 2, lh = kanvas.height - tp * 2;
      if (latar) { ctx.imageSmoothingQuality = 'high'; if (tp) { ctx.save(); ctx.setTransform(1, 0, 0, 1, tp, tp); ctx.beginPath(); ctx.rect(0, 0, lw, lh); ctx.clip(); } latar(ctx, lw, lh); if (tp) ctx.restore(); }
      ctx.setTransform(s, 0, 0, s, tp, tp);
      A.kaitkan(ob); ob.forEach(function (o) { A.gambarObjek(ctx, o, sumber); });
      if (baru) A.gambarObjek(ctx, baru, sumber);
      if (tp) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.72)'; ctx.beginPath(); ctx.rect(0, 0, kanvas.width, kanvas.height); ctx.rect(tp, tp, lw, lh); ctx.fill('evenodd'); ctx.restore(); }
      if (opsi.atas) opsi.atas(ctx, s);
      if (pilih && pilih.j === 'banyak' && !opsi.tanpaBingkai) { var tq = dpr / s; ctx.save(); ctx.lineWidth = 1.3 * tq; ctx.strokeStyle = '#2f6fe0'; pilih.dari.forEach(function (z) { ctx.save(); ctx.translate(z.o.x, z.o.y); ctx.rotate(z.o.r || 0); ctx.strokeRect(-z.o.w / 2, -z.o.h / 2, z.o.w, z.o.h); ctx.restore(); }); ctx.restore(); }
      if (pilih && !opsi.tanpaBingkai && !api.tanpaBingkai) bingkai();
      if (gerak && gerak.cara === 'jaring' && gerak.p1) { var tj = dpr / s, a = gerak.p0, b = gerak.p1; ctx.save(); ctx.fillStyle = 'rgba(47,111,224,.14)'; ctx.strokeStyle = '#2f6fe0'; ctx.lineWidth = 1.4 * tj; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); }
      if (gerak && gerak.pandu && gerak.pandu.length) { ctx.save(); ctx.strokeStyle = '#ff2d95'; ctx.lineWidth = 1.3 * dpr / s; ctx.beginPath(); gerak.pandu.forEach(function (g) { if (g[0]) { ctx.moveTo(0, g[1]); ctx.lineTo(W, g[1]); } else { ctx.moveTo(g[1], 0); ctx.lineTo(g[1], H); } }); ctx.stroke(); ctx.restore(); }
      else if (gerak && gerak.cara === 'pindah' && (gerak.tx || gerak.ty)) { ctx.save(); ctx.strokeStyle = '#ff2d95'; ctx.lineWidth = 1.4 * dpr / s; ctx.beginPath(); if (gerak.tx) { ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); } if (gerak.ty) { ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); } ctx.stroke(); ctx.restore(); }
    }
    // titik pegangan dalam koordinat lokal objek
    function pegangan(o) {
      if (A.JENIS[o.j] && A.JENIS[o.j].pegangan) return A.JENIS[o.j].pegangan(o).concat(opsi.tanpaHapus ? [] : [['hapus', 0, -1]]);
      var p = [['ukur', 1, 1], ['putar', 0, -1]];
      if (!opsi.tanpaHapus) p.push(['hapus', 1, -1]);
      if (bebas(o)) p.push(['kiriatas', -1, -1], ['kananbawah', 1, 1], ['kiribawah', -1, 1]);
      if (o.j === 'teks' && !o.bs) p.push(['lebar', 1, 0]);
      if (opsi.sisi && bebas(o)) p.push(['sisik', 1, 0], ['sisib', 0, 1]);
      if (o.j === 'banyak' || o.j === 'grup') p = p.filter(function (z) { return z[0] === 'ukur' || z[0] === 'putar' || z[0] === 'hapus'; });
      if (o.j === 'garis' || o.j === 'panah') p = [['ujung', 1, 0], ['pangkal', -1, 0]].concat(opsi.tanpaHapus ? [] : [['hapus', 0, -1]]);
      return p;
    }
    function titik(o, p) {
      if (p[3]) return p[3]; var jr = 13 * dpr / s, dx = p[1] * o.w / 2, dy = p[2] * o.h / 2;
      if (o.j === 'garis' || o.j === 'panah') { if (p[0] === 'hapus') dy = -jr * 2.4; else dy = 0; }
      else { if (p[1]) dx += p[1] * jr * 0.35; if (p[2]) dy += p[2] * jr * 0.35; if (p[0] === 'putar') dy -= jr * 1.9; }
      var c = Math.cos(o.r || 0), n = Math.sin(o.r || 0), x = o.x + dx * c - dy * n, y = o.y + dx * n + dy * c;
      if (T) { var b = (T - 13) * dpr / s; x = Math.max(-b, Math.min(W + b, x)); y = Math.max(-b, Math.min(H + b, y)); } // pegangan objek yang melewati halaman tetap terjangkau
      return [x, y];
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
    function posisi(e) { var r = kanvas.getBoundingClientRect(); return [(e.clientX - r.left - T) / (r.width - T * 2) * W, (e.clientY - r.top - T) / (r.height - T * 2) * H]; }
    api.posisi = posisi; api.objekDi = function (p) { return kenaObjek(p, false); };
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
        var o = ob[i]; if (o.kunci || o.sembunyi) continue; if (A.JENIS[o.j] && A.JENIS[o.j].kena) { if (A.JENIS[o.j].kena(o, p, m + (sentuh ? 8 : 5) * dpr / s)) return o; continue; }
        var l = lokal(o, p), hh = Math.max(o.h / 2, o.j === 'garis' || o.j === 'panah' ? 8 * dpr / s : 0);
        if (Math.abs(l[0]) <= o.w / 2 + m && Math.abs(l[1]) <= hh + m) return o;
      }
      return null;
    }
    function salin(d) { return d.map(function (o) { return Object.assign({}, o); }); }
    // menyebar gerakan pilihan banyak ke objek-objek aslinya
    function sebar(v) { if (!v || v.j !== 'banyak') return; var k = v.w / v.w0, r = v.r || 0, c = Math.cos(r), n = Math.sin(r); v.dari.forEach(function (z) { var o = z.o, a = z.a, dx = (a.x - v.x0) * k, dy = (a.y - v.y0) * k; if (k !== 1 || o.w !== a.w) skalakan(o, a, k); o.x = v.x + dx * c - dy * n; o.y = v.y + dx * n + dy * c; o.r = (a.r || 0) + r; if (o.j === 'sambung') { o.r = 0; o.tebal = a.tebal * k; ['pa', 'pb'].forEach(function (q) { if (!a[q]) return; var x = (a[q][0] - v.x0) * k, y = (a[q][1] - v.y0) * k; o[q] = [v.x + x * c - y * n, v.y + x * n + y * c]; }); } }); }
    // menyusun pilihan banyak dari daftar objek; satu objek dipilih biasa, daftar kosong melepas pilihan
    api.pilihBanyak = function (l) { l = ob.filter(function (o) { return l.indexOf(o) >= 0; }); if (l.length < 2) { api.pilih(l[0] || null); return; } var a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; l.forEach(function (o) { var k = kotakPutar(o); a = Math.min(a, k[0]); c = Math.max(c, k[2]); b = Math.min(b, k[3]); d = Math.max(d, k[5]); }); var v = { j: 'banyak', x: (a + c) / 2, y: (b + d) / 2, w: Math.max(1, c - a), h: Math.max(1, d - b), r: 0, dari: l.map(function (o) { return { o: o, a: Object.assign({}, o) }; }) }; v.x0 = v.x; v.y0 = v.y; v.w0 = v.w; pilih = null; api.pilih(v); };
    api.isiPilihan = function () { return !pilih ? [] : pilih.j === 'banyak' ? pilih.dari.map(function (z) { return z.o; }) : [pilih]; };
    api.kotakPutar = kotakPutar;
    function catat() { if (opsi.catat) { opsi.catat(); return; } lalu.push(salin(ob)); if (lalu.length > 60) lalu.shift(); nanti = []; }
    function lapor(jenis) { if (opsi.onUbah) opsi.onUbah(pilih, jenis); }
    api.catat = catat;
    api.pilih = function (o) { if (pilih !== o) { pilih = o || null; if (opsi.onPilih) opsi.onPilih(pilih); } gambar(); };
    api.tambah = function (o, tanpaPilih) { catat(); o.id = seri++; if (o.x == null) { o.x = W / 2; o.y = H / 2; } o.r = o.r || 0; if (o.j === 'teks') A.ukurTeks(o); ob.push(o); if (!tanpaPilih) { pilih = null; api.pilih(o); } lapor('tambah'); gambar(); return o; };
    api.hapus = function (o) { o = o || pilih; if (!o) return; catat(); var bn = o.j === 'banyak' ? o.dari.map(function (z) { return z.o; }) : [o]; ob = ob.filter(function (x) { return bn.indexOf(x) < 0; }); if (pilih === o) { pilih = null; if (opsi.onPilih) opsi.onPilih(null); } lapor('hapus'); gambar(); };
    api.ubah = function (sifat, tanpaCatat) { if (!pilih) return; if (!tanpaCatat) catat(); var w0 = pilih.w, h0 = pilih.h, tetap = pilih.j === 'teks' && pilih.rata !== 'center' && (!sifat.rata || sifat.rata === pilih.rata); Object.assign(pilih, sifat);
      if (pilih.j === 'teks') { A.ukurTeks(pilih); if (tetap && w0) { // teks rata kiri atau kanan: tepi dan baris pertamanya tidak ikut bergeser
        var gx = (pilih.w - w0) / 2 * (pilih.rata === 'right' ? -1 : 1), gy = (pilih.h - h0) / 2, c = Math.cos(pilih.r || 0), n = Math.sin(pilih.r || 0); pilih.x += gx * c - gy * n; pilih.y += gx * n + gy * c; } }
      lapor('ubah'); gambar(); };
    function pulih(dari, ke) { if (!dari.length) return; var id = pilih && pilih.id; ke.push(salin(ob)); ob = dari.pop(); pilih = ob.filter(function (o) { return o.id === id; })[0] || null; if (opsi.onPilih) opsi.onPilih(pilih); lapor('urung'); gambar(); }
    api.urung = function () { if (opsi.urung) opsi.urung(); else pulih(lalu, nanti); };
    api.ulang = function () { if (opsi.ulang) opsi.ulang(); else pulih(nanti, lalu); };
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
        if (o && opsi.onPilihTambah && (e.shiftKey || e.ctrlKey || e.metaKey || api.banyak)) { opsi.onPilihTambah(o); e.preventDefault(); return; }
        if (o && pilih && pilih.j === 'banyak' && pilih.dari.some(function (z) { return z.o === o; })) gerak = { cara: 'pindah', p0: p, o0: Object.assign({}, pilih), belum: true, kena: o };
        else {
          if (!o) { api.pilih(null); if (!opsi.onJaring || sentuh && !api.banyak) return; gerak = { cara: 'jaring', p0: p }; }
          else { var sama = o === pilih; api.pilih(o); gerak = { cara: 'pindah', p0: p, o0: Object.assign({}, o), belum: true, sama: sama }; }
        }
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
      if (gerak.cara === 'jaring') { gerak.p1 = p; gambar(); return; }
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
      if (A.JENIS[o.j] && A.JENIS[o.j].tarik) { if (gerak.belum) { if (Math.hypot(p[0] - gerak.p0[0], p[1] - gerak.p0[1]) < 3 * dpr / s) return; gerak.belum = false; catat(); } if (gerak.cara !== 'cubit') A.JENIS[o.j].tarik(o, gerak.cara, p, gerak, ob); lapor('gerak'); gambar(); return; }
      if (gerak.cara === 'cubit') {
        var ids = Object.keys(jari); if (ids.length < 2) return;
        var q0 = jari[ids[0]], q1 = jari[ids[1]], k = Math.max(0.05, (Math.hypot(q0[0] - q1[0], q0[1] - q1[1]) || 1) / gerak.d0);
        skalakan(o, o0, k); o.r = tepatkan(o0.r + Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) - gerak.a0);
      } else if (gerak.cara === 'pindah') {
        if (gerak.belum) { if (Math.hypot(p[0] - gerak.p0[0], p[1] - gerak.p0[1]) < 3 * dpr / s) return; gerak.belum = false; catat(); }
        o.x = o0.x + p[0] - gerak.p0[0]; o.y = o0.y + p[1] - gerak.p0[1]; if (opsi.pandu) { pandukan(o, e); sebar(o); lapor('gerak'); gambar(); return; }
        if (opsi.jepit !== false) { o.x = Math.max(0, Math.min(W, o.x)); o.y = Math.max(0, Math.min(H, o.y)); }
        var t = 6 * dpr / s; gerak.tx = Math.abs(o.x - W / 2) < t && !e.altKey; gerak.ty = Math.abs(o.y - H / 2) < t && !e.altKey; if (gerak.tx) o.x = W / 2; if (gerak.ty) o.y = H / 2;
      } else if (gerak.cara === 'putar') {
        o.r = tepatkan(Math.atan2(p[1] - o.y, p[0] - o.x) + Math.PI / 2);
      } else if (gerak.cara === 'ujung' || gerak.cara === 'pangkal') {
        var si = gerak.cara === 'ujung' ? 1 : -1, c0 = Math.cos(o0.r), n0 = Math.sin(o0.r), dm = [o0.x - si * o0.w / 2 * c0, o0.y - si * o0.w / 2 * n0], vx = (p[0] - dm[0]) * si, vy = (p[1] - dm[1]) * si;
        o.w = Math.max(4, Math.hypot(vx, vy)); o.r = Math.atan2(vy, vx); o.x = (p[0] + dm[0]) / 2; o.y = (p[1] + dm[1]) / 2;
      } else if (gerak.cara === 'lebar') {
        var pt = o.u * (o.latar ? 0.56 : 0.12), lx = lokal(o0, p)[0] - lokal(o0, gerak.p0)[0] + o0.w / 2;
        if (opsi.sisi && (o.rata === 'left' || o.rata === 'right')) { // teks rata kiri atau kanan: tepi kiri dan baris pertamanya diam
          o.lebar = Math.max(o.u * 1.2, lx + o0.w / 2 - pt); A.ukurTeks(o); var dw = (o.w - o0.w) / 2, dt = (o.h - o0.h) / 2, c1 = Math.cos(o0.r), n1 = Math.sin(o0.r); o.x = o0.x + dw * c1 - dt * n1; o.y = o0.y + dw * n1 + dt * c1;
        } else { o.lebar = Math.max(o.u * 1.2, Math.abs(lx) * 2 - pt); A.ukurTeks(o); }
      } else if (gerak.cara === 'sisik' || gerak.cara === 'sisib') { // satu sisi saja; sisi seberangnya diam
        var q2 = lokal(o0, p), q3 = lokal(o0, gerak.p0), tg = gerak.cara === 'sisib', nv = Math.max(4, (tg ? o0.h : o0.w) + (tg ? q2[1] - q3[1] : q2[0] - q3[0])), sl = (nv - (tg ? o0.h : o0.w)) / 2, cr = Math.cos(o0.r), sr = Math.sin(o0.r);
        if (tg) { o.h = nv; o.x = o0.x - sl * sr; o.y = o0.y + sl * cr; } else { o.w = nv; o.x = o0.x + sl * cr; o.y = o0.y + sl * sr; }
      } else if (bebas(o)) {
        var sx = gerak.cara === 'kiriatas' || gerak.cara === 'kiribawah' ? -1 : 1, sy = gerak.cara === 'kiriatas' ? -1 : 1, q = lokal(o0, p), tx = -sx * o0.w / 2, ty = -sy * o0.h / 2;
        var nw = Math.max(4, (q[0] - tx) * sx), nh = Math.max(4, (q[1] - ty) * sy), cx = tx + sx * nw / 2, cy = ty + sy * nh / 2, c = Math.cos(o0.r), n = Math.sin(o0.r);
        o.w = nw; o.h = nh; o.x = o0.x + cx * c - cy * n; o.y = o0.y + cx * n + cy * c;
      } else if (gerak.cara === 'ukur') {
        if (opsi.sisi) { // sudut kiri atas diam
          var ca = Math.cos(o0.r), sa = Math.sin(o0.r), ax = o0.x + (-o0.w * ca + o0.h * sa) / 2, ay = o0.y + (-o0.w * sa - o0.h * ca) / 2, ux = o0.w * ca - o0.h * sa, uy = o0.w * sa + o0.h * ca, pj = ux * ux + uy * uy;
          skalakan(o, o0, Math.max(0.03, 1 + ((p[0] - gerak.p0[0]) * ux + (p[1] - gerak.p0[1]) * uy) / pj)); o.x = ax + (o.w * ca - o.h * sa) / 2; o.y = ay + (o.w * sa + o.h * ca) / 2;
        } else skalakan(o, o0, Math.max(0.03, Math.hypot(p[0] - o0.x, p[1] - o0.y) / (Math.hypot(gerak.p0[0] - o0.x, gerak.p0[1] - o0.y) || 1)));
      }
      sebar(o); lapor('gerak'); gambar();
    }
    // Menempel ke tengah dan tepi halaman serta ke tepi dan tengah objek lain, dengan garis pandu.
    function kotakPutar(o) { var c = Math.abs(Math.cos(o.r || 0)), n = Math.abs(Math.sin(o.r || 0)), w = (o.w * c + o.h * n) / 2, h = (o.w * n + o.h * c) / 2; return [o.x - w, o.x, o.x + w, o.y - h, o.y, o.y + h]; }
    function pandukan(o, e) {
      gerak.pandu = []; if (e.altKey) return; var t = 6 * dpr / s, b = kotakPutar(o), g = opsi.pandu(), X = [0, W / 2, W, g, W - g], Y = [0, H / 2, H, g, H - g];
      ob.forEach(function (z) { if (z === o || z.sembunyi || o.j === 'banyak' && o.dari.some(function (q) { return q.o === z; })) return; var k = kotakPutar(z); X.push(k[0], k[1], k[2]); Y.push(k[3], k[4], k[5]); });
      [[X, 0, 'x'], [Y, 3, 'y']].forEach(function (q) { var d0 = t, sl = 0, gr = null; q[0].forEach(function (v) { for (var i = 0; i < 3; i++) { var d = v - b[q[1] + i]; if (Math.abs(d) < d0 - 1e-6) { d0 = Math.abs(d); sl = d; gr = v; } } }); if (gr != null) { o[q[2]] += sl; gerak.pandu.push([q[2] === 'y' ? 1 : 0, gr]); } });
    }
    function skalakan(o, o0, k) {
      if (o.j === 'teks') { o.u = Math.max(4, o0.u * k); if (o0.lebar) o.lebar = o0.lebar * k; A.ukurTeks(o); }
      else { var m = Math.max(k, 6 / Math.max(o0.w, o0.h)); o.w = o0.w * m; o.h = o0.h * m; if (o0.j === 'coret') o.tebal = o0.tebal * m; }
    }
    function tepatkan(r) { var d = Math.PI / 2, n = Math.round(r / d) * d; if (Math.abs(r - n) < 0.06) r = n; r = Math.atan2(Math.sin(r), Math.cos(r)); return Math.abs(r) < 1e-6 ? 0 : r; }
    function lepas(e) {
      delete jari[e.pointerId];
      if (!gerak) return;
      if (gerak.cara === 'jaring') { var jr = gerak; gerak = null; gambar(); if (jr.p1) { var x0 = Math.min(jr.p0[0], jr.p1[0]), x1 = Math.max(jr.p0[0], jr.p1[0]), y0 = Math.min(jr.p0[1], jr.p1[1]), y1 = Math.max(jr.p0[1], jr.p1[1]); if (x1 - x0 > 4 * dpr / s || y1 - y0 > 4 * dpr / s) opsi.onJaring(ob.filter(function (o) { if (o.kunci || o.sembunyi) return false; var k = kotakPutar(o); return k[0] < x1 && k[2] > x0 && k[3] < y1 && k[5] > y0 && !(k[0] < x0 && k[2] > x1 && k[3] < y0 && k[5] > y1); })); } return; }
      if (gerak.cara === 'cubit') { if (Object.keys(jari).length < 2) { gerak = null; lapor('selesai'); } return; }
      if (baru) {
        var b = baru, cukup = b.j === 'coret' || Math.max(b.w, b.h) > 6 * dpr / s; baru = null;
        var cara = mode; gerak = null;
        if (cukup) { if (cara.sekali) api.mode(null); api.tambah(b, !cara.sekali); } else gambar();
        if (opsi.onSelesaiGambar) opsi.onSelesaiGambar(cukup ? b : null);
        return;
      }
      var ketuk = gerak.cara === 'pindah' && gerak.belum && gerak.sama, kn = gerak.cara === 'pindah' && gerak.belum && gerak.kena; gerak = null; if (kn) { api.pilih(kn); return; } if (pilih && pilih.j === 'banyak') api.pilihBanyak(pilih.dari.map(function (z) { return z.o; })); gambar(); lapor('selesai');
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
      if (g && !pilih.kunci) { e.preventDefault(); catat(); pilih.x += g[0] * j; pilih.y += g[1] * j; sebar(pilih); lapor('gerak'); gambar(); }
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

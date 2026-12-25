/* Alatku: gambar ke teks, foto tabel ke Excel, dan PDF ke teks. Pengenal huruf: Tesseract (Apache-2.0), berjalan di perangkat. */
(function () {
  'use strict';
  // "perundang-" + "undangan" dan kata ulang lain tetap bertanda hubung, "pelak-" + "sanaan" disambung
  function sambungKata(s, l) { var a = (/([A-Za-z]+)-$/.exec(s) || ['', ''])[1].toLowerCase(), b = (/^[A-Za-z]+/.exec(l) || [''])[0].toLowerCase(), ulang = b.length > 2 && a.length > 2 && (a.slice(-4) === b.slice(0, Math.max(4, a.length)).slice(-4) || a.indexOf(b.slice(0, Math.min(5, b.length))) >= 0 || b.indexOf(a.slice(-Math.min(5, a.length))) >= 0 || /^(non|anti|pra|pasca|sub|ber|se)$/.test(a) && /^[A-Z]/.test(l)); return ulang ? s + l : s.slice(0, -1) + l; }
  var A = window.Alatku;
  function q(r, s) { return r.querySelector(s); }
  var pekerja = null, bahasaKini = '', lapor = null;
  async function mesin(bahasa) {
    if (pekerja && bahasaKini === bahasa) return pekerja; if (pekerja) { try { await pekerja.terminate(); } catch (e) { /* abaikan */ } pekerja = null; }
    if (!window.Tesseract) await new Promise(function (res, rej) { var s = document.createElement('script'); s.src = A.url('ocr/tesseract.min.js'); s.onload = res; s.onerror = function () { rej(A.userError('Pembaca huruf gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.')); }; document.head.appendChild(s); });
    var gagal = null; pekerja = await window.Tesseract.createWorker(bahasa.split('+'), 1, { workerPath: A.url('ocr/worker.min.js'), corePath: A.url('ocr/tesseract-core-simd-lstm.wasm.js'), langPath: A.url('ocr').replace(/\/$/, ''), workerBlobURL: false, gzip: true, errorHandler: function (e) { gagal = e; }, logger: function (m) { if (lapor) lapor(m); } }).catch(function (e) { pekerja = null; throw A.userError('Pembaca huruf gagal disiapkan. Muat ulang halaman, lalu coba lagi.' + (gagal ? '' : '')); });
    bahasaKini = bahasa; return pekerja;
  }
  // Menyiapkan foto dokumen: abu-abu, ratakan bayangan, dan perbesar bila hurufnya kecil.
  function siapkan(k) {
    var pj = Math.max(k.width, k.height), z = pj < 1100 ? Math.min(2.4, 1900 / pj) : pj > 3200 ? 3200 / pj : pj < 1600 ? 1.5 : 1, W = Math.round(k.width * z), H = Math.round(k.height * z), c = z >= 1 ? A.canvas(W, H) : A.draw(k, W, H, '#fff'), x = c.getContext('2d', { willReadFrequently: true });
    if (z >= 1) { x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.imageSmoothingQuality = 'high'; x.drawImage(k, 0, 0, W, H); } var im = x.getImageData(0, 0, W, H), d = im.data, n = W * H, L = new Float32Array(n), i, j, jm = 0; for (i = 0, j = 0; i < n; i++, j += 4) { L[i] = d[j] * 0.299 + d[j + 1] * 0.587 + d[j + 2] * 0.114; jm += L[i]; }
    var gelap = jm / n < 100; if (gelap) for (i = 0; i < n; i++) L[i] = 255 - L[i]; // tangkapan layar mode gelap dibalik dulu
    var kw = Math.max(8, Math.round(W / 8)), kh = Math.max(8, Math.round(H / 8)), kc = new Float32Array(kw * kh); // latar diperkirakan dari bagian paling terang di sekitar tiap titik
    for (var y = 0; y < kh; y++) for (var a = 0; a < kw; a++) { var y0 = Math.floor(y * H / kh), x0 = Math.floor(a * W / kw), m = 0; for (var u = y0; u < Math.min(H, y0 + 8); u += 2) for (var v = x0; v < Math.min(W, x0 + 8); v += 2) if (L[u * W + v] > m) m = L[u * W + v]; kc[y * kw + a] = m; }
    var bg = A.boxBlur(kc, kw, kh, Math.max(3, Math.round(Math.max(kw, kh) / 28)), 2); for (y = 0, i = 0, j = 0; y < H; y++) { var by = Math.min(kh - 1, Math.floor(y * kh / H)) * kw; for (a = 0; a < W; a++, i++, j += 4) { var b = Math.max(40, bg[by + Math.min(kw - 1, Math.floor(a * kw / W))]), g = Math.min(255, L[i] / b * 250); d[j] = d[j + 1] = d[j + 2] = g; d[j + 3] = 255; } }
    x.putImageData(im, 0, 0); return c;
  }
  // Meluruskan foto tabel yang sedikit miring: sudut dengan proyeksi baris paling tegas menang.
  function luruskan(c) {
    var z = 700 / Math.max(c.width, c.height), W = Math.round(c.width * z), H = Math.round(c.height * z), k = A.draw(c, W, H), d = k.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data, px = []; for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) if (d[(y * W + x) * 4] < 150) px.push(x - W / 2, y - H / 2); if (px.length < 400) return c;
    var best = 0, bn = -1; for (var a = -4; a <= 4.01; a += 0.25) { var s = Math.sin(a * Math.PI / 180), co = Math.cos(a * Math.PI / 180), h = new Float32Array(H + 80), n = 0; for (var i = 0; i < px.length; i += 2) { var r = Math.round(px[i + 1] * co - px[i] * s + H / 2) + 40; if (r >= 0 && r < h.length) h[r]++; } for (i = 1; i < h.length; i++) n += (h[i] - h[i - 1]) * (h[i] - h[i - 1]); n *= 1 - Math.abs(a) * 0.004; if (n > bn) { bn = n; best = a; } }
    if (Math.abs(best) < 0.2) return c; var o = A.canvas(c.width, c.height), ox = o.getContext('2d', { willReadFrequently: true }); ox.fillStyle = '#fff'; ox.fillRect(0, 0, o.width, o.height); ox.imageSmoothingQuality = 'high'; ox.translate(o.width / 2, o.height / 2); ox.rotate(-best * Math.PI / 180); ox.drawImage(c, -c.width / 2, -c.height / 2); o._sudut = best; return o;
  }
  A.mesinOcr = { mesin: mesin, siapkan: siapkan, luruskan: luruskan, lapor: function (f) { lapor = f; }, sambung: sambungKata }; // dipakai t-fotoword.js
  // Mencari garis tabel, menghapusnya dari gambar (garis membingungkan pembaca huruf), dan mengembalikan letaknya.
  function garisTabel(c) {
    var W = c.width, H = c.height, x = c.getContext('2d', { willReadFrequently: true }), im = x.getImageData(0, 0, W, H), d = im.data, B = new Uint8Array(W * H), i, j, hp = new Float32Array(H), vp = new Float32Array(W), hap = new Uint8Array(W * H), mh = Math.max(45, W * 0.035), mv = Math.max(38, H * 0.03);
    for (i = 0; i < W * H; i++) B[i] = d[i * 4] < 165 ? 1 : 0;
    for (j = 0; j < H; j++) { var m = -1; for (i = 0; i <= W; i++) { var on = i < W && (B[j * W + i] || (i + 1 < W && B[j * W + i + 1] && m >= 0)); if (on) { if (m < 0) m = i; } else if (m >= 0) { if (i - m >= mh) { hp[j] += i - m; for (var u = m; u < i; u++) hap[j * W + u] |= 1; } m = -1; } } }
    for (i = 0; i < W; i++) { m = -1; for (j = 0; j <= H; j++) { on = j < H && (B[j * W + i] || (j + 1 < H && B[(j + 1) * W + i] && m >= 0)); if (on) { if (m < 0) m = j; } else if (m >= 0) { if (j - m >= mv) { vp[i] += j - m; for (u = m; u < j; u++) hap[u * W + i] |= 2; } m = -1; } } }
    function puncak(p, maks) { var bts = maks * 0.3, o = [], a = -1, jarak = 7; for (var q0 = 0; q0 <= p.length; q0++) { if (q0 < p.length && p[q0] > bts) { if (a < 0) a = q0; } else if (a >= 0) { var t = (a + q0 - 1) / 2; if (o.length && t - o[o.length - 1] < jarak) o[o.length - 1] = (o[o.length - 1] + t) / 2; else if (q0 - a < 40) o.push(t); a = -1; } } return o; }
    var mxh = 0, mxv = 0; for (j = 0; j < H; j++) mxh = Math.max(mxh, hp[j]); for (i = 0; i < W; i++) mxv = Math.max(mxv, vp[i]); var ys = mxh > W * 0.2 ? puncak(hp, mxh) : [], xs = mxv > H * 0.08 ? puncak(vp, mxv) : [];
    // garis palsu di tepi foto dibuang: garis tegak harus berada di rentang garis mendatar, dan sebaliknya
    function rentang(ps, tegak) { var a = [], b2 = []; ps.forEach(function (p) { p = Math.round(p); var lo = 1e9, hi = -1; for (var t = 0; t < (tegak ? H : W); t++) for (var e = -2; e <= 2; e++) { var X = tegak ? p + e : t, Y = tegak ? t : p + e; if (X >= 0 && Y >= 0 && X < W && Y < H && hap[Y * W + X] & (tegak ? 2 : 1)) { if (t < lo) lo = t; if (t > hi) hi = t; } } a.push(lo); b2.push(hi); }); var md = function (v) { return v.sort(function (m2, n2) { return m2 - n2; })[v.length >> 1]; }; return [md(a), md(b2)]; }
    if (xs.length >= 2 && ys.length >= 2) { var rx = rentang(ys, false), ry = rentang(xs, true), tl = Math.max(14, W * 0.012); xs = xs.filter(function (v) { return v >= rx[0] - tl && v <= rx[1] + tl; }); ys = ys.filter(function (v) { return v >= ry[0] - tl && v <= ry[1] + tl; }); }
    if (ys.length < 2 && xs.length < 2) return { xs: [], ys: [] };
    for (i = 0; i < W * H; i++) if (hap[i]) { var yy = (i / W) | 0, xx = i % W; for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var nx = xx + dx, ny = yy + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < H) { var o = (ny * W + nx) * 4; d[o] = d[o + 1] = d[o + 2] = 255; } } } x.putImageData(im, 0, 0); return { xs: xs, ys: ys };
  }
  // Membaca tabel: kanvas -> baris sel. Memakai garis tabel bila ada, kalau tidak memakai celah antarkolom.
  A.ocrTabel = async function (k, bahasa, cb) {
    lapor = function (m) { if (!cb) return; if (/loading|initializing/.test(m.status)) cb(0.02 + 0.2 * (m.progress || 0), 'Menyiapkan pembaca huruf, sekali saja'); else if (/recognizing/.test(m.status)) cb(0.25 + 0.75 * m.progress, 'Membaca isi tabel ' + Math.round(m.progress * 100) + '%'); };
    var w = await mesin(bahasa), c = luruskan(siapkan(k)), G = garisTabel(c), kata = []; await w.setParameters({ tessedit_pageseg_mode: '6' }); var r; try { r = await w.recognize(c, {}, { blocks: true }); } finally { await w.setParameters({ tessedit_pageseg_mode: '3' }); }
    (r.data.blocks || []).forEach(function (b) { (b.paragraphs || []).forEach(function (p) { (p.lines || []).forEach(function (l) { (l.words || []).forEach(function (o) { var t = o.text.replace(/^[|\[\]_]+|[|\[\]_]+$/g, '').trim(); if (t && o.confidence > 12 && !(o.confidence < 45 && /^[^\wÀ-ž]+$/.test(t))) kata.push({ t: t, yk: o.confidence, x0: o.bbox.x0, x1: o.bbox.x1, y0: o.bbox.y0, y1: o.bbox.y1 }); }); }); }); });
    if (G.xs.length >= 3) {
      var xs = G.xs, ys = G.ys, nk = xs.length - 1, pakaiY = ys.length >= 3, luarA = [], luarB = [], dalam = []; kata.forEach(function (o) { var cy = (o.y0 + o.y1) / 2; var cx = (o.x0 + o.x1) / 2, luar = pakaiY && (cy < ys[0] || cy > ys[ys.length - 1]) || cx < xs[0] || cx > xs[nk]; if (!luar) dalam.push(o); else if (o.yk > 72 && /[A-Za-z0-9]{2}/.test(o.t)) (cy < (pakaiY ? ys[0] : 0) ? luarA : luarB).push(o); });
      var kol = function (o) { var cx = (o.x0 + o.x1) / 2, q0 = 0; while (q0 < nk - 1 && cx > xs[q0 + 1]) q0++; return q0; }, lepas = function (d) { return A.tabelDariKata(d, { spasi: true, sambung: false, celah: 99 }).baris.map(function (b) { var z = Array(nk).fill(''); z[0] = Array.prototype.filter.call(b, Boolean).join(' '); return z; }); }, br = [];
      if (pakaiY) { for (var i = 0; i < ys.length - 1; i++) { var isi = Array.from({ length: nk }, function () { return []; }); dalam.forEach(function (o) { var cy = (o.y0 + o.y1) / 2; if (cy >= ys[i] && cy < ys[i + 1]) isi[kol(o)].push(o); }); br.push(isi.map(function (s) { return A.tabelDariKata(s, { spasi: true, sambung: false, celah: 99 }).baris.map(function (b) { return Array.prototype.filter.call(b, Boolean).join(' '); }).join('\n'); })); } }
      else { var grup = []; dalam.sort(function (a, b) { return a.y0 - b.y0; }).forEach(function (o) { var g0 = grup[grup.length - 1], cy = (o.y0 + o.y1) / 2; if (g0 && cy < g0.b) { g0.k.push(o); } else grup.push({ b: o.y1, k: [o] }); }); br = grup.map(function (g0) { var z = Array.from({ length: nk }, function () { return []; }); g0.k.sort(function (a, b) { return a.x0 - b.x0; }).forEach(function (o) { z[kol(o)].push(o.t); }); return z.map(function (s) { return s.join(' '); }); }); }
      br = br.filter(function (b) { return b.some(Boolean); }); return { baris: lepas(luarA).concat(br, lepas(luarB)), garis: true };
    }
    return { baris: A.tabelDariKata(kata, { spasi: true }).baris, garis: false };
  };
  // kanvas -> { teks, yakin, kata:[{t,x0,x1,y0,y1}] }
  A.ocr = async function (k, bahasa, cb, rapikan) {
    lapor = function (m) { if (!cb) return; if (/loading|initializing/.test(m.status)) cb(0.02 + 0.2 * (m.progress || 0), 'Menyiapkan pembaca huruf, sekali saja'); else if (/recognizing/.test(m.status)) cb(0.25 + 0.75 * m.progress, 'Membaca huruf ' + Math.round(m.progress * 100) + '%'); };
    var w = await mesin(bahasa), c = siapkan(k), r = await w.recognize(c, { rotateAuto: true }, { text: true, blocks: true }), kata = [], par = []; c.width = c.height = 0;
    (r.data.blocks || []).forEach(function (b) { (b.paragraphs || []).forEach(function (p) { var ls = (p.lines || []).map(function (l) { (l.words || []).forEach(function (o) { if (o.text.trim() && o.confidence > 20) kata.push({ t: o.text, x0: o.bbox.x0, x1: o.bbox.x1, y0: o.bbox.y0, y1: o.bbox.y1 }); }); return l.text.replace(/\s+$/, ''); }).filter(Boolean); if (ls.length) par.push(rapikan ? ls.reduce(function (s, l) { return !s ? l : /[A-Za-z]-$/.test(s) ? sambungKata(s, l) : s + ' ' + l; }, '') : ls.join('\n')); }); });
    return { teks: par.length ? par.join('\n\n') : (r.data.text || '').trim(), yakin: r.data.confidence || 0, kata: kata };
  };
  // File gambar atau PDF -> fungsi per halaman yang menghasilkan kanvas
  async function halamanDari(f, root) {
    if (!A.isPdf(f)) return { n: 1, ambil: async function () { return A.bukaFoto(f, 12e6); }, tutup: function () {} };
    var bytes = new Uint8Array(await f.arrayBuffer()), st = {}, doc = await A.openPdf(bytes, root, st);
    return { n: doc.numPages, doc: doc, ambil: async function (i) { var p = await doc.getPage(i + 1), v1 = p.getViewport({ scale: 1 }), s = Math.min(3, Math.sqrt(9e6 / (v1.width * v1.height))), vp = p.getViewport({ scale: s }), c = A.canvas(vp.width, vp.height); await p.render({ canvas: c, viewport: vp, background: '#ffffff' }).promise; p.cleanup(); return c; }, tutup: function () { A.closePdf(doc); } };
  }
  async function docxPolos(teks, judul) { // satu paragraf per baris kosong
    var JSZip = await A.lib('jszip'), z = new JSZip(), x = function (s) { return s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }, H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    z.file('[Content_Types].xml', H + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
    z.file('_rels/.rels', H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
    z.file('word/document.xml', H + '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + teks.split(/\n{2,}/).map(function (p) { return '<w:p><w:pPr><w:spacing w:after="160" w:line="276" w:lineRule="auto"/></w:pPr>' + p.split('\n').map(function (l, i) { return '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/></w:rPr>' + (i ? '<w:br/>' : '') + '<w:t xml:space="preserve">' + x(l) + '</w:t></w:r>'; }).join('') + '</w:p>'; }).join('') + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>');
    return z.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  A.docxPolos = docxPolos;
  function tampilTeks(out, teks, nama, chip, detail, catatan) {
    var ta = A.h('textarea', { class: 'textout', rows: 14, 'aria-label': 'Hasil teks, bisa diperbaiki langsung' }); ta.value = teks;
    A.result(out, { chip: chip, detail: detail, body: [catatan ? A.h('p', { class: 'hint', text: catatan }) : null, ta], buttons: [{ label: 'Salin teks', onClick: function () { A.copy(ta.value); } }, { label: 'Unduh TXT', ghost: true, onClick: function () { A.save(new Blob([ta.value], { type: 'text/plain;charset=utf-8' }), nama + '.txt'); } }, { label: 'Unduh Word', ghost: true, onClick: async function () { A.save(await docxPolos(ta.value), nama + '.docx'); } }] });
  }
  function pasang(root, p, olah) {
    var drop = q(root, '[data-drop]'), run = q(root, '[data-run]'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), prog = A.progress(q(root, '[data-progress]')), files = [], judul = q(drop, 'b').textContent;
    function terima(fs) { files = fs.filter(function (f) { return A.isPdf(f) || A.isImage(f); }); A.msg(msg, files.length < fs.length ? 'File selain gambar dan PDF dilewati.' : '', 'warn'); q(drop, 'b').textContent = files.length ? (files.length === 1 ? files[0].name : files.length + ' file dipilih') : judul; run.disabled = !files.length; out.hidden = true; }
    A.drop(drop, terima); A.tempelFoto(terima);
    run.addEventListener('click', async function () { A.busy(run, true, 'Membaca…'); A.msg(msg, ''); out.hidden = true; prog.set(0.01, 'Membuka file…'); try { await olah(files, prog, out, msg); } catch (e) { A.msg(msg, e.user ? e.message : A.pdfError(e), 'crit'); } prog.hide(); A.busy(run, false); });
  }

  // ======================= GAMBAR KE TEKS =======================
  A.register('gambar-ke-teks', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); };
    pasang(root, p, async function (files, prog, out, msg) {
      var hs = [], yakin = 0, n = 0, tot = 0, hl = []; for (var i = 0; i < files.length; i++) { var h = await halamanDari(files[i], root); hl.push(h); tot += h.n; }
      for (i = 0; i < hl.length; i++) { for (var j = 0; j < hl[i].n; j++) { var k = await hl[i].ambil(j), r = await A.ocr(k, by('bahasa').value, function (f, t) { prog.set((n + f) / tot, (tot > 1 ? 'Gambar ' + (n + 1) + ' dari ' + tot + ': ' : '') + t); }, by('rapi').checked); k.width = k.height = 0; hs.push(r.teks); yakin += r.yakin; n++; } hl[i].tutup(); }
      var t = hs.filter(Boolean).join('\n\n'); if (!t.trim()) { A.msg(msg, 'Tidak ada tulisan yang terbaca. Pakai foto yang lebih dekat, terang, dan tidak miring.', 'warn'); return; } yakin = Math.round(yakin / tot);
      tampilTeks(out, t, A.baseName(files[0].name) + '-teks', yakin >= 70 ? { text: 'Teks terbaca', kind: 'good' } : { text: 'Perlu diperiksa', kind: 'warn' }, A.num((t.match(/\S+/g) || []).length) + ' kata, keyakinan ' + yakin + '%', yakin >= 85 ? 'Periksa lagi angka dan nama sebelum dipakai.' : 'Tulisannya agak sulit dibaca, jadi periksa lagi hasilnya. Foto yang lebih tajam dan tegak lurus biasanya memberi hasil lebih baik.');
    });
  });

  // ======================= FOTO TABEL KE EXCEL =======================
  A.register('foto-ke-excel', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); };
    pasang(root, p, async function (files, prog, out, msg) {
      var lembar = [], n = 0, tot = 0, hl = [], i, j; for (i = 0; i < files.length; i++) { var h = await halamanDari(files[i], root); hl.push(h); tot += h.n; }
      for (i = 0; i < hl.length; i++) { for (j = 0; j < hl[i].n; j++) { var k = await hl[i].ambil(j), tb = await A.ocrTabel(k, by('bahasa').value, function (f, t) { prog.set((n + f) / tot, t); }); k.width = k.height = 0; n++; if (tb.baris.length) lembar.push({ nama: 'Tabel ' + (lembar.length + 1), baris: tb.baris }); } hl[i].tutup(); }
      if (!lembar.length) { A.msg(msg, 'Tidak ada tabel yang terbaca. Pastikan fotonya tegak, terang, dan garis kolomnya tidak terpotong.', 'warn'); return; }
      var kini = 0, wadah = A.h('div', { class: 'gulung' }), pilih = lembar.length > 1 ? A.h('div', { class: 'chips' }, lembar.map(function (L, x) { return A.h('button', { type: 'button', 'aria-pressed': String(!x), text: L.nama, onclick: function () { kini = x; A.$$('button', pilih).forEach(function (b, y) { b.setAttribute('aria-pressed', String(y === x)); }); lukis(); } }); })) : null;
      function lukis() { var L = lembar[kini], t = A.h('table', { class: 'tabel edit' }); L.baris.forEach(function (r, y) { t.appendChild(A.h('tr', null, r.map(function (v, x) { var d = A.h('td', { contenteditable: 'true', spellcheck: 'false' }); d.textContent = v; d.addEventListener('input', function () { L.baris[y][x] = d.innerText.replace(/\n+$/, ''); }); return d; }))); }); wadah.textContent = ''; wadah.appendChild(t); } lukis();
      function sel(v) { var a = by('angka').checked ? A.angkaDariTeks(v) : null; return a ? { v: a.v, f: a.f, garis: 1 } : { v: v, garis: 1, bungkus: /\n/.test(v) }; } var nama = A.baseName(files[0].name);
      A.result(out, { chip: { text: 'Tabel terbaca', kind: 'good' }, detail: lembar.length + ' tabel, ' + lembar.reduce(function (s, L) { return s + L.baris.length; }, 0) + ' baris', body: [A.h('p', { class: 'hint', text: 'Klik sel mana pun untuk memperbaiki isinya sebelum diunduh. Periksa terutama angka 0, 1, 5, dan 8.' }), pilih, wadah], buttons: [{ label: 'Unduh Excel', onClick: async function () { A.save(await A.buatXlsx(lembar.map(function (L) { return { nama: L.nama, baris: L.baris.map(function (r) { return Array.prototype.map.call(r, sel); }) }; }), nama), nama + '.xlsx'); } }, { label: 'Salin untuk ditempel di Excel', ghost: true, onClick: function () { A.copy(lembar[kini].baris.map(function (r) { return Array.prototype.map.call(r, function (v) { return /[\t\n"]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join('\t'); }).join('\n')); } }] });
    });
  });

  // ======================= PDF KE TEKS =======================
  A.register('pdf-ke-teks', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); };
    function baris(items) { // potongan teks PDF -> baris sesuai posisi
      var L = [], k = null; items.forEach(function (it) { if (it.str == null) return; var x = it.transform[4], y = it.transform[5], h = Math.hypot(it.transform[2], it.transform[3]) || 10; if (k && Math.abs(k.y - y) < h * 0.5) { var g = x - k.x1; k.t += (g > h * 1.6 ? '\t' : g > h * 0.12 && !/\s$/.test(k.t) && !/^\s/.test(it.str) ? ' ' : '') + it.str; k.x1 = x + it.width; } else if (it.str.trim()) { k = { t: it.str, y: y, x0: x, x1: x + it.width, h: h }; L.push(k); } }); return L;
    }
    pasang(root, p, async function (files, prog, out, msg) {
      var hs = [], hOcr = 0, tot = 0, n = 0, dok = [], i, j; files = files.filter(A.isPdf); if (!files.length) throw A.userError('Pilih file PDF.'); for (i = 0; i < files.length; i++) { var h = await halamanDari(files[i], root); dok.push(h); tot += h.n; }
      for (i = 0; i < dok.length; i++) { for (j = 0; j < dok[i].n; j++) {
        prog.set(n / tot, 'Mengambil teks halaman ' + (n + 1) + ' dari ' + tot); var pg = await dok[i].doc.getPage(j + 1), tc = await pg.getTextContent(), L = baris(tc.items), t = '';
        if (L.reduce(function (s, l) { return s + l.t.trim().length; }, 0) < 12 && by('ocr').checked) { var k = await dok[i].ambil(j), r = await A.ocr(k, 'ind+eng', function (f, s) { prog.set((n + f) / tot, 'Halaman ' + (n + 1) + ' hasil scan. ' + s); }, by('gabung').checked); k.width = k.height = 0; t = r.teks; hOcr++; }
        else if (by('gabung').checked) { var kn = Math.max.apply(null, L.map(function (l) { return l.x1; }).concat(1)); L.forEach(function (l, z) { var a = L[z - 1], jauh = a && a.y - l.y > l.h * 1.9, pendek = a && a.x1 < kn - (kn - a.x0) * 0.14, daftar = /^\s*(\d{1,3}[.)]|[a-z][.)]|[•\-–])\s/.test(l.t); if (a && !jauh && a.y >= l.y && !pendek && !daftar && !/\t/.test(l.t) && /[A-Za-z]-$/.test(t)) { t = sambungKata(t, l.t); return; } t += !a ? l.t : jauh || a.y < l.y ? '\n\n' + l.t : pendek || daftar || /\t/.test(l.t) ? '\n' + l.t : /[A-Za-z]-$/.test(t) ? '' + l.t : ' ' + l.t; }); } else t = L.map(function (l) { return l.t; }).join('\n');
        hs.push((by('nomor').checked ? '[Halaman ' + (j + 1) + ']\n' : '') + t.replace(/[ \u00a0]+\n/g, '\n').trim()); pg.cleanup(); n++; } dok[i].tutup(); }
      var teks = hs.join('\n\n').trim(); if (!teks.replace(/\[Halaman \d+\]/g, '').trim()) { A.msg(msg, 'PDF ini tidak berisi teks. Centang "Baca halaman hasil scan" lalu coba lagi.', 'warn'); return; }
      tampilTeks(out, teks, A.baseName(files[0].name), { text: 'Teks terambil', kind: 'good' }, tot + ' halaman, ' + A.num((teks.match(/\S+/g) || []).length) + ' kata', hOcr ? hOcr + ' halaman berupa hasil scan dan dibaca dengan pengenal huruf, jadi periksa lagi isinya.' : '');
    });
  });
})();

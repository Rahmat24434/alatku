/* Alatku — alat PDF. pdf-lib untuk menyusun/mengubah PDF, PDF.js untuk membaca & merender. */
(function () {
  'use strict';
  var A = window.Alatku;
  var MM = 72 / 25.4;
  var SIZES = { a4: [595.28, 841.89], f4: [215 * MM, 330 * MM], letter: [612, 792], legal: [612, 1008] };

  function q(root, s) { return root.querySelector(s); }
  function byId(p, k) { return document.getElementById(p + k); }
  function base(name) { return A.baseName(name); }
  function pdfBlob(bytes) { return new Blob([bytes], { type: 'application/pdf' }); }
  function stamp(doc) { doc.setProducer('Alatku'); doc.setCreator('Alatku'); }

  // "1-3, 5, 8-" -> indeks 0-based sesuai urutan tulisan, tanpa duplikat
  function parseRanges(str, max) {
    var out = [], seen = {}, parts = String(str || '').split(/[,;]+/);
    for (var i = 0; i < parts.length; i++) {
      var s = parts[i].replace(/\s+/g, '');
      if (!s) continue;
      var m = s.match(/^(\d*)[-–](\d*)$/), a, b;
      if (m && (m[1] || m[2])) { a = m[1] ? +m[1] : 1; b = m[2] ? +m[2] : max; }
      else if (/^\d+$/.test(s)) { a = b = +s; }
      else return { error: 'Format halaman tidak dikenali: "' + parts[i].trim() + '". Contoh yang benar: 1-3, 5, 8-' };
      if (a < 1 || b > max || a > b) return { error: 'Halaman "' + s + '" di luar jangkauan. PDF ini punya ' + max + ' halaman.' };
      for (var k = a; k <= b; k++) if (!seen[k]) { seen[k] = 1; out.push(k - 1); }
    }
    if (!out.length) return { error: 'Tulis halaman yang ingin diambil, misalnya 1-3, 5.' };
    return { pages: out };
  }
  A.parseRanges = parseRanges;

  // Bingkai visual halaman (memperhitungkan /Rotate dan CropBox) -> koordinat PDF.
  function frame(page) {
    var box = page.getCropBox();
    var r = ((page.getRotation().angle % 360) + 360) % 360;
    var side = r === 90 || r === 270;
    return {
      vw: side ? box.height : box.width,
      vh: side ? box.width : box.height,
      r: r,
      at: function (vx, vy) {
        var W = box.width, H = box.height, px, py;
        if (r === 0) { px = vx; py = vy; }
        else if (r === 90) { px = W - vy; py = vx; }
        else if (r === 180) { px = W - vx; py = H - vy; }
        else { px = vy; py = H - vx; }
        return { x: box.x + px, y: box.y + py };
      },
    };
  }

  async function renderPage(page, scale, maxPx) {
    var vp = page.getViewport({ scale: scale });
    var lim = maxPx || 14e6;
    if (vp.width * vp.height > lim) vp = page.getViewport({ scale: scale * Math.sqrt(lim / (vp.width * vp.height)) });
    var c = A.canvas(Math.floor(vp.width), Math.floor(vp.height));
    await page.render({ canvas: c, viewport: vp, background: '#ffffff' }).promise;
    return c;
  }

  // Input satu PDF: memuat, menghitung halaman, menampilkan kartu file.
  function pdfInput(root, opts) {
    var st = { file: null, bytes: null, pages: 0, ok: false, password: null };
    var info = q(root, '[data-info]'), run = q(root, '[data-run]'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]');
    A.drop(q(root, '[data-drop]'), async function (files) {
      var f = files[0];
      A.msg(msg, '');
      out.hidden = true;
      if (!A.isPdf(f)) { A.msg(msg, 'Pilih file berformat PDF.', 'crit'); return; }
      st.file = f; st.ok = false; st.password = null;
      if (run) run.disabled = true;
      A.filecard(info, f, 'membaca…');
      try {
        st.bytes = new Uint8Array(await f.arrayBuffer());
        if (opts.engine === 'pdfjs') {
          var d = await A.openPdf(st.bytes, root, st);
          st.pages = d.numPages;
          await A.closePdf(d);
        } else {
          var L = await A.lib('pdflib');
          var d2 = await L.PDFDocument.load(st.bytes, { ignoreEncryption: true, updateMetadata: false });
          st.pages = d2.getPageCount();
          if (d2.isEncrypted) throw A.userError('PDF ini terkunci (terenkripsi), jadi belum bisa diubah dengan alat ini. Buka kuncinya dulu di aplikasi PDF, lalu coba lagi.');
        }
        A.filecard(info, f, st.pages + ' halaman');
        st.ok = true;
        if (run) run.disabled = false;
        if (opts.onLoad) opts.onLoad(st);
      } catch (e) {
        A.filecard(info, f, '');
        A.msg(msg, A.pdfError(e), 'crit');
      }
    });
    return st;
  }

  function parts(root) {
    return { run: q(root, '[data-run]'), msg: q(root, '[data-msg]'), out: q(root, '[data-out]'), prog: A.progress(q(root, '[data-progress]')) };
  }

  // ======================= KOMPRES PDF =======================
  A.register('kompres-pdf', function (root, p) {
    var u = parts(root), st = pdfInput(root, { engine: 'pdfjs' });
    var hint = q(root, '[data-mode-hint]');
    var HINTS = {
      ringan: 'Teks tetap bisa dipilih dan dicari. Penghematan biasanya kecil, tergantung isi PDF.',
      kuat: 'Setiap halaman diubah menjadi gambar: ukuran jauh lebih kecil, tetapi teks tidak bisa dipilih lagi. Paling cocok untuk PDF hasil scan.',
      target: 'Alat mencari kualitas terbaik yang masih di bawah ukuran maksimal. Halaman diubah menjadi gambar.',
    };
    var mode = A.seg(root, 'mode', function (v) { hint.textContent = HINTS[v]; });
    hint.textContent = HINTS[mode.value];
    var target = byId(p, 'target');
    A.presets(q(root, '[data-presets]'), target);
    var LEVELS = { tinggi: [150, 0.72], sedang: [120, 0.62], rendah: [96, 0.5] };
    var LADDER = [[150, 0.72], [150, 0.58], [130, 0.52], [115, 0.46], [100, 0.42], [90, 0.38], [80, 0.34], [72, 0.3], [62, 0.28], [54, 0.25], [46, 0.22]];

    async function light() {
      u.prog.set(0.3, 'Menyusun ulang struktur PDF…');
      var L = await A.lib('pdflib');
      var doc = await L.PDFDocument.load(st.bytes, { updateMetadata: false });
      u.prog.set(0.7, 'Menyimpan…');
      return { blob: pdfBlob(await doc.save({ useObjectStreams: true })), lossless: true };
    }
    async function raster(dpi, quality) {
      var L = await A.lib('pdflib'), doc = await A.openPdf(st.bytes, root, st), out = await L.PDFDocument.create();
      stamp(out);
      try {
        for (var i = 1; i <= doc.numPages; i++) {
          u.prog.set((i - 1) / doc.numPages, 'Memproses halaman ' + i + ' dari ' + doc.numPages + '…');
          var page = await doc.getPage(i), vp = page.getViewport({ scale: 1 });
          var c = await renderPage(page, dpi / 72);
          var jpg = await A.toBlob(c, 'image/jpeg', quality);
          c.width = c.height = 0;
          page.cleanup();
          var img = await out.embedJpg(new Uint8Array(await jpg.arrayBuffer()));
          out.addPage([vp.width, vp.height]).drawImage(img, { x: 0, y: 0, width: vp.width, height: vp.height });
        }
      } finally { A.closePdf(doc); }
      u.prog.set(1, 'Menyimpan…');
      return { blob: pdfBlob(await out.save({ useObjectStreams: true })) };
    }
    async function toTarget(maxBytes) {
      if (st.file.size <= maxBytes) return { blob: st.file, already: true };
      var L = await A.lib('pdflib'), doc = await A.openPdf(st.bytes, root, st), n = doc.numPages;
      var mdpi = n > 60 ? 120 : 150, masters = [];
      try {
        for (var i = 1; i <= n; i++) {
          u.prog.set(0.5 * (i - 1) / n, 'Membaca halaman ' + i + ' dari ' + n + '…');
          var page = await doc.getPage(i), vp = page.getViewport({ scale: 1 });
          var c = await renderPage(page, mdpi / 72);
          masters.push({ blob: await A.toBlob(c, 'image/jpeg', 0.9), w: vp.width, h: vp.height, cw: c.width, ch: c.height });
          c.width = c.height = 0;
          page.cleanup();
        }
      } finally { A.closePdf(doc); }
      async function build(k) {
        var scale = Math.min(LADDER[k][0], mdpi) / mdpi, quality = LADDER[k][1];
        var out = await L.PDFDocument.create();
        stamp(out);
        for (var j = 0; j < masters.length; j++) {
          var m = masters[j], bmp = await A.loadImage(m.blob);
          var c2 = A.draw(bmp, m.cw * scale, m.ch * scale, '#ffffff');
          if (bmp.close) bmp.close();
          var jpg = await A.toBlob(c2, 'image/jpeg', quality);
          c2.width = c2.height = 0;
          var img = await out.embedJpg(new Uint8Array(await jpg.arrayBuffer()));
          out.addPage([m.w, m.h]).drawImage(img, { x: 0, y: 0, width: m.w, height: m.h });
        }
        return pdfBlob(await out.save({ useObjectStreams: true }));
      }
      var lo = 0, hi = LADDER.length - 1, best = null, smallest = null, step = 0, steps = Math.ceil(Math.log2(LADDER.length)) + 1;
      while (lo <= hi) {
        var mid = (lo + hi) >> 1;
        step++;
        u.prog.set(0.5 + 0.5 * Math.min(step / steps, 0.96), 'Mencari ukuran terbaik (percobaan ' + step + ')…');
        var b = await build(mid);
        if (!smallest || b.size < smallest.size) smallest = b;
        if (b.size <= maxBytes) { best = b; hi = mid - 1; } else { lo = mid + 1; }
      }
      if (best) return { blob: best, reached: true };
      return { blob: smallest, reached: false };
    }

    u.run.addEventListener('click', async function () {
      if (!st.ok) return;
      A.msg(u.msg, '');
      u.out.hidden = true;
      A.busy(u.run, true);
      try {
        var res, maxBytes = 0;
        if (mode.value === 'ringan') res = await light();
        else if (mode.value === 'kuat') { var lv = LEVELS[byId(p, 'level').value]; res = await raster(lv[0], lv[1]); }
        else {
          var kb = parseFloat(String(target.value).replace(',', '.'));
          if (!(kb >= 30)) throw A.userError('Isi ukuran maksimal minimal 30 KB.');
          maxBytes = kb * 1000;
          res = await toTarget(maxBytes);
        }
        show(res, maxBytes);
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), 'crit');
      } finally {
        u.prog.hide();
        A.busy(u.run, false);
      }
    });

    function show(res, maxBytes) {
      var before = st.file.size, after = res.blob.size, name = base(st.file.name) + '-kompres.pdf';
      if (res.already) {
        A.result(u.out, { chip: { text: 'Sudah di bawah target', kind: 'info' }, detail: A.bytes(before) + ' · ' + st.pages + ' halaman', body: A.h('p', { class: 'hint', text: 'Ukuran PDF ini sudah di bawah batas yang kamu isi, jadi tidak perlu dikompres.' }) });
        return;
      }
      if (after >= before) {
        A.result(u.out, {
          chip: { text: 'Tidak lebih kecil', kind: 'warn' }, detail: A.bytes(before) + ' → ' + A.bytes(after),
          body: A.h('p', { class: 'hint', text: res.lossless ? 'PDF ini sudah ringkas untuk mode Ringan. Coba mode Kuat atau Target ukuran untuk hasil yang jauh lebih kecil.' : 'PDF ini sebagian besar berisi teks, sehingga mengubahnya menjadi gambar malah memperbesar ukuran. Gunakan mode Ringan.' }),
        });
        return;
      }
      var saved = Math.round((1 - after / before) * 100);
      var note = null, chip = { text: 'Hemat ' + saved + '%', kind: 'good' };
      if (res.reached === false) {
        chip = { text: 'Belum di bawah target', kind: 'warn' };
        note = A.h('p', { class: 'hint', text: 'Ukuran terkecil yang bisa dicapai tanpa membuat tulisan sulit dibaca adalah ' + A.bytes(after) + ' (target ' + A.bytes(maxBytes) + '). Coba naikkan batas ukuran, atau pisahkan PDF menjadi beberapa bagian dengan alat Pisah PDF.' });
      }
      A.result(u.out, {
        chip: chip, detail: A.bytes(before) + ' → ' + A.bytes(after) + ' · ' + st.pages + ' halaman', body: note,
        buttons: [{ label: 'Unduh PDF', onClick: function () { A.save(res.blob, name); } }],
      });
    }
  });

  // ======================= GABUNG PDF =======================
  A.register('gabung-pdf', function (root) {
    var u = parts(root), clr = q(root, '[data-clear]');
    function ready(it) { return !it.bad && it.bytes; }
    var list = A.fileList(q(root, '[data-list]'), {
      onChange: function (items) { u.run.disabled = items.filter(ready).length < 2; clr.hidden = !items.length; },
    });
    A.drop(q(root, '[data-drop]'), async function (files) {
      A.msg(u.msg, '');
      u.out.hidden = true;
      var pdfs = files.filter(A.isPdf), skipped = files.length - pdfs.length;
      if (skipped) A.msg(u.msg, skipped + ' file bukan PDF dilewati.', 'warn');
      var added = list.add(pdfs, 'membaca…');
      var L;
      try { L = await A.lib('pdflib'); } catch (e) { A.msg(u.msg, A.pdfError(e), 'crit'); return; }
      for (var i = 0; i < added.length; i++) {
        var it = added[i];
        try {
          it.bytes = new Uint8Array(await it.file.arrayBuffer());
          var d = await L.PDFDocument.load(it.bytes, { ignoreEncryption: true, updateMetadata: false });
          it.pages = d.getPageCount();
          if (d.isEncrypted) { it.bad = true; it.meta = 'Terkunci, tidak bisa digabung'; }
          else it.meta = A.bytes(it.file.size) + ' · ' + it.pages + ' halaman';
        } catch (e) { it.bad = true; it.meta = 'Bukan PDF yang valid'; }
        list.render();
      }
    });
    clr.addEventListener('click', function () { list.clear(); u.out.hidden = true; A.msg(u.msg, ''); });
    u.run.addEventListener('click', async function () {
      var items = list.items.filter(ready);
      if (items.length < 2) return;
      A.busy(u.run, true);
      A.msg(u.msg, '');
      u.out.hidden = true;
      try {
        var L = await A.lib('pdflib'), doc = await L.PDFDocument.create(), total = 0;
        stamp(doc);
        for (var i = 0; i < items.length; i++) {
          u.prog.set(i / items.length, 'Menggabungkan file ' + (i + 1) + ' dari ' + items.length + '…');
          var src = await L.PDFDocument.load(items[i].bytes, { updateMetadata: false });
          var pages = await doc.copyPages(src, src.getPageIndices());
          pages.forEach(function (pg) { doc.addPage(pg); });
          total += pages.length;
        }
        u.prog.set(1, 'Menyimpan…');
        var blob = pdfBlob(await doc.save({ useObjectStreams: true }));
        var name = base(items[0].file.name) + '-gabungan.pdf';
        A.result(u.out, {
          chip: { text: items.length + ' file digabung', kind: 'good' }, detail: total + ' halaman · ' + A.bytes(blob.size),
          buttons: [{ label: 'Unduh PDF', onClick: function () { A.save(blob, name); } }],
        });
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), 'crit');
      } finally {
        u.prog.hide();
        A.busy(u.run, false);
      }
    });
  });

  // ======================= PISAH PDF =======================
  A.register('pisah-pdf', function (root, p) {
    var u = parts(root), st = pdfInput(root, { engine: 'pdflib' });
    var mode = A.seg(root, 'mode');
    u.run.addEventListener('click', async function () {
      if (!st.ok) return;
      A.msg(u.msg, '');
      u.out.hidden = true;
      A.busy(u.run, true);
      try {
        var L = await A.lib('pdflib'), src = await L.PDFDocument.load(st.bytes, { updateMetadata: false });
        var n = src.getPageCount(), groups = [], names = [], b = base(st.file.name), i;
        if (mode.value === 'ambil') {
          var r = parseRanges(byId(p, 'range').value, n);
          if (r.error) throw A.userError(r.error);
          groups.push(r.pages);
          names.push(b + '-halaman-terpilih.pdf');
        } else if (mode.value === 'semua') {
          for (i = 0; i < n; i++) { groups.push([i]); names.push(b + '-hal-' + (i + 1) + '.pdf'); }
        } else {
          var k = parseInt(byId(p, 'n').value, 10);
          if (!(k >= 1)) throw A.userError('Isi jumlah halaman per file, minimal 1.');
          for (i = 0; i < n; i += k) {
            var g = [];
            for (var j = i; j < Math.min(i + k, n); j++) g.push(j);
            groups.push(g);
            names.push(b + '-hal-' + (g[0] + 1) + (g.length > 1 ? '-' + (g[g.length - 1] + 1) : '') + '.pdf');
          }
        }
        var results = [];
        for (i = 0; i < groups.length; i++) {
          u.prog.set(i / groups.length, 'Membuat file ' + (i + 1) + ' dari ' + groups.length + '…');
          var d = await L.PDFDocument.create();
          stamp(d);
          (await d.copyPages(src, groups[i])).forEach(function (pg) { d.addPage(pg); });
          results.push({ name: names[i], blob: pdfBlob(await d.save({ useObjectStreams: true })) });
        }
        if (results.length === 1) {
          var one = results[0];
          A.result(u.out, {
            chip: { text: 'Selesai', kind: 'good' }, detail: groups[0].length + ' halaman · ' + A.bytes(one.blob.size),
            buttons: [{ label: 'Unduh PDF', onClick: function () { A.save(one.blob, one.name); } }],
          });
        } else {
          u.prog.set(1, 'Mengemas ZIP…');
          var zip = await A.zip(results, 6);
          A.result(u.out, {
            chip: { text: results.length + ' file PDF', kind: 'good' }, detail: 'dikemas dalam ZIP · ' + A.bytes(zip.size),
            buttons: [{ label: 'Unduh ZIP', onClick: function () { A.save(zip, b + '-terpisah.zip'); } }],
          });
        }
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), e.user ? 'warn' : 'crit');
      } finally {
        u.prog.hide();
        A.busy(u.run, false);
      }
    });
  });

  // ======================= ATUR HALAMAN =======================
  A.register('atur-halaman-pdf', function (root) {
    var u = parts(root), grid = q(root, '[data-pages]'), bar = q(root, '[data-bar]'), acts = q(root, '[data-actions]'), count = q(root, '[data-count]');
    var st = { file: null, bytes: null, items: [], password: null };
    A.drop(q(root, '[data-drop]'), async function (files) {
      var f = files[0];
      A.msg(u.msg, '');
      u.out.hidden = true;
      if (!A.isPdf(f)) { A.msg(u.msg, 'Pilih file berformat PDF.', 'crit'); return; }
      grid.textContent = '';
      bar.hidden = acts.hidden = true;
      st = { file: f, bytes: null, items: [], password: null };
      try {
        st.bytes = new Uint8Array(await f.arrayBuffer());
        var L = await A.lib('pdflib');
        var chk = await L.PDFDocument.load(st.bytes, { ignoreEncryption: true, updateMetadata: false });
        if (chk.isEncrypted) throw A.userError('PDF ini terkunci (terenkripsi), jadi halamannya belum bisa diatur. Buka kuncinya dulu di aplikasi PDF.');
        var doc = await A.openPdf(st.bytes, root, st), n = doc.numPages;
        for (var i = 1; i <= n; i++) {
          u.prog.set((i - 1) / n, 'Menyiapkan pratinjau halaman ' + i + ' dari ' + n + '…');
          var page = await doc.getPage(i), vp = page.getViewport({ scale: 1 });
          var c = await renderPage(page, 240 / Math.max(vp.width, vp.height));
          page.cleanup();
          st.items.push({ orig: i - 1, rot: 0, del: false, node: card(c, i) });
        }
        A.closePdf(doc);
        refresh();
        bar.hidden = acts.hidden = false;
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), 'crit');
      } finally {
        u.prog.hide();
      }
    });
    function card(canvas, num) {
      var box = A.h('div', { class: 'pg-box' }, [canvas]);
      var node = A.h('div', { class: 'pg' }, [box, A.h('div', { class: 'pg-cap' }, [A.h('span', { text: 'Hal. ' + num })]), A.h('div', { class: 'pg-act' })]);
      node._canvas = canvas;
      return node;
    }
    function refresh() {
      grid.textContent = '';
      var kept = 0;
      st.items.forEach(function (it, i) {
        it.node._canvas.style.transform = it.rot ? 'rotate(' + it.rot + 'deg)' : '';
        it.node.classList.toggle('del', it.del);
        var act = it.node.querySelector('.pg-act');
        act.textContent = '';
        var n = 'halaman ' + (it.orig + 1);
        act.appendChild(A.iconBtn('rotl', 'Putar ' + n + ' ke kiri', false, function () { it.rot = (it.rot + 270) % 360; refresh(); }));
        act.appendChild(A.iconBtn('rotr', 'Putar ' + n + ' ke kanan', false, function () { it.rot = (it.rot + 90) % 360; refresh(); }));
        act.appendChild(A.iconBtn('left', 'Geser ' + n + ' ke kiri', i === 0, function () { move(i, -1); }));
        act.appendChild(A.iconBtn('right', 'Geser ' + n + ' ke kanan', i === st.items.length - 1, function () { move(i, 1); }));
        var del = A.iconBtn('trash', (it.del ? 'Kembalikan ' : 'Hapus ') + n, false, function () { it.del = !it.del; refresh(); });
        del.dataset.a = 'del';
        act.appendChild(del);
        grid.appendChild(it.node);
        if (!it.del) kept++;
      });
      count.textContent = st.items.length + ' halaman · ' + kept + ' akan disimpan';
    }
    function move(i, d) { var t = st.items[i]; st.items[i] = st.items[i + d]; st.items[i + d] = t; refresh(); }
    q(root, '[data-rotall]').addEventListener('click', function () { st.items.forEach(function (it) { it.rot = (it.rot + 90) % 360; }); refresh(); });
    q(root, '[data-reset]').addEventListener('click', function () {
      st.items.sort(function (a, b) { return a.orig - b.orig; });
      st.items.forEach(function (it) { it.rot = 0; it.del = false; });
      refresh();
    });
    u.run.addEventListener('click', async function () {
      var keep = st.items.filter(function (it) { return !it.del; });
      if (!keep.length) { A.msg(u.msg, 'Sisakan minimal satu halaman.', 'warn'); return; }
      A.busy(u.run, true);
      A.msg(u.msg, '');
      try {
        var L = await A.lib('pdflib'), src = await L.PDFDocument.load(st.bytes, { updateMetadata: false }), out = await L.PDFDocument.create();
        stamp(out);
        var copied = await out.copyPages(src, keep.map(function (it) { return it.orig; }));
        copied.forEach(function (pg, k) {
          var r = (pg.getRotation().angle + keep[k].rot) % 360;
          pg.setRotation(L.degrees(r));
          out.addPage(pg);
        });
        var blob = pdfBlob(await out.save({ useObjectStreams: true })), name = base(st.file.name) + '-diatur.pdf';
        A.result(u.out, {
          chip: { text: 'Siap diunduh', kind: 'good' }, detail: keep.length + ' halaman · ' + A.bytes(blob.size),
          buttons: [{ label: 'Unduh PDF', onClick: function () { A.save(blob, name); } }],
        });
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), 'crit');
      } finally {
        A.busy(u.run, false);
      }
    });
  });

  // ======================= JPG KE PDF =======================
  A.register('jpg-ke-pdf', function (root, p) {
    var u = parts(root), clr = q(root, '[data-clear]');
    var list = A.fileList(q(root, '[data-list]'), {
      thumbs: true,
      onChange: function (items) { u.run.disabled = !items.length; clr.hidden = !items.length; },
    });
    A.drop(q(root, '[data-drop]'), function (files) {
      A.msg(u.msg, '');
      u.out.hidden = true;
      var imgs = files.filter(A.isImage), skipped = files.length - imgs.length;
      if (skipped) A.msg(u.msg, skipped + ' file bukan gambar dilewati.', 'warn');
      list.add(imgs);
    });
    clr.addEventListener('click', function () { list.clear(); u.out.hidden = true; A.msg(u.msg, ''); });
    var QUAL = { tinggi: [3000, 0.9], standar: [2000, 0.82], kecil: [1400, 0.68] };
    u.run.addEventListener('click', async function () {
      var items = list.items;
      if (!items.length) return;
      A.busy(u.run, true);
      A.msg(u.msg, '');
      u.out.hidden = true;
      try {
        var L = await A.lib('pdflib'), doc = await L.PDFDocument.create();
        stamp(doc);
        var size = byId(p, 'size').value, orient = byId(p, 'orient').value, m = (+byId(p, 'margin').value) * MM, Q = QUAL[byId(p, 'q').value];
        for (var i = 0; i < items.length; i++) {
          u.prog.set(i / items.length, 'Memproses gambar ' + (i + 1) + ' dari ' + items.length + '…');
          var im;
          try { im = await A.loadImage(items[i].file); }
          catch (e) { throw A.userError('Gambar "' + items[i].file.name + '" tidak bisa dibuka. Formatnya mungkin tidak didukung browser ini.'); }
          var d = A.dims(im), f = A.fit(d.w, d.h, Q[0]);
          var c = A.draw(im, f.w, f.h, '#ffffff');
          if (im.close) im.close();
          var jpg = await A.toBlob(c, 'image/jpeg', Q[1]);
          c.width = c.height = 0;
          var img = await doc.embedJpg(new Uint8Array(await jpg.arrayBuffer()));
          var pw, ph, dw, dh;
          if (size === 'fit') {
            if (d.w >= d.h) { pw = 841.89; ph = 841.89 * d.h / d.w; } else { ph = 841.89; pw = 841.89 * d.w / d.h; }
            pw += 2 * m; ph += 2 * m;
            dw = pw - 2 * m; dh = ph - 2 * m;
          } else {
            var sz = SIZES[size], land = orient === 'landscape' || (orient === 'auto' && d.w > d.h);
            pw = land ? sz[1] : sz[0]; ph = land ? sz[0] : sz[1];
            var s = Math.min((pw - 2 * m) / d.w, (ph - 2 * m) / d.h);
            dw = d.w * s; dh = d.h * s;
          }
          doc.addPage([pw, ph]).drawImage(img, { x: (pw - dw) / 2, y: (ph - dh) / 2, width: dw, height: dh });
        }
        u.prog.set(1, 'Menyimpan…');
        var blob = pdfBlob(await doc.save({ useObjectStreams: true })), name = base(items[0].file.name) + '.pdf';
        A.result(u.out, {
          chip: { text: 'PDF siap', kind: 'good' }, detail: items.length + ' halaman · ' + A.bytes(blob.size),
          buttons: [{ label: 'Unduh PDF', onClick: function () { A.save(blob, name); } }],
        });
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), 'crit');
      } finally {
        u.prog.hide();
        A.busy(u.run, false);
      }
    });
  });

  // ======================= PDF KE JPG =======================
  A.register('pdf-ke-jpg', function (root, p) {
    var u = parts(root), st = pdfInput(root, { engine: 'pdfjs' }), urls = [];
    u.run.addEventListener('click', async function () {
      if (!st.ok) return;
      A.msg(u.msg, '');
      u.out.hidden = true;
      A.busy(u.run, true);
      urls.forEach(URL.revokeObjectURL);
      urls = [];
      try {
        var doc = await A.openPdf(st.bytes, root, st), n = doc.numPages, idx = [], i;
        var rv = byId(p, 'range').value.trim();
        if (rv) { var r = parseRanges(rv, n); if (r.error) { A.closePdf(doc); throw A.userError(r.error); } idx = r.pages; }
        else for (i = 0; i < n; i++) idx.push(i);
        var fmt = byId(p, 'fmt').value, dpi = +byId(p, 'dpi').value, b = base(st.file.name), results = [];
        try {
          for (i = 0; i < idx.length; i++) {
            u.prog.set(i / idx.length, 'Mengubah halaman ' + (idx[i] + 1) + ' (' + (i + 1) + ' dari ' + idx.length + ')…');
            var page = await doc.getPage(idx[i] + 1);
            var c = await renderPage(page, dpi / 72, dpi >= 300 ? 24e6 : 14e6);
            page.cleanup();
            var blob = await A.toBlob(c, fmt === 'png' ? 'image/png' : 'image/jpeg', 0.9);
            c.width = c.height = 0;
            results.push({ name: b + '-hal-' + (idx[i] + 1) + '.' + fmt, blob: blob, page: idx[i] + 1 });
          }
        } finally { A.closePdf(doc); }
        var grid = A.h('div', { class: 'thumbs' });
        results.forEach(function (r) {
          var url = URL.createObjectURL(r.blob);
          urls.push(url);
          grid.appendChild(A.h('figure', null, [
            A.h('img', { src: url, alt: 'Halaman ' + r.page }),
            A.h('figcaption', null, [A.h('span', { text: 'Hal. ' + r.page + ' · ' + A.bytes(r.blob.size) }), A.iconBtn('dl', 'Unduh halaman ' + r.page, false, function () { A.save(r.blob, r.name); })]),
          ]));
        });
        var btns = [];
        if (results.length > 1) {
          btns.push({ label: 'Unduh semua (ZIP)', onClick: async function () { A.toast('Menyiapkan ZIP…'); A.save(await A.zip(results), b + '-gambar.zip'); } });
        } else {
          btns.push({ label: 'Unduh gambar', onClick: function () { A.save(results[0].blob, results[0].name); } });
        }
        A.result(u.out, { chip: { text: results.length + ' gambar', kind: 'good' }, detail: fmt.toUpperCase() + ' · ' + dpi + ' DPI', body: grid, buttons: btns });
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), e.user ? 'warn' : 'crit');
      } finally {
        u.prog.hide();
        A.busy(u.run, false);
      }
    });
  });

  // ======================= PDF KE WORD (TEKS) =======================
  function textLines(items) {
    var lines = [], cur = '';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (typeof it.str !== 'string') continue;
      cur += it.str;
      if (it.hasEOL) { lines.push(cur); cur = ''; }
    }
    if (cur) lines.push(cur);
    return lines.map(function (l) { return l.replace(/\s+/g, ' ').trim(); });
  }
  function joinLines(lines) {
    var paras = [], buf = '';
    function flush() { if (buf) paras.push(buf); buf = ''; }
    for (var i = 0; i < lines.length; i++) {
      var t = lines[i];
      if (!t) { flush(); continue; }
      if (!buf) { buf = t; continue; }
      var bullet = /^([•●▪◦\-–*]|\d{1,3}[.)]|[a-zA-Z][.)])\s/.test(t);
      var startUpper = /^[A-Z0-9"“(\[]/.test(t);
      var endSentence = /[.!?:;]["'”’)]?$/.test(buf);
      if (bullet || (startUpper && (endSentence || buf.length < 45))) { flush(); buf = t; }
      else if (/[A-Za-z]-$/.test(buf) && /^[a-z]/.test(t)) buf = buf.slice(0, -1) + t;
      else buf += ' ' + t;
    }
    flush();
    return paras;
  }
  function xmlText(s) {
    var o = '';
    for (var ch of s) {
      var c = ch.codePointAt(0);
      if (c === 9) o += ' ';
      else if (c === 10 || c === 13 || (c >= 0x20 && c <= 0xd7ff) || (c >= 0xe000 && c <= 0xfffd) || c >= 0x10000) o += ch;
    }
    return o.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  async function buildDocx(pages) {
    var JSZip = await A.lib('jszip'), z = new JSZip();
    var W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
    var body = '';
    pages.forEach(function (paras, pi) {
      if (!paras.length) paras = [''];
      paras.forEach(function (t, k) {
        var brk = pi > 0 && k === 0 ? '<w:r><w:br w:type="page"/></w:r>' : '';
        body += '<w:p>' + brk + (t ? '<w:r><w:t xml:space="preserve">' + xmlText(t) + '</w:t></w:r>' : '') + '</w:p>';
      });
    });
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    z.file('[Content_Types].xml', X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
    z.file('_rels/.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
    z.file('word/_rels/document.xml.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
    z.file('word/styles.xml', X + '<w:styles xmlns:w="' + W + '"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="id-ID"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style></w:styles>');
    z.file('word/document.xml', X + '<w:document xmlns:w="' + W + '"><w:body>' + body + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>');
    return z.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 }, mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  // Mesin tata letak dimuat hanya saat dipakai (berkas terpisah agar alat PDF lain tetap ringan).
  var WORD_JS = 'pdf-word.js?v=20261215a', wordLib = null;
  function loadWordEngine() {
    if (window.AlatkuPdfWord) return Promise.resolve(window.AlatkuPdfWord);
    if (wordLib) return wordLib;
    wordLib = new Promise(function (res, rej) {
      var sc = document.createElement('script');
      sc.src = A.url(WORD_JS);
      sc.onload = function () { if (window.AlatkuPdfWord) res(window.AlatkuPdfWord); else { wordLib = null; rej(A.userError('Mesin konversi gagal dimuat. Muat ulang halaman lalu coba lagi.')); } };
      sc.onerror = function () { wordLib = null; rej(A.userError('Mesin konversi gagal dimuat. Periksa koneksi internet lalu coba lagi.')); };
      document.head.appendChild(sc);
    });
    return wordLib;
  }
  // Membuka PDF dengan nama huruf asli (dibutuhkan untuk memilih huruf yang sama di Word).
  async function openPdfWithFonts(bytes, root, st) {
    var po = A.pdfOptions;
    A.pdfOptions = function () { var o = po(); o.fontExtraProperties = true; return o; };
    try { return await A.openPdf(bytes, root, st); } finally { A.pdfOptions = po; }
  }
  A.register('pdf-ke-word', function (root, p) {
    var u = parts(root), st = pdfInput(root, { engine: 'pdfjs' });
    var hint = q(root, '[data-mode-hint]');
    var HINTS = {
      tata: 'Susunan tetap seperti PDF: paragraf, perataan, tab, tabel, garis, logo, gambar, ukuran kertas, dan pergantian halaman. Teksnya bisa langsung diedit di Word.',
      teks: 'Hanya teks yang diambil, tanpa tata letak. Cocok untuk menyalin isi dokumen.',
    };
    var mode = A.seg(root, 'mode', function (v) { if (hint) hint.textContent = HINTS[v]; u.run.textContent = v === 'teks' ? 'Ambil Teks' : 'Ubah ke Word'; });
    if (hint) hint.textContent = HINTS[mode.value];
    u.run.textContent = mode.value === 'teks' ? 'Ambil Teks' : 'Ubah ke Word';

    async function textOnly() {
      var doc = await A.openPdf(st.bytes, root, st), pages = [], join = byId(p, 'join').checked, chars = 0;
      try {
        for (var i = 1; i <= doc.numPages; i++) {
          u.prog.set((i - 1) / doc.numPages, 'Mengambil teks halaman ' + i + ' dari ' + doc.numPages + '…');
          var page = await doc.getPage(i), tc = await page.getTextContent();
          var lines = textLines(tc.items);
          page.cleanup();
          var paras = join ? joinLines(lines) : lines.filter(function (l) { return l; });
          paras.forEach(function (t) { chars += t.length; });
          pages.push(paras);
        }
      } finally { A.closePdf(doc); }
      if (chars < 3) {
        A.msg(u.msg, 'PDF ini tidak memiliki teks yang bisa diambil. Kemungkinan isinya hasil scan atau foto (berupa gambar). Pilih "Tata letak sama" untuk memasukkannya ke Word sebagai gambar; pembacaan teks dari gambar (OCR) belum tersedia di sini.', 'warn');
        return;
      }
      u.prog.set(1, 'Menyusun file Word…');
      var text = pages.map(function (ps) { return ps.join(join ? '\n\n' : '\n'); }).join('\n\n');
      var docx = await buildDocx(pages), b = base(st.file.name);
      var words = (text.match(/\S+/g) || []).length;
      var ta = A.h('textarea', { class: 'textout', readonly: true, 'aria-label': 'Pratinjau teks hasil' });
      ta.value = text;
      A.result(u.out, {
        chip: { text: 'Teks terambil', kind: 'good' }, detail: pages.length + ' halaman · ' + A.num(words) + ' kata',
        body: [A.h('p', { class: 'hint', text: 'Hanya teks yang diambil; tata letak, tabel, dan gambar asli tidak ikut. Pilih "Tata letak sama" bila susunannya perlu dipertahankan.' }), ta],
        buttons: [
          { label: 'Unduh Word (.docx)', onClick: function () { A.save(docx, b + '.docx'); } },
          { label: 'Unduh teks (.txt)', ghost: true, onClick: function () { A.save(new Blob([text], { type: 'text/plain;charset=utf-8' }), b + '.txt'); } },
          { label: 'Salin teks', ghost: true, onClick: function () { A.copy(text); } },
        ],
      });
    }

    async function layout() {
      u.prog.set(0, 'Menyiapkan mesin konversi…');
      var W = await loadWordEngine();
      var doc = await openPdfWithFonts(st.bytes, root, st), res;
      try {
        res = await W.convert(doc, {
          title: base(st.file.name),
          onProgress: function (i, n) {
            if (i > n) u.prog.set(0.98, 'Menyusun file Word…');
            else u.prog.set((i - 1) / n, 'Menganalisis tata letak halaman ' + i + ' dari ' + n + '…');
          },
        });
      } finally { A.closePdf(doc); }
      var s2 = res.stats, b = base(st.file.name), text = res.text;
      var words = (text.match(/\S+/g) || []).length;
      var notes = [];
      if (words) {
        notes.push('Paragraf, perataan, inden, tab, tabel (termasuk sel gabung dan warna sel), garis, logo, dan gambar ditempatkan seperti di PDF. Teks tetap bisa diedit.');
        if (res.font) notes.push('Huruf utama: ' + res.font + '. Jika huruf ini belum terpasang di komputer, Word memakai huruf pengganti sehingga letak baris bisa sedikit bergeser.');
      }
      if (s2.scan) notes.push((s2.scan === s2.pages ? 'Semua halaman' : s2.scan + ' halaman') + ' berupa hasil scan/foto tanpa teks, jadi dimasukkan sebagai gambar utuh agar tampilannya tetap sama. Pembacaan teks dari gambar (OCR) belum tersedia di sini.');
      if (s2.ocr) notes.push(s2.ocr + ' halaman hasil scan sudah memiliki lapisan teks (OCR); teks itu dijadikan teks Word yang bisa diedit, tanpa gambar scannya.');
      if (s2.rotated) notes.push(s2.rotated + ' halaman yang teksnya miring diputar agar teks tegak.');
      if (s2.failed) notes.push(s2.failed + ' halaman terlalu rumit untuk dianalisis, jadi dimasukkan sebagai gambar utuh.');
      var allScan = s2.scan && s2.scan === s2.pages;
      var detail = [s2.pages + ' halaman'];
      if (words) detail.push(A.num(words) + ' kata');
      if (s2.tables) detail.push(s2.tables + ' tabel');
      if (s2.images) detail.push(s2.images + ' gambar');
      var body = notes.map(function (t) { return A.h('p', { class: 'hint', text: t }); });
      var buttons = [{ label: 'Unduh Word (.docx)', onClick: function () { A.save(res.blob, b + '.docx'); } }];
      if (words) {
        var ta = A.h('textarea', { class: 'textout', readonly: true, 'aria-label': 'Pratinjau teks hasil' });
        ta.value = text;
        body.push(ta);
        buttons.push({ label: 'Salin teks', ghost: true, onClick: function () { A.copy(text); } });
        buttons.push({ label: 'Unduh teks (.txt)', ghost: true, onClick: function () { A.save(new Blob([text], { type: 'text/plain;charset=utf-8' }), b + '.txt'); } });
      }
      A.result(u.out, {
        chip: allScan ? { text: 'Berupa gambar', kind: 'warn' } : { text: 'Siap diunduh', kind: 'good' },
        detail: detail.join(' · ') + ' · ' + A.bytes(res.blob.size),
        body: body, buttons: buttons,
      });
    }

    u.run.addEventListener('click', async function () {
      if (!st.ok) return;
      A.msg(u.msg, '');
      u.out.hidden = true;
      A.busy(u.run, true);
      try {
        if (mode.value === 'teks') await textOnly();
        else await layout();
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), 'crit');
      } finally {
        u.prog.hide();
        A.busy(u.run, false);
      }
    });
  });

  // dipakai alat PDF di berkas lain (t-pdfubah.js, t-pdfedit.js)
  A.pdf = { masuk: pdfInput, bingkai: frame, bagian: parts, gambarHalaman: renderPage, mesinWord: loadWordEngine, bukaHuruf: openPdfWithFonts, blob: pdfBlob, cap: stamp, UKURAN: SIZES };

  // ======================= NOMOR HALAMAN =======================
  A.register('nomor-halaman-pdf', function (root, p) {
    var u = parts(root), st = pdfInput(root, { engine: 'pdflib' });
    var FMT = {
      n: function (i) { return String(i); },
      hal: function (i) { return 'Halaman ' + i; },
      nof: function (i, t) { return i + ' / ' + t; },
      halof: function (i, t) { return 'Halaman ' + i + ' dari ' + t; },
      dash: function (i) { return '- ' + i + ' -'; },
    };
    u.run.addEventListener('click', async function () {
      if (!st.ok) return;
      A.msg(u.msg, '');
      u.out.hidden = true;
      A.busy(u.run, true);
      try {
        var L = await A.lib('pdflib'), doc = await L.PDFDocument.load(st.bytes, { updateMetadata: false });
        var font = await doc.embedFont(L.StandardFonts.Helvetica);
        var pos = byId(p, 'pos').value, fmt = FMT[byId(p, 'fmt').value], size = +byId(p, 'size').value;
        var start = parseInt(byId(p, 'start').value, 10);
        if (isNaN(start)) start = 1;
        var skip = byId(p, 'skip').checked, pages = doc.getPages(), numbered = pages.length - (skip ? 1 : 0);
        var last = start + numbered - 1, margin = 28;
        pages.forEach(function (page, k) {
          if (skip && k === 0) return;
          var num = start + k - (skip ? 1 : 0), text = fmt(num, last);
          var fr = frame(page), w = font.widthOfTextAtSize(text, size);
          var vx = pos[1] === 'l' ? margin : pos[1] === 'r' ? fr.vw - margin - w : (fr.vw - w) / 2;
          var vy = pos[0] === 'b' ? margin * 0.8 : fr.vh - margin - size * 0.75;
          var pt = fr.at(vx, vy);
          page.drawText(text, { x: pt.x, y: pt.y, size: size, font: font, color: L.rgb(0.13, 0.14, 0.17), rotate: L.degrees(fr.r) });
        });
        var blob = pdfBlob(await doc.save({ useObjectStreams: true })), name = base(st.file.name) + '-bernomor.pdf';
        A.result(u.out, {
          chip: { text: 'Nomor ditambahkan', kind: 'good' }, detail: numbered + ' halaman diberi nomor · ' + A.bytes(blob.size),
          buttons: [{ label: 'Unduh PDF', onClick: function () { A.save(blob, name); } }],
        });
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), 'crit');
      } finally {
        A.busy(u.run, false);
      }
    });
  });

  // ======================= WATERMARK =======================
  A.register('watermark-pdf', function (root, p) {
    var u = parts(root), st = pdfInput(root, { engine: 'pdflib' });
    var text = byId(p, 'text'), op = byId(p, 'op');
    A.presets(q(root, '[data-presets]'), text);
    A.slider(op, function (v) { return v + '%'; });
    var COLORS = { gray: [0.45, 0.47, 0.52], red: [0.82, 0.13, 0.13], blue: [0.12, 0.32, 0.78] };
    u.run.addEventListener('click', async function () {
      if (!st.ok) return;
      A.msg(u.msg, '');
      u.out.hidden = true;
      var t = text.value.trim();
      if (!t) { A.msg(u.msg, 'Tulis teks watermark dulu.', 'warn'); return; }
      A.busy(u.run, true);
      try {
        var L = await A.lib('pdflib'), doc = await L.PDFDocument.load(st.bytes, { updateMetadata: false });
        var font = await doc.embedFont(L.StandardFonts.HelveticaBold), w1;
        try { w1 = font.widthOfTextAtSize(t, 1); }
        catch (e) { throw A.userError('Teks watermark berisi karakter yang tidak didukung. Gunakan huruf latin, angka, dan tanda baca biasa.'); }
        var col = COLORS[byId(p, 'color').value], color = L.rgb(col[0], col[1], col[2]);
        var opacity = (+op.value) / 100, layout = byId(p, 'layout').value;
        doc.getPages().forEach(function (page) {
          var fr = frame(page), vw = fr.vw, vh = fr.vh;
          function put(cx, cy, size, ang) {
            var rad = ang * Math.PI / 180, w = w1 * size, cap = size * 0.72;
            var sx = cx - Math.cos(rad) * w / 2 + Math.sin(rad) * cap / 2;
            var sy = cy - Math.sin(rad) * w / 2 - Math.cos(rad) * cap / 2;
            var pt = fr.at(sx, sy);
            page.drawText(t, { x: pt.x, y: pt.y, size: size, font: font, color: color, opacity: opacity, rotate: L.degrees(ang + fr.r) });
          }
          if (layout === 'diag') {
            var ang = Math.atan2(vh, vw) * 180 / Math.PI, diag = Math.hypot(vw, vh);
            put(vw / 2, vh / 2, Math.min(0.72 * diag / w1, vh * 0.3), ang);
          } else if (layout === 'flat') {
            put(vw / 2, vh / 2, Math.min(0.72 * vw / w1, vh * 0.16), 0);
          } else {
            var size = Math.max(12, Math.min(vw, vh) * 0.05), w = w1 * size;
            var stepX = w + size * 3, stepY = size * 5, row = 0;
            for (var y = -vh * 0.2; y < vh * 1.2; y += stepY, row++) {
              for (var x = -vw * 0.2 + (row % 2) * stepX / 2; x < vw * 1.2; x += stepX) put(x, y, size, 30);
            }
          }
        });
        var blob = pdfBlob(await doc.save({ useObjectStreams: true })), name = base(st.file.name) + '-watermark.pdf';
        A.result(u.out, {
          chip: { text: 'Watermark ditambahkan', kind: 'good' }, detail: st.pages + ' halaman · ' + A.bytes(blob.size),
          buttons: [{ label: 'Unduh PDF', onClick: function () { A.save(blob, name); } }],
        });
      } catch (e) {
        A.msg(u.msg, A.pdfError(e), e.user ? 'warn' : 'crit');
      } finally {
        A.busy(u.run, false);
      }
    });
  });
})();

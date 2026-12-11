/* Alatku — kompres dokumen Office (DOCX/XLSX/PPTX/ODF) dan alat ZIP. */
(function () {
  'use strict';
  var A = window.Alatku;
  function q(root, s) { return root.querySelector(s); }
  function byId(p, k) { return document.getElementById(p + k); }

  var MIME = {
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    docm: 'application/vnd.ms-word.document.macroEnabled.12',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    xlsm: 'application/vnd.ms-excel.sheet.macroEnabled.12',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    pptm: 'application/vnd.ms-powerpoint.presentation.macroEnabled.12',
    odt: 'application/vnd.oasis.opendocument.text',
    ods: 'application/vnd.oasis.opendocument.spreadsheet',
    odp: 'application/vnd.oasis.opendocument.presentation',
  };

  // Orientasi EXIF dari JPEG (0 jika tidak ada). Gambar dengan orientasi selain 1 dilewati
  // agar tampilannya di dokumen tidak berubah.
  function jpegOrientation(b) {
    if (b[0] !== 0xff || b[1] !== 0xd8) return 0;
    var i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return 0;
      var marker = b[i + 1], len = (b[i + 2] << 8) | b[i + 3];
      if (marker === 0xe1 && b[i + 4] === 0x45 && b[i + 5] === 0x78 && b[i + 6] === 0x69 && b[i + 7] === 0x66) {
        var t = i + 10, le = b[t] === 0x49;
        var u16 = function (o) { return le ? b[o] | (b[o + 1] << 8) : (b[o] << 8) | b[o + 1]; };
        var u32 = function (o) { return le ? (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0 : ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0; };
        var ifd = t + u32(t + 4);
        if (ifd + 2 > b.length) return 0;
        var n = u16(ifd);
        for (var k = 0; k < n; k++) {
          var e = ifd + 2 + k * 12;
          if (e + 10 > b.length) break;
          if (u16(e) === 0x0112) return u16(e + 8);
        }
        return 0;
      }
      if (marker === 0xda || marker === 0xd9) return 0;
      i += 2 + len;
    }
    return 0;
  }
  A.jpegOrientation = jpegOrientation;

  // ======================= KOMPRES DOKUMEN =======================
  A.register('kompres-dokumen', function (root, p) {
    var run = q(root, '[data-run]'), msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), info = q(root, '[data-info]');
    var prog = A.progress(q(root, '[data-progress]'));
    var st = { file: null, ext: '' };
    var OK = /\.(docx|xlsx|pptx|docm|xlsm|pptm|odt|ods|odp)$/i, OLD = /\.(doc|xls|ppt)$/i;
    var QUAL = { tinggi: { q: 0.82, max: 2400 }, sedang: { q: 0.7, max: 1600 }, rendah: { q: 0.55, max: 1100 } };

    A.drop(q(root, '[data-drop]'), function (files) {
      var f = files[0];
      A.msg(msg, '');
      out.hidden = true;
      run.disabled = true;
      st.file = null;
      if (OLD.test(f.name)) {
        A.filecard(info, f, 'format lama');
        A.msg(msg, 'Format lama (.doc, .xls, .ppt) belum didukung. Buka file itu di Word, Excel, atau PowerPoint, simpan sebagai .docx, .xlsx, atau .pptx, lalu kompres di sini.', 'warn');
        return;
      }
      if (!OK.test(f.name)) { A.msg(msg, 'Pilih file .docx, .xlsx, .pptx, .odt, .ods, atau .odp.', 'crit'); return; }
      st.file = f;
      st.ext = f.name.split('.').pop().toLowerCase();
      A.filecard(info, f, st.ext.toUpperCase());
      run.disabled = false;
    });

    run.addEventListener('click', async function () {
      if (!st.file) return;
      A.msg(msg, '');
      out.hidden = true;
      A.busy(run, true);
      try {
        var JSZip = await A.lib('jszip'), zip;
        try { zip = await JSZip.loadAsync(st.file); }
        catch (e) { throw A.userError('File ini tidak bisa dibuka. Kemungkinan dilindungi kata sandi atau rusak. Buka kunci kata sandinya di aplikasi Office terlebih dulu.'); }
        var Q = QUAL[byId(p, 'q').value];
        var media = Object.keys(zip.files).filter(function (n) {
          return !zip.files[n].dir && /^((word|ppt|xl)\/media\/|Pictures\/)/i.test(n) && /\.(jpe?g|png)$/i.test(n);
        });
        var changed = 0, imgBefore = 0, imgAfter = 0;
        for (var i = 0; i < media.length; i++) {
          prog.set(0.9 * i / Math.max(1, media.length), 'Mengompres gambar ' + (i + 1) + ' dari ' + media.length + '…');
          var name = media[i], data = await zip.file(name).async('uint8array');
          imgBefore += data.length;
          var isJpg = /\.jpe?g$/i.test(name), nb = null;
          if (data.length >= 24 * 1024 && !(isJpg && jpegOrientation(data) > 1)) {
            try {
              var im = await A.loadImage(new Blob([data], { type: isJpg ? 'image/jpeg' : 'image/png' }));
              var d = A.dims(im), f = A.fit(d.w, d.h, Q.max);
              if (isJpg) nb = await A.toBlob(A.draw(im, f.w, f.h, '#ffffff'), 'image/jpeg', Q.q);
              else if (f.s < 1) nb = await A.toBlob(A.draw(im, f.w, f.h, null), 'image/png');
              if (im.close) im.close();
            } catch (e) { nb = null; }
          }
          if (nb && nb.size < data.length * 0.92) {
            zip.file(name, new Uint8Array(await nb.arrayBuffer()));
            changed++;
            imgAfter += nb.size;
          } else imgAfter += data.length;
        }
        if (zip.file('mimetype')) zip.file('mimetype', await zip.file('mimetype').async('string'), { compression: 'STORE' });
        var blob = await zip.generateAsync(
          { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 }, mimeType: MIME[st.ext] || 'application/octet-stream' },
          function (meta) { prog.set(0.9 + 0.1 * meta.percent / 100, 'Menyusun ulang file…'); }
        );
        var before = st.file.size, after = blob.size;
        if (after >= before * 0.98) {
          A.result(out, {
            chip: { text: 'Sudah ringkas', kind: 'info' }, detail: A.bytes(before),
            body: A.h('p', { class: 'hint', text: media.length ? 'Gambar di dokumen ini sudah cukup kecil, jadi ukurannya tidak bisa diperkecil lagi tanpa merusak kualitas.' : 'Dokumen ini tidak berisi gambar. File Office yang hanya berisi teks sudah ringkas, sehingga tidak banyak yang bisa dikurangi.' }),
          });
          return;
        }
        var saved = Math.round((1 - after / before) * 100), outName = A.baseName(st.file.name) + '-kompres.' + st.ext;
        A.result(out, {
          chip: { text: 'Hemat ' + saved + '%', kind: 'good' }, detail: A.bytes(before) + ' → ' + A.bytes(after),
          body: A.h('p', { class: 'hint', text: changed + ' dari ' + media.length + ' gambar dikompres (' + A.bytes(imgBefore) + ' → ' + A.bytes(imgAfter) + '). Isi dan format dokumen tidak diubah.' }),
          buttons: [{ label: 'Unduh dokumen', onClick: function () { A.save(blob, outName); } }],
        });
      } catch (e) {
        A.msg(msg, e.user ? e.message : 'Terjadi kesalahan: ' + e.message, 'crit');
      } finally {
        prog.hide();
        A.busy(run, false);
      }
    });
  });

  // ======================= ZIP =======================
  A.register('arsip-zip', function (root, p) {
    var msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), prog = A.progress(q(root, '[data-progress]'));
    var run = q(root, '[data-run]'), clr = q(root, '[data-clear]'), zl = q(root, '[data-ziplist]');
    A.seg(root, 'mode', function () { A.msg(msg, ''); out.hidden = true; });
    var list = A.fileList(q(root, '[data-list]'), {
      reorder: false,
      onChange: function (items) { run.disabled = !items.length; clr.hidden = !items.length; },
    });
    A.drop(byId(p, 'files').closest('[data-drop]'), function (files) { A.msg(msg, ''); out.hidden = true; list.add(files); });
    clr.addEventListener('click', function () { list.clear(); out.hidden = true; });
    run.addEventListener('click', async function () {
      if (!list.items.length) return;
      A.busy(run, true);
      A.msg(msg, '');
      out.hidden = true;
      try {
        var JSZip = await A.lib('jszip'), z = new JSZip(), used = {}, total = 0;
        list.items.forEach(function (it) { z.file(A.uniqueName(it.file.name, used), it.file); total += it.file.size; });
        var blob = await z.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 }, mimeType: 'application/zip' }, function (m) {
          prog.set(m.percent / 100, 'Mengemas… ' + Math.round(m.percent) + '%');
        });
        var nm = (byId(p, 'name').value.trim() || 'arsip').replace(/\.zip$/i, '').replace(/[\\/:*?"<>|]+/g, '-') + '.zip';
        A.result(out, {
          chip: { text: list.items.length + ' file dikemas', kind: 'good' }, detail: A.bytes(total) + ' → ' + A.bytes(blob.size),
          buttons: [{ label: 'Unduh ZIP', onClick: function () { A.save(blob, nm); } }],
        });
      } catch (e) {
        A.msg(msg, 'Gagal membuat ZIP: ' + e.message, 'crit');
      } finally {
        prog.hide();
        A.busy(run, false);
      }
    });

    A.drop(byId(p, 'zip').closest('[data-drop]'), async function (files) {
      var f = files[0];
      A.msg(msg, '');
      zl.hidden = true;
      zl.textContent = '';
      try {
        var JSZip = await A.lib('jszip'), zip;
        try { zip = await JSZip.loadAsync(f); }
        catch (e) { throw A.userError('File ZIP tidak bisa dibuka. Kemungkinan rusak, dikunci kata sandi, atau bukan file ZIP.'); }
        var entries = [];
        zip.forEach(function (path, entry) { if (!entry.dir) entries.push(entry); });
        if (!entries.length) { A.msg(msg, 'ZIP ini kosong.', 'warn'); return; }
        zl.appendChild(A.h('div', { class: 'zrow' }, [A.h('span', { class: 'z-name', text: f.name + ' · ' + entries.length + ' file' }), A.h('span', { class: 'z-size', text: 'Ukuran' }), A.h('span', { style: 'width:32px' })]));
        entries.forEach(function (en) {
          var size = en._data && en._data.uncompressedSize;
          zl.appendChild(A.h('div', { class: 'zrow' }, [
            A.h('span', { class: 'z-name', text: en.name }),
            A.h('span', { class: 'z-size', text: typeof size === 'number' ? A.bytes(size) : '—' }),
            A.iconBtn('dl', 'Unduh ' + en.name, false, async function () {
              try { A.save(await en.async('blob'), en.name.split('/').pop()); }
              catch (e) { A.msg(msg, 'File "' + en.name + '" tidak bisa diambil: ' + e.message, 'crit'); }
            }),
          ]));
        });
        zl.hidden = false;
      } catch (e) {
        A.msg(msg, e.user ? e.message : 'Terjadi kesalahan: ' + e.message, 'crit');
      }
    });
  });
})();

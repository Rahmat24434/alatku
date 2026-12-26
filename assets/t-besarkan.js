/* Alatku: perbesar ukuran file foto dan PDF sampai batas minimal yang diminta situs pendaftaran. */
(function () {
  'use strict';
  const A = window.Alatku, h = A.h;
  // sisipkan blok komentar JPEG setelah penanda APPn: gambarnya sama persis, hanya ukuran filenya bertambah
  A.isiJpeg = function (b, tuju) {
    let kurang = tuju - b.length; if (kurang < 4) return b; let p = 2; while (b[p] === 0xff && b[p + 1] >= 0xe0 && b[p + 1] <= 0xef) p += 2 + (b[p + 2] << 8 | b[p + 3]);
    const seg = []; while (kurang > 0) { let n = Math.min(65535 + 2, kurang); if (kurang - n > 0 && kurang - n < 4) n -= 4; const s = new Uint8Array(n).fill(0x20); s[0] = 0xff; s[1] = 0xfe; s[2] = (n - 2) >> 8; s[3] = (n - 2) & 255; seg.push(s); kurang -= n; }
    const o = new Uint8Array(tuju); o.set(b.subarray(0, p)); let k = p; seg.forEach((s) => { o.set(s, k); k += s.length; }); o.set(b.subarray(p), k); return o;
  };
  const jpegkah = (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  function batas(el) { const v = parseFloat(String(el.value).replace(/\./g, '').replace(',', '.')); if (!(v >= 10 && v <= 51200)) throw A.userError('Isi ukuran minimal antara 10 KB dan 50.000 KB.'); return Math.ceil(v * 1024) + 600; }
  function dasar(root, p, kerja) {
    const q = (s) => root.querySelector(s), run = q('[data-run]'), msg = q('[data-msg]'), out = q('[data-out]'), prog = A.progress(q('[data-progress]')), target = document.getElementById(p + 'target'); let files = []; A.presets(q('[data-presets]'), target); const drop = q('[data-drop]');
    A.drop(drop, (fs) => { files = fs.filter(kerja.cocok); drop.querySelector('b').textContent = files.length ? files.length + ' file dipilih, ' + A.bytes(files.reduce((s, f) => s + f.size, 0)) : kerja.pilih; drop.querySelector('span').textContent = files.length ? 'Klik untuk mengganti pilihan' : ''; A.msg(msg, files.length < fs.length ? (fs.length - files.length) + ' file dilewati karena jenisnya tidak cocok.' : '', 'warn'); run.disabled = !files.length; out.hidden = true; });
    run.addEventListener('click', async () => {
      A.busy(run, true); A.msg(msg, ''); out.hidden = true; const hasil = []; let galat = '';
      try { const t = batas(target); for (let i = 0; i < files.length; i++) { prog.set(i / files.length, 'Mengolah ' + files[i].name); try { if (files[i].size >= t - 600) hasil.push({ f: files[i], blob: files[i], nama: files[i].name, ket: 'sudah cukup besar, tidak diubah' }); else hasil.push(Object.assign({ f: files[i] }, await kerja.olah(files[i], t))); } catch (e) { galat = files[i].name + ': ' + (e && e.user ? e.message : kerja.galat); } }
        if (hasil.length) A.result(out, { chip: { text: hasil.length + ' file jadi', kind: 'good' }, detail: 'minimal ' + A.num(Math.round((t - 600) / 1024)) + ' KB', body: h('ul', { class: 'pu-daftar' }, hasil.map((r) => h('li', null, [r.gb ? h('img', { src: r.gb, alt: '' }) : null, h('div', null, [h('b', { text: r.nama }), h('span', { text: A.bytes(r.f.size) + ' menjadi ' + A.bytes(r.blob.size) + (r.ket ? ', ' + r.ket : '') })]), h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Unduh', onclick: () => A.save(r.blob, r.nama) })]))), buttons: hasil.length > 1 ? [{ label: 'Unduh semua (ZIP)', onClick: async () => A.save(await A.zip(hasil.map((r) => ({ name: r.nama, blob: r.blob }))), 'ukuran-diperbesar.zip') }] : [{ label: 'Unduh', onClick: () => A.save(hasil[0].blob, hasil[0].nama) }] });
        if (galat) A.msg(msg, galat, 'crit'); } catch (e) { A.msg(msg, e && e.message ? e.message : kerja.galat, 'crit'); } finally { prog.hide(); A.busy(run, false); }
    });
  }
  A.register('perbesar-ukuran-foto', function (root, p) {
    const cara = A.seg(root, 'cara');
    dasar(root, p, { pilih: 'Pilih foto (bisa banyak)', cocok: A.isImage, galat: 'fotonya tidak bisa dibuka.', async olah(f, t) {
      let b = new Uint8Array(await f.arrayBuffer()), ket = 'gambarnya tidak berubah'; if (!jpegkah(b) || cara.value === 'piksel') { const im = await A.loadImage(f), d = A.dims(im); let w = d.w, H = d.h, blob = await A.toBlob(A.draw(im, w, H, '#ffffff'), 'image/jpeg', 0.95); if (cara.value === 'piksel') { let k = 1; while (blob.size < t * 0.93 && k < 4.01 && w * k * 1.25 * H * k * 1.25 < 40e6) { k *= 1.25; const c = A.draw(im, Math.round(w * k), Math.round(H * k), '#ffffff'), z = await A.toBlob(c, 'image/jpeg', 0.95); if (z.size > t * 1.02) break; blob = z; ket = Math.round(w * k) + ' × ' + Math.round(H * k) + ' piksel'; } } else ket = 'diubah ke JPG'; b = new Uint8Array(await blob.arrayBuffer()); }
      const o = b.length >= t ? b : A.isiJpeg(b, t), blob = new Blob([o], { type: 'image/jpeg' }); return { blob, nama: A.baseName(f.name) + '-besar.jpg', ket, gb: URL.createObjectURL(blob) };
    } });
  });
  A.register('perbesar-ukuran-pdf', function (root, p) {
    dasar(root, p, { pilih: 'Pilih file PDF (bisa banyak)', cocok: A.isPdf, galat: 'PDF ini terkunci atau rusak. Buka kuncinya dulu.', async olah(f, t) {
      const L = await A.lib('pdflib'), b = await f.arrayBuffer(), buat = async (n) => { const d = await L.PDFDocument.load(b, { updateMetadata: false }); if (n > 0) d.context.register(d.context.stream(new Uint8Array(n).fill(0x20))); return d.save({ useObjectStreams: false }); }; const a = await buat(0), n = Math.max(0, t - a.length - 40); let o = n ? await buat(n) : a; if (o.length < t - 600) o = await buat(n + t - o.length); return { blob: new Blob([o], { type: 'application/pdf' }), nama: A.baseName(f.name) + '-besar.pdf', ket: 'isi dan tampilannya sama' };
    } });
  });
})();

/* Alatku: kirim file antarperangkat. File berjalan langsung dari perangkat ke perangkat, tidak disimpan di server mana pun. */
(function () {
  'use strict';
  var A = window.Alatku, S = A.SAMBUNG, h = A.h, KEP = 65536, BATAS_PERANTARA = 100 * 1048576;
  function ukuran(n) { return n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : n < 1073741824 ? (n / 1048576).toFixed(n < 10485760 ? 1 : 0).replace('.', ',') + ' MB' : (n / 1073741824).toFixed(2).replace('.', ',') + ' GB'; }
  A.register('kirim-file', function (root) {
    var q = function (s) { return root.querySelector(s); }, peer = null, tamu = null, kode = '', D = [], no = 0, jaga = null, tuan = false, ID = 'urusanku-kirim-';
    function layar(n) { A.$$('[data-layar]', root).forEach(function (x) { x.hidden = x.dataset.layar !== n; }); }
    function status(t, k) { var s = q('[data-status]'); s.textContent = t || ''; s.className = 'kf-st ' + (k || ''); s.hidden = !t; }
    function sibuk() { return D.some(function (d) { return d.kirim || d.masuk; }); }
    async function atur() { if (sibuk() && !jaga) jaga = await S.jaga(); if (!sibuk() && jaga) { jaga.release().catch(function () {}); jaga = null; } }
    function perangkat() { var u = q('[data-perangkat]'); u.replaceChildren.apply(u, D.map(function (d) { return h('li', {}, [h('b', { text: d.nama }), h('span', { text: { wifi: 'langsung lewat jaringan yang sama', langsung: 'langsung, beda jaringan', perantara: 'lewat server penerus' }[d.jalur] || 'tersambung' }), h('button', { type: 'button', class: 'sm-x', 'aria-label': 'Putuskan ' + d.nama, text: '×', onclick: function () { d.c.close(); } })]); })); q('[data-lambat]').hidden = !D.some(function (d) { return d.jalur === 'perantara'; }); var t = D.length > 0; q('[data-kerja]').hidden = !t; q('[data-undang]').hidden = !tuan || t && !q('[data-undang]').dataset.buka; q('[data-tambah]').hidden = !(tuan && t); }
    function baris(d, f, masuk) { // satu file di daftar
      var b = { el: null, bar: h('i'), ket: h('span', { text: masuk ? 'Menunggu persetujuanmu' : 'Menunggu diterima' }), aksi: h('div', { class: 'kf-a' }) }; b.el = h('li', { class: masuk ? 'masuk' : 'keluar' }, [h('div', { class: 'kf-n' }, [h('b', { text: f.nama }), h('small', { text: ukuran(f.ukuran) + (masuk ? ' dari ' : ' ke ') + d.nama })]), h('div', { class: 'kf-b' }, [b.bar]), b.ket, b.aksi]); q('[data-daftar]').prepend(b.el); q('[data-wadah]').hidden = false; return b;
    }
    function maju(b, n, t, awal) { var p = t ? n / t : 1, s = (performance.now() - awal) / 1000, v = s > 0.3 ? n / s : 0; b.bar.style.width = (p * 100).toFixed(1) + '%'; b.ket.textContent = Math.floor(p * 100) + '%' + (v ? ', ' + ukuran(v) + ' per detik' + (p < 1 ? ', sisa ' + waktu((t - n) / v) : '') : ''); }
    function waktu(d) { return d < 60 ? Math.max(1, Math.round(d)) + ' detik' : d < 3600 ? Math.round(d / 60) + ' menit' : (d / 3600).toFixed(1).replace('.', ',') + ' jam'; }

    // ---------- pengiriman ----------
    function tawarkan(d, file) { var f = { id: ++no, nama: file.name || 'file', ukuran: file.size, jenis: file.type || '', file: file }; if (d.jalur === 'perantara' && f.ukuran > BATAS_PERANTARA) { A.toast('Beda jaringan: paling besar 100 MB. Sambungkan ke WiFi yang sama.'); return; } f.b = baris(d, f, false); f.b.aksi.append(h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Batalkan', onclick: function () { batal(d, f, true); } })); d.antre.push(f); kirimJson(d, { t: 'tawar', id: f.id, nama: f.nama, ukuran: f.ukuran, jenis: f.jenis }); }
    function kirimJson(d, o) { try { d.c.dataChannel.send(JSON.stringify(o)); } catch (e) { /* sudah putus */ } }
    function batal(d, f, beri) { if (f.beres) return; f.beres = f.batal = true; f.b.ket.textContent = 'Dibatalkan'; f.b.aksi.replaceChildren(); f.b.el.classList.add('gagal'); if (beri) kirimJson(d, { t: 'batal', id: f.id, dari: f.file ? 'p' : 't' }); d.antre = d.antre.filter(function (x) { return x !== f; }); }
    async function jalan(d) {
      if (d.kirim) return; var f = d.antre.filter(function (x) { return x.boleh; })[0]; if (!f) return; d.kirim = f; atur(); var ch = d.c.dataChannel, p = 0, awal = performance.now(), akhir = 0; ch.bufferedAmountLowThreshold = 1048576; kirimJson(d, { t: 'mulai', id: f.id });
      try {
        while (p < f.ukuran && !f.batal) {
          var blok = await f.file.slice(p, p + 2097152).arrayBuffer(), o = 0;
          while (o < blok.byteLength && !f.batal) { if (ch.bufferedAmount > 8388608) await new Promise(function (ya) { var z = setTimeout(ya, 4000); ch.onbufferedamountlow = function () { clearTimeout(z); ch.onbufferedamountlow = null; ya(); }; }); if (ch.readyState !== 'open') throw new Error('putus'); ch.send(blok.slice(o, o + KEP)); o += KEP; }
          p += blok.byteLength; if (performance.now() - akhir > 200) { akhir = performance.now(); maju(f.b, Math.max(0, p - ch.bufferedAmount), f.ukuran, awal); }
        }
        if (!f.batal) { kirimJson(d, { t: 'selesai', id: f.id }); while (ch.bufferedAmount > 0 && ch.readyState === 'open') { maju(f.b, f.ukuran - ch.bufferedAmount, f.ukuran, awal); await new Promise(function (y) { setTimeout(y, 150); }); } f.beres = true; f.b.bar.style.width = '100%'; f.b.ket.textContent = 'Terkirim'; f.b.el.classList.add('beres'); f.b.aksi.replaceChildren(); }
      } catch (e) { if (!f.beres) { f.beres = true; f.b.ket.textContent = e && e.message === 'putus' ? 'Terputus sebelum selesai' : 'File ini tidak bisa dibaca'; f.b.el.classList.add('gagal'); f.b.aksi.replaceChildren(); kirimJson(d, { t: 'batal', id: f.id, dari: 'p' }); } }
      d.antre = d.antre.filter(function (x) { return x !== f; }); d.kirim = null; atur(); jalan(d);
    }

    // ---------- penerimaan ----------
    function terima(d, f) { f.boleh = true; f.b.ket.textContent = 'Menunggu giliran'; f.b.aksi.replaceChildren(h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Batalkan', onclick: function () { batal(d, f, true); } })); kirimJson(d, { t: 'terima', id: f.id }); }
    function pesan(d, o) {
      var f;
      if (o.t === 'halo') { d.nama = String(o.nama || 'Perangkat').slice(0, 40); perangkat(); }
      else if (o.t === 'tawar') { f = { id: o.id, nama: String(o.nama || 'file').slice(0, 200), ukuran: Math.max(0, +o.ukuran || 0), jenis: String(o.jenis || '').slice(0, 100), bagian: [], n: 0 }; d.datang[f.id] = f; f.b = baris(d, f, true); f.b.aksi.append(h('button', { type: 'button', class: 'btn btn-primary btn-sm', text: 'Terima', onclick: function () { d.percaya = true; Object.keys(d.datang).forEach(function (k) { var x = d.datang[k]; if (!x.boleh && !x.beres) terima(d, x); }); } }), h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Tolak', onclick: function () { batal(d, f, true); } })); if (d.percaya) terima(d, f); else A.toast(d.nama + ' mengirim ' + f.nama); }
      else if (o.t === 'terima') { f = d.antre.filter(function (x) { return x.id === o.id; })[0]; if (f) { f.boleh = true; jalan(d); } }
      else if (o.t === 'mulai') { d.masuk = d.datang[o.id] || null; if (d.masuk) d.masuk.awal = performance.now(); atur(); }
      else if (o.t === 'selesai') { f = d.datang[o.id]; d.masuk = null; atur(); if (f && !f.beres) selesai(d, f); }
      else if (o.t === 'batal') { f = o.dari === 'p' ? d.datang[o.id] : d.antre.filter(function (x) { return x.id === o.id; })[0] || (d.kirim && d.kirim.id === o.id ? d.kirim : null); if (d.masuk && d.masuk === f) d.masuk = null; if (f) batal(d, f, false); atur(); }
      else if (o.t === 'teks') teks(d.nama, String(o.isi || '').slice(0, 200000), true);
    }
    function potongan(d, u) { var f = d.masuk; if (!f || f.beres || !f.boleh) return; f.bagian.push(u); f.n += u.byteLength; f.kumpul = (f.kumpul || 0) + u.byteLength; if (f.kumpul > 16777216) { f.bagian = [new Blob(f.bagian)]; f.kumpul = 0; } var k = performance.now(); if (k - (f.akhir || 0) > 200) { f.akhir = k; maju(f.b, f.n, f.ukuran, f.awal); } }
    function selesai(d, f) {
      f.beres = true; var b = new Blob(f.bagian, { type: f.jenis || 'application/octet-stream' }); f.bagian = null; if (b.size !== f.ukuran) { f.b.ket.textContent = 'Tidak lengkap, minta dikirim ulang'; f.b.el.classList.add('gagal'); f.b.aksi.replaceChildren(); return; }
      f.blob = b; f.b.bar.style.width = '100%'; f.b.ket.textContent = 'Diterima lengkap'; f.b.el.classList.add('beres'); f.b.aksi.replaceChildren(h('button', { type: 'button', class: 'btn btn-primary btn-sm', text: 'Simpan', onclick: function () { A.save(b, f.nama); f.simpan = true; } })); if (/^image\/(jpeg|png|webp|gif)$/.test(f.jenis) && b.size < 3e7) { var u = URL.createObjectURL(b); f.b.el.prepend(h('img', { src: u, alt: '', class: 'kf-g', onerror: function () { this.remove(); } })); }
      var s = q('[data-simpansemua]'); s.hidden = belum().length < 2;
    }
    function belum() { var l = []; D.concat(putus).forEach(function (d) { Object.keys(d.datang).forEach(function (k) { if (d.datang[k].blob && !d.datang[k].simpan) l.push(d.datang[k]); }); }); return l; }
    function teks(dari, isi, masuk) { var tl = /^https?:\/\/\S+$/i.test(isi.trim()); q('[data-daftar]').prepend(h('li', { class: 'tk ' + (masuk ? 'masuk' : 'keluar') }, [h('small', { text: masuk ? 'Tulisan dari ' + dari : 'Tulisan terkirim' }), tl ? h('a', { href: isi.trim(), target: '_blank', rel: 'noopener noreferrer', text: isi.trim() }) : h('p', { text: isi }), h('div', { class: 'kf-a' }, [h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Salin', onclick: function () { A.copy(isi); } })])])); q('[data-wadah]').hidden = false; }

    // ---------- sambungan ----------
    var putus = [];
    function daftarkan(c) {
      var d = { c: c, nama: c.metadata && c.metadata.nama ? String(c.metadata.nama).slice(0, 40) : 'Perangkat', antre: [], datang: {}, kirim: null, masuk: null, jalur: '' };
      function siap() { D.push(d); layar('kerja'); status(''); perangkat(); kirimJson(d, { t: 'halo', nama: S.perangkat() }); A.toast(d.nama + ' tersambung'); [600, 3000].forEach(function (t) { setTimeout(async function () { if (D.indexOf(d) >= 0) { d.jalur = await S.jalur(c); perangkat(); } }, t); }); }
      c.on('data', function (x) { if (typeof x === 'string') { var o; try { o = JSON.parse(x); } catch (e) { return; } pesan(d, o); } else if (x instanceof ArrayBuffer) potongan(d, x); else if (x && x.buffer) potongan(d, x.buffer.slice(x.byteOffset, x.byteOffset + x.byteLength)); });
      c.on('close', function () { if (D.indexOf(d) < 0) return; D = D.filter(function (x) { return x !== d; }); putus.push(d); d.antre.concat(d.kirim || [], Object.keys(d.datang).map(function (k) { return d.datang[k]; })).forEach(function (f) { if (!f.beres) { f.beres = f.batal = true; f.b.ket.textContent = 'Terputus sebelum selesai'; f.b.el.classList.add('gagal'); f.b.aksi.replaceChildren(); } }); d.masuk = d.kirim = null; atur(); perangkat(); if (!D.length) status(tuan ? d.nama + ' terputus. Kodenya masih berlaku selama halaman ini terbuka.' : 'Sambungan terputus. Buka lagi kodenya untuk menyambung.', 'galat'); if (tuan && !D.length) q('[data-undang]').hidden = false; if (!tuan && !D.length) layar('awal'); });
      if (c.open) siap(); else c.on('open', siap);
      c.peerConnection && c.peerConnection.addEventListener('iceconnectionstatechange', function () { if (/failed|closed/.test(c.peerConnection.iceConnectionState)) c.close(); });
    }
    async function buat() { var b = q('[data-buat]'); A.busy(b, true, 'Membuat kode…'); status(''); for (var k = 0; k < 3; k++) try { kode = S.kode(6); peer = await S.buka(ID + kode); break; } catch (e) { peer = null; if (e.type !== 'unavailable-id' || k === 2) { status(e.message, 'galat'); A.busy(b, false); return; } } A.busy(b, false); tuan = true; peer.on('connection', daftarkan); layar('kerja'); q('[data-kode]').textContent = kode.slice(0, 3) + ' ' + kode.slice(3); var u = location.origin + location.pathname + '#' + kode; q('[data-qr]').innerHTML = await S.qr(u); q('[data-tautan]').dataset.u = u; perangkat(); q('[data-undang]').hidden = false; }
    async function gabung(t) { var k = S.rapikan(t); if (k.length !== 6) { status('Kodenya enam huruf atau angka.', 'galat'); return; } var b = q('[data-gabung] button'); A.busy(b, true, 'Menyambungkan…'); status('Menyambungkan ke ' + k + '…'); try { var r = await S.ikut(ID + k, { nama: S.perangkat() }); tamu = r.peer; tuan = false; status(''); daftarkan(r.conn); } catch (e) { status(e.message, 'galat'); layar('awal'); } A.busy(b, false); }
    q('[data-buat]').addEventListener('click', buat); q('[data-gabung]').addEventListener('submit', function (e) { e.preventDefault(); gabung(q('[data-masukkode]').value); });
    q('[data-tautan]').addEventListener('click', async function () { var u = this.dataset.u; if (navigator.share) try { await navigator.share({ title: 'Kirim file', text: 'Buka untuk menyambungkan perangkat', url: u }); return; } catch (e) { if (e.name === 'AbortError') return; } A.copy(u); });
    q('[data-tambah]').addEventListener('click', function () { var u = q('[data-undang]'); u.dataset.buka = u.hidden ? '1' : ''; u.hidden = !u.hidden; });
    A.drop(q('[data-drop]'), function (fs) { if (!D.length) return; fs.forEach(function (f) { D.forEach(function (d) { tawarkan(d, f); }); }); });
    q('[data-kirimteks]').addEventListener('submit', function (e) { e.preventDefault(); var i = q('[data-teks]'), t = i.value; if (!t.trim() || !D.length) return; D.forEach(function (d) { kirimJson(d, { t: 'teks', isi: t }); }); teks('', t, false); i.value = ''; });
    q('[data-simpansemua]').addEventListener('click', async function () { var l = belum(); for (var i = 0; i < l.length; i++) { A.save(l[i].blob, l[i].nama); l[i].simpan = true; await new Promise(function (y) { setTimeout(y, 500); }); } this.hidden = true; });
    window.addEventListener('beforeunload', function (e) { if (sibuk() || belum().length) { e.preventDefault(); e.returnValue = ''; } }); window.addEventListener('pagehide', function () { if (peer) peer.destroy(); if (tamu) tamu.destroy(); });
    layar('awal'); var dari = S.rapikan(location.hash.slice(1)); if (dari.length === 6) { q('[data-masukkode]').value = dari; history.replaceState(null, '', location.pathname + location.search); gabung(dari); }
    A.kirimUji = { D: function () { return D; }, kode: function () { return kode; } };
  });
})();

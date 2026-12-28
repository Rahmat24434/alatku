/* Alatku: email sementara. Kotak masuknya disediakan Guerrilla Mail lewat API terbukanya, langsung dari browser pengunjung. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, API = 'https://api.guerrillamail.com/ajax.php', K = 'surel-sementara', JEDA = 10;
  // semua domain ini menuju kotak masuk yang sama; yang dibedakan hanya nama depannya
  var DOM = ['grr.la', 'sharklasers.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org', 'guerrillamail.info', 'guerrillamail.biz', 'guerrillamail.de', 'pokemail.net', 'spam4.me', 'guerrillamailblock.com'];
  var DEPAN = 'kopi teh roti nasi soto bakso kue madu awan hujan pagi senja bulan bintang pasir ombak bambu daun kucing kancil elang kuda gajah lumba kapal sepeda layang perahu lampu payung topi buku pensil kertas'.split(' '), BLKG = 'manis hangat pagi biru hijau merah ceria santai cepat kecil besar baru lama tenang ramai gula asin renyah lembut cerah'.split(' ');
  var acak = function (l) { return l[Math.floor(Math.random() * l.length)]; };
  A.SURELACAK = function () { return acak(DEPAN) + '.' + acak(BLKG) + (100 + Math.floor(Math.random() * 900)); };
  // kode verifikasi: angka 4 sampai 8 digit di dekat kata kode, atau satu-satunya angka sepanjang itu
  A.KODEOTP = function (judul, isi) {
    var t = (judul + ' \n ' + isi).replace(/https?:\/\/\S+/g, ' ').replace(/\s+/g, ' '), m = /(?:kode|code|otp|pin|verifikasi|verification|passcode|token)[^0-9]{0,60}?\b(\d(?:[ -]?\d){3,7})\b/i.exec(t) || /\b(\d(?:[ -]?\d){3,7})\b[^0-9]{0,40}?(?:adalah kode|is your|sebagai kode)/i.exec(t);
    return m ? m[1].replace(/[ -]/g, '') : '';
  };
  A.register('email-sementara', function (root) {
    var $ = function (s) { return root.querySelector(s); }, S = { nama: '', dom: DOM[0], sid: '' }, kotak = {}, buka = 0, sibuk = false, hitung = JEDA, jam = 0, diam = Date.now(), judulAsli = document.title, galat = 0, bunyi = $('[data-bunyi]');
    try { var L = JSON.parse(localStorage.getItem(K)); if (L && L.nama && DOM.indexOf(L.dom) >= 0) S = L; } catch (e) { /* mulai baru */ }
    var simpan = function () { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) { /* abaikan */ } };
    async function api(f, p) {
      var u = new URL(API), c = new AbortController(), t = setTimeout(function () { c.abort(); }, 15000); u.searchParams.set('f', f); u.searchParams.set('lang', 'en'); if (S.sid) u.searchParams.set('sid_token', S.sid); Object.keys(p || {}).forEach(function (k) { u.searchParams.set(k, p[k]); });
      try { var r = await fetch(u, { signal: c.signal, referrerPolicy: 'no-referrer' }); if (!r.ok) throw new Error(r.status); var j = await r.json(); if (j.sid_token) S.sid = j.sid_token; return j; } finally { clearTimeout(t); }
    }
    var alamat = function () { return S.nama + '@' + S.dom; };
    function tampilAlamat() { $('[data-alamat]').textContent = alamat(); $('[data-nama]').value = S.nama; $('[data-dom]').value = S.dom; $('[data-qr]').hidden = true; }
    async function pakai(nama) { var j = await api('set_email_user', { email_user: nama }); if (!j.email_addr) throw new Error('nama'); S.nama = j.email_addr.split('@')[0]; simpan(); kotak = {}; buka = 0; $('[data-baca]').hidden = true; tampilAlamat(); gambar(); await ambilSemua(); }
    async function ambilSemua() { var j = await api('get_email_list', { offset: 0 }); terima(j.list, true); simpan(); }
    function terima(l, awal) { var baru = 0; (l || []).forEach(function (m) { if (/^no-reply@guerrillamail\.com$/i.test(m.mail_from) || kotak[m.mail_id]) return; kotak[m.mail_id] = m; baru++; }); if (baru) { gambar(); if (!awal) kabari(baru); } }
    function kabari(n) { if (document.hidden) document.title = '(' + n + ') Email baru masuk'; A.toast(n > 1 ? n + ' email baru masuk' : 'Email baru masuk'); if (bunyi.checked) try { var X = window.AudioContext || window.webkitAudioContext, x = new X(), o = x.createOscillator(), g = x.createGain(); o.frequency.setValueAtTime(880, 0); o.frequency.setValueAtTime(1320, x.currentTime + 0.12); g.gain.setValueAtTime(0.12, x.currentTime); g.gain.exponentialRampToValueAtTime(0.001, x.currentTime + 0.4); o.connect(g).connect(x.destination); o.start(); o.stop(x.currentTime + 0.42); } catch (e) { /* tanpa bunyi */ } }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { document.title = judulAsli; diam = Date.now(); if (S.sid) periksa(); } });
    var jamSurat = function (m) { var d = new Date(+m.mail_timestamp * 1000); return isNaN(d) || +m.mail_timestamp < 1e9 ? '' : d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); };
    function gambar() {
      var l = Object.keys(kotak).map(function (k) { return kotak[k]; }).sort(function (a, b) { return b.mail_timestamp - a.mail_timestamp || b.mail_id - a.mail_id; }), ul = $('[data-daftar]'); $('[data-kosong]').hidden = !!l.length;
      ul.replaceChildren.apply(ul, l.map(function (m) { var kd = A.KODEOTP(teks(m.mail_subject), teks(m.mail_excerpt)), li = h('li', { class: m.dibaca ? '' : 'baru' }, [h('button', { type: 'button', class: 'es-b', 'data-buka': m.mail_id, 'aria-expanded': String(+buka === +m.mail_id) }, [h('b', { text: teks(m.mail_from) || 'Tanpa pengirim' }), h('span', { class: 'es-j', text: teks(m.mail_subject) || 'Tanpa judul' }), h('span', { class: 'es-w', text: jamSurat(m) })])]); if (kd) li.appendChild(h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'data-kode': kd, text: 'Salin kode ' + kd })); return li; }));
    }
    function teks(s) { return new DOMParser().parseFromString(String(s || ''), 'text/html').body.textContent.replace(/\s+/g, ' ').trim(); }
    // isi email dibuka di bingkai tertutup: skrip mati, gambar dari luar baru dimuat kalau diminta
    function bingkai(isi, gbr, polos) { return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:' + (gbr ? ' https: http:' : '') + '; font-src data:"><meta name="referrer" content="no-referrer"><base target="_blank"><style>body{font:16px/1.55 system-ui,sans-serif;margin:14px;color:#161616;background:#fff;overflow-wrap:anywhere}img{max-width:100%;height:auto}' + (polos ? 'body{white-space:pre-wrap}' : '') + '</style>' + isi; }
    async function bacaSurat(id) {
      var m = kotak[id], w = $('[data-baca]'); if (!m) return; if (+buka === +id && !w.hidden) { buka = 0; w.hidden = true; gambar(); return; } buka = id; w.hidden = false; $('[data-j]').textContent = teks(m.mail_subject) || 'Tanpa judul'; $('[data-dari]').textContent = 'Dari ' + teks(m.mail_from) + (jamSurat(m) ? ', pukul ' + jamSurat(m) : ''); $('[data-kd]').hidden = true; $('[data-lamp]').hidden = true; $('[data-isi]').srcdoc = bingkai('<p style="color:#666">Memuat isi email</p>'); gambar();
      try {
        if (!m.isi) { var j = await api('fetch_email', { email_id: id }); if (!j || j.mail_body === undefined) throw new Error('isi'); m.isi = String(j.mail_body); m.polos = !/<[a-z][\s\S]*>/i.test(m.isi) || j.content_type === 'text/plain'; m.att = j.att; }
        if (+buka !== +id) return; m.dibaca = 1; var t = teks(m.isi.replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ')), kd = A.KODEOTP(teks(m.mail_subject), t); $('[data-kd]').hidden = !kd; if (kd) { $('[data-kd] b').textContent = kd; $('[data-kd] button').dataset.kode = kd; } $('[data-lamp]').hidden = !+m.att; $('[data-gbr]').hidden = !/<img/i.test(m.isi) || m.gbr; $('[data-isi]').srcdoc = bingkai(m.polos ? m.isi.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }) : m.isi, m.gbr, m.polos); gambar(); w.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } catch (e) { $('[data-isi]').srcdoc = bingkai('<p>Isi email ini belum bisa dimuat. Tutup, lalu buka lagi.</p>'); }
    }
    async function periksa() {
      if (sibuk || !S.sid || !S.nama) return; sibuk = true; hitung = JEDA; try { var j = await api('check_email', { seq: 0 }); if (j.email && S.nama && j.email.split('@')[0].toLowerCase() !== S.nama.toLowerCase()) { await api('set_email_user', { email_user: S.nama }); await ambilSemua(); } else terima(j.list); galat = 0; simpan(); } catch (e) { galat++; } sibuk = false; ket();
    }
    function ket() { var k = $('[data-ket]'), lama = Date.now() - diam > 18e5; k.textContent = navigator.onLine === false ? 'Internetmu sedang terputus.' : galat > 1 ? 'Penyedia emailnya belum menjawab. Dicoba lagi dalam ' + hitung + ' detik.' : lama ? 'Pemeriksaan dijeda karena halaman ini lama tidak dipakai. Tekan Periksa sekarang.' : hitung > 0 ? 'Diperiksa lagi dalam ' + hitung + ' detik' : 'Memeriksa kotak masuk'; }
    ['pointerdown', 'keydown'].forEach(function (x) { document.addEventListener(x, function () { diam = Date.now(); }, { passive: true }); });
    function jalan() { clearInterval(jam); jam = setInterval(function () { if (!S.sid || document.hidden && hitung % 3) { hitung--; } else if (Date.now() - diam > 18e5) { ket(); return; } else hitung--; if (hitung <= 0) periksa(); ket(); }, 1000); }
    async function mulai() {
      $('[data-ket]').textContent = 'Menyiapkan alamat'; $('[data-gagal]').hidden = true;
      try { if (!S.sid) { S.sid = ''; await api('get_email_address'); } if (S.nama) { tampilAlamat(); await pakai(S.nama); } else await pakai(A.SURELACAK()); $('[data-kerja]').hidden = false; jalan(); ket(); }
      catch (e) { if (S.sid) { S.sid = ''; try { await api('get_email_address'); await pakai(S.nama || A.SURELACAK()); $('[data-kerja]').hidden = false; jalan(); ket(); return; } catch (e2) { /* menyerah */ } } $('[data-gagal]').hidden = false; $('[data-ket]').textContent = ''; }
    }
    root.addEventListener('click', async function (e) {
      var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
      if (d.kode) { A.copy(d.kode); return; } if (d.buka) return bacaSurat(d.buka);
      if ('salin' in d) A.copy(alamat()); else if ('cek' in d) { diam = Date.now(); periksa(); ket(); } else if ('ulang' in d) mulai();
      else if ('baru' in d) { A.busy(b, true, 'Membuat'); try { S.sid = ''; await api('get_email_address'); await pakai(A.SURELACAK()); A.toast('Alamat baru siap. Kotak yang lama ditinggalkan.'); } catch (x) { A.toast('Belum bisa membuat alamat baru. Coba lagi sebentar.'); } A.busy(b, false); }
      else if ('buatqr' in d) { var q = $('[data-qr]'); if (!q.hidden) { q.hidden = true; return; } q.innerHTML = await A.SAMBUNG.qr(alamat()); q.hidden = false; }
      else if ('gbr' in d) { var m = kotak[buka]; if (m) { m.gbr = true; $('[data-gbr]').hidden = true; $('[data-isi]').srcdoc = bingkai(m.isi, true, m.polos); } }
      else if ('hapus' in d) { var id = buka; if (!id) return; delete kotak[id]; buka = 0; $('[data-baca]').hidden = true; gambar(); try { await api('del_email', { 'email_ids[]': id }); } catch (x2) { /* hilang sendiri dalam satu jam */ } }
      else if ('tutup' in d) { buka = 0; $('[data-baca]').hidden = true; gambar(); }
    });
    $('[data-form]').addEventListener('submit', async function (e) { e.preventDefault(); var n = $('[data-nama]').value.trim().toLowerCase().replace(/@.*$/, '').replace(/[^a-z0-9._-]/g, '').replace(/^[._-]+|[._-]+$/g, ''), b = $('[data-form] button'); if (n.length < 3) { A.toast('Namanya minimal 3 huruf atau angka.'); return; } A.busy(b, true, 'Memakai'); try { await pakai(n); A.toast('Alamatnya sudah diganti'); } catch (x) { A.toast('Nama itu belum bisa dipakai. Coba nama lain.'); } A.busy(b, false); $('[data-ganti]').open = false; });
    $('[data-dom]').addEventListener('change', function () { S.dom = this.value; simpan(); $('[data-alamat]').textContent = alamat(); $('[data-qr]').hidden = true; });
    A.SURELUJI = { periksa: periksa, terima: terima, S: S };
    mulai();
  });
})();

/* Alatku: cek link, cek domain, dan cek situs mati. Mesinnya di internet.js. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, N = A.NET;
  var IK = { b: '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17v.01"/>', w: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16v.01"/>', a: '<path d="M12 3l7 4v5c0 4-3 7-7 9-4-2-7-5-7-9V7z"/><path d="M9 12l2 2 4-4"/>', n: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>' };
  function putus(k, j, p) { return h('div', { class: 'cb-p ' + k }, [h('span', { html: '<svg viewBox="0 0 24 24" aria-hidden="true">' + IK[k === 'jangan' || k === 'tinggi' ? 'b' : k === 'hati' ? 'w' : k === 'aman' ? 'a' : 'n'] + '</svg>' }), h('div', {}, [h('b', { text: j }), h('p', { text: p })])]); }
  function fakta(l) { return h('dl', { class: 'cb-f' }, l.filter(function (x) { return x && x[1]; }).map(function (x) { return h('div', {}, [h('dt', { text: x[0] }), h('dd', Array.isArray(x[1]) ? {} : { text: x[1] }, Array.isArray(x[1]) ? x[1].map(function (y) { return h('span', { text: y }); }) : null)]); })); }
  function form(root, kerja) {
    var f = root.querySelector('[data-form]'), i = root.querySelector('[data-alamat]'), out = root.querySelector('[data-keluar]'), ket = root.querySelector('[data-ket]'), no = 0;
    f.addEventListener('submit', async function (e) {
      e.preventDefault(); var x = N.rapikan(i.value), g = ++no; out.hidden = true; ket.hidden = false; if (!x) { ket.textContent = i.value.trim() ? 'Alamatnya belum lengkap. Contoh: contoh.co.id' : 'Isi dulu alamatnya.'; i.focus(); return; }
      ket.textContent = 'Memeriksa ' + x.host + '…'; try { var isi = await kerja(x); if (g !== no) return; ket.hidden = true; out.replaceChildren.apply(out, isi); out.hidden = false; } catch (er) { if (g === no) ket.textContent = navigator.onLine === false ? 'Internetmu sedang terputus.' : 'Pemeriksaannya gagal. Coba lagi sebentar.'; }
    });
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-contoh]'); if (b) { i.value = b.dataset.contoh; f.requestSubmit(); } });
    try { var q = new URLSearchParams(location.hash.slice(1)).get('a'); if (q) { i.value = q.slice(0, 300); f.requestSubmit(); } } catch (e) { /* alamat biasa */ }
  }
  var STATUS = [[/client ?hold|server ?hold/i, 'dibekukan'], [/redemption/i, 'masa tebus, hampir dihapus'], [/pending ?delete/i, 'menunggu dihapus'], [/pending ?transfer/i, 'sedang dipindah'], [/transfer ?prohibited/i, 'pemindahan dikunci'], [/delete ?prohibited/i, 'penghapusan dikunci'], [/update ?prohibited/i, 'perubahan dikunci'], [/^(active|ok)$/i, 'aktif'], [/inactive/i, 'belum dipakai']];
  function status(l) { var o = []; l.forEach(function (s) { STATUS.forEach(function (x) { if (x[0].test(s) && o.indexOf(x[1]) < 0) o.push(x[1]); }); }); return o.join(', '); }

  // ---------- cek domain ----------
  A.register('cek-domain', function (root) {
    form(root, async function (x) {
      if (x.ip) return [putus('info', 'Ini alamat IP', 'Alamat IP tidak punya data pendaftaran domain. Masukkan nama domainnya.')];
      var d = x.induk, R = await Promise.all([N.rdap(d), N.dns(d, 'A'), N.dns(d, 'AAAA'), N.dns(d, 'NS'), N.dns(d, 'MX'), N.dns(d, 'TXT'), N.dns('_dmarc.' + d, 'TXT'), N.dns(d, 'CAA')]), r = R[0], isi = function (k) { return R[k] ? R[k].isi.map(function (y) { return y.d; }) : []; };
      if (!R[3] && r.galat) throw new Error('jaringan'); var ns = isi(3).length ? isi(3) : r.ns || [], ada = !r.kosong && !r.galat || ns.length || isi(1).length, u = N.hari(r.daftar), sisa = r.habis ? -N.hari(r.habis) : null, o = [];
      if (!ada) return [putus('info', d + ' belum terdaftar', 'Tidak ada data pendaftaran dan tidak ada servernya, jadi kemungkinan masih bisa dibeli. Pastikan lagi di penjual domain.')];
      if (u != null) o.push(putus(sisa != null && sisa < 0 ? 'jangan' : sisa != null && sisa < 30 ? 'hati' : 'info', d + ' berumur ' + N.umur(u), 'Terdaftar ' + N.tgl(r.daftar) + (sisa == null ? '.' : sisa < 0 ? ' dan sudah habis masa berlakunya.' : ', berlaku sampai ' + N.tgl(r.habis) + ' (' + sisa + ' hari lagi).')));
      else o.push(putus('info', d + ' terdaftar', 'Pengelola akhiran .' + d.split('.').pop() + ' tidak membuka tanggal pendaftarannya untuk umum.'));
      var txt = isi(5).map(function (t) { return t.replace(/^"|"$/g, '').replace(/"\s*"/g, ''); }), spf = txt.filter(function (t) { return /^v=spf1/i.test(t); })[0], dm = isi(6).map(function (t) { return t.replace(/^"|"$/g, '').replace(/"\s*"/g, ''); }).filter(function (t) { return /^v=DMARC1/i.test(t); })[0], pol = dm ? (/\bp=(\w+)/i.exec(dm) || [])[1] || 'none' : '', mx = R[4] ? R[4].isi : [];
      o.push(h('h2', { class: 'k-judul', text: 'Pendaftaran' }), fakta([['Terdaftar', N.tgl(r.daftar)], ['Berlaku sampai', N.tgl(r.habis)], ['Terakhir diubah', N.tgl(r.ubah)], ['Didaftarkan lewat', r.registrar], ['Status', status(r.status || [])], ['Server nama', ns], ['DNSSEC', r.galat || r.kosong ? '' : r.dnssec ? 'Aktif' : 'Tidak aktif']]));
      o.push(h('h2', { class: 'k-judul', text: 'Server' }), fakta([['Alamat IPv4', isi(1).length ? isi(1) : 'Tidak ada'], ['Alamat IPv6', isi(2).length ? isi(2) : 'Tidak ada'], ['Penerbit HTTPS yang diizinkan', isi(7).map(function (t) { return (/issue(?:wild)?\s+"?([^";]+)/.exec(t) || [])[1] || ''; }).filter(function (t, i, l) { return t && l.indexOf(t) === i; })]].filter(function (y) { return y[1].length; })));
      var bisa = !pol || pol === 'none';
      o.push(h('h2', { class: 'k-judul', text: 'Email' }), fakta([['Layanan email', N.surel(mx) || 'Tidak menerima email'], ['Server email', mx.map(function (y) { return y.d.replace(/^\d+\s+/, ''); })], ['SPF', spf ? (/-all/.test(spf) ? 'Ada, ketat' : /~all/.test(spf) ? 'Ada, longgar' : 'Ada, tanpa penolakan') : 'Tidak ada'], ['DMARC', dm ? { reject: 'Ada, email palsu ditolak', quarantine: 'Ada, email palsu masuk spam', none: 'Ada, tetapi hanya memantau' }[pol] || 'Ada' : 'Tidak ada']].filter(function (y) { return y[1].length; })), h('p', { class: 'hint', text: bisa ? 'Tanpa DMARC yang menolak, orang lain lebih mudah mengirim email yang mengaku dari @' + d + '.' : 'Email palsu yang mengaku dari @' + d + ' akan disaring penerimanya.' }));
      var tb = [h('button', { type: 'button', class: 'btn btn-ghost', text: 'Salin hasil', onclick: function () { A.copy(root.querySelector('[data-keluar]').innerText.replace(/\n{3,}/g, '\n\n').replace(/\n*Salin hasil[\s\S]*$/, '') + '\n\nDicek di urusanku.id/alatku/cek-domain.html'); } })];
      if (sisa != null && sisa > 31) tb.unshift(h('button', { type: 'button', class: 'btn btn-primary', text: 'Ingatkan sebelum habis', onclick: function () { var t = new Date(Date.parse(r.habis) - 30 * 864e5), f = function (z) { return z.toISOString().slice(0, 10).replace(/-/g, ''); }, k = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//urusanku.id//Alatku//ID', 'BEGIN:VEVENT', 'UID:' + d + '-' + f(t) + '@urusanku.id', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''), 'DTSTART;VALUE=DATE:' + f(t), 'DTEND;VALUE=DATE:' + f(new Date(+t + 864e5)), 'SUMMARY:Perpanjang domain ' + d, 'DESCRIPTION:Masa berlakunya habis ' + N.tgl(r.habis) + '.', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Perpanjang domain ' + d, 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR']; A.save(new Blob([k.join('\r\n')], { type: 'text/calendar' }), 'perpanjang-' + d + '.ics'); } }));
      o.push(h('div', { class: 'actions' }, tb)); return o;
    });
  });

  // ---------- cek link ----------
  A.register('cek-link', function (root) {
    form(root, async function (x) {
      var W = A.WSP, P = W ? W.periksa(x.url, '') : { L: [] }, L = P.L[0] || { T: [], n: 0 }, T = L.T.filter(function (t) { return t.b; }).map(function (t) { return [t.b, t.j]; }), n = L.n || 0, R = x.ip ? [{ galat: 'ip' }, null, null] : await Promise.all([N.rdap(x.induk), N.dns(x.host, 'A'), N.saring(x.host)]), r = R[0], u = N.hari(r.daftar), blok = R[2] && R[2].blok, tiada = R[1] && R[1].status === 3, resmi = false;
      if (W) Object.keys(W.RESMI).forEach(function (k) { if (W.RESMI[k].indexOf(x.induk) >= 0) resmi = true; }); if (/\.(go|ac|sch|mil|desa)\.id$/.test(x.induk)) resmi = resmi || 'id';
      if (blok) { n += 12; T.unshift([9, 'Alamat ini ada di daftar situs berbahaya milik Cloudflare.']); }
      if (u != null && u <= 14) { n += 4; T.push([4, 'Domainnya baru dibuat ' + (u < 1 ? 'hari ini' : u + ' hari lalu') + '. Situs penipuan biasanya memakai domain yang baru dibuat.']); } else if (u != null && u <= 90) { n += 3; T.push([3, 'Domainnya baru berumur ' + N.umur(u) + '.']); } else if (u != null && u <= 180) { n += 1; T.push([1, 'Domainnya berumur ' + N.umur(u) + ', masih tergolong baru.']); }
      var k = tiada ? 'info' : n >= 7 ? 'jangan' : n >= 3 ? 'hati' : resmi ? 'aman' : 'info', J = tiada ? ['Alamat ini tidak ada', 'Servernya sudah dihapus atau alamatnya salah ketik.'] : k === 'jangan' ? ['Jangan dibuka', 'Tanda penipuannya kuat. Jangan mengisi apa pun di sana.'] : k === 'hati' ? ['Waspada', 'Ada hal yang mencurigakan. Jangan mengisi kata sandi, PIN, OTP, atau data kartu.'] : resmi === 'id' ? ['Domain lembaga di Indonesia', 'Akhiran .' + x.induk.split('.').slice(1).join('.') + ' hanya diberikan kepada lembaga yang mengirim dokumen resmi. Situsnya tetap bisa diretas, jadi periksa isinya.'] : resmi ? ['Domain resminya cocok', 'Pemilik alamat ini ' + x.induk + ', sama dengan alamat resmi yang tercatat.'] : ['Tidak ada tanda yang mencurigakan', 'Bukan jaminan aman. Kalau diminta kata sandi atau uang, pastikan dulu lewat nomor resmi yang kamu cari sendiri.'];
      var i = x.host.lastIndexOf(x.induk), o = [putus(k, J[0], J[1]), h('p', { class: 'in-u' }, [x.host.slice(0, i), h('b', { text: x.induk }), x.jalur.length > 1 ? x.jalur.slice(0, 80) + (x.jalur.length > 80 ? '…' : '') : '']), h('p', { class: 'hint', text: x.ip ? 'Alamatnya berupa angka, bukan nama. Situs resmi hampir tidak pernah memakainya.' : 'Pemilik situsnya adalah yang memegang bagian tebal, bukan tulisan di depannya.' })];
      if (T.length) o.push(h('h2', { class: 'k-judul', text: 'Yang patut diperhatikan' }), h('ul', { class: 'cb-t' }, T.sort(function (a, b) { return b[0] - a[0]; }).map(function (t) { return h('li', { class: 't' + (t[0] >= 4 ? 3 : t[0] >= 2 ? 2 : 1) }, [h('b', { text: t[1] })]); })));
      o.push(h('h2', { class: 'k-judul', text: 'Tentang domainnya' }), fakta([['Umur domain', u != null ? N.umur(u) + ', sejak ' + N.tgl(r.daftar) : x.ip ? '' : r.kosong || r.galat ? 'Tidak dibuka pengelolanya' : 'Tidak diketahui'], ['Didaftarkan lewat', r.registrar], ['Daftar situs berbahaya', R[2] ? blok ? 'Tercatat' : 'Tidak tercatat' : ''], ['Sambungan', x.http ? 'http, tidak disandikan' : 'https']]));
      o.push(h('p', { class: 'hint', text: 'Halamannya tidak dibuka oleh alat ini. Yang ditanyakan ke pencatat domain dan Cloudflare hanya nama domainnya.' }), h('div', { class: 'actions' }, [h('button', { type: 'button', class: 'btn btn-ghost', text: 'Salin hasil', onclick: function () { A.copy('Hasil cek link ' + x.host.replace(/\./g, '[.]') + ': ' + J[0] + '.\n' + T.map(function (t) { return '- ' + t[1]; }).join('\n') + (u != null ? '\nUmur domain: ' + N.umur(u) : '') + '\n\nDicek di urusanku.id/alatku/cek-link.html'); } })]));
      return o;
    });
  });

  // ---------- cek situs mati ----------
  A.register('cek-website-down', function (root) {
    var q = function (s) { return root.querySelector(s); }, daftar = [], ul = q('[data-daftar]'), i = q('[data-alamat]'), ket = q('[data-ket]'), jam = null, ac = null;
    try { daftar = (JSON.parse(localStorage.getItem('alatku-situs')) || []).filter(function (x) { return typeof x === 'string'; }).slice(0, 40).map(function (u) { return { u: u }; }); } catch (e) { /* kosong */ }
    function simpan() { try { localStorage.setItem('alatku-situs', JSON.stringify(daftar.map(function (x) { return x.u; }))); } catch (e) { /* penuh */ } }
    var JW = { hidup: ['Hidup', 'aman'], mati: ['Tidak menjawab', 'jangan'], tiada: ['Alamat tidak ada', 'hati'], putus: ['Internetmu terputus', 'hati'], cek: ['Memeriksa…', 'info'] };
    function gambar() {
      ul.replaceChildren.apply(ul, daftar.map(function (x, k) { var j = JW[x.s] || ['Belum dicek', 'info']; return h('li', { class: 'sm-b ' + j[1] }, [h('i', { 'aria-hidden': 'true' }), h('div', {}, [h('b', { text: x.u.replace(/^https:\/\//, '').replace(/\/$/, '') }), h('span', { text: j[0] + (x.s === 'hidup' ? ', ' + (x.ms < 1000 ? x.ms + ' milidetik' : (x.ms / 1000).toFixed(1).replace('.', ',') + ' detik') : '') + (x.j && x.s !== 'cek' ? ', pukul ' + x.j : '') }), x.s === 'mati' ? h('p', { text: 'Alamatnya terdaftar, tetapi tidak bisa dihubungi dari internetmu. Coba lewat jaringan lain, misalnya data seluler. Kalau di sana bisa dibuka, berarti jaringanmu yang memblokirnya.' }) : x.s === 'tiada' ? h('p', { text: 'Nama domainnya tidak ditemukan. Periksa ejaannya.' }) : null]), h('button', { type: 'button', class: 'sm-x', 'aria-label': 'Hapus ' + x.u, text: '×', onclick: function () { daftar.splice(k, 1); simpan(); gambar(); } })]); }));
      q('[data-alat]').hidden = !daftar.length; q('[data-kosong]').hidden = !!daftar.length;
    }
    async function satu(x) {
      var dulu = x.s; x.s = 'cek'; gambar(); var a = await N.ketuk(x.u + (x.u.indexOf('?') < 0 ? '?' : '&') + '_=' + Date.now()), s = 'hidup'; if (!a.ok) { a = await N.ketuk(x.u, 12000); }
      if (!a.ok) { var P = N.rapikan(x.u), D = await Promise.all([N.ketuk('https://www.google.com/generate_204?' + Date.now(), 8000), P && !P.ip ? N.dns(P.host, 'A') : null]); s = !D[0].ok && !D[1] ? 'putus' : D[1] && D[1].status === 3 ? 'tiada' : 'mati'; }
      x.s = s; x.ms = a.ms; x.j = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); gambar(); if (dulu && dulu !== s && jam && (s === 'hidup' || s === 'mati')) { A.toast(x.u.replace(/^https?:\/\//, '') + (s === 'hidup' ? ' sudah hidup lagi' : ' berhenti menjawab')); bunyi(s === 'hidup' ? [660, 880, 990] : [440, 330]); }
    }
    function bunyi(l) { if (!ac) return; try { l.forEach(function (f, k) { var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + k * 0.18; o.frequency.value = f; g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.32); }); } catch (e) { /* tanpa suara */ } }
    async function semua() { for (var k = 0; k < daftar.length; k += 4) await Promise.all(daftar.slice(k, k + 4).map(satu)); }
    q('[data-form]').addEventListener('submit', function (e) { e.preventDefault(); var baru = [], salah = 0; i.value.split(/[\s,;]+/).filter(Boolean).forEach(function (t) { var x = N.rapikan(t); if (!x) { salah++; return; } var u = x.http ? x.url : 'https://' + x.host + (x.jalur === '/' ? '/' : x.jalur), a = daftar.filter(function (y) { return y.u === u; })[0]; if (!a) { a = { u: u }; daftar.unshift(a); if (daftar.length > 40) daftar.pop(); } baru.push(a); }); ket.hidden = !salah; ket.textContent = salah ? 'Ada alamat yang belum lengkap. Contoh: contoh.co.id' : ''; if (baru.length) { i.value = ''; simpan(); gambar(); baru.forEach(satu); } });
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-contoh]'); if (b) { i.value = b.dataset.contoh; q('[data-form]').requestSubmit(); } });
    q('[data-semua]').addEventListener('click', semua);
    q('[data-pantau]').addEventListener('change', function () { clearInterval(jam); jam = null; if (this.checked) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) { ac = null; } jam = setInterval(semua, 60000); semua(); } });
    gambar(); if (daftar.length) semua();
  });
})();

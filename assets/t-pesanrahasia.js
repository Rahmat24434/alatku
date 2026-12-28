/* Alatku: pesan rahasia sekali baca. Pesan disandikan di browser (AES-256-GCM), kuncinya hanya ada di belakang tanda # pada tautan,
   dan yang disimpan di PrivateBin hanya sandinya. Susunannya sama dengan PrivateBin v2, jadi bisa dibuka di sana juga. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, SRV = 'https://privatebin.net/', T = new TextEncoder(), MAKS = 20000;
  var b64 = function (u) { u = new Uint8Array(u); var s = '', i; for (i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); }, u8 = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };
  var keUrl = function (u) { return b64(u).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, dariUrl = function (s) { return u8(s.replace(/-/g, '+').replace(/_/g, '/')); };
  async function turunan(kunci, sandi, spek) { var p = T.encode(sandi || ''), k = new Uint8Array(kunci.length + p.length); k.set(kunci); k.set(p, kunci.length); return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: u8(spek[1]), iterations: spek[2], hash: 'SHA-256' }, await crypto.subtle.importKey('raw', k, 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: spek[3] }, false, ['encrypt', 'decrypt']); }
  var P = A.RAHASIA = {
    tutup: async function (teks, sandi) { var kunci = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(16)), garam = crypto.getRandomValues(new Uint8Array(8)), ad = [[b64(iv), b64(garam), 100000, 256, 128, 'aes', 'gcm', 'none'], 'plaintext', 0, 1], ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: T.encode(JSON.stringify(ad)), tagLength: 128 }, await turunan(kunci, sandi, ad[0]), T.encode(JSON.stringify({ paste: teks }))); return { kunci: kunci, adata: ad, ct: b64(ct) }; },
    buka: async function (d, kunci, sandi) { var s = d.adata[0]; if (s[5] !== 'aes' || s[6] !== 'gcm' || s[7] !== 'none') throw new Error('bentuk'); var p = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8(s[0]), additionalData: T.encode(JSON.stringify(d.adata)), tagLength: s[4] }, await turunan(kunci, sandi, s), u8(d.ct)); return JSON.parse(new TextDecoder().decode(p)).paste; },
    hub: async function (jalur, isi, cara) { var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 20000); try { var r = await fetch(SRV + (jalur || ''), { method: cara || (isi ? 'POST' : 'GET'), signal: c.signal, referrerPolicy: 'no-referrer', cache: 'no-store', headers: Object.assign({ 'X-Requested-With': 'JSONHttpRequest' }, isi ? { 'Content-Type': 'application/json' } : {}), body: isi ? JSON.stringify(isi) : undefined }); return await r.json(); } finally { clearTimeout(t); } },
    baca: function (hash) { var m = /^#([0-9a-f]{16})\.([\w-]{43})(\.p)?$/.exec(hash || ''); return m ? { id: m[1], kunci: dariUrl(m[2]), p: !!m[3] } : null; }
  };
  A.register('pesan-rahasia', function (root) {
    var $ = function (s) { return root.querySelector(s); }, layar = function (n) { root.querySelectorAll('[data-layar]').forEach(function (x) { x.hidden = x.dataset.layar !== n; }); }, teks = $('[data-teks]'), hasil = null, terima = null, tunggu = function (d) { return new Promise(function (y) { setTimeout(y, d); }); };
    teks.addEventListener('input', function () { $('[data-n]').textContent = teks.value.length > MAKS * 0.8 ? 'Sisa ' + Math.max(0, MAKS - teks.value.length).toLocaleString('id-ID') + ' huruf' : ''; });
    $('[data-buat]').addEventListener('submit', async function (e) {
      e.preventDefault(); var t = teks.value, b = $('[data-buat] [type=submit]'), pw = $('[data-pw]').value, st = $('[data-ket]'); st.textContent = ''; if (!t.trim()) { st.textContent = 'Tulis dulu pesannya.'; teks.focus(); return; } if (t.length > MAKS) { st.textContent = 'Pesannya terlalu panjang. Paling banyak ' + MAKS.toLocaleString('id-ID') + ' huruf.'; return; }
      A.busy(b, true, 'Mengunci pesan'); try {
        var z = await P.tutup(t, pw), isi = { v: 2, adata: z.adata, ct: z.ct, meta: { expire: $('[data-lama]').value } }, j = await P.hub('', isi); if (j.status && /wait/i.test(j.message || '')) { st.textContent = 'Menunggu giliran server, sekitar 10 detik'; await tunggu(10500); j = await P.hub('', isi); st.textContent = ''; }
        if (j.status || !j.id) throw new Error(j.message || 'server'); hasil = { id: j.id, hapus: j.deletetoken, url: location.origin + location.pathname + '#' + j.id + '.' + keUrl(z.kunci) + (pw ? '.p' : '') };
        teks.value = ''; $('[data-pw]').value = ''; $('[data-n]').textContent = ''; $('[data-url]').value = hasil.url; $('[data-berlaku]').textContent = 'Kalau tidak dibuka, pesannya terhapus sendiri setelah ' + $('[data-lama]').selectedOptions[0].textContent + '.'; $('[data-ingatpw]').hidden = !pw; $('[data-qr]').hidden = true; $('[data-status]').textContent = ''; $('[data-hapus]').hidden = false; layar('jadi'); $('[data-url]').focus(); $('[data-url]').select();
      } catch (x) { st.textContent = navigator.onLine === false ? 'Internetmu sedang terputus.' : 'Server penyimpanannya belum menjawab. Pesanmu masih ada di kotak. Coba lagi sebentar.'; } A.busy(b, false);
    });
    root.addEventListener('click', async function (e) {
      var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
      if ('salin' in d) A.copy(hasil.url); else if ('wa' in d) A.PADAT.kirim('Ada pesan rahasia untukmu. Hanya bisa dibuka satu kali: ' + hasil.url);
      else if ('buatqr' in d) { var q = $('[data-qr]'); if (!q.hidden) { q.hidden = true; return; } q.innerHTML = await A.SAMBUNG.qr(hasil.url); q.hidden = false; }
      else if ('hapus' in d) { A.busy(b, true, 'Menghapus'); try { var j = await P.hub('', { pasteid: hasil.id, deletetoken: hasil.hapus }); $('[data-status]').textContent = j.status ? 'Pesannya sudah tidak ada. Berarti sudah dibuka, atau masa berlakunya habis.' : 'Pesannya sudah dihapus dan tautannya tidak berlaku lagi.'; b.hidden = true; } catch (x) { $('[data-status]').textContent = 'Belum bisa menghapus. Periksa internetmu lalu coba lagi.'; } A.busy(b, false); }
      else if ('lagi' in d) { hasil = null; layar('tulis'); teks.focus(); } else if ('salinisi' in d) A.copy($('[data-isi]').textContent);
      else if ('bersih' in d) { $('[data-isi]').textContent = ''; terima = null; layar('tulis'); A.toast('Pesannya sudah dibersihkan dari layar'); }
    });
    var tolak = function (j, p) { $('[data-tj]').textContent = j; $('[data-tp]').textContent = p; layar('hilang'); };
    $('[data-ambil]').addEventListener('submit', async function (e) {
      e.preventDefault(); var b = $('[data-ambil] button'), pw = $('[data-pw2]').value, g = $('[data-pwsalah]'); g.hidden = true; if (terima.p && !pw) { g.textContent = 'Pesan ini dikunci. Minta kata sandinya kepada pengirim.'; g.hidden = false; return; }
      A.busy(b, true, 'Membuka'); try { if (!terima.d) { var j = await P.hub('?' + terima.id); if (j.status) { A.busy(b, false); tolak('Pesan ini sudah tidak ada', 'Pesannya sudah pernah dibuka atau masa berlakunya habis. Kalau kamu belum pernah membukanya, beri tahu pengirimnya karena mungkin ada orang lain yang membaca lebih dulu.'); return; } terima.d = j; history.replaceState(null, '', location.pathname); }
        try { $('[data-isi]').textContent = await P.buka(terima.d, terima.kunci, terima.p ? pw : ''); layar('baca'); } catch (x) { if (terima.p) { g.textContent = 'Kata sandinya salah. Coba lagi, dan jangan tutup halaman ini karena pesannya sudah dihapus dari server.'; g.hidden = false; } else tolak('Tautannya tidak lengkap', 'Sebagian tautan terpotong saat dikirim, jadi pesannya tidak bisa dibuka. Minta pengirim membuat pesan baru.'); }
      } catch (x2) { g.textContent = navigator.onLine === false ? 'Internetmu sedang terputus.' : 'Server penyimpanannya belum menjawab. Pesannya belum terbuka, jadi coba lagi sebentar.'; g.hidden = false; } A.busy(b, false);
    });
    function masuk() { var m = P.baca(location.hash); if (m) { terima = m; $('[data-minta]').hidden = !m.p; $('[data-pw2]').value = ''; layar('terima'); } else if (/^#[0-9a-f]{8,16}\b/.test(location.hash)) tolak('Tautannya tidak lengkap', 'Sebagian tautan terpotong saat dikirim. Minta pengirim menyalin ulang tautannya. Pesannya belum terbuka, jadi masih aman.'); else layar('tulis'); }
    window.addEventListener('hashchange', masuk); masuk();
  });
})();

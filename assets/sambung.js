/* Alatku: menyambungkan dua perangkat atau lebih secara langsung (WebRTC) lewat kode pendek.
   Server PeerJS hanya mempertemukan perangkatnya; isi yang dikirim berjalan langsung antarperangkat dan disandikan browser. */
(function () {
  'use strict';
  var A = window.Alatku, S = A.SAMBUNG = {}, HURUF = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', muat = null;
  S.kode = function (n, angka) { var a = angka ? '0123456789' : HURUF, u = crypto.getRandomValues(new Uint32Array(n)), s = '', i; for (i = 0; i < n; i++) s += a[u[i] % a.length]; return angka && s[0] === '0' ? S.kode(n, angka) : s; };
  S.rapikan = function (t, angka) { t = String(t || '').toUpperCase(); return angka ? t.replace(/O/g, '0').replace(/[IL]/g, '1').replace(/\D/g, '') : t.replace(/[^2-9A-HJ-NP-Z]/g, '').replace(/[L]/g, ''); };
  function perlu() { if (window.Peer) return Promise.resolve(); if (!muat) { muat = A.skrip(['peerjs.min.js']); muat.catch(function () { muat = null; }); } return muat; }
  function atur() { return Object.assign({ debug: 0 }, window.ALATKU_PEER || {}); }
  function pesan(e) { var t = e && e.type; var o = new Error(t === 'peer-unavailable' ? 'Kodenya tidak ditemukan. Pastikan halaman di perangkat pertama masih terbuka.' : t === 'browser-incompatible' ? 'Browser ini belum bisa menyambungkan perangkat. Coba Chrome, Edge, Firefox, atau Safari versi baru.' : t === 'unavailable-id' ? 'Kode sudah dipakai.' : 'Tidak bisa tersambung. Periksa internet di kedua perangkat, lalu coba lagi.'); o.type = t; return o; }
  /* membuka kode. Menghasilkan Peer yang siap menerima sambungan */
  S.buka = async function (id) {
    await perlu(); return new Promise(function (ya, tidak) { var p = new window.Peer(id, atur()), t = setTimeout(function () { p.destroy(); tidak(pesan({})); }, 15000); p.once('open', function () { clearTimeout(t); p.siap = true; ya(p); }); p.on('error', function (e) { if (!p.siap) { clearTimeout(t); p.destroy(); tidak(pesan(e)); } }); p.on('disconnected', function () { if (p.siap && !p.destroyed) setTimeout(function () { if (!p.destroyed && p.disconnected) try { p.reconnect(); } catch (e) { /* server sibuk */ } }, 2000); }); });
  };
  /* menyambung ke kode orang lain. Menghasilkan { peer, conn } */
  S.ikut = async function (id, data) {
    var p = await S.buka(undefined); return new Promise(function (ya, tidak) { var c = p.connect(id, { reliable: true, serialization: 'raw', metadata: data || {} }), t = setTimeout(function () { gagal({}); }, 25000); function gagal(e) { clearTimeout(t); p.destroy(); tidak(pesan(e)); } p.on('error', function (e) { if (!c.open) gagal(e); }); c.on('open', function () { clearTimeout(t); ya({ peer: p, conn: c }); }); });
  };
  /* wifi: satu jaringan, langsung: beda jaringan tanpa perantara, perantara: lewat server penerus */
  S.jalur = async function (c) {
    try { var st = await c.peerConnection.getStats(), P = null, K = {}; st.forEach(function (x) { K[x.id] = x; if (x.type === 'transport' && x.selectedCandidatePairId) P = x.selectedCandidatePairId; }); if (P) P = K[P]; else st.forEach(function (x) { if (x.type === 'candidate-pair' && (x.selected || x.nominated && x.state === 'succeeded')) P = x; }); if (!P) return ''; var a = K[P.localCandidateId] || {}, b = K[P.remoteCandidateId] || {}; if (a.candidateType === 'relay' || b.candidateType === 'relay') return 'perantara'; return a.candidateType === 'host' && b.candidateType === 'host' ? 'wifi' : 'langsung'; } catch (e) { return ''; }
  };
  S.perangkat = function () { var u = navigator.userAgent, o = /Android/.test(u) ? 'HP Android' : /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || /Macintosh/.test(u) && navigator.maxTouchPoints > 2 ? 'iPad' : /Windows/.test(u) ? 'Laptop Windows' : /CrOS/.test(u) ? 'Chromebook' : /Mac/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Komputer Linux' : 'Perangkat'; return o; };
  /* gambar QR sebagai SVG */
  S.qr = async function (teks) { var q = await A.lib('qrcode'), k = q(0, 'M'); k.addData(teks); k.make(); var n = k.getModuleCount(), d = '', r, c; for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (k.isDark(r, c)) d += 'M' + (c + 2) + ' ' + (r + 2) + 'h1v1h-1z'; return '<svg viewBox="0 0 ' + (n + 4) + ' ' + (n + 4) + '" shape-rendering="crispEdges" role="img" aria-label="Kode QR" style="stroke:none"><rect width="100%" height="100%" style="fill:#fff;stroke:none"/><path d="' + d + '" style="fill:#111;stroke:none"/></svg>'; };
  S.jaga = async function () { try { return await navigator.wakeLock.request('screen'); } catch (e) { return null; } };
})();

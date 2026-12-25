/* Alatku: subtitle otomatis. Suara proyek diputar diam-diam ke pengenal ucapan milik browser (Chrome dan Edge di laptop),
   lalu waktu tiap kata dicatat dari saat kata itu muncul. */
(function () {
  'use strict';
  var A = window.Alatku, V = A.video;
  A.bisaTulisUcapan = function () { var m = /(?:Chrome|Edg)\/(\d+)/.exec(navigator.userAgent); return !!(window.SpeechRecognition || window.webkitSpeechRecognition) && !!m && +m[1] >= 135 && !matchMedia('(pointer:coarse)').matches; };
  // hasil: baris subtitle [{ id, t0, t1, t }]
  A.tulisUcapan = async function (P, G, S, op) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition, kn = op.kendali || {}; if (!A.bisaTulisUcapan()) throw A.userError('Subtitle otomatis butuh Chrome atau Edge versi terbaru di laptop.');
    var P2 = Object.assign({}, P, { suara: P.suara.filter(function (s) { return s.jenis !== 'musik'; }) }), mx = V.pencampur(P2, G, S); if (!mx.ada) throw A.userError('Video ini tidak punya suara orang untuk ditulis.');
    var ac = new AudioContext({ sampleRate: 48000 }), ds = ac.createMediaStreamDestination(), tr = ds.stream.getAudioTracks()[0], R = 48000, mulai = 0, ts = 0, kata = [], hidup = true, galat = null, dasar = 0, rec = null, terakhir = '', kini = function () { return Math.max(0, ac.currentTime - mulai); };
    if (ac.state !== 'running') await ac.resume();
    // tiap sesi pengenalan punya deret hasil sendiri: catat kapan jumlah kata sebuah hasil bertambah
    function sesi() {
      var H = []; rec = new SR(); rec.lang = op.bahasa || 'id-ID'; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
      rec.onresult = function (e) { var t = kini(); for (var i = e.resultIndex; i < e.results.length; i++) { var r = e.results[i], w = r[0].transcript.trim().split(/\s+/).filter(Boolean), h = H[i] || (H[i] = { w: [], t: [], jadi: false }); if (h.jadi) continue; for (var k = h.t.length; k < w.length; k++) h.t.push(t); h.w = w; if (r.isFinal) { h.jadi = true; simpan(h); } terakhir = w.slice(-7).join(' '); } if (op.lapor) op.lapor(Math.min(S.total, t), terakhir); };
      rec.onerror = function (e) { if (e.error === 'no-speech' || e.error === 'aborted') return; galat = e.error; };
      rec.onend = function () { H.forEach(function (h) { if (h && !h.jadi && h.w.length) { h.jadi = true; simpan(h); } }); if (hidup && !galat) { try { sesi(); } catch (x) { galat = x.message; } } };
      rec.start(tr);
    }
    // kata yang datang bersamaan dibagi menurut panjang hurufnya; pengenal ucapan terlambat sekitar 0,45 detik
    function simpan(h) { var tunda = 0.45, i = 0; while (i < h.w.length) { var j = i; while (j + 1 < h.w.length && (h.t[j + 1] || h.t[j]) - h.t[i] < 0.02) j++; var ak = (h.t[i] || kini()) - tunda, aw = Math.max(dasar, ak - h.w.slice(i, j + 1).join(' ').length * 0.075), pj = h.w.slice(i, j + 1).reduce(function (a, w) { return a + w.length + 1; }, 0), t = aw; for (var k = i; k <= j; k++) { var d = Math.max(0.06, (ak - aw) * (h.w[k].length + 1) / pj); kata.push({ w: h.w[k], a: t, b: t + d }); t += d; } dasar = Math.max(dasar, t); i = j + 1; } }
    if (SR.available) { try { var st = await SR.available({ langs: [op.bahasa || 'id-ID'], processLocally: true }); if (st === 'available') { var Lm = SR; SR = function () { var r = new Lm(); r.processLocally = true; return r; }; } } catch (e) { /* pakai layanan bawaan */ } }
    mulai = ac.currentTime + 0.4; sesi(); var nodes = [];
    try {
      while (ts < S.total || kini() < S.total + 0.3) { if (kn.batal) break; if (galat) throw A.userError(galat === 'not-allowed' || galat === 'service-not-allowed' ? 'Browser menolak pengenalan ucapan. Izinkan mikrofon untuk situs ini, lalu coba lagi.' : galat === 'network' ? 'Layanan pengenal ucapan tidak terjangkau. Periksa internet, lalu coba lagi.' : galat === 'language-not-supported' ? 'Bahasa itu belum didukung browser ini.' : 'Pengenalan ucapan berhenti: ' + galat); if (ts < S.total && ts - kini() < 1.5) { var n = Math.min(R / 2, Math.round((S.total - ts) * R)), h = await mx.blok(ts, Math.max(1, n)), b = ac.createBuffer(2, h[0].length, R); b.copyToChannel(h[0], 0); b.copyToChannel(h[1], 1); var s = ac.createBufferSource(); s.buffer = b; s.connect(ds); s.start(Math.max(ac.currentTime, mulai + ts)); nodes.push(s); ts += h[0].length / R; continue; } if (op.lapor) op.lapor(Math.min(S.total, kini()), terakhir); await new Promise(function (r) { setTimeout(r, 150); }); }
      hidup = false; var tunggu = performance.now(); await new Promise(function (r) { rec.addEventListener('end', r, { once: true }); try { rec.stop(); } catch (e) { r(); } setTimeout(r, 3500); }); if (performance.now() - tunggu > 3400) try { rec.abort(); } catch (e) { /* sudah berhenti */ }
    } finally { hidup = false; try { rec.abort(); } catch (e) { /* sudah berhenti */ } nodes.forEach(function (x) { try { x.stop(); } catch (e) { /* selesai */ } }); mx.tutup(); ac.close().catch(function () {}); }
    return A.susunKata(kata, S.total, P.w > P.h ? 42 : 28);
  };
  // kata berwaktu disusun jadi baris: ganti baris bila terlalu panjang, terlalu lama, atau ada jeda
  A.susunKata = function (kata, total, maks) { var br = [], b = null; kata.sort(function (x, y) { return x.a - y.a; }).forEach(function (k) { if (k.a >= total) return; if (b && (b.t.length + 1 + k.w.length > maks || k.a - b.t1 > 0.75 || k.b - b.t0 > 3.6 || /[.!?]$/.test(b.t))) b = null; if (!b) { b = { id: V.id(), t0: Math.max(0, k.a), t1: k.b, t: k.w }; br.push(b); } else { b.t += ' ' + k.w; b.t1 = k.b; } }); br.forEach(function (x, i) { x.t1 = Math.min(total, x.t1 + 0.25); var n = br[i + 1]; if (n && x.t1 > n.t0) x.t1 = Math.max(x.t0 + 0.15, n.t0); if (n && n.t0 - x.t1 < 0.35) x.t1 = n.t0; x.t = x.t.charAt(0).toUpperCase() + x.t.slice(1); }); return br; };
})();

/* Alatku: Pesawat Pixel. Game tembak gaya konsol lama, gambar dan aturannya buatan sendiri. Papan 160 x 224 titik. */
(function () {
  'use strict';
  const A = window.Alatku, G = A.G, PS = (A.PS = {}), W = 160, H = 224;
  const WARNA = { a: '#f4f4f0', b: '#3ec5ff', c: '#1b5fc4', d: '#ffcf3f', e: '#ff5a3c', f: '#a32a4b', g: '#58e07c', h: '#1d8a55', i: '#c58bff', j: '#6a3bc0', k: '#0b1030' };
  const GB = {
    kita: ['.....a.....', '.....a.....', '....aba....', '....aba....', '...aabaa...', '.d.abbba.d.', '.a.abcba.a.', 'aaaabcbaaaa', 'aaaaacaaaaa', 'a.aaaaaaa.a', '...e...e...'],
    capung: ['g..g.g..g', '.gg.g.gg.', '...ghg...', '.gghghgg.', 'g..hhh..g', '...hgh...', '....h....'],
    ubur: ['..iiiii..', '.iijijii.', 'iiaiiiaii', 'iijiiijii', '.i.i.i.i.', 'i.i.i.i.i'],
    kepiting: ['e.......e', 'ee.eee.ee', '.eeeeeee.', '.eaefeae.', '.eeeeeee.', 'e.ef.fe.e', 'e.......e'],
    bos: ['......fffffff......', '...ffeeeeeeeeeff...', '..feeeeeeeeeeeeef..', '.feeaaeeeeeeeaaeef.', 'feeeakaeeeeeakaeeef', 'feeeeeeeeeeeeeeeeef', 'feeddeeddeeddeeddef', '.feeeeeeeeeeeeeeef.', '..ffeeffeeeffeeff..', '.f..ff..fff..ff..f.', 'f..f.....f.....f..f'],
  };
  const JENIS = { capung: { n: 1, s: 50, w: 9, h: 7 }, ubur: { n: 2, s: 90, w: 9, h: 6 }, kepiting: { n: 3, s: 140, w: 9, h: 7 }, bos: { n: 46, s: 2000, w: 19, h: 11 } };
  const TK = { mudah: { laju: .8, peluru: .55, nyawa: 5 }, sedang: { laju: 1, peluru: 1, nyawa: 3 }, sulit: { laju: 1.25, peluru: 1.6, nyawa: 2 } };
  PS.buat = function (tk) { return { tk: TK[tk] || TK.sedang, x: W / 2, y: H - 26, skor: 0, nyawa: (TK[tk] || TK.sedang).nyawa, senjata: 1, kebal: 2, isi: 0, g: 0, jeda: .6, M: [], P: [], Q: [], B: [], L: [], usai: false, bom: 0 }; };
  function gelombang(S, acak) {
    S.g++; const g = S.g; if (g % 5 === 0) { S.M.push({ j: 'bos', x: W / 2, y: -14, x0: W / 2, t: 0, n: 30 + g * 3, m: 30 + g * 3, pola: 'bos' }); return; }
    const jn = g < 3 ? ['capung'] : g < 5 ? ['capung', 'ubur'] : ['capung', 'ubur', 'kepiting'], n = Math.min(12, 5 + Math.floor(g / 2)), pola = ['ular', 'baris', 'silang'][g % 3];
    for (let i = 0; i < n; i++) { const j = jn[Math.floor(acak() * jn.length)], k = i % 2 ? 1 : -1; S.M.push({ j, n: JENIS[j].n, t: 0, pola, tunda: pola === 'baris' ? Math.floor(i / 5) * .9 : i * .34, x0: pola === 'baris' ? 24 + (i % 5) * 28 : pola === 'silang' ? (k > 0 ? -8 : W + 8) : W / 2, arah: k, x: -20, y: -12 }); }
  }
  /* satu langkah permainan; I = { x, y } tujuan atau { kx, ky } arah tombol. Mengembalikan daftar kejadian untuk bunyi */
  PS.langkah = function (S, I, dt, acak) {
    acak = acak || Math.random; const K = [], v = 118 * dt; if (S.usai) return K; if (I.x != null) { const dx = I.x - S.x, dy = I.y - S.y, d = Math.hypot(dx, dy), m = 260 * dt; S.x += d > m ? dx / d * m : dx; S.y += d > m ? dy / d * m : dy; } S.x += (I.kx || 0) * v; S.y += (I.ky || 0) * v; S.x = Math.max(7, Math.min(W - 7, S.x)); S.y = Math.max(40, Math.min(H - 10, S.y));
    S.kebal = Math.max(0, S.kebal - dt); S.isi -= dt; if (S.isi <= 0) { S.isi = .19; const L = S.senjata === 1 ? [0] : S.senjata === 2 ? [-3, 3] : [-5, 0, 5]; L.forEach((o) => S.P.push({ x: S.x + o, y: S.y - 7, vx: S.senjata > 2 ? o * 5 : 0 })); K.push('tembak'); }
    if (!S.M.length) { S.jeda -= dt; if (S.jeda <= 0) { gelombang(S, acak); S.jeda = 1.1; K.push('gelombang'); } }
    S.P.forEach((p) => { p.y -= 250 * dt; p.x += p.vx * dt; }); S.P = S.P.filter((p) => p.y > -6 && !p.x_);
    S.M.forEach((m) => {
      if (m.tunda > 0) { m.tunda -= dt; return; } m.t += dt * S.tk.laju; const t = m.t;
      if (m.pola === 'ular') { m.x = m.x0 + Math.sin(t * 1.9) * 58; m.y = -10 + t * 30; } else if (m.pola === 'baris') { m.x = m.x0 + Math.sin(t * 1.3) * 12; m.y = -10 + Math.min(t * 34, 54 + t * 14); } else if (m.pola === 'silang') { m.x = m.x0 + m.arah * t * 46; m.y = 26 + Math.sin(t * 1.6) * 26 + t * 9; } else { m.x = W / 2 + Math.sin(t * .8) * 52; m.y = Math.min(34, -14 + t * 22); }
      const c = (m.j === 'bos' ? 1.5 : m.j === 'kepiting' ? .3 : .13) * S.tk.peluru * (1 + S.g * .03); if (m.y > 8 && m.y < H * .68 && acak() < c * dt) { const dx = S.x - m.x, dy = S.y - m.y, d = Math.hypot(dx, dy) || 1, q = 62 * S.tk.laju; if (m.j === 'bos') [-.45, 0, .45].forEach((s) => { const a = Math.atan2(dy, dx) + s; S.Q.push({ x: m.x, y: m.y + 6, vx: Math.cos(a) * q, vy: Math.sin(a) * q }); }); else S.Q.push({ x: m.x, y: m.y + 4, vx: dx / d * q, vy: dy / d * q }); K.push('lawan'); }
      if (m.pola !== 'bos' && (m.y > H + 12 || (m.pola === 'silang' && (m.arah > 0 ? m.x > W + 14 : m.x < -14)))) m.mati = true;
      const J = JENIS[m.j]; S.P.forEach((p) => { if (p.x_ || m.mati || Math.abs(p.x - m.x) > J.w / 2 + 1 || Math.abs(p.y - m.y) > J.h / 2 + 2) return; p.x_ = 1; m.n--; m.kena = .06; if (m.n <= 0) { m.mati = true; S.skor += J.s; K.push(m.j === 'bos' ? 'bos' : 'pecah'); S.L.push({ x: m.x, y: m.y, t: 0, b: m.j === 'bos' }); if (m.j === 'bos' || acak() < .1) S.B.push({ x: m.x, y: m.y, j: m.j === 'bos' && S.nyawa < 6 ? 'nyawa' : S.senjata < 3 ? 'senjata' : 'skor' }); } }); m.kena = Math.max(0, (m.kena || 0) - dt);
      if (!m.mati && !S.kebal && Math.abs(m.x - S.x) < J.w / 2 + 3 && Math.abs(m.y - S.y) < J.h / 2 + 3) { luka(S, K); if (m.j !== 'bos') m.mati = true; }
    });
    S.M = S.M.filter((m) => !m.mati); S.Q.forEach((q) => { q.x += q.vx * dt; q.y += q.vy * dt; if (!S.kebal && Math.abs(q.x - S.x) < 3.4 && Math.abs(q.y - S.y) < 4.2) { q.mati = true; luka(S, K); } }); S.Q = S.Q.filter((q) => !q.mati && q.x > -5 && q.x < W + 5 && q.y > -5 && q.y < H + 5);
    S.B.forEach((b) => { b.y += 34 * dt; if (Math.abs(b.x - S.x) < 11 && Math.abs(b.y - S.y) < 11) { b.mati = true; if (b.j === 'senjata') S.senjata = Math.min(3, S.senjata + 1); else if (b.j === 'nyawa') S.nyawa++; else S.skor += 500; K.push('bonus'); } }); S.B = S.B.filter((b) => !b.mati && b.y < H + 8); S.L.forEach((l) => { l.t += dt; }); S.L = S.L.filter((l) => l.t < (l.b ? .9 : .35)); return K;
  };
  function luka(S, K) { if (S.kebal || S.usai) return; S.nyawa--; S.kebal = 2.2; S.senjata = Math.max(1, S.senjata - 1); S.L.push({ x: S.x, y: S.y, t: 0 }); K.push('luka'); if (S.nyawa <= 0) { S.usai = true; K.push('usai'); } }

  if (typeof document === 'undefined' || !document.querySelector) return;
  const pasang = function () {
    const akar = document.querySelector('.ps-papan'); if (!akar) return; const wadah = akar.closest('[data-bungkus]'), q = (s) => wadah.querySelector(s) || document.querySelector(s), cv = akar.querySelector('canvas'), c = cv.getContext('2d'); cv.width = W; cv.height = H; c.imageSmoothingEnabled = false;
    const G2 = {}; Object.keys(GB).forEach((k) => { const l = GB[k], s = document.createElement('canvas'), p = document.createElement('canvas'); s.width = p.width = l[0].length; s.height = p.height = l.length; const x = s.getContext('2d'), y = p.getContext('2d'); y.fillStyle = '#fff'; l.forEach((b, i) => b.split('').forEach((z, j) => { if (z === '.') return; x.fillStyle = WARNA[z]; x.fillRect(j, i, 1, 1); y.fillRect(j, i, 1, 1); })); G2[k] = [s, p]; });
    const bintang = Array.from({ length: 46 }, (_, i) => ({ x: (i * 53) % W, y: (i * 97) % H, l: 1 + i % 3 })); let S = PS.buat('mudah'), jalan = false, jd = false, akhir = 0, jari = null, tk = {}, raf = 0;
    const tirai = q('[data-tirai]'), judul = q('[data-judul]'), ket = q('[data-ket]'), tb = q('[data-mulai]'), bj = q('[data-jeda]'); judul.textContent = 'Pesawat Pixel'; ket.textContent = 'Geser pesawatnya. Tembakannya otomatis.'; q('[data-rekor]').textContent = G.rekor('pesawat').nilai || 0;
    const tulis = (t, x, y, w) => { c.fillStyle = w; c.font = '8px monospace'; c.textAlign = 'center'; c.fillText(t, x, y); };
    function gambar(t) {
      c.fillStyle = WARNA.k; c.fillRect(0, 0, W, H); bintang.forEach((b) => { c.fillStyle = b.l > 2 ? '#dfe9ff' : b.l > 1 ? '#7f93c9' : '#46558a'; c.fillRect(b.x, Math.floor((b.y + t * b.l * 13) % H), 1, b.l > 2 ? 2 : 1); });
      const sp = (k, x, y, p) => { const s = G2[k][p ? 1 : 0]; c.drawImage(s, Math.round(x - s.width / 2), Math.round(y - s.height / 2)); };
      S.B.forEach((b) => { c.fillStyle = b.j === 'nyawa' ? WARNA.e : b.j === 'senjata' ? WARNA.d : WARNA.g; c.fillRect(Math.round(b.x) - 5, Math.round(b.y) - 5, 10, 10); tulis(b.j === 'nyawa' ? '+' : b.j === 'senjata' ? 'S' : '5', b.x, b.y + 3, WARNA.k); }); c.fillStyle = WARNA.d; S.P.forEach((p) => c.fillRect(Math.round(p.x), Math.round(p.y) - 2, 1, 4)); S.M.forEach((m) => { if (!(m.tunda > 0)) sp(m.j, m.x, m.y, m.kena); if (m.j === 'bos') { c.fillStyle = '#39406b'; c.fillRect(20, 4, W - 40, 3); c.fillStyle = WARNA.e; c.fillRect(20, 4, (W - 40) * m.n / m.m, 3); } });
      if (!S.usai && (!S.kebal || Math.floor(t * 12) % 2)) sp('kita', S.x, S.y); S.Q.forEach((p) => { c.fillStyle = '#ff9a86'; c.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 3, 3); c.fillStyle = '#fff'; c.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }); S.L.forEach((l) => { const n = l.b ? 22 : 9, r = l.t * (l.b ? 60 : 46); for (let i = 0; i < n; i++) { const a = i / n * 6.283; c.fillStyle = i % 2 ? WARNA.d : WARNA.e; c.fillRect(Math.round(l.x + Math.cos(a) * r), Math.round(l.y + Math.sin(a) * r), 2, 2); } }); if (S.M.length && S.M[0].t < 1.2 && jalan) tulis(S.g % 5 ? 'GELOMBANG ' + S.g : 'BOS!', W / 2, H / 2, '#fff');
    }
    const BUNYI = { pecah: [220, .06, 'square', .05], bos: [[110, 90, 70, 180, 260], .1, 'square', .1], luka: [[180, 120, 80], .08, 'sawtooth', .09], bonus: [[520, 780], .07, 'square', .06], gelombang: [330, .1, 'square', .04], usai: [[300, 220, 150, 90], .14, 'square', .08] };
    function papanSkor() { q('[data-skor]').textContent = S.skor; q('[data-nyawa]').textContent = S.nyawa; q('[data-gel]').textContent = S.g; }
    function bingkai(t) { if (!jalan || jd) return; const dt = Math.min(.034, (t - akhir) / 1000 || 0); akhir = t; const I = jari ? { x: jari.x, y: jari.y } : { kx: (tk.kanan ? 1 : 0) - (tk.kiri ? 1 : 0), ky: (tk.bawah ? 1 : 0) - (tk.atas ? 1 : 0) }; PS.langkah(S, I, dt).forEach((k) => { if (BUNYI[k]) G.bunyi.apply(G, BUNYI[k]); }); gambar(t / 1000); papanSkor(); if (S.usai) return selesai(); raf = requestAnimationFrame(bingkai); }
    function mulai() { const r = document.querySelector('input[name=tingkat]:checked'); S = PS.buat(r ? r.value : (document.querySelector('[data-seg=tingkat] .on') || {}).value || 'mudah'); jalan = true; jd = false; jari = null; tk = {}; bj.textContent = 'Jeda'; tirai.hidden = true; akhir = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(bingkai); }
    function selesai() { jalan = false; const r = G.rekor('pesawat', S.skor); q('[data-rekor]').textContent = r.nilai; judul.textContent = r.baru ? 'Rekor baru!' : 'Pesawatmu jatuh'; ket.textContent = 'Skor ' + S.skor + ', sampai gelombang ' + S.g + '.'; tb.textContent = 'Main lagi'; setTimeout(() => { tirai.hidden = false; }, 500); }
    function jeda() { if (!jalan) return; jd = !jd; bj.textContent = jd ? 'Lanjut' : 'Jeda'; if (!jd) { akhir = performance.now(); raf = requestAnimationFrame(bingkai); } }
    tb.addEventListener('click', mulai); bj.addEventListener('click', jeda); document.addEventListener('visibilitychange', () => { if (document.hidden && jalan && !jd) jeda(); });
    const titik = (e) => { const b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) / b.width * W, y: (e.clientY - b.top) / b.height * H - (e.pointerType === 'mouse' ? 0 : 20) }; }; akar.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || !jalan) return; jari = titik(e); try { akar.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } }); akar.addEventListener('pointermove', (e) => { if (jalan && (jari || e.pointerType === 'mouse')) jari = titik(e); }); const angkat = (e) => { if (e.pointerType !== 'mouse') jari = null; }; akar.addEventListener('pointerup', angkat); akar.addEventListener('pointercancel', angkat);
    G.tombol((a) => { if (['atas', 'bawah', 'kiri', 'kanan'].includes(a)) { if (!jalan) return false; tk[a] = 1; jari = null; return true; } if (a === 'p' || a === 'P') { jeda(); return true; } if (a === ' ' && !jalan && !tirai.hidden && document.activeElement !== tb) { mulai(); return true; } return false; }); addEventListener('keyup', (e) => { const a = G.ARAH[e.key] || G.ARAH[e.key.toLowerCase()]; if (a) tk[a] = 0; }); addEventListener('blur', () => { tk = {}; });
    G.tombolSuara(q('[data-suara]')); G.penuh(q('[data-penuh]'), wadah); gambar(0); A.pesawatUji = { S: () => S, mulai };
  };
  pasang();
})();

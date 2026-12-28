/* Alatku: kartu jawaban kelas. Siswa mengangkat kartu, kamera guru membaca jawabannya. Pengenalan kartunya di kartu-jawab.js. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, K = A.KJ, HRF = 'ABCD', KUNCI = 'kartu-jawaban';
  A.register('kartu-jawaban', function (root) {
    var M = A.main, q = function (s) { return root.querySelector(s); }, D = Object.assign({ nama: '', soal: '', kunci: '', jwb: [], jml: 36 }, M.muat(KUNCI, {}) || {}), ts = 0, seg = A.seg(root, 'langkah', function (v) { if (v === 'rekap') rekap(); });
    function simpan() { clearTimeout(ts); ts = setTimeout(function () { M.simpan(KUNCI, D); }, 300); }
    function nama() { return D.nama.split('\n').map(function (s) { return s.replace(/^\s*\d+[.)]\s*/, '').trim(); }); }
    function siswa() { var l = nama(); while (l.length && !l[l.length - 1]) l.pop(); return l.slice(0, 60); }
    function soal() { return D.soal.split('\n').map(function (s) { return s.replace(/^\s*\d+[.)]\s*/, '').trim(); }).filter(Boolean); }
    function kunci() { return D.kunci.toUpperCase().replace(/[^ABCD]/g, ''); }
    function banyak() { return Math.max(soal().length, kunci().length, D.jwb.length, 1); }
    function sebut(id) { return nama()[id - 1] || 'Kartu ' + id; }

    // ---------- cetak ----------
    function gambarKartu(id) { var c = K.KODE[id - 1], d = '', r, k; for (r = 0; r < 5; r++) for (k = 0; k < 5; k++) if (!(c >> (r * 5 + k) & 1)) d += 'M' + (k + 1) + ' ' + (r + 1) + 'h1v1h-1z'; return '<svg viewBox="-1.6 -1.6 10.2 10.2" style="stroke:none" shape-rendering="crispEdges"><path d="M-1.6-1.6h10.2v10.2h-10.2z" style="fill:#fff"/><path d="M0 0h7v7H0z" style="fill:#111"/><path d="' + d + '" style="fill:#fff"/><g style="fill:#444;font:700 .8px sans-serif;text-anchor:middle"><text x="3.5" y="-.45">A</text><text transform="translate(7.45 3.500) rotate(90)">B</text><text transform="translate(3.500 7.450) rotate(180)">C</text><text transform="translate(-.45 3.500) rotate(270)">D</text></g></svg>'; }
    A.$$('[data-kartu]', root).forEach(function (e, i) { e.innerHTML = gambarKartu(7); e.firstChild.style.transform = 'rotate(' + [0, 270, 180, 90][i] + 'deg)'; });
    q('[data-jml]').value = D.jml; q('[data-jml]').addEventListener('input', function () { D.jml = Math.max(1, Math.min(60, +this.value || 1)); simpan(); });
    q('[data-cetak]').addEventListener('click', async function () {
      A.busy(this, true, 'Membuat PDF…'); try {
        var L = await A.lib('pdflib'), doc = await L.PDFDocument.create(), f = await doc.embedFont(L.StandardFonts.HelveticaBold), per = +q('[data-per]').value, W = 595.28, H = 841.89, sel = per === 1 ? [[0, 0, W, H]] : per === 2 ? [[0, H / 2, W, H / 2], [0, 0, W, H / 2]] : [[0, H / 2, W / 2, H / 2], [W / 2, H / 2, W / 2, H / 2], [0, 0, W / 2, H / 2], [W / 2, 0, W / 2, H / 2]], hal = null, abu = L.rgb(0.35, 0.35, 0.35), gr = L.rgb(0.72, 0.72, 0.72);
        for (var i = 0; i < D.jml; i++) {
          if (i % per === 0) { hal = doc.addPage([W, H]); if (per > 1) hal.drawLine({ start: { x: 0, y: H / 2 }, end: { x: W, y: H / 2 }, thickness: 0.5, color: gr, dashArray: [4, 4] }); if (per > 2) hal.drawLine({ start: { x: W / 2, y: 0 }, end: { x: W / 2, y: H }, thickness: 0.5, color: gr, dashArray: [4, 4] }); }
          var s = sel[i % per], S = Math.min(s[2], s[3]) - 26, u = S / 9.2, cx = s[0] + s[2] / 2, cy = s[1] + s[3] / 2, x0 = cx - 3.5 * u, y1 = cy + 3.5 * u, c = K.KODE[i], r, k, a; hal.drawRectangle({ x: x0, y: y1 - 7 * u, width: 7 * u, height: 7 * u, color: L.rgb(0, 0, 0) });
          for (r = 0; r < 5; r++) for (k = 0; k < 5; k++) if (!(c >> (r * 5 + k) & 1)) { a = k; while (a < 4 && !(c >> (r * 5 + a + 1) & 1)) a++; hal.drawRectangle({ x: x0 + (k + 1) * u - 0.12, y: y1 - (r + 2) * u - 0.12, width: (a - k + 1) * u + 0.24, height: u + 0.24, color: L.rgb(1, 1, 1) }); k = a; }
          var t = Math.max(11, u * 0.52), hg = f.heightAtSize(t) * 0.36, jr = 3.5 * u + u * 0.62; [['A', 0, 1, 0], ['B', 1, 0, -90], ['C', 0, -1, 180], ['D', -1, 0, 90]].forEach(function (z) { var w = f.widthOfTextAtSize(z[0], t) / 2, g = z[3] * Math.PI / 180, px = cx + z[1] * jr, py = cy + z[2] * jr; hal.drawText(z[0], { x: px - w * Math.cos(g) + hg * Math.sin(g), y: py - w * Math.sin(g) - hg * Math.cos(g), size: t, font: f, color: abu, rotate: L.degrees(z[3]) }); });
          var no = String(i + 1), tn = Math.max(9, u * 0.4); hal.drawText(no, { x: x0 - u * 0.75, y: y1 + u * 0.4, size: tn, font: f, color: abu }); hal.drawText('urusanku.id', { x: s[0] + s[2] - 58, y: s[1] + 9, size: 7, font: f, color: gr });
        }
        A.save(new Blob([await doc.save()], { type: 'application/pdf' }), 'kartu-jawaban-' + D.jml + '-siswa.pdf');
      } catch (e) { console.error(e); A.toast('PDF gagal dibuat. Muat ulang halaman, lalu coba lagi.'); } A.busy(this, false);
    });

    // ---------- isian ----------
    [['nama', 'nama'], ['soal', 'soal'], ['kunci', 'kunci']].forEach(function (x) { var e = q('[data-' + x[0] + ']'); e.value = D[x[1]]; e.addEventListener('input', function () { D[x[1]] = e.value; simpan(); ket(); }); });
    function ket() { var n = siswa().filter(Boolean).length, s = soal().length, k = kunci().length; q('[data-ringkas]').textContent = (n ? n + ' siswa' : 'Belum ada nama, kartu disebut dengan nomornya') + (s || k ? ', ' + Math.max(s, k) + ' soal' : '') + (k ? ', ' + k + ' kunci' : ', tanpa kunci') + '.'; } ket();

    // ---------- memindai ----------
    async function pindai() {
      var st, msg = q('[data-msg]'); A.msg(msg, ''); try { st = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } }); } catch (e) { A.msg(msg, e && e.name === 'NotAllowedError' ? 'Kamera belum diizinkan. Buka gembok di samping alamat situs, lalu izinkan kamera.' : 'Kameranya tidak bisa dibuka. Tutup aplikasi lain yang sedang memakainya.', 'crit'); return; }
      var ke = Math.min(D.jwb.length, banyak() - 1), v = h('video', { playsinline: true, muted: true, autoplay: true }), g = h('canvas', { class: 'kj-tanda' }), c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), gx = g.getContext('2d'), lihat = {}, buka = false, henti = false, lebar = 1280, L, judul = h('b', { class: 'kj-jd' }), jml = h('span', { class: 'kj-n' }), hasil = h('div', { class: 'kj-hs', hidden: true }), bh = h('button', { type: 'button', class: 'btn btn-ghost', text: 'Lihat hasil', onclick: function () { buka = !buka; panel(); } }), bl = h('button', { type: 'button', class: 'btn btn-primary', text: 'Soal berikutnya', onclick: function () { pindah(1); } }), bs = h('button', { type: 'button', class: 'btn btn-ghost', text: 'Sebelumnya', onclick: function () { pindah(-1); } });
      v.muted = true; v.srcObject = st; L = M.layar({ nama: 'Memindai kartu', kelas: 'kj', penuh: true, kiri: [judul], tutup: function () { henti = true; st.getTracks().forEach(function (t) { t.stop(); }); simpan(); if (D.jwb.some(function (j) { return j && Object.keys(j).length; })) { seg.set('rekap'); } } }); L.isi.append(h('div', { class: 'kj-vid' }, [v, g, hasil]), h('div', { class: 'kj-bwh' }, [jml, bs, bh, bl])); v.play().catch(function () {});
      function J() { return D.jwb[ke] || (D.jwb[ke] = {}); }
      function pindah(n) { var t = ke + n; if (t < 0) return; if (t >= banyak() && kunci().length + soal().length && t >= Math.max(soal().length, kunci().length)) { L.keluar(); return; } ke = t; lihat = {}; buka = false; panel(); kepala(); }
      function kepala() { var s = soal()[ke], n = Math.max(soal().length, kunci().length); judul.textContent = 'Soal ' + (ke + 1) + (n ? ' dari ' + n : '') + (s ? ': ' + s : ''); bs.disabled = !ke; bl.textContent = n && ke + 1 >= n ? 'Selesai' : 'Soal berikutnya'; hitung(); }
      function hitung() { var n = Object.keys(J()).length, S = siswa(), kr = S.map(function (s, i) { return s && !J()[i + 1] ? s : ''; }).filter(Boolean); jml.textContent = n + (S.length ? ' dari ' + S.filter(Boolean).length : '') + ' terbaca' + (S.length && kr.length && kr.length < 6 ? '. Belum: ' + kr.join(', ') : ''); }
      function panel() { hasil.hidden = !buka; bh.textContent = buka ? 'Tutup hasil' : 'Lihat hasil'; if (!buka) return; var j = J(), N = Object.keys(j).length || 1, k = kunci()[ke]; hasil.replaceChildren(h('div', {}, HRF.split('').map(function (H) { var l = Object.keys(j).filter(function (i) { return j[i] === H; }); return h('div', { class: 'kj-br' + (k ? k === H ? ' ya' : ' bk' : '') }, [h('b', { text: H }), h('div', {}, [h('i', { style: 'width:' + l.length / N * 100 + '%' }), h('span', { text: l.length })]), h('p', { text: l.map(function (i) { return sebut(+i); }).join(', ') })]); }))); }
      function bingkai() {
        if (henti) return; var vw = v.videoWidth, vh = v.videoHeight; if (vw && !(document.hidden)) {
          var w = Math.min(vw, lebar), t = Math.round(vh * w / vw); if (c.width !== w || c.height !== t) { c.width = w; c.height = t; } x.drawImage(v, 0, 0, w, t); var m0 = performance.now(), d = K.deteksi(K.abu(x.getImageData(0, 0, w, t).data, w * t), w, t), ms = performance.now() - m0; if (ms > 190 && lebar > 800) lebar -= 160; else if (ms < 55 && lebar < 1600 && lebar < vw) lebar += 160;
          var j = J(), baru = false; d.forEach(function (o) { var l = lihat[o.id] || (lihat[o.id] = { j: '', n: 0 }); if (l.j === o.j) l.n++; else { l.j = o.j; l.n = 1; } if (l.n >= (j[o.id] ? 4 : 2) && j[o.id] !== o.j) { if (!j[o.id]) baru = true; j[o.id] = o.j; hitung(); if (buka) panel(); simpan(); } }); if (baru) M.bunyi('klik');
          var bx = g.clientWidth, by = g.clientHeight, s = Math.min(bx / w, by / t), ox = (bx - w * s) / 2, oy = (by - t * s) / 2, dp = Math.min(2, devicePixelRatio || 1); if (g.width !== Math.round(bx * dp) || g.height !== Math.round(by * dp)) { g.width = Math.round(bx * dp); g.height = Math.round(by * dp); } gx.setTransform(dp, 0, 0, dp, 0, 0); gx.clearRect(0, 0, bx, by); gx.font = '600 15px sans-serif'; gx.textAlign = 'center';
          d.forEach(function (o) { var ok = j[o.id] === o.j, k = kunci()[ke], wr = !ok ? '#ffd24a' : buka && k ? (o.j === k ? '#3ddc84' : '#ff6b6b') : '#4da3ff'; gx.beginPath(); o.p.forEach(function (p, i) { gx[i ? 'lineTo' : 'moveTo'](ox + p[0] * s, oy + p[1] * s); }); gx.closePath(); gx.lineWidth = 4; gx.strokeStyle = wr; gx.stroke(); var mx = (o.p[0][0] + o.p[2][0]) / 2 * s + ox, my = Math.max(o.p[0][1], o.p[1][1], o.p[2][1], o.p[3][1]) * s + oy + 20, tx = sebut(o.id) + (buka ? ' ' + o.j : ok ? ' ✓' : ''), tw = gx.measureText(tx).width + 14; gx.fillStyle = 'rgba(8,14,32,.8)'; gx.fillRect(mx - tw / 2, my - 16, tw, 23); gx.fillStyle = '#fff'; gx.fillText(tx, mx, my); });
        }
        setTimeout(bingkai, 30);
      }
      kepala(); bingkai(); A.kjUji = { J: J, ke: function () { return ke; } };
    }
    q('[data-pindai]').addEventListener('click', pindai);

    // ---------- rekap ----------
    function data() { var n = D.jwb.length, S = siswa(), k = kunci(), id = {}; S.forEach(function (s, i) { if (s) id[i + 1] = 1; }); D.jwb.forEach(function (j) { Object.keys(j || {}).forEach(function (i) { id[i] = 1; }); }); return { n: n, k: k, b: Object.keys(id).map(Number).sort(function (a, b) { return a - b; }).map(function (i) { var l = [], ya = 0, m = 0; for (var s = 0; s < n; s++) { var v = (D.jwb[s] || {})[i] || ''; l.push(v); if (k[s]) { m++; if (v === k[s]) ya++; } } return { id: i, nama: sebut(i), l: l, ya: ya, m: m }; }) }; }
    function rekap() {
      var R = data(), e = q('[data-tabel]'); q('[data-adarekap]').hidden = !R.n; q('[data-kosongrekap]').hidden = !!R.n; if (!R.n) return; var kp = [h('th', { text: 'No' }), h('th', { text: 'Nama' })], i; for (i = 0; i < R.n; i++) kp.push(h('th', { text: String(i + 1) })); if (R.k) kp.push(h('th', { text: 'Benar' }), h('th', { text: 'Nilai' }));
      e.replaceChildren(h('thead', {}, [h('tr', {}, kp)]), h('tbody', {}, R.b.map(function (b) { return h('tr', {}, [h('td', { text: String(b.id) }), h('td', { text: b.nama })].concat(b.l.map(function (v, s) { return h('td', { class: R.k[s] ? v === R.k[s] ? 'ya' : v ? 'bk' : '' : '', text: v || '·' }); }), R.k ? [h('td', { text: String(b.ya) }), h('td', { text: String(b.m ? Math.round(b.ya / b.m * 100) : 0) })] : [])); })), R.k ? h('tfoot', {}, [h('tr', {}, [h('td'), h('td', { text: 'Menjawab benar' })].concat(Array.apply(null, Array(R.n)).map(function (_, s) { var a = R.b.filter(function (b) { return b.l[s]; }).length, y = R.b.filter(function (b) { return R.k[s] && b.l[s] === R.k[s]; }).length; return h('td', { text: R.k[s] && a ? Math.round(y / a * 100) + '%' : '' }); }), [h('td'), h('td')]))]) : null);
    }
    q('[data-excel]').addEventListener('click', async function () { var R = data(), T = function (t) { return { v: t, tebal: true, latar: 'DCE7FA' }; }; await A.skrip(['xlsx-tulis.js']); var kp = [T('No'), T('Nama')], i; for (i = 0; i < R.n; i++) kp.push(T(i + 1)); if (R.k) kp.push(T('Benar'), T('Nilai')); A.save(await A.buatXlsx([{ nama: 'Hasil', beku: 1, lebar: [6, 28].concat(Array.apply(null, Array(R.n)).map(function () { return 6; }), [9, 9]), baris: [kp].concat(R.b.map(function (b) { return [b.id, b.nama].concat(b.l, R.k ? [b.ya, b.m ? Math.round(b.ya / b.m * 100) : 0] : []); }), R.k ? [['', 'Kunci'].concat(R.k.split(''))] : []) }]), 'hasil-kartu-jawaban.xlsx'); });
    q('[data-hapus]').addEventListener('click', function () { var lama = D.jwb; D.jwb = []; simpan(); rekap(); A.toast('Hasil dihapus', { teks: 'Batalkan', aksi: function () { D.jwb = lama; simpan(); rekap(); } }); });
    A.kjData = D;
  });
})();

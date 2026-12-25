/* Alatku: awan kata (word cloud). Menghitung kata dari tulisan, lalu menyusunnya rapat tanpa bertabrakan. A.awanKata.susun(...) -> objek teks lapis.js. */
(function () {
  'use strict';
  var A = window.Alatku, W = (A.awanKata = {});
  var HENTI = {}; ('yang di ke dari dan atau untuk pada dengan adalah itu ini ada akan tidak juga dalam oleh sebagai bisa dapat sudah telah saat karena agar supaya maka jika kalau bila namun tetapi tapi serta para kami kita saya aku kamu anda dia ia mereka nya pun lah kah saja lagi lebih sangat sering bahwa hal seperti yaitu yakni antara setiap semua banyak masih belum harus bagi tanpa hingga sampai sejak ketika setelah sebelum sehingga secara tersebut terhadap menjadi merupakan bukan hanya sedang apa siapa mana kapan mengapa bagaimana berapa sebuah suatu satu dua tiga the a an and or of to in on for with is are was were be been this that these those it as at by from has have had not but if so than then you your we our they their he she his her i me my do does did can will would should could may might there here what which who when where why how all any some more most no yes into over about up out just also dll dsb dst tsb yg dgn utk krn tdk ga gak nggak sih dong kok ya deh nih tuh').split(' ').forEach(function (k) { HENTI[k] = 1; });
  // tulisan bebas, atau daftar "kata: jumlah" / "kata, jumlah" satu baris satu kata
  W.hitung = function (teks, op) {
    op = op || {}; var b = String(teks || '').split('\n').map(function (z) { return z.trim(); }).filter(Boolean), df = b.map(function (z) { var m = /^(.{1,40}?)\s*[:;,|\t]\s*(\d+(?:[.,]\d+)?)$/.exec(z); return m ? [m[1].trim(), parseFloat(m[2].replace(',', '.'))] : null; }), o = {}, l;
    if (b.length && df.filter(Boolean).length >= Math.max(2, b.length * 0.7)) l = df.filter(Boolean); else { (String(teks || '').toLowerCase().match(/[a-zà-ÿ0-9]+(?:[-'’][a-zà-ÿ0-9]+)*/g) || []).forEach(function (k) { if (k.length < 3 || /^\d+$/.test(k) || !op.semua && HENTI[k]) return; o[k] = (o[k] || 0) + 1; }); l = Object.keys(o).map(function (k) { return [k, o[k]]; }); }
    return l.sort(function (a, c) { return c[1] - a[1] || c[0].length - a[0].length; }).slice(0, op.maks || 60);
  };
  W.PALET = { biru: ['#1e3a8a', '#2563eb', '#0284c7', '#60a5fa', '#0f766e'], senja: ['#7c2d12', '#ea580c', '#db2777', '#f59e0b', '#7c3aed'], hutan: ['#14532d', '#16a34a', '#65a30d', '#0f766e', '#a16207'], cerah: ['#e11d48', '#f97316', '#eab308', '#22c55e', '#0ea5e9', '#8b5cf6'], tinta: ['#111827', '#374151', '#6b7280', '#4b5563'], kopi: ['#3a2112', '#7c4a2a', '#b45309', '#a16207', '#57534e'] };
  var BTK = { bulat: function (x, y) { return x * x + y * y <= 1; }, kotak: function (x, y) { return Math.abs(x) <= 1 && Math.abs(y) <= 1; }, hati: function (x, y) { y = -y * 1.18 + 0.12; x *= 1.16; var a = x * x + y * y - 0.86; return a * a * a - x * x * y * y * y * 1.1 <= 0; }, awan: function (x, y) { return [[0, 0.12, 0.62], [-0.55, 0.22, 0.42], [0.55, 0.22, 0.42], [-0.22, -0.28, 0.48], [0.3, -0.2, 0.44]].some(function (b) { return Math.hypot(x - b[0], (y - b[1]) * 1.15) <= b[2]; }) || Math.abs(x) < 0.75 && y > 0 && y < 0.6; } };
  // daftar [[kata, bobot]] -> objek teks di bidang w x h
  W.susun = async function (l, w, h, op) {
    op = Object.assign({ huruf: 'montserrat', palet: W.PALET.biru, arah: 'campur', bentuk: 'bulat', benih: 1 }, op || {}); await A.muatHuruf(op.huruf); if (!l.length) return []; var s = op.benih * 9301 + 49297; function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    var sk = 420 / Math.max(w, h), GW = Math.ceil(w * sk), GH = Math.ceil(h * sk), isi, c = A.canvas(GW * 2, GH * 2), x = c.getContext('2d', { willReadFrequently: true }), mx = l[0][1], mn = l[l.length - 1][1], btk = BTK[op.bentuk] || BTK.bulat, hasil, u0 = Math.sqrt(w * h) * 0.24, cb, tot = l.length;
    function ukuran(v) { var t = mx === mn ? 0.55 : (v - mn) / (mx - mn); return 0.2 + 0.8 * Math.pow(t, 0.72); }
    // ukuran dikecilkan sampai semua kata (atau hampir semua) dapat tempat
    for (cb = 0; cb < 16; cb++) {
      isi = new Uint8Array(GW * GH); for (var gy = 0; gy < GH; gy++) for (var gx = 0; gx < GW; gx++) if (!btk((gx + 0.5 - GW / 2) / (GW / 2), (gy + 0.5 - GH / 2) / (GH / 2))) isi[gy * GW + gx] = 1; hasil = []; var u1 = u0 * Math.pow(0.87, cb), gagal = 0;
      for (var i = 0; i < tot; i++) {
        var u = u1 * ukuran(l[i][1]), t = op.kapital ? l[i][0].toUpperCase() : l[i][0], pt = u * sk; if (pt < 5) pt = 5; x.font = A.fontCss(op.huruf, pt); var lb = x.measureText(t).width, tegak = op.arah === 'campur' ? i > 1 && r() < 0.3 : op.arah === 'tegak' ? i > 0 && r() < 0.6 : false, bw = Math.ceil((tegak ? pt * 1.1 : lb) + 3), bh = Math.ceil((tegak ? lb : pt * 1.1) + 3); if (bw >= GW || bh >= GH) { gagal++; if (i < 2) { gagal = 1e4; break; } continue; }
        // topeng huruf sebenarnya, supaya kata kecil bisa masuk ke celah
        x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, bw + 4, bh + 4); x.save(); x.translate(bw / 2, bh / 2); if (tegak) x.rotate(-Math.PI / 2); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000'; x.strokeStyle = '#000'; x.lineWidth = Math.max(1.6, pt * 0.07); x.lineJoin = 'round'; x.strokeText(t, 0, pt * 0.03); x.fillText(t, 0, pt * 0.03); x.restore(); var d = x.getImageData(0, 0, bw, bh).data, sel = []; for (gy = 0; gy < bh; gy++) for (gx = 0; gx < bw; gx++) if (d[(gy * bw + gx) * 4 + 3] > 40) sel.push(gx, gy);
        var ok = false, a0 = r() * 6.28, ar = r() < 0.5 ? 1 : -1, maks = Math.hypot(GW, GH) / 2; for (var q = 0; q < 2600 && !ok; q++) { var th = q * 0.23, rd = (i ? 1.2 : 0) + q * maks / 2600, px = Math.round(GW / 2 + Math.cos(a0 + th * ar) * rd * Math.min(1.5, GW / GH) - bw / 2), py = Math.round(GH / 2 + Math.sin(a0 + th * ar) * rd * Math.min(1, GH / GW * 1.1) - bh / 2); if (px < 0 || py < 0 || px + bw > GW || py + bh > GH) continue; ok = true; for (var k = 0; k < sel.length; k += 2) if (isi[(py + sel[k + 1]) * GW + px + sel[k]]) { ok = false; break; } if (ok) { for (k = 0; k < sel.length; k += 2) isi[(py + sel[k + 1]) * GW + px + sel[k]] = 1; hasil.push({ t: t, u: pt / sk, x: (px + bw / 2) / sk, y: (py + bh / 2) / sk, r: tegak ? -Math.PI / 2 : 0, w1: op.palet[i % op.palet.length] }); } }
        if (!ok) { if (i < 1) gagal = 1e4; gagal++; if (gagal > tot * 0.06 + 0.5) break; }
      }
      if (gagal <= tot * 0.06 + 0.5) break;
    }
    return hasil.map(function (z) { var o = { j: 'teks', t: z.t, u: z.u, f: op.huruf, warna: z.w1, rata: 'center', x: z.x, y: z.y, r: z.r, spasi: 1.1 }; A.ukurTeks(o); return o; });
  };
})();

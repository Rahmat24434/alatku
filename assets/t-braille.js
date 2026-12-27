/* Alatku: huruf Braille. Tulisan ke Braille, Braille ke tulisan, dan lembar cetak biasa atau dicerminkan untuk reglet. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, B = A.BRAILLE = {};
  B.H = { a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', k: '13', l: '123', m: '134', n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345', u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356' };
  B.T = { ',': '2', ';': '23', ':': '25', '.': '256', '!': '235', '?': '236', '-': '36', "'": '3', '(': '2356', ')': '2356', '/': '34' };
  var AK = 'jabcdefghi', BESAR = '6', ANGKA = '3456', HURUF = '56'; B.TANDA = { BESAR: BESAR, ANGKA: ANGKA, HURUF: HURUF };
  B.sel = function (t) { return String.fromCharCode(0x2800 + String(t).split('').reduce(function (a, x) { return a + (1 << (x - 1)); }, 0)); };
  // hasil: daftar sel { t: titik, l: label } atau { spasi: 1 } atau { baris: 1 }
  B.ubah = function (s) {
    var O = [], angka = false, buka = true, asing = [], K = String(s).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-').normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/(\s)/);
    K.forEach(function (kt) {
      if (/^\s$/.test(kt)) { O.push(kt === '\n' ? { baris: 1 } : { spasi: 1 }); angka = false; return; } var hf = kt.replace(/[^A-Za-z]/g, ''), semua = hf.length > 1 && hf === hf.toUpperCase(); if (semua) { O.push({ t: BESAR, l: '', tanda: 1 }, { t: BESAR, l: 'besar', tanda: 1 }); }
      kt.split('').forEach(function (c, i, L) {
        var k = c.toLowerCase(); if (/\d/.test(c)) { if (!angka) O.push({ t: ANGKA, l: 'angka', tanda: 1 }); angka = true; O.push({ t: B.H[AK[+c]], l: c }); return; }
        if (B.H[k]) { if (angka && 'abcdefghij'.indexOf(k) >= 0) O.push({ t: HURUF, l: 'huruf', tanda: 1 }); angka = false; if (c !== k && !semua) O.push({ t: BESAR, l: 'besar', tanda: 1 }); O.push({ t: B.H[k], l: c }); return; }
        if (c === '"') { O.push({ t: buka ? '236' : '356', l: '"' }); buka = !buka; angka = false; return; } if (B.T[c]) { O.push({ t: B.T[c], l: c }); if (!(angka && /[.,]/.test(c) && /\d/.test(L[i + 1] || ''))) angka = false; return; } if (asing.indexOf(c) < 0) asing.push(c);
      });
    }); O.asing = asing; return O;
  };
  B.teks = function (O) { return O.map(function (x) { return x.spasi ? '\u2800' : x.baris ? '\n' : B.sel(x.t); }).join(''); };
  B.baca = function (s) { // Braille Unicode atau daftar titik menjadi tulisan
    var bl = {}, tb = {}, k, out = '', angka = false, besar = 0, buka = true; for (k in B.H) bl[B.sel(B.H[k])] = k; for (k in B.T) if (!tb[B.sel(B.T[k])]) tb[B.sel(B.T[k])] = k; String(s).split('').forEach(function (c, i, L) {
      if (c === '\u2800' || c === ' ' || c === '\n') { out += c === '\n' ? '\n' : ' '; angka = false; besar = 0; return; } if (c === B.sel(ANGKA)) { angka = true; return; } if (c === B.sel(HURUF)) { angka = false; return; } if (c === B.sel(BESAR)) { besar = L[i - 1] === c ? 2 : 1; return; }
      if (bl[c]) { if (angka && AK.indexOf(bl[c]) >= 0) { out += AK.indexOf(bl[c]); return; } angka = false; out += besar ? bl[c].toUpperCase() : bl[c]; if (besar === 1) besar = 0; return; }
      if (c === B.sel('236') && (i === 0 || L[i - 1] === '\u2800' || L[i - 1] === ' ' || L[i - 1] === '\n')) { out += '"'; buka = false; return; } if (c === B.sel('356')) { out += '"'; buka = true; return; } if (c === B.sel('2356')) { out += /\([^)]*$/.test(out) ? ')' : '('; return; } if (tb[c]) { out += tb[c]; return; } out += '?';
    }); return out;
  };
  // satu sel digambar 2 × 3 titik; cermin menukar kolom kiri dan kanan
  B.gambar = function (t, x, y, u, cermin, warna) { var h = '', i, k, b; for (i = 1; i <= 6; i++) { k = i > 3 ? 1 : 0; if (cermin) k = 1 - k; b = (i - 1) % 3; var on = String(t).indexOf(i) >= 0; h += '<circle cx="' + (x + k * u).toFixed(2) + '" cy="' + (y + b * u).toFixed(2) + '" r="' + (u * (on ? 0.34 : 0.12)).toFixed(2) + '" fill="' + (on ? warna || '#111827' : '#c3cad5') + '" stroke="none"/>'; } return h; };
  B.susun = function (O, muat) { // memecah menjadi baris selebar sekian sel tanpa memotong kata
    var L = [[]], kata = []; function taruh() { if (!kata.length) return; var b = L[L.length - 1]; if (b.length && b.length + kata.length > muat) { while (b.length && b[b.length - 1].spasi) b.pop(); L.push([]); } while (kata.length > muat) { L[L.length - 1] = kata.splice(0, muat); L.push([]); } L[L.length - 1] = L[L.length - 1].concat(kata); kata = []; }
    O.forEach(function (x) { if (x.baris) { taruh(); L.push([]); } else if (x.spasi) { taruh(); if (L[L.length - 1].length < muat) L[L.length - 1].push(x); } else kata.push(x); }); taruh(); return L;
  };
  B.lembar = function (O, o) { // A4 tegak: jarak titik 2,5 mm, antar sel 6 mm, antar baris 10 mm bila ukuran asli
    var asli = o.asli, u = asli ? 2.5 : 4.6, sx = asli ? 6 : 12.4, sy = asli ? 10 : (o.label ? 24 : 19), mx = 18, my = asli ? 20 : 24, muat = Math.floor((210 - 2 * mx + sx - u) / sx), brs = Math.floor((297 - my - 16) / sy), L = B.susun(O, muat), H = []; for (var i = 0; i < L.length; i += brs) H.push(L.slice(i, i + brs));
    return H.map(function (hl, n) {
      var K = new A.GA.Kertas(210, 297); if (o.cermin) K.teks('Lembar untuk reglet: tusuk dari kanan ke kiri, lalu balik kertasnya untuk membaca.', mx, 11, 3.4, { w: '#555555' });
      hl.forEach(function (b, r) { b.forEach(function (c, k) {
        if (c.spasi) return; var x = o.cermin ? 210 - mx - k * sx - u : mx + k * sx, y = my + r * sy, i, kl; for (i = 1; i <= 6; i++) { kl = i > 3 ? 1 : 0; if (o.cermin) kl = 1 - kl; var on = c.t.indexOf(i) >= 0; if (on || !asli) K.bulat(x + kl * u, y + ((i - 1) % 3) * u, u * (on ? (asli ? 0.3 : 0.34) : 0.1), { garis: null, isi: on ? '#111827' : '#b9c1cd' }); }
        if (o.label && !asli && c.l) K.teks(c.l, x + u / 2, y + 2 * u + 6, c.tanda ? 2.5 : 4, { a: 'tengah', w: c.tanda ? '#667085' : '#1f3b87' });
      }); }); if (H.length > 1) K.teks((n + 1) + ' dari ' + H.length, 192, 290, 3.2, { a: 'kanan', w: '#777777' }); return K;
    });
  };
  if (!A.register) return;
  A.register('huruf-braille', function (root) {
    var q = function (s) { return root.querySelector(s); }, qa = function (s) { return [].slice.call(root.querySelectorAll(s)); }, e = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }, ta = q('[data-tulis]'), O = [], titik = {}, tulis = '', KS = 'alatku:braille';
    try { var s0 = localStorage.getItem(KS); if (s0) ta.value = s0; } catch (x) { /* abaikan */ }
    function lukis() {
      O = B.ubah(ta.value); try { localStorage.setItem(KS, ta.value.slice(0, 4000)); } catch (x) { /* abaikan */ } q('[data-sel]').innerHTML = O.map(function (c) { return c.baris ? '<i class="br-b"></i>' : c.spasi ? '<i class="br-s"></i>' : '<span class="br-c' + (c.tanda ? ' tanda' : '') + '"><svg viewBox="0 0 24 34" aria-hidden="true">' + B.gambar(c.t, 7, 7, 10, false, 'currentColor') + '</svg><small>' + e(c.l) + '</small></span>'; }).join('') || '<p class="hint">Tulis sesuatu di atas.</p>'; q('[data-unicode]').value = B.teks(O); q('[data-asing]').textContent = O.asing.length ? 'Belum ada tandanya dan dilewati: ' + O.asing.join(' ') : ''; q('[data-hasil]').hidden = !O.length;
    }
    function lembar() { return B.lembar(O, { cermin: q('[data-cermin]').checked, label: q('[data-huruf]').checked && !q('[data-cermin]').checked, asli: q('[data-asli]').checked }); }
    function papan() { var t = Object.keys(titik).filter(function (k) { return titik[k]; }).sort().join(''); qa('[data-titik]').forEach(function (b) { b.setAttribute('aria-pressed', String(!!titik[b.dataset.titik])); }); q('[data-arti]').textContent = t ? (B.baca(B.sel(t)).trim() || (t === ANGKA ? 'tanda angka' : t === BESAR ? 'tanda huruf besar' : t === HURUF ? 'tanda huruf' : 'belum ada artinya')) : 'pilih titiknya'; q('[data-terbaca]').textContent = B.baca(tulis) || ''; q('[data-tersusun]').textContent = tulis; return t; }
    ta.addEventListener('input', lukis); q('[data-tempel]').addEventListener('input', function () { q('[data-dari]').textContent = B.baca(this.value.replace(/[^\u2800-\u28ff\s]/g, '')); });
    root.addEventListener('click', async function (ev) {
      var b = ev.target.closest('button'); if (!b) return; var d = b.dataset; if (d.titik) { titik[d.titik] = !titik[d.titik]; papan(); } else if ('tambah' in d) { var t = papan(); if (t) { tulis += B.sel(t); titik = {}; papan(); } } else if ('spasi' in d) { tulis += '\u2800'; papan(); } else if ('hapus' in d) { tulis = tulis.slice(0, -1); papan(); }
      else if ('salin' in d) A.copy(B.teks(O)); else if ('cetak' in d) { if (O.length) A.GA.cetak(lembar()); } else if ('pdf' in d) { if (!O.length) return; A.busy(b, true, 'Membuat PDF…'); try { await A.save(await A.GA.pdf(lembar()), 'Braille.pdf'); } catch (x) { A.toast('PDF belum bisa dibuat. Coba lagi.'); } A.busy(b, false); }
    });
    lukis(); papan();
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Alatku — aksara Jawa dan Sunda, sandi Morse, sandi Pramuka, dan papan ketik Arab.
   Fungsi pengubahnya (A.keJawa dan kawan-kawan) dipakai juga saat situs dibangun. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {};
  function pecah(teks, dwi, taling) { // [jenis, nilai]: k konsonan, v vokal, d angka, s spasi, x lain
    var t = String(teks).toLowerCase().normalize('NFC').replace(/[èë]/g, 'é').replace(/[êě]/g, 'ə').replace(/[áà]/g, 'a').replace(/[åô]/g, 'o');
    // e di akhir kata selalu taling; selain itu menurut pilihan
    t = t.replace(/e(?![a-zéə])/g, 'é'); if (taling) t = t.replace(/e(?!u)/g, 'é');
    var out = [], i = 0;
    while (i < t.length) {
      var d3 = t.substr(i, 2), c = t.charAt(i);
      if (dwi.indexOf(d3) >= 0) { out.push(['k', d3]); i += 2; continue; }
      if (dwi.eu && d3 === 'eu') { out.push(['v', 'eu']); i += 2; continue; }
      if (/[aiuéəo]/.test(c) || c === 'e') out.push(['v', c === 'ə' ? 'e' : c]);
      else if (/[a-z]/.test(c)) out.push(['k', c]);
      else if (/\d/.test(c)) { var m = /^\d+/.exec(t.slice(i))[0]; out.push(['d', m]); i += m.length; continue; }
      else if (/\s/.test(c)) out.push(['s', c]);
      else out.push(['x', c]);
      i++;
    }
    return out;
  }

  A.aksaraPecah = pecah;

  /* ---------- aksara Jawa ---------- */
  var JK = { h: 'ꦲ', n: 'ꦤ', c: 'ꦕ', r: 'ꦫ', k: 'ꦏ', d: 'ꦢ', t: 'ꦠ', s: 'ꦱ', w: 'ꦮ', l: 'ꦭ', p: 'ꦥ', dh: 'ꦝ', j: 'ꦗ', y: 'ꦪ', ny: 'ꦚ', m: 'ꦩ', g: 'ꦒ', b: 'ꦧ', th: 'ꦛ', ng: 'ꦔ', f: 'ꦥ꦳', v: 'ꦮ꦳', z: 'ꦗ꦳', kh: 'ꦏ꦳', gh: 'ꦒ꦳', q: 'ꦏ', x: 'ꦏ꧀ꦱ' };
  var JV = { a: '', i: 'ꦶ', u: 'ꦸ', 'é': 'ꦺ', e: 'ꦼ', o: 'ꦺꦴ' };
  var DWIJ = ['ng', 'ny', 'dh', 'th', 'kh', 'gh'], PANGKON = '꧀';
  A.keJawa = function (teks, o) {
    o = o || {};
    var T = pecah(teks, DWIJ, o.taling), out = '', i, vok = '';
    for (i = 0; i < T.length; i++) {
      var j = T[i][0], v = T[i][1], n = T[i + 1] || ['', ''], n2 = T[i + 2] || ['', ''];
      if (j === 'k') {
        if (v === 'n' && n[0] === 'k' && (n[1] === 'c' || n[1] === 'j')) v = 'ny';
        if (n[0] === 'v') { // suku kata terbuka
          if (n[1] === 'e' && (v === 'r' || v === 'l')) out += v === 'r' ? 'ꦉ' : 'ꦊ'; else out += JK[v] + JV[n[1]];
          vok = n[1]; i++; continue;
        }
        if (n[0] === 'k' && (n[1] === 'r' || n[1] === 'y') && n2[0] === 'v' && !(vok && (v === 'ng' || v === 'r' || v === 'h'))) { // sandhangan wyanjana
          if (n[1] === 'r' && n2[1] === 'e') out += JK[v] + 'ꦽ'; else out += JK[v] + (n[1] === 'r' ? 'ꦿ' : 'ꦾ') + JV[n2[1]];
          vok = n2[1]; i += 2; continue;
        }
        if (vok && (v === 'ng' || v === 'r' || v === 'h')) out += v === 'ng' ? 'ꦁ' : v === 'r' ? 'ꦂ' : 'ꦃ'; else out += JK[v] + PANGKON;
        vok = ''; continue;
      }
      if (j === 'v') { // vokal tanpa konsonan di depannya
        var bawa = !vok ? 'ꦲ' : (vok === 'i' || vok === 'é') && /[aou]/.test(v) ? 'ꦪ' : (vok === 'u' || vok === 'o') && /[aié]/.test(v) ? 'ꦮ' : 'ꦲ';
        out += bawa + JV[v]; vok = v; continue;
      }
      vok = '';
      if (j === 'd') out += '꧇' + v.split('').map(function (c) { return String.fromCharCode(0xA9D0 + +c); }).join('') + '꧇';
      else if (j === 's') { if (!o.tanpaSpasi || v === '\n') out += v; }
      else out += v === ',' ? '꧈' : v === '.' ? '꧉' : v;
    }
    return out;
  };
  var KJ = {}; Object.keys(JK).forEach(function (k) { if (JK[k].length === 1 && k !== 'q') KJ[JK[k]] = k; });
  Object.assign(KJ, { 'ꦑ': 'k', 'ꦓ': 'g', 'ꦟ': 'n', 'ꦡ': 't', 'ꦦ': 'p', 'ꦨ': 'b', 'ꦯ': 's', 'ꦘ': 'ny', 'ꦬ': 'r', 'ꦰ': 's' });
  A.dariJawa = function (teks) {
    var out = '', V = 'a', REK = { p: 'f', w: 'v', j: 'z', k: 'kh', g: 'gh', d: 'dz' }, akhir = '', awal = true, sw = { 'ꦄ': 'a', 'ꦅ': 'i', 'ꦆ': 'i', 'ꦇ': 'i', 'ꦈ': 'u', 'ꦌ': 'é', 'ꦎ': 'o', 'ꦍ': 'ai' };
    Array.from(teks).forEach(function (c) {
      if (KJ[c]) { akhir = KJ[c]; out += (akhir === 'h' && awal ? '' : akhir) + V; awal = false; }
      else if (sw[c]) { out += sw[c]; awal = false; }
      else if (c === 'ꦉ' || c === 'ꦊ') { out += (c === 'ꦉ' ? 'r' : 'l') + 'e'; awal = false; }
      else if (c === '꦳') out = out.slice(0, out.length - akhir.length - 1) + (REK[akhir] || akhir) + 'a';
      else if (c === PANGKON) out = out.slice(0, -1);
      else if (JV_BALIK[c]) out = out.slice(0, -1) + JV_BALIK[c];
      else if (c === 'ꦴ') out = /é$/.test(out) ? out.slice(0, -1) + 'o' : out;
      else if (c === 'ꦿ' || c === 'ꦾ') out = out.slice(0, -1) + (c === 'ꦿ' ? 'r' : 'y') + 'a';
      else if (c === 'ꦽ') out = out.slice(0, -1) + 're';
      else if (c === 'ꦁ' || c === 'ꦀ') out += c === 'ꦁ' ? 'ng' : 'm';
      else if (c === 'ꦂ') out += 'r'; else if (c === 'ꦃ') out += 'h';
      else if (c >= '꧐' && c <= '꧙') out += c.charCodeAt(0) - 0xA9D0;
      else if (c === '꧇') { /* pada pangkat */ }
      else { out += c === '꧈' ? ',' : c === '꧉' ? '.' : c; awal = true; }
    });
    return out.replace(/ny(?=[cj])/g, 'n');
  };
  var JV_BALIK = { 'ꦶ': 'i', 'ꦷ': 'i', 'ꦸ': 'u', 'ꦹ': 'u', 'ꦺ': 'é', 'ꦼ': 'e', 'ꦻ': 'ai' };

  /* ---------- aksara Sunda ---------- */
  var SK = { k: 'ᮊ', q: 'ᮋ', g: 'ᮌ', ng: 'ᮍ', c: 'ᮎ', j: 'ᮏ', z: 'ᮐ', ny: 'ᮑ', t: 'ᮒ', d: 'ᮓ', n: 'ᮔ', p: 'ᮕ', f: 'ᮖ', v: 'ᮗ', b: 'ᮘ', m: 'ᮙ', y: 'ᮚ', r: 'ᮛ', l: 'ᮜ', w: 'ᮝ', s: 'ᮞ', x: 'ᮟ', h: 'ᮠ', kh: 'ᮮ', sy: 'ᮯ' };
  var SV = { a: '', i: 'ᮤ', u: 'ᮥ', 'é': 'ᮦ', o: 'ᮧ', e: 'ᮨ', eu: 'ᮩ' }, SS = { a: 'ᮃ', i: 'ᮄ', u: 'ᮅ', 'é': 'ᮆ', o: 'ᮇ', e: 'ᮈ', eu: 'ᮉ' };
  var DWIS = ['ng', 'ny', 'kh', 'sy']; DWIS.eu = true;
  A.keSunda = function (teks, o) {
    o = o || {}; var T = pecah(teks, DWIS, o.taling), out = '', vok = '', i;
    for (i = 0; i < T.length; i++) {
      var j = T[i][0], v = T[i][1], n = T[i + 1] || ['', ''], n2 = T[i + 2] || ['', ''];
      if (j === 'k') {
        if (n[0] === 'v') { out += SK[v] + SV[n[1]]; vok = n[1]; i++; continue; }
        if (n[0] === 'k' && /^[rly]$/.test(n[1]) && n2[0] === 'v' && !(vok && (v === 'ng' || v === 'r' || v === 'h'))) { out += SK[v] + { r: 'ᮢ', l: 'ᮣ', y: 'ᮡ' }[n[1]] + SV[n2[1]]; vok = n2[1]; i += 2; continue; }
        out += vok && v === 'ng' ? 'ᮀ' : vok && v === 'r' ? 'ᮁ' : vok && v === 'h' ? 'ᮂ' : SK[v] + '᮪'; vok = ''; continue;
      }
      if (j === 'v') { out += SS[v]; vok = v; continue; }
      vok = ''; if (j === 'd') out += '|' + v.split('').map(function (c) { return String.fromCharCode(0x1BB0 + +c); }).join('') + '|'; else out += v;
    }
    return out;
  };
  var KS = {}, VS = {}, IS = {}; Object.keys(SK).forEach(function (k) { KS[SK[k]] = k; }); Object.keys(SV).forEach(function (k) { if (SV[k]) VS[SV[k]] = k; IS[SS[k]] = k; });
  A.dariSunda = function (teks) {
    var out = '';
    Array.from(teks).forEach(function (c) {
      if (KS[c]) out += KS[c] + 'a'; else if (IS[c]) out += IS[c]; else if (VS[c]) out = out.slice(0, -1) + VS[c]; else if (c === '᮪') out = out.slice(0, -1);
      else if (c === 'ᮢ' || c === 'ᮣ' || c === 'ᮡ') out = out.slice(0, -1) + { 'ᮢ': 'r', 'ᮣ': 'l', 'ᮡ': 'y' }[c] + 'a';
      else if (c === 'ᮀ') out += 'ng'; else if (c === 'ᮁ') out += 'r'; else if (c === 'ᮂ') out += 'h';
      else if (c >= '᮰' && c <= '᮹') out += c.charCodeAt(0) - 0x1BB0; else if (c !== '|') out += c;
    });
    return out;
  };

  /* ---------- Morse ---------- */
  var MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.', '.': '.-.-.-', ',': '--..--', '?': '..--..', '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-', ':': '---...', '=': '-...-', '+': '.-.-.', '-': '-....-', '"': '.-..-.', '@': '.--.-.', "'": '.----.' };
  var BM = {}; Object.keys(MORSE).forEach(function (k) { BM[MORSE[k]] = k; });
  A.MORSE = MORSE;
  A.keMorse = function (t) { return t.toUpperCase().split(/\n/).map(function (b) { return b.trim().split(/\s+/).map(function (k) { return Array.from(k).map(function (c) { return MORSE[c] || ''; }).filter(Boolean).join(' '); }).filter(Boolean).join(' / '); }).join('\n'); };
  A.dariMorse = function (t) { return t.replace(/[•·∙●]/g, '.').replace(/[–—−_]/g, '-').split(/\n/).map(function (b) { return b.trim().split(/\s*[\/|]\s*|\s{3,}/).map(function (k) { return k.trim().split(/\s+/).map(function (c) { return c ? BM[c] || '?' : ''; }).join(''); }).join(' '); }).join('\n'); };

  /* ---------- sandi Pramuka ---------- */
  A.sandi = {
    an: function (t) { return t.replace(/[a-z]/gi, function (c) { var b = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + 13) % 26 + b); }); },
    az: function (t) { return t.replace(/[a-z]/gi, function (c) { var b = c <= 'Z' ? 65 : 97; return String.fromCharCode(25 - (c.charCodeAt(0) - b) + b); }); },
    geser: function (t, n) { return t.replace(/[a-z]/gi, function (c) { var b = c <= 'Z' ? 65 : 97; return String.fromCharCode(((c.charCodeAt(0) - b + n) % 26 + 26) % 26 + b); }); },
    angka: function (t) { return /^[\d\s\-.,\/]+$/.test(t.trim()) && /\d/.test(t) ? t.trim().split(/\s*\/\s*|\s{2,}|\n/).map(function (k) { return k.split(/[\s\-.,]+/).filter(Boolean).map(function (n) { return n >= 1 && n <= 26 ? String.fromCharCode(64 + +n) : '?'; }).join(''); }).join(' ') : t.toUpperCase().split(/\s+/).map(function (k) { return k.replace(/[^A-Z]/g, '').split('').map(function (c) { return c.charCodeAt(0) - 64; }).join('-'); }).filter(Boolean).join(' / '); }
  };
  // bentuk huruf dalam kotak 100x100; mengembalikan isi SVG
  var SEM = { A: [225, 180], B: [270, 180], C: [315, 180], D: [0, 180], E: [180, 45], F: [180, 90], G: [180, 135], H: [225, 270], I: [225, 315], K: [225, 0], L: [225, 45], M: [225, 90], N: [225, 135], O: [270, 315], P: [270, 0], Q: [270, 45], R: [270, 90], S: [270, 135], T: [315, 0], U: [315, 45], Y: [315, 90], J: [0, 90], V: [0, 135], W: [45, 90], X: [45, 135], Z: [90, 135] };
  A.bentukSandi = function (jenis, c) {
    var g = 'fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"', i = c.charCodeAt(0) - 65;
    if (jenis === 'kotak') {
      var ttk, bentuk, n;
      if (i < 18) { n = Math.floor(i / 2); var br = Math.floor(n / 3), kl = n % 3, s = []; if (br > 0) s.push('M18 18H82'); if (br < 2) s.push('M18 82H82'); if (kl > 0) s.push('M18 18V82'); if (kl < 2) s.push('M82 18V82'); bentuk = '<path d="' + s.join('') + '" ' + g + '/>'; ttk = i % 2 ? [50, 50] : null; }
      else { n = Math.floor((i - 18) / 2); bentuk = '<path d="' + ['M16 20L50 74L84 20', 'M20 16L74 50L20 84', 'M80 16L26 50L80 84', 'M16 80L50 26L84 80'][n] + '" ' + g + '/>'; ttk = i % 2 ? [[50, 36], [38, 50], [62, 50], [50, 64]][n] : null; }
      return bentuk + (ttk ? '<circle cx="' + ttk[0] + '" cy="' + ttk[1] + '" r="7" fill="currentColor"/>' : '');
    }
    if (jenis === 'rumput') { var m = MORSE[c], x = 12, d = 'M4 88'; m.split('').forEach(function (k) { d += 'L' + x + ' 88L' + (x + 7) + ' ' + (k === '.' ? 62 : 22) + 'L' + (x + 14) + ' 88'; x += 21; }); return '<path d="' + d + 'L96 88" ' + g.replace('7', '5') + '/>'; }
    var a = SEM[c]; if (!a) return '';
    function lengan(s) { var r = s * Math.PI / 180, x = 50 + 30 * Math.sin(r), y = 46 - 30 * Math.cos(r), px = Math.cos(r), py = Math.sin(r), ux = Math.sin(r), uy = -Math.cos(r), k = s > 180 || s === 0 ? -1 : 1; if (s === 180) k = 1; var q = [[x, y], [x - 17 * ux, y - 17 * uy], [x - 17 * ux + k * 17 * px, y - 17 * uy + k * 17 * py], [x + k * 17 * px, y + k * 17 * py]].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }); return '<line x1="50" y1="46" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><polygon points="' + q.join(' ') + '" fill="#e0483a"/><polygon points="' + [q[0], q[1], q[2]].join(' ') + '" fill="#f7c531"/>'; }
    return '<circle cx="50" cy="28" r="8" fill="currentColor"/><path d="M50 38V68M50 68L42 94M50 68L58 94" ' + g.replace('7', '5') + '/>' + lengan(a[0]) + lengan(a[1]);
  };
  if (!A.register) return;

  /* ---------- halaman ---------- */
  function halamanAksara(id, ke, dari, opsi) {
    A.register(id, function (root) {
      var isi = root.querySelector('[data-isi]'), out = root.querySelector('[data-keluar]'), arah = A.seg(root, 'arah', ganti);
      function lukis() { var o = {}; A.$$('[data-o]', root).forEach(function (n) { o[n.dataset.o] = n.checked; }); out.textContent = arah.value === 'ke' ? ke(isi.value, o) : dari(isi.value); }
      function ganti() { isi.value = out.textContent; isi.classList.toggle('aksara', arah.value !== 'ke'); out.classList.toggle('aksara', arah.value === 'ke'); lukis(); }
      isi.addEventListener('input', lukis);
      root.addEventListener('change', lukis);
      root.addEventListener('click', function (e) {
        if (e.target.closest('[data-salin]')) A.copy(out.textContent);
        var c = e.target.closest('[data-contoh]'); if (c) { if (arah.value !== 'ke') { isi.value = ''; out.textContent = ''; arah.set('ke'); } isi.value = c.dataset.contoh; lukis(); }
        if (e.target.closest('[data-gambar]')) gambar();
      });
      function gambar() {
        var f = getComputedStyle(root.querySelector('.aksara')).fontFamily, baris = (arah.value === 'ke' ? out.textContent : isi.value).split('\n'), c = A.canvas(1600, 200), x = c.getContext('2d'), uk = 96, font = function (s) { return s + 'px ' + f; };
        x.font = font(uk); var lb = Math.max.apply(null, baris.map(function (b) { return x.measureText(b).width; })); if (lb > 1480) uk = Math.max(28, uk * 1480 / lb);
        c.height = Math.round(baris.length * uk * 2.2 + 80); x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#111'; x.font = font(uk); x.textBaseline = 'middle'; x.textAlign = 'center';
        baris.forEach(function (b, i) { x.fillText(b, 800, 40 + uk * 1.1 + i * uk * 2.2); });
        A.toBlob(c, 'image/png').then(function (b) { A.save(b, id + '.png'); });
      }
      lukis(); if (opsi && opsi.siap) opsi.siap(lukis);
    });
  }
  A.halamanAksara = halamanAksara;
  halamanAksara('aksara-jawa', A.keJawa, A.dariJawa);
  halamanAksara('aksara-sunda', A.keSunda, A.dariSunda);

  A.register('sandi-morse', function (root) {
    var isi = root.querySelector('[data-isi]'), out = root.querySelector('[data-keluar]'), arah = A.seg(root, 'arah', function () { isi.value = out.textContent; lukis(); }), laju = root.querySelector('[data-laju]'), main = root.querySelector('[data-main]'), lampu = root.querySelector('[data-lampu]'), ctx = null, jadwal = [];
    A.slider(laju, function (v) { return v + ' kpm'; });
    function lukis() { out.textContent = arah.value === 'ke' ? A.keMorse(isi.value) : A.dariMorse(isi.value); henti(); }
    function kode() { return arah.value === 'ke' ? out.textContent : A.keMorse(out.textContent); }
    function urut() { var u = 1.2 / +laju.value, t = 0.05, a = []; kode().split('').forEach(function (c) { if (c === '.' || c === '-') { var p = c === '.' ? u : 3 * u; a.push([t, p]); t += p + u; } else if (c === '/' || c === '\n') t += 4 * u; else t += c === ' ' ? u : 0; }); return { a: a, t: t }; }
    function henti() { if (ctx) { ctx.close(); ctx = null; } jadwal.forEach(clearTimeout); jadwal = []; main.textContent = 'Putar bunyi'; lampu.classList.remove('nyala'); }
    main.addEventListener('click', function () {
      if (ctx) { henti(); return; } if (!kode().trim()) return;
      ctx = new (window.AudioContext || window.webkitAudioContext)(); var o = ctx.createOscillator(), g = ctx.createGain(), u = urut(), t0 = ctx.currentTime; o.frequency.value = 620; g.gain.value = 0; o.connect(g); g.connect(ctx.destination); o.start();
      u.a.forEach(function (x) { g.gain.setValueAtTime(0, t0 + x[0]); g.gain.linearRampToValueAtTime(0.35, t0 + x[0] + 0.006); g.gain.setValueAtTime(0.35, t0 + x[0] + x[1] - 0.006); g.gain.linearRampToValueAtTime(0, t0 + x[0] + x[1]); jadwal.push(setTimeout(function () { lampu.classList.add('nyala'); }, x[0] * 1000), setTimeout(function () { lampu.classList.remove('nyala'); }, (x[0] + x[1]) * 1000)); });
      main.textContent = 'Berhenti'; jadwal.push(setTimeout(henti, u.t * 1000 + 200));
    });
    isi.addEventListener('input', lukis);
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-salin]')) A.copy(out.textContent);
      if (e.target.closest('[data-wav]') && kode().trim()) {
        var u = urut(), sr = 11025, n = Math.ceil((u.t + 0.3) * sr); if (n > sr * 900) { A.toast('Teksnya terlalu panjang untuk disimpan.'); return; }
        var b = new DataView(new ArrayBuffer(44 + n * 2)), s = function (p, t) { for (var i = 0; i < t.length; i++) b.setUint8(p + i, t.charCodeAt(i)); }; s(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, sr, true); b.setUint32(28, sr * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, n * 2, true);
        u.a.forEach(function (x) { var a = Math.round(x[0] * sr), z = Math.round((x[0] + x[1]) * sr); for (var i = a; i < z; i++) b.setInt16(44 + i * 2, Math.sin(2 * Math.PI * 620 * i / sr) * 14000 * Math.min(1, (i - a) / 60, (z - i) / 60), true); });
        A.save(new Blob([b.buffer], { type: 'audio/wav' }), 'morse.wav');
      }
    });
    lukis();
  });

  A.register('sandi-pramuka', function (root) {
    var isi = root.querySelector('[data-isi]'), out = root.querySelector('[data-keluar]'), kunci = root.querySelector('[data-kunci]'), n = root.querySelector('[data-n]'), j = A.seg(root, 'sandi', lukis);
    function gbr() { return ['kotak', 'rumput', 'semaphore'].indexOf(j.value) >= 0; }
    function satu(c, label) { return '<span class="sd">' + '<svg viewBox="0 0 100 100" width="58" height="58" role="img" aria-label="' + c + '">' + A.bentukSandi(j.value, c) + '</svg>' + (label ? '<small>' + c + '</small>' : '') + '</span>'; }
    function teks(t) { return j.value === 'geser' ? A.sandi.geser(t, Math.round(+n.value) || 0) : A.sandi[j.value](t); }
    function lukis() {
      out.className = gbr() ? 'sd-hasil' : 'big-out';
      if (gbr()) out.innerHTML = isi.value.toUpperCase().split(/\s+/).map(function (k) { return '<span class="sd-kata">' + k.replace(/[^A-Z]/g, '').split('').map(function (c) { return satu(c); }).join('') + '</span>'; }).join('');
      else out.textContent = teks(isi.value);
      kunci.innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (c) { return gbr() ? satu(c, true) : '<span class="sd"><b>' + c + '</b><small>' + teks(c) + '</small></span>'; }).join('');
      root.querySelector('[data-png]').hidden = !gbr(); root.querySelector('[data-salin]').hidden = gbr();
    }
    isi.addEventListener('input', lukis); n.addEventListener('input', lukis);
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-salin]')) A.copy(out.textContent);
      if (!e.target.closest('[data-png]')) return;
      var kata = isi.value.toUpperCase().split(/\s+/).map(function (k) { return k.replace(/[^A-Z]/g, ''); }).filter(Boolean), W = 1200, s = 90, x = 40, y = 40, d = '';
      kata.forEach(function (k) { if (x > 40 && x + k.length * s > W - 40) { x = 40; y += s + 30; } k.split('').forEach(function (c) { if (x + s > W - 40) { x = 40; y += s + 30; } d += '<svg x="' + x + '" y="' + y + '" width="' + (s - 8) + '" height="' + (s - 8) + '" viewBox="0 0 100 100" color="#111">' + A.bentukSandi(j.value, c) + '</svg>'; x += s; }); x += 50; });
      var H = y + s + 40, im = new Image(); im.onload = function () { var c = A.canvas(W, H); c.getContext('2d').drawImage(im, 0, 0); A.toBlob(c, 'image/png').then(function (b) { A.save(b, 'sandi-' + j.value + '.png'); }); };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '"><rect width="100%" height="100%" fill="#fff"/>' + d + '</svg>');
    });
    lukis();
  });

  A.register('keyboard-arab', function (root) {
    var isi = root.querySelector('[data-isi]'), pakai = root.querySelector('[data-fisik]');
    var P = { q: 'ض', w: 'ص', e: 'ث', r: 'ق', t: 'ف', y: 'غ', u: 'ع', i: 'ه', o: 'خ', p: 'ح', '[': 'ج', ']': 'د', a: 'ش', s: 'س', d: 'ي', f: 'ب', g: 'ل', h: 'ا', j: 'ت', k: 'ن', l: 'م', ';': 'ك', "'": 'ط', z: 'ئ', x: 'ء', c: 'ؤ', v: 'ر', b: 'لا', n: 'ى', m: 'ة', ',': 'و', '.': 'ز', '/': 'ظ', '`': 'ذ', Q: '\u064e', W: '\u064b', E: '\u064f', R: '\u064c', A: '\u0650', S: '\u064d', X: '\u0652', '~': '\u0651', H: 'أ', Y: 'إ', N: 'آ', K: '،', P: '؛', '?': '؟', J: 'ـ', '"': '\u0670' };
    function sisip(t) { var a = isi.selectionStart == null ? isi.value.length : isi.selectionStart, b = isi.selectionEnd == null ? a : isi.selectionEnd; isi.value = isi.value.slice(0, a) + t + isi.value.slice(b); isi.selectionStart = isi.selectionEnd = a + t.length; }
    isi.addEventListener('keydown', function (e) { if (!pakai.checked || e.ctrlKey || e.metaKey || e.altKey || !P[e.key]) return; e.preventDefault(); sisip(P[e.key]); });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (b) { sisip(b.dataset.k); return; }
      if (e.target.closest('[data-mundur]')) { var a = isi.selectionStart, z = isi.selectionEnd; if (a === z && a > 0) a--; isi.value = isi.value.slice(0, a) + isi.value.slice(z); isi.selectionStart = isi.selectionEnd = a; }
      if (e.target.closest('[data-bersih]')) isi.value = '';
      if (e.target.closest('[data-harakat]')) isi.value = isi.value.replace(/[\u064b-\u0652\u0670]/g, '');
      if (e.target.closest('[data-salin]') && isi.value) A.copy(isi.value);
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);

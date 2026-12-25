/* Alatku — huruf unik: tulisan aesthetic, nama game, simbol, huruf kosong, tulisan terbalik.
   Fungsi gayanya dipakai juga saat situs dibangun untuk menulis contoh hasil ke HTML. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {};
  function cp(n) { return String.fromCodePoint(n); }
  var KEC = { script: { B: 0x212C, E: 0x2130, F: 0x2131, H: 0x210B, I: 0x2110, L: 0x2112, M: 0x2133, R: 0x211B, e: 0x212F, g: 0x210A, o: 0x2134 }, fraktur: { C: 0x212D, H: 0x210C, I: 0x2111, R: 0x211C, Z: 0x2128 }, dobel: { C: 0x2102, H: 0x210D, N: 0x2115, P: 0x2119, Q: 0x211A, R: 0x211D, Z: 0x2124 }, miring: { h: 0x210E } };
  // blok matematika: [huruf besar, huruf kecil, angka]
  function blok(besar, kecil, angka, kec) {
    return function (t) {
      return Array.from(t).map(function (c) {
        if (kec && KEC[kec][c]) return cp(KEC[kec][c]);
        var n = c.charCodeAt(0);
        if (c.length === 1) {
          if (n >= 65 && n <= 90) return cp(besar + n - 65);
          if (n >= 97 && n <= 122) return kecil ? cp(kecil + n - 97) : cp(besar + n - 97);
          if (n >= 48 && n <= 57 && angka) return cp(angka + n - 48);
        }
        return c;
      }).join('');
    };
  }
  function peta(dari, ke) { var k = Array.from(ke), m = {}; Array.from(dari).forEach(function (c, i) { m[c] = k[i]; }); return function (t) { return Array.from(t).map(function (c) { return m[c] || c; }).join(''); }; }
  function gabung(kode) { return function (t) { return Array.from(t).map(function (c) { return /\s/.test(c) ? c : c + kode; }).join(''); }; }
  var AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', az = 'abcdefghijklmnopqrstuvwxyz';
  var kecilKapital = peta(az, 'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ');
  var atas = peta(az + AZ + '0123456789+-()', 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾᵠᴿˢᵀᵁⱽᵂˣʸᶻ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁽⁾');
  var balikHuruf = peta(az + AZ + '0123456789.,!?\'"()[]{}<>&_;', 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz' + '∀ᗺƆᗡƎℲ⅁HIſꞰ˥WNOԀꝹᴚS⊥∩ΛMX⅄Z' + '0ƖᄅƐㄣϛ9ㄥ86˙\'¡¿,„)(][}{><⅋‾؛');
  function hias(a, b) { return function (t) { return a + t + b; }; }
  function bulat(t) { return Array.from(t).map(function (c) { var n = c.charCodeAt(0); return c.length > 1 ? c : n >= 65 && n <= 90 ? cp(0x24B6 + n - 65) : n >= 97 && n <= 122 ? cp(0x24D0 + n - 97) : c === '0' ? '⓪' : n >= 49 && n <= 57 ? cp(0x2460 + n - 49) : c; }).join(''); }
  function bulatHitam(t) { return Array.from(t.toUpperCase()).map(function (c) { var n = c.charCodeAt(0); return n >= 65 && n <= 90 ? cp(0x1F150 + n - 65) : c === '0' ? '⓿' : n >= 49 && n <= 57 ? cp(0x2776 + n - 49) : c; }).join(''); }
  function besar(kode) { return function (t) { return Array.from(t.toUpperCase()).map(function (c) { var n = c.charCodeAt(0); return n >= 65 && n <= 90 ? cp(kode + n - 65) : c; }).join(''); }; }
  function lebar(t) { return Array.from(t).map(function (c) { var n = c.charCodeAt(0); return c === ' ' ? '\u3000' : n >= 33 && n <= 126 ? cp(0xFF00 + n - 32) : c; }).join(''); }
  var tebal = blok(0x1D5D4, 0x1D5EE, 0x1D7EC), tebalSerif = blok(0x1D400, 0x1D41A, 0x1D7CE), sambung = blok(0x1D49C, 0x1D4B6, 0, 'script'), sambungTebal = blok(0x1D4D0, 0x1D4EA), gotik = blok(0x1D504, 0x1D51E, 0, 'fraktur'), gotikTebal = blok(0x1D56C, 0x1D586), dobel = blok(0x1D538, 0x1D552, 0x1D7D8, 'dobel'), mesin = blok(0x1D670, 0x1D68A, 0x1D7F6);
  A.GAYA = [
    ['Tebal', tebal], ['Tebal klasik', tebalSerif], ['Sambung', sambungTebal], ['Sambung tipis', sambung], ['Gotik', gotik], ['Gotik tebal', gotikTebal],
    ['Garis ganda', dobel], ['Miring', blok(0x1D608, 0x1D622)], ['Miring klasik', blok(0x1D434, 0x1D44E, 0, 'miring')], ['Tebal miring', blok(0x1D63C, 0x1D656)], ['Mesin ketik', mesin],
    ['Kapital kecil', function (t) { return kecilKapital(t.toLowerCase()); }], ['Huruf kecil di atas', atas], ['Bulat', bulat], ['Bulat hitam', bulatHitam], ['Kotak', besar(0x1F130)], ['Kotak hitam', besar(0x1F170)],
    ['Lebar', lebar], ['Renggang', function (t) { return Array.from(t).join(' '); }], ['Coret', gabung('\u0336')], ['Garis bawah', gabung('\u0332')], ['Garis bawah ganda', gabung('\u0333')], ['Gelombang', gabung('\u0330')], ['Garis miring', gabung('\u0337')],
    ['Terbalik', function (t) { return Array.from(balikHuruf(t)).reverse().join(''); }],
    ['Bintang', function (t) { return '★彡 ' + kecilKapital(t.toLowerCase()) + ' 彡★'; }], ['Mahkota', function (t) { return '♛ ' + sambungTebal(t) + ' ♛'; }], ['Bunga', function (t) { return '✿ ' + sambungTebal(t) + ' ✿'; }], ['Hati', function (t) { return '♡ ' + sambung(t) + ' ♡'; }], ['Sayap', function (t) { return '꧁ ' + gotikTebal(t) + ' ꧂'; }], ['Bingkai', function (t) { return '【' + lebar(t) + '】'; }], ['Gelombang musik', function (t) { return '♪ ' + t + ' ♫'; }], ['Kilau', function (t) { return '✧･ﾟ ' + kecilKapital(t.toLowerCase()) + ' ･ﾟ✧'; }], ['Titik', function (t) { return '•°¯`•• ' + t + ' ••´¯°•'; }]
  ];
  A.balikHuruf = function (t) { return Array.from(balikHuruf(t)).reverse().join(''); };
  // pola nama game: %s diganti nama
  A.POLA = ['꧁%s꧂', '꧁༒%s༒꧂', '亗%s亗', 'ツ%sツ', '%s⁰¹', '么%s么', '࿐%s࿐', '★%s★', '☬%s☬', '⚡%s⚡', 'メ%sメ', '×͜×%s', '✿%s✿', '♛%s♛', '〆%s〆', '『%s』', '【%s】', '◥%s◤', '⟬%s⟭', '乂%s乂', '%s༻', '༺%s༻', '•%s•', '✰%s✰', '〖%s〗', '%sᴳᴼᴰ', 'ᴍʀ%s', '▄%s▄', '彡%s彡', '%s✓'];
  A.gayaNama = [function (t) { return t; }, function (t) { return kecilKapital(t.toLowerCase()); }, sambungTebal, gotikTebal, tebal, dobel, function (t) { return t.toUpperCase(); }, atas, mesin, bulatHitam];
  A.SIMBOL = [
    ['Centang dan silang', '✓ ✔ ☑ ✅ ✗ ✘ ☒ ❌ ❎ ☐ □ ■ ▢ ▣'], ['Panah', '← ↑ → ↓ ↔ ↕ ↖ ↗ ↘ ↙ ⇐ ⇑ ⇒ ⇓ ⇔ ➜ ➔ ➤ ➥ ↩ ↪ ↺ ↻ ➡ ⬅ ⬆ ⬇ ▶ ◀ ▲ ▼ ► ◄ » «'], ['Bintang', '★ ☆ ✦ ✧ ✩ ✪ ✫ ✬ ✭ ✮ ✯ ✰ ⋆ ✶ ✷ ✸ ✹ ✺ ❂ ⁂ ✡ ⚝'], ['Hati', '♥ ♡ ❤ ❥ ❣ ღ ෆ ❦ ❧ ♥︎ 💕 💖 💙 💚 💛 🖤 🤍'],
    ['Bunga dan alam', '✿ ❀ ❁ ✾ ✽ ❃ ❋ ⚘ ☘ ☀ ☼ ☁ ☂ ☔ ☃ ❄ ❅ ❆ ☾ ☽ ⚡ ☄'], ['Musik', '♪ ♫ ♩ ♬ ♭ ♮ ♯ 𝄞'], ['Matematika', '± × ÷ ≠ ≈ ≤ ≥ ∞ √ ∛ ∑ ∏ ∫ ∂ ∆ ∇ ∈ ∉ ∩ ∪ ⊂ ⊃ ⊆ ∅ ∀ ∃ ∴ ∵ ∠ ⊥ ∥ ≅ ∝ π °'], ['Pangkat dan indeks', '⁰ ¹ ² ³ ⁴ ⁵ ⁶ ⁷ ⁸ ⁹ ⁺ ⁻ ⁿ ₀ ₁ ₂ ₃ ₄ ₅ ₆ ₇ ₈ ₉ ₊ ₋'], ['Pecahan', '½ ⅓ ⅔ ¼ ¾ ⅕ ⅖ ⅗ ⅘ ⅙ ⅚ ⅛ ⅜ ⅝ ⅞ ‰ %'],
    ['Huruf Yunani', 'α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ τ υ φ χ ψ ω Γ Δ Θ Λ Ξ Π Σ Φ Ψ Ω'], ['Mata uang', '$ € £ ¥ ¢ ₩ ₹ ₽ ₺ ₫ ฿ ₱ ₿'], ['Tanda baca dan hukum', '© ® ™ § ¶ † ‡ • ◦ ‣ … – — “ ” ‘ ’ „ ‚ ¿ ¡ № ℗'], ['Kurung hias', '【 】 『 』 「 」 〖 〗 ⟨ ⟩ 《 》 〔 〕 ⌈ ⌋ ༺ ༻ ꧁ ꧂'], ['Bulat dan angka', '① ② ③ ④ ⑤ ⑥ ⑦ ⑧ ⑨ ⑩ ❶ ❷ ❸ ❹ ❺ ❻ ❼ ❽ ❾ ❿ ● ○ ◉ ◎ ◌ ◍'],
    ['Garis dan kotak', '─ │ ┌ ┐ └ ┘ ├ ┤ ┬ ┴ ┼ ═ ║ ╔ ╗ ╚ ╝ ╭ ╮ ╰ ╯ ▬ ▪ ▫ ◆ ◇ ◈ ░ ▒ ▓ █'], ['Kartu, catur, dan kelamin', '♠ ♣ ♥ ♦ ♤ ♧ ♡ ♢ ♔ ♕ ♖ ♗ ♘ ♙ ♚ ♛ ♜ ♝ ♞ ♟ ♂ ♀ ⚥'], ['Telepon dan alat', '☎ ☏ ✆ ✉ ✎ ✏ ✐ ✂ ⌛ ⌚ ⏰ ⚙ ⚒ ⚔ ⚖ ⚓ ♿ ♻ ☢ ☣ ⚠'], ['Agama', '☪ ۞ ۩ ﷽ ﷺ ✝ ☦ ✟ ☸ ॐ ☯'], ['Zodiak', '♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓'],
    ['Wajah dan kaomoji', 'ツ ッ シ ㋡ ☺ ☻ ☹ ¯\\_(ツ)_/¯ (◕‿◕) (｡♥‿♥｡) (╯°□°)╯︵┻━┻ ʕ•ᴥ•ʔ (づ｡◕‿‿◕｡)づ (ಥ﹏ಥ) (•_•) ( ͡° ͜ʖ ͡°) ヽ(•‿•)ノ (=^･ω･^=) (´･_･`) (｀∀´)Ψ']
  ];
  if (!A.register) return;

  /* ---------- halaman ---------- */
  function baris(nama, teks, ket) {
    var b = A.h('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'Salin', 'aria-label': 'Salin gaya ' + nama, onclick: function () { A.copy(b.previousSibling.querySelector('.ug-teks').textContent); } });
    return A.h('li', { class: 'ug-baris' }, [A.h('div', null, [A.h('span', { class: 'ug-nama', text: nama }), A.h('span', { class: 'ug-teks', text: teks }), ket ? A.h('small', { text: ket }) : null]), b]);
  }
  A.register('huruf-aesthetic', function (root) {
    var isi = root.querySelector('[data-isi]'), out = root.querySelector('[data-daftar]');
    function lukis() { var t = isi.value || 'Tulisan Aesthetic'; out.textContent = ''; A.GAYA.forEach(function (g) { out.appendChild(baris(g[0], g[1](t))); }); }
    isi.addEventListener('input', lukis);
    out.addEventListener('click', function (e) { var b = e.target.closest('[data-salin]'); if (b) A.copy(b.closest('li').querySelector('.ug-teks').textContent); });
    if (isi.value) lukis();
  });
  A.register('nama-ff-keren', function (root) {
    var isi = root.querySelector('[data-isi]'), out = root.querySelector('[data-daftar]'), geser = 0, pendek = root.querySelector('[data-pendek]');
    function lukis() {
      var t = (isi.value || 'Radit').trim(), n = 0; out.textContent = '';
      for (var i = 0; i < A.POLA.length * 2 && n < 24; i++) {
        var p = A.POLA[(i + geser) % A.POLA.length], g = A.gayaNama[(i * 3 + geser) % A.gayaNama.length], h = p.replace('%s', g(t)), pj = Array.from(h).length;
        if (pendek.checked && pj > 12) continue;
        out.appendChild(baris('Gaya ' + ++n, h, pj + ' karakter')); 
      }
      if (!n) out.appendChild(A.h('li', { class: 'hint', text: 'Namamu terlalu panjang untuk 12 karakter bersama hiasannya. Pendekkan namanya atau matikan pilihan di atas.' }));
    }
    isi.addEventListener('input', lukis); pendek.addEventListener('change', lukis);
    root.querySelector('[data-acak]').addEventListener('click', function () { geser += 7; lukis(); });
    out.addEventListener('click', function (e) { var b = e.target.closest('[data-salin]'); if (b) A.copy(b.closest('li').querySelector('.ug-teks').textContent); });
    if (isi.value) lukis();
  });
  A.register('simbol-copy-paste', function (root) {
    var kumpul = root.querySelector('[data-kumpul]'), cari = root.querySelector('[data-cari]');
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-s]');
      if (b) { kumpul.value += b.textContent; A.copy(b.textContent); }
      if (e.target.closest('[data-salin]') && kumpul.value) A.copy(kumpul.value);
      if (e.target.closest('[data-hapus]')) kumpul.value = '';
    });
    cari.addEventListener('input', function () { var q = cari.value.trim().toLowerCase(); A.$$('[data-grup]', root).forEach(function (g) { g.hidden = q && g.dataset.grup.indexOf(q) < 0; }); });
  });
  A.register('huruf-kosong', function (root) {
    var KODE = { a: '\u3164', b: '\u2800', c: '\u00a0', d: '\u200b' }, uji = root.querySelector('[data-uji]'), hasil = root.querySelector('[data-hasil-uji]'), n = root.querySelector('[data-jumlah]');
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-kosong]'); if (b) A.copy(KODE[b.dataset.kosong].repeat(Math.max(1, Math.min(200, Math.round(+n.value) || 1)))); });
    uji.addEventListener('input', function () {
      var t = uji.value, k = (t.match(/[\u3164\u2800\u00a0\u200b-\u200f\u2060\ufeff\u115f\u1160]/g) || []).length;
      A.msg(hasil, !t ? '' : k ? 'Ada ' + k + ' huruf kosong di dalam teks ini.' : 'Tidak ada huruf kosong. Yang ada hanya ' + Array.from(t).length + ' karakter biasa.', k ? 'good' : '');
    });
  });
  A.register('tulisan-terbalik', function (root) {
    var isi = root.querySelector('[data-isi]'), out = root.querySelector('[data-daftar]');
    function lukis() {
      var t = isi.value || 'Selamat pagi Indonesia', ch = Array.from(t); out.textContent = '';
      [['Terbalik atas bawah', A.balikHuruf(t)], ['Urutan huruf dibalik', ch.slice().reverse().join('')], ['Urutan kata dibalik', t.split(/(\s+)/).reverse().join('')], ['Setiap kata dibalik', t.split(/(\s+)/).map(function (k) { return Array.from(k).reverse().join(''); }).join('')], ['Terbalik tanpa dibalik urutannya', Array.from(A.balikHuruf(t)).reverse().join('')]].forEach(function (x) { out.appendChild(baris(x[0], x[1])); });
    }
    isi.addEventListener('input', lukis); lukis();
  });
})(typeof window !== 'undefined' ? window : globalThis);

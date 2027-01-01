/* Alatku: gambar sapi dan kambing untuk panitia kurban. Badan sapi terbagi tujuh, diisi menurut pesertanya. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, G = A.KBG = {}, no = 0;
  var SB = 'M34 50C52 38 78 42 104 43 132 44 150 34 168 38 178 44 182 58 181 76 180 92 172 100 158 101 128 106 86 106 56 102 42 100 32 96 29 82 27 68 27 56 34 50Z', KB = 'M34 46C48 38 74 42 92 41 104 38 114 40 118 50 121 62 118 74 108 78 84 84 56 84 42 80 32 76 30 54 34 46Z';
  // isi: tujuh warna (null = kosong)
  G.sapi = function (isi, o) {
    o = o || {}; var id = 'kbs' + (++no), L = 153 / 7, ada = isi.some(Boolean), c = ada ? '#6f4223' : '#a9a294', g = ada ? '#54300f' : '#8d8778', s = '';
    s += '<g fill="none" stroke="' + g + '" stroke-width="15" stroke-linecap="round"><path d="M62 96v42M166 92v46"/></g><path d="M34 54C20 58 17 78 20 104" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/><path d="M20 100c-7 8-6 20 0 26 6-6 7-18 0-26z" fill="' + g + '"/>';
    s += '<g fill="none" stroke="' + c + '" stroke-width="16" stroke-linecap="round"><path d="M44 94v46M150 94v46"/></g><g fill="#2c1a0c"><path d="M35 138h18v9H35zM141 138h18v9h-18zM54 136h16v9H54zM158 136h16v9h-16z"/></g>';
    s += '<path d="M158 40C168 20 184 12 200 16L224 32C234 40 232 52 220 55L202 58C194 74 184 84 172 82z" fill="' + c + '"/><path d="M212 30l14 6c8 6 6 16-4 18l-12 2z" fill="' + (ada ? '#c99b72' : '#cfc8b8') + '"/><circle cx="223" cy="44" r="2.200" fill="#2c1a0c"/><circle cx="200" cy="31" r="3.200" fill="#1c1006"/><path d="M186 17C184 6 190 0 198-2 196 6 196 12 198 17z" fill="#efe3cb"/><path d="M184 22C174 16 164 18 160 24 168 32 178 32 186 28z" fill="' + g + '"/>';
    s += '<clipPath id="' + id + '"><path d="' + SB + '"/></clipPath><g clip-path="url(#' + id + ')">' + isi.map(function (w2, i) { return '<rect x="' + (28 + i * L).toFixed(1) + '" y="34" width="' + (L + 0.5).toFixed(1) + '" height="74" fill="' + (w2 || '#fffdf6') + '"/>'; }).join('') + '<g stroke="#fffdf6" stroke-width="2.200">' + [1, 2, 3, 4, 5, 6].map(function (i) { return '<path d="M' + (28 + i * L).toFixed(1) + ' 34v74"' + (isi[i] || isi[i - 1] ? '' : ' stroke="#a9a294" stroke-dasharray="4 4"') + '/>'; }).join('') + '</g></g><path d="' + SB + '" fill="none" stroke="' + (ada ? '#54300f' : '#a9a294') + '" stroke-width="2.500"' + (ada ? '' : ' stroke-dasharray="6 5"') + '/>';
    if (!o.polos) s += '<g font-size="15" font-weight="700" text-anchor="middle">' + isi.map(function (w2, i) { return '<text x="' + (28 + (i + 0.5) * L).toFixed(1) + '" y="79" fill="' + (w2 ? w2 === G.W.lunas ? '#fff' : '#3a2108' : '#8d8778') + '">' + (i + 1) + '</text>'; }).join('') + '</g>';
    return '<svg viewBox="8 -4 228 154" aria-hidden="true" font-family="inherit">' + s + '</svg>';
  };
  G.kambing = function (isi) {
    var ada = !!isi[0], c = ada ? isi[0] : '#fffdf6', t = ada ? '#54300f' : '#a9a294', k = ada ? '#6f4223' : '#a9a294', s = '';
    s += '<g fill="none" stroke="' + (ada ? '#54300f' : '#8d8778') + '" stroke-width="9" stroke-linecap="round"><path d="M56 78v34M104 74v38"/></g><g fill="none" stroke="' + k + '" stroke-width="10" stroke-linecap="round"><path d="M44 76v38M94 76v38"/></g><path d="M36 46C28 40 24 34 26 28 34 30 40 36 42 42z" fill="' + k + '"/>';
    s += '<path d="M104 46C108 30 116 18 130 16L150 28C158 34 156 42 148 44L134 46C130 58 124 68 116 70z" fill="' + k + '"/><path d="M122 18C112 10 110 0 116-8 120 2 126 8 132 14zM130 16C125 6 128-5 137-11 136 1 138 9 141 16z" fill="#d9c7a3"/><path d="M118 24C108 24 102 30 102 38 110 38 118 34 122 28z" fill="' + (ada ? '#54300f' : '#8d8778') + '"/><circle cx="134" cy="27" r="2.600" fill="#1c1006"/><path d="M142 44c2 8 0 14-4 18-2-6-4-12-4-17z" fill="' + (ada ? '#54300f' : '#8d8778') + '"/>';
    s += '<path d="' + KB + '" fill="' + c + '" stroke="' + t + '" stroke-width="2.500"' + (ada ? '' : ' stroke-dasharray="6 5"') + '/><g fill="#2c1a0c"><path d="M39 111h11v7H39zM89 111h11v7H89zM51 109h10v7H51zM99 109h10v7H99z"/></g>';
    return '<svg viewBox="14 -12 152 134" aria-hidden="true">' + s + '</svg>';
  };
  G.W = { lunas: '#7b4a26', belum: '#e0a964' };
  G.latar = function () { return '<svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0h1200v300H0z" fill="#cdeaf4"/><circle cx="716" cy="74" r="34" fill="#ffd257"/><g fill="#fff"><path d="M560 138c8-18 34-20 42-4 16-6 32 4 30 18h-88c-2-8 6-16 16-14zM1010 120c8-18 34-20 42-4 16-6 32 4 30 18h-88c-2-8 6-16 16-14zM250 150c8-18 34-20 42-4 16-6 32 4 30 18h-88c-2-8 6-16 16-14z"/></g><g fill="#a9d6c4"><path d="M842 190v-52h18v-12c0-26 22-38 40-52 18 14 40 26 40 52v12h18v52z"/><path d="M816 190V84l9-26 9 26v106zM966 190V84l9-26 9 26v106z"/><path d="M898 74V56h4v18z"/></g><path d="M0 190c140-40 300-34 470-8s420 18 730-22v140H0z" fill="#9fd08a"/><path d="M0 232c220-30 520-14 760 0s330 2 440-10v78H0z" fill="#79b863"/></svg>'; };
})(typeof window !== 'undefined' ? window : globalThis);

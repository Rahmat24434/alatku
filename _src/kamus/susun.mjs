// Menyusun assets/kamus-*.js dari daerah.txt dan kalimat.txt. Jalankan: node _src/kamus/susun.mjs
import fs from 'node:fs';
const D = new URL('./', import.meta.url), A = new URL('../../assets/', import.meta.url);
const B = [
  ['minang', 'Minang', ['Minang'], { nya: 'nyo', ku: ' ambo', mu: ' awak' }, 'surau rendang'],
  ['batak', 'Batak Toba', ['Batak Toba'], { nya: 'na', ku: 'ku', mu: 'mu' }, 'ulos gondang'],
  ['bali', 'Bali', ['Biasa', 'Halus'], { nya: 'ne', ku: ' tiange', mu: ' ragane' }, 'pura banjar subak'],
  ['madura', 'Madura', ['Sehari-hari', 'Halus'], { nya: 'na', ku: "na engko'", mu: "na ba'na" }, 'sate langgar'],
  ['aceh', 'Aceh', ['Aceh'], { nya: 'jih', ku: ' lon', mu: ' droeneuh' }, 'meunasah'],
  ['bugis', 'Bugis', ['Bugis'], { nya: 'na', ku: 'ku', mu: 'mu' }, ''],
  ['dayak-ngaju', 'Dayak Ngaju', ['Dayak Ngaju'], { nya: 'e', ku: 'ngku', mu: 'm' }, ''],
];
const baris = (f) => fs.readFileSync(new URL(f, D), 'utf8').split('\n').map((x) => x.trim()).filter((x) => x && !/^# /.test(x));
const data = {}, C = {}; for (const b of B) { data[b[0]] = []; C[b[0]] = []; } let g = '';
for (const b of baris('daerah.txt')) {
  if (b.startsWith('## ')) { g = b.slice(3); continue; } const c = b.split('|').map((x) => x.trim()); if (c.length !== 8) throw new Error('kolom: ' + b);
  B.forEach((x, i) => { const v = c[i + 1]; if (v === '-') return; const [a, h = ''] = v.split('~').map((y) => y.trim()); data[x[0]].push([g, c[0], a, h]); });
}
for (const b of baris('kalimat.txt')) { const c = b.split('|').map((x) => x.trim()); if (c.length !== 8) throw new Error('kolom kalimat: ' + b); B.forEach((x, i) => { const v = c[i + 1]; if (v === '-') return; const [a, h = ''] = v.split('~').map((y) => y.trim()); C[x[0]].push(x[2].length > 1 ? [c[0], a, h] : [c[0], a]); }); }
const s = (t) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
for (const [id, nama, kolom, akhiran, tetap] of B) {
  const G = [...new Set(data[id].map((x) => x[0]))];
  const isi = G.map((x) => '      ' + s(x) + ': ' + s(data[id].filter((y) => y[0] === x).map((y) => y[1] + '|' + y[2] + (kolom.length > 1 ? '|' + y[3] : '')).join('\u0001')).replace(/\u0001/g, '\\n')).join(',\n');
  fs.writeFileSync(new URL('kamus-' + id + '.js', A), `/* Alatku: kosakata ${nama} sehari-hari. Sebagian dicocokkan dan diambil dari leksikon serta kalimat paralel NusaX (IndoNLP), CC BY-SA 4.0. Data di berkas ini dibagikan dengan lisensi yang sama: https://creativecommons.org/licenses/by-sa/4.0/ . Baris: arti|${kolom.join('|')}. Garis miring = pilihan lain. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, K = A.KAMUS = A.KAMUS || {};
  K['kamus-${id}'] = {
    bahasa: ${s(nama)}, kolom: [${kolom.map((k) => s(kolom.length > 1 ? nama + (k === 'Halus' ? ' halus' : ', ' + k.toLowerCase()) : nama)).join(', ')}], pendek: [${kolom.map((k) => s(kolom.length > 1 ? k : nama)).join(', ')}],
    akhiran: { ${Object.entries(akhiran).map(([k, v]) => k + ': ' + s(v)).join(', ')} },
    D: {
${isi}
    },
    C: [${C[id].map((c) => '[' + c.map(s).join(', ') + ']').join(', ')}],
    utama: { nanti: 'nanti', lagi: 'lagi' },
    tetap: ${s(('pasar masjid gereja kopi teh mobil motor sekolah toko warung kantor bank hotel foto menu lantai sate bakso roti susu mi mie tahu tempe pulsa paket jam menit minggu ' + tetap).trim())}
  };
})(typeof window !== 'undefined' ? window : globalThis);
`); console.log(id, data[id].length, C[id].length);
}

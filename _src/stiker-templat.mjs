// Stiker yang dipakai template dikumpulkan ke satu berkas kecil (assets/stiker-templat.js) supaya galeri tidak perlu memuat semua stiker.
import fs from 'node:fs';
import path from 'node:path';
const akar = new URL('..', import.meta.url).pathname;
export function susunStiker() {
  const semua = {}; for (const f of fs.readdirSync(path.join(akar, 'elemen')).filter((x) => /^stiker-.*\.json$/.test(x))) for (const x of JSON.parse(fs.readFileSync(path.join(akar, 'elemen', f), 'utf8')).l) semua[x[0]] = x[2];
  const pakai = {}; for (const f of ['template-cetak.js', 'template-sosial.js']) { const p = path.join(akar, 'assets', f); if (!fs.existsSync(p)) continue; const s = fs.readFileSync(p, 'utf8'); for (const m of s.matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) if (semua[m[1]]) pakai[m[1]] = semua[m[1]]; for (const m of s.matchAll(/St\('([^']+)'/g)) if (!semua[m[1]]) throw new Error('stiker tidak ada: ' + m[1] + ' di ' + f); }
  const isi = '/* Alatku: stiker untuk template, disalin dari elemen/ oleh _src/stiker-templat.mjs. Fluent Emoji, Microsoft, lisensi MIT. */\nwindow.Alatku.STIKER=' + JSON.stringify(Object.fromEntries(Object.keys(pakai).sort().map((k) => [k, pakai[k]]))) + ';\n', tuju = path.join(akar, 'assets/stiker-templat.js');
  if (!fs.existsSync(tuju) || fs.readFileSync(tuju, 'utf8') !== isi) fs.writeFileSync(tuju, isi); return Object.keys(pakai).length;
}

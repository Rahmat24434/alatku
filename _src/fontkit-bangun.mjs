// Membuat assets/fontkit.js dari paket npm fontkit 2.0.4 (MIT). Satu perbaikan: urutan huruf sebelumnya (backtrack) pada fitur calt
// harus dicocokkan mundur dari huruf yang sedang diolah, sesuai aturan OpenType. Tanpa ini huruf Caveat tidak berganti bentuk seperti di browser.
// Pakai: npm i fontkit@2.0.4 esbuild && node bangun.mjs <tujuan>
import fs from 'fs'; import { build } from 'esbuild';
const f = 'node_modules/fontkit/dist/browser-module.mjs', a = '        let glyph = this.glyphIterator.increment(sequenceIndex);\n        let idx = 0;', b = '        if (sequenceIndex < 0) sequence = Array.from(sequence).reverse();\n' + a;
let s = fs.readFileSync(f, 'utf8'); if (!s.includes(b)) { if (s.split(a).length !== 2) throw new Error('bagian yang diperbaiki tidak ditemukan'); fs.writeFileSync(f, s.replace(a, b)); }
await build({ stdin: { contents: "import * as fontkit from 'fontkit'; window.AlatkuFontkit = fontkit;", resolveDir: process.cwd() }, bundle: true, minify: true, format: 'iife', platform: 'browser', target: 'es2019', legalComments: 'none', banner: { js: '/* fontkit 2.0.4, lisensi MIT, https://github.com/foliojs/fontkit */' }, outfile: process.argv[2] || 'fontkit.min.js' });

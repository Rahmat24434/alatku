// Menyusun data emoji. Sumber: nama dan kata kunci Indonesia dari Unicode CLDR (lisensi Unicode-3.0), urutan kelompok dari unicode-emoji-json (MIT), arti dan rangkaian ditulis sendiri.
// Jalankan: node _src/emoji/susun.cjs <folder node_modules>
const fs = require('fs'), path = require('path'), N = process.argv[2], KELUAR = path.join(__dirname, '../../assets/emoji-data.js');
const g = JSON.parse(fs.readFileSync(path.join(N, 'unicode-emoji-json/data-by-group.json'))), l = Array.isArray(g) ? g : Object.entries(g).map(([k, v]) => ({ name: k, emojis: v }));
const a = JSON.parse(fs.readFileSync(path.join(N, 'cldr-annotations-full/annotations/id/annotations.json'))).annotations.annotations, d = JSON.parse(fs.readFileSync(path.join(N, 'cldr-annotations-derived-full/annotationsDerived/id/annotations.json'))).annotationsDerived.annotations;
const NAMA = ['Wajah dan perasaan', 'Orang dan tangan', 'Hewan dan alam', 'Makanan dan minuman', 'Perjalanan dan tempat', 'Kegiatan', 'Benda', 'Simbol', 'Bendera'];
const ambil = (e) => { const k = e.replace(/\ufe0f/g, ''); return a[e] || a[k] || d[e] || d[k] || {}; };
const besar = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const o = l.map((x, i) => NAMA[i] + '\n' + x.emojis.map((e) => { const r = ambil(e.emoji); let n = (r.tts || [])[0] || '', k = r.default || []; if (/^keycap/.test(e.name)) { n = 'Tombol ' + e.name.replace('keycap ', ''); k = ['angka', 'nomor'].concat(k); } if (!n) n = e.name; n = besar(n.replace(/^bendera: /, 'bendera ')); return [e.emoji, n, [...new Set(k.concat(e.name.split(/[ ,:]+/)).map((z) => z.toLowerCase()))].filter((z) => z && !n.toLowerCase().split(' ').includes(z)).join(' '), (e.skin_tone_support ? 's' : '') + (+e.emoji_version >= 15 ? 'v' : '')].join('\t'); }).join('\n')).join('\n\n');
fs.writeFileSync(KELUAR, `/* Alatku: daftar emoji. Nama Indonesia dari Unicode CLDR. Dibuat oleh _src/emoji/susun.cjs */\n(function(w){w.Alatku=w.Alatku||{};w.Alatku.EMOJI=${JSON.stringify(o)};})(typeof window!=='undefined'?window:globalThis);\n`);
console.log(l.reduce((n, x) => n + x.emojis.length, 0), 'emoji', fs.statSync(KELUAR).size, 'byte');

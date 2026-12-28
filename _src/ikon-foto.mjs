// Membuat assets/foto-ikon.js: garis ikon Lucide (ISC) yang dipakai editor foto Fotoku, ditambah beberapa buatan sendiri.
import fs from 'node:fs';
const DIR = process.env.LUCIDE || '/home/claude/alat-libs/node_modules/lucide-static/icons/';
const L = 'x undo-2 redo-2 menu download minus plus layers sliders-horizontal contrast history brush eraser stamp bandage droplet sun-medium waves paint-bucket square-dashed lasso wand pipette hand zoom-in crop move type shapes repeat-2 chevron-right chevron-down check eye eye-off corner-left-down folder folder-open folder-plus lock grid-2x2 sparkle trash-2 sun chart-column spline aperture sparkles rainbow thermometer sun-dim scale camera sliders-vertical blend layers-2 circle-dot palette align-start-vertical align-center-vertical align-end-vertical align-start-horizontal align-center-horizontal align-end-horizontal rotate-ccw rotate-cw flip-horizontal-2 flip-vertical-2 maximize minimize italic underline case-upper scissors user-round focus wand-sparkles image image-plus copy file-image'.split(' ');
const o = {}; for (const n of L) { const s = fs.readFileSync(DIR + n + '.svg', 'utf8'); o[n] = s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>[\s\S]*$/, '').replace(/\s+/g, ' ').replace(/ ?\/> ?/g, '/>').trim(); }
o.gradasi = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M11 5v14M14.500 5v14M17.500 5v14" opacity=".75"/>';
o['circle-half'] = '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>';
o['square-m'] = '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="4" fill="currentColor"/>';
o.tanda = '<path d="M4 4h16v16H4z" fill="currentColor" stroke="none"/>';
fs.writeFileSync(new URL('../assets/foto-ikon.js', import.meta.url), '/* Fotoku: ikon garis dari Lucide (lisensi ISC), dibuat oleh _src/ikon-foto.mjs. */\nwindow.Alatku.FOTOKU.IKON = ' + JSON.stringify(o) + ';\n'); console.log(Object.keys(o).length, 'ikon');

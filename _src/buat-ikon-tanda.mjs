// Dijalankan manual: mengubah ikon Lucide (ISC) menjadi jalur untuk papan tanda dan label. node _src/buat-ikon-tanda.mjs
import fs from 'node:fs';
const DIR = '/home/claude/alat-libs/node_modules/lucide-static/icons/';
const N = 'cigarette car trash-2 door-closed door-open utensils cup-soda camera volume-2 volume-x smartphone footprints sparkles droplets baby accessibility moon-star shopping-cart banknote users arrow-right arrow-left arrow-up arrow-down lock lock-open zap dog cctv wifi fire-extinguisher siren map-pin package lightbulb-off lightbulb droplet bell phone book-open pencil id-card bike flame store clock log-in log-out hand-coins mic music hard-hat glass-water umbrella wine package-open truck shopping-bag bed-double shower-head toilet armchair key shield-alert construction flower-2 waves snowflake fan megaphone clipboard-check shirt cat gem video hand'.split(' ');
const a = (s, k) => { const m = new RegExp(`\\s${k}="([^"]*)"`).exec(s); return m ? +m[1] : 0; };
const jalur = (N) => { const o = {}; for (const n of N) {
  const s = fs.readFileSync(DIR + n + '.svg', 'utf8'), l = [];
  for (const m of s.matchAll(/<(path|circle|rect|line|polyline|polygon|ellipse)\s([^>]*?)\/?>/g)) {
    const t = m[1], z = ' ' + m[2];
    if (t === 'path') l.push(/\sd="([^"]+)"/.exec(z)[1]);
    else if (t === 'circle' || t === 'ellipse') { const x = a(z, 'cx'), y = a(z, 'cy'), rx = t === 'circle' ? a(z, 'r') : a(z, 'rx'), ry = t === 'circle' ? rx : a(z, 'ry'); l.push(`M${x - rx} ${y}A${rx} ${ry} 0 1 0 ${x + rx} ${y}A${rx} ${ry} 0 1 0 ${x - rx} ${y}Z`); }
    else if (t === 'rect') { const x = a(z, 'x'), y = a(z, 'y'), w = a(z, 'width'), h = a(z, 'height'), r = Math.min(a(z, 'rx') || a(z, 'ry'), w / 2, h / 2); l.push(r ? `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`); }
    else if (t === 'line') l.push(`M${a(z, 'x1')} ${a(z, 'y1')}L${a(z, 'x2')} ${a(z, 'y2')}`);
    else { const p = /\spoints="([^"]+)"/.exec(z)[1].trim().split(/[\s,]+/).map(Number); let d = ''; for (let i = 0; i < p.length; i += 2) d += (i ? 'L' : 'M') + p[i] + ' ' + p[i + 1]; l.push(d + (t === 'polygon' ? 'Z' : '')); }
  }
  o[n] = l;
} return o; };
const o = jalur(N), o2 = jalur('church school hospital fuel store shopping-cart landmark house building-2 trees utensils coffee bus train-front plane ship square-parking volleyball pill shield wrench graduation-cap bed-double mail bridge tree-palm factory warehouse waves'.split(' '));
fs.writeFileSync(new URL('../assets/ikon-denah.js', import.meta.url), '/* Alatku: ikon garis untuk denah lokasi. Dari Lucide, lisensi ISC. */\nwindow.Alatku.IKT = Object.assign(window.Alatku.IKT || {}, ' + JSON.stringify(o2) + ');\n');
fs.writeFileSync(new URL('../assets/ikon-tanda.js', import.meta.url), '/* Alatku: ikon garis untuk papan tanda dan label. Dari Lucide, lisensi ISC. */\nwindow.Alatku.IKT = ' + JSON.stringify(o) + ';\n');
console.log(Object.keys(o).length + ' ikon');

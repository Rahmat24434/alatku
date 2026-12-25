// Membuat gambar kecil contoh efek untuk halaman Efek Foto dan Efek Video: contoh/ef/<gambar>-<efek>.webp, serta daftarnya di _src/contoh-efek.json.
// Pakai: cd _src && env -u HTTPS_PROXY -u https_proxy node contoh-efek.cjs
const { chromium } = require('/opt/npm-tools/node_modules/playwright'), fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'contoh', 'ef'), W = 144, H = 192; fs.mkdirSync(OUT, { recursive: true });
// [gambar, nama efek atau filter, detik yang diambil]
const DAFTAR = {
  foto: [['kucing', 'Kartun', 1], ['kota', 'Tepi neon', 1], ['bunga', 'Lukisan minyak', 1], ['konser', 'Glitch', 1.1], ['gunung', 'Salju', 3], ['kopi', 'Sketsa pensil', 1], ['pantai', 'Pop art', 1], ['nikah', 'Penuh cinta', 2], ['keluarga', 'Foto instan', 1], ['masjid', 'Lentera Ramadan', 2]],
  video: [['konser', 'RGB geser', 1.3], ['pantai', 'VHS', 1.2], ['kota', 'Hujan', 2], ['anak', 'Konfeti', 2], ['kopi', 'Layar tiga', 1], ['nikah', 'Cahaya bocor', 2.2], ['kucing', 'Game 8-bit', 1], ['masjid', 'Kembang api', 2.4], ['sawah', 'Film tua', 1.4], ['gunung', 'Badai salju', 2]],
};
const TIPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPE[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); const port = srv.address().port, b = await chromium.launch({ args: ['--no-proxy-server', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
  p.on('pageerror', (e) => console.log('GALAT HALAMAN', e.message)); await p.route('**/*', (r) => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort())); await p.goto(`http://127.0.0.1:${port}/edit-video.html`);
  await p.evaluate(async () => { const A = window.Alatku; await A.skrip(['media.js']); await A.skrip(A.SKRIP_VIDEO); });
  const hasil = {}; let besar = 0;
  for (const [k, l] of Object.entries(DAFTAR)) { hasil[k] = []; for (const [f, n, t] of l) {
    const r = await p.evaluate(async ({ f, n, t, W, H }) => {
      const A = window.Alatku, V = A.video, id = Object.keys(V.LAYAR).filter((x) => V.LAYAR[x].n === n)[0]; if (!id) return { galat: 'efek tidak ada: ' + n };
      const m = await V.muat(new File([await (await fetch('contoh/' + f + '.webp')).blob()], f + '.webp', { type: 'image/webp' })), P = V.baru({ w: 720, h: 960 }), G = {}; G[m.id] = m;
      P.klip = [{ id: 'k', m: m.id, jenis: 'foto', a: 0, b: 6, cepat: 1, muat: 'penuh' }]; P.lapis = [{ id: 'e', j: 'efek', id2: id, kuat: 0.9, t0: 0, t1: 6, bpm: 120 }];
      const x = await V.bingkai(P, G, t, 720, 960), c = A.canvas(W, H), y = c.getContext('2d'); y.imageSmoothingQuality = 'high'; let s = x; if (720 / W > 2.2) { s = A.canvas(W * 2, H * 2); const z = s.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(x, 0, 0, W * 2, H * 2); } y.drawImage(s, 0, 0, W, H);
      return { id, g: c.toDataURL('image/webp', 0.86) }; }, { f, n, t, W, H });
    if (r.galat) throw new Error(r.galat); const nama = f + '-' + r.id, isi = Buffer.from(r.g.split(',')[1], 'base64'); fs.writeFileSync(path.join(OUT, nama + '.webp'), isi); besar += isi.length; hasil[k].push({ f, id: r.id, n }); console.log(k, nama, isi.length);
  } }
  fs.writeFileSync(path.join(__dirname, 'contoh-efek.json'), JSON.stringify(hasil, null, 1) + '\n'); console.log('jumlah', Math.round(besar / 1024) + ' KB'); await b.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });

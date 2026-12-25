// Menyusun assets/ikon-desain.js dari paket lucide-static (ISC): tiap ikon jadi satu jalur, siap digambar di kanvas. node _src/ikon-desain.mjs
import fs from 'node:fs';
const L = process.env.LUCIDE || '/home/claude/alat-libs/node_modules/lucide-static';
const K = {
  'Kontak': 'phone:Telepon|smartphone:HP|mail:Email surat|map-pin:Lokasi alamat|globe:Situs web internet|at-sign:Akun medsos at|message-circle:Chat pesan WA|send:Kirim|link:Tautan|qr-code:QR|share-2:Bagikan|user:Orang|user-round:Orang bulat|users:Banyak orang',
  'Waktu dan acara': 'clock:Jam waktu|calendar:Kalender|calendar-days:Tanggal jadwal|ticket:Tiket|megaphone:Toa pengumuman|bell:Lonceng|party-popper:Pesta|cake:Kue ulang tahun|gift:Kado hadiah|flag:Bendera|newspaper:Koran berita|mic:Mikrofon|music:Musik|headphones:Headphone|camera:Kamera|video:Video|play:Putar',
  'Belanja dan usaha': 'shopping-cart:Keranjang belanja|shopping-bag:Tas belanja|tag:Label harga|percent:Persen diskon|truck:Truk kirim|package:Paket|credit-card:Kartu bayar|wallet:Dompet|banknote:Uang|store:Toko warung|briefcase:Koper kerja lowongan|chart-column:Grafik batang|chart-pie:Grafik lingkaran|trending-up:Naik tumbuh|handshake:Salaman kerja sama|scale:Timbangan hukum',
  'Makanan': 'utensils:Sendok garpu makan|utensils-crossed:Makan|coffee:Kopi|pizza:Pizza|soup:Sup bakso|ice-cream-cone:Es krim|cookie:Kue kering|wheat:Gandum padi',
  'Tanda': 'check:Centang|circle-check:Centang bulat|badge-check:Terverifikasi|x:Silang|circle-x:Silang bulat|plus:Tambah|minus:Kurang|info:Info|circle-help:Tanya|triangle-alert:Peringatan awas|star:Bintang|heart:Hati suka|thumbs-up:Jempol|quote:Kutipan|hash:Tagar|sparkles:Kilau|zap:Petir kilat|flame:Api|lightbulb:Lampu ide|target:Sasaran|rocket:Roket|shield-check:Aman|lock:Gembok|key:Kunci|search:Cari|settings:Pengaturan|repeat:Ulang|download:Unduh|upload:Unggah|recycle:Daur ulang',
  'Panah': 'arrow-right:Panah kanan|arrow-left:Panah kiri|arrow-up:Panah atas|arrow-down:Panah bawah|chevron-right:Siku kanan|circle-arrow-right:Panah bulat|move-right:Panah panjang|external-link:Buka',
  'Tempat dan bangunan': 'home:Rumah|house:Rumah 2|building:Gedung|building-2:Kantor|school:Sekolah|landmark:Kantor pemerintah|church:Gereja|moon-star:Bulan bintang masjid|hospital:Rumah sakit|bed:Kasur hotel|bath:Mandi|sofa:Sofa|lamp:Lampu|map:Peta|compass:Kompas',
  'Pendidikan dan kerja': 'graduation-cap:Toga wisuda|book-open:Buku|pencil:Pensil|file-text:Dokumen|folder:Folder|laptop:Laptop|monitor:Komputer|printer:Printer|wifi:Wifi|battery-charging:Baterai|gavel:Palu sidang|trophy:Piala juara|medal:Medali|award:Penghargaan|crown:Mahkota|gem:Permata',
  'Kendaraan dan jalan': 'car:Mobil|bike:Sepeda|bus:Bus|train-front:Kereta|plane:Pesawat|ship:Kapal|fuel:Bensin|wrench:Kunci pas bengkel|hammer:Palu|scissors:Gunting salon',
  'Alam dan hewan': 'leaf:Daun|sprout:Tunas|flower-2:Bunga|sun:Matahari|cloud-rain:Hujan|umbrella:Payung|mountain:Gunung|tree-palm:Kelapa|waves:Ombak|droplet:Tetes air|fish:Ikan|bird:Burung|cat:Kucing|dog:Anjing|paw-print:Jejak kaki',
  'Kesehatan dan olahraga': 'heart-pulse:Detak jantung|activity:Denyut|stethoscope:Stetoskop dokter|pill:Obat|syringe:Suntik vaksin|dumbbell:Barbel gym|volleyball:Bola voli|hand:Tangan|hand-heart:Peduli donasi|smile:Senyum|baby:Bayi|shirt:Baju|watch:Jam tangan|glasses:Kacamata',
};
const n = (v) => String(Math.round(v * 100) / 100);
const lingkar = (cx, cy, rx, ry) => `M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(rx * 2)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-rx * 2)} 0`;
function jalur(svg) {
  let d = '';
  for (const m of svg.matchAll(/<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*)>/g)) {
    const a = Object.fromEntries([...m[2].matchAll(/([\w-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]])), f = (k, b = 0) => (a[k] == null ? b : parseFloat(a[k]));
    if (m[1] === 'path') d += a.d.replace(/^m\s*(-?[\d.]+)[\s,]*(-?(?:\d+\.?\d*|\.\d+))\s*(?=[-\d.])/, 'M$1 $2l').replace(/^m/, 'M'); // moveto relatif di awal: garis sesudahnya tetap relatif
    else if (m[1] === 'circle') d += lingkar(f('cx'), f('cy'), f('r'), f('r'));
    else if (m[1] === 'ellipse') d += lingkar(f('cx'), f('cy'), f('rx'), f('ry'));
    else if (m[1] === 'line') d += `M${f('x1')} ${f('y1')}L${f('x2')} ${f('y2')}`;
    else if (m[1] === 'rect') { const x = f('x'), y = f('y'), w = f('width'), h = f('height'), r = Math.min(f('rx', f('ry')), w / 2, h / 2); d += r ? `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${n(h - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${r}h${n(2 * r - w)}a${r} ${r} 0 0 1 ${-r} ${-r}v${n(2 * r - h)}a${r} ${r} 0 0 1 ${r} ${-r}z` : `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`; }
    else { const p = a.points.trim().split(/[\s,]+/); let t = ''; for (let i = 0; i < p.length; i += 2) t += (i ? 'L' : 'M') + p[i] + ' ' + p[i + 1]; d += t + (m[1] === 'polygon' ? 'z' : ''); }
  }
  return d;
}
const out = {}; let j = 0;
for (const [k, l] of Object.entries(K)) { out[k] = l.split('|').map((x) => { const [id, nama] = x.split(':'); j++; return [id, nama, jalur(fs.readFileSync(`${L}/icons/${id}.svg`, 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, ''))]; }); }
fs.writeFileSync(new URL('../assets/ikon-desain.js', import.meta.url), '/* Alatku: ikon untuk studio desain (Lucide, lisensi ISC). Dibuat oleh _src/ikon-desain.mjs */\n(function () { window.Alatku.IKON = ' + JSON.stringify(out) + '; })();\n');
console.log(j + ' ikon');

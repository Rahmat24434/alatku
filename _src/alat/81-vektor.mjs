// Gambar ke vektor, dan SVG ke PDF, EPS, DXF.
import { DROP, fGeser, fSeg, CEK, LARI, AKSI } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}', MALAS = ['jejak-kerja.js', 'jejak.wasm', 'vektor.js', 'fontkit.js', 'svg-baca.js', 'pdf-lib.min.js'];
const PRIV = ['Apakah gambarku diunggah?', 'Tidak. Penjejakannya berjalan di browser perangkatmu sendiri, jadi logo klien atau gambar rahasia tetap di komputermu.'];
const U = (v, isi) => `<div data-untuk="${v}">${isi}</div>`;

export default [
  {
    id: 'gambar-ke-svg', cat: 'img', ikon: 'pen-tool', name: 'Gambar ke Vektor (SVG)', short: 'Logo JPG atau PNG yang pecah jadi vektor yang tajam dibesarkan.', kata: 'jpg ke svg png ke svg ubah gambar jadi vektor online gratis convert png to svg image to vector vectorizer trace logo jpg ke cdr jpg ke ai jpg ke eps jpg ke dxf logo pecah jadi hd vektor untuk sablon stiker cutting bordir laser',
    title: 'JPG dan PNG ke SVG: Ubah Gambar Jadi Vektor Gratis', desc: 'Ubah logo, tulisan, tanda tangan, dan gambar jadi vektor SVG yang tidak pecah dibesarkan. Bisa ganti warna, buang latar, unduh PDF, EPS, DXF. Tanpa daftar.',
    js: ['foto.js', 'jejak.js', 't-jejak.js'], malas: MALAS,
    panel: `${DROP('gambar-ke-svg', { judul: 'Pilih gambar', ket: 'JPG, PNG, WebP, atau HEIC. Bisa juga ditempel dengan Ctrl+V' })}
<div data-kerja hidden><div class="opts">${fSeg('cara', 'Jenis gambar', [['datar', 'Logo dan gambar datar'], ['bw', 'Hitam putih'], ['foto', 'Foto'], ['piksel', 'Piksel']], 'datar')}</div>
<div class="banding jj-banding"><img data-lihat alt="Hasil vektor"><canvas class="b-atas" data-asli aria-hidden="true"></canvas><i data-batas></i><span class="jj-kiri">Asli</span><span class="jj-kanan">Vektor</span><input type="range" min="0" max="100" value="50" step="0.5" data-geser aria-label="Geser untuk membandingkan gambar asli dan hasilnya"></div>
<p class="hint" data-info aria-live="polite"></p>
<div class="field"><span class="label">Warna. Klik kotaknya untuk mengganti</span><div class="jj-palet" data-palet></div></div>
<div class="opts">${U('datar foto piksel', fGeser('gambar-ke-svg', 'warna', 'Jumlah warna', 1, 48, 1))}${U('bw', fGeser('gambar-ke-svg', 'ambang', 'Batas hitam dan putih', 0, 250, 0, 5))}${U('datar bw foto', fGeser('gambar-ke-svg', 'bintik', 'Buang bintik', 0, 10, 2, 0.5))}${U('datar bw foto', fGeser('gambar-ke-svg', 'halus', 'Kehalusan garis', 0, 10, 4, 0.5))}</div>
<div class="opts">${U('datar bw piksel', CEK('gambar-ke-svg', 'latar', 'Buang latar'))}${U('bw', CEK('gambar-ke-svg', 'balik', 'Balik hitam dan putih'))}${U('datar foto piksel', CEK('gambar-ke-svg', 'potong', 'Bentuk tidak bertumpuk, untuk mesin potong'))}</div></div>
${LARI('Unduh SVG')}<div data-kerja2>${AKSI([['pdf', 'PDF'], ['eps', 'EPS'], ['dxf', 'DXF'], ['png', 'PNG 4000 px'], ['salin', 'Salin kode SVG'], ['desain', 'Buka di Desainku']])}</div>${P}`,
    isi: `<h2>Pilih format untuk apa</h2>${tbl(['Format', 'Cocok untuk'], [['SVG', 'CorelDRAW, Illustrator, Inkscape, Canva, situs web, dan mesin potong stiker'], ['PDF', 'percetakan, spanduk, dan dikirim lewat WhatsApp'], ['EPS', 'percetakan dan bordir yang memakai program lama'], ['DXF', 'mesin laser, CNC, dan AutoCAD. Isinya garis luar tanpa warna isian'], ['PNG 4000 px', 'dipakai lagi sebagai gambar biasa, tetapi jauh lebih tajam']])}<h2>Supaya hasilnya bersih</h2><ul><li>Pakai gambar terbesar yang ada. Logo 500 piksel hasilnya jauh lebih rapi daripada 100 piksel.</li><li>Tulisan kecil ikut dijejak, tetapi di bawah 10 piksel bentuk hurufnya mulai rusak. Lebih baik ketik ulang.</li><li>Potong dulu bagian yang tidak perlu lewat <a href="crop-foto.html">Potong Foto</a>.</li><li>Tanda tangan, stempel, dan sketsa pensil paling bagus dengan pilihan <strong>Hitam putih</strong>.</li><li>Kalau muncul warna yang mirip, turunkan <strong>Jumlah warna</strong> sampai pas.</li></ul>`,
    how: ['Pilih gambarnya. Hasilnya langsung muncul di sebelah kanan garis.', 'Jenis gambarnya dipilihkan sendiri dan bisa diganti. Geser garis pembanding untuk memeriksa pinggirannya.', 'Ganti atau buang warna yang tidak perlu. Centang <strong>Buang latar</strong> untuk logo berlatar putih.', 'Klik <strong>Unduh SVG</strong>, atau pilih format lain di bawahnya.'],
    faq: [['Apa bedanya dengan mengganti nama .jpg jadi .svg?', 'Mengganti nama tidak mengubah isinya, gambarnya tetap pecah. Di sini pinggiran tiap warna dijejak ulang: sisi yang lurus tetap lurus, sudutnya tajam, dan lingkarannya bulat. Hasilnya bisa dibesarkan sampai ukuran baliho.'], ['Bisa untuk foto orang?', 'Bisa, hasilnya seperti lukisan poster dengan beberapa puluh warna. Foto memang tidak cocok jadi vektor kalau yang dicari kemiripan persis. Untuk memperjelas foto, pakai <a href="perjelas-foto.html">Perjelas Foto</a>.'], ['Percetakan minta file CDR', 'Kirim SVG, EPS, atau PDF. CorelDRAW bisa membuka ketiganya dan menyimpannya lagi sebagai CDR. Tidak ada alat online yang bisa membuat CDR asli.'], ['Tulisannya bisa diedit?', 'Tulisan ikut menjadi bentuk, jadi tidak bisa diketik ulang. Kalau hurufnya diketahui, ketik ulang saja di <a href="desainku.html">Desainku</a> di atas logonya.'], PRIV],
    terkait: ['svg-ke-pdf', 'svg-ke-png', 'hapus-background', 'buat-logo', 'desainku', 'perjelas-foto', 'gambar-ke-ico'],
  },
  {
    id: 'svg-ke-pdf', cat: 'img', ikon: 'vector-square', name: 'SVG ke PDF, EPS, DXF', short: 'Berkas vektor untuk percetakan, bordir, dan mesin laser.', kata: 'svg ke pdf svg ke eps svg ke dxf convert svg to pdf online svg to dxf laser cutting cnc svg to eps bordir autocad gabung svg jadi satu pdf',
    title: 'SVG ke PDF, EPS, dan DXF Online Gratis, Tetap Vektor', desc: 'Ubah SVG jadi PDF, EPS, atau DXF tanpa berubah jadi gambar pecah. Banyak berkas sekaligus, bisa digabung jadi satu PDF. Berkasnya tidak diunggah.',
    js: ['t-jejak.js'], malas: MALAS,
    panel: `${DROP('svg-ke-pdf', { judul: 'Pilih berkas SVG (bisa banyak)', ket: 'berakhiran .svg, bisa juga diseret ke sini', accept: '.svg,image/svg+xml', banyak: true })}
<details class="kartu-panel"><summary>Atau tempel kode SVG</summary><textarea id="svg-ke-pdf--kode" rows="5" class="mono" spellcheck="false" placeholder="&lt;svg ...&gt;" aria-label="Kode SVG"></textarea><div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-pakai disabled>Pakai kode ini</button></div></details>
<div data-kerja hidden><div class="jj-daftar papan-catur" data-daftar-svg></div>
<div class="opts">${fSeg('fmt', 'Ubah ke', [['pdf', 'PDF'], ['eps', 'EPS'], ['dxf', 'DXF']], 'pdf')}</div>${CEK('svg-ke-pdf', 'satu', 'Gabungkan jadi satu PDF, satu gambar per halaman', true)}</div>
${LARI('Ubah sekarang')}${P}`,
    how: ['Pilih satu atau banyak berkas SVG, atau tempel kodenya.', 'Pilih PDF untuk percetakan, EPS untuk program lama, atau DXF untuk mesin laser dan CNC.', 'Klik <strong>Ubah sekarang</strong>.'],
    faq: [['Hasilnya tetap vektor?', 'Tetap, selama isinya bentuk, garis, warna polos, dan gradasi biasa. Kalau ada foto, tulisan, topeng, atau efek kabur, halaman PDF-nya berisi gambar beresolusi tinggi dan kamu diberi tahu.'], ['Tulisannya berubah huruf', 'SVG itu memakai huruf yang tidak ada di perangkatmu. Di aplikasi desainnya, ubah tulisan menjadi garis luar (convert to curves), lalu simpan ulang.'], ['Garis di DXF kenapa berupa banyak titik?', 'Lengkungnya dipecah jadi ruas pendek supaya terbaca semua mesin, termasuk yang hanya mengenal DXF lama. Jaraknya rapat, jadi potongannya tetap halus.'], ['Mau jadi PNG atau JPG?', 'Pakai <a href="svg-ke-png.html">SVG ke PNG</a>.'], ['Apakah aman?', 'Skrip di dalam SVG tidak dijalankan, dan berkasnya tidak dikirim ke mana pun.']],
    terkait: ['gambar-ke-svg', 'svg-ke-png', 'gabung-pdf', 'desainku', 'buat-logo'],
  },
];

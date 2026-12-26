// Teks AI (Markdown) ke Word, teks bersih, WhatsApp, dan Excel (assets/t-markdown.js).
import { LU, e } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const CONTOH = `## Ringkasan Penjualan Desember

Omzet bulan ini **naik 12%** dibanding bulan lalu.

1. **Produk terlaris**
   - Kopi susu
   - Roti bakar
2. Pelanggan baru: *120 orang*

| Produk | Terjual | Omzet |
|:--|--:|--:|
| Kopi susu | 350 | Rp7.000.000 |
| Roti bakar | 210 | Rp4.200.000 |

Pertumbuhan dihitung dengan rumus:

$$g = \\frac{P_2 - P_1}{P_1} \\times 100\\%$$`;
export default [
  {
    id: 'markdown-ke-word', cat: 'doc', ikon: 'sparkles', name: 'Teks AI ke Word', short: 'Rapikan jawaban ChatGPT dan Gemini jadi Word, lengkap tabel dan rumus.', kata: 'chatgpt ke word gemini ke word markdown ke word menghilangkan tanda bintang chatgpt hapus tanda bintang dan pagar copy rumus chatgpt ke word latex ke word equation tabel chatgpt ke excel md ke docx converter rapikan teks ai claude copilot deepseek',
    title: 'ChatGPT ke Word: Hapus Tanda Bintang, Rapikan Tabel dan Rumus', desc: 'Tempel jawaban ChatGPT, Gemini, atau AI lain, lalu unduh jadi Word yang rapi: judul, daftar, tabel, dan rumus LaTeX yang bisa diedit. Tanda ** dan ## hilang. Gratis.',
    js: ['t-markdown.js'], malas: ['docx-tulis.js', 'xlsx-tulis.js'], tool: 'markdown-ke-word',
    panel: `<div class="field"><label class="label" for="mdk-t">Tempel teksnya di sini</label><textarea id="mdk-t" data-masuk rows="9" spellcheck="false" placeholder="## Judul&#10;Teks dengan **huruf tebal**, tabel, atau rumus dari ChatGPT, Gemini, dan lainnya"></textarea></div><pre hidden data-contoh-teks>${e(CONTOH)}</pre>
<div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-contoh>Coba dengan contoh</button><button type="button" class="btn btn-ghost btn-sm" data-kosongkan>Kosongkan</button></div>
<div class="checks"><label class="check"><input type="checkbox" data-o="emoji" checked> Hapus emoji</label><label class="check"><input type="checkbox" data-o="pisah" checked> Ganti tanda pisah panjang (—) dengan koma</label><label class="check"><input type="checkbox" data-o="judul"> Baris yang seluruhnya tebal jadi judul</label></div>
<details class="mdk-atur"><summary>Atur dokumen Word</summary><div class="opts"><div class="field"><label class="label" for="mdk-h">Huruf</label><select id="mdk-h" data-o="huruf"><option>Calibri</option><option>Times New Roman</option><option>Arial</option><option>Cambria</option></select></div><div class="field"><label class="label" for="mdk-u">Ukuran</label><select id="mdk-u" data-o="ukuran"><option>10</option><option selected>11</option><option>12</option></select></div><div class="field"><label class="label" for="mdk-s">Jarak baris</label><select id="mdk-s" data-o="spasi"><option value="1">1</option><option value="1.15" selected>1,15</option><option value="1.5">1,5</option><option value="2">2</option></select></div><div class="field"><label class="label" for="mdk-k">Kertas</label><select id="mdk-k" data-o="kertas"><option value="a4">A4</option><option value="f4">F4</option><option value="letter">Letter</option></select></div></div><label class="check"><input type="checkbox" data-o="rata"> Rata kiri dan kanan</label></details>
<div class="actions"><button type="button" class="btn btn-primary" data-word>${LU('download')}Unduh Word</button><button type="button" class="btn btn-ghost" data-kaya>Salin untuk Word</button><button type="button" class="btn btn-ghost" data-bersih>Salin teks bersih</button><button type="button" class="btn btn-ghost" data-wa>Salin untuk WhatsApp</button><button type="button" class="btn btn-ghost" data-excel hidden>Tabel ke Excel</button></div>{{PESAN}}
<p class="hint" data-info aria-live="polite"></p><div class="mdk-lihat" data-lihat></div>`,
    isi: `<h2>Kenapa teks dari AI penuh tanda bintang?</h2><p>ChatGPT, Gemini, dan sejenisnya menulis dalam format Markdown. Tandanya baru berubah jadi huruf tebal atau judul kalau dibuka di aplikasi yang mengerti format itu. Word dan WhatsApp tidak, jadi tandanya ikut terlihat.</p>${tbl(['Yang tertulis', 'Seharusnya', 'Di Word jadi'], [['<code>**tebal**</code>', '<strong>tebal</strong>', 'Huruf tebal'], ['<code>## Judul</code>', '<strong>Judul</strong>', 'Heading 2, bisa dibuat daftar isi otomatis'], ['<code>- butir</code>', '• butir', 'Daftar berbutir'], ['<code>| a | b |</code>', 'Tabel', 'Tabel Word yang bisa diedit'], ['<code>$x^2$</code>', 'x²', 'Rumus Word (Equation)']])}<h2>Cara menyalin supaya tabel dan rumusnya ikut</h2><ol><li>Di ChatGPT atau Gemini, pakai tombol <strong>Salin</strong> di bawah jawabannya, bukan memblok teks satu per satu.</li><li>Tempel di kotak di atas. Memblok lalu menyalin juga bisa, tabel dan rumusnya tetap dikenali di laptop.</li><li>Periksa pratinjaunya sebelum mengunduh.</li></ol><h2>Sebelum dikumpulkan</h2><p>Baca ulang isinya. AI bisa keliru soal angka, kutipan, dan daftar pustaka, dan banyak sekolah atau kantor punya aturan tentang pemakaiannya.</p>`,
    how: ['Tempel jawaban AI ke kotak teks.', 'Pilih yang ingin dirapikan, lalu lihat pratinjaunya.', 'Unduh Word, atau salin untuk Word, WhatsApp, atau teks polos.'],
    faq: [['Apakah rumusnya bisa diedit di Word?', 'Bisa. Rumus LaTeX diubah menjadi Equation asli Word, bukan gambar.'], ['Apakah teks saya dikirim ke server?', 'Tidak. Semuanya diproses di browser ini.'], ['Bisa untuk file .md?', 'Bisa. Buka file-nya, salin seluruh isinya, lalu tempel di sini.'], ['Apakah ini mengubah kalimat supaya tidak terdeteksi AI?', 'Tidak. Yang dirapikan hanya formatnya, kalimatnya tetap sama.']],
    terkait: ['alat-teks', 'cek-ejaan', 'daftar-isi-word', 'nomor-halaman-word', 'hitung-kata', 'word-ke-pdf'],
  },
];

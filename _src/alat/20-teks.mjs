// Halaman alat teks. Contoh hasilnya dihitung dari skrip yang sama dengan yang dipakai di browser.
import fs from 'node:fs';
import vm from 'node:vm';
import { tbl } from './10-uang.mjs';
const c = { console }; c.globalThis = c; vm.createContext(c);
for (const f of ['t-huruf.js', 't-aksara.js']) vm.runInContext(fs.readFileSync(new URL('../../assets/' + f, import.meta.url), 'utf8'), c);
const A = c.Alatku;
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ug = (nama, teks, ket) => `<li class="ug-baris"><div><span class="ug-nama">${e(nama)}</span><span class="ug-teks">${e(teks)}</span>${ket ? `<small>${ket}</small>` : ''}</div><button type="button" class="btn btn-ghost btn-sm" data-salin aria-label="Salin gaya ${e(nama)}">Salin</button></li>`;
const area = (id, label, isi, ph, attr = 'data-isi', rows = 3) => `<div class="field"><label class="label" for="${id}">${label}</label><textarea id="${id}" ${attr} rows="${rows}" placeholder="${e(ph)}">${e(isi)}</textarea></div>`;
const seg = (nama, label, o, v) => `<div class="field"><span class="label" id="sg-${nama}">${label}</span><div class="seg" role="group" aria-labelledby="sg-${nama}" data-seg="${nama}">${o.map(([k, t]) => `<button type="button" data-v="${k}" aria-pressed="${k === v}">${t}</button>`).join('')}</div></div>`;
export { area, seg, e };

const nama0 = 'Radit';
const contohNama = []; for (let i = 0; contohNama.length < 12; i++) { const h = A.POLA[i].replace('%s', A.gayaNama[(i * 3) % A.gayaNama.length](nama0)); if (Array.from(h).length <= 12) contohNama.push([h, Array.from(h).length]); }
const OP = [['Telkomsel', '811 812 813 821 822 823 851 852 853', 'simPATI, by.U, Halo'], ['Indosat', '814 815 816 855 856 857 858', 'IM3'], ['XL', '817 818 819 859 877 878', 'XL Prabayar, XL Prioritas'], ['Axis', '831 832 833 838', 'Axis'], ['Tri (3)', '895 896 897 898 899', '3'], ['Smartfren', '881 882 883 884 885 886 887 888 889', 'Smartfren']];
const ARAB = [['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '٠'], ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د'], ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط', 'ذ'], ['ئ', 'ء', 'ؤ', 'ر', 'لا', 'ى', 'ة', 'و', 'ز', 'ظ', 'أ', 'إ', 'آ']];
const HARAKAT = [['\u064e', 'fathah'], ['\u0650', 'kasrah'], ['\u064f', 'dammah'], ['\u064b', 'fathatain'], ['\u064d', 'kasratain'], ['\u064c', 'dammatain'], ['\u0652', 'sukun'], ['\u0651', 'tasydid'], ['\u0670', 'alif kecil']];
const tb = (k, l, ket) => `<button type="button" data-k="${e(k)}"${ket ? ` title="${ket}" aria-label="${ket}"` : ''}>${l || k}</button>`;
const FRASA = [['بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ', 'Bismillah'], ['السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ', 'Assalamualaikum'], ['اَلْحَمْدُ لِلّٰهِ', 'Alhamdulillah'], ['سُبْحَانَ اللهِ', 'Subhanallah'], ['إِنْ شَاءَ اللهُ', 'Insya Allah'], ['مَا شَاءَ اللهُ', 'Masya Allah'], ['جَزَاكَ اللهُ خَيْرًا', 'Jazakallah khairan'], ['ﷺ', 'Shallallahu alaihi wasallam']];

export default [
  {
    id: 'huruf-aesthetic', cat: 'txt', ikon: 'wand-sparkles', name: 'Tulisan Aesthetic', short: '34 gaya huruf unik untuk bio IG, status WA, dan TikTok.', kata: 'huruf keren font unik bio instagram ig wa tiktok copy paste gaya tulisan sambung tebal miring',
    title: 'Tulisan Aesthetic: 34 Gaya Huruf Unik, Tinggal Salin', desc: 'Ubah tulisan biasa jadi huruf aesthetic: tebal, sambung, gotik, bulat, coret, dan lainnya. Salin untuk bio Instagram, WhatsApp, TikTok, dan game.',
    js: ['t-huruf.js'],
    panel: `${area('ha-isi', 'Tulis teksmu', '', 'Ketik di sini, misalnya: aku cinta kamu')}
<ul class="ug-daftar" data-daftar aria-label="Hasil">${A.GAYA.map((g) => ug(g[0], g[1]('Tulisan Aesthetic'))).join('')}</ul>`,
    how: ['Ketik teksnya di kotak paling atas.', 'Pilih gaya yang kamu suka, lalu klik <strong>Salin</strong>.', 'Tempel di bio, status, nama game, atau chat.'],
    faq: [['Kenapa hurufnya berubah jadi kotak di HP temanku?', 'Gaya ini memakai karakter Unicode khusus. HP lama kadang belum punya bentuknya. Kalau itu terjadi, pilih gaya lain seperti Kapital kecil atau Bulat.'], ['Bisa dipakai di Instagram dan WhatsApp?', 'Bisa. Yang disalin adalah teks biasa, bukan gambar, jadi bisa ditempel di mana saja yang menerima teks.'], ['Boleh dipakai di dokumen resmi?', 'Sebaiknya jangan. Pembaca layar untuk tunanetra sulit membaca huruf seperti ini, dan pencarian kata tidak menemukannya.']],
    terkait: ['nama-ff-keren', 'simbol-copy-paste', 'tulisan-terbalik', 'huruf-kosong'],
  },
  {
    id: 'nama-ff-keren', cat: 'txt', ikon: 'swords', name: 'Nama FF & ML Keren', short: 'Buat nama game keren dengan simbol dan huruf unik.', kata: 'nama free fire mobile legends nick game keren simbol nickname guild squad',
    title: 'Nama FF Keren: Pembuat Nickname Free Fire dan ML', desc: 'Buat nama FF dan ML keren dari namamu sendiri dengan simbol dan huruf unik. Bisa dibatasi 12 karakter supaya muat di Free Fire.',
    js: ['t-huruf.js'],
    panel: `<div class="field"><label class="label" for="ff-isi">Nama atau julukan</label><input type="text" id="ff-isi" data-isi maxlength="20" placeholder="Misalnya: Radit" autocomplete="off"></div>
<div class="actions"><label class="check"><input type="checkbox" data-pendek checked> Paling banyak 12 karakter (batas Free Fire)</label><button type="button" class="btn btn-ghost btn-sm" data-acak>Acak gaya lain</button></div>
<ul class="ug-daftar" data-daftar aria-label="Hasil">${contohNama.map((x, i) => ug('Gaya ' + (i + 1), x[0], x[1] + ' karakter')).join('')}</ul>`,
    how: ['Tulis nama atau julukanmu. Makin pendek makin banyak hiasan yang muat.', 'Klik <strong>Acak gaya lain</strong> sampai ketemu yang cocok.', 'Klik <strong>Salin</strong>, lalu tempel di kolom ganti nama di dalam game.'],
    faq: [['Kenapa namanya ditolak game?', 'Penyebabnya biasanya sudah dipakai pemain lain, lewat batas karakter, atau simbolnya tidak diizinkan. Coba gaya lain atau ganti satu huruf.'], ['Berapa batas karakter nama di Free Fire?', 'Dua belas karakter, termasuk simbol dan spasi. Biarkan pilihannya tercentang supaya semua hasil muat.'], ['Bagaimana membuat nama kosong?', 'Pakai <a href="huruf-kosong.html">huruf kosong</a>. Game sering membatasi cara ini, jadi belum tentu selalu bisa.']],
    terkait: ['huruf-aesthetic', 'huruf-kosong', 'simbol-copy-paste'],
  },
  {
    id: 'simbol-copy-paste', cat: 'txt', ikon: 'asterisk', name: 'Simbol Copy Paste', short: 'Centang, panah, bintang, hati, matematika, dan kaomoji.', kata: 'simbol centang panah bintang love hati karakter khusus unik emoji kaomoji derajat',
    title: 'Simbol Copy Paste: Centang, Panah, Bintang, Hati, Kaomoji', desc: 'Kumpulan simbol siap salin: centang ✓, panah →, bintang ★, hati ♥, derajat °, pangkat ², mata uang, Yunani, dan kaomoji. Klik langsung tersalin.',
    js: ['t-huruf.js'],
    panel: `<div class="opts"><div class="field"><label class="label" for="sb-cari">Cari kelompok</label><input type="search" id="sb-cari" data-cari placeholder="Misalnya: panah" autocomplete="off"></div><div class="field"><label class="label" for="sb-kumpul">Yang sudah dipilih</label><input type="text" id="sb-kumpul" data-kumpul placeholder="Klik simbol untuk mengumpulkan" autocomplete="off"></div></div>
<div class="actions"><button type="button" class="btn btn-primary btn-sm" data-salin>Salin semua pilihan</button><button type="button" class="btn btn-ghost btn-sm" data-hapus>Kosongkan</button></div>
${A.SIMBOL.map(([n, s]) => `<section class="sb-grup" data-grup="${n.toLowerCase()}"><h2>${n}</h2><div class="sb-kisi">${s.split(' ').filter(Boolean).map((x) => `<button type="button" data-s${Array.from(x).length > 3 ? ' class="lebar"' : ''}>${e(x)}</button>`).join('')}</div></section>`).join('\n')}`,
    how: ['Klik simbolnya. Simbol langsung tersalin dan masuk ke kotak pilihan.', 'Tempel dengan Ctrl + V di komputer, atau tekan lama lalu Tempel di HP.', 'Mau beberapa simbol sekaligus? Klik satu per satu, lalu <strong>Salin semua pilihan</strong>.'],
    faq: [['Bagaimana mengetik centang di Word?', 'Salin ✓ dari sini. Atau ketik 2713 di Word, lalu tekan Alt + X.'], ['Bagaimana mengetik simbol derajat?', 'Di Windows tahan Alt lalu ketik 0176 di papan angka. Di HP, tekan lama angka 0.']],
    terkait: ['huruf-aesthetic', 'nama-ff-keren', 'huruf-kosong'],
  },
  {
    id: 'huruf-kosong', cat: 'txt', ikon: 'square-dashed', name: 'Huruf Kosong', short: 'Karakter tak terlihat untuk nama atau pesan kosong.', kata: 'spasi kosong invisible character nama kosong ff wa pesan kosong unicode 3164',
    title: 'Huruf Kosong: Salin Karakter Tak Terlihat', desc: 'Salin huruf kosong (karakter tak terlihat) untuk nama game, pesan WhatsApp kosong, atau spasi di bio. Bisa langsung diuji.',
    js: ['t-huruf.js'],
    panel: `<div class="field" style="max-width:220px"><label class="label" for="hk-n">Berapa huruf</label><input type="number" id="hk-n" data-jumlah value="1" min="1" max="200" inputmode="numeric"></div>
<div class="actions"><button type="button" class="btn btn-primary" data-kosong="a">Salin huruf kosong</button><button type="button" class="btn btn-ghost" data-kosong="b">Jenis 2 (kalau ditolak)</button><button type="button" class="btn btn-ghost" data-kosong="c">Spasi tetap</button><button type="button" class="btn btn-ghost" data-kosong="d">Tanpa lebar</button></div>
<div class="field"><label class="label" for="hk-uji">Uji di sini</label><textarea id="hk-uji" data-uji rows="2" placeholder="Tempel di sini untuk memastikan sudah tersalin"></textarea></div>
<p class="msg" data-hasil-uji hidden></p>`,
    isi: `<h2>Empat jenis huruf kosong</h2>${tbl(['Tombol', 'Kode', 'Cocok untuk'], [['Huruf kosong', 'U+3164', 'Nama game dan pesan WhatsApp'], ['Jenis 2', 'U+2800', 'Kalau jenis pertama ditolak'], ['Spasi tetap', 'U+00A0', 'Spasi di Word dan web yang tidak boleh putus baris'], ['Tanpa lebar', 'U+200B', 'Memutus tautan atau tagar tanpa terlihat']])}`,
    how: ['Klik <strong>Salin huruf kosong</strong>. Memang tidak terlihat apa-apa, itu wajar.', 'Tempel di kotak uji untuk memastikan.', 'Tempel di tempat yang kamu mau.'],
    faq: [['Bagaimana mengirim pesan WhatsApp kosong?', 'Salin huruf kosong, tempel di kolom chat, lalu kirim. Penerima melihat balon chat tanpa tulisan.'], ['Apakah aman?', 'Aman, ini karakter teks biasa. Beberapa game dan formulir menolaknya, jadi jangan dipakai untuk nama di dokumen atau pendaftaran resmi.']],
    terkait: ['nama-ff-keren', 'simbol-copy-paste', 'huruf-aesthetic'],
  },
  {
    id: 'tulisan-terbalik', cat: 'txt', ikon: 'flip-vertical-2', name: 'Tulisan Terbalik', short: 'Balik huruf, kata, atau tulisan atas bawah.', kata: 'balik teks terbalik upside down mirror reverse tulisan kebalik',
    title: 'Tulisan Terbalik: Balik Huruf, Kata, dan Atas Bawah', desc: 'Buat tulisan terbalik atas bawah, huruf dibalik urutannya, atau kata dibalik. Tinggal salin untuk status dan chat.',
    js: ['t-huruf.js'],
    panel: `${area('tt-isi', 'Tulis teksmu', '', 'Selamat pagi Indonesia')}\n<ul class="ug-daftar" data-daftar aria-label="Hasil">${ug('Terbalik atas bawah', A.balikHuruf('Selamat pagi Indonesia'))}</ul>`,
    how: ['Ketik teksnya.', 'Pilih cara membaliknya, lalu klik <strong>Salin</strong>.'],
    faq: [['Kenapa ada huruf yang tidak terbalik?', 'Tidak semua huruf punya pasangan terbalik. Huruf seperti o, s, x, dan z bentuknya memang sama.'], ['Bisa untuk satu paragraf?', 'Bisa. Untuk teks panjang, pilihan "Setiap kata dibalik" lebih mudah dibaca.']],
    terkait: ['huruf-aesthetic', 'alat-teks', 'hitung-kata'],
  },
  {
    id: 'link-wa', cat: 'txt', ikon: 'message-circle', name: 'Link WA & Chat Tanpa Simpan Nomor', short: 'Buat link wa.me dengan pesan otomatis dan QR.', kata: 'whatsapp wa.me link wa api kirim wa tanpa save nomor pesan otomatis',
    title: 'Buat Link WA Otomatis dan Chat WA Tanpa Simpan Nomor', desc: 'Buat link WhatsApp wa.me dengan pesan otomatis untuk jualan, lengkap dengan QR code. Bisa juga chat langsung tanpa menyimpan nomor.',
    js: ['t-teks.js'],
    panel: `<div class="field"><label class="label" for="lw-no">Nomor WhatsApp</label><input type="tel" id="lw-no" data-no placeholder="0812 3456 7890" autocomplete="off"><p class="hint">Awalan 0 diganti 62 secara otomatis.</p></div>
${area('lw-pesan', 'Pesan otomatis (boleh kosong)', '', 'Halo, saya mau tanya produknya.', 'data-pesan')}
<div class="chips" aria-label="Contoh pesan"><button type="button" data-pola="Halo, saya mau pesan. Apakah masih tersedia?">Pesan barang</button><button type="button" data-pola="Halo, boleh tahu harga dan ongkirnya?">Tanya harga</button><button type="button" data-pola="Halo, saya sudah transfer. Mohon dicek.">Konfirmasi transfer</button><button type="button" data-pola="Selamat pagi, saya ingin membuat janji temu.">Buat janji</button></div>
<p class="msg" data-ket hidden></p>
<div class="qr-grid" data-kotak hidden><div class="qr-form"><p class="pw-out" data-link></p><div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin link</button><a class="btn btn-ghost" data-buka target="_blank" rel="noopener noreferrer" href="https://wa.me/">Buka chat</a><button type="button" class="btn btn-ghost" data-unduh>Unduh QR</button></div></div><div class="qr-out"><div class="qr-card"><canvas width="220" height="220" role="img" aria-label="QR code link WhatsApp"></canvas></div></div></div>`,
    how: ['Isi nomor tujuan.', 'Tulis pesan yang ingin muncul otomatis, atau kosongkan.', 'Salin linknya untuk bio atau iklan, atau klik <strong>Buka chat</strong> untuk langsung mengobrol.'],
    faq: [['Apakah nomor yang kuketik tersimpan?', 'Tidak. Link dibuat di perangkatmu dan tidak dikirim ke server kami.'], ['Kenapa harus pakai 62, bukan 0?', 'WhatsApp memakai format internasional. Angka 0 di depan diganti kode negara Indonesia, yaitu 62. Alat ini mengubahnya sendiri.'], ['Bisa untuk grup?', 'Tidak. Untuk grup, pakai tautan undangan dari info grup di WhatsApp.']],
    terkait: ['ubah-08-jadi-62', 'qr-code', 'cek-operator'],
  },
  {
    id: 'ubah-08-jadi-62', cat: 'txt', ikon: 'book-user', name: 'Ubah 08 Jadi 62', short: 'Rapikan daftar nomor HP, buang yang ganda, simpan ke kontak.', kata: 'format nomor hp 628 62 plus62 broadcast wa blast vcf kontak massal',
    title: 'Ubah 08 Jadi 62: Rapikan Banyak Nomor HP Sekaligus', desc: 'Ubah daftar nomor 08 menjadi 62 atau +62 sekaligus, buang nomor ganda, salin dengan koma, atau unduh jadi kontak VCF.',
    js: ['t-teks.js'],
    panel: `${area('u8-isi', 'Tempel daftar nomor', '', 'Budi 0812-3456-7890\nSiti 0857 1234 5678\n+62 878-1111-2222', 'data-isi', 6)}
${seg('bentuk', 'Bentuk hasil', [['polos', '62812...'], ['plus', '+62812...'], ['nol', '0812...'], ['pisah', '+62 812-3456-7890']], 'polos')}
<label class="check"><input type="checkbox" data-ganda checked> Buang nomor ganda</label>
<div class="field"><label class="label" for="u8-keluar">Hasil</label><textarea id="u8-keluar" data-keluar rows="6" readonly></textarea><p class="hint" data-ket></p></div>
<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin per baris</button><button type="button" class="btn btn-ghost" data-koma>Salin pakai koma</button><button type="button" class="btn btn-ghost" data-vcf>Unduh kontak (.vcf)</button></div>`,
    how: ['Tempel daftar nomor, satu per baris. Nama di depan nomor boleh ikut.', 'Pilih bentuk hasilnya.', 'Salin, atau unduh sebagai file kontak lalu buka di HP untuk menyimpan semuanya.'],
    faq: [['Apakah daftar nomornya dikirim ke server?', 'Tidak. Semua diproses di perangkatmu.'], ['Bagaimana mengimpor file VCF?', 'Kirim filenya ke HP, buka, lalu pilih aplikasi Kontak. Semua nomor masuk sekaligus dengan namanya.'], ['Boleh dipakai untuk pesan massal?', 'Kirim hanya ke orang yang setuju menerima pesanmu. WhatsApp memblokir nomor yang dilaporkan sebagai spam.']],
    terkait: ['link-wa', 'cek-operator', 'alat-teks'],
  },
  {
    id: 'cek-operator', cat: 'ref', ikon: 'smartphone', name: 'Cek Operator Nomor HP', short: 'Nomor 0812, 0857, 0895 itu kartu apa.', kata: 'kode nomor hp prefix 0812 0857 0878 0895 0881 0831 telkomsel indosat xl axis tri smartfren kartu apa',
    title: 'Cek Operator dari Nomor HP: 0812, 0857, 0895 Kartu Apa', desc: 'Cek operator seluler dari empat angka pertama nomor HP: Telkomsel, Indosat, XL, Axis, Tri, dan Smartfren. Ada tabel awalan lengkap.',
    js: ['t-teks.js'],
    panel: `<div class="field" style="max-width:360px"><label class="label" for="co-no">Nomor HP</label><input type="tel" id="co-no" data-no placeholder="0812..." autocomplete="off"></div>
<div class="k-hasil" data-hasil aria-live="polite"></div>
<div class="gulung"><table class="tabel"><thead><tr><th>Operator</th><th>Awalan nomor</th><th>Produk</th></tr></thead><tbody>${OP.map(([n, p, k]) => `<tr data-op="${n}"><td>${n}</td><td>${p.split(' ').map((x) => '0' + x).join(', ')}</td><td>${k}</td></tr>`).join('')}</tbody></table></div>`,
    faq: [['Bisa melihat nama pemilik nomor?', 'Tidak. Data pemilik nomor dilindungi dan tidak boleh dibuka untuk umum. Awalan hanya memberi tahu operatornya.'], ['Apakah nomor bisa pindah operator?', 'Di Indonesia belum bisa. Jadi awalan nomor masih menunjukkan operatornya dengan tepat.'], ['Ada nomor asing yang menipu, lapor ke mana?', 'Adukan lewat <a href="https://aduannomor.id/" rel="noopener">aduannomor.id</a> dari Komdigi dengan menyertakan tangkapan layar.']],
    how: ['Ketik minimal empat angka pertama nomornya.', 'Nama operator langsung muncul dan barisnya ditandai di tabel.'],
    terkait: ['ubah-08-jadi-62', 'link-wa', 'cek-ip'],
  },
  {
    id: 'nulis-online', cat: 'txt', ikon: 'pen-line', name: 'Nulis Online', short: 'Ubah ketikan jadi tulisan tangan di kertas bergaris.', kata: 'mager nulis tulisan tangan tulis tangan online kertas folio buku font tulisan tangan',
    title: 'Nulis Online: Ubah Teks Jadi Tulisan Tangan di Kertas', desc: 'Ubah teks ketikan menjadi tulisan tangan di kertas bergaris, folio, kotak, atau polos. Tujuh gaya tulisan, unduh PNG atau PDF.',
    js: ['t-nulis.js'],
    panel: `${area('no-isi', 'Teks', 'Selamat datang!\n\nKetik atau tempel teksmu di sini, lalu lihat hasilnya di bawah. Pilih gaya tulisan, warna tinta, dan jenis kertas yang kamu suka.\n\n    Awali paragraf dengan beberapa spasi supaya menjorok ke dalam seperti ini.', '', 'data-isi', 7)}
<div class="opts"><div class="field"><label class="label" for="no-font">Gaya tulisan</label><select id="no-font" data-font><option value="biasa">Biasa</option><option value="santai">Santai</option><option value="bulat">Bulat rapi</option><option value="sambung">Sambung</option><option value="hias">Sambung indah</option><option value="cepat">Cepat</option><option value="cetak">Huruf cetak</option></select></div>
<div class="field"><label class="label" for="no-kertas">Kertas</label><select id="no-kertas" data-kertas><option value="garis">Buku bergaris</option><option value="folio">Folio bergaris</option><option value="kotak">Kotak-kotak</option><option value="polos">Polos</option></select></div>
<div class="field"><label class="label" for="no-uk">Ukuran tulisan</label><div class="slider"><input type="range" id="no-uk" data-ukuran min="70" max="140" value="100"><output></output></div></div>
<div class="field"><label class="label" for="no-rapi">Kerapian</label><div class="slider"><input type="range" id="no-rapi" data-rapi min="0" max="3" value="1"><output></output></div></div></div>
${seg('tinta', 'Tinta', [['hitam', 'Hitam'], ['biru', 'Biru'], ['merah', 'Merah']], 'hitam')}
<div class="actions"><button type="button" class="btn btn-primary" data-png>Unduh gambar (PNG)</button><button type="button" class="btn btn-ghost" data-pdf>Unduh PDF</button><span class="hint" data-ket></span></div>
<p class="msg" data-msg hidden></p>
<div class="lembar" data-lembar></div>`,
    how: ['Tulis atau tempel teksnya.', 'Pilih gaya tulisan, kertas, ukuran, dan warna tinta.', 'Unduh sebagai gambar atau PDF. Teks panjang otomatis lanjut ke lembar berikutnya.'],
    faq: [['Cocok untuk apa?', 'Untuk catatan harian, kartu ucapan, hiasan jurnal, konten media sosial, dan contoh tulisan. Untuk tugas yang wajib ditulis tangan sendiri, tetap ikuti aturan gurumu.'], ['Bisa pakai tulisanku sendiri?', 'Belum bisa. Untuk saat ini ada tujuh gaya yang disediakan.'], ['Kenapa ada huruf yang tidak muncul?', 'Font tulisan tangan ini hanya berisi huruf Latin. Aksara Arab, Jawa, dan emoji tidak ikut.']],
    terkait: ['tanda-tangan', 'aksara-jawa', 'jpg-ke-pdf'],
  },
  {
    id: 'daftar-pustaka', cat: 'txt', ikon: 'library', name: 'Pembuat Daftar Pustaka', short: 'Format APA, Harvard, MLA, Chicago, dan IEEE.', kata: 'sitasi referensi apa style harvard mla chicago ieee skripsi makalah jurnal buku website generator',
    title: 'Pembuat Daftar Pustaka Otomatis: APA, Harvard, MLA, IEEE', desc: 'Buat daftar pustaka otomatis dari buku, jurnal, website, dan skripsi dengan format APA 7, Harvard, MLA, Chicago, atau IEEE. Urut abjad, siap tempel di Word.',
    js: ['t-teks.js'],
    panel: `${seg('gaya', 'Format penulisan', [['apa', 'APA 7'], ['harvard', 'Harvard'], ['mla', 'MLA 9'], ['chicago', 'Chicago'], ['ieee', 'IEEE']], 'apa')}
${seg('jenis', 'Jenis sumber', [['buku', 'Buku'], ['jurnal', 'Jurnal'], ['web', 'Website atau berita'], ['skripsi', 'Skripsi atau tesis']], 'buku')}
<form class="opts" data-form></form>
<p class="hint">Lebih dari satu penulis: pisahkan dengan titik koma. Nama lembaga: beri tanda petik, misalnya "Badan Pusat Statistik".</p>
<div class="field"><span class="label">Pratinjau</span><p class="big-out pustaka" data-pratinjau></p></div>
<div class="actions"><button type="button" class="btn btn-primary" data-tambah>Tambahkan ke daftar</button><button type="button" class="btn btn-ghost" data-salin1>Salin yang ini</button></div>
<div data-kotak hidden><h2 class="k-judul">Daftar pustakamu</h2><ol class="pustaka-daftar" data-daftar></ol><div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin semua untuk Word</button><button type="button" class="btn btn-ghost" data-buang>Hapus yang terakhir</button></div></div>`,
    isi: `<h2>Contoh format APA 7</h2>${tbl(['Sumber', 'Contoh penulisan'], [['Buku', 'Toer, P. A. (2005). <i>Bumi Manusia</i>. Lentera Dipantara.'], ['Jurnal', 'Santoso, B., &amp; Aminah, S. (2024). Judul artikel. <i>Nama Jurnal</i>, <i>12</i>(3), 45-60.'], ['Website', 'Badan Pusat Statistik. (2026, 2 Januari). <i>Judul halaman</i>. https://www.bps.go.id/']])}
<p>Kampus sering punya aturan sendiri, misalnya memakai "dkk." atau "et al.", dan nama bulan. Cocokkan dengan buku pedoman skripsimu.</p>`,
    faq: [['Bagaimana menulis nama penulis Indonesia?', 'Kata terakhir ditaruh di depan. Pramoedya Ananta Toer menjadi Toer, P. A. Kalau namanya hanya satu kata, tulis apa adanya.'], ['Tidak ada tahun terbitnya, bagaimana?', 'Kosongkan kolom tahunnya. Alat ini menulis t.t. (tanpa tahun).'], ['Apakah daftarnya tersimpan?', 'Ya, di browser perangkat ini saja, supaya tidak hilang saat halaman ditutup. Kami tidak bisa melihatnya.']],
    how: ['Pilih format dan jenis sumber.', 'Isi datanya, lalu klik <strong>Tambahkan ke daftar</strong>. Ulangi untuk sumber lain.', 'Klik <strong>Salin semua untuk Word</strong>. Huruf miring dan baris menjorok ikut tersalin.'],
    terkait: ['hitung-kata', 'alat-teks', 'pdf-ke-word'],
  },
  {
    id: 'bandingkan-teks', cat: 'txt', ikon: 'git-compare', name: 'Bandingkan Dua Teks', short: 'Lihat kata yang berubah antara dua versi tulisan.', kata: 'cek perbedaan teks diff compare dua dokumen revisi',
    title: 'Bandingkan Dua Teks: Cek Perbedaan Kata per Kata', desc: 'Tempel dua versi teks untuk melihat kata yang ditambah dan dihapus dengan warna. Cocok untuk memeriksa revisi surat, kontrak, dan makalah.',
    js: ['t-teks.js'],
    panel: `<div class="opts dua-teks">${area('bt-a', 'Teks lama', 'Rapat dilaksanakan hari Senin pukul 09.00 di ruang utama.', '', 'data-a', 7)}${area('bt-b', 'Teks baru', 'Rapat dilaksanakan hari Selasa pukul 10.00 di ruang rapat utama.', '', 'data-b', 7)}</div>
${seg('cara', 'Bandingkan per', [['kata', 'Kata'], ['huruf', 'Huruf'], ['baris', 'Baris']], 'kata')}
<div class="actions"><label class="check"><input type="checkbox" data-abai> Abaikan huruf besar dan spasi ganda</label><button type="button" class="btn btn-ghost btn-sm" data-tukar>Tukar posisi</button></div>
<p class="hint" data-ket aria-live="polite"></p>
<div class="beda" data-hasil></div>`,
    how: ['Tempel versi lama di kiri dan versi baru di kanan.', 'Merah dicoret berarti dihapus, hijau berarti ditambah.', 'Untuk kode atau daftar, pilih perbandingan per baris.'],
    faq: [['Bisa membandingkan file Word atau PDF?', 'Salin isinya lalu tempel di sini. Untuk PDF, ambil teksnya dulu dengan <a href="pdf-ke-teks.html">PDF ke Teks</a>.'], ['Apakah teksnya diunggah?', 'Tidak. Perbandingan dikerjakan di perangkatmu, jadi aman untuk dokumen kantor.']],
    terkait: ['hitung-kata', 'alat-teks', 'pdf-ke-teks'],
  },
  {
    id: 'lorem-ipsum', cat: 'txt', ikon: 'pilcrow', name: 'Lorem Ipsum & Teks Contoh', short: 'Teks pengisi Latin atau bahasa Indonesia.', kata: 'dummy text teks pengisi desain lorem ipsum indonesia',
    title: 'Lorem Ipsum Generator dan Teks Contoh Bahasa Indonesia', desc: 'Buat teks pengisi untuk desain: lorem ipsum atau kalimat bahasa Indonesia. Atur jumlah paragraf, kalimat, atau kata.',
    js: ['t-teks.js'],
    panel: `<div class="opts">${seg('jenis', 'Bahasa', [['latin', 'Lorem ipsum'], ['indo', 'Bahasa Indonesia']], 'latin')}${seg('satuan', 'Hitung per', [['paragraf', 'Paragraf'], ['kalimat', 'Kalimat'], ['kata', 'Kata']], 'paragraf')}<div class="field"><label class="label" for="li-n">Jumlah</label><input type="number" id="li-n" data-n value="3" min="1" max="5000" inputmode="numeric"></div></div>
<label class="check"><input type="checkbox" data-awal checked> Awali dengan "Lorem ipsum dolor sit amet"</label>
<div class="field"><label class="label" for="li-keluar">Hasil</label><textarea id="li-keluar" data-keluar rows="10" readonly></textarea><p class="hint" data-ket></p></div>
<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin</button><button type="button" class="btn btn-ghost" data-lagi>Buat lagi</button></div>`,
    how: ['Pilih bahasa dan jumlahnya.', 'Klik <strong>Salin</strong>, lalu tempel di desainmu.'],
    faq: [['Apa itu lorem ipsum?', 'Teks Latin acak yang dipakai desainer sebagai pengisi sebelum isi sebenarnya ada, supaya orang menilai tata letaknya, bukan membaca isinya.'], ['Kapan memakai versi bahasa Indonesia?', 'Saat ingin melihat panjang kata yang mirip dengan isi aslinya, karena kata Latin dan Indonesia berbeda panjangnya.']],
    terkait: ['hitung-kata', 'alat-teks', 'huruf-aesthetic'],
  },
  {
    id: 'aksara-jawa', cat: 'txt', ikon: 'languages', name: 'Aksara Jawa', short: 'Tulisan Latin ke aksara Jawa dan sebaliknya.', kata: 'hanacaraka translate aksara jawa latin sandhangan pasangan tulisan jawa',
    title: 'Translate Aksara Jawa: Latin ke Hanacaraka dan Sebaliknya', desc: 'Ubah tulisan Latin ke aksara Jawa (hanacaraka) lengkap dengan sandhangan dan pasangan, atau sebaliknya. Bisa diunduh sebagai gambar.',
    js: ['t-aksara.js'], tool: 'aksara-jawa',
    panel: `${seg('arah', 'Arah', [['ke', 'Latin ke Jawa'], ['dari', 'Jawa ke Latin']], 'ke')}
${area('aj-isi', 'Tulis di sini', 'aku tresna basa jawa', '', 'data-isi')}
<div class="chips" aria-label="Contoh">${['sugeng enjing', 'matur nuwun', 'wong jawa', 'hanacaraka datasawala'].map((x) => `<button type="button" data-contoh="${x}">${x}</button>`).join('')}</div>
<div class="field"><span class="label">Hasil</span><p class="big-out aksara aksara-jw" data-keluar lang="jv">${A.keJawa('aku tresna basa jawa')}</p></div>
<div class="checks"><label class="check"><input type="checkbox" data-o="tanpaSpasi"> Tanpa spasi (cara tradisional)</label><label class="check"><input type="checkbox" data-o="taling"> Semua e dibaca é (seperti "saté")</label></div>
<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin</button><button type="button" class="btn btn-ghost" data-gambar>Unduh gambar</button></div>`,
    isi: `<h2>Aksara nglegena</h2><div class="kisi-aksara aksara-jw">${'ha na ca ra ka da ta sa wa la pa dha ja ya nya ma ga ba tha nga'.split(' ').map((x) => `<span><b lang="jv">${A.keJawa(x)}</b><small>${x}</small></span>`).join('')}</div>
<h2>Sandhangan</h2><div class="kisi-aksara aksara-jw">${[['ki', 'wulu (i)'], ['ku', 'suku (u)'], ['ké', 'taling (é)'], ['ko', 'taling tarung (o)'], ['kê', 'pepet (e)'], ['kang', 'cecak (ng)'], ['kar', 'layar (r)'], ['kah', 'wignyan (h)'], ['kra', 'cakra (kra)'], ['krê', 'keret (kre)'], ['kya', 'pengkal (kya)'], ['kak', 'pangkon (mati)']].map(([a, n]) => `<span><b lang="jv">${A.keJawa(a)}</b><small>${n}</small></span>`).join('')}</div>`,
    how: ['Ketik kalimat bahasa Jawa dengan huruf Latin.', 'Tulis é untuk bunyi seperti pada "saté" dan e untuk bunyi seperti pada "sega". Huruf e di akhir kata otomatis dibaca é.', 'Bedakan d dan dh, t dan th, misalnya "dhahar" dan "bathuk".'],
    faq: [['Apakah ini menerjemahkan bahasa Indonesia ke bahasa Jawa?', 'Tidak. Alat ini mengganti hurufnya saja. Kalimatnya harus sudah berbahasa Jawa.'], ['Kenapa ada huruf di bawah huruf lain?', 'Itu pasangan, dipakai saat huruf di depannya mati. Contohnya "kembang": ma mati lalu ba ditulis di bawahnya.'], ['Perlu diperiksa lagi?', 'Untuk tugas sekolah, prasasti, atau undangan, minta guru atau ahli bahasa Jawa memeriksa hasilnya. Ejaan nama dan kata serapan bisa ditulis berbeda.']],
    terkait: ['aksara-sunda', 'kalkulator-weton', 'keyboard-arab', 'sandi-pramuka'],
  },
  {
    id: 'aksara-sunda', cat: 'txt', ikon: 'scroll-text', name: 'Aksara Sunda', short: 'Tulisan Latin ke aksara Sunda baku dan sebaliknya.', kata: 'translate aksara sunda latin kaganga ngalagena rarangken',
    title: 'Translate Aksara Sunda: Latin ke Aksara Sunda Baku', desc: 'Ubah tulisan Latin ke aksara Sunda baku lengkap dengan rarangkén dan pamaéh, atau sebaliknya. Bisa diunduh sebagai gambar.',
    js: ['t-aksara.js'], tool: 'aksara-sunda',
    panel: `${seg('arah', 'Arah', [['ke', 'Latin ke Sunda'], ['dari', 'Sunda ke Latin']], 'ke')}
${area('as-isi', 'Tulis di sini', 'wilujeng sumping', '', 'data-isi')}
<div class="chips" aria-label="Contoh">${['sampurasun', 'hatur nuhun', 'urang sunda', 'peuyeum bandung'].map((x) => `<button type="button" data-contoh="${x}">${x}</button>`).join('')}</div>
<div class="field"><span class="label">Hasil</span><p class="big-out aksara aksara-sn" data-keluar lang="su">${A.keSunda('wilujeng sumping')}</p></div>
<div class="checks"><label class="check"><input type="checkbox" data-o="taling"> Semua e dibaca é (seperti "saé")</label></div>
<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin</button><button type="button" class="btn btn-ghost" data-gambar>Unduh gambar</button></div>`,
    isi: `<h2>Aksara ngalagena</h2><div class="kisi-aksara aksara-sn">${'ka ga nga ca ja nya ta da na pa ba ma ya ra la wa sa ha fa va qa xa za'.split(' ').map((x) => `<span><b lang="su">${A.keSunda(x)}</b><small>${x}</small></span>`).join('')}</div>
<h2>Aksara swara dan rarangkén</h2><div class="kisi-aksara aksara-sn">${[['a', 'a'], ['i', 'i'], ['u', 'u'], ['é', 'é'], ['o', 'o'], ['ê', 'e'], ['eu', 'eu'], ['ki', 'panghulu (i)'], ['ku', 'panyuku (u)'], ['ké', 'panéléng (é)'], ['ko', 'panolong (o)'], ['kê', 'pamepet (e)'], ['keu', 'paneuleung (eu)'], ['kang', 'panyecek (ng)'], ['kar', 'panglayar (r)'], ['kah', 'pangwisad (h)'], ['kra', 'panyakra (kra)'], ['kla', 'panyiku (kla)'], ['kya', 'pamingkal (kya)'], ['kak', 'pamaéh (mati)']].map(([a, n]) => `<span><b lang="su">${A.keSunda(a)}</b><small>${n}</small></span>`).join('')}</div>`,
    how: ['Ketik kalimat bahasa Sunda dengan huruf Latin.', 'Tulis é untuk bunyi seperti pada "saé" dan eu untuk bunyi seperti pada "peuyeum".', 'Salin hasilnya atau unduh sebagai gambar.'],
    faq: [['Apa beda aksara Sunda dan aksara Jawa?', 'Aksara Sunda baku tidak memakai pasangan. Huruf mati cukup diberi tanda pamaéh, jadi lebih mudah dibaca berurutan.'], ['Kenapa hasil salinan jadi kotak di HP lain?', 'HP itu belum punya huruf Sunda. Kirim sebagai gambar supaya pasti terlihat.']],
    terkait: ['aksara-jawa', 'keyboard-arab', 'sandi-pramuka'],
  },
  {
    id: 'keyboard-arab', cat: 'txt', ikon: 'keyboard', name: 'Keyboard Arab Online', short: 'Ketik huruf Arab dan harakat tanpa pasang keyboard.', kata: 'keyboard arab tulisan arab harakat ketik hijaiyah pegon melayu bismillah',
    title: 'Keyboard Arab Online dengan Harakat, Siap Salin ke Word', desc: 'Ketik huruf Arab, harakat, angka Arab, dan huruf Melayu (Jawi) langsung di browser tanpa memasang keyboard. Tinggal salin ke Word atau WhatsApp.',
    js: ['t-aksara.js'],
    panel: `<div class="field"><label class="label" for="ka-isi">Tulisan Arab</label><textarea id="ka-isi" class="arab" data-isi rows="4" dir="rtl" lang="ar"></textarea></div>
<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin</button><button type="button" class="btn btn-ghost" data-mundur>Hapus satu huruf</button><button type="button" class="btn btn-ghost" data-harakat>Hapus harakat</button><button type="button" class="btn btn-ghost" data-bersih>Kosongkan</button></div>
<div class="papan-arab" dir="rtl">${ARAB.map((b) => `<div>${b.map((x) => tb(x)).join('')}</div>`).join('')}
<div class="harakat">${HARAKAT.map(([k, n]) => tb(k, 'ـ' + k, n)).join('')}</div>
<div>${tb(' ', 'spasi', 'spasi')}${['،', '؛', '؟', '.', '!', '(', ')', '«', '»', 'ـ'].map((x) => tb(x)).join('')}</div>
<div>${['چ', 'ڠ', 'ڤ', 'ݢ', 'ڽ', 'ۏ', 'ڬ'].map((x) => tb(x, x, 'huruf Melayu atau Jawi')).join('')}</div></div>
<div class="field"><span class="label">Kalimat yang sering dipakai</span><div class="chips arab-frasa">${FRASA.map(([a, n]) => `<button type="button" data-k="${e(a)} " title="${n}">${a}</button>`).join('')}</div></div>
<label class="check"><input type="checkbox" data-fisik> Ketik dengan keyboard komputer (tata letak Arab 101)</label>`,
    how: ['Klik huruf di papan. Huruf otomatis tersambung.', 'Harakat ditekan setelah hurufnya. Untuk huruf bertasydid, tekan tasydid dulu lalu harakatnya.', 'Klik <strong>Salin</strong>, lalu tempel di Word. Pakai font seperti Traditional Arabic atau Amiri supaya rapi.'],
    faq: [['Kenapa urutannya terbalik di Word?', 'Pastikan arah paragrafnya kanan ke kiri. Di Word, klik tombol panah ¶ yang mengarah ke kiri di menu Home.'], ['Bagaimana menulis lam alif?', 'Tekan tombol لا, atau tekan lam lalu alif. Keduanya otomatis tersambung.'], ['Bisa untuk ayat Al-Qur\'an?', 'Untuk ayat, sebaiknya salin dari mushaf digital resmi Kementerian Agama supaya tanda bacanya tepat, bukan diketik ulang.']],
    terkait: ['aksara-jawa', 'aksara-sunda', 'tasbih-digital'],
  },
  {
    id: 'sandi-morse', cat: 'txt', ikon: 'radio', name: 'Sandi Morse', short: 'Teks ke Morse dan sebaliknya, lengkap dengan bunyi.', kata: 'kode morse pramuka peluit sos titik garis translate',
    title: 'Sandi Morse: Translate Teks ke Morse dengan Bunyi', desc: 'Ubah teks ke sandi Morse dan sebaliknya, putar bunyinya dengan kecepatan yang bisa diatur, dan lihat tabel sandi Morse lengkap.',
    js: ['t-aksara.js'],
    panel: `${seg('arah', 'Arah', [['ke', 'Teks ke Morse'], ['dari', 'Morse ke teks']], 'ke')}
${area('sm-isi', 'Tulis di sini', 'SOS pramuka', '', 'data-isi')}
<div class="field"><span class="label">Hasil</span><p class="big-out morse" data-keluar>${A.keMorse('SOS pramuka')}</p></div>
<div class="field" style="max-width:420px"><label class="label" for="sm-laju">Kecepatan (kata per menit)</label><div class="slider"><input type="range" id="sm-laju" data-laju min="4" max="25" value="10"><output></output></div></div>
<div class="actions"><button type="button" class="btn btn-primary" data-main>Putar bunyi</button><span class="lampu" data-lampu aria-hidden="true"></span><button type="button" class="btn btn-ghost" data-salin>Salin</button><button type="button" class="btn btn-ghost" data-wav>Unduh bunyi (WAV)</button></div>`,
    isi: `<h2>Tabel sandi Morse</h2><div class="kisi-aksara morse">${Object.keys(A.MORSE).sort((a, b) => (/[A-Z]/.test(a) ? 0 : /\d/.test(a) ? 1 : 2) - (/[A-Z]/.test(b) ? 0 : /\d/.test(b) ? 1 : 2) || (a < b ? -1 : 1)).map((k) => `<span><b>${e(k)}</b><small>${A.MORSE[k]}</small></span>`).join('')}</div>`,
    how: ['Ketik teksnya, hasil Morse langsung muncul.', 'Untuk membaca Morse, pilih Morse ke teks. Pisahkan huruf dengan spasi dan kata dengan garis miring.', 'Klik <strong>Putar bunyi</strong> untuk berlatih mendengar.'],
    faq: [['Berapa panjang titik dan garis?', 'Garis tiga kali lebih panjang dari titik. Jeda antarhuruf tiga titik, jeda antarkata tujuh titik.'], ['Apa arti SOS?', 'Isyarat minta tolong internasional: tiga titik, tiga garis, tiga titik. Dipilih karena mudah dikenali, bukan singkatan.']],
    terkait: ['sandi-pramuka', 'aksara-jawa', 'metronom'],
  },
  {
    id: 'sandi-pramuka', cat: 'txt', ikon: 'tent', name: 'Sandi Pramuka', short: 'Sandi kotak, rumput, semaphore, AN, AZ, dan angka.', kata: 'sandi kotak rumput semaphore an az angka caesar geser kode pramuka penggalang',
    title: 'Sandi Pramuka: Kotak, Rumput, Semaphore, AN, dan AZ', desc: 'Buat sandi Pramuka otomatis: sandi kotak, rumput, semaphore, AN, AZ, angka, dan geser. Ada kunci lengkap dan bisa diunduh sebagai gambar.',
    js: ['t-aksara.js'],
    panel: `${seg('sandi', 'Pilih sandi', [['kotak', 'Kotak'], ['rumput', 'Rumput'], ['semaphore', 'Semaphore'], ['an', 'AN'], ['az', 'AZ'], ['angka', 'Angka'], ['geser', 'Geser']], 'kotak')}
${area('sp-isi', 'Pesan', 'Cari bendera di pohon', '', 'data-isi', 2)}
<div class="field" data-when="sandi:geser" style="max-width:220px" hidden><label class="label" for="sp-n">Geser berapa huruf</label><input type="number" id="sp-n" data-n value="3" min="-25" max="25"></div>
<div class="field"><span class="label">Hasil</span><div data-keluar class="sd-hasil"></div></div>
<div class="actions"><button type="button" class="btn btn-primary" data-png>Unduh gambar</button><button type="button" class="btn btn-primary" data-salin hidden>Salin</button></div>
<h2 class="k-judul">Kunci sandi</h2><div class="sd-kunci" data-kunci></div>`,
    isi: `<h2>Cara membaca setiap sandi</h2><ul><li><strong>Kotak</strong>: bentuk garis menunjukkan kotaknya, titik berarti huruf kedua di kotak itu.</li><li><strong>Rumput</strong>: sandi Morse yang digambar. Rumput pendek berarti titik, rumput tinggi berarti garis.</li><li><strong>Semaphore</strong>: posisi dua bendera dilihat dari depan pengirim.</li><li><strong>AN</strong>: A ditukar N, B ditukar O, dan seterusnya (geser 13 huruf).</li><li><strong>AZ</strong>: A ditukar Z, B ditukar Y, dan seterusnya.</li><li><strong>Angka</strong>: A = 1, B = 2, sampai Z = 26.</li></ul>`,
    how: ['Pilih jenis sandinya.', 'Tulis pesannya, hasilnya langsung muncul.', 'Bagikan kuncinya ke regu lain, atau simpan untuk juri.'],
    faq: [['Kenapa sandi kotak di regu kami berbeda?', 'Ada beberapa versi sandi kotak. Yang dipakai di sini berisi dua huruf tiap kotak. Cocokkan dulu dengan kunci di bawah hasil.'], ['Bisa untuk membaca sandi AN dan AZ?', 'Bisa. Tulis sandinya, hasilnya adalah pesan aslinya, karena keduanya bolak-balik.']],
    terkait: ['sandi-morse', 'aksara-jawa', 'teka-teki-silang'],
  },
];

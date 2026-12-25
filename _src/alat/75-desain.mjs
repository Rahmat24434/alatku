// Halaman studio desain gambar: satu studio, beberapa pintu masuk (thumbnail, quotes, ucapan, poster, undangan, sertifikat, menu, story, logo, kartu nama, spanduk).
import fs from 'node:fs';
import vm from 'node:vm';
import { DROP, LU, e } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}', JS = ['lapis.js', 'foto.js', 'ikon-studio.js', 'studio-ui.js', 'hias.js', 'ikon-desain.js', 'desain.js', 'template-desain.js', 't-desain.js'];
const MALAS = ['studio.css', 'media.js', 'suara.js', 'bunyi.js', 'musik.js', 'mesin-video.js', 'ucapan.js', 'studio.js', 't-latar.js'];
// jumlah templat dan ikon dihitung dari skripnya supaya angkanya selalu benar
const kotak = { window: { Alatku: {} }, console, Math }; vm.createContext(kotak); for (const f of ['hias.js', 'ikon-desain.js', 'template-desain.js']) vm.runInContext(fs.readFileSync(new URL('../../assets/' + f, import.meta.url), 'utf8'), kotak, { filename: f });
const NT = kotak.window.Alatku.desain.TEMPLAT.length, NI = Math.floor(Object.values(kotak.window.Alatku.IKON).flat().length / 10) * 10;
const FITUR = (l) => `<ul class="fitur-kisi">${l.map(([i, j, k]) => `<li>${LU(i)}<span><b>${j}</b>${k}</span></li>`).join('')}</ul>`;
const UK = { feed: ['1080x1350', 'Feed 4:5'], tinggi: ['1080x1440', 'Feed 3:4'], kotak: ['1080x1080', 'Kotak'], story: ['1080x1920', 'Story, Reels'], yt: ['1280x720', 'Thumbnail'], a4: ['1240x1754', 'A4 tegak'], a4l: ['1754x1240', 'A4 mendatar'], a5: ['874x1240', 'A5'], f4: ['1270x1949', 'F4'], fb: ['1702x630', 'Sampul Facebook'], ytb: ['2560x1440', 'Banner YouTube'], nama: ['1063x650', 'Kartu nama'], idc: ['638x1016', 'Kartu ID'], spanduk: ['3000x1000', 'Spanduk 3 × 1 m'], spanduk2: ['2000x1000', 'Spanduk 2 × 1 m'], baliho: ['1500x2000', 'Baliho 3 × 4 m'], xb: ['1200x3200', 'X-banner 60 × 160'], logo: ['1000x1000', 'Logo kotak'], logol: ['1500x600', 'Logo mendatar'] };
const kosong = (l) => `<div class="ds-mulai">${l.map((k) => { const [u, n] = UK[k], [w, t] = u.split('x').map(Number), s = 46 / Math.max(w, t); return `<button type="button" data-uk="${u}"><i style="width:${Math.max(8, Math.round(w * s))}px;height:${Math.max(8, Math.round(t * s))}px"></i><span>${n}<br><small>${w}×${t}</small></span></button>`; }).join('')}<button type="button" data-uk="sendiri">${LU('ruler')}<span>Ukuran lain<br><small>atur sendiri</small></span></button></div>`;
const SIMPAN = '<div data-simpan hidden><p class="jdl-kecil" style="margin-bottom:8px">Desainmu</p><div class="ds-simpan" data-daftar></div></div>';
const panel = (id, { uk, foto = 'Buka foto untuk didesain', galeri = 'Pilih templat', chip = true }) => `${SIMPAN}
<p class="jdl-kecil">${galeri}</p>
<input type="search" data-cari placeholder="Cari templat, misalnya lowongan, lebaran, atau ulang tahun" aria-label="Cari templat" autocomplete="off">
${chip ? '<div class="dt-saring" data-saring role="group" aria-label="Kelompok templat"></div>' : ''}<div class="dt-kisi" data-galeri></div>
<button type="button" class="btn btn-ghost" data-lebih hidden>Tampilkan semua</button>
<p class="jdl-kecil">Atau mulai dari kosong</p>
${kosong(uk)}
${DROP(id, { judul: foto, ket: 'JPG, PNG, WebP, HEIC, atau SVG', accept: 'image/*,.heic,.heif,.svg', kelas: 'kecil' })}${P}`;
const PRIV = ['Fotoku diunggah ke mana?', 'Tidak ke mana-mana. Studio ini berjalan di browsermu sendiri. Desainnya juga disimpan di perangkat ini, jadi tidak muncul di HP atau laptop lain.'];
const WM = ['Benar gratis dan tanpa watermark?', 'Benar. Semua templat, huruf, hiasan, dan ikon boleh dipakai, termasuk untuk jualan. Tidak ada logo yang ditempel dan tidak perlu membuat akun.'];
const LANJUT = ['Desainnya bisa diedit lagi besok?', 'Bisa, selama memakai browser dan perangkat yang sama. Desain tersimpan otomatis dan muncul di bagian <strong>Desainmu</strong> di halaman ini.'];
const HAPUS = ['Bisa menghapus latar foto?', 'Bisa. Ketuk fotonya, lalu pilih <strong>Hapus latar</strong>. Model pemisahnya diunduh sekali, sesudah itu jalan di perangkatmu.'];
const alat = (o) => ({ cat: 'kon', js: JS, malas: MALAS, ...o });

export default [
  alat({
    id: 'desain-gambar', ikon: 'palette', name: 'Studio Desain Gambar', short: `Poster, feed, story, thumbnail, dan undangan dari ${NT} templat.`, kata: 'desain grafis online gratis aplikasi desain edit gambar canva tanpa watermark buat gambar feed instagram template poster pamflet flyer brosur edit foto tambah teks stiker desain tanpa aplikasi',
    title: 'Desain Gambar Online Gratis: Poster, Feed, Story, Undangan', desc: `Studio desain gratis di browser: ${NT} templat Indonesia, 30 huruf, ${NI} ikon, hapus latar foto, banyak halaman. Unduh PNG, JPG, atau PDF tanpa watermark.`,
    atur: { panel: 'templat' }, panel: panel('desain-gambar', { uk: ['feed', 'kotak', 'story', 'yt', 'a4', 'fb', 'nama', 'spanduk'] }),
    isi: `<h2>Yang bisa dilakukan</h2>${FITUR([['layout-template', `${NT} templat siap ubah`, 'Promo, lebaran, ulang tahun, lowongan, pengumuman, kajian, sampai sertifikat.'], ['type', '30 huruf dan 24 gaya teks', 'Termasuk teks melengkung, neon, gradasi, dan garis tepi.'], ['user-round-x', 'Hapus latar foto', 'Orang, produk, atau hewan dipisahkan otomatis.'], ['shapes', 'Hiasan, ikon, dan stiker', `Ketupat, masjid, balon, bunga, batik, ditambah ${NI} ikon dan ratusan emoji.`], ['files', 'Banyak halaman', 'Cocok untuk carousel Instagram dan buku kecil.'], ['proportions', 'Satu desain, banyak ukuran', 'Dari feed ke story ke A4, isinya ikut menyesuaikan.'], ['table-2', 'Isi massal dari Excel', 'Satu desain sertifikat jadi ratusan nama sekali jalan.'], ['swatch-book', 'Ganti semua warna sekaligus', 'Pilih palet, atau tukar satu warna di semua halaman.'], ['qr-code', 'Kode QR', 'Langsung ditempel di poster, warnanya bisa diatur.'], ['clapperboard', 'Jadikan video', 'Halaman-halamannya diteruskan ke editor video dengan musik.']])}`,
    how: ['Pilih templat, atau mulai dari ukuran kosong. Studio terbuka satu layar penuh.', 'Ketuk tulisan untuk mengubahnya, dan ketuk kotak foto untuk mengisi foto sendiri.', 'Tambahkan <strong>Hiasan</strong>, <strong>Ikon</strong>, <strong>Stiker</strong>, atau ganti <strong>Latar</strong> dari deretan alat.', 'Klik <strong>Simpan</strong>, pilih PNG, JPG, atau PDF.'],
    faq: [WM, LANJUT, HAPUS, ['Untuk dicetak, pilih yang mana?', 'Pilih ukuran kertas di kelompok <strong>Cetak</strong>, lalu simpan sebagai PDF dengan ukuran 2x atau 3x. A4 di 2x setara 300 titik per inci, standar percetakan.'], ['Kenapa hasil cetak warnanya sedikit beda?', 'Layar memakai campuran cahaya, printer memakai tinta. Warna sangat terang seperti hijau neon biasanya jadi lebih kusam. Cetak satu lembar contoh dulu.'], PRIV],
    terkait: ['thumbnail-youtube', 'buat-poster', 'kartu-ucapan', 'edit-video', 'potong-feed', 'hapus-background'],
  }),
  alat({
    id: 'thumbnail-youtube', ikon: 'monitor-play', name: 'Thumbnail YouTube', short: 'Templat sampul video yang tulisannya terbaca di HP.', kata: 'buat thumbnail youtube online gratis thumbnail maker template thumbnail gaming tutorial vlog podcast sampul video youtube ukuran thumbnail 1280x720',
    title: 'Buat Thumbnail YouTube Online Gratis Tanpa Watermark', desc: 'Buat thumbnail YouTube dari templat gaming, tutorial, vlog, review, dan podcast. Hapus latar foto, teks bergaris tepi, simpan sampai 4K. Tanpa watermark.',
    atur: { kat: 'yt', panel: 'templat' }, panel: panel('thumbnail-youtube', { uk: ['yt', 'story', 'ytb', 'kotak'], foto: 'Pakai cuplikan video sebagai latar' }),
    isi: `<h2>Ukuran yang diminta YouTube</h2>${tbl(['Gambar', 'Ukuran', 'Keterangan'], [['Thumbnail video', '3840 × 2160', 'rasio 16:9. Desain 1280 × 720 disimpan 3x menghasilkan ukuran ini.'], ['Thumbnail Shorts', '2160 × 3840', 'rasio 9:16. Desain 1080 × 1920 disimpan 2x.'], ['Banner kanal', '2560 × 1440', 'teks di area tengah 1546 × 423 supaya tidak terpotong di HP.'], ['Foto profil kanal', '800 × 800', 'ditampilkan bulat.']])}<h2>Supaya diklik orang</h2><ul><li>Paling banyak empat kata. Judul lengkapnya sudah ada di bawah video.</li><li>Lihat dulu dalam ukuran kecil. Kalau tulisannya tidak terbaca di layar HP, besarkan.</li><li>Wajah dengan ekspresi jelas lebih menarik daripada foto pemandangan.</li><li>Kosongkan pojok kanan bawah, di situ YouTube menaruh durasi video.</li></ul>`,
    how: ['Pilih templat yang cocok dengan isi videonya.', 'Ketuk kotak foto, isi dengan fotomu, lalu pilih <strong>Hapus latar</strong>.', 'Ganti tulisannya, maksimal empat kata.', 'Klik <strong>Simpan</strong>, pilih JPG ukuran 3x untuk hasil 4K.'],
    faq: [WM, ['Thumbnail saya ditolak karena terlalu besar', 'Simpan sebagai JPG dan turunkan kualitasnya ke 80 sampai 90 persen. Lewat laptop YouTube menerima file sampai 50 MB, lewat HP batasnya lebih kecil.'], ['Bisa mengambil gambar dari videonya?', 'Bisa, lewat <a href="video-ke-jpg.html">Video ke JPG</a>. Ambil beberapa bingkai, pilih yang paling jelas, lalu buka di sini.'], HAPUS, LANJUT],
    terkait: ['desain-gambar', 'video-ke-jpg', 'edit-video', 'hapus-background', 'ukuran-konten'],
  }),
  alat({
    id: 'buat-quotes', ikon: 'quote', name: 'Buat Quotes Gambar', short: 'Kata-kata bijak jadi gambar yang siap diposting.', kata: 'buat quotes online gambar quotes aesthetic template quotes kata kata bijak motivasi quotes maker kartu cuitan quotes islami galau caption gambar',
    title: 'Buat Quotes Gambar Online, Templat Aesthetic Gratis', desc: 'Tulis kata-katamu, pilih gaya: malam, buku tulis, neon, pastel, atau di atas foto. Langsung jadi gambar feed dan story tanpa watermark.',
    atur: { kat: 'quotes', panel: 'templat' }, panel: panel('buat-quotes', { uk: ['feed', 'kotak', 'story'], foto: 'Tulis di atas foto sendiri' }),
    how: ['Pilih gaya, lalu ketuk tulisannya dan ganti dengan kata-katamu.', 'Atur huruf, warna, dan latar. Foto sendiri juga bisa jadi latar.', 'Klik <strong>Simpan</strong>. Untuk versi story, ganti ukurannya lewat tombol ukuran di atas.'],
    faq: [['Boleh memakai kutipan orang lain?', 'Boleh untuk kutipan pendek, asal nama penulisnya ditulis dan bunyinya tidak diubah. Lirik lagu dan puisi utuh dilindungi hak cipta, jadi mintalah izin dulu.'], ['Bagaimana membuat banyak quotes sekaligus?', 'Tulis <strong>{isi}</strong> dan <strong>{nama}</strong> di desainnya, buka <strong>Isi massal</strong>, lalu tempel daftar kutipan dari Excel. Hasilnya satu ZIP berisi semua gambar.'], WM, LANJUT, PRIV],
    terkait: ['desain-gambar', 'template-story', 'huruf-aesthetic', 'teks-di-foto', 'buat-caption'],
  }),
  alat({
    id: 'kartu-ucapan', ikon: 'gift', name: 'Kartu Ucapan Digital', short: 'Lebaran, Ramadan, Natal, ulang tahun, wisuda, dan duka cita.', kata: 'kartu ucapan online ucapan idul fitri 1448 h ucapan lebaran 2027 kartu ucapan ramadan 2027 selamat natal tahun baru 2027 imlek nyepi ulang tahun wisuda pernikahan bela sungkawa turut berduka cita template ucapan kantor',
    title: 'Kartu Ucapan Digital: Lebaran, Ramadan, Ulang Tahun', desc: 'Templat ucapan Idulfitri 1448 H, Ramadan, Iduladha, Natal, tahun baru, HUT RI, ulang tahun, wisuda, dan duka cita. Ganti nama dan foto, langsung kirim.',
    atur: { kat: 'ucapan', panel: 'templat' }, panel: panel('kartu-ucapan', { uk: ['feed', 'story', 'kotak'], foto: 'Pakai foto keluarga sebagai latar' }),
    isi: `<h2>Hari besar 2027</h2>${tbl(['Hari', 'Tanggal'], [['Tahun Baru Imlek 2578', '6 Februari 2027'], ['Awal Ramadan 1448 H', 'sekitar 8 Februari 2027'], ['Nyepi, Tahun Baru Saka 1949', '8 Maret 2027'], ['Idulfitri 1448 H', '10–11 Maret 2027'], ['Iduladha 1448 H', '17 Mei 2027'], ['Waisak 2571', '20 Mei 2027'], ['HUT RI ke-82', '17 Agustus 2027'], ['Natal', '25 Desember 2027']])}<p class="hint">Awal Ramadan dan hari raya Islam menunggu sidang isbat, jadi tanggal di kartunya sebaiknya diisi setelah diumumkan.</p>`,
    how: ['Pilih kartu sesuai harinya.', 'Ganti nama, dan isi fotonya kalau ada.', 'Klik <strong>Simpan</strong> lalu <strong>Bagikan</strong> untuk mengirim langsung ke WhatsApp dari HP.'],
    faq: [['Bisa memakai logo kantor?', 'Bisa. Pilih <strong>Foto</strong>, buka logonya, lalu seret ke pojok. Logo PNG berlatar transparan hasilnya paling rapi.'], ['Bagaimana mengirim ucapan dengan nama penerima berbeda-beda?', 'Tulis <strong>{nama}</strong> di kartunya, buka <strong>Isi massal</strong>, tempel daftar nama dari Excel, lalu unduh ZIP. Tiap orang dapat kartu atas namanya sendiri.'], WM, LANJUT, PRIV],
    terkait: ['desain-gambar', 'buat-undangan', 'template-story', 'link-wa', 'twibbon'],
  }),
  alat({
    id: 'buat-poster', ikon: 'megaphone', name: 'Poster & Pamflet', short: 'Acara, promo, lomba, kajian, lowongan, sampai pengumuman.', kata: 'buat poster online gratis pamflet online flyer brosur template poster acara lomba 17 agustus pamflet pengajian poster lowongan kerja pengumuman desain poster keren promosi jualan umkm',
    title: 'Buat Poster dan Pamflet Online Gratis, Siap Cetak', desc: 'Templat poster promo, lomba, kajian, konser, lowongan, webinar, dan pengumuman. Ubah tulisannya, simpan PDF A4 siap cetak atau gambar untuk WhatsApp.',
    atur: { kat: 'poster', panel: 'templat' }, panel: panel('buat-poster', { uk: ['a4', 'a5', 'f4', 'feed', 'story'] }),
    isi: '<h2>Isi poster yang lengkap</h2><p>Sebelum dibagikan, pastikan kelima hal ini ada: acaranya apa, kapan, di mana, untuk siapa, dan ke nomor mana orang bertanya. Tanggal ditulis dengan nama hari supaya tidak salah baca. Kalau pendaftarannya online, tempel <strong>Kode QR</strong> supaya orang tidak perlu mengetik alamatnya.</p>',
    how: ['Pilih templat, atau mulai dari kertas A4 kosong.', 'Ganti judul, tanggal, tempat, dan nomor kontak.', 'Klik <strong>Simpan</strong>. Pilih PDF 2x untuk dicetak, JPG untuk dibagikan.'],
    faq: [['Bisa dicetak di F4?', 'Bisa. Ketuk tombol ukuran di atas, pilih <strong>F4 tegak</strong>, isinya menyesuaikan. Lalu simpan sebagai PDF.'], ['Printer saya menyisakan tepi putih', 'Hampir semua printer rumahan begitu. Pilih cetak tanpa tepi (borderless) kalau ada, atau buat pinggir desainnya polos supaya tepinya tidak mencolok.'], WM, LANJUT, HAPUS],
    terkait: ['desain-gambar', 'buat-spanduk', 'buat-undangan', 'daftar-menu', 'qr-code'],
  }),
  alat({
    id: 'buat-undangan', ikon: 'mail', name: 'Undangan Digital', short: 'Pernikahan, aqiqah, syukuran, ulang tahun, buka bersama.', kata: 'undangan digital gratis undangan online pernikahan undangan aqiqah tasyakuran khitanan ulang tahun anak buka bersama undangan wa gambar template undangan bisa diedit undangan rapat',
    title: 'Undangan Digital Gratis: Nikah, Aqiqah, Ulang Tahun', desc: 'Buat undangan bergambar untuk pernikahan, aqiqah, syukuran, ulang tahun, dan buka bersama. Nama tamu bisa diisi massal dari Excel. Tanpa watermark.',
    atur: { kat: 'undangan', panel: 'templat' }, panel: panel('buat-undangan', { uk: ['story', 'feed', 'a5', 'kotak'] }),
    how: ['Pilih templat undangan, lalu ganti nama, tanggal, dan tempatnya.', 'Supaya tiap tamu dapat undangan bernama, tulis <strong>{nama}</strong>, buka <strong>Isi massal</strong>, dan tempel daftar tamunya.', 'Simpan sebagai gambar untuk WhatsApp, atau PDF untuk dicetak.'],
    faq: [['Bagaimana memasukkan peta lokasi?', 'Salin tautan Google Maps lokasinya, pilih <strong>Kode QR</strong> di studio, tempel tautannya. Tamu tinggal memindai kode itu.'], ['Berapa tamu sekali jalan?', 'Sampai 500 nama. Untuk tamu lebih banyak, bagi dua daftarnya.'], ['Ukuran yang pas untuk WhatsApp?', '1080 × 1920 kalau mau memenuhi layar HP, atau 1080 × 1350 supaya tidak terpotong di pratinjau chat.'], WM, LANJUT, PRIV],
    terkait: ['desain-gambar', 'kartu-ucapan', 'edit-video', 'link-wa', 'qr-code'],
  }),
  alat({
    id: 'buat-sertifikat', ikon: 'award', name: 'Sertifikat Massal', short: 'Satu desain, ratusan nama dari Excel, jadi satu PDF.', kata: 'buat sertifikat online massal sertifikat otomatis dari excel template sertifikat pelatihan webinar piagam penghargaan lomba mail merge sertifikat generator nama banyak sekaligus gratis',
    title: 'Buat Sertifikat Massal dari Excel Online Gratis', desc: 'Desain satu sertifikat, tempel daftar nama dari Excel, dan unduh ratusan sertifikat jadi satu PDF atau ZIP. Gratis, tanpa watermark, datanya tidak diunggah.',
    atur: { kat: 'sertifikat', panel: 'templat' }, panel: panel('buat-sertifikat', { uk: ['a4l', 'a4', 'f4'], foto: 'Pakai blanko sertifikat sendiri' }),
    isi: `<h2>Cara menyiapkan datanya</h2><p>Baris pertama berisi nama kolom, sama dengan yang ditulis di dalam kurung kurawal pada desainnya.</p>${tbl(['nama', 'juara', 'nomor'], [['Budi Santoso', 'Juara 1', '001'], ['Siti Aminah', 'Juara 2', '002'], ['Andi Saputra', 'Peserta', '003']])}<p>Di desain, tulis <strong>{nama}</strong>, <strong>{juara}</strong>, dan <strong>{nomor}</strong> di tempat yang diinginkan. Nama yang panjang otomatis mengecil supaya tetap muat.</p>`,
    how: ['Pilih templat, atau buka gambar blanko sertifikatmu sendiri.', 'Pastikan ada tulisan <strong>{nama}</strong> di tempat nama penerima.', 'Buka <strong>Isi massal</strong>, tempel tabel dari Excel, cek dengan <strong>Lihat contoh</strong>.', 'Klik <strong>Buat PDF</strong> untuk satu file siap cetak, atau <strong>Buat ZIP gambar</strong> untuk dikirim satu per satu.'],
    faq: [['Berapa nama yang bisa diproses?', 'Sampai 500 baris sekali jalan. Seratus sertifikat A4 biasanya selesai di bawah satu menit di laptop.'], ['Bisa untuk tanda tangan elektronik?', 'Bisa menempelkan gambar tanda tangan. Untuk tanda tangan elektronik tersertifikasi, unduh PDF-nya lalu tanda tangani lewat layanan resminya, dan sisakan ruang kosong untuk kode QR-nya.'], ['Bisa memakai blanko dari panitia?', 'Bisa. Buka gambar blankonya lewat kotak di bawah, lalu tambahkan teks {nama} di atasnya.'], WM, PRIV],
    terkait: ['desain-gambar', 'kartu-nama', 'gabung-pdf', 'tanda-tangan-pdf', 'acak-nama'],
  }),
  alat({
    id: 'daftar-menu', ikon: 'utensils', name: 'Daftar Menu & Harga', short: 'Menu warung, kafe, laundry, salon, siap cetak.', kata: 'buat daftar menu makanan online template menu warung kafe daftar harga laundry salon price list katalog produk menu cafe aesthetic bisa diedit cetak a4',
    title: 'Buat Daftar Menu dan Daftar Harga Online, Siap Cetak', desc: 'Templat menu warung, kafe, laundry, dan katalog produk. Ganti nama dan harganya, tambah foto, cetak A4 atau kirim ke pelanggan lewat WhatsApp.',
    atur: { kat: 'menu', panel: 'templat' }, panel: panel('daftar-menu', { uk: ['a4', 'a5', 'feed', 'story'] }),
    how: ['Pilih templat menu atau daftar harga.', 'Ketuk tiap baris untuk mengganti nama dan harga. Baris bisa digandakan dengan Ctrl+D atau tombol Gandakan.', 'Tempel kode QR ke halaman pesan atau WhatsApp kalau perlu, lalu simpan sebagai PDF.'],
    faq: [['Harga naik, harus mulai dari awal?', 'Tidak. Desainnya tersimpan di bagian <strong>Desainmu</strong>. Buka, ganti angkanya, simpan lagi.'], ['Kertas apa yang cocok untuk menu di meja?', 'Art carton 260 gram dilaminasi doff supaya tidak silau dan tahan tumpahan. Untuk ditempel di dinding, art paper 150 gram sudah cukup.'], WM, HAPUS, PRIV],
    terkait: ['desain-gambar', 'buat-poster', 'buat-logo', 'qr-code', 'kalkulator-harga-jual'],
  }),
  alat({
    id: 'template-story', ikon: 'smartphone', name: 'Templat Story', short: 'Story Instagram, WhatsApp, dan TikTok ukuran 9:16.', kata: 'template story instagram status wa aesthetic story qna tanya jawab this or that polling story jualan online shop story ulang tahun jadwal live tiktok ukuran story ig',
    title: 'Templat Story Instagram dan Status WA Gratis', desc: 'Templat story tanya jawab, barang baru, ini atau itu, jadwal live, dan ulang tahun. Ukuran 1080 × 1920, tinggal ganti foto dan tulisannya.',
    atur: { kat: 'story', panel: 'templat' }, panel: panel('template-story', { uk: ['story', 'feed'] }),
    isi: '<h2>Bagian yang aman dari tombol</h2><p>Instagram menutup bagian atas story dengan nama akun dan bagian bawah dengan kolom balasan. Pada ukuran 1080 × 1920, kosongkan sekitar 270 piksel di atas dan 340 piksel di bawah. Kalau gambarnya juga dipakai untuk Reels atau iklan, bagian bawah yang kosong sebaiknya sampai 670 piksel.</p>',
    how: ['Pilih templat story.', 'Isi foto dan tulisannya. Sisakan ruang kalau nanti mau ditempeli stiker Instagram.', 'Klik <strong>Simpan</strong>, atau <strong>Bagikan</strong> langsung dari HP.'],
    faq: [['Bisa dibuat bergerak?', 'Bisa. Di layar simpan, pilih <strong>Jadikan video</strong>. Desainnya diteruskan ke editor video, di sana bisa diberi musik, animasi teks, dan efek.'], ['Desain feed bisa dijadikan story?', 'Bisa. Buka desainnya, ketuk tombol ukuran, pilih <strong>Story</strong>. Isinya menyesuaikan, tinggal dirapikan letaknya.'], WM, LANJUT, PRIV],
    terkait: ['desain-gambar', 'edit-video', 'ukuran-konten', 'buat-quotes', 'foto-jadi-video'],
  }),
  alat({
    id: 'buat-logo', ikon: 'badge-check', name: 'Buat Logo', short: 'Logo usaha dari ikon, tulisan, dan bentuk. PNG transparan.', kata: 'buat logo online gratis logo maker logo olshop logo umkm logo makanan logo keren logo esport logo komunitas logo bulat tulisan melingkar logo transparan png tanpa watermark',
    title: 'Buat Logo Online Gratis, PNG Transparan Tanpa Watermark', desc: `Buat logo usaha, komunitas, atau produk dari 8 templat, ${NI} ikon, dan tulisan melingkar. Unduh PNG transparan resolusi tinggi, tanpa watermark.`,
    atur: { kat: 'logo', panel: 'templat' }, panel: panel('buat-logo', { uk: ['logo', 'logol'], foto: 'Mulai dari gambar atau sketsa sendiri' }),
    isi: '<h2>Logo yang awet dipakai</h2><ul><li>Satu ikon dan satu nama sudah cukup. Slogan panjang tidak terbaca di stiker kecil.</li><li>Paling banyak dua warna, dan coba lihat versi hitam putihnya.</li><li>Kecilkan sampai selebar ibu jari. Kalau masih dikenali, logonya berhasil.</li><li>Cek dulu di <a href="https://pdki-indonesia.dgip.go.id/" rel="noopener">pangkalan data merek DJKI</a> apakah namanya sudah didaftarkan orang lain.</li></ul>',
    how: ['Pilih templat terdekat, ganti namanya.', 'Ganti ikonnya lewat menu <strong>Ikon</strong>, dan warnanya lewat menu <strong>Warna</strong>.', 'Untuk tulisan melingkar, ketuk teksnya, buka <strong>Efek</strong>, geser <strong>Melengkung</strong>.', 'Klik <strong>Simpan</strong>, centang <strong>Latar transparan</strong>, ukuran 3x.'],
    faq: [['Logonya boleh didaftarkan sebagai merek?', 'Tulisan dan susunannya boleh, tetapi ikonnya ikon umum yang juga bisa dipakai orang lain, jadi daya pembedanya lemah. Untuk didaftarkan ke DJKI, sebaiknya ikonnya digambar sendiri atau pakai logo berupa tulisan.'], ['Bagaimana membuat latarnya transparan?', 'Di layar simpan centang <strong>Latar transparan</strong> dan pilih PNG. Kotak warna yang memang bagian dari logo tetap ada.'], ['Bisa jadi file vektor?', 'Belum. Hasilnya PNG sampai 3000 piksel, cukup untuk stiker, kemasan, dan spanduk kecil.'], WM, LANJUT],
    terkait: ['desain-gambar', 'kartu-nama', 'daftar-menu', 'hapus-background', 'gambar-ke-ico'],
  }),
  alat({
    id: 'kartu-nama', ikon: 'id-card', name: 'Kartu Nama & Kartu ID', short: 'Kartu nama, kartu panitia, dan kartu peserta siap cetak.', kata: 'buat kartu nama online gratis template kartu nama id card panitia name tag peserta kartu pelajar kartu anggota ukuran kartu nama 9x5 5 cetak a4 massal excel',
    title: 'Buat Kartu Nama dan ID Card Online, Siap Cetak di A4', desc: 'Desain kartu nama dua sisi dan kartu panitia. Isi nama massal dari Excel, susun otomatis di kertas A4 lengkap dengan garis potong. Gratis.',
    atur: { kat: 'kartu', panel: 'templat' }, panel: panel('kartu-nama', { uk: ['nama', 'idc'] }),
    isi: `<h2>Ukuran yang lazim</h2>${tbl(['Kartu', 'Ukuran', 'Isi per lembar A4'], [['Kartu nama', '9 × 5,5 cm', '10 lembar'], ['Kartu ID, seukuran KTP', '8,6 × 5,4 cm', '10 lembar'], ['Kartu panitia bertali', '5,4 × 8,6 cm', '9 lembar']])}`,
    how: ['Pilih templat, ganti nama, jabatan, dan nomor kontaknya.', 'Untuk panitia atau peserta, tulis <strong>{nama}</strong> dan <strong>{jabatan}</strong>, lalu isi lewat <strong>Isi massal</strong>.', 'Klik <strong>Simpan</strong>, pilih PDF, lalu <strong>Susun penuh di A4</strong> supaya hemat kertas.'],
    faq: [['Kertas apa yang dipakai?', 'Art carton 260 sampai 310 gram untuk kartu nama. Kartu panitia cukup kertas foto lalu dimasukkan ke plastik gantungan.'], ['Bagian belakangnya bagaimana?', 'Tambahkan halaman kedua di studio. Saat dicetak bolak-balik, pilih balik di sisi panjang.'], WM, LANJUT, PRIV],
    terkait: ['desain-gambar', 'buat-sertifikat', 'buat-logo', 'qr-code', 'cetak-foto'],
  }),
  alat({
    id: 'buat-spanduk', ikon: 'flag', name: 'Spanduk & Banner', short: 'Spanduk warung, acara, X-banner, dan sampul media sosial.', kata: 'desain spanduk online gratis template banner warung makan spanduk ukuran 3x1 x banner 60x160 baliho spanduk selamat datang acara banner youtube sampul facebook mmt',
    title: 'Desain Spanduk dan Banner Online Gratis, Siap Cetak', desc: 'Templat spanduk warung, spanduk acara, X-banner, sampul Facebook, dan banner YouTube. Simpan PDF atau JPG besar untuk dibawa ke percetakan.',
    atur: { kat: 'banner', panel: 'templat' }, panel: panel('buat-spanduk', { uk: ['spanduk', 'spanduk2', 'xb', 'baliho', 'fb', 'ytb'] }),
    isi: `<h2>Ukuran spanduk yang sering dipesan</h2>${tbl(['Jenis', 'Ukuran', 'Simpan sebagai'], [['Spanduk warung', '2 × 1 m atau 3 × 1 m', 'JPG 2x'], ['Spanduk jalan', '5 × 1 m atau 6 × 1 m', 'JPG 2x'], ['X-banner', '60 × 160 cm', 'JPG 2x'], ['Baliho kecil', '3 × 4 m', 'JPG 3x']])}<p>Spanduk dilihat dari jauh, jadi 50 sampai 75 titik per inci sudah tajam. File 6000 × 2000 piksel cukup untuk spanduk 3 meter.</p>`,
    how: ['Pilih templat, atau mulai dari ukuran spanduknya.', 'Ganti tulisan dan foto. Usahakan paling banyak tujuh kata besar supaya terbaca dari motor yang lewat.', 'Klik <strong>Simpan</strong>, pilih JPG ukuran 2x, lalu kirim ke percetakan.'],
    faq: [['Percetakan minta format CDR atau AI', 'Kirim saja JPG atau PDF ukuran besar dari sini. Hampir semua percetakan bisa mencetaknya langsung, asal ukurannya disebutkan dan tulisannya sudah benar.'], ['Perlu dilebihkan untuk lipatan?', 'Ya, jaga jarak tulisan sekitar 10 cm dari tepi. Pinggir spanduk biasanya dilipat dan dipasangi mata ayam.'], WM, LANJUT, HAPUS],
    terkait: ['desain-gambar', 'buat-poster', 'buat-logo', 'daftar-menu', 'ukuran-konten'],
  }),
];

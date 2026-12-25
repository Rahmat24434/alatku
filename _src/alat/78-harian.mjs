// Alat harian: transkrip audio, metadata foto, kontak, gabung Excel, kompres MP3, patungan, diskon, dan selisih tanggal.
import { DROP, F, fPilih, fGeser, fIsi, fSeg, CEK, LARI, LU, e } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}', KARTU = '<div class="filecard" data-info hidden></div>', DAFTAR = '<ol class="flist" data-list hidden></ol>', PEMUTAR = '<div class="pemutar" data-pemutar></div>', KET = '<p class="hint" data-ket></p>';
const S = 'audio/*,video/*,.m4a,.opus,.ogg,.oga,.flac,.aac,.amr,.mkv', XL = ['docx-baca.js', 'bentuk.js', 'format-angka.js', 'rumus-excel.js', 'xlsx-pdf.js', 't-csv.js'], AX = '.xlsx,.xlsm,.csv,.tsv,.txt,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv';
const PRIV = ['Datanya diunggah?', 'Tidak. Filenya diolah di browsermu sendiri dan tidak dikirim ke mana pun.'], GAYA = (id) => fPilih(id, 'gaya', 'Bentuk nomor', [['inter', '+62812...'], ['lokal', '0812...'], ['asal', 'Seperti aslinya']], 'inter');

export default [
  {
    id: 'transkrip-audio', cat: 'av', ikon: 'file-text', name: 'Audio ke Teks (Transkrip)', short: 'Rekaman rapat, wawancara, atau video jadi tulisan.', kata: 'transkrip audio ke teks ubah rekaman suara jadi tulisan video ke teks transcribe voice note wawancara rapat kuliah speech to text file mp3 ke teks',
    title: 'Audio ke Teks Online: Transkrip Rekaman dan Video', desc: 'Ubah rekaman rapat, wawancara, kuliah, atau video jadi teks Bahasa Indonesia. Tanpa batas menit, bisa disunting, lalu simpan TXT atau SRT. Gratis di laptop.',
    js: ['media.js', 't-transkrip.js'], malas: ['lapis.js', 'suara.js', 'bunyi.js', 'musik.js', 'foto.js', 'mesin-video.js', 'ucapan.js'],
    panel: `<p class="msg warn" data-tolak hidden>Transkrip dari file butuh Chrome atau Edge versi terbaru di laptop. Di HP, pakai <a href="suara-ke-teks.html">Suara ke Teks</a>: putar rekamannya dari perangkat lain, dan HP yang mendengarkan.</p>
${DROP('transkrip-audio', { judul: 'Pilih rekaman atau video', ket: 'MP3, M4A, WAV, voice note OPUS, MP4, dan lainnya', accept: S })}${KARTU}<div data-kerja hidden>${PEMUTAR}
<div class="opts">${fPilih('transkrip-audio', 'bahasa', 'Bahasa di rekaman', [['id-ID', 'Indonesia'], ['en-US', 'Inggris'], ['ms-MY', 'Melayu'], ['jv-ID', 'Jawa'], ['su-ID', 'Sunda'], ['ar-SA', 'Arab'], ['ja-JP', 'Jepang'], ['ko-KR', 'Korea']], 'id-ID')}${fPilih('transkrip-audio', 'laju', 'Kecepatan mendengarkan', [['1', 'Biasa, paling teliti'], ['1.25', '1,25x'], ['1.5', '1,5x, untuk suara yang jernih']], '1')}</div>${KET}</div>
${LARI('Tulis transkrip')}${P}<p class="msg" data-hidup hidden aria-live="polite"></p>
<div data-hasil hidden>${F('Hasilnya, bisa langsung disunting', '<textarea id="transkrip-audio--isi" rows="14"></textarea>', { untuk: 'transkrip-audio--isi', lebar: true })}<div class="tbtns"><label class="check"><input type="checkbox" id="transkrip-audio--waktu"><span>Tulis waktunya di awal paragraf</span></label><span class="hint" data-jumlah></span></div>
<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin teks</button><button type="button" class="btn btn-ghost" data-txt>Unduh TXT</button><button type="button" class="btn btn-ghost" data-srt>Unduh SRT</button></div></div>`,
    isi: '<h2>Supaya hasilnya lebih tepat</h2><ul><li>Taruh HP perekam dekat dengan orang yang berbicara, jangan di tengah meja yang ramai.</li><li>Kurangi suara kipas dan musik. Rekaman yang sudah terlanjur berisik bisa dibersihkan dulu lewat <a href="hapus-noise-suara.html">Hapus Noise Suara</a>.</li><li>Kalau dua orang berbicara bersamaan, hasilnya pasti tercampur. Sunting bagian itu sambil mendengarkan ulang.</li></ul>',
    how: ['Buka halaman ini di Chrome atau Edge di laptop, lalu pilih rekamannya.', 'Pilih bahasanya dan klik <strong>Tulis transkrip</strong>. Biarkan tabnya terbuka sampai selesai.', 'Rapikan nama orang dan istilah, lalu salin atau unduh.'],
    faq: [['Kenapa rekaman satu jam butuh satu jam?', 'Browser mendengarkannya seperti orang, dari awal sampai akhir. Suaranya tidak terdengar, jadi kamu bisa mengerjakan hal lain asalkan tabnya tidak ditutup. Untuk rekaman jernih, pilih 1,5x.'], ['Rekamannya dikirim ke internet?', 'Filenya tidak diunggah ke Alatku. Tetapi pengenal ucapan milik Chrome dan Edge bisa mengirim suaranya ke server Google atau Microsoft. Untuk rekaman rahasia, jangan pakai alat ini.'], ['Bisa membedakan siapa yang berbicara?', 'Belum. Tambahkan nama pembicaranya sendiri saat menyunting.'], ['Hasilnya untuk notula rapat?', 'Bisa. Salin intinya ke <a href="https://urusanku.id/suratku/notula-rapat/">Notula Rapat</a> di Suratku.']],
    terkait: ['suara-ke-teks', 'subtitle-video', 'rekam-suara', 'hapus-noise-suara', 'video-ke-mp3'],
  },
  {
    id: 'kompres-mp3', cat: 'av', ikon: 'file-audio-2', name: 'Kompres MP3', short: 'Perkecil ukuran lagu atau rekaman, bisa sampai target MB.', kata: 'kompres mp3 perkecil ukuran lagu compress audio kecilkan ukuran rekaman suara mp3 1mb kompres audio wa',
    title: 'Kompres MP3 Online: Perkecil Ukuran Lagu dan Rekaman', desc: 'Perkecil MP3, M4A, atau WAV sampai 90%, atau pilih target 1, 2, 5, atau 10 MB. Banyak file sekaligus, tanpa diunggah. Cocok untuk rekaman rapat dan ceramah.',
    js: ['media.js', 't-media.js'],
    panel: `${DROP('kompres-mp3', { judul: 'Pilih lagu atau rekaman', ket: 'MP3, M4A, WAV, OPUS, OGG. Boleh beberapa sekaligus', accept: S, banyak: true })}${DAFTAR}
<div class="opts">${fPilih('kompres-mp3', 'mutu', 'Seberapa kecil', [['128', '128 kbps, lagu tetap enak didengar'], ['96', '96 kbps, lagu lebih kecil'], ['64', '64 kbps, rekaman ceramah dan rapat'], ['32', '32 kbps, suara orang, paling kecil'], ['m1', 'Paling besar 1 MB'], ['m2', 'Paling besar 2 MB'], ['m5', 'Paling besar 5 MB'], ['m10', 'Paling besar 10 MB'], ['m16', 'Paling besar 16 MB']], '96')}</div>${KET}
${LARI('Kompres')}${P}`,
    how: ['Pilih satu atau beberapa file.', 'Pilih mutunya, atau pilih target ukuran kalau tempat mengunggahnya membatasi MB.', 'Klik <strong>Kompres</strong> lalu unduh.'],
    faq: [['Mutu suaranya turun?', 'Turun sedikit di 128 dan 96 kbps. Di 64 kbps ke bawah, musik terdengar pecah, tetapi suara orang berbicara masih jelas.'], ['Kenapa ada hasil yang mono?', 'Di ukuran sangat kecil, satu saluran terdengar lebih bersih daripada dua. Untuk rekaman suara orang tidak ada bedanya.'], ['Rekaman 2 jam muat di 16 MB?', 'Muat. Pilih target 16 MB, laju datanya dihitung otomatis dari panjang rekamannya.'], PRIV],
    terkait: ['konversi-mp3', 'potong-mp3', 'kompres-video', 'video-ke-mp3', 'transkrip-audio'],
  },
  {
    id: 'info-foto', cat: 'img', ikon: 'map-pin-off', name: 'Cek & Hapus Metadata Foto', short: 'Lihat lokasi, tanggal, dan kamera di foto, lalu hapus.', kata: 'cek lokasi foto hapus lokasi foto metadata foto exif viewer cek tanggal foto diambil hapus exif remover gps foto info kamera',
    title: 'Cek Lokasi dan Metadata Foto, Lalu Hapus EXIF', desc: 'Lihat lokasi GPS, tanggal, dan HP yang tersimpan di dalam foto, lalu hapus supaya aman dibagikan. Gambar tidak diolah ulang, mutunya tetap. Banyak foto sekaligus.',
    js: ['foto.js', 't-metafoto.js'],
    panel: `${DROP('info-foto', { ket: 'JPG, PNG, WebP, atau HEIC. Boleh banyak sekaligus', banyak: true })}<div class="mt-daftar" data-kartu></div>
${LARI('Hapus metadata')}${P}`,
    isi: '<h2>Kenapa perlu dihapus sebelum dibagikan</h2><p>Kamera HP bisa menyimpan titik koordinat di setiap foto. Kalau foto barang jualan diambil di rumah lalu dikirim sebagai file, penerimanya bisa mengetahui alamat rumahmu. Hal yang sama berlaku untuk foto anak dan foto lokasi kerja.</p><p>Foto yang dikirim biasa lewat WhatsApp dan yang diunggah ke Instagram umumnya sudah dibersihkan aplikasinya. Yang perlu diperhatikan adalah foto yang dikirim sebagai <strong>dokumen</strong>, lewat surel, atau diunggah ke Google Drive dan situs web.</p>',
    how: ['Pilih fotonya. Isi metadatanya langsung terlihat, termasuk lokasinya di peta.', 'Klik <strong>Hapus metadata</strong>.', 'Unduh foto yang sudah bersih.'],
    faq: [['Foto saya tidak menampilkan lokasi', 'Berarti lokasinya memang tidak disimpan, atau sudah dihapus aplikasi yang pernah mengirimnya. Foto dari WhatsApp hampir selalu begitu.'], ['Bisa mengetahui kapan foto diambil?', 'Bisa kalau file aslinya masih utuh. Tetapi tanggal di metadata mudah diubah, jadi jangan dijadikan satu-satunya bukti.'], ['Mutu fotonya turun?', 'Tidak. Untuk JPG, PNG, dan WebP, hanya catatannya yang dibuang dan gambarnya disalin apa adanya. HEIC diubah dulu ke JPG.'], ['Cara mematikan lokasi di kamera?', 'Buka pengaturan aplikasi Kamera, lalu matikan Tag lokasi. Di iPhone, buka Pengaturan, Privasi, Layanan Lokasi, Kamera.'], PRIV],
    terkait: ['kompres-gambar', 'sensor-foto', 'watermark-foto', 'heic-ke-jpg', 'ubah-ukuran-gambar'],
  },
  {
    id: 'excel-ke-vcf', cat: 'doc', ikon: 'contact-round', name: 'Excel ke Kontak HP (VCF)', short: 'Simpan ratusan nomor ke kontak HP sekaligus.', kata: 'excel ke vcf import kontak dari excel ke hp simpan banyak nomor sekaligus csv ke vcf kontak android iphone wa blast wali murid convert contact',
    title: 'Excel ke VCF: Simpan Banyak Kontak ke HP Sekaligus', desc: 'Tempel daftar nama dan nomor dari Excel, langsung jadi file kontak VCF untuk Android dan iPhone. Nomor 08 diubah ke +62 dan yang ganda dibuang otomatis.',
    js: ['xlsx-tulis.js', 't-data.js'], malas: XL,
    panel: `${F('Tempel dari Excel: kolom nama dan nomor', '<textarea id="excel-ke-vcf--tempel" rows="5" placeholder="Ibu Siti&#9;081234567890&#10;Bapak Ahmad&#9;0852-1234-5678"></textarea>', { untuk: 'excel-ke-vcf--tempel', lebar: true })}
${DROP('excel-ke-vcf', { judul: 'Atau pilih file Excel atau CSV', ket: 'XLSX atau CSV', accept: AX, kelas: 'kecil' })}
<div data-kerja hidden><div class="opts">${fPilih('excel-ke-vcf', 'k-nama', 'Kolom nama', [], '')}${fPilih('excel-ke-vcf', 'k-nomor', 'Kolom nomor', [], '')}${fPilih('excel-ke-vcf', 'k-instansi', 'Kolom instansi', [], '')}${fPilih('excel-ke-vcf', 'k-surel', 'Kolom surel', [], '')}${fIsi('excel-ke-vcf', 'awal', 'Tambahan di depan nama', '', { contoh: 'Wali 7A', maks: 30 })}${fIsi('excel-ke-vcf', 'akhir', 'Tambahan di belakang nama', '', { contoh: '2027', maks: 30 })}${GAYA('excel-ke-vcf')}</div>
<div class="tbtns">${CEK('excel-ke-vcf', 'judul', 'Baris pertama adalah judul kolom')}${CEK('excel-ke-vcf', 'unik', 'Lewati nomor yang ganda', true)}</div>${KET}<div class="gulung" data-pra></div></div>
${LARI('Buat file kontak')}${P}`,
    isi: '<h2>Memasukkan ke HP</h2><ol><li>Kirim file VCF ke HP, misalnya lewat chat WhatsApp ke nomor sendiri sebagai dokumen.</li><li>Ketuk filenya, pilih aplikasi <strong>Kontak</strong>, lalu pilih akun tempat menyimpannya.</li><li>Di iPhone, buka filenya lalu ketuk <strong>Tambahkan semua kontak</strong>.</li></ol><p>Kalau ingin mudah dihapus lagi nanti, beri tambahan di depan nama, misalnya <strong>Wali 7A</strong>. Tinggal cari kata itu, pilih semua, lalu hapus.</p>',
    how: ['Salin dua kolom dari Excel, tempel di kotak paling atas. Atau pilih filenya.', 'Periksa kolom nama dan nomornya. Keduanya ditebak otomatis.', 'Klik <strong>Buat file kontak</strong>, kirim ke HP, lalu buka.'],
    faq: [['Nomor di Excel saya kehilangan angka 0 di depan', 'Tidak masalah. Nomor yang mulai dengan 8 otomatis dianggap nomor Indonesia dan diberi +62.'], ['Berapa banyak kontak yang bisa dimasukkan?', 'Ribuan pun bisa. Di HP lama, bagi jadi beberapa file berisi 500 kontak supaya tidak macet.'], ['Boleh untuk mengirim pesan massal?', 'Pakai untuk orang yang memang mengenalmu. Mengirim pesan ke banyak nomor asing bisa membuat akun WhatsApp diblokir.'], PRIV],
    terkait: ['vcf-ke-excel', 'link-wa', 'ubah-08-jadi-62', 'gabung-excel', 'csv-ke-excel'],
  },
  {
    id: 'vcf-ke-excel', cat: 'doc', ikon: 'book-user', name: 'Kontak HP ke Excel (VCF)', short: 'Daftar kontak HP jadi tabel Excel yang rapi.', kata: 'vcf ke excel convert vcf to excel ekspor kontak hp ke excel file kontak dibuka di laptop buka file vcf kontak android iphone csv',
    title: 'VCF ke Excel: Ubah Kontak HP Jadi Tabel', desc: 'Buka file kontak VCF dari Android atau iPhone dan ubah jadi tabel Excel berisi nama, nomor, surel, dan instansi. Kontak ganda dibuang, nomor dirapikan.',
    js: ['xlsx-tulis.js', 't-data.js'],
    panel: `${DROP('vcf-ke-excel', { judul: 'Pilih file VCF', ket: 'Hasil ekspor dari aplikasi Kontak. Boleh beberapa', accept: '.vcf,text/vcard,text/x-vcard', banyak: true })}
<div data-kerja hidden><div class="opts">${GAYA('vcf-ke-excel')}</div><div class="tbtns">${CEK('vcf-ke-excel', 'unik', 'Buang kontak ganda', true)}${CEK('vcf-ke-excel', 'urut', 'Urutkan menurut nama', true)}</div>${KET}<div class="gulung" data-pra></div></div>
${LARI('Ubah ke Excel')}${P}`,
    isi: `<h2>Mengambil file VCF dari HP</h2>${tbl(['HP', 'Caranya'], [['Android', 'Buka Kontak, pilih Perbaiki dan kelola, lalu Ekspor ke file.'], ['Samsung', 'Buka Kontak, menu tiga garis, Kelola kontak, lalu Ekspor kontak.'], ['iPhone', 'Buka Kontak, ketuk Daftar, tahan Semua Kontak, lalu Ekspor.'], ['Google Kontak', 'Buka contacts.google.com di laptop, klik Ekspor, pilih vCard.']])}`,
    how: ['Ekspor kontak dari HP jadi file VCF, lalu kirim ke perangkat ini.', 'Pilih filenya. Isinya langsung terlihat.', 'Klik <strong>Ubah ke Excel</strong> lalu unduh.'],
    faq: [['Foto kontaknya ikut?', 'Tidak. Yang diambil nama, nomor, surel, instansi, jabatan, alamat, dan catatan.'], ['Nomor di Excel berubah jadi 6,28E+12', 'Tidak akan terjadi di file ini, karena nomornya disimpan sebagai teks.'], PRIV],
    terkait: ['excel-ke-vcf', 'excel-ke-csv', 'gabung-excel', 'ubah-08-jadi-62'],
  },
  {
    id: 'gabung-excel', cat: 'doc', ikon: 'table-2', name: 'Gabung File Excel', short: 'Satukan banyak file Excel jadi satu tabel.', kata: 'gabung file excel menggabungkan beberapa file excel jadi satu merge excel gabung sheet excel rekap data satukan csv rekapitulasi',
    title: 'Gabung File Excel Jadi Satu Tabel atau Satu File', desc: 'Satukan puluhan file Excel atau CSV jadi satu tabel. Kolom dicocokkan dari judulnya walau urutannya beda, baris kembar bisa dibuang, tanpa rumus dan makro.',
    js: ['xlsx-tulis.js', 't-data.js'], malas: XL,
    panel: `${DROP('gabung-excel', { judul: 'Pilih file Excel atau CSV', ket: 'XLSX atau CSV, boleh banyak sekaligus', accept: AX, banyak: true })}${DAFTAR}
<div data-kerja hidden>${fSeg('cara', 'Cara menggabung', [['susun', 'Satu tabel, disusun ke bawah'], ['lembar', 'Satu file, tiap file jadi lembar']], 'susun')}
<div class="opts">${fPilih('gabung-excel', 'lembar', 'Lembar yang diambil', [['pertama', 'Lembar pertama tiap file'], ['semua', 'Semua lembar']], 'pertama')}${fIsi('gabung-excel', 'judul', 'Judul kolom ada di baris ke-', '1', { tipe: 'number', min: 0, atas: 50, ket: 'Isi 0 kalau tidak ada judul kolom.' })}</div>
<div class="tbtns" data-when="cara:susun">${CEK('gabung-excel', 'asal', 'Tambah kolom nama file asalnya', true)}${CEK('gabung-excel', 'unik', 'Buang baris yang sama persis')}</div></div>
${LARI('Gabungkan')}${P}`,
    how: ['Pilih semua file yang mau disatukan.', 'Isi di baris berapa judul kolomnya. Kalau ada kop di atas tabel, misalnya judulnya di baris 5, isi 5.', 'Klik <strong>Gabungkan</strong>, periksa cuplikannya, lalu unduh.'],
    faq: [['Urutan kolom tiap file berbeda, bagaimana?', 'Tidak masalah. Kolom dengan judul yang sama disatukan, walau letaknya berbeda. Judul yang ejaannya berbeda dianggap kolom lain, jadi samakan dulu tulisannya.'], ['Rumusnya ikut?', 'Yang diambil hasil hitungannya, bukan rumusnya. Dengan begitu angkanya tidak berubah sesudah pindah tempat.'], ['Warna dan garis tabelnya hilang?', 'Ya, hanya isi dan bentuk angkanya yang dibawa supaya hasilnya seragam.'], ['File .xls lama tidak bisa?', 'Buka di Excel atau Google Drive, simpan ulang sebagai .xlsx, lalu pilih lagi.'], PRIV],
    terkait: ['excel-ke-csv', 'csv-ke-excel', 'excel-ke-pdf', 'kompres-dokumen', 'pdf-ke-excel'],
  },
  {
    id: 'split-bill', cat: 'hit', ikon: 'receipt', name: 'Hitung Patungan (Split Bill)', short: 'Bagi tagihan makan sesuai pesanan, lengkap dengan pajak.', kata: 'split bill online hitung patungan bagi tagihan restoran kalkulator patungan bayar makan bareng pajak service charge',
    title: 'Split Bill Online: Hitung Patungan Sesuai Pesanan', desc: 'Masukkan pesanan dan siapa yang memesan. Pajak, layanan, dan diskon dibagi adil sesuai porsinya, lalu kirim rinciannya ke grup WhatsApp. Tanpa aplikasi.',
    js: ['t-patungan.js'],
    panel: `<div class="field wide"><label class="label" for="split-bill--nama">Siapa saja yang ikut</label><div class="pt-daftar" data-orang></div><div class="baris-tambah"><input type="text" id="split-bill--nama" placeholder="Nama, pisahkan dengan koma" maxlength="200" autocomplete="off"><button type="button" class="btn btn-ghost" data-tambah-orang>Tambah orang</button></div></div>
<div class="field wide"><span class="label">Pesanan, ketuk nama yang ikut memesan</span><ul class="pt-pesanan" data-item></ul><button type="button" class="btn btn-ghost btn-sm" data-tambah-item>+ Tambah pesanan</button></div>
<div class="opts">${fIsi('split-bill', 'pajak', 'Pajak restoran (%)', '10', { tipe: 'text' })}${fIsi('split-bill', 'layanan', 'Biaya layanan (%)', '0', { tipe: 'text' })}${fIsi('split-bill', 'potongan', 'Diskon (Rp)', '')}${fIsi('split-bill', 'lain', 'Ongkir atau parkir (Rp)', '', { ket: 'Dibagi rata.' })}${fPilih('split-bill', 'bulat', 'Bulatkan ke atas', [[1, 'Tidak dibulatkan'], [100, 'Rp100'], [500, 'Rp500'], [1000, 'Rp1.000']], 500)}${fIsi('split-bill', 'bayar', 'Transfer ke mana', '', { contoh: 'Transfer ke BCA 123 a.n. Andi', maks: 120 })}</div>
<div class="k-hasil" data-hasil aria-live="polite"></div>
<div class="actions"><button type="button" class="btn btn-primary" data-wa>Kirim ke WhatsApp</button><button type="button" class="btn btn-ghost" data-salin>Salin rincian</button><button type="button" class="btn btn-ghost" data-baru>Mulai baru</button></div>`,
    how: ['Tulis nama yang ikut makan.', 'Masukkan pesanan dari struk, lalu ketuk nama yang memesannya. Pesanan yang dimakan bersama, nyalakan semua namanya.', 'Isi pajak dan layanan sesuai struk, lalu kirim rinciannya ke grup.'],
    faq: [['Kenapa pajaknya tidak dibagi rata?', 'Supaya adil. Yang memesan lebih banyak menanggung pajak dan layanan lebih besar, sebanding dengan pesanannya.'], ['Berapa pajak restoran di Indonesia?', 'Umumnya 10%, ditetapkan pemerintah daerah. Biaya layanan berbeda tiap restoran, biasanya 5 sampai 10%, dan tertulis di struk.'], ['Kalau dibagi rata saja?', 'Biarkan semua nama menyala di setiap pesanan. Itu bawaannya.']],
    terkait: ['kalkulator-diskon', 'kalkulator-persen', 'link-wa', 'bagi-kelompok', 'kocok-arisan'],
  },
  {
    id: 'kalkulator-diskon', cat: 'hit', kalk: 'kalkulator-diskon', ikon: 'badge-percent', name: 'Kalkulator Diskon', short: 'Harga sesudah diskon ganda, voucher, dan cashback.', kata: 'kalkulator diskon hitung diskon 50% + 20% diskon ganda cara menghitung diskon persen harga setelah diskon cashback shopee tokopedia',
    title: 'Kalkulator Diskon: Diskon Ganda, Voucher, Cashback', desc: 'Hitung harga sesudah diskon, termasuk promo 50% + 20%, voucher, dan cashback dengan batas maksimal. Langsung terlihat hemat berapa rupiah.',
    isi: `<h2>50% + 20% bukan 70%</h2><p>Diskon kedua dihitung dari harga yang sudah dipotong, bukan dari harga awal. Barang Rp100.000 dengan diskon 50% + 20% menjadi Rp50.000, lalu dipotong 20% lagi menjadi Rp40.000. Jadi hematnya 60%.</p>${tbl(['Promo', 'Diskon sebenarnya'], [['20% + 10%', '28%'], ['50% + 10%', '55%'], ['50% + 20%', '60%'], ['50% + 50%', '75%'], ['70% + 20%', '76%']])}`,
    faq: [['Cara cepat menghitung diskon di kepala?', 'Cari 10%-nya dulu dengan menghapus satu angka nol, lalu kalikan. Diskon 30% dari Rp80.000: 10%-nya Rp8.000, dikali tiga menjadi Rp24.000.'], ['Beli 2 gratis 1 itu diskon berapa?', 'Setara 33,3% kalau ketiga barangnya memang kamu butuhkan. Beli 1 gratis 1 setara 50%.'], ['Kenapa cashback saya lebih kecil dari hitungan?', 'Biasanya ada batas maksimal dan minimal belanja. Isi batasnya di kolom Cashback paling banyak.']],
    terkait: ['kalkulator-persen', 'kalkulator-harga-jual', 'split-bill', 'kalkulator-ppn'],
  },
  {
    id: 'selisih-tanggal', cat: 'hit', kalk: 'selisih-tanggal', ikon: 'calendar-range', name: 'Hitung Selisih Tanggal', short: 'Jarak dua tanggal, atau tanggal berapa 40 hari lagi.', kata: 'hitung selisih tanggal menghitung jumlah hari antara dua tanggal 40 hari 100 hari kalkulator tanggal berapa hari lagi date calculator lama bekerja',
    title: 'Hitung Selisih Hari Antara Dua Tanggal Online', desc: 'Hitung jarak dua tanggal dalam hari, minggu, bulan, dan tahun, atau cari tanggal 40, 100, dan 1.000 hari kemudian. Lengkap dengan nama harinya.',
    isi: '<h2>Hari pertama ikut dihitung atau tidak?</h2><p>Tergantung keperluannya. Untuk umur, lama menginap, dan jatuh tempo, hari pertama tidak dihitung. Untuk cuti, sewa per hari, dan lama kegiatan, hari pertama ikut dihitung. Dari tanggal 1 sampai 5 jaraknya empat hari, tetapi kegiatannya berlangsung lima hari.</p>',
    faq: [['Bagaimana menghitung hari kerja tanpa tanggal merah?', 'Pakai <a href="https://urusanku.id/hitungku/kalkulator-hari-kerja.html">Kalkulator Hari Kerja</a> di Hitungku. Libur nasional dan cuti bersama 2026 dan 2027 sudah dimasukkan.'], ['Kapan peringatan 40 dan 100 hari?', 'Menurut kebiasaan, hari wafat dihitung sebagai hari pertama. Pilih Tanggal sesudah, isi 39 untuk 40 hari, 99 untuk 100 hari, dan 999 untuk 1.000 hari.'], ['Kenapa satu bulan kadang 30 dan kadang 31 hari?', 'Bulan dihitung menurut kalender. Dari 15 Januari ke 15 Februari satu bulan, walau jaraknya 31 hari.']],
    terkait: ['hitung-umur', 'hitung-mundur', 'tanggal-hari-ini', 'kalkulator-weton'],
  },
];

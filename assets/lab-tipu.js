/* Lab Keamanan Web: mode "penipuan" — kenali email, situs, tautan, dan pesan palsu. Centang semua tanda bahaya. */
(function (w) {
  'use strict';
  const K = w.LABK, L = K.L;

  L.push({ id: 'tipu-email', n: 'Email "sandi kedaluwarsa"', t: 1, k: 'Lawan penipuan', mode: 'penipuan',
    r: 'Email menyuruh segera memperbarui sandi lewat tautan. Mana saja tanda bahayanya?',
    tugas: 'Baca emailnya, centang semua tanda bahaya, lalu putuskan tindakan.',
    tips: ['Perhatikan alamat pengirim, bukan hanya nama yang ditampilkan.', 'Bandingkan teks tautan dengan tujuan aslinya.', 'Email resmi jarang meminta sandi lewat tautan dan jarang mengancam.'],
    bahan: [{ j: 'email', dari: 'Layanan TI <no-reply@portal-dlnas.lab>', judul: 'PENTING: Sandi Anda kedaluwarsa hari ini', isi: '<p>Yth. Pengguna,</p><p>Akun Anda akan <b>dinonaktifkan dalam 2 jam</b> jika sandi tidak diperbarui sekarang. Klik di bawah dan masukkan sandi lama serta sandi baru Anda.</p><p><a href="http://bit.ly/perbarui-akun">https://portal-dinas.lab/perbarui</a></p><p>Abaikan email ini atas risiko Anda sendiri.</p>' }],
    tanda: [
      ['Alamat pengirim bukan domain resmi (portal-dlnas.lab, huruf l diganti)', 1, 'Domain menyerupai yang asli — tanda khas phishing.'],
      ['Menakut-nakuti dengan tenggat 2 jam', 1, 'Urgensi dibuat-buat agar korban tak sempat berpikir.'],
      ['Teks tautan dan tujuan aslinya berbeda (tertulis portal-dinas.lab, mengarah ke bit.ly)', 1, 'Tujuan asli disembunyikan di balik teks yang meyakinkan.'],
      ['Meminta memasukkan sandi lewat tautan email', 1, 'Layanan resmi tidak meminta sandi lewat tautan.'],
      ['Sapaan umum "Yth. Pengguna", bukan nama Anda', 1, 'Dikirim massal, bukan khusus untuk Anda.'],
      ['Email ditulis dalam bahasa Indonesia', 0, 'Bahasa bukan tanda bahaya.'],
      ['Ada kata "akun" di dalamnya', 0, 'Kata biasa; bukan tanda apa-apa.']
    ],
    kode: 'LAB{kenali-email-phishing}', jelas: 'Email ini phishing: domain pengirim menyerupai yang asli, memakai ancaman dan tenggat, menyembunyikan tujuan tautan, dan meminta sandi. Satu saja tanda ini sudah cukup untuk curiga.',
    tanya: 'Apa yang sebaiknya dilakukan?', fix: [['Klik tautannya untuk memastikan', 0, 'Jangan. Membuka tautan phishing justru langkah yang mereka inginkan.'], ['Jangan klik; buka portal lewat alamat resmi yang diketik sendiri, lalu laporkan email ke tim TI/CSIRT', 1, 'Betul. Verifikasi lewat jalur resmi dan laporkan.'], ['Balas email menanyakan apakah ini asli', 0, 'Penipu akan menjawab "asli"; balasan tak membuktikan apa pun.']],
    lap: ['Email phishing penggantian sandi', 'Sedang', 'Email menyerupai layanan resmi, memakai urgensi, dan meminta sandi lewat tautan menyesatkan.', 'Jangan klik; verifikasi lewat alamat resmi, laporkan ke tim keamanan, dan aktifkan verifikasi 2 langkah.'] });

  L.push({ id: 'tipu-url', n: 'Alamat yang menyamar', t: 2, k: 'Lawan penipuan', mode: 'penipuan',
    r: 'Sebuah tautan tampak menuju bank. Benarkah tujuannya bank itu?',
    tugas: 'Periksa alamatnya, centang semua yang mencurigakan, lalu putuskan.',
    tips: ['Domain yang sebenarnya adalah bagian tepat sebelum garis miring pertama, dibaca dari kanan nama sebelum /.', 'Nama yang meyakinkan bisa ditaruh sebagai subdomain atau folder.', 'Gembok HTTPS hanya berarti sambungan terenkripsi, bukan bahwa situsnya tepercaya.'],
    bahan: [{ j: 'url', gembok: true, url: 'https://bank-bri.co.id.akun-aman.ru/login' }, { j: 'teks', isi: '<p>Alamat resmi bank tersebut adalah <b>bri.co.id</b>.</p>' }],
    tanda: [
      ['Domain sebenarnya adalah akun-aman.ru, bukan bank-bri.co.id', 1, 'Nama bank hanya ditaruh sebagai subdomain; domain asli di paling kanan.'],
      ['Memakai akhiran negara lain (.ru) untuk situs bank Indonesia', 1, 'Tidak cocok dengan bank dalam negeri.'],
      ['Nama bank ditaruh di depan untuk meyakinkan', 1, 'Trik umum menyusun subdomain yang mirip.'],
      ['Ada gembok HTTPS', 0, 'HTTPS hanya soal enkripsi; situs penipu pun bisa punya gembok.'],
      ['Alamatnya memakai huruf kecil', 0, 'Bukan tanda apa-apa.']
    ],
    kode: 'LAB{baca-domain-asli}', jelas: 'Domain asli dibaca dari bagian paling kanan sebelum garis miring pertama: di sini akun-aman.ru, bukan bank-bri.co.id. Nama bank hanya subdomain yang dipasang untuk menipu. Gembok HTTPS tidak membuktikan situs itu resmi.',
    tanya: 'Apa yang sebaiknya dilakukan?', fix: [['Masuk saja karena ada gembok', 0, 'Gembok bukan bukti situs resmi.'], ['Jangan masukkan apa pun; buka situs bank lewat alamat resmi yang diketik sendiri atau aplikasi resminya', 1, 'Betul. Jangan percaya tautan; datang lewat jalur resmi.'], ['Masukkan data palsu untuk mengetesnya', 0, 'Berisiko dan tidak perlu; cukup tinggalkan.']],
    lap: ['Tautan domain menyamar (lookalike)', 'Sedang', 'Tautan menaruh nama bank sebagai subdomain dari domain asing untuk menyesatkan.', 'Ajari pembacaan domain dari kanan, jangan andalkan HTTPS sebagai bukti, dan akses layanan lewat alamat resmi.'] });

  L.push({ id: 'tipu-login', n: 'Halaman masuk tiruan', t: 2, k: 'Lawan penipuan', mode: 'penipuan',
    r: 'Halaman ini mirip portal pegawai. Apa yang membuatnya mencurigakan?',
    tugas: 'Perhatikan alamat dan isi halamannya, centang tanda bahaya, lalu putuskan.',
    tips: ['Lihat alamat di bilah, bukan tampilannya.', 'Perhatikan data apa saja yang diminta sekaligus.', 'Situs resmi tidak meminta sandi lama, sandi baru, dan kode OTP sekaligus di satu halaman.'],
    bahan: [{ j: 'url', gembok: true, url: 'https://portal-dinas.lab.masuk-akun.000webhost.app/' }, { j: 'other', isi: '<div class="lk-kartu"><h3>Masuk Portal Pegawai</h3><p>Masukkan data Anda untuk verifikasi:</p><p>Nama pengguna</p><p>Sandi</p><p>Kode OTP dari SMS</p><p>Nomor rekening (untuk pencairan tunjangan)</p><button>Masuk</button></div>' }],
    tanda: [
      ['Domain asli adalah 000webhost.app (penyedia hosting gratis), bukan portal dinas', 1, 'Nama dinas hanya ditaruh di depan; domain asli di kanan.'],
      ['Meminta kode OTP di halaman, padahal OTP untuk sekali pakai pribadi', 1, 'OTP tidak boleh dimasukkan ke mana pun selain aplikasi resmi.'],
      ['Meminta nomor rekening saat login', 1, 'Login tidak ada hubungannya dengan nomor rekening.'],
      ['Ada tombol "Masuk"', 0, 'Tombol biasa; bukan tanda.'],
      ['Judulnya "Masuk Portal Pegawai"', 0, 'Judul bisa ditiru; bukan tanda bahaya sendiri.']
    ],
    kode: 'LAB{halaman-login-palsu}', jelas: 'Halaman ini palsu: dihosting di layanan gratis dengan nama dinas sekadar ditempel di depan, dan meminta OTP serta nomor rekening yang tak ada kaitannya dengan login. Halaman resmi tidak pernah mengumpulkan semua itu sekaligus.',
    tanya: 'Apa yang sebaiknya dilakukan?', fix: [['Isi datanya, nanti kalau aneh tinggal ganti sandi', 0, 'Begitu dikirim, data sudah di tangan penipu.'], ['Tutup halaman, laporkan tautannya, dan akses portal lewat alamat resmi', 1, 'Betul. Jangan isi apa pun dan laporkan.'], ['Isi dengan data asli tapi OTP ngawur', 0, 'Nama dan sandi aslinya tetap bocor.']],
    lap: ['Halaman login tiruan', 'Tinggi', 'Halaman meniru portal pegawai di hosting gratis dan mengumpulkan sandi, OTP, serta nomor rekening.', 'Laporkan dan minta penghapusan, ajari pengecekan alamat, dan aktifkan verifikasi 2 langkah berbasis aplikasi.'] });

  L.push({ id: 'tipu-sertifikat', n: 'Sertifikat yang janggal', t: 3, k: 'Lawan penipuan', mode: 'penipuan',
    r: 'Browser menampilkan rincian sertifikat sebuah situs. Ada yang tidak beres?',
    tugas: 'Periksa rincian sertifikat, centang yang mencurigakan, lalu putuskan.',
    tips: ['Cocokkan nama pada sertifikat dengan situs yang kamu buka.', 'Perhatikan penerbit dan masa berlakunya.', 'Sertifikat yang diterbitkan sendiri (self-signed) tidak dijamin pihak tepercaya.'],
    bahan: [{ j: 'sertifikat', rows: [['Diterbitkan untuk', 'portal-dinasku.lab'], ['Situs yang dibuka', 'portal-dinas.lab'], ['Penerbit', 'Diterbitkan sendiri (self-signed)'], ['Berlaku sejak', '2 hari lalu'], ['Berlaku sampai', 'kemarin (kedaluwarsa)'], ['Algoritma kunci', 'RSA 2048-bit']] }],
    tanda: [
      ['Nama pada sertifikat (portal-dinasku.lab) berbeda dari situs yang dibuka (portal-dinas.lab)', 1, 'Sertifikat untuk domain lain — tanda penyamaran atau salah pasang.'],
      ['Diterbitkan sendiri, bukan oleh otoritas tepercaya', 1, 'Tidak ada pihak tepercaya yang menjaminnya.'],
      ['Sudah kedaluwarsa', 1, 'Sertifikat kedaluwarsa tidak boleh dipercaya.'],
      ['Baru dibuat 2 hari lalu', 1, 'Sertifikat yang sangat baru untuk situs penting patut dicurigai bersama tanda lain.'],
      ['Memakai RSA 2048-bit', 0, 'Itu ukuran kunci yang wajar dan aman.']
    ],
    kode: 'LAB{periksa-sertifikat}', jelas: 'Sertifikat ini janggal di banyak sisi: namanya untuk domain lain, diterbitkan sendiri, dan sudah kedaluwarsa. Peringatan sertifikat dari browser sebaiknya tidak dilewati begitu saja.',
    tanya: 'Apa yang sebaiknya dilakukan?', fix: [['Klik "lanjutkan saja" dan abaikan peringatan', 0, 'Peringatan sertifikat justru tanda untuk berhenti.'], ['Jangan lanjutkan; pastikan alamat benar dan laporkan ke pengelola situs', 1, 'Betul. Hentikan dan verifikasi lewat jalur resmi.'], ['Hapus sertifikat dari komputer', 0, 'Bukan solusi; masalahnya di sisi situs.']],
    lap: ['Sertifikat TLS tidak sah', 'Sedang', 'Sertifikat diterbitkan untuk domain lain, self-signed, dan kedaluwarsa.', 'Jangan lewati peringatan sertifikat; verifikasi alamat, dan perbaiki/menata ulang sertifikat resmi di sisi server.'] });

  L.push({ id: 'tipu-wa', n: 'Pesan "dari pimpinan"', t: 1, k: 'Lawan penipuan', mode: 'penipuan',
    r: 'Nomor baru mengaku pimpinan dan minta tolong mendesak. Mana tanda bahayanya?',
    tugas: 'Baca percakapannya, centang tanda bahaya, lalu putuskan.',
    tips: ['Perhatikan nomor yang tidak dikenal mengaku orang yang kamu kenal.', 'Permintaan mendesak + rahasia adalah pola klasik penipuan.', 'Permintaan membeli voucher atau memberi kode adalah bendera merah besar.'],
    bahan: [{ j: 'pesan', nama: '+62 8xx (nomor baru)', baris: [['k', 'Selamat pagi, ini saya Pak Kadis. Nomor lama saya hilang.'], ['k', 'Kamu lagi tidak sibuk kan? Ada hal penting dan rahasia, jangan beri tahu yang lain dulu.'], ['k', 'Tolong belikan 10 voucher pulsa @100rb sekarang, nanti saya ganti. Kirim kodenya ke sini ya.'], ['k', 'Ini mendesak, tolong cepat.']] }],
    tanda: [
      ['Nomor baru tak dikenal mengaku pimpinan', 1, 'Mengaku orang yang kamu kenal dari nomor asing adalah pola penipuan.'],
      ['Minta dirahasiakan dari yang lain', 1, 'Agar kamu tidak sempat memverifikasi.'],
      ['Minta dibelikan voucher dan dikirim kodenya', 1, 'Permintaan voucher/pulsa hampir selalu penipuan.'],
      ['Mendesak agar cepat', 1, 'Tekanan waktu mematikan kehati-hatian.'],
      ['Menyapa "Selamat pagi"', 0, 'Sapaan biasa; bukan tanda.']
    ],
    kode: 'LAB{jangan-beli-voucher}', jelas: 'Ini penipuan "pimpinan palsu": nomor asing mengaku atasan, minta dirahasiakan, menekan waktu, dan ujungnya minta voucher. Begitu kode voucher dikirim, uangnya hilang dan sulit dilacak.',
    tanya: 'Apa yang sebaiknya dilakukan?', fix: [['Belikan dulu, nanti dikonfirmasi', 0, 'Begitu kode dikirim, uang hilang.'], ['Jangan beli; hubungi pimpinan lewat nomor resmi yang sudah diketahui untuk memastikan', 1, 'Betul. Verifikasi lewat kontak resmi yang sudah kamu punya.'], ['Balas menanyakan nama lengkap dan jabatan', 0, 'Penipu mudah menjawab; tidak membuktikan apa-apa.']],
    lap: ['Penipuan peniruan pimpinan via pesan', 'Sedang', 'Nomor asing mengaku pimpinan dan meminta pembelian voucher secara mendesak dan rahasia.', 'Verifikasi lewat kontak resmi, jangan pernah kirim kode voucher/OTP, dan sebarkan kesadaran pola ini ke staf.'] });

  L.push({ id: 'tipu-loker', n: 'Tawaran kerja yang memungut biaya', t: 1, k: 'Lawan penipuan', mode: 'penipuan',
    r: 'Tawaran kerja datang tanpa melamar, gaji besar, tapi ada syaratnya. Mana tanda bahayanya?',
    tugas: 'Baca tawarannya, centang tanda bahaya, lalu putuskan.',
    tips: ['Perhatikan apakah kamu memang pernah melamar.', 'Lowongan resmi tidak memungut biaya dari pelamar.', 'Perhatikan alamat email dan data yang diminta di awal.'],
    bahan: [{ j: 'email', dari: 'HRD Rekrutmen <rekrutmen.bumn2027@gmail.com>', judul: 'SELAMAT! Anda Lolos Tahap Akhir', isi: '<p>Selamat, Anda terpilih untuk posisi staf dengan gaji Rp12.000.000/bulan tanpa wawancara.</p><p>Untuk proses, segera transfer biaya administrasi dan seragam Rp750.000 ke rekening di bawah, serta kirim foto KTP, nomor rekening, dan PIN ATM Anda hari ini juga.</p>' }],
    tanda: [
      ['Menawarkan kerja padahal tidak pernah melamar', 1, 'Tawaran tiba-tiba tanpa proses adalah pola penipuan loker.'],
      ['Meminta transfer biaya administrasi/seragam', 1, 'Lowongan resmi tidak memungut biaya dari pelamar.'],
      ['Memakai email gmail, bukan domain perusahaan', 1, 'Instansi resmi memakai email domain sendiri.'],
      ['Meminta PIN ATM', 1, 'PIN ATM tidak boleh diberikan kepada siapa pun.'],
      ['Gaji besar tanpa wawancara', 1, 'Terlalu mudah — ciri umpan penipuan.'],
      ['Menyebut posisi "staf"', 0, 'Nama posisi biasa; bukan tanda.']
    ],
    kode: 'LAB{loker-pungut-biaya}', jelas: 'Ini penipuan lowongan: tawaran tiba-tiba, gaji besar tanpa seleksi, memungut biaya, email bukan domain resmi, dan meminta data sangat sensitif seperti PIN ATM. Lowongan asli tidak pernah memungut biaya atau meminta PIN.',
    tanya: 'Apa yang sebaiknya dilakukan?', fix: [['Transfer dulu biar tidak kehilangan kesempatan', 0, 'Itu tujuan penipu; uang akan hilang.'], ['Abaikan, jangan kirim data/uang, dan cek lowongan resmi lewat situs instansi; laporkan bila perlu', 1, 'Betul. Verifikasi ke sumber resmi dan jangan bayar.'], ['Kirim KTP saja dulu, PIN jangan', 0, 'KTP + nomor rekening pun sudah cukup disalahgunakan.']],
    lap: ['Penipuan lowongan kerja berbayar', 'Sedang', 'Tawaran kerja palsu memungut biaya dan meminta data sensitif termasuk PIN ATM.', 'Jangan bayar atau kirim data, verifikasi lowongan di situs resmi instansi, dan laporkan ke kanal pengaduan.'] });

  L.push({ id: 'tipu-bansos', n: 'Tautan "bantuan" yang disebar', t: 2, k: 'Lawan penipuan', mode: 'penipuan',
    r: 'Pesan berantai menjanjikan bantuan dan menyuruh isi data lewat tautan pendek. Mana tanda bahayanya?',
    tugas: 'Baca pesannya, centang tanda bahaya, lalu putuskan.',
    tips: ['Tautan pendek menyembunyikan tujuan aslinya.', 'Program resmi tidak diumumkan lewat pesan berantai yang minta disebar.', 'Perhatikan data apa yang diminta dan ke domain apa.'],
    bahan: [{ j: 'pesan', nama: 'Grup keluarga', baris: [['k', 'INFO RESMI: Bantuan tunai Rp1.200.000 untuk semua warga. Daftar sebelum hari ini!'], ['k', 'Isi NIK, nomor rekening, dan kode OTP di: bit.ly/bansos-cair-2027'], ['k', 'Sebarkan ke 10 grup agar bantuan cepat cair. Jangan sampai terlewat!']] }],
    tanda: [
      ['Tautan pendek menyembunyikan domain tujuan', 1, 'Tujuan asli tidak terlihat sampai diklik.'],
      ['Meminta NIK, nomor rekening, dan OTP lewat tautan', 1, 'Data pribadi dan OTP tidak boleh diisi di tautan sembarangan.'],
      ['Menyuruh menyebarkan ke 10 grup', 1, 'Ciri pesan berantai penipuan agar menyebar luas.'],
      ['Memakai tenggat "sebelum hari ini"', 1, 'Urgensi dibuat-buat.'],
      ['Ditulis dengan huruf kapital "INFO RESMI"', 0, 'Klaim "resmi" justru harus diverifikasi, tapi hurufnya sendiri bukan buktinya.']
    ],
    kode: 'LAB{jangan-sebar-tautan-data}', jelas: 'Pesan berantai ini penipuan: tautan pendek menyembunyikan tujuan, meminta data pribadi dan OTP, menekan waktu, dan menyuruh disebar. Program bantuan resmi diumumkan lewat kanal resmi, bukan rantai pesan.',
    tanya: 'Apa yang sebaiknya dilakukan?', fix: [['Isi dulu, mumpung ada bantuan', 0, 'Data dan OTP akan disalahgunakan.'], ['Jangan isi dan jangan sebar; cek program bantuan di situs/kanal resmi pemerintah', 1, 'Betul. Verifikasi ke sumber resmi dan hentikan rantai.'], ['Teruskan ke grup lain untuk menanyakan', 0, 'Meneruskan justru membantu penyebarannya.']],
    lap: ['Penipuan pendataan berkedok bantuan', 'Sedang', 'Pesan berantai meminta NIK, rekening, dan OTP lewat tautan pendek sambil menekan waktu.', 'Jangan isi atau sebar; verifikasi program lewat kanal resmi dan edukasi warga soal pola ini.'] });
})(typeof window !== 'undefined' ? window : globalThis);

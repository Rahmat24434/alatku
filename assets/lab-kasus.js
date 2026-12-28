/* Lab Keamanan Web: mode "kasus" — tanggap insiden ala CSIRT. Baca bukti, temukan jejak, susun urutan, putuskan tindakan. */
(function (w) {
  'use strict';
  const K = w.LABK, L = K.L;

  L.push({ id: 'kasus-deface', n: 'Halaman depan diganti', t: 2, k: 'Tanggap insiden', mode: 'kasus',
    r: 'Warga melapor halaman depan situs berubah. Telusuri log untuk tahu bagaimana bisa terjadi.',
    tugas: 'Baca bukti, temukan jejak pembobol di log (kode LAB{...}), lalu susun urutan kejadian dan putuskan tindakan.',
    tips: ['Mulai dari laporan warga, lalu cocokkan waktunya dengan log akses.', 'Saring log akses untuk /tema atau /admin. Perhatikan unggahan berkas yang tak biasa.', 'Jejaknya ada di baris unggahan tema.'],
    bukti: [
      { j: 'teks', nama: 'Laporan warga', teks: 'Pukul 09.15, beberapa warga mengirim pesan: halaman depan situs desa berubah jadi tulisan "diretas" dengan latar hitam. Tim diminta cek.' },
      { j: 'log', nama: 'Log akses web', baris: [
        '203.0.113.9 - - [07:58] POST /admin/masuk pengguna=admin 200',
        '203.0.113.9 - - [07:58] GET /admin 200',
        '203.0.113.9 - - [08:01] POST /tema/pasang berkas=tema.php.jpg catatan=LAB{jejak-webshell-tema} 200',
        '203.0.113.9 - - [08:02] GET /berkas/tema/tema.php.jpg 200',
        '198.51.100.7 - - [08:40] GET / 200',
        '203.0.113.9 - - [09:10] POST /berkas/tema/tema.php.jpg cmd=tulis-beranda 200',
        '198.51.100.7 - - [09:16] GET / 200'
      ] },
      { j: 'tabel', nama: 'Akun admin', kolom: ['pengguna', 'sandi', 'login terakhir'], baris: [['admin', 'admin123', '07:58 dari 203.0.113.9'], ['operator', '(kuat)', '3 hari lalu']] }
    ],
    kode: 'LAB{jejak-webshell-tema}',
    jelas: 'Penyerang masuk ke admin dengan sandi lemah (admin123), lalu mengunggah berkas tema yang sebenarnya skrip (tema.php.jpg) dan memakainya untuk menulis ulang halaman depan. Dua lemahnya: sandi admin lemah dan unggahan berkas tidak dibatasi jenisnya.',
    urut: { minta: 'Susun urutan kejadiannya dari awal:', benar: ['Masuk ke /admin dengan sandi lemah', 'Mengunggah berkas tema yang berisi skrip', 'Mengakses berkas skrip itu', 'Memakai skrip untuk menulis ulang halaman depan', 'Warga melihat halaman yang berubah'] },
    putusan: [
      { q: 'Apa yang dilakukan lebih dulu?', pil: [['Hapus semua log biar bersih', 0, 'Jangan. Log adalah bukti dan kebutuhan penelusuran.'], ['Simpan salinan log, lalu nonaktifkan akun admin dan hapus berkas skrip', 1, 'Betul. Amankan bukti dulu, hentikan akses, lalu bersihkan.'], ['Biarkan dulu sampai jam kerja berikutnya', 0, 'Serangan sedang berlangsung; menunda memperbesar dampak.']] },
      { q: 'Perbaikan agar tidak terulang?', pil: [['Ganti nama halaman admin', 0, 'Alamat rahasia bukan pengaman; sandi lemah tetap bisa ditebak.'], ['Sandi admin kuat + 2 langkah, dan unggahan dibatasi jenis & disimpan di luar folder web', 1, 'Betul. Menutup kedua akar masalahnya.'], ['Pasang spanduk "dilarang meretas"', 0, 'Tidak menghentikan siapa pun.']] }
    ],
    lap: ['Perusakan halaman lewat unggahan skrip', 'Kritis', 'Penyerang masuk dengan sandi admin lemah lalu mengunggah berkas yang dijalankan sebagai skrip untuk mengganti halaman depan.', 'Perkuat sandi admin dan aktifkan 2 langkah; batasi jenis unggahan dan simpan di luar folder web; pulihkan halaman dari cadangan bersih.'] });

  L.push({ id: 'kasus-stuffing', n: 'Login beruntun dari sedikit IP', t: 2, k: 'Tanggap insiden', mode: 'kasus',
    r: 'Grafik login gagal melonjak tajam semalam. Satu akun akhirnya tertembus.',
    tugas: 'Kenali pola serangannya dari log, temukan akun yang akhirnya berhasil ditembus (kode LAB), susun urutan, dan putuskan tindakan.',
    tips: ['Perhatikan banyaknya 401 (gagal) dari sedikit alamat IP ke banyak akun berbeda.', 'Cari satu baris 200 (berhasil) di tengah lautan 401.', 'Jejaknya ada di baris login yang berhasil.'],
    bukti: [
      { j: 'log', nama: 'Log autentikasi', baris: [
        '45.133.1.20 - akun=warga01 401', '45.133.1.20 - akun=warga02 401', '45.133.1.20 - akun=warga03 401',
        '45.133.1.21 - akun=warga04 401', '45.133.1.20 - akun=budi 401', '45.133.1.21 - akun=sari 401',
        '45.133.1.20 - akun=operator 200 catatan=LAB{akun-tertembus-operator}', '45.133.1.21 - akun=warga07 401',
        '45.133.1.20 - akun=warga08 401', '45.133.1.21 - akun=warga09 401'
      ] },
      { j: 'tabel', nama: 'IP teratas (semalam)', kolom: ['IP', 'jumlah percobaan', 'berhasil'], baris: [['45.133.1.20', '5.120', '1'], ['45.133.1.21', '4.980', '0']] },
      { j: 'teks', nama: 'Catatan sistem', teks: 'Tidak ada pembatasan percobaan login. Banyak warga memakai sandi yang sama dengan situs lain yang pernah bocor.' }
    ],
    kode: 'LAB{akun-tertembus-operator}',
    jelas: 'Ini credential stuffing: penyerang mencoba pasangan email–sandi yang bocor dari situs lain ke banyak akun sekaligus. Karena tidak ada pembatasan percobaan dan ada yang memakai sandi daur ulang, akun operator tertembus.',
    urut: { minta: 'Susun urutan kejadiannya:', benar: ['Sandi dari kebocoran situs lain dikumpulkan', 'Dicoba massal ke banyak akun dari sedikit IP', 'Akun operator (sandi daur ulang) berhasil ditembus', 'Penyerang masuk sebagai operator'] },
    putusan: [
      { q: 'Tindakan pertama untuk akun yang tertembus?', pil: [['Reset sandi operator dan akhiri semua sesinya', 1, 'Betul. Putus akses penyerang dulu.'], ['Kirim email peringatan ke semua warga besok', 0, 'Perlu, tapi bukan yang pertama; akses aktif harus diputus lebih dulu.'], ['Blokir satu IP saja', 0, 'Penyerang mudah ganti IP; tidak menyelesaikan.']] },
      { q: 'Pencegahan yang paling berdampak?', pil: [['Wajibkan sandi diganti tiap minggu', 0, 'Justru mendorong sandi lemah dan daur ulang.'], ['Batasi percobaan + 2 langkah + cek sandi terhadap daftar yang pernah bocor', 1, 'Betul. Menutup stuffing dari beberapa sisi.'], ['Sembunyikan halaman login', 0, 'Tidak menghentikan tebakan ke endpoint login.']] }
    ],
    lap: ['Credential stuffing menembus satu akun', 'Tinggi', 'Serangan tebakan massal dari sedikit IP menembus akun dengan sandi daur ulang karena tidak ada pembatasan percobaan.', 'Batasi percobaan dan kunci sementara, wajibkan 2 langkah, dan tolak sandi yang ada di daftar kebocoran; reset akun terdampak.'] });

  L.push({ id: 'kasus-exfil', n: 'Data tersedot lewat pencarian', t: 3, k: 'Tanggap insiden', mode: 'kasus',
    r: 'Trafik ke halaman pencarian membengkak tengah malam. Ada yang menarik data lewat sana.',
    tugas: 'Dari log, kenali teknik yang dipakai, temukan jejaknya (kode LAB), susun urutan, dan putuskan tindakan serta pelaporannya.',
    tips: ['Perhatikan parameter pencarian yang makin panjang dan berisi kata seperti UNION atau SELECT.', 'Ukuran jawaban yang tiba-tiba besar menandakan data ikut tertarik.', 'Jejaknya ada di baris pencarian yang memakai UNION.'],
    bukti: [
      { j: 'log', nama: 'Log akses web', baris: [
        "9.9.9.9 - GET /cari?q=kursi 200 1kb",
        "9.9.9.9 - GET /cari?q=kursi' 500 2kb",
        "9.9.9.9 - GET /cari?q=x'%20ORDER%20BY%201 200 1kb",
        "9.9.9.9 - GET /cari?q=x'%20UNION%20SELECT%20nama,sandi%20FROM%20pengguna--%20tandai=LAB{sqli-exfil-pencarian} 200 240kb",
        "9.9.9.9 - GET /cari?q=x'%20UNION%20SELECT%20nomor,saldo%20FROM%20rekening-- 200 512kb"
      ] },
      { j: 'teks', nama: 'Catatan sistem', teks: 'Halaman pencarian menyusun SQL dengan menggabung masukan pengguna. Tidak ada WAF. Akun basis data aplikasi bisa membaca semua tabel.' }
    ],
    kode: 'LAB{sqli-exfil-pencarian}',
    jelas: 'Penyerang memakai SQL injection pada pencarian: diawali menguji dengan tanda petik (galat 500), mencari jumlah kolom (ORDER BY), lalu menarik tabel pengguna dan rekening lewat UNION SELECT. Jawaban yang membesar menunjukkan data benar-benar keluar.',
    urut: { minta: 'Susun urutan kejadiannya:', benar: ["Menguji celah dengan tanda petik (muncul galat)", 'Mencari jumlah kolom dengan ORDER BY', 'Menarik tabel pengguna lewat UNION SELECT', 'Menarik tabel rekening lewat UNION SELECT'] },
    putusan: [
      { q: 'Langkah teknis paling mendesak?', pil: [['Perbaiki pencarian jadi query berparameter dan pantau endpoint itu', 1, 'Betul. Tutup celah yang sedang dipakai.'], ['Matikan seluruh situs tanpa batas waktu', 0, 'Berlebihan; cukup tutup celahnya dan pantau.'], ['Balas menyerang IP penyerang', 0, 'Ilegal dan di luar wewenang.']] },
      { q: 'Karena data pribadi ikut tertarik, langkah tata kelolanya?', pil: [['Diam-diam saja agar tidak gaduh', 0, 'Menyembunyikan insiden data pribadi justru menambah risiko dan melanggar aturan.'], ['Catat lingkup data terdampak, laporkan ke pimpinan/CSIRT, dan ganti kredensial yang bocor', 1, 'Betul. Nilai dampak, laporkan sesuai prosedur, dan rotasi rahasia.'], ['Hapus tabel yang bocor', 0, 'Menghancurkan data dan bukti, bukan solusi.']] }
    ],
    lap: ['Eksfiltrasi data via SQL injection', 'Kritis', 'Penyerang menarik tabel pengguna dan rekening lewat SQL injection pada pencarian yang tidak berparameter.', 'Ubah ke query berparameter, batasi hak akun basis data, nilai lingkup data terdampak, dan laporkan sesuai prosedur.'] });

  L.push({ id: 'kasus-phishing', n: 'Dari email palsu ke akun jebol', t: 2, k: 'Tanggap insiden', mode: 'kasus',
    r: 'Seorang pegawai mengeklik tautan di email, lalu akunnya dipakai masuk dari luar negeri.',
    tugas: 'Rangkai kejadiannya dari email dan log, temukan jejak login penyerang (kode LAB), susun urutan, dan putuskan tindakan.',
    tips: ['Perhatikan alamat pengirim email dan tautannya — mirip tapi bukan domain resmi.', 'Cocokkan waktu pegawai mengeklik dengan waktu login dari IP asing.', 'Jejaknya ada di baris login yang berhasil dari luar negeri.'],
    bukti: [
      { j: 'email', nama: 'Email yang diterima', dari: 'it-support@portaI-dinas.lab', judul: 'Kata sandi akan kedaluwarsa', isi: '<p>Akun Anda akan dinonaktifkan hari ini. Segera perbarui sandi di <a href="https://portaI-dinas.lab/masuk">portal resmi</a>.</p>' },
      { j: 'log', nama: 'Log login portal', baris: [
        '10.4.4.4 - akun=rina [08:30] 200 (kantor)',
        '10.4.4.4 - akun=rina [09:02] klik tautan email, isi sandi di portaI-dinas.lab',
        '203.0.113.88 - akun=rina [09:05] 200 (negara lain) catatan=LAB{login-dari-luar-setelah-phishing}',
        '203.0.113.88 - akun=rina [09:06] GET /dokumen/kepegawaian 200'
      ] },
      { j: 'teks', nama: 'Catatan', teks: 'Domain resmi adalah portal-dinas.lab (huruf L kecil). Email datang dari portaI-dinas.lab (huruf i besar yang menyerupai l). Portal tidak memakai verifikasi 2 langkah.' }
    ],
    kode: 'LAB{login-dari-luar-setelah-phishing}',
    jelas: 'Email phishing memakai domain yang menyerupai domain resmi (huruf i besar seperti l). Pegawai memasukkan sandinya di situs palsu, lalu tiga menit kemudian akun itu dipakai masuk dari negara lain dan membuka dokumen kepegawaian.',
    urut: { minta: 'Susun urutan kejadiannya:', benar: ['Email palsu dari domain mirip diterima', 'Pegawai mengeklik dan memasukkan sandi di situs palsu', 'Penyerang memakai sandi itu untuk masuk dari luar negeri', 'Penyerang membuka dokumen kepegawaian'] },
    putusan: [
      { q: 'Tindakan pertama pada akun pegawai itu?', pil: [['Reset sandinya dan akhiri semua sesi aktif', 1, 'Betul. Putus akses penyerang segera.'], ['Tegur pegawainya dulu', 0, 'Bukan prioritas; akses aktif harus diputus lebih dulu.'], ['Hapus email dari kotak masuknya', 0, 'Tidak menghentikan akses yang sudah terjadi.']] },
      { q: 'Pencegahan yang paling berdampak?', pil: [['Larang semua email dari luar', 0, 'Tidak praktis dan tidak menutup akar masalah.'], ['Verifikasi 2 langkah + pelatihan kenali domain mirip + penandaan email dari luar', 1, 'Betul. 2 langkah menggagalkan login walau sandi bocor.'], ['Minta pegawai ganti sandi tiap hari', 0, 'Mendorong sandi lemah, tidak menutup phishing.']] }
    ],
    lap: ['Pengambilalihan akun lewat phishing', 'Tinggi', 'Pegawai memasukkan sandi di domain yang menyerupai domain resmi, lalu akunnya dipakai masuk dari luar negeri.', 'Aktifkan verifikasi 2 langkah, latih pengenalan domain mirip, tandai email dari luar, dan reset akun terdampak.'] });

  L.push({ id: 'kasus-logkurang', n: 'Akun admin baru entah dari mana', t: 3, k: 'Tanggap insiden', mode: 'kasus',
    r: 'Muncul akun admin yang tak dikenal, tapi log tidak mencatat kapan dan bagaimana dibuat.',
    tugas: 'Temukan akun asing itu (kode LAB di tabel), kenali apa yang tidak tercatat, dan putuskan perbaikan pencatatan serta pemantauan.',
    tips: ['Bandingkan daftar akun admin dengan yang seharusnya.', 'Perhatikan ada rentang waktu yang kosong di log.', 'Jejaknya ada di catatan akun asing pada tabel akun.'],
    bukti: [
      { j: 'tabel', nama: 'Akun admin', kolom: ['pengguna', 'dibuat', 'catatan'], baris: [['operator', '2024', 'sah'], ['kadis', '2024', 'sah'], ['svc_update', '(tidak tercatat)', 'LAB{akun-admin-asing-tak-tercatat}']] },
      { j: 'log', nama: 'Log sistem (sebagian)', baris: [
        '[Sen 02:00] cadangan harian selesai',
        '[Sen 02:05] ... (log aplikasi mati karena disk penuh) ...',
        '[Sen 06:30] disk dibersihkan, log aktif lagi',
        '[Sen 06:31] svc_update login sebagai admin 200'
      ] },
      { j: 'teks', nama: 'Catatan', teks: 'Pembuatan akun admin tidak dicatat. Log aplikasi mati beberapa jam karena disk penuh dan tidak ada yang memberi peringatan. Tidak ada pemberitahuan saat akun admin baru dibuat.' }
    ],
    kode: 'LAB{akun-admin-asing-tak-tercatat}',
    jelas: 'Inti kasus ini adalah kegagalan pencatatan dan pemantauan: akun admin asing bisa dibuat tanpa jejak karena pembuatan akun tidak dicatat, log sempat mati tanpa peringatan, dan tidak ada notifikasi untuk perubahan sensitif. Tanpa log yang cukup, insiden sulit dipastikan dan ditelusuri.',
    putusan: [
      { q: 'Tindakan pertama pada akun asing itu?', pil: [['Nonaktifkan akun svc_update dan periksa apa saja yang pernah diaksesnya', 1, 'Betul. Hentikan dulu, lalu nilai dampak dari jejak yang ada.'], ['Biarkan karena mungkin buatan rekan', 0, 'Akun admin tak tercatat harus diperlakukan sebagai mencurigakan sampai terbukti sah.'], ['Hapus langsung tanpa dicatat', 0, 'Menghapus tanpa mencatat menghilangkan bukti.']] },
      { q: 'Perbaikan utama agar insiden berikutnya terlihat?', pil: [['Cukup tambah kapasitas disk', 0, 'Membantu, tapi tidak menutup celah pencatatan dan pemantauan.'], ['Catat perubahan sensitif, kirim log ke tempat terpisah, dan beri peringatan saat log mati atau akun admin dibuat', 1, 'Betul. Pencatatan, pengiriman terpusat, dan peringatan menutup A09.'], ['Matikan semua log agar disk tidak penuh', 0, 'Kebalikan dari yang dibutuhkan.']] }
    ],
    lap: ['Kegagalan pencatatan dan pemantauan', 'Tinggi', 'Akun admin asing dibuat tanpa jejak karena perubahan sensitif tak dicatat dan log sempat mati tanpa peringatan.', 'Catat perubahan sensitif dan login admin, kirim log ke penyimpanan terpisah, dan pasang peringatan untuk log mati serta pembuatan akun admin.'] });
})(typeof window !== 'undefined' ? window : globalThis);

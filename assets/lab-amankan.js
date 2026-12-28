/* Lab Keamanan Web: mode "amankan" — kamu pengelolanya. Atur sampai pemeriksa keamanan lolos semua. */
(function (w) {
  'use strict';
  const K = w.LABK, L = K.L;

  L.push({ id: 'cookie-aman', n: 'Kunci cookie sesi', t: 1, k: 'Pengaturan server', mode: 'amankan', r: 'Cookie sesi mengenali pengguna. Beberapa tanda membuatnya jauh lebih sulit dicuri.', konsolJudul: 'Pengaturan cookie sesi',
    tugas: 'Atur cookie sesi supaya tidak bisa dibaca JavaScript, hanya terkirim lewat HTTPS, dan tidak ikut terbawa dari situs lain.',
    tips: ['HttpOnly menutup cookie dari skrip halaman, jadi serangan XSS tidak bisa mencurinya.', 'Secure membuat cookie hanya dikirim lewat HTTPS.', 'SameSite Lax atau Strict menahan cookie agar tidak terbawa pada request dari situs lain (dasar pertahanan CSRF).'],
    bidang: [{ j: 'cek', k: 'httponly', n: 'HttpOnly (tak bisa dibaca JavaScript)' }, { j: 'cek', k: 'secure', n: 'Secure (hanya lewat HTTPS)' }, { j: 'pilih', k: 'samesite', n: 'SameSite', o: [['none', 'None'], ['lax', 'Lax'], ['strict', 'Strict']] }, { j: 'cek', k: 'data', n: 'Isi cookie hanya id sesi acak, bukan data pengguna' }],
    awal: { httponly: false, secure: false, samesite: 'none', data: false },
    periksa: c => [['HttpOnly aktif', !!c.httponly], ['Secure aktif', !!c.secure], ['SameSite minimal Lax', c.samesite === 'lax' || c.samesite === 'strict'], ['Tidak menyimpan data pengguna di cookie', !!c.data]],
    kode: 'LAB{cookie-terkunci}', jelas: 'Tanpa tanda ini, cookie sesi gampang dicuri lewat XSS, terkirim lewat HTTP yang bisa disadap, atau terbawa pada request titipan dari situs lain. Ketiganya menutup jalur pencurian sesi yang paling umum.',
    lap: ['Flag keamanan cookie sesi belum lengkap', 'Sedang', 'Cookie sesi belum memakai HttpOnly, Secure, dan SameSite sehingga rawan dicuri atau disalahgunakan.', 'Pasang HttpOnly, Secure, dan SameSite Lax/Strict, serta simpan hanya id sesi acak di cookie.'] });

  L.push({ id: 'wajib-https', n: 'Paksa HTTPS', t: 2, k: 'Pengaturan server', mode: 'amankan', r: 'Situs melayani HTTP dan HTTPS. Yang HTTP bisa disadap dan diselipi.', konsolJudul: 'Pengaturan TLS',
    tugas: 'Pastikan semua pengunjung memakai HTTPS dan browser mengingatnya, lalu matikan versi TLS yang sudah usang.',
    tips: ['Pengalihan dari HTTP ke HTTPS menutup pintu yang tidak terenkripsi.', 'HSTS menyuruh browser selalu memakai HTTPS untuk situsmu, bahkan sebelum menyambung. Masa berlakunya sebaiknya panjang, minimal setengah tahun.', 'TLS 1.0 dan 1.1 sudah usang. Pakai minimal TLS 1.2.'],
    bidang: [{ j: 'cek', k: 'paksa', n: 'Alihkan semua HTTP ke HTTPS' }, { j: 'cek', k: 'hsts', n: 'Kirim header HSTS' }, { j: 'angka', k: 'hari', n: 'Masa berlaku HSTS (hari)' }, { j: 'cek', k: 'sub', n: 'HSTS mencakup subdomain' }, { j: 'pilih', k: 'tls', n: 'Versi TLS minimal', o: [['1.0', 'TLS 1.0'], ['1.1', 'TLS 1.1'], ['1.2', 'TLS 1.2'], ['1.3', 'TLS 1.3']] }],
    awal: { paksa: false, hsts: false, hari: 0, sub: false, tls: '1.0' },
    periksa: c => [['HTTP dialihkan ke HTTPS', !!c.paksa], ['HSTS aktif', !!c.hsts], ['Masa berlaku HSTS minimal 180 hari', c.hsts && +c.hari >= 180], ['Versi TLS minimal 1.2', c.tls === '1.2' || c.tls === '1.3']],
    kode: 'LAB{https-saja}', jelas: 'HTTP tanpa enkripsi bisa dibaca dan diubah di tengah jalan, misalnya di wifi umum. Pengalihan ke HTTPS dan HSTS memastikan pengunjung selalu terenkripsi, dan menonaktifkan TLS lama menutup kelemahan protokol.',
    lap: ['Transport belum sepenuhnya terenkripsi', 'Sedang', 'Situs masih melayani HTTP, tanpa HSTS, dan mengizinkan TLS usang.', 'Alihkan HTTP ke HTTPS, pasang HSTS minimal 180 hari, dan tetapkan TLS minimal 1.2.'] });

  L.push({ id: 'cors-rapi', n: 'Rapikan CORS', t: 3, k: 'Pengaturan server', mode: 'amankan', r: 'API ini bisa dipanggil dari situs lain. Siapa yang boleh, dan bolehkah membawa cookie?', konsolJudul: 'Pengaturan CORS API',
    tugas: 'Atur CORS supaya hanya portal resmi yang boleh memanggil API dengan membawa kredensial.',
    tips: ['Access-Control-Allow-Origin yang berisi * berarti semua situs boleh memanggil.', 'Memantulkan asal mana pun sama saja dengan mengizinkan semua.', 'Kalau API membawa cookie (kredensial), asalnya harus satu domain yang pasti, bukan * dan bukan dipantulkan.'],
    bidang: [{ j: 'pilih', k: 'asal', n: 'Allow-Origin', o: [['*', '* (semua situs)'], ['cermin', 'Pantulkan asal mana pun'], ['https://portal.dinas.lab', 'https://portal.dinas.lab']] }, { j: 'cek', k: 'kredensial', n: 'Izinkan kredensial (cookie ikut)' }, { j: 'pilih', k: 'metode', n: 'Metode yang diizinkan', o: [['*', 'Semua'], ['GET, POST', 'GET, POST']] }],
    awal: { asal: '*', kredensial: true, metode: '*' },
    periksa: c => [['Asal dibatasi ke satu domain tepercaya', /^https:\/\//.test(c.asal)], ['Tidak memakai * bersama kredensial', !(c.asal === '*' && c.kredensial)], ['Tidak memantulkan asal sembarangan', c.asal !== 'cermin'], ['Metode dibatasi seperlunya', c.metode !== '*']],
    kode: 'LAB{cors-dibatasi}', jelas: 'Kalau API mengizinkan semua asal sekaligus membawa cookie, situs jahat bisa memanggil API atas nama pengguna yang sedang masuk dan membaca jawabannya. Asal harus dibatasi ke domain yang kamu percaya.',
    lap: ['Konfigurasi CORS terlalu longgar', 'Tinggi', 'API mengizinkan semua asal sambil membawa kredensial sehingga situs lain dapat membaca data atas nama pengguna.', 'Batasi Allow-Origin ke daftar domain tepercaya dan jangan gabungkan * dengan kredensial.'] });

  L.push({ id: 'login-keras', n: 'Keraskan halaman login', t: 2, k: 'Sesi', mode: 'amankan', r: 'Login yang baik membatasi tebakan dan tidak membocorkan akun mana yang ada.', konsolJudul: 'Pengaturan keamanan login',
    tugas: 'Atur login supaya tebakan sandi dibatasi, akun dikunci sementara setelah gagal berkali-kali, dan pesan galatnya tidak membocorkan apakah akun ada.',
    tips: ['Tanpa batas percobaan, sandi bisa ditebak terus sampai ketemu. Batasi, lalu kunci sementara.', 'Pesan "akun tidak ditemukan" memberi tahu penyerang akun mana yang ada. Pakai satu pesan umum untuk nama atau sandi yang salah.', 'Mencatat percobaan gagal membantu tim keamanan melihat serangan.'],
    bidang: [{ j: 'angka', k: 'batas', n: 'Batas percobaan sebelum dikunci' }, { j: 'angka', k: 'kunci', n: 'Lama kunci (menit)' }, { j: 'cek', k: 'umum', n: 'Pesan galat umum (tak sebut akun ada/tidak)' }, { j: 'cek', k: 'catat', n: 'Catat percobaan gagal' }],
    awal: { batas: 0, kunci: 0, umum: false, catat: false },
    periksa: c => [['Ada batas percobaan yang wajar (1–10)', +c.batas >= 1 && +c.batas <= 10], ['Akun dikunci sementara (minimal 5 menit)', +c.kunci >= 5], ['Pesan galat tidak membocorkan akun', !!c.umum], ['Percobaan gagal dicatat', !!c.catat]],
    kode: 'LAB{login-dibatasi}', jelas: 'Login tanpa batas percobaan mengundang tebakan sandi massal, dan pesan galat yang berbeda-beda membocorkan akun mana yang ada. Membatasi, mengunci sementara, dan menyeragamkan pesan menutup keduanya.',
    lap: ['Halaman login belum dikeraskan', 'Tinggi', 'Login tidak membatasi percobaan dan membocorkan keberadaan akun lewat pesan galat.', 'Batasi percobaan, kunci sementara, seragamkan pesan galat, dan catat kegagalan.'] });

  L.push({ id: 'csp-pasang', n: 'Pasang CSP', t: 3, k: 'Pengaturan server', mode: 'amankan', r: 'Content-Security-Policy adalah jaring pengaman: kalau ada XSS lolos, browser masih bisa menahannya.', konsolJudul: 'Pengaturan Content-Security-Policy',
    tugas: 'Susun CSP yang tidak mengizinkan skrip dari sembarang tempat dan tidak bisa dibingkai situs lain.',
    tips: ["script-src 'self' hanya mengizinkan skrip dari situsmu sendiri. Hindari 'unsafe-inline' dan *.", "object-src 'none' mematikan plugin lama yang berisiko.", "frame-ancestors 'none' atau 'self' mencegah halamanmu dibingkai situs lain (anti clickjacking)."],
    bidang: [{ j: 'pilih', k: 'script', n: 'script-src', o: [['*', '* (semua)'], ["'self' 'unsafe-inline'", "'self' 'unsafe-inline'"], ["'self'", "'self'"]] }, { j: 'pilih', k: 'object', n: 'object-src', o: [['*', '* (semua)'], ["'none'", "'none'"]] }, { j: 'pilih', k: 'frame', n: 'frame-ancestors', o: [['*', '* (boleh dibingkai siapa saja)'], ["'self'", "'self'"], ["'none'", "'none'"]] }],
    awal: { script: '*', object: '*', frame: '*' },
    periksa: c => [["script-src dibatasi ke 'self' tanpa unsafe-inline", c.script === "'self'"], ["object-src 'none'", c.object === "'none'"], ['Halaman tidak bisa dibingkai situs lain', c.frame === "'none'" || c.frame === "'self'"]],
    kode: 'LAB{csp-terpasang}', jelas: 'CSP membatasi dari mana skrip boleh dimuat. Kalau ada celah XSS yang lolos di aplikasi, CSP yang ketat membuat skrip suntikan tidak ikut berjalan. frame-ancestors menutup clickjacking.',
    tanya: 'Situs lama memakai banyak skrip di dalam halaman. Bagaimana menerapkan CSP tanpa merusaknya?', fix: [["langsung pasang script-src * 'unsafe-inline'", 0, 'Itu sama saja tidak melindungi apa-apa.'], ['mulai dengan Content-Security-Policy-Report-Only, perbaiki yang dilaporkan, baru terapkan penuh', 1, 'Pelanggaran tercatat tanpa memblokir, jadi bisa dibereskan dulu sebelum diperketat.'], ['biarkan tanpa CSP sampai semua skrip dipindahkan', 0, 'Berarti lama tanpa perlindungan sama sekali.']],
    lap: ['Content-Security-Policy belum dipasang', 'Rendah', 'Browser tidak diberi batasan sumber skrip dan pembingkaian halaman.', 'Pasang CSP dengan script-src ketat, object-src none, dan frame-ancestors none.'] });
})(typeof window !== 'undefined' ? window : globalThis);

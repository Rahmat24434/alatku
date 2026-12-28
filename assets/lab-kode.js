/* Lab Keamanan Web: mode "kode" — perbaiki kode yang berisiko sampai pemeriksa lolos.
   Pemeriksa membaca teks kodemu dengan pola sederhana; yang penting kamu memahami perubahannya. */
(function (w) {
  'use strict';
  const K = w.LABK, L = K.L;

  L.push({ id: 'kode-sql', n: 'Perbaiki query SQL', t: 2, k: 'Injeksi', mode: 'kode', berkas: 'pengguna.js',
    r: 'Nama pengguna digabung ke dalam perintah SQL. Ubah jadi query berparameter.',
    tugas: 'Ubah fungsi ini agar nama tidak lagi digabung ke dalam teks SQL, melainkan dikirim sebagai parameter.',
    tips: ['Ganti penggabungan teks dengan tanda ? di dalam perintah.', 'Kirim nilai nama sebagai argumen kedua: db.query(sql, [nama]).', 'Setelah tidak ada lagi tanda + yang menempel nama, pemeriksa akan lolos.'],
    kode_awal: 'function cariPengguna(nama) {\n  const sql = "SELECT * FROM pengguna WHERE nama = \'" + nama + "\'";\n  return db.query(sql);\n}',
    petunjukKode: 'Contoh aman: db.query("SELECT * FROM pengguna WHERE nama = ?", [nama])',
    jawab: 'function cariPengguna(nama) {\n  return db.query("SELECT * FROM pengguna WHERE nama = ?", [nama]);\n}',
    periksa: s => [['Nama tidak lagi digabung ke teks SQL', !/\+\s*nama|nama\s*\+/.test(s)], ['Perintah memakai tanda parameter ?', /\?/.test(s)], ['Nama dikirim sebagai parameter', /\[\s*nama\s*\]/.test(s) || /,\s*\[?\s*nama/.test(s)]],
    kode: 'LAB{query-berparameter-oke}', jelas: 'Dengan query berparameter, basis data memperlakukan nama sebagai nilai, bukan bagian perintah. Apa pun isi nama, tidak akan mengubah susunan SQL.',
    lap: ['Query SQL digabung dari string', 'Kritis', 'Fungsi pencarian menyusun SQL dengan menggabung masukan pengguna.', 'Gunakan query berparameter di semua akses basis data.'] });

  L.push({ id: 'kode-xss', n: 'Perbaiki keluaran HTML', t: 2, k: 'Injeksi', mode: 'kode', berkas: 'salam.js',
    r: 'Nama ditempel mentah ke HTML. Sandikan dulu sebelum ditampilkan.',
    tugas: 'Ubah fungsi ini agar nama disandikan (escape) sebelum masuk ke HTML, supaya tag di dalamnya tidak ikut jalan.',
    tips: ['Tersedia fungsi escapeHtml(teks) yang mengubah < > & jadi tulisan biasa.', 'Bungkus nama dengan escapeHtml sebelum digabung.', 'Pastikan tidak ada lagi nama mentah yang ditempel langsung.'],
    kode_awal: 'function tampilSalam(nama) {\n  // escapeHtml(teks) tersedia untuk dipakai\n  return "<h1>Halo, " + nama + "!</h1>";\n}',
    petunjukKode: 'Contoh aman: "<h1>Halo, " + escapeHtml(nama) + "!</h1>"',
    jawab: 'function tampilSalam(nama) {\n  return "<h1>Halo, " + escapeHtml(nama) + "!</h1>";\n}',
    periksa: s => [['Nama disandikan dengan escapeHtml', /escapeHtml\(\s*nama\s*\)/.test(s)], ['Tidak ada nama mentah yang ditempel', !/\+\s*nama\b|\bnama\s*\+/.test(s)]],
    kode: 'LAB{keluaran-disandikan}', jelas: 'Menyandikan keluaran di tempat tampilnya membuat tanda < dan > jadi tulisan biasa, jadi masukan pengguna tidak pernah dibaca browser sebagai tag. Ini pertahanan utama terhadap XSS.',
    lap: ['Masukan ditempel mentah ke HTML', 'Tinggi', 'Nama pengguna masuk ke HTML tanpa penyandian sehingga memungkinkan XSS.', 'Sandikan keluaran sesuai konteksnya dan pasang CSP sebagai lapis kedua.'] });

  L.push({ id: 'kode-akses', n: 'Tambah pemeriksaan pemilik', t: 2, k: 'Hak akses', mode: 'kode', berkas: 'pesanan.js',
    r: 'Siapa pun yang tahu nomor pesanan bisa membukanya. Periksa pemiliknya.',
    tugas: 'Tambahkan pemeriksaan agar pengguna hanya bisa melihat pesanan miliknya sendiri. Tolak dengan 403 kalau bukan miliknya.',
    tips: ['Pesanan punya kolom pemilik. Sesi pengguna ada di req.sesi.pengguna.', 'Bandingkan p.pemilik dengan req.sesi.pengguna sebelum menampilkan.', 'Kalau tidak sama, kembalikan tolak(403).'],
    kode_awal: 'function lihatPesanan(req) {\n  const p = db.pesanan(req.params.id);\n  // tampilkan pesanan ke pengguna\n  return tampilkan(p);\n}',
    petunjukKode: 'Tersedia: req.sesi.pengguna (pengguna yang masuk) dan tolak(403).',
    jawab: 'function lihatPesanan(req) {\n  const p = db.pesanan(req.params.id);\n  if (p.pemilik !== req.sesi.pengguna) return tolak(403);\n  return tampilkan(p);\n}',
    periksa: s => [['Memeriksa pemilik pesanan terhadap sesi', /p\.pemilik\s*!==?\s*req\.sesi\.pengguna|req\.sesi\.pengguna\s*!==?\s*p\.pemilik/.test(s)], ['Menolak akses bila bukan pemilik', /tolak\(\s*403|return\s+403|\b403\b/.test(s)]],
    kode: 'LAB{cek-pemilik-data}', jelas: 'Memeriksa kepemilikan di server memastikan pengguna hanya melihat datanya sendiri, walau ia mengarang nomor pesanan orang lain. Tanpa ini terjadi IDOR.',
    lap: ['Kontrol akses objek hilang (IDOR)', 'Tinggi', 'Pesanan dapat dibuka siapa saja karena pemiliknya tidak diperiksa.', 'Periksa kepemilikan data terhadap sesi pada setiap akses.'] });

  L.push({ id: 'kode-sandi', n: 'Simpan sandi dengan aman', t: 2, k: 'Kriptografi', mode: 'kode', berkas: 'sandi.js',
    r: 'Sandi disimpan apa adanya. Kalau basis data bocor, semua sandi langsung terbaca.',
    tugas: 'Ubah agar sandi di-hash (dengan garam) sebelum disimpan, dan pembandingan memakai fungsi verifikasi hash, bukan perbandingan langsung.',
    tips: ['Tersedia pustaka hash: hash.buat(sandi) menghasilkan hash bergaram, dan hash.cocok(sandi, tersimpan) untuk memeriksa.', 'Simpan hasil hash.buat(sandi), jangan sandi aslinya.', 'Saat memeriksa, pakai hash.cocok, bukan tanda ===.'],
    kode_awal: 'function simpanSandi(pengguna, sandi) {\n  pengguna.sandi = sandi;\n  db.simpan(pengguna);\n}\nfunction cekSandi(pengguna, sandi) {\n  return pengguna.sandi === sandi;\n}',
    petunjukKode: 'Tersedia: hash.buat(sandi) dan hash.cocok(sandi, tersimpan).',
    jawab: 'function simpanSandi(pengguna, sandi) {\n  pengguna.sandi = hash.buat(sandi);\n  db.simpan(pengguna);\n}\nfunction cekSandi(pengguna, sandi) {\n  return hash.cocok(sandi, pengguna.sandi);\n}',
    periksa: s => [['Sandi di-hash sebelum disimpan', /hash\.buat\(\s*sandi\s*\)/.test(s)], ['Tidak menyimpan sandi apa adanya', !/pengguna\.sandi\s*=\s*sandi\s*;/.test(s)], ['Perbandingan memakai verifikasi hash', /hash\.cocok\(/.test(s) && !/pengguna\.sandi\s*===?\s*sandi/.test(s)]],
    kode: 'LAB{sandi-di-hash}', jelas: 'Hash bergaram membuat sandi tidak bisa dibaca balik kalau basis data bocor, dan garam mencegah tabel tebakan siap pakai. Fungsi verifikasi khusus juga menahan serangan waktu.',
    lap: ['Sandi disimpan tanpa hash', 'Kritis', 'Sandi disimpan dan dibandingkan dalam bentuk asli sehingga langsung terbaca bila basis data bocor.', 'Simpan hash bergaram (mis. bcrypt/argon2) dan verifikasi dengan fungsi bawaannya.'] });

  L.push({ id: 'kode-redirect', n: 'Tutup pengalihan terbuka', t: 2, k: 'Masukan pengguna', mode: 'kode', berkas: 'keluar.js',
    r: 'Setelah keluar, pengguna diantar ke alamat dari parameter. Alamat luar mana pun bisa dimasukkan.',
    tugas: 'Ubah agar tujuan pengalihan hanya boleh dari daftar jalur dalam situs. Selain itu, antar ke beranda.',
    tips: ['Jangan teruskan req.query.ke langsung ke alihkan.', 'Tersedia daftar jalur yang diizinkan: daftar = ["/beranda", "/akun"].', 'Kalau tujuannya ada di daftar, pakai itu; kalau tidak, pakai "/beranda".'],
    kode_awal: 'const daftar = ["/beranda", "/akun"];\nfunction keluar(req) {\n  return alihkan(req.query.ke);\n}',
    petunjukKode: 'Contoh aman: alihkan(daftar.includes(req.query.ke) ? req.query.ke : "/beranda")',
    jawab: 'const daftar = ["/beranda", "/akun"];\nfunction keluar(req) {\n  const ke = daftar.includes(req.query.ke) ? req.query.ke : "/beranda";\n  return alihkan(ke);\n}',
    periksa: s => [['Tujuan tidak langsung dari query', !/alihkan\(\s*req\.query\.ke\s*\)/.test(s)], ['Tujuan diperiksa terhadap daftar yang diizinkan', /daftar\.(includes|indexOf)\(/.test(s)]],
    kode: 'LAB{tujuan-dari-daftar}', jelas: 'Dengan hanya menerima jemput dari daftar jalur dalam situs, tautan tidak bisa dipakai mengantar korban ke situs tiruan. Ini menutup open redirect yang sering dipakai penipuan.',
    lap: ['Pengalihan terbuka', 'Sedang', 'Parameter tujuan diteruskan langsung sehingga dapat mengarah ke situs luar.', 'Batasi tujuan ke daftar jalur dalam situs yang diizinkan.'] });

  L.push({ id: 'kode-perintah', n: 'Hentikan injeksi perintah', t: 3, k: 'Injeksi', mode: 'kode', berkas: 'ping.js',
    r: 'Nama host digabung ke perintah shell. Tanda seperti ; bisa menyelipkan perintah lain.',
    tugas: 'Ubah agar host tidak digabung ke string perintah: panggil program dengan argumen terpisah, dan validasi host dulu.',
    tips: ['Jangan gabung host ke dalam teks perintah exec.', 'Pakai execFile("ping", ["-c", "1", host]) yang memisahkan argumen dari perintah.', 'Validasi host dulu, misalnya hanya huruf, angka, titik, dan strip: /^[a-z0-9.-]+$/i.test(host).'],
    kode_awal: 'function cekHost(host) {\n  return exec("ping -c 1 " + host);\n}',
    petunjukKode: 'Tersedia execFile(program, [argumen...]). Validasi host sebelum dipakai.',
    jawab: 'function cekHost(host) {\n  if (!/^[a-z0-9.-]+$/i.test(host)) return tolak(400);\n  return execFile("ping", ["-c", "1", host]);\n}',
    periksa: s => [['Host tidak digabung ke string perintah', !/exec\(\s*["'`][^"'`]*\+\s*host/.test(s) && !/\+\s*host/.test(s.replace(/execFile[^\n]*/g, ''))], ['Memakai pemanggilan dengan argumen terpisah', /execFile\(|spawn\(/.test(s)], ['Host divalidasi lebih dulu', /test\(\s*host\s*\)|match\(/.test(s)]],
    kode: 'LAB{perintah-dengan-argumen}', jelas: 'Memanggil program dengan daftar argumen (bukan satu string shell) membuat tanda seperti ; dan | tidak ditafsirkan sebagai pemisah perintah. Validasi host menambah lapisan. Ini menutup command injection.',
    lap: ['Injeksi perintah pada fungsi ping', 'Kritis', 'Nama host digabung ke perintah shell sehingga perintah lain dapat diselipkan.', 'Panggil program dengan argumen terpisah (execFile) dan validasi masukan.'] });
})(typeof window !== 'undefined' ? window : globalThis);

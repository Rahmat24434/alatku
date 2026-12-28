/* Level permainan koding. p: jalan yang digali, x: cabang tambahan, s: jawaban contoh, b: blok yang boleh dipakai, awal: program yang sudah terisi. */
(function (w) {
  'use strict'; var A = w.Alatku = w.Alatku || {};
  A.KDL = [
    { n: 'Urutan langkah', t: 'kebun', k: 'Komputer mengerjakan perintah dari atas ke bawah, satu per satu.', l: [
      { j: 'Langkah pertama', p: 'mmm', s: 'mmm', b: 'm', c: 'Tekan blok Maju tiga kali, lalu tekan Jalankan.' },
      { j: 'Belok sekali', p: 'mmrmm', s: 'mmrmm', b: 'mlr', c: 'Belok hanya memutar badan Kobi. Setelah belok, ia tetap perlu maju.' },
      { j: 'Kiri atau kanan?', p: 'mmlmm', s: 'mmlmm', b: 'mlr', c: 'Bayangkan kamu yang berjalan. Arah kiri dan kanan mengikuti arah hadap Kobi.' },
      { j: 'Salah hadap', p: 'rmmlmm', s: 'rmmlmm', b: 'mlr', c: 'Lihat dulu ke mana Kobi menghadap sebelum berjalan.' },
      { j: 'Ambil baterainya', p: 'mmbmm', s: 'mmamm', b: 'mlra', c: 'Berhenti tepat di atas baterai, lalu pakai blok Ambil.' },
      { j: 'Jalan berkelok', p: 'mrmmlmm', s: 'mrmmlmm', b: 'mlra', c: 'Kelompokkan jalannya: lurus, belok, lurus, belok, lurus.' },
      { j: 'Dua baterai', p: 'mmbrmmbrmm', s: 'mmarmmarmm', b: 'mlra', c: 'Ambil satu, belok, lalu ambil yang berikutnya.' },
      { j: 'Jangan salah cabang', p: 'mmlmmbrmm', x: ['mmmm', 'mmrmm'], s: 'mmlmmarmm', b: 'mlra', c: 'Hanya satu cabang yang ada baterainya.' }] },
    { n: 'Cari yang salah', t: 'pantai', k: 'Program jarang langsung benar. Mencari dan memperbaiki kesalahan disebut debugging.', l: [
      { j: 'Belok terbalik', p: 'mmrmm', x: ['mml'], s: 'mmrmm', awal: 'mmlmm', b: 'mlra', c: 'Jalankan dulu, lihat di mana Kobi menabrak, lalu ganti satu blok.' },
      { j: 'Kurang satu', p: 'mmmlmm', s: 'mmmlmm', awal: 'mmlmm', b: 'mlra', c: 'Hitung kotak lurusnya sebelum belokan.' },
      { j: 'Terlambat mengambil', p: 'mbmrmm', s: 'mamrmm', awal: 'mmarmm', b: 'mlra', c: 'Urutannya tertukar. Geser blok Ambil ke tempat yang benar.' },
      { j: 'Kelebihan belok', p: 'mmlmmrmm', s: 'mmlmmrmm', awal: 'mmllmmrmm', b: 'mlra', c: 'Belok kiri dua kali membuat Kobi berbalik arah.' },
      { j: 'Dua kesalahan', p: 'mrmmblmmrm', s: 'mrmmalmmrm', awal: 'mrmalmmlm', b: 'mlra', c: 'Perbaiki dari yang paling awal, jalankan lagi, baru cari yang berikutnya.' }] },
    { n: 'Perulangan', t: 'sawah', k: 'Kalau perintahnya sama berkali-kali, cukup tulis sekali dan minta komputer mengulang.', l: [
      { j: 'Enam langkah', p: '6(m)', s: '6[m]', b: 'mlrau', c: 'Taruh satu Maju di dalam blok Ulangi, lalu atur angkanya.' },
      { j: 'Panen baterai', p: '4(mb)', s: '4[ma]', b: 'mlrau', c: 'Pola yang berulang: maju, ambil.' },
      { j: 'Naik tangga', p: '3(mlmr)', s: '3[mlmr]', b: 'mlrau', c: 'Satu anak tangga berisi empat perintah.' },
      { j: 'Turun tangga', p: '4(mrml)', s: '4[mrml]', b: 'mlrau', c: 'Sama seperti naik tangga, tetapi arah beloknya dibalik.' },
      { j: 'Belok dulu', p: 'r5(m)', s: 'r5[m]', b: 'mlrau', c: 'Tidak semua perintah harus masuk ke dalam perulangan.' },
      { j: 'Dua lorong', p: '4(m)r4(m)', s: '4[m]r4[m]', b: 'mlrau', c: 'Pakai dua blok Ulangi, satu untuk tiap lorong.' },
      { j: 'Pagar berkelok', p: '3(mmrmml)m', s: '3[mmrmml]m', b: 'mlrau', c: 'Cari bagian yang berulang tiga kali. Masih ada sisa satu langkah.' },
      { j: 'Tangga berbaterai', p: '3(mrmbl)m', s: '3[mrmal]m', b: 'mlrau', c: 'Sisipkan Ambil di tempat yang tepat dalam polanya.' }] },
    { n: 'Perulangan di dalam perulangan', t: 'laut', k: 'Blok Ulangi boleh diisi blok Ulangi lain. Pola kecil menyusun pola besar.', l: [
      { j: 'Tiga sisi kolam', p: '3(4(m)r)', s: '3[4[m]r]', b: 'mlrau', c: 'Satu sisi berisi maju beberapa kali, lalu belok.' },
      { j: 'Tangga lebar', p: '3(2(m)r2(m)l)', s: '3[2[m]r2[m]l]', b: 'mlrau', c: 'Di dalam satu anak tangga ada dua lorong pendek.' },
      { j: 'Mengitari kebun', p: '3(3(mb)r)', s: '3[3[ma]r]', b: 'mlrau', c: 'Polanya: tiga kali maju dan ambil, lalu belok.' },
      { j: 'Tanda tambah', p: '4(3(m)bll3(m)r)', s: '4[3[m]all3[m]r]', b: 'mlrau', c: 'Kunjungi satu lengan, balik badan, pulang ke tengah, lalu hadap lengan berikutnya.' },
      { j: 'Sisir', p: '3(mmr2(m)bll2(m)r)', s: '3[mmr2[m]all2[m]r]', b: 'mlrau', c: 'Setiap gigi sisir dikunjungi, lalu kembali ke gagangnya.' },
      { j: 'Tangga raksasa', p: '2(3(mb)l3(m)r)', s: '2[3[ma]l3[m]r]', b: 'mlrau', c: 'Ada baterai di jalan mendatar, tidak ada di jalan tegak.' }] },
    { n: 'Selama dan jika', t: 'gua', k: 'Program bisa memeriksa keadaan dulu, baru memutuskan.', l: [
      { j: 'Sampai mentok', p: '7(m)', s: 'w(d)[m]', b: 'mlraus', c: 'Tidak perlu menghitung kotaknya. Selama ada jalan di depan, maju terus.' },
      { j: 'Mentok dua kali', p: '5(m)r6(m)', s: 'w(d)[m]rw(d)[m]', b: 'mlraus', c: 'Kobi berhenti di belokan. Setelah belok, ulangi caranya.' },
      { j: 'Baterai acak', p: 'mbmmbmbmm', s: 'h[mi(b)[a]]', b: 'mlrauhj', c: 'Jaraknya tidak teratur. Periksa di setiap kotak: ada baterai atau tidak?' },
      { j: 'Kalau ada jalan di kanan', p: '3(m)r3(m)r1(m)r1(m)', s: 'h[mi(n)[r]]', b: 'mlrauhj', c: 'Setiap selesai maju, tengok ke kanan.' },
      { j: 'Rumah siput', p: '6(m)r6(m)r6(m)r4(m)r4(m)r2(m)r2(m)', s: 'h[mi(n)[r]]', b: 'mlrauhj', c: 'Panjang tiap sisinya berbeda, tetapi aturannya tetap satu.' },
      { j: 'Kelok dua arah', p: 'mmlmmrmmrmmmlmm', s: 'h[mi(k)[l]i(n)[r]]', b: 'mlrauhj', c: 'Tengok ke kiri dan ke kanan.' },
      { j: 'Kalau tidak', p: '4(m)r4(m)r4(m)r2(m)r2(m)', s: 'h[i(d)[m]:[r]]', b: 'mlrauhJ', c: 'Kalau ada jalan di depan, maju. Kalau tidak, belok kanan.' },
      { j: 'Pilih arah', p: '3(m)l2(m)r3(m)r4(m)l1(m)', s: 'h[i(d)[m]:[i(n)[r]:[l]]]', b: 'mlrauhjJ', c: 'Taruh pertanyaan kedua di bagian "kalau tidak".' },
      { j: 'Lorong gelap', p: 'mmblmmbrmbmrmmblmm', s: 'h[mi(b)[a]i(k)[l]i(n)[r]]', b: 'mlrauhj', c: 'Ambil dulu kalau ada, lalu tentukan arahnya.' },
      { j: 'Labirin', p: 'mmlmmrmmrmmmmlmmlmm', x: ['mmmmm', 'mmlmmmmrm', 'mmrmmlmm', 'mmlmmrmmmm'], s: 'h[i(k)[lm]:[i(d)[m]:[r]]]', b: 'mlrauhjJ', c: 'Bayangkan tangan kirimu selalu menempel di dinding. Utamakan belok kiri, lalu lurus, baru kanan.' }] },
    { n: 'Membuat jurus sendiri', t: 'bulan', k: 'Beberapa perintah bisa diberi satu nama, lalu dipanggil kapan saja. Namanya fungsi.', l: [
      { j: 'Jurus pertama', p: 'mmbrmmbrmmb', s: 'frfrf|mma', b: 'mlraf', c: 'Isi kotak Jurus dengan maju, maju, ambil. Lalu panggil Jurus tiga kali.' },
      { j: 'Ambil di samping', p: 'mrmbllmrmmrmbllmrmmrmbllmrm', s: 'mfmmfmmfm|rmallmr', b: 'mlraf', c: 'Jurusnya: belok, masuk, ambil, balik, keluar, lalu hadap lurus lagi.' },
      { j: 'Dua sisi', p: 'mlmmbllmmlmmmrmmbllmmrm', s: 'mlfl2[m]mrfrm|mmall2[m]', b: 'mlrauf', c: 'Jurus yang sama dipakai di kiri dan di kanan.' },
      { j: 'Jurus di dalam perulangan', p: '3(mlmbllmlm)m', s: '3[fm]m|mlmallml', b: 'mlrauf', c: 'Perulangan boleh berisi panggilan jurus.' },
      { j: 'Perulangan di dalam jurus', p: '3(r3(m)bll3(m)rmm)', s: '3[f2[m]]|r3[m]all3[m]r', b: 'mlrauf', c: 'Jurusnya masuk ke lorong samping, mengambil baterai, lalu kembali.' },
      { j: 'Bunga', p: '4(3(m)bll3(m)r)', s: '4[fr]|3[m]all3[m]', b: 'mlrauf', c: 'Satu kelopak satu jurus. Isi jurusnya memakai perulangan.' }] },
    { n: 'Tantangan', t: 'kota', k: 'Semua yang sudah dipelajari dipakai bersama. Tidak ada satu jawaban yang paling benar.', l: [
      { j: 'Keliling kota', p: '3(mmbmmr)', s: '3[2[m]a2[m]r]', b: 'mlrauhjJf', c: 'Cari polanya dulu sebelum menyusun blok.' },
      { j: 'Gedung bertingkat', p: '2(4(m)blml4(m)brmr)', s: '2[4[m]alml4[m]armr]', b: 'mlrauhjJf', c: 'Dua lantai membentuk satu pola: ke kanan, naik, ke kiri, naik.' },
      { j: 'Rute kurir', p: 'mmmblmmmblmmrmmb', s: '2[3[m]al]2[m]r2[m]a', b: 'mlrauhjJf', c: 'Bagian awalnya berulang, bagian akhirnya tidak.' },
      { j: 'Siput pemungut', p: '6(m)br6(m)r3(m)b3(m)r4(m)br4(m)r2(m)br2(m)', s: 'h[mi(b)[a]i(n)[r]]', b: 'mlrauhjJf', c: 'Gabungkan dua pemeriksaan di setiap kotak.' },
      { j: 'Labirin besar', map: ['#########', '#S..#...#', '###.#.#.#', '#...#.#.#', '#.###.#.#', '#.....#.#', '#.###.#.#', '#...#..G#', '#########'], d: 1, s: 'h[i(k)[lm]:[i(d)[m]:[r]]]', b: 'mlrauhjJf', c: 'Aturan tangan kiri di dinding tetap berlaku, walaupun labirinnya besar.' }] },
  ];
})(typeof window !== 'undefined' ? window : globalThis);

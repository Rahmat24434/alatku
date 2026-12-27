// Halaman teks: menggantikan isi "tentang" dan "kebijakan-privasi" dari lama.json.
export default {
  tentang: {
    title: 'Tentang Alatku',
    desc: 'Alatku adalah kumpulan alat online gratis berbahasa Indonesia yang berjalan di browser tanpa mengunggah file.',
    isi: `<article class="view prose" data-view="tentang"><h1>Tentang Alatku</h1>
<p>Alatku adalah kumpulan alat online gratis berbahasa Indonesia untuk pekerjaan sehari-hari: mengompres, mengubah, dan mengedit PDF, memindai dokumen, menghapus latar dan memperjelas foto, mengedit video dan musik, mendesain poster dan undangan, menghitung listrik, cicilan, dan nilai sekolah, membuat tulisan unik, mengundi nama, sampai mengecek keyboard dan kamera.</p>
<p>Situs ini bagian dari <a href="https://urusanku.id/">Urusanku</a>, dibuat oleh Rahmat Ridhatullah.</p>
<h2>Bagaimana Alatku bekerja</h2>
<p>Alat berjalan langsung di browser perangkatmu. File yang kamu pilih dibaca dan diproses di komputer atau HP-mu sendiri, lalu hasilnya diunduh dari sana juga. Tidak ada file yang diunggah ke server, sehingga dokumen pribadi seperti KTP, ijazah, atau surat dinas tetap berada di tanganmu.</p>
<p>Beberapa alat memang harus menghubungi layanan lain supaya bisa bekerja: kurs mata uang, cek alamat IP, tes kecepatan internet, serta suara ke teks dan subtitle otomatis yang memakai pengenal ucapan milik browser. Rinciannya ada di <a href="kebijakan-privasi.html">Kebijakan Privasi</a>.</p>
<h2>Gratis dan tanpa daftar</h2>
<p>Alatku bisa dipakai tanpa membuat akun dan tanpa batas jumlah file. Situs ini dihosting di GitHub Pages dan kode sumbernya terbuka di <a href="https://github.com/Rahmat24434/alatku" rel="noopener">GitHub</a>.</p>
<h2>Angka dan aturan</h2>
<p>Kalkulator memakai tarif dan aturan yang sumbernya ditulis di halaman masing-masing. Hasilnya perkiraan untuk membantumu merencanakan, bukan keputusan resmi bank, PLN, sekolah, atau dokter. Bila ada angka yang sudah berubah, beri tahu lewat tombol komentar di bawah halaman.</p>
<h2>Pustaka sumber terbuka yang dipakai</h2>
<ul>
<li>PDF.js dari Mozilla (lisensi Apache 2.0) untuk membaca dan menampilkan PDF.</li>
<li>pdf-lib (lisensi MIT) untuk menyusun dan mengubah PDF.</li>
<li>JSZip (lisensi MIT) untuk file ZIP dan dokumen Office.</li>
<li>7-Zip karya Igor Pavlov, lewat 7z-wasm (lisensi GNU LGPL dengan pembatasan unRAR) untuk membuat dan membuka arsip 7z, RAR, dan lainnya. Kode sumbernya tersedia di <a href="https://www.7-zip.org" rel="noopener">7-zip.org</a> dan <a href="https://github.com/use-strict/7z-wasm" rel="noopener">github.com/use-strict/7z-wasm</a>.</li>
<li>libheif dan libde265 (lisensi GNU LGPL 3.0) untuk membuka foto HEIC dari iPhone. Kode sumbernya di <a href="https://github.com/strukturag/libheif" rel="noopener">github.com/strukturag/libheif</a>.</li>
<li>QPDF (lisensi Apache 2.0) untuk mengunci dan membuka kunci PDF.</li>
<li>Tesseract OCR lewat Tesseract.js (lisensi Apache 2.0) untuk membaca teks di gambar.</li>
<li>U2-Net dan MODNet (lisensi Apache 2.0) untuk menghapus latar foto, dijalankan dengan ONNX Runtime (lisensi MIT).</li>
<li>Real-ESRGAN (lisensi BSD 3-Clause) untuk memperjelas foto.</li>
<li>ZXing-C++ (lisensi Apache 2.0), JsBarcode, dan QR Code Generator oleh Kazuhiko Arase (lisensi MIT) untuk QR dan barcode.</li>
<li>gifenc (lisensi MIT) untuk membuat GIF.</li>
<li>Mediabunny (lisensi MPL 2.0) untuk membaca dan menulis video dan audio, dengan pengolah MP3 dari LAME dan AAC dari FFmpeg (lisensi GNU LGPL).</li>
<li>Ikon Lucide (lisensi ISC).</li>
<li>Huruf Hanken Grotesk, Bricolage Grotesque, Spline Sans Mono, Noto, Playwrite Indonesia, serta huruf judul dan tulisan tangan di studio konten (SIL Open Font License dan Apache 2.0).</li>
</ul>
<p>Teks lisensi lengkapnya ada di <a href="assets/THIRD-PARTY-LICENSES.txt">daftar lisensi</a>.</p>
<h2>Masukan dan laporan masalah</h2>
<p>Punya ide alat baru atau menemukan masalah? Tulis lewat tombol komentar di bawah setiap halaman, atau lewat <a href="https://github.com/Rahmat24434/alatku/issues" rel="noopener">Issues di GitHub</a>.</p></article>`,
  },
  'kebijakan-privasi': {
    title: 'Kebijakan Privasi | Alatku',
    desc: 'Kebijakan privasi Alatku: file diproses di perangkatmu dan tidak diunggah ke server.',
    isi: `<article class="view prose" data-view="kebijakan-privasi"><h1>Kebijakan Privasi</h1>
<p class="lead">Berlaku sejak 25 Desember 2026.</p>
<h2>File dan isian yang kamu proses</h2>
<p>Pemrosesan file di Alatku (PDF, dokumen Office, gambar, suara, video, dan teks) dilakukan di dalam browser perangkatmu. File tidak dikirim ke server Alatku, dan Alatku tidak menyimpan salinannya. Pengecualiannya hanya alat pengenal ucapan yang dijelaskan di bagian <b>Alat yang menghubungi layanan lain</b>. Angka yang kamu isi di kalkulator juga dihitung di perangkatmu.</p>
<h2>Kamera, mikrofon, dan sensor</h2>
<p>Alat seperti scan QR, tes kamera, tes mikrofon, dan waterpass meminta izin ke browser lebih dulu. Gambar dan suaranya hanya diolah di perangkatmu, tidak dikirim ke mana pun. Izinnya bisa dicabut kapan saja lewat setelan browser.</p>
<h2>Yang tersimpan di perangkatmu</h2>
<p>Beberapa alat menyimpan isian terakhirmu, seperti catatan, daftar nama undian, dan jumlah tasbih, di penyimpanan browser supaya tidak hilang saat halaman ditutup. Editor video dan studio desain juga menyimpan proyek serta foto dan video yang kamu masukkan di sana, sampai kamu menghapusnya. Isinya hanya ada di perangkat itu dan terhapus bila kamu membersihkan data situs.</p>
<h2>Alat yang menghubungi layanan lain</h2>
<ul>
<li><b>Kurs mata uang</b> mengambil daftar kurs harian dari ExchangeRate-API, dengan cadangan Frankfurter. Jumlah uang yang kamu ketik tidak dikirim.</li>
<li><b>Cek alamat IP</b> meminta alamat IP dan perkiraan lokasimu dari Cloudflare, dengan cadangan ipify.</li>
<li><b>Tes kecepatan internet</b> mengunduh dan mengunggah data acak ke server Cloudflare.</li>
<li><b>Suara ke teks</b> dan <b>subtitle otomatis</b> memakai pengenal ucapan bawaan browser. Di Chrome suaranya dikirim ke layanan Google, di Edge ke layanan Microsoft, lalu tulisannya dikembalikan ke halaman ini.</li>
<li><b>Teks ke suara</b> memakai suara yang disediakan perangkat atau browsermu. Suara yang namanya memuat kata Google atau Online dibuat di server penyedia browser, jadi teksnya dikirim ke sana.</li>
</ul>
<p>Alat seperti hapus background, perjelas foto, dan gambar ke teks mengunduh modelnya dari situs ini ke perangkatmu saat pertama dipakai. Yang bergerak hanya modelnya ke perangkatmu, fotomu tidak dikirim ke mana pun.</p>
<p>Seperti kunjungan ke situs mana pun, layanan itu dapat melihat alamat IP-mu. Permintaannya baru dikirim saat kamu membuka alat tersebut.</p>
<h2>Data yang tercatat</h2>
<p>Alatku tidak memiliki akun pengguna dan tidak mengumpulkan data pribadi. Situs ini dihosting oleh GitHub Pages; seperti layanan hosting pada umumnya, GitHub dapat mencatat data teknis seperti alamat IP untuk keamanan dan operasional. Lihat <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">Pernyataan Privasi GitHub</a>.</p>
<h2>Statistik, tombol suka, dan komentar</h2>
<p>Untuk mengetahui jumlah pengunjung dan alat yang paling sering dipakai, Alatku mencatat statistik anonim lewat <a href="https://www.goatcounter.com/" rel="noopener">GoatCounter</a> tanpa cookie. Yang tercatat hanya alamat halaman, situs perujuk, jenis peramban, lebar layar, perkiraan negara (alamat IP tidak disimpan), dan penanda bahwa sebuah alat dipakai atau hasilnya diunduh. Isi file, teks yang kamu ketik, dan hasil alat tidak pernah ikut dikirim.</p>
<p>Bila halaman gagal berjalan, pesan galat teknisnya dicatat tanpa isianmu. Kalau kamu menekan tombol suka atau mengirim masukan, pilihan dan tulisanmu disimpan bersama alamat halaman dan jenis perangkat di Google Sheets milik pembuat situs. Nama atau kontak hanya ada bila kamu menulisnya.</p>
<h2>Iklan dan cookie</h2>
<p>Jika Alatku menampilkan iklan dari Google AdSense, pihak ketiga termasuk Google menggunakan cookie untuk menayangkan iklan berdasarkan kunjunganmu sebelumnya ke situs ini atau situs lain. Penggunaan cookie iklan memungkinkan Google dan mitranya menayangkan iklan berdasarkan kunjungan tersebut. Kamu dapat menonaktifkan iklan yang dipersonalisasi melalui <a href="https://www.google.com/settings/ads" rel="noopener">Setelan Iklan Google</a>, atau menonaktifkan cookie pihak ketiga untuk iklan yang dipersonalisasi melalui <a href="https://www.aboutads.info/choices/" rel="noopener">aboutads.info</a>.</p>
<h2>Tautan ke situs lain</h2>
<p>Alatku memuat tautan ke situs lain, termasuk situs resmi pemerintah, yang memiliki kebijakan privasinya sendiri.</p>
<h2>Kontak</h2>
<p>Pertanyaan tentang kebijakan ini dapat disampaikan lewat tombol komentar di bawah halaman atau <a href="https://github.com/Rahmat24434/alatku/issues" rel="noopener">Issues di GitHub</a>.</p></article>`,
  },
};

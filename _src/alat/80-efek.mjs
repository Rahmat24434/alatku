// Halaman efek video dan efek foto sekali jadi. Nama dan jumlah efek dibaca dari _src/efek.json (dibuat contoh-template.cjs).
import fs from 'node:fs';
import { DROP, fPilih, fSeg, LARI, e, STUDIO_VIDEO } from '../bantu.mjs';
const EF = JSON.parse(fs.readFileSync(new URL('../efek.json', import.meta.url), 'utf8')), P = '{{PESAN}}', MALAS = STUDIO_VIDEO;
const daftar = (k, batas = 9) => `<ul>${EF[k].kat.filter(([n]) => n !== 'Populer').map(([n, l]) => `<li><strong>${e(n)}</strong>: ${l.slice(0, batas).map(e).join(', ')}${l.length > batas ? `, dan ${l.length - batas} lainnya` : ''}.</li>`).join('')}</ul>`;
const CONTOH = JSON.parse(fs.readFileSync(new URL('../contoh-efek.json', import.meta.url), 'utf8')); // dibuat _src/contoh-efek.cjs
const panel = (id, foto) => `${DROP(id, foto ? { judul: 'Pilih foto', ket: 'JPG, PNG, WebP, HEIC, atau GIF', accept: 'image/*,.heic,.heif' } : { judul: 'Pilih video', ket: 'MP4, MOV, MKV, WebM, atau hasil rekaman HP', accept: 'video/*,.mkv,.avi,.3gp,.ts,.m4v' })}<section class="ef-contoh" data-contoh><p>${foto ? 'Mau lihat dulu? Ketuk contohnya, fotomu menyusul.' : 'Mau lihat dulu? Ketuk contohnya, videomu menyusul.'}</p><ul>${CONTOH[foto ? 'foto' : 'video'].map((x) => `<li><button type="button" data-f="${x.f}" data-e="${x.id}"><img src="contoh/ef/${x.f}-${x.id}.webp" width="144" height="192" alt="" loading="lazy" decoding="async"><span>${e(x.n)}</span></button></li>`).join('')}</ul></section>
<div class="filecard" data-info hidden></div>
<div data-kerja hidden><div class="ef-dua"><div class="ef-kiri"><div data-layar></div><p class="hint" data-ket></p></div>
<div class="ef-kanan studio-mini">${fSeg('jenis', 'Pilih', [['efek', `${EF.efek.n} efek`], ['filter', `${EF.filter.n} filter`]], 'efek')}<div class="ef-atur" data-atur-efek hidden></div><div class="ef-kisi" data-kisi></div></div></div>
<div class="opts">${foto ? fPilih(id, 'hasil', 'Simpan sebagai', [['jpg', 'Foto JPG'], ['png', 'Foto PNG'], ['mp4', 'Video 6 detik, efeknya bergerak']], 'jpg') : fPilih(id, 'sisi', 'Resolusi hasil', [[720, '720p, lebih cepat'], [1080, 'Sampai 1080p'], [2160, 'Sampai 4K']], 1080)}</div></div>
${LARI(foto ? 'Simpan hasilnya' : 'Simpan video', { lain: '<button type="button" class="btn btn-ghost" data-editor>Sunting di editor lengkap</button>' })}${P}`;
const PRIV = (x) => [`${x} diunggah ke server?`, 'Tidak. Efeknya dikerjakan kartu grafis HP atau laptopmu sendiri, dan filenya tidak dikirim ke mana pun.'];

export default [
  {
    id: 'efek-video', cat: 'kon', ikon: 'wand-sparkles', name: 'Efek Video', short: `${EF.efek.n} efek dan ${EF.filter.n} filter: glitch, VHS, zoom beat, salju.`, kata: 'efek video online gratis efek glitch vhs video zoom beat efek capcut filter video estetik efek retro kamera handycam efek salju hujan efek neon tanpa watermark',
    title: `${EF.efek.n} Efek Video Online Gratis: Glitch, VHS, Zoom Beat`, desc: `Beri efek pada video langsung di browser: glitch, VHS, zoom beat, neon, salju, film lama, dan ${EF.filter.n} filter warna. Tinggal ketuk, simpan MP4 tanpa watermark.`,
    js: ['media.js', 't-videomudah.js', 't-efek.js'], malas: MALAS, panel: panel('efek-video', false),
    isi: `<h2>Daftar efeknya</h2>${daftar('efek')}<h2>Daftar filternya</h2>${daftar('filter', 7)}`,
    how: ['Pilih videonya. Contoh tiap efek langsung memakai gambar dari videomu.', 'Ketuk efek, atau pindah ke tab filter untuk mengubah warnanya. Keduanya bisa dipakai bersamaan.', 'Atur kekuatannya. Centang <strong>Tumpuk dengan efek berikutnya</strong> untuk menggabungkan sampai lima efek.', 'Klik <strong>Simpan video</strong>.'],
    faq: [['Efek zoom beat bisa pas dengan lagunya?', 'Bisa. Saat kamu memilih efek dari kelompok Ketukan musik, tempo lagu di videomu dicari otomatis dan efeknya jatuh di ketukannya.'], ['Efeknya hanya di sebagian video, bisa?', 'Klik <strong>Sunting di editor lengkap</strong>, lalu geser ujung efek di garis waktu.'], ['Suaranya ikut berubah?', 'Tidak. Suara aslinya tetap. Untuk mengubah suara, pakai <a href="pengubah-suara.html">Pengubah Suara</a>.'], PRIV('Videonya'), ['Browser apa yang didukung?', 'Chrome dan Edge terbaru di laptop maupun Android. Safari di iPhone butuh iOS 26 ke atas.']],
    terkait: ['edit-video', 'template-video', 'efek-foto', 'jedag-jedug', 'kecepatan-video', 'efek-suara'],
  },
  {
    id: 'efek-foto', cat: 'kon', ikon: 'sparkles', name: 'Efek Foto', short: 'Glitch, film lama, neon, lukisan, salju, dan bingkai.', kata: 'efek foto online gratis efek glitch foto vintage efek neon garis foto jadi lukisan efek hujan salju bingkai foto estetik foto bergerak live photo filter foto retro polaroid',
    title: `Efek Foto Online Gratis: ${EF.efek.n} Efek dan ${EF.filter.n} Filter`, desc: `Beri efek pada foto: glitch, film lama, neon, lukisan, hujan, salju, dan bingkai. Simpan sebagai JPG, PNG, atau video pendek yang efeknya bergerak.`,
    js: ['media.js', 't-videomudah.js', 't-efek.js'], malas: MALAS, panel: panel('efek-foto', true),
    isi: `<h2>Yang bisa dicoba</h2>${daftar('efek', 7)}<h2>Foto jadi video pendek</h2><p>Salju, hujan, kilau, dan cahaya bocor bergerak terus. Pilih <strong>Video 6 detik</strong> supaya geraknya ikut tersimpan, cocok untuk status WhatsApp dan Story.</p>`,
    how: ['Pilih fotonya.', 'Ketuk efek atau filter. Contohnya memakai fotomu sendiri.', 'Untuk efek yang bergerak, jeda di saat yang paling pas.', 'Pilih JPG, PNG, atau video, lalu klik <strong>Simpan hasilnya</strong>.'],
    faq: [['Ukuran fotonya berkurang?', 'Foto sampai 4096 piksel disimpan dalam ukuran asli. Yang lebih besar dikecilkan ke 4096 piksel supaya HP tetap kuat mengolahnya.'], ['Bisa beberapa efek sekaligus?', 'Bisa, sampai lima. Centang <strong>Tumpuk dengan efek berikutnya</strong> sebelum mengetuk efek yang lain.'], PRIV('Fotonya')],
    terkait: ['edit-foto', 'efek-video', 'desain-gambar', 'foto-ke-sketsa', 'teks-di-foto', 'foto-jadi-video'],
  },
];

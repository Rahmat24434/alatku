// Aksara Bali, Lontara, dan Arab Melayu (assets/t-aksara2.js).
import fs from 'node:fs';
import vm from 'node:vm';
import { e } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const c = vm.createContext({ console }); c.window = c; c.globalThis = c;
for (const f of ['t-aksara.js', 't-aksara2.js']) vm.runInContext(fs.readFileSync(new URL('../../assets/' + f, import.meta.url), 'utf8'), c);
const A = c.Alatku, P = '{{PESAN}}';
const seg = (a, b) => `<div class="field"><span class="label">Arah</span><div class="seg" data-seg="arah"><button type="button" data-v="ke" aria-pressed="true">${a}</button><button type="button" data-v="dari" aria-pressed="false">${b}</button></div></div>`;
const tulis = (id, v, ph) => `<div class="field"><label class="label" for="${id}">Tulis di sini</label><textarea id="${id}" rows="3" data-isi placeholder="${e(ph || '')}">${e(v)}</textarea></div>`;
const contoh = (L) => `<div class="chips" aria-label="Contoh">${L.map((x) => `<button type="button" data-contoh="${e(x)}">${e(x)}</button>`).join('')}</div>`;
const aksi = '<div class="actions"><button type="button" class="btn btn-primary" data-salin>Salin</button><button type="button" class="btn btn-ghost" data-gambar>Unduh gambar</button></div>' + P;
const kisi = (kls, lang, L) => `<div class="kisi-aksara ${kls}">${L.map(([a, n]) => `<span><b lang="${lang}">${a}</b><small>${e(n)}</small></span>`).join('')}</div>`;
export default [
  {
    id: 'aksara-bali', cat: 'txt', ikon: 'scroll-text', name: 'Aksara Bali', short: 'Tulisan Latin ke aksara Bali dan sebaliknya.', kata: 'aksara bali translate aksara bali ke latin latin ke aksara bali online aksara bali generator gantungan pengangge aksara bali angka 1-10 om swastiastu hanacaraka bali anacaraka pasang aksara',
    title: 'Translate Aksara Bali: Latin ke Aksara Bali dan Sebaliknya', desc: 'Ubah tulisan Latin ke aksara Bali lengkap dengan gantungan dan pangangge, atau aksara Bali ke Latin. Ada tabel aksara, angka 1-10, dan unduhan gambar.',
    js: ['t-aksara.js', 't-aksara2.js'], tool: 'aksara-bali',
    panel: `${seg('Latin ke Bali', 'Bali ke Latin')}${tulis('ab-isi', 'om swastyastu, rahajeng semeng')}${contoh(['om swastyastu', 'matur suksma', 'rahajeng rahina galungan', 'pura luhur', 'bali'])}
<div class="field"><span class="label">Hasil</span><p class="big-out aksara aksara-bl" data-keluar lang="ban">${A.keBali('om swastyastu, rahajeng semeng')}</p></div>
<div class="checks"><label class="check"><input type="checkbox" data-o="tanpaSpasi"> Tanpa spasi (cara tradisional)</label><label class="check"><input type="checkbox" data-o="taling"> Semua e dibaca é (seperti "saté")</label></div>${aksi}`,
    isi: `<h2>Aksara wianjana</h2>${kisi('aksara-bl', 'ban', 'ha na ca ra ka da ta sa wa la ma ga ba nga pa ja ya nya'.split(' ').map((x) => [A.keBali(x), x]))}
<h2>Pangangge suara dan tengenan</h2>${kisi('aksara-bl', 'ban', [['ki', 'ulu (i)'], ['ku', 'suku (u)'], ['ké', 'taleng (é)'], ['ko', 'taleng tedong (o)'], ['kê', 'pepet (e)'], ['kang', 'cecek (ng)'], ['kar', 'surang (r)'], ['kah', 'bisah (h)'], ['kak', 'adeg-adeg (mati)']].map(([a, n]) => [A.keBali(a), n]))}
<h2>Gantungan</h2><p>Kalau huruf di depannya mati, huruf berikutnya ditulis menggantung di bawah. Contohnya:</p>${kisi('aksara-bl', 'ban', ['akna', 'akta', 'aksa', 'amba', 'anda', 'angga', 'kra', 'kya', 'swa', 'kla'].map((x) => [A.keBali(x), x]))}
<h2>Angka Bali 0 sampai 10</h2>${kisi('aksara-bl', 'ban', [...Array(11).keys()].map((n) => [String(n).split('').map((d) => String.fromCharCode(0x1B50 + +d)).join(''), String(n)]))}<p>Di dalam kalimat, angka diapit carik (᭞) supaya tidak tertukar dengan huruf.</p>`,
    how: ['Ketik kalimat berbahasa Bali dengan huruf Latin.', 'Tulis é untuk bunyi seperti pada "saté" dan e untuk bunyi seperti pada "semeng".', 'Salin hasilnya, atau unduh sebagai gambar kalau dipakai di Word.'],
    faq: [['Apakah ini menerjemahkan bahasa Indonesia ke bahasa Bali?', 'Tidak. Yang diganti hanya hurufnya, jadi kalimatnya harus sudah berbahasa Bali.'], ['Kenapa hasilnya berbeda dari buku pasang aksara?', 'Kata serapan Sanskerta dan Kawi ditulis dengan aksara sualalita yang harus dihafal satu per satu. Di sini hanya salam seperti om swastyastu yang sudah disesuaikan. Untuk tugas, papan nama, atau undangan, minta guru bahasa Bali memeriksanya.'], ['Tulisannya jadi kotak-kotak saat ditempel?', 'Perangkat tujuannya belum punya huruf Bali. Pasang Noto Serif Balinese, atau pakai tombol <strong>Unduh gambar</strong>.']],
    terkait: ['aksara-jawa', 'aksara-sunda', 'aksara-lontara', 'arab-melayu'],
  },
  {
    id: 'aksara-lontara', cat: 'txt', ikon: 'scroll-text', name: 'Aksara Lontara', short: 'Tulisan Latin ke aksara Bugis dan Makassar.', kata: 'aksara lontara translate aksara lontara bugis lengkap aksara lontara makassar latin ke lontara aksara bugis mandar huruf lontara sulawesi selatan',
    title: 'Translate Aksara Lontara Bugis dan Makassar, Latin ke Lontara', desc: 'Ubah tulisan Latin ke aksara Lontara Bugis atau Makassar, dan sebaliknya. Lengkap dengan 23 huruf induk, tanda vokal, dan unduhan gambar.',
    js: ['t-aksara.js', 't-aksara2.js'], tool: 'aksara-lontara',
    panel: `${seg('Latin ke Lontara', 'Lontara ke Latin')}${tulis('al-isi', 'sulapa eppa')}${contoh(['tabé', 'ininnawa', 'sipakatau', 'siri na pacce', 'makassar'])}
<div class="field"><span class="label">Hasil</span><p class="big-out aksara aksara-lt" data-keluar lang="bug">${A.keLontara('sulapa eppa')}</p></div>
<div class="checks"><label class="check"><input type="checkbox" data-o="makassar"> Aksara Makassar (19 huruf, tanpa ngka, mpa, nra, nca)</label><label class="check"><input type="checkbox" data-o="taling"> Semua e dibaca é</label></div>${aksi}`,
    isi: `<h2>23 huruf induk (ina sure')</h2>${kisi('aksara-lt', 'bug', 'ka ga nga ngka pa ba ma mpa ta da na nra ca ja nya nca ya ra la wa sa a ha'.split(' ').map((x) => [A.keLontara(x), x]))}
<h2>Tanda vokal (ana' sure')</h2>${kisi('aksara-lt', 'bug', [['ka', 'tanpa tanda: ka'], ['ki', 'titik di atas: ki'], ['ku', 'titik di bawah: ku'], ['ké', 'di depan: ké'], ['ko', 'di belakang: ko'], ['kê', 'di atas: ke (Bugis)']].map(([a, n]) => [A.keLontara(a), n]))}
<h2>Huruf mati tidak ditulis</h2><p>Lontara adalah aksara suku kata. Bunyi penutup seperti ng, k, atau huruf ganda tidak ditulis, dan pembaca menebaknya dari kalimat. Karena itu "bugi", "bugis", dan "buggi" tampak sama, dan pembacaan dari Lontara ke Latin selalu perlu disesuaikan.</p>${tbl(['Latin', 'Lontara', 'Terbaca'], ['bugis', 'makassar', 'sipakatau', 'ininnawa'].map((x) => [x, `<span class="aksara-lt" lang="bug">${A.keLontara(x)}</span>`, A.dariLontara(A.keLontara(x))]))}`,
    how: ['Ketik kata berbahasa Bugis atau Makassar dengan huruf Latin.', 'Pilih Aksara Makassar kalau tidak memakai huruf ngka, mpa, nra, dan nca.', 'Salin hasilnya atau unduh sebagai gambar.'],
    faq: [['Apa beda Lontara Bugis dan Makassar?', 'Bentuk hurufnya sama. Bugis punya empat huruf sengau tambahan (ngka, mpa, nra, nca) dan vokal e pepet, sedangkan Makassar tidak memakainya.'], ['Kenapa namanya lontara?', 'Dulu ditulis di atas daun lontar. Bentuknya yang bersudut dikaitkan dengan falsafah sulapa eppa, segi empat.'], ['Bisa untuk bahasa Mandar?', 'Bisa. Mandar memakai aksara yang sama, pilih yang mendekati Makassar.']],
    terkait: ['aksara-bali', 'aksara-jawa', 'aksara-sunda', 'arab-melayu'],
  },
  {
    id: 'arab-melayu', cat: 'txt', ikon: 'languages', name: 'Arab Melayu (Jawi)', short: 'Tulisan Latin ke Arab Melayu dan sebaliknya.', kata: 'arab melayu translate arab melayu ke indonesia latin ke arab melayu tulisan arab melayu riau jawi pegon arab gundul converter huruf arab melayu a sampai z kelas 1 kelas 2 kelas 3 kelas 4 muatan lokal',
    title: 'Translate Arab Melayu: Latin ke Jawi dan Jawi ke Latin', desc: 'Ubah tulisan Latin ke Arab Melayu (Jawi) dan sebaliknya, lengkap dengan tabel huruf a sampai z, huruf saksi, dan contoh kata untuk pelajaran muatan lokal Riau.',
    js: ['t-aksara.js', 't-aksara2.js'], malas: ['kata-data.js'], tool: 'arab-melayu',
    panel: `${seg('Latin ke Arab Melayu', 'Arab Melayu ke Latin')}${tulis('am-isi', 'Budi pergi ke sekolah. Ibu memasak nasi di dapur.')}${contoh(['saya suka membaca buku', 'ayah dan ibu', 'rumah besar di tepi sungai', 'anak-anak bermain bola', 'selamat pagi'])}
<div class="field"><span class="label">Hasil</span><p class="big-out aksara aksara-am" data-keluar dir="auto" lang="ms-Arab">${A.keMelayu('Budi pergi ke sekolah. Ibu memasak nasi di dapur.')}</p></div>${aksi}`,
    isi: `<h2>Huruf Arab Melayu a sampai z</h2>${kisi('aksara-am', 'ms-Arab', [['ا', 'a, e'], ['ب', 'b'], ['چ', 'c'], ['د', 'd'], ['ف', 'f'], ['ڬ', 'g'], ['ه', 'h'], ['اي', 'i di awal'], ['ج', 'j'], ['ک', 'k'], ['ل', 'l'], ['م', 'm'], ['ن', 'n'], ['ڠ', 'ng'], ['ڽ', 'ny'], ['او', 'o, u di awal'], ['ڤ', 'p'], ['ق', 'q, k di akhir'], ['ر', 'r'], ['س', 's'], ['ش', 'sy'], ['ت', 't'], ['ۏ', 'v'], ['و', 'w, u, o'], ['ي', 'y, i, é'], ['ز', 'z']])}
<p>Lima huruf tidak ada dalam bahasa Arab: <span class="aksara-am" lang="ms-Arab">چ ڠ ڤ ڬ ڽ</span>. Itulah ciri tulisan Arab Melayu.</p>
<h2>Huruf saksi</h2><p>Arab Melayu ditulis tanpa harakat. Vokalnya ditandai huruf saksi: alif untuk a, wau untuk u dan o, ya untuk i dan é. Bunyi e pepet tidak ditulis.</p>${tbl(['Aturan singkat', 'Contoh'], [['Suku kata kedua dari belakang yang terbuka memakai huruf saksi', 'buku'], ['Bunyi a di akhir ditulis hanya setelah huruf tertentu, misalnya d, r, l, w, ng', 'kuda'], ['Setelah huruf lain, a di akhir biasanya tidak ditulis', 'mata'], ['Huruf k di akhir kata memakai qaf', 'anak'], ['Vokal yang bertemu a-i dan a-u diberi hamzah', 'laut'], ['Kata ulang diberi angka dua', 'anak-anak'], ['Kata serapan Arab ditulis seperti aslinya', 'selamat']].map(([a, k]) => [a, `${k} <span class="aksara-am" lang="ms-Arab" dir="rtl">${A.keMelayu(k)}</span>`]))}
<h2>Contoh kata pelajaran</h2>${kisi('aksara-am', 'ms-Arab', 'ibu ayah adik kakak rumah sekolah guru murid buku pintu meja kursi ikan ayam kucing burung nasi air satu dua tiga empat lima enam'.split(' ').map((x) => [A.keMelayu(x), x]))}`,
    how: ['Ketik kalimat dengan huruf Latin. Tulis é untuk bunyi seperti pada "bébék".', 'Baca hasilnya dari kanan ke kiri.', 'Untuk membaca tulisan Arab Melayu, balik arahnya lalu tempel tulisannya. Kalau ada tanda garis miring, itu beberapa kemungkinan bacaannya.'],
    faq: [['Apakah ejaannya selalu benar?', 'Kata sehari-hari umumnya sesuai kaidah, tetapi ada beberapa aliran ejaan, dan buku pelajaran daerahmu bisa berbeda. Cocokkan dengan contoh gurumu.'], ['Apa beda Arab Melayu, Jawi, dan Pegon?', 'Arab Melayu dan Jawi adalah tulisan yang sama. Pegon dipakai untuk bahasa Jawa dan Sunda, dengan beberapa huruf yang berbeda.'], ['Kenapa pembacaan ke Latin kadang aneh?', 'Karena vokalnya tidak lengkap. Kata yang dikenal dicari di daftar kata, sisanya dieja per huruf dan perlu kamu sesuaikan.'], ['Hurufnya disalin ke Word berantakan?', 'Atur paragrafnya menjadi kanan ke kiri, lalu pakai huruf seperti Traditional Arabic atau Noto Naskh Arabic.']],
    terkait: ['keyboard-arab', 'menebalkan-huruf-hijaiyah', 'aksara-jawa', 'aksara-bali', 'aksara-lontara'],
  },
];

// Susunan acara dan teks MC (assets/t-acara.js, data di assets/acara-data.js).
import fs from 'node:fs';
import vm from 'node:vm';
import { e, LU } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const c = vm.createContext({ console }); c.window = c; c.globalThis = c;
for (const f of ['acara-data.js', 't-acara.js']) vm.runInContext(fs.readFileSync(new URL('../../assets/' + f, import.meta.url), 'utf8'), c);
const A = c.Alatku, P = '{{PESAN}}', S = (id, x) => { const J = A.acaraJenis(id); return { jenis: id, bahasa: 'id', acara: J.a, tgl: '', mulai: J.m, tempat: J.t, mc: '', tamu: '', L: A.acaraBaru(id), ...x }; };
const tabel = (id) => { const s = S(id), W = A.acaraWaktu(s); return tbl(['Waktu', 'Kegiatan', 'Petugas'], s.L.map((r, i) => [W[i], e(r.n), e(r.p)])); };
const teks = (id) => A.acaraTeks(S(id)).map((o) => `<p><strong>${e(o.n)}.</strong> ${e(o.t).replace(/\n/g, '<br>')}</p>`).join('');
export default [
  {
    id: 'susunan-acara', cat: 'txt', ikon: 'mic', name: 'Susunan Acara', short: 'Rundown 21 jenis acara dengan jam otomatis, plus naskah MC.', kata: 'susunan acara teks mc rundown acara susunan acara isra miraj maulid nabi pengajian resepsi pernikahan akad nikah lamaran ulang tahun anak rapat rt pkk seminar upacara bendera perpisahan sekolah halalbihalal 17 agustus natal teks mc pembukaan acara formal teks mc bahasa inggris contoh naskah pembawa acara',
    title: 'Susunan Acara Otomatis: Rapat, Pengajian, Nikah, 21 Acara', desc: 'Buat susunan acara dan teks MC untuk Isra Mikraj, pengajian, pernikahan, rapat, seminar, upacara bendera, ulang tahun, dan lainnya. Jamnya dihitung otomatis, unduh Word.',
    js: ['acara-data.js', 't-acara.js'], malas: ['docx-tulis.js'], tool: 'susunan-acara',
    panel: `<div class="opts"><div class="field"><label class="label" for="acr-j">Jenis acara</label><select id="acr-j" data-jenis></select></div><div class="field"><span class="label">Bahasa</span><div class="seg" data-seg="bahasa"><button type="button" data-v="id" aria-pressed="true">Indonesia</button><button type="button" data-v="en" aria-pressed="false">Inggris</button></div></div></div>
<div class="field"><label class="label" for="acr-n">Nama acara</label><input type="text" id="acr-n" data-acara autocomplete="off"></div>
<div class="opts"><div class="field"><label class="label" for="acr-t">Tanggal</label><input type="date" id="acr-t" data-tgl></div><div class="field"><label class="label" for="acr-w">Mulai pukul</label><input type="time" id="acr-w" data-jam></div><div class="field"><label class="label" for="acr-p">Tempat</label><input type="text" id="acr-p" data-tempat autocomplete="off"></div><div class="field"><label class="label" for="acr-m">Nama pembawa acara</label><input type="text" id="acr-m" data-mc placeholder="Nama MC" autocomplete="off"></div></div>
<div class="field"><label class="label" for="acr-u">Tamu yang disebut di pembukaan, satu per baris</label><textarea id="acr-u" data-tamu rows="2" placeholder="Bapak Kepala Desa Melati"></textarea></div>
<div class="acr-tabel" data-baris></div><p class="hint" data-total></p><div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-tambah>${LU('plus')}Tambah kegiatan</button><button type="button" class="btn btn-ghost btn-sm" data-ulang>Kembalikan contoh</button></div>
<div class="actions"><button type="button" class="btn btn-primary" data-word>${LU('download')}Unduh Word</button><button type="button" class="btn btn-ghost" data-salin-susunan>Salin susunan</button><button type="button" class="btn btn-ghost" data-salin-mc>Salin teks MC</button></div>${P}
<h2 class="k-judul">Teks MC</h2><div class="acr-teks" data-teks></div>`,
    isi: `<h2>Contoh susunan acara Isra Mikraj</h2>${tabel('isra')}<h2>Contoh teks MC Isra Mikraj</h2>${teks('isra')}<h2>Contoh susunan acara resepsi pernikahan</h2>${tabel('resepsi')}<h2>Contoh susunan acara rapat RT dan PKK</h2>${tabel('rt')}<h2>Contoh susunan acara ulang tahun anak</h2>${tabel('ultah')}<h2>Urutan upacara bendera hari Senin</h2>${tbl(['No', 'Yang dibacakan'], S('upacara').L.map((r, i) => [String(i + 1), e(r.n)]))}
<h2>Tips menjadi MC</h2><ul><li>Datang lebih awal, cocokkan urutan acara dan cara mengucapkan nama serta gelar tamu.</li><li>Sebut tamu dari jabatan yang paling tinggi.</li><li>Katakan "kepada beliau kami persilakan", bukan "waktu dan tempat kami persilakan". Yang dipersilakan orangnya.</li><li>Siapkan kalimat pengisi kalau ada petugas yang belum siap.</li></ul>`,
    how: ['Pilih jenis acaranya. Contoh susunan dan teksnya langsung terisi.', 'Ubah nama acara, jam mulai, lama tiap kegiatan, dan petugasnya. Jamnya menyesuaikan sendiri.', 'Unduh Word atau salin susunan dan teks MC-nya.'],
    faq: [['Bisa menambah kegiatan sendiri?', 'Bisa. Klik <strong>Tambah kegiatan</strong>, tulis namanya, lalu geser dengan tombol panah. Teks MC-nya ikut dibuat.'], ['Apakah isian saya tersimpan?', 'Ya, di browser ini saja, supaya bisa dilanjutkan nanti.'], ['Ada teks MC bahasa Inggris?', 'Ada. Pilih <strong>Inggris</strong> di bagian bahasa. Teks upacara bendera hanya ada dalam bahasa Indonesia.'], ['Boleh diubah kalimatnya?', 'Boleh. Unduh Word, lalu sesuaikan dengan kebiasaan di tempatmu.']],
    terkait: ['teks-mc', 'buat-undangan', 'doa-harian', 'kumpulan-ucapan', 'teleprompter', 'timer', 'buat-sertifikat'],
  },
];

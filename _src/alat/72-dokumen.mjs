// Halaman alat dokumen: pengenal huruf, tabel, dan ubah format kantor.
import { DROP, F, fPilih, fSeg, CEK, LARI } from '../bantu.mjs';
import { tbl } from './10-uang.mjs';
const P = '{{PESAN}}';
const PRIV = ['Apakah filenya diunggah?', 'Tidak. File dibuka dan diolah di browser perangkatmu sendiri.'];
const BAHASA = [['ind+eng', 'Indonesia dan Inggris'], ['ind', 'Indonesia saja'], ['eng', 'Inggris saja']];
export default [
  {
    id: 'gambar-ke-teks', cat: 'doc', ikon: 'scan-text', name: 'Gambar ke Teks (OCR)', short: 'Salin tulisan dari foto, tangkapan layar, atau hasil scan.', kata: 'ocr online foto ke teks image to text salin tulisan dari gambar jpg ke word scan ke word foto jadi tulisan ketik',
    title: 'Gambar ke Teks Online: Salin Tulisan dari Foto', desc: 'Ubah foto, tangkapan layar, atau hasil scan jadi teks yang bisa disalin dan diedit. Mengenali bahasa Indonesia dan Inggris, bisa banyak gambar.',
    js: ['foto.js', 't-ocr.js'],
    panel: `${DROP('gambar-ke-teks', { judul: 'Pilih foto atau PDF hasil scan', accept: 'image/*,.heic,.heif,.pdf,application/pdf', banyak: true })}
<div class="opts">${fPilih('gambar-ke-teks', 'bahasa', 'Bahasa tulisan', BAHASA, 'ind+eng')}</div>${CEK('gambar-ke-teks', 'rapi', 'Sambungkan baris yang terpotong jadi paragraf', true)}
${LARI('Ambil teksnya')}${P}`,
    how: ['Pilih foto dokumen, tangkapan layar, atau PDF hasil scan.', 'Klik <strong>Ambil teksnya</strong>. Pertama kali akan mengunduh pembaca huruf sekitar 8 MB.', 'Perbaiki kalau ada yang keliru, lalu salin atau unduh ke Word.'],
    faq: [['Bagaimana supaya hasilnya akurat?', 'Foto tegak lurus dari atas, cahaya merata, dan tulisan memenuhi foto. Tangkapan layar hampir selalu terbaca lebih baik daripada foto layar.'], ['Bisa membaca tulisan tangan?', 'Hanya sedikit. Alat ini dibuat untuk huruf cetak. Tulisan tangan yang rapi pun sering salah baca.'], ['Untuk tabel?', 'Pakai <a href="foto-ke-excel.html">Foto Tabel ke Excel</a> supaya kolomnya tetap terpisah.'], PRIV],
    terkait: ['foto-ke-excel', 'pdf-ke-teks', 'pdf-ke-word', 'scan-ke-pdf'],
  },
  {
    id: 'foto-ke-excel', cat: 'doc', ikon: 'table', name: 'Foto Tabel ke Excel', short: 'Tabel di foto atau scan jadi file XLSX yang bisa dihitung.', kata: 'gambar ke excel jpg ke excel foto ke excel ocr tabel scan ke excel image to excel xlsx convert',
    title: 'Foto Tabel ke Excel Online: JPG Jadi XLSX', desc: 'Ubah foto atau scan tabel jadi Excel. Baris dan kolom disusun otomatis, angka langsung bisa dijumlahkan, dan isinya bisa diperbaiki dulu.',
    js: ['foto.js', 'xlsx-tulis.js', 't-ocr.js'],
    panel: `${DROP('foto-ke-excel', { judul: 'Pilih foto tabel', ket: 'JPG, PNG, HEIC, tangkapan layar, atau PDF hasil scan', accept: 'image/*,.heic,.heif,.pdf,application/pdf', banyak: true })}
<div class="opts">${fPilih('foto-ke-excel', 'bahasa', 'Bahasa tulisan', BAHASA, 'ind+eng')}</div>${CEK('foto-ke-excel', 'angka', 'Ubah angka seperti 1.250.000 jadi angka Excel yang bisa dihitung', true)}
${LARI('Ubah ke Excel')}${P}`,
    how: ['Foto tabelnya dari atas dengan cahaya merata, lalu pilih fotonya di sini.', 'Klik <strong>Ubah ke Excel</strong>.', 'Periksa dan perbaiki isi sel langsung di layar, lalu unduh.'],
    faq: [['Kolomnya tergabung atau bergeser, kenapa?', 'Biasanya karena foto miring atau jarak antarkolom sangat rapat. Luruskan dulu dengan <a href="scan-ke-pdf.html">Scan ke PDF</a> atau <a href="crop-foto.html">Crop Foto</a>.'], ['PDF-nya bukan hasil scan, pakai yang mana?', 'Pakai <a href="pdf-ke-excel.html">PDF ke Excel</a>. Teksnya diambil langsung, jadi jauh lebih akurat.'], PRIV],
    terkait: ['pdf-ke-excel', 'gambar-ke-teks', 'csv-json', 'scan-ke-pdf'],
  },
];

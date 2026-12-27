#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'cf76dd54531446352d752217b1cfc044caf155a96594f25fc7ec16d8a7abe7f8  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah kamus 7 bahasa daerah, terjemahan 10 bahasa, proposal kegiatan dan usaha, label harga, analisis butir soal, deskripsi rapor'
git push

#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '4ef000870245291b14ef47808a8347d32694b664cc9f870136162947a6bb736d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Dua belas alat harian: cek penipuan, sandi bocor, IMEI, buku utang, jadwal shift, bagi hasil, matahari terbit, fase bulan, teks berjalan, penghitung, cermin, kaca pembesar'
git push

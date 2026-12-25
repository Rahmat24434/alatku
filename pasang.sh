#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '1147003b6ce61bd1f4d1e5f3cfcc52de5b53ba0a5aa015204d77e20e0ea49548  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah 25 alat: web ucapan beranimasi, ucapan tahun baru, resolusi, foto ke Word, nomor halaman dan daftar isi Word, label undangan, cetak KTP, sensor PDF'
git push

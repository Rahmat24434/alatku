#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '5e91852c6cb61a74cac91f175e17124492e8786371175920a9c339d218741d02  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kuis video, cari waktu kumpul, ikon, emoji, gambar kode, menggambar'
git push

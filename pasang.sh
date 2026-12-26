#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '2514a896481c3b1ad3589b0f8eadfa0fcd9702c2da958b8c4a3789b120784465  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kalender Jawa dan Bali 2027, kertas bergaris siap cetak, konversi takaran, skala resep, panel surya, aki, gorden, berat sapi, panen padi, jarak tanam, tetesan infus'
git push

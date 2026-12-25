#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '10c01cec18f440b45d4d1d6bcfce1cbf7a30be7a82b253cfdb8350dcce933769  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Alat video dan audio: kompres, potong, MP3, GIF, rekam'
git push

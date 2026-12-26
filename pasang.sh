#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '10913e789bd4f4b0144f203108ce22e921c5ddccee77be2a17e2428561819e13  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah lembar kerja anak, mewarnai gambar, tebak kata, tebak emoji, tebak bendera, dan tebak-tebakan'
git push

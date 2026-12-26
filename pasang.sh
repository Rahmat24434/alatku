#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '29b23c2d4500e25fcdc7526e22c46d3d236dfa53c6825dacca670cfe3195a982  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah 12 game, video jadi HD, dan soal matematika kelas 1 sampai 6'
git push

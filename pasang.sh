#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '181f50eb0e24180854cf5d3706bcdd1405735e5938f1096b2322a96098d8d8f8  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Rumus matematika, fisika, kimia, jaring-jaring bangun ruang, bel cerdas cermat, editor HTML, gaple, dan alat harian'
git push

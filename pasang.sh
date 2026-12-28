#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '5c01221f8c328c9152b03184e7f33151ead850211b4fd0f8d39c3e6446c69c9b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Lab IPA, peta bintang, buku audio, kurva S, dan alat kreatif'
git push

#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '5b2542395b4bf56d964fe1f70a27e46b3c197dc97c9b6cf2febba3208e282f40  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah hitung mundur tahun baru layar penuh'
git push

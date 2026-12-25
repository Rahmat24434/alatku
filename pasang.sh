#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '92a86cbd5c6303f8278e5aecac015f86b6eb8b2994022d8403af9624e0da1152  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Gambar ke vektor: garis lurus, sudut tajam, tulisan tipis, jenis gambar otomatis'
git push

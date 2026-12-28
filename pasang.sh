#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'e75e92550f0153bc8398748f33bc421e6f972548b07c4c613ea5e97e2b10f037  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Fotoku: gambar ulang sebagian tanpa garis tipis, tepi dokumen tegas'
git push

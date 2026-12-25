#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '4f868e17855c90b088e70e45e6809676413827dd4a19be47918462417ae2d7dd  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Perbaikan: Word, Excel, dan PowerPoint ke PDF kembali membaca bentuk dan gambar'
git push

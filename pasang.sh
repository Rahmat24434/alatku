#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '9297249aef938f779f3a1df17202dee9d42166a2ac149291003c8a7e6ea97187  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Buku audio: judul bab tanpa nomor ganda'
git push

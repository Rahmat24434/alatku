#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '99c5d3afc19e79fd15b8872ae71a55891bf8106c18033dd89df0c5bf76b357bb  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Fotoku: editor foto berlapis yang bisa membuka dan menyimpan PSD'
git push

#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo 'fa91ce2f7d8942cedaebf5dc14ee101e092b4a2ffba6eead769135e49c67c7b5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Radio online: hapus Radio Suara Tabalong karena siarannya tidak bisa diputar'
git push

#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '4014e51e9425652a65e84d8d19b80cccfc728e105e6827c0d6eb483f9b17eea5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Photobooth, tes buta warna, stem gitar, piano, truth or dare, deep talk, kompas, kalkulator, tes reaksi'
git push

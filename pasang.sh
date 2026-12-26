#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '66c2361c94f92aee211413763fca0fd060896f86bdec7042f5a70720b21d37a0  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Desainku: 165 template baru, isi massal dengan foto dan nomor urut, cadangan semua desain, perbaikan desain yang dibuka lagi'
git push

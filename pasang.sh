#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '5a10230179f9d04f5478484c7d8bb133149661edd4e0a91b4b03b41ce98d7d66  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Aksara Bali, Lontara, Arab Melayu, kalkulator fisika, shio 2027, jadwal pelajaran, belajar membaca, game edukasi'
git push

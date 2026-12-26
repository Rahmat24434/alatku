#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '73f802915a19e233cd3a33c5dadab9bc6b66f27b4a2ff4701141d701e5462729  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Sembilan halaman game: catur, 2048, ular, sapu ranjau, congklak, tic tac toe, empat sejajar, memori'
git push

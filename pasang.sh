#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '625a9ddca180187ee5a11ade4c93dfc55faa71d6197500f2e95392e3f6b0e054  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Pelacak arah link, email sementara, pesan rahasia, contoh kuis video'
git push

#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo 'c39fc8fa5d6087cf8fdd893d5b9ce8f3de6618148367fd0b24717d6ea7f6d22f  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Empat alat baru: perencana mudik, modal hampers, siap SPMB, tes kebal tipu'
git push

#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'a49710a9b7ed1756dee37ce5f72fee68bd94c292afaab0d31bb62d9d2041794d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Game kelas: tarik tambang, ular tangga, mancing kata, puzzle, kuis, belajar mengetik'
git push

#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo 'f9c103a6b0b0efaf366ddb64b98ca47cdce87a731663d1bc04e0bb7bd1db4ca6  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Resep viral 2026, rencana kebun rumah, dan kuis iseng si Oren'
git push

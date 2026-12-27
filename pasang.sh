#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'eb27e0630b90b34edbc34291758ff843aa9aeb13038a334e4e092df81fb797c8  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Ucapan Isra Mikraj, Ramadan, dan Imlek dengan kartu dan web ucapan'
git push

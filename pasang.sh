#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '087ebfde84fa1dd08682416d9e6879fb67c3e64944b9cb224d6017b936a11cce  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Mesin video lebih cepat: latar berpola dan filter foto disimpan'
git push

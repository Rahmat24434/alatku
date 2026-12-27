#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '017f56e6e00fe5ea33ef33b0706e030fdcbdbcfb12b25a6f05de56d070ee06f6  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Sembilan aplikasi catatan: pesanan, servis, rental, booking, upah tukang, kas masjid, simpan pinjam, ternak ayam, usaha tani'
git push

#!/usr/bin/env bash
# Publish site/ to Atlas at https://function.softlockedlive.com
#
# Uploads next to the live folder, then swaps the two, so visitors never see a
# half-uploaded site. The previous version is kept as .function-previous for a rollback.
set -euo pipefail

HOST="atlas"
SITE="/srv/www/function.softlockedlive.com"
URL="https://function.softlockedlive.com"

cd "$(dirname "$0")/.."
[ -f site/index.html ] || { echo "site/index.html is missing; not deploying." >&2; exit 1; }
node scripts/check.mjs

echo "Uploading to $HOST..."
tar -C site -cf - . | ssh "$HOST" "
  set -e
  cd /srv/www
  rm -rf .function-new
  mkdir .function-new
  tar -C .function-new --no-same-owner -xf -
  chmod -R g+w,o+rX .function-new
  rm -rf .function-previous
  if [ -d '$SITE' ]; then mv '$SITE' .function-previous; fi
  mv .function-new '$SITE'
"

status=$(curl -s -o /dev/null -w '%{http_code}' "$URL/")
if [ "$status" = "200" ]; then
  echo "Deployed to $URL"
else
  echo "Deployed, but $URL/ answered $status. Check it in a browser." >&2
  exit 1
fi

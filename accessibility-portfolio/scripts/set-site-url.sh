#!/usr/bin/env sh
# Replaces the placeholder site URL used in Open Graph tags with your real GitHub Pages URL.
# Usage:  sh scripts/set-site-url.sh https://YOUR-USERNAME.github.io/accessibility-portfolio
set -eu
if [ "$#" -ne 1 ]; then echo "Usage: sh scripts/set-site-url.sh https://USERNAME.github.io/REPO-NAME" >&2; exit 1; fi
NEW="${1%/}"
OLD="https://YOUR-USERNAME.github.io/accessibility-portfolio"
cd "$(dirname "$0")/.."
for f in index.html accessibility.html projects/*.html; do
  tmp="$f.tmp"
  sed "s|$OLD|$NEW|g" "$f" > "$tmp" && mv "$tmp" "$f"
done
echo "Updated Open Graph URLs to: $NEW"

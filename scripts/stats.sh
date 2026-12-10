#!/usr/bin/env bash
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
SITE_DIR="$SCRIPT_DIR/../site"

if [ ! -d "$SITE_DIR" ]; then
  printf 'Erreur : répertoire du site introuvable : %s\n' "$SITE_DIR" >&2
  exit 1
fi

find "$SITE_DIR" -type f -print | awk '
{
  path = tolower($0)
  total++

  if (path ~ /\.html?$/) {
    html++
  } else if (path ~ /\.css$/) {
    css++
  } else if (path ~ /\.js$/) {
    javascript++
  } else if (path ~ /\.(avif|gif|jpe?g|jfif|png|svg|webp)$/) {
    images++
  }
}
END {
  printf "Statistiques du site BENDJICAM\n"
  printf "Fichiers au total : %d\n", total
  printf "Pages HTML        : %d\n", html
  printf "Fichiers CSS      : %d\n", css
  printf "Scripts JavaScript: %d\n", javascript
  printf "Images            : %d\n", images
}
'

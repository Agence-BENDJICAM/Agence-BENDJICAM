#!/usr/bin/env bash
set -eu

DEPLOY_DIR="${DEPLOY_DIR:-$HOME/serveur/Agence-BENDJICAM}"
WEB_ROOT="${WEB_ROOT:-/var/www/html}"

if [ ! -d "$DEPLOY_DIR/.git" ]; then
  printf 'Erreur : dépôt introuvable dans %s\n' "$DEPLOY_DIR" >&2
  exit 1
fi

if [ ! -d "$DEPLOY_DIR/site" ]; then
  printf 'Erreur : répertoire du site introuvable dans %s\n' "$DEPLOY_DIR" >&2
  exit 1
fi

git -C "$DEPLOY_DIR" pull --ff-only origin main

sudo mkdir -p "$WEB_ROOT"
sudo cp -a "$DEPLOY_DIR/site/." "$WEB_ROOT/"

printf 'Déploiement terminé avec succès : %s\n' "$WEB_ROOT"

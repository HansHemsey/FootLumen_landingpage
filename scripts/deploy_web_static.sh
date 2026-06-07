#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/footlumen-landing}"
WEB_DIR="${WEB_DIR:-$APP_DIR/web}"
BUILD_DIR="${BUILD_DIR:-$WEB_DIR/dist}"
WWW_DIR="${WWW_DIR:-/var/www/footlumen}"
BACKUP_ROOT="${BACKUP_ROOT:-${WWW_DIR}.backups}"

timestamp="$(date +%Y%m%d-%H%M%S)"

log() {
  printf '\n[%s] %s\n' "$(date +%H:%M:%S)" "$*"
}

fail() {
  printf '\nErreur: %s\n' "$*" >&2
  exit 1
}

require_command() {
  command -v "$1" >/dev/null 2>&1 || fail "commande introuvable: $1"
}

require_command npm
require_command rsync

[ -d "$WEB_DIR" ] || fail "dossier web introuvable: $WEB_DIR"

log "Dossier application: $APP_DIR"
log "Dossier web: $WEB_DIR"
log "Dossier build: $BUILD_DIR"
log "Dossier public Nginx: $WWW_DIR"

cd "$WEB_DIR"

if [ -f package-lock.json ]; then
  log "Installation des dependances avec npm ci"
  npm ci
else
  log "Installation des dependances avec npm install"
  npm install
fi

log "Build statique Vite"
npm run build

[ -f "$BUILD_DIR/index.html" ] || fail "build invalide: $BUILD_DIR/index.html est absent"

log "Preparation des dossiers de destination"
mkdir -p "$WWW_DIR"
mkdir -p "$BACKUP_ROOT"

if [ -n "$(find "$WWW_DIR" -mindepth 1 -maxdepth 1 -print -quit)" ]; then
  backup_dir="$BACKUP_ROOT/$timestamp"
  log "Backup de l'ancien build vers $backup_dir"
  mkdir -p "$backup_dir"
  rsync -a "$WWW_DIR"/ "$backup_dir"/
else
  log "Aucun ancien build a sauvegarder"
fi

log "Synchronisation du build vers $WWW_DIR"
rsync -a --delete "$BUILD_DIR"/ "$WWW_DIR"/

log "Deploiement statique termine"
log "Verifier ensuite: sudo nginx -t && sudo systemctl reload nginx"
log "Ce script ne touche pas aux crons et ne redemarre pas l'application Python."

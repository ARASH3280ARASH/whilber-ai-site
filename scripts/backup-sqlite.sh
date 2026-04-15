#!/usr/bin/env bash
# Backs up SQLite for Prisma. Add to cron: 0 3 * * * /var/www/whilber-ai/scripts/backup-sqlite.sh
set -euo pipefail
PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BACKUP_ROOT="${BACKUP_ROOT:-/var/backups/whilber-ai}"
mkdir -p "$BACKUP_ROOT"

DB_PATH=""
if [[ -f "$PROJECT_ROOT/.env" ]]; then
  line="$(grep -E '^DATABASE_URL=' "$PROJECT_ROOT/.env" | head -1 || true)"
  if [[ -n "$line" ]]; then
    raw="${line#DATABASE_URL=}"
    raw="${raw#\"}"
    raw="${raw%\"}"
    if [[ "$raw" == file:./* ]]; then
      rel="${raw#file:./}"
      DB_PATH="$PROJECT_ROOT/prisma/$rel"
    elif [[ "$raw" == file:* ]]; then
      DB_PATH="${raw#file:}"
    fi
  fi
fi
if [[ -z "$DB_PATH" || ! -f "$DB_PATH" ]]; then
  DB_PATH="$PROJECT_ROOT/prisma/dev.db"
fi

stamp="$(date +%Y%m%d-%H%M%S)"
cp -f "$DB_PATH" "$BACKUP_ROOT/db-$stamp.sqlite"
echo "Backed up to $BACKUP_ROOT/db-$stamp.sqlite"

find "$BACKUP_ROOT" -name 'db-*.sqlite' -mtime +30 -delete 2>/dev/null || true

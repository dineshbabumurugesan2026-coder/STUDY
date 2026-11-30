#!/usr/bin/env bash
# Nightly database backup. Cron example (2:15 am):
#   15 2 * * * /opt/srideepam/deploy/backup.sh >> /var/log/srideepam-backup.log 2>&1
# Backups are encrypted with age (https://age-encryption.org, open source) so a copied file leaks nothing.
# Copy them off the server too (rclone to Backblaze B2 / Google Drive costs almost nothing).
set -euo pipefail
cd "$(dirname "$0")"
DEST=${BACKUP_DIR:-/var/backups/srideepam}
KEEP_DAYS=${KEEP_DAYS:-14}
RECIPIENT=${AGE_RECIPIENT:?set AGE_RECIPIENT to your age public key (age1...)}
mkdir -p "$DEST" && chmod 700 "$DEST"
STAMP=$(date +%Y%m%d-%H%M)
docker compose exec -T db pg_dump -U sd_app -d srideepam --format=custom --no-owner \
  | age -r "$RECIPIENT" > "$DEST/srideepam-$STAMP.dump.age"
find "$DEST" -name 'srideepam-*.dump.age' -mtime +"$KEEP_DAYS" -delete
echo "$(date -Is) backup ok: $DEST/srideepam-$STAMP.dump.age"
# Restore: age -d -i key.txt FILE | docker compose exec -T db pg_restore -U sd_app -d srideepam --clean

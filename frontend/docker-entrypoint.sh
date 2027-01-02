#!/bin/sh
set -e

# The host mounts a persistent disk at /app/content, which hides the content
# baked into the image. Seed any missing files from /app/content-seed on first
# boot so the site keeps its content while still persisting CMS edits.
if [ -d /app/content-seed ]; then
  mkdir -p /app/content
  for src in /app/content-seed/*; do
    [ -e "$src" ] || continue
    name=$(basename "$src")
    if [ ! -e "/app/content/$name" ]; then
      cp "$src" "/app/content/$name"
    fi
  done
fi

exec npx next start -p "${PORT:-3000}"

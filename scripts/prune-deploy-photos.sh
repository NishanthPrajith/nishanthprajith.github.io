#!/usr/bin/env bash
set -euo pipefail

# The originals are ~17MB each, too big for GitHub Pages (1GB limit). In the build only:
# drop photos the site does not use, and shrink the full-size ones to a web size. Same names, same URLs.
BUILD_PHOTOS_DIR="${1:-build/photos}"
export MAX_PX=2000

if [[ ! -d "$BUILD_PHOTOS_DIR" ]]; then
  echo "No build photos directory at $BUILD_PHOTOS_DIR"
  exit 0
fi
# Never resize the originals.
if [[ "$(cd "$BUILD_PHOTOS_DIR" && pwd -P)" == "$(cd public/photos && pwd -P)" ]]; then
  echo "Refusing to run on public/photos"
  exit 1
fi
command -v sips >/dev/null || { echo "sips (macOS) is needed to resize photos"; exit 1; }

used="$(mktemp)"
trap 'rm -f "$used"' EXIT
bash scripts/list-used-photos.sh > "$used"
[[ -s "$used" ]] || { echo "No photos found in src: refusing to prune everything"; exit 1; }

# Anything not used by the site goes (unused photos, formatter.py, caches).
(cd "$BUILD_PHOTOS_DIR" && find . -type f | sed 's#^\./##' | sort) | comm -23 - "$used" |
  while IFS= read -r f; do rm -f "$BUILD_PHOTOS_DIR/$f"; done
find "$BUILD_PHOTOS_DIR" -mindepth 1 -type d -empty -delete

shrink() {
  size="$(sips -g pixelWidth -g pixelHeight "$1" | awk '/pixel/ && $2 > m { m = $2 } END { print m + 0 }')"
  [[ "$size" -gt 0 ]] || { echo "Cannot read $1"; exit 1; }
  # sips -Z would also enlarge a smaller photo.
  [[ "$size" -gt "$MAX_PX" ]] || exit 0
  case "$1" in
    *.png) sips -Z "$MAX_PX" "$1" >/dev/null ;;
    *) sips -Z "$MAX_PX" -s formatOptions 80 "$1" >/dev/null ;;
  esac
}
export -f shrink
find "$BUILD_PHOTOS_DIR" -type f -not -path '*/thumbs/*' -print0 |
  xargs -0 -P 8 -I {} bash -c 'shrink "$1"' _ {}

echo "Deploy photos size: $(du -sh "$BUILD_PHOTOS_DIR" | awk '{print $1}')"

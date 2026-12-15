#!/usr/bin/env bash
# Creates the 16 visual-audit issues in ns-mnawaz/react-inspinia.
# Run ON YOUR MAC (not in the Claude sandbox — github.com is egress-blocked there).
# Prereqs: gh CLI authed as a repo collaborator (https://cli.github.com), or set GH_TOKEN.
#   brew install gh && gh auth login
# Usage:  ./create-issues.sh [--dry-run]
set -euo pipefail
REPO="ns-mnawaz/react-inspinia"
DIR="$(cd "$(dirname "$0")" && pwd)/issues"
DRY=0; [ "${1:-}" = "--dry-run" ] && DRY=1

command -v gh >/dev/null || { echo "gh not found — install: brew install gh && gh auth login"; exit 1; }
gh repo view "$REPO" >/dev/null 2>&1 || { echo "Cannot access $REPO — check gh auth / permissions"; exit 1; }

# ensure labels exist (idempotent)
for L in bug visual bootstrap4 forms css layout landing responsive mobile accessibility lockscreen home profile jquery content copy contacts enhancement cleanup "404" pwa; do
  gh label create "$L" --repo "$REPO" --color "1d76db" --force >/dev/null 2>&1 || true
done

for f in "$DIR"/*.json; do
  title=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1]))['title'])" "$f")
  body=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1]))['body'])" "$f")
  labels=$(python3 -c "import json,sys;print(','.join(json.load(open(sys.argv[1]))['labels']))" "$f")
  if [ "$DRY" = 1 ]; then echo "[dry-run] $title  [$labels]"; continue; fi
  # skip if an open issue with same title already exists
  if gh issue list --repo "$REPO" --search "\"$title\" in:title" --json title --jq -e ".[] | select(.title==\"$title\")" >/dev/null 2>&1; then
    echo "SKIP (exists): $title"; continue
  fi
  url=$(gh issue create --repo "$REPO" --title "$title" --body "$body" --label "$labels")
  echo "CREATED $url"
done
echo "Done."

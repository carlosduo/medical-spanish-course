#!/usr/bin/env bash
set -euo pipefail

# One-time setup to enable pushing this repo to GitHub.
# Run from the project root: bash scripts/setup-remote-and-push.sh

BRANCH="cursor/medical-spanish-course"
REPO_SLUG="${GITHUB_REPO:-carlosduo/medical-spanish-course}"
REMOTE_URL="${GIT_REMOTE_URL:-git@github.com:${REPO_SLUG}.git}"

echo "→ Configuring origin: ${REMOTE_URL}"
git remote remove origin 2>/dev/null || true
git remote add origin "${REMOTE_URL}"

if command -v gh >/dev/null 2>&1; then
  echo "→ Creating GitHub repo (if needed) and pushing via gh..."
  gh auth status
  gh repo view "${REPO_SLUG}" >/dev/null 2>&1 || \
    gh repo create "${REPO_SLUG}" --private --source=. --remote=origin
  git push -u origin "${BRANCH}"
  echo "✓ Pushed ${BRANCH} to origin"
  exit 0
fi

echo "→ gh not found. Attempting direct git push..."
git push -u origin "${BRANCH}"
echo "✓ Pushed ${BRANCH} to origin"

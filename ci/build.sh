#!/usr/bin/env bash
set -e

echo "----- Environment -------"
echo "node: $(node -v)"
echo "npm: $(npm -v)"

run() {
  echo ">>> $*"
  "$@"
  if [ $? -eq 0 ]; then
    echo ">>> success: $*"
  else
    echo ">>> failed: $*"
    exit 1
  fi
}

run npm ci
run npm run build
run npm publish --access public

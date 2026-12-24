#!/usr/bin/env bash
# Install apt packages with retries. GitHub's package mirror sometimes answers
# with a half-synced list ("Unable to locate package"), so retry a few times.
set -u
for try in 1 2 3 4 5; do
  if sudo apt-get update -q -o Acquire::Retries=3 && sudo apt-get install -y -q -o Acquire::Retries=3 "$@"; then
    exit 0
  fi
  echo "apt try $try failed, waiting before the next try"
  sudo rm -rf /var/lib/apt/lists/*
  sleep $((try * 15))
done
echo "apt could not install: $*"
exit 1

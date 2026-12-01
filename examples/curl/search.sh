#!/usr/bin/env bash
# Search Watches – cURL example
# Usage: WATCHLOG_API_KEY=your-key bash search.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://www.watchlog.dev/api/v1/search" \
  -H "Authorization: Bearer ${WATCHLOG_API_KEY}" \
  --data-urlencode query=submariner \
  --data-urlencode marketplace=com

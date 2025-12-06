#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${SUPABASE_PROJECT:-}" ]]; then
  echo "SUPABASE_PROJECT is required" >&2
  exit 1
fi

supabase functions deploy orders payments notifications --project-ref "$SUPABASE_PROJECT"

#!/bin/sh
# Creates the custom:mockatoo-google provider on the local Supabase stack.
# Run after `supabase start` (and again after `supabase db reset`).
set -eu

eval "$(supabase status -o env)"
key="${SECRET_KEY:-$SERVICE_ROLE_KEY}"

body=$(mktemp)
code=$(curl -sS -o "$body" -w '%{http_code}' -X POST \
	"$API_URL/auth/v1/admin/custom-providers" \
	-H "apikey: $key" \
	-H "Authorization: Bearer $key" \
	-H "Content-Type: application/json" \
	-d '{
  "identifier": "custom:mockatoo-google",
  "name": "Mockatoo (Google)",
  "provider_type": "oidc",
  "client_id": "mockatoo",
  "client_secret": "mockatoo-secret",
  "issuer": "https://app.mockatoo.globalunderdog.com/google",
  "scopes": ["openid", "email", "profile"]
}')
if [ "$code" = "200" ] || [ "$code" = "201" ]; then
	echo "created custom:mockatoo-google"
elif [ "$code" = "400" ] && grep -q '"error_code":"conflict"' "$body"; then
	echo "custom:mockatoo-google already exists"
else
	cat "$body" >&2
	rm -f "$body"
	exit 1
fi
rm -f "$body"

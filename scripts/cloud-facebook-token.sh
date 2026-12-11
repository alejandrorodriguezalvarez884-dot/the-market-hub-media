#!/usr/bin/env bash
# Put the Facebook Page token that polls need (.secrets/facebook-token.txt, docs/reels.md "Polls")
# in Secret Manager, where the cloud routines read it, and let their service account read it.
# The owner runs it, once, and again whenever the token is made anew. Nothing secret is printed.
set -euo pipefail
cd "$(dirname "$0")/.."
PROJECT="${GOOGLE_CLOUD_PROJECT:-arctic-robot-474306-g3}"
SECRET="market-hub-facebook-token"
ACCOUNT="market-hub-reels@$PROJECT.iam.gserviceaccount.com"
[ -s .secrets/facebook-token.txt ] || { echo "no .secrets/facebook-token.txt: see 'Polls' in docs/reels.md"; exit 1; }
if gcloud secrets describe "$SECRET" --project="$PROJECT" >/dev/null 2>&1; then
  gcloud secrets versions add "$SECRET" --project="$PROJECT" --data-file=.secrets/facebook-token.txt >/dev/null
else
  gcloud secrets create "$SECRET" --project="$PROJECT" --replication-policy=automatic \
    --data-file=.secrets/facebook-token.txt >/dev/null
fi
gcloud secrets add-iam-policy-binding "$SECRET" --project="$PROJECT" \
  --member="serviceAccount:$ACCOUNT" --role=roles/secretmanager.secretAccessor >/dev/null
echo "The token is in projects/$PROJECT/secrets/$SECRET, and $ACCOUNT can read it."

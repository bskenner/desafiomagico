---
name: Magos Animais cloud save (magic code)
description: Durable constraints for the no-login "magic code" cloud save that snapshots localStorage to Postgres.
---

# Cloud save ("código mágico", no login)

Progress lives ONLY in zustand `persist` localStorage stores. Cloud save snapshots those
keys into a Postgres `cloud_saves(code pk, data jsonb, updated_at)` row, keyed by a
kid-friendly code like `GATO-4821` (unaccented PT animal word + 4 digits, regex `^[A-Z]+-\d{4}$`).

## Restore must round-trip the persist envelope verbatim
Store each key's raw value (`JSON.parse(localStorage.getItem(key))` = the whole `{state, version}`
envelope) and on restore write it back unchanged, then `window.location.reload()` so stores
rehydrate.
**Why:** the stores use plain `persist` with NO `version`/`migrate`. If you rebuild the envelope
or the `version` mismatches, zustand-persist silently refuses to rehydrate. Do NOT call each
store's `setState` — that skips the persist envelope and useGame's partialize/subscribe quirks.
**How to apply:** any change to the snapshot/restore path must preserve the envelope byte-for-byte
and full-reload; restore must `removeItem` keys absent from the snapshot (full overwrite, not merge).

## Client and server key lists must stay in lockstep
`SAVE_KEYS` exists in BOTH `client/src/lib/cloudSave.ts` and `server/routes.ts` (zod restricts
`data` keys to this set). A newly added persisted store will NOT sync to the cloud unless its
localStorage name is added to both lists.

## Express error middleware rethrows — handle async errors yourself
`server/index.ts`'s error middleware calls `throw err` after responding, so async route rejections
do NOT reach it. Every DB-touching route (cloud save/load) wraps its body in try/catch and sends
its own `res.status(500)`. Follow this for any new async route in this repo.

## Threat model (intentional, accepted)
No login by design. Codes are enumerable (~40 animals × 9000) and endpoints are unauthenticated
with no rate limit — a guessed code can read/overwrite that save (contents are game progress + the
child's wizard name, minimal exposure). Before any public deploy, add a per-IP rate limit on
`POST /api/cloud/save`.

# Testing: Emergent-managed Clerk (web)

On preview the app uses Clerk's development instance. **Clerk's bot protection blocks sign-up and password sign-in from automated/headless browsers** (it passes invisibly for real users), and screenshot browsers may leave `<SignIn/>` loading. Both are expected, not bugs: never rewrite auth or drop Clerk because of them. Do not try to get past it with form automation, `setSession`, or handshake URLs. Use the helper below instead.

Never print the Clerk secret key and never open `/app/backend/.env` with a view/cat tool.

## Helper: `/app/tests/clerk_test_users.py`
- `python3 /app/tests/clerk_test_users.py api` — creates/reuses two test users (alice+clerk_test@example.com, bruno+clerk_test@example.com), mints session tokens with the dev secret key and checks `/api/me/data`: 401 without token, per-user isolation, 409 on a stale `base_version`, 422 on unknown fields. NOTE: it overwrites Alice's saved data with a minimal blob.
- `python3 /app/tests/clerk_test_users.py tickets` — writes single-use sign-in tickets to `/tmp/clerk_ticket_a` (Alice) and `/tmp/clerk_ticket_b` (Bruno). Write a new ticket for every browser call.

Always send a `User-Agent` header to api.clerk.com and to the preview URL from Python (the edge rejects urllib's default one).

## UI sign-in (Playwright, Python)
Open `<preview_url>/sign-in`, then:
```python
import os
f = "/tmp/clerk_ticket_a"; ticket = open(f).read().strip(); os.remove(f)
await page.wait_for_function("window.Clerk && window.Clerk.loaded", timeout=30000)
await page.evaluate("""async ({ticket}) => {
  if (window.Clerk.session) await window.Clerk.signOut();
  const si = await window.Clerk.client.signIn.create({strategy: "ticket", ticket});
  await window.Clerk.setActive({session: si.createdSessionId});
}""", {"ticket": ticket})
await page.goto(BASE + "/")
await page.wait_for_selector('[data-testid="dashboard"]', timeout=30000)
```
Wait for saves with `document.querySelector('[data-testid=sync-status]').dataset.sync === 'saved'` (saves are debounced ~0.8 s).

Test sign-up by hand only: `+clerk_test` emails always get the verification code `424242`.

**Verify:** protected API returns 401 without a token and 200 with one; data is isolated per user (user B never sees user A's records, in the API and in the UI); the signed-in UI renders; sign-out returns to `/sign-in`; signed-out visits to any app page redirect to `/sign-in`.

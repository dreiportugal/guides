---
title: Web security essentials
summary: The attacks that matter most and how to stop them.
order: 1
---

# Web security essentials

**The main rule:** the browser belongs to the user. Anything there can be read and changed, so the server must check everything.

| Problem | What happens | How to stop it |
| --- | --- | --- |
| Broken access control | User A opens user B's invoice by changing the ID | Check ownership on the server for every request |
| SQL injection | Input becomes part of a query | Parameterized queries |
| XSS | Input runs as a script on your page | Framework escaping, no raw HTML, a Content-Security-Policy |
| CSRF | Another site makes the browser send a request | `SameSite` cookies plus an Origin check or a CSRF token |
| Leaked secret | A key is in the code or the browser | Server environment variables, and replace the key at once |
| Password guessing | Bots try many passwords | Rate limits, passkeys or two-step login |
| SSRF | Your server is told to fetch an internal address | Allow only known hosts |
| Bad dependency | A package contains harmful code | Lockfile, audits, fewer packages |

## Check ownership in the query

```ts
// Unsafe: anyone who knows the ID can read it
await db.query('SELECT * FROM invoices WHERE id = $1', [id]);

// Safe: it must also belong to the logged-in user
await db.query(
  'SELECT * FROM invoices WHERE id = $1 AND user_id = $2',
  [id, session.userId],
);
```

Take the user's ID from the session, never from the request body.

## If a secret leaks

1. Replace the key at the provider first. Deleting it from the code is not enough, because git keeps the history.
2. Check the provider's logs for use you do not recognize.
3. Move the new key to a server environment variable.
4. Turn on secret scanning for the repository.

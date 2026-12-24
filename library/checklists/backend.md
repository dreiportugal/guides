---
title: Backend and API
summary: Servers, APIs and webhooks.
order: 4
---

# Checklist: Backend and API

Check this project against the checklist below. Look at the real code and settings, and do not guess. Tell me which items are done, missing or do not apply, with the proof. Then fix what you can, starting with security, and list what I must do myself.

- [ ] **Check permission on every request**: User A cannot open user B's data by changing an ID in the address.
- [ ] **Validate all input**: Unknown fields, wrong types and oversized requests are rejected.
- [ ] **Keep secrets out of the code**: Secrets come from environment variables, and none are in the git history.
- [ ] **Hash passwords**: Passwords use Argon2id or bcrypt, or a login provider handles them.
- [ ] **Use safe database queries**: Queries use parameters. User text is never joined into SQL.
- [ ] **Limit requests**: Login, sign-up, password reset and expensive routes have rate limits.
- [ ] **Restrict CORS**: Only your own sites can call the API with a user's login.
- [ ] **Hide error details**: Users see a simple message. The full error goes to your logs.
- [ ] **Test a backup restore**: Backups run automatically, and you have restored one successfully.
- [ ] **Index common queries**: Your slowest queries use an index, and long lists have pages.
- [ ] **Safe retries**: Repeating a payment or webhook does not run it twice.
- [ ] **Set timeouts**: Every call to another service has a timeout and a plan for failure.
- [ ] **Logs without private data**: Logs show what happened, without passwords, tokens or card details.
- [ ] **Health check and alerts**: You get a message when the service is down or errors rise.
- [ ] **Reversible deploys**: You can go back to the last version in a few minutes.
- [ ] **Write down the API**: Every route lists its inputs, outputs and errors.

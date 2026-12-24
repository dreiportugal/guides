---
title: Login and sessions
summary: Passwords, cookies, resets and permissions.
order: 2
---

# Login and sessions

**Authentication** asks who you are. **Authorization** asks what you may do. You need both, on the server.

- Use an established library or provider. Do not design your own.
- Offer passkeys or two-step login, and require them for admins.
- Hash passwords with Argon2id, or bcrypt if it is not available. Never encrypt or log them.
- Allow long passwords and password managers. Reject known leaked passwords.
- Create a new session at login, and delete it on the server at logout.
- Limit attempts by account and by IP address.
- Say "Email or password is incorrect" in both cases, so nobody can find out who has an account.
- Password reset links are random, single use and expire within an hour. End other sessions after a reset.
- Ask for the password again before changing the email, password or payment details.

## Session cookie

```ts
res.cookie('__Host-session', token, {
  httpOnly: true, // scripts cannot read it
  secure: true, // HTTPS only
  sameSite: 'lax', // not sent with most cross-site requests
  path: '/',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
```

Do not keep session tokens in `localStorage`. Any script on the page can read them.

## Permission check

```ts
function canEditPost(user: User, post: Post) {
  return user.role === 'admin' || post.authorId === user.id;
}
```

Keep these rules in one place and deny by default.

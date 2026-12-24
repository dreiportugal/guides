---
title: Principles for good code
summary: Simple rules, and when to break them.
order: 1
---

# Principles for good code

- **Make it work, make it right, make it fast.** In that order.
- **Keep it simple.** The best solution is the one the next person understands quickly.
- **You are not going to need it.** Build for today's need, not an imagined one.
- **One job each.** A function or module should have one reason to change.
- **Do not repeat knowledge.** Two pieces of code that look alike but change for different reasons can stay apart. Wait for the third case before you share.
- **Fail early and clearly.** Check input at the start and say what is wrong.
- **Hide details.** Other code should depend on what a module does, not how.
- **Prefer combining over inheriting.** Small parts put together are easier to change.

## Names

| Weak | Better |
| --- | --- |
| `data`, `info`, `temp` | `unpaidInvoices` |
| `flag` | `isPublished` |
| `handle()` | `sendReminderEmail()` |
| `timeout = 5` | `timeoutSeconds = 5` |

## Return early

```ts
function getDiscount(user: User | null): number {
  if (!user) return 0;
  if (!user.isMember) return 0;
  return user.yearsActive > 5 ? 20 : 10;
}
```

## Comments

Explain why, not what. If a comment repeats the code, delete it. If it explains confusing code, make the code clearer first.

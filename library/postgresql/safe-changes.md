---
title: Safe changes and backups
summary: Transactions, migrations and restores without surprises.
order: 3
---

# Safe changes and backups

## Transaction: all or nothing

```sql
BEGIN;
UPDATE accounts SET balance_cents = balance_cents - 5000
  WHERE id = 1 AND balance_cents >= 5000;
-- Your code must check that exactly 1 row changed, otherwise ROLLBACK
UPDATE accounts SET balance_cents = balance_cents + 5000 WHERE id = 2;
COMMIT;
```

Keep transactions short. Never wait for another service inside one.

## Change a live table

| Change | Safe way |
| --- | --- |
| Add an index | `CREATE INDEX CONCURRENTLY`, outside a transaction |
| Add a required column | Add it as optional, fill it in batches, then make it `NOT NULL` |
| Rename a column | Add the new one, write to both, move the data, switch reading, drop the old one later |
| Add a foreign key | Add it as `NOT VALID`, then `VALIDATE CONSTRAINT` |

```sql
SET lock_timeout = '5s'; -- fail instead of blocking everyone
```

- Keep every migration in version control, and do not edit one that already ran.
- Test it on a copy with a realistic amount of data.
- The old and the new version of the app must both work during the deploy.

## Backups

```bash
pg_dump --format=custom --file=backup.dump "$DATABASE_URL"
pg_restore --no-owner --dbname="$TEST_DATABASE_URL" backup.dump
```

A backup counts only after you have restored it. Use a separate test database for that.

## Least privilege

The app's database user needs to read and write its own tables. It should not be a superuser. Run migrations with a different user.

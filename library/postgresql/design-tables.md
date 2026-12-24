---
title: Design tables
summary: Types, keys and rules the database enforces for you.
order: 1
---

# Design tables

```sql
CREATE TABLE users (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      text NOT NULL,
  name       text NOT NULL CHECK (length(name) BETWEEN 1 AND 100),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX users_email_key ON users (lower(email));

CREATE TABLE orders (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     bigint NOT NULL REFERENCES users (id) ON DELETE RESTRICT,
  status      text NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending', 'paid', 'shipped', 'cancelled')),
  total_cents bigint NOT NULL CHECK (total_cents >= 0),
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX orders_user_created_idx ON orders (user_id, created_at DESC);
```

## Which type?

| Data | Use | Avoid |
| --- | --- | --- |
| Text | `text` | `char(n)` |
| Date and time | `timestamptz` | `timestamp` |
| Money | `bigint` cents or `numeric` | `float`, `money` |
| Yes or no | `boolean` | `'Y'` and `'N'` |
| Flexible extra data | `jsonb` | `jsonb` for fields you search often |
| Public ID | `uuid` | Showing countable IDs when that reveals something |

## Rules

- Every column is `NOT NULL` unless "unknown" has a real meaning.
- PostgreSQL does not create an index for a foreign key. Add it yourself when you join or delete through it.
- Store each fact once. Copy data only when you measured a need, or for history such as the price at the time of purchase.
- Many-to-many needs a joining table with both IDs as its primary key.
- Choose `ON DELETE` on purpose: `RESTRICT` protects, `CASCADE` deletes the children too.

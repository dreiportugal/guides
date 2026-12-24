---
title: Queries and indexes
summary: Find out why a query is slow and fix it.
order: 2
---

# Queries and indexes

## Find the problem

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total_cents FROM orders
WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20;
```

`ANALYZE` really runs the query, so be careful with changes and deletes.

- **Seq Scan** on a large table that returns few rows: an index may be missing.
- **Estimated rows far from actual rows:** run `ANALYZE table_name`.
- **Same step repeated thousands of times:** look at the join and its index.

Turn on the `pg_stat_statements` extension to see which queries cost the most overall.

## Choose an index

| Query | Index |
| --- | --- |
| `WHERE user_id = 1 ORDER BY created_at` | `(user_id, created_at)` |
| `WHERE lower(email) = '…'` | `(lower(email))` |
| Only open rows | `(created_at) WHERE status = 'open'` |
| `data @> '{"a": 1}'` on `jsonb` | `USING gin (data)` |

Put columns compared with `=` first and the sorted or range column last. Each index makes writing slower, so remove the unused ones.

## Avoid N+1 queries

```sql
-- Not one query for each user, but one for all of them
SELECT * FROM orders WHERE user_id = ANY($1);
```

## Pages that stay fast

```sql
SELECT id, created_at FROM orders
WHERE (created_at, id) < ($1, $2)  -- last row of the previous page
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

`OFFSET` reads and throws away every skipped row, so it gets slower on later pages.

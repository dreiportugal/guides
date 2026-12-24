---
title: Building blocks
summary: What each part solves and what it costs you.
order: 2
---

# Building blocks

| Part | Solves | Costs you |
| --- | --- | --- |
| Index | Slow reads | Slower writes, more storage |
| Cache | Repeated reads | Old data, and deciding when to clear it |
| CDN | Distance to users | Clearing old files |
| Job queue | Slow or unreliable work | Jobs can run twice and need monitoring |
| Load balancer | One server is not enough | Servers cannot keep state in memory |
| Read replica | Too many reads | Reads can be slightly behind |
| Partitioning | Very large tables | More complex queries and upkeep |
| Sharding | Too many writes for one database | A lot of complexity, so use it last |
| Microservices | Teams that must release separately | Network failures and harder debugging |

## Try in this order when it gets slow

1. Measure and find the slowest part.
2. Fix the query or add an index.
3. Cache what is read often and changes rarely.
4. Move slow work to a job queue.
5. Use a bigger server.
6. Add more servers.
7. Split the data.

## Design for failure

- **Timeout** on every call.
- **Retry** only what is safe to repeat, with growing and random waits.
- **Idempotency key** so that a repeated request has one effect.
- **Circuit breaker** to stop calling something that is down.
- **Fallback:** show less instead of nothing.

## Consistency

Ask: "What happens if someone sees data that is five seconds old?" For a like count, nothing. For a bank balance or the last ticket, a lot. Use a transaction there.

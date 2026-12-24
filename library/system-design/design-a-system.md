---
title: Design a system step by step
summary: The questions to answer before you choose technology.
order: 1
---

# Design a system step by step

1. **Needs:** what must it do? List three to five actions. What is out of scope?
2. **Qualities:** how fast, how available, how correct, how private, at what cost?
3. **Size:** estimate users, requests, data and growth.
4. **Data:** the main things, how they relate and how they are read.
5. **API:** the calls that serve those actions.
6. **Simple design:** client, server, database. Draw it.
7. **Follow one request** from start to finish.
8. **Find the first limit:** what breaks at ten times the use?
9. **Failure:** for each part, what happens when it is down?
10. **Decide:** write down each choice, its cost and what would change your mind.

## Quick numbers

```text
1 million requests a day ≈ 12 a second on average
Peak is often 3 to 10 times the average
1 million rows × 1 KB ≈ 1 GB
99.9% available ≈ 43 minutes down each month
```

## Start here

One application, one PostgreSQL database, file storage and a CDN serve many products for years. Split into services when separate teams or very different loads need it, not before.

## Prompt

```text
Help me design [system]. Go through the ten steps one at a time.
Ask me for the facts you need, and state your assumptions.
Start with the simplest design that meets the needs.
Add a part only when you can name the problem it solves.
End with a diagram, the three biggest risks and what to build first.
```

---
title: Node.js essentials
summary: How Node works, plus errors, timeouts and shutdown.
order: 1
---

# Node.js essentials

- Your JavaScript runs on one main thread. Slow calculations block every user, so move them to a worker or a job queue.
- Waiting for a database or a network does not block. Use `async` and `await`.
- Use an LTS version and write it in `package.json` and `.nvmrc`.
- Use ES modules: `"type": "module"`.
- Commit the lockfile, and use `npm ci` on servers.
- Never use the synchronous file functions while handling a request.

## Run independent work together

```ts
// Slow: one after the other
const user = await getUser(id);
const orders = await getOrders(id);

// Faster: at the same time
const [user, orders] = await Promise.all([getUser(id), getOrders(id)]);
```

`Promise.all` fails when one fails. Use `Promise.allSettled` when partial results are useful. Do not start thousands at once.

## Always set a timeout

```ts
const response = await fetch(url, {signal: AbortSignal.timeout(5000)});
if (!response.ok) throw new Error(`Service returned ${response.status}`);
```

## Shut down cleanly

```ts
process.on('SIGTERM', () => {
  server.close(async () => {
    await db.end();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
});
```

## Unexpected errors

Log the error and let the process stop, then let the host restart it. After an unknown error the app may be in a bad state.

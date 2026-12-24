---
title: Check outside data
summary: Types disappear when the code runs, so validate what comes in.
order: 2
---

# Check outside data

TypeScript only checks your own code. Data from forms, APIs, files, the URL and environment variables can be anything. Validate it once at the edge, then trust the type inside.

## Validate a request

```ts
import {z} from 'zod';

const NewUser = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email(),
  age: z.number().int().min(13).optional(),
});
type NewUser = z.infer<typeof NewUser>; // the type comes from the rule

const result = NewUser.safeParse(await request.json());
if (!result.success) {
  return Response.json({errors: z.flattenError(result.error)}, {status: 400});
}
await createUser(result.data); // safe to use
```

This uses Zod 4.

## Validate environment variables at startup

```ts
const Env = z.object({
  DATABASE_URL: z.url(),
  PORT: z.coerce.number().default(3000),
});

export const env = Env.parse(process.env); // stops at once if something is missing
```

## Errors are unknown

```ts
try {
  await save();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  logger.error({message});
}
```

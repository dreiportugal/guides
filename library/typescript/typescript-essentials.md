---
title: TypeScript essentials
summary: The types you use every day.
order: 1
---

# TypeScript essentials

- Turn on `strict`. Also turn on `noUncheckedIndexedAccess`, because `list[0]` can be missing.
- Let TypeScript work out local types. Write types for function inputs and exported functions.
- Use `unknown` instead of `any`, then check the value.
- Avoid `as`. It silences the compiler and does not check anything.

## Make wrong states impossible

```ts
// Weak: loading and error could both be set
type Weak = {loading: boolean; data?: User; error?: string};

// Strong: exactly one situation at a time
type Result =
  | {status: 'loading'}
  | {status: 'success'; data: User}
  | {status: 'error'; message: string};

function show(result: Result): string {
  switch (result.status) {
    case 'loading': return 'Loading…';
    case 'success': return result.data.name;
    case 'error': return result.message;
    default: return result satisfies never; // error here if you forget a case
  }
}
```

## Build types from other types

```ts
type User = {id: string; name: string; email: string; role: 'admin' | 'member'};

type NewUser = Omit<User, 'id'>;
type UserPreview = Pick<User, 'id' | 'name'>;
type UserChanges = Partial<NewUser>;
type UsersById = Record<string, User>;
```

## Values and types from one list

```ts
const ROLES = ['admin', 'member'] as const;
type Role = (typeof ROLES)[number]; // 'admin' | 'member'
```

## Generic function

```ts
function groupBy<T, K extends string>(items: T[], key: (item: T) => K) {
  const groups: Partial<Record<K, T[]>> = {};
  for (const item of items) (groups[key(item)] ??= []).push(item);
  return groups;
}
```

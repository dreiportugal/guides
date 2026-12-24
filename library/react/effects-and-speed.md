---
title: Effects and speed
summary: When you need useEffect, and how to fix slow screens.
order: 2
---

# Effects and speed

## Do you need an effect?

An effect connects React to something outside it, such as a timer, a socket or a browser API.

| You want to | Do this instead of an effect |
| --- | --- |
| Calculate from props or state | Calculate it while rendering |
| React to a click | Use the event handler |
| Reset a form for another item | Give it a different `key` |
| Load data | Use your framework or a query library |

Every effect that starts something must stop it:

```tsx
useEffect(() => {
  const controller = new AbortController();

  fetch(`/api/users/${id}`, {signal: controller.signal})
    .then(res => {
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      return res.json();
    })
    .then(setUser)
    .catch(error => {
      if (error.name !== 'AbortError') setError(error);
    });

  return () => controller.abort();
}, [id]);
```

In development, Strict Mode runs effects twice to show missing cleanup. Do not turn it off.

## When a screen is slow

1. Measure with the React DevTools Profiler. Do not guess.
2. Move state down so that fewer components update.
3. Render long lists in pages, or only the visible rows.
4. Load heavy parts later with `lazy` and `Suspense`.
5. Use React Compiler if your setup supports it. Otherwise add `memo` and `useMemo` only where you measured a problem.

## Before you finish a component

- [ ] Loading, empty and error states
- [ ] Works with a keyboard
- [ ] Buttons are `<button>` and links are `<a>`
- [ ] Every input has a label
- [ ] No warnings in the console

---
title: Build an API
summary: Routes, status codes, errors and safe defaults.
order: 2
---

# Build an API

Keep three parts separate:

1. **Route:** reads the request, validates it and sends the response.
2. **Service:** applies the business rules. It knows nothing about HTTP.
3. **Database code:** runs the queries.

## Example with Express 5

```ts
app.post('/api/posts', requireUser, async (req, res) => {
  const input = NewPost.safeParse(req.body);
  if (!input.success) {
    return res.status(400).json({error: 'Check the title and the text.'});
  }
  const post = await createPost(req.user.id, input.data);
  res.status(201).json(post);
});

// Last: one place for unexpected errors
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  logger.error({error, path: req.path});
  res.status(500).json({error: 'Something went wrong. Try again.'});
});
```

## Status codes

| Code | Meaning |
| --- | --- |
| 200, 201, 204 | Worked, created, worked with nothing to return |
| 400 | The input is wrong |
| 401 | Not logged in |
| 403 | Logged in but not allowed |
| 404 | Not found, or hidden from this user |
| 409 | Conflicts with existing data |
| 429 | Too many requests |
| 500 | A mistake on the server |

## Checklist

- [ ] Input validated and body size limited
- [ ] Login and ownership checked on every route
- [ ] Rate limits on public and expensive routes
- [ ] Lists have pages and a maximum size
- [ ] Repeating a payment or webhook is safe
- [ ] Errors use one format and reveal nothing internal
- [ ] Logs include a request ID and no private data

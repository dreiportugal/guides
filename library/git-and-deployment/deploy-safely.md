---
title: Deploy safely
summary: Automatic checks, environments and going back.
order: 2
---

# Deploy safely

## Check every change on GitHub

Save as `.github/workflows/ci.yml`. Remove the scripts your project does not have.

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test
      - run: npm run build
```

Check for newer versions of the two actions when you add this.

## Environments

- **Development:** your computer, with invented data.
- **Staging:** like production, with its own secrets, hidden from search engines.
- **Production:** real people. Few have access.

## Release steps

1. All checks pass.
2. Back up if the database changes.
3. Run migrations that work with the old code too.
4. Deploy, then do the main action yourself.
5. Watch errors and speed for 15 minutes.
6. If something is wrong, go back first and investigate after.

## Know before you launch

- [ ] How do I go back to the last version?
- [ ] Who gets an alert, and how?
- [ ] Where are the logs?
- [ ] When was the last restore test?
- [ ] Is there a spending limit on every paid service?

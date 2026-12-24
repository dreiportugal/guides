---
title: How to work on a project
summary: From an idea to finished, one small step at a time.
order: 2
---

# How to work on a project

1. **Understand:** who has the problem, and what does solved look like?
2. **Cut:** what is the smallest version that is really useful?
3. **Design:** draw the data and the main steps before the code.
4. **Build one thin slice:** screen, server and database for one action.
5. **Check:** use it yourself, then show someone.
6. **Improve:** repeat with the next slice.

## Debugging

1. Reproduce it.
2. Read the whole error message.
3. Write down what you believe is true, then check each point.
4. Cut the problem in half until it is small.
5. Change one thing at a time.
6. Fix the cause and add a test.

## Technical debt

A shortcut is fine when you choose it on purpose. Write down what you skipped, why, and when it will start to hurt. Fix it when you work in that area, not in one giant rewrite.

## Done means

- [ ] It does what was asked, including wrong input and failures
- [ ] Tests, types and lint pass
- [ ] Someone else, or a fresh review, looked at it
- [ ] The documentation matches
- [ ] It works in the real environment

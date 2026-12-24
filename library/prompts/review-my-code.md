---
title: Review my code
summary: A strict review, with the most serious problems first.
order: 4
---

Review [this change / these files / this branch] as a strict senior engineer. Do not change anything yet.

Look for, in this order:

1. Bugs and wrong behavior
2. Security problems and exposed private data
3. Missing error handling and edge cases
4. Slow queries, slow rendering and wasted requests
5. Accessibility problems
6. Code that is hard to understand or repeated

For each problem give me the file and line, what goes wrong and when, how serious it is, and the fix.

Check each problem against the code before you report it. Say when you are unsure. Skip personal style preferences. If the code is good, say so.

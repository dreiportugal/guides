---
title: Write tests
summary: Test what matters, not every line.
order: 6
---

Write tests for [feature or file].

1. List the behaviors worth testing and the ones you will skip, with the reason.
2. Cover the normal case, the limits, wrong input, and failure of anything external.
3. Test what a user or caller can see, not private details.
4. Mock only what you do not control, such as time, payments or another company's API.
5. Break the code on purpose once to prove that each important test can fail.
6. Use the project's existing test tools and style.

Run everything and show me the result.

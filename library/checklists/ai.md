---
title: AI features
summary: Anything that calls an AI model.
order: 6
---

# Checklist: AI features

Check this project against the checklist below. Look at the real code and settings, and do not guess. Tell me which items are done, missing or do not apply, with the proof. Then fix what you can, starting with security, and list what I must do myself.

- [ ] **Call the AI from your server**: The API key never reaches the browser or the app.
- [ ] **Limit spending**: There is a limit per user, a monthly cap and an alert before you reach it.
- [ ] **Do not trust the AI's output**: Output is checked before it is shown as HTML, saved or run.
- [ ] **Expect prompt injection**: Text from users, files or websites cannot unlock data or actions.
- [ ] **Confirm risky actions**: A person approves before the AI sends, buys or deletes anything.
- [ ] **Say that it is AI**: People know they are talking to AI and that it can be wrong.
- [ ] **Protect private data**: You send only what is needed, and the privacy policy names the provider.
- [ ] **Handle slow or failed answers**: Text streams in, can be stopped, and has a retry button.
- [ ] **Keep a set of test questions**: You rerun the same examples whenever the prompt or model changes.
- [ ] **Let people report bad answers**: Reports reach you with enough detail to fix the problem.

---
title: When to use subagents
summary: What they are, when they help and how to brief them.
order: 1
---

# When to use subagents

A subagent is a separate assistant with its own memory of the task. The main assistant gives it one job, and it returns a short report. This keeps the main conversation clean and lets independent jobs run at the same time.

| Good use | Poor use |
| --- | --- |
| Search a large project | Change one line |
| Research three options at once | Steps that need each other's results |
| Review finished work with fresh eyes | Two agents editing the same file |
| Run long tests and report failures | Anything you can answer straight away |

Each subagent uses its own tokens, so more agents cost more.

## A good brief

```text
Goal: Find every place where a user's role is checked.
Where: src/ and server/. Ignore tests.
Limits: Read only. Do not change files.
Report: One line for each place, with file, line and the role checked.
        End with places that look like they need a check but have none.
        At most 30 lines.
```

A subagent may not have seen your conversation, so include everything it needs.

## Add one to Claude Code

1. Make a file such as `.claude/agents/security-reviewer.md` in your project. Use `~/.claude/agents/` to have it in every project.
2. Paste one of the agents from this shelf and save.
3. Ask for it by name: "Use the security-reviewer subagent on my latest changes."

The `description` tells Claude when to use the agent, so make it specific. If you leave out `tools`, the agent gets all of them, so list only what it needs.

## Prompt: use several at once

```text
Run these subagents in parallel, then combine the results:
1. security-reviewer on the changes in this branch
2. ui-reviewer on the pages those changes affect
3. test-runner on the full test suite
Check every serious finding yourself. Give me one list, most serious first.
```

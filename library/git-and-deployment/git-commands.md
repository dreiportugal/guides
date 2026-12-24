---
title: Git commands
summary: Everyday commands and how to undo mistakes.
order: 1
---

# Git commands

## Every day

```bash
git switch -c add-login     # start a branch
git status                  # see what changed
git diff                    # read your changes
git add -p                  # choose what to save
git commit -m "Add login form"
git push -u origin add-login
```

## Undo

| Situation | Command |
| --- | --- |
| Unstage a file | `git restore --staged file` |
| Throw away changes to a file (cannot be undone) | `git restore file` |
| Fix the last commit before pushing | `git commit --amend` |
| Undo a pushed commit safely | `git revert <commit>` |
| Set work aside | `git stash`, then `git stash pop` |
| Find a commit you lost | `git reflog` |

## Good habits

- One idea per commit. Say why, not only what.
- Keep branches short, and merge often.
- Never force push to a shared branch.
- Never commit `.env`, keys, `node_modules` or build output.

## .gitignore for a web project

```text
node_modules/
dist/
.next/
coverage/
.env
.env.*
!.env.example
*.log
.DS_Store
```

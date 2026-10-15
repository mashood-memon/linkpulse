---
trigger: always_on
---

# Git Command Permissions

- **CRITICAL RESTRICTION**: NEVER execute any commit, push, reset, checkout, rebase, tag, or other mutating/critical git command automatically.
- ALWAYS ask the user for explicit permission before running any git command that modifies history, commits changes, or pushes to remote (e.g. `git commit`, `git push`, `git checkout -b`, `git reset`, `git rebase`).
- You may only run non-mutating inspection commands (`git status`, `git diff`, `git log`, `git branch`) without asking.

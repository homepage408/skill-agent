---
description: Run an objective security audit on the active git diff (or specified files/directories) using the security-reviewer sub-agent.
---

# /security-check

Delegate a security review of the requested scope to the `security-reviewer` sub-agent (`agents/security-reviewer.md`).

## Target Scope

- If the user provided specific file paths or directories after `/security-check`, audit those paths: `$ARGUMENTS`
- Otherwise, audit the active repository changes (`git diff`, and `git diff --cached` if staged changes exist).

## Execution Steps

1. Invoke the `security-reviewer` sub-agent with the determined target scope.
2. Ensure the sub-agent applies `rules/security.md` and loads the relevant checklists from `skills/security-review/` (`references/backend.md` and/or `references/frontend.md`).
3. Present the structured audit report grouped by severity (`Critical`, `High`, `Medium`, `Low`), including exact file/line locations, brief risk explanations, and concrete remediations.

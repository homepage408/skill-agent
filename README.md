# skill-agent

This repository contains a collection of **Claude Code Skills** and layered security guardrails (following the open Agent Skills standard and a layered architecture inspired by `everything-claude-code`) designed to be reusable across projects, programming languages, and frameworks. Its primary goal is to give AI coding agents structured, senior-level software engineering and security guidance consistently.

## Repository Goals

- **Standardized Engineering Workflow**: Directs agents to inspect the existing codebase first, respect established architecture, separate verified facts from assumptions, and avoid speculative refactors.
- **Reusable & Framework-Agnostic**: Skills and security checklists are decoupled from any single language, framework, database, or repository layout so they work across greenfield, fullstack monolith, separate FE/BE, and legacy projects.
- **Progressive Disclosure**: Core rules and decision workflows stay concise in `rules/` and `SKILL.md`, while deep technical references and reusable templates live in `references/` and `templates/` and are loaded only when relevant.
- **Layered Security Defense**: Combines always-on baseline rules, deep review checklists (backend & frontend), a read-only auditor sub-agent, a `/security-check` slash command, and a cross-platform `PostToolUse` guardrail hook.
- **Clean Context Separation**: Reusable skill instructions never store project-specific state; project context and task plans are created and maintained inside the target repository.

## Repository Structure

```text
.
├── .claude/
│   └── skills/
│       ├── senior-backend-architect/
│       │   ├── SKILL.md
│       │   ├── references/
│       │   │   ├── project-onboarding.md
│       │   │   ├── architecture-and-design.md
│       │   │   ├── security.md              # Links to skills/security-review/references/backend.md
│       │   │   ├── database-engineering.md
│       │   │   ├── payments-and-critical-ops.md
│       │   │   ├── integrations-and-resilience.md
│       │   │   ├── testing-and-verification.md
│       │   │   └── handover-and-documentation.md
│       │   └── templates/
│       │       ├── plan-be.md
│       │       └── project-context/
│       │           ├── project-overview.md
│       │           ├── architecture.md
│       │           ├── implementation-status.md
│       │           └── technical-debt.md
│       └── senior-frontend-engineer/
│           ├── SKILL.md
│           ├── references/
│           │   ├── project-discovery-and-context.md
│           │   ├── design-and-ux.md
│           │   ├── frontend-architecture.md
│           │   ├── security.md
│           │   ├── api-integration.md
│           │   ├── accessibility.md
│           │   └── testing-and-handover.md
│           └── templates/
│               ├── plan-fe.md
│               └── project-context/
│                   ├── project-overview.md
│                   ├── architecture.md
│                   ├── implementation-status.md
│                   └── technical-debt.md
├── rules/
│   └── security.md                          # Always-follow baseline security rules
├── skills/
│   └── security-review/
│       ├── SKILL.md                         # Security review workflow & progressive disclosure
│       └── references/
│           ├── backend.md                   # AuthN/AuthZ, IDOR, mass assignment, SSRF, crypto, concurrency
│           └── frontend.md                  # XSS, token storage, CSRF, CSP, env exposure, SRI
├── agents/
│   └── security-reviewer.md                 # Read-only security auditor sub-agent
├── commands/
│   └── security-check.md                    # /security-check slash command
├── hooks/
│   └── hooks.json                           # PostToolUse hook config for Edit|Write
├── scripts/
│   └── hooks/
│       └── security-check.js                # Cross-platform Node.js security scanner
├── LICENSE
└── README.md
```

## Available Skills

### `senior-backend-architect`

Guides end-to-end backend engineering across both new services and existing or poorly documented codebases:

- **Proportional Onboarding & Discovery**: Traces actual runtime execution paths, identifies existing utilities to reuse, and separates verified facts, assumptions, and unknowns.
- **Planning for Non-Trivial Work**: Stores implementation plans in the target repository at `docs/plan-be/YYYY-MM-DD-<task-slug>.md` using `templates/plan-be.md`.
- **Conditional Project Context**: Provides blank templates in `templates/project-context/` to create `docs/project-context/` inside the target repository for multi-session or complex codebases.
- **Backend Engineering Standards**: Covers architecture and design, security (referencing `skills/security-review/references/backend.md`), safe database migrations, payments and idempotency, external integration resilience, risk-based testing, and accurate handover reporting.

### `senior-frontend-engineer`

Reusable, framework-agnostic skill guiding senior-level frontend engineering across fullstack monoliths, hybrid SSR frameworks, separate SPAs, and legacy applications:

- **Architecture Discovery & Boundaries**: Detects frameworks, rendering strategies, routing, design systems, and FE/BE boundaries without forcing stack migrations or assuming separate `frontend/` and `backend/` directories.
- **Minimalist Design & Anti-AI-Slop**: Enforces a 6-step design decision process, clear visual hierarchy, subtle motion respecting `prefers-reduced-motion`, content-driven responsiveness, and contextual SEO.
- **Frontend Security & API Integration**: Enforces that the frontend is not a trust boundary, evaluates session/token storage trade-offs, prevents XSS/CSRF/open redirects/env var leaks, and integrates reliably with REST, GraphQL, server-rendered views, and Server Actions.
- **Code Quality, Accessibility, Performance & Verification**: Prioritizes semantic HTML and WCAG compliance, real-user performance (Core Web Vitals), verification across UI states and critical journeys, and proportional planning/context in the target repo (`docs/plan-fe/` and `docs/project-context/`).

## Layered Security Components

| Layer | Path | Purpose |
| :--- | :--- | :--- |
| **Always-Follow Rules** | `rules/security.md` | Short, mandatory baseline rules loaded in every session (no hardcoded secrets, validate at trust boundaries, never disable security controls, frontend is not a trust boundary). |
| **Security Review Skill** | `skills/security-review/` | Progressive-disclosure review workflow (`SKILL.md`) with deep checklists for **Backend** (`references/backend.md`) and **Frontend** (`references/frontend.md`). |
| **Auditor Sub-Agent** | `agents/security-reviewer.md` | Read-only sub-agent (`tools: Read, Grep, Glob, Bash`) that audits `git diff` or specified paths and reports findings grouped by `Critical`, `High`, `Medium`, `Low`. |
| **Slash Command** | `commands/security-check.md` | `/security-check` shortcut that invokes `security-reviewer` on the active diff or specified files/folders. |
| **Automated Hook** | `hooks/hooks.json` + `scripts/hooks/security-check.js` | Cross-platform Node.js `PostToolUse` guardrail for `Edit`/`Write` that warns on `stderr` for hardcoded secrets/keys, `eval(`, `dangerouslySetInnerHTML`, `innerHTML`, and raw SQL string concatenation. |

## Installation & Usage

### 1. Copy a Single Skill (Self-Contained)

Each skill folder is **self-contained** (including its own `references/security.md`), so you can copy just the one you need into any project without broken links:

```bash
mkdir -p <target-repo>/.claude/skills

# Backend only (includes self-contained backend security checklist)
cp -r .claude/skills/senior-backend-architect <target-repo>/.claude/skills/

# Frontend only (includes self-contained frontend security checklist)
cp -r .claude/skills/senior-frontend-engineer <target-repo>/.claude/skills/

# Security review only (Backend + Frontend checklists)
cp -r skills/security-review <target-repo>/.claude/skills/
```

### 2. Full Setup — Project-Level (with Layered Security)

Copy all skills and layered security components into your target repository's `.claude/` directory (and keep `scripts/hooks/security-check.js` accessible at the configured path):

```bash
mkdir -p <target-repo>/.claude/{skills,rules,agents,commands} <target-repo>/scripts/hooks

cp -r .claude/skills/senior-backend-architect <target-repo>/.claude/skills/
cp -r .claude/skills/senior-frontend-engineer <target-repo>/.claude/skills/
cp -r skills/security-review <target-repo>/.claude/skills/
cp rules/security.md <target-repo>/.claude/rules/
cp agents/security-reviewer.md <target-repo>/.claude/agents/
cp commands/security-check.md <target-repo>/.claude/commands/
cp scripts/hooks/security-check.js <target-repo>/scripts/hooks/
```

Then merge the `PostToolUse` block from `hooks/hooks.json` into `<target-repo>/.claude/settings.json` (or `.claude/settings.local.json`).

### 3. Full Setup — User-Level (Global across all projects)

```bash
mkdir -p ~/.claude/{skills,rules,agents,commands} ~/scripts/hooks

cp -r .claude/skills/senior-backend-architect ~/.claude/skills/
cp -r .claude/skills/senior-frontend-engineer ~/.claude/skills/
cp -r skills/security-review ~/.claude/skills/
cp rules/security.md ~/.claude/rules/
cp agents/security-reviewer.md ~/.claude/agents/
cp commands/security-check.md ~/.claude/commands/
cp scripts/hooks/security-check.js ~/scripts/hooks/
```

To enable the global hook, merge `hooks/hooks.json` into `~/.claude/settings.json` and update the command path to `node ~/scripts/hooks/security-check.js` (or the absolute path on Windows/macOS/Linux).

### 4. How to Use

Once installed, Claude Code loads the relevant skill automatically based on your task, or you can invoke them explicitly:

- **Backend architecture & implementation**:
  ```text
  /senior-backend-architect Implement rate limiting and idempotency for the checkout endpoint
  ```
- **Frontend engineering & UI**:
  ```text
  /senior-frontend-engineer Build a responsive settings page with accessible form validation
  ```
- **Security audit on active git diff (`git diff` / `git diff --cached`)**:
  ```text
  /security-check
  ```
- **Security audit on specific files or directories**:
  ```text
  /security-check src/api/auth.ts src/components/Profile.tsx
  ```
- **Automatic guardrail hook**: Runs automatically after `Edit`/`Write` (when `hooks.json` is merged into `settings.json`) and prints warnings to `stderr` for hardcoded secrets/API keys, `eval(`, `dangerouslySetInnerHTML`, `innerHTML`, or raw SQL string concatenation without blocking your workflow.

## License

This project is licensed under the [MIT License](LICENSE).

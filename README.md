# skill-agent

This repository contains a collection of **Claude Code Skills** (following the open Agent Skills standard) designed to be reusable across projects, programming languages, and frameworks. Its primary goal is to give AI coding agents structured, senior-level software engineering guidance consistently.

## Repository Goals

- **Standardized Engineering Workflow**: Directs agents to inspect the existing codebase first, respect established architecture, separate verified facts from assumptions, and avoid speculative refactors.
- **Reusable & Framework-Agnostic**: Skills are decoupled from any single language, framework, database, or repository layout so they work across greenfield, fullstack monolith, separate FE/BE, and legacy projects.
- **Progressive Disclosure**: Core rules and decision workflows stay concise in `SKILL.md`, while deep technical references and reusable templates live in `references/` and `templates/` and are loaded only when relevant.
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
│       │   │   ├── security.md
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
├── LICENSE
└── README.md
```

## Available Skills

### `senior-backend-architect`

Guides end-to-end backend engineering across both new services and existing or poorly documented codebases:

- **Proportional Onboarding & Discovery**: Traces actual runtime execution paths, identifies existing utilities to reuse, and separates verified facts, assumptions, and unknowns.
- **Planning for Non-Trivial Work**: Stores implementation plans in the target repository at `docs/plan-be/YYYY-MM-DD-<task-slug>.md` using `templates/plan-be.md`.
- **Conditional Project Context**: Provides blank templates in `templates/project-context/` to create `docs/project-context/` inside the target repository for multi-session or complex codebases.
- **Backend Engineering Standards**: Covers architecture and design, security (AuthN/AuthZ, IDOR prevention, tenant isolation), safe database migrations, payments and idempotency, external integration resilience, risk-based testing, and accurate handover reporting.

### `senior-frontend-engineer`

Reusable, framework-agnostic skill guiding senior-level frontend engineering across fullstack monoliths, hybrid SSR frameworks, separate SPAs, and legacy applications:

- **Architecture Discovery & Boundaries**: Detects frameworks, rendering strategies, routing, design systems, and FE/BE boundaries without forcing stack migrations or assuming separate `frontend/` and `backend/` directories.
- **Minimalist Design & Anti-AI-Slop**: Enforces a 6-step design decision process, clear visual hierarchy, subtle motion respecting `prefers-reduced-motion`, content-driven responsiveness, and contextual SEO.
- **Frontend Security & API Integration**: Enforces that the frontend is not a trust boundary, evaluates session/token storage trade-offs, prevents XSS/CSRF/open redirects/env var leaks, and integrates reliably with REST, GraphQL, server-rendered views, and Server Actions.
- **Code Quality, Accessibility, Performance & Verification**: Prioritizes semantic HTML and WCAG compliance, real-user performance (Core Web Vitals), verification across UI states and critical journeys, and proportional planning/context in the target repo (`docs/plan-fe/` and `docs/project-context/`).

## Installation & Usage

1. **Project-Level (within this repository)**: Both skills are already located under `.claude/skills/` (`senior-backend-architect` and `senior-frontend-engineer`) and are discovered automatically by Claude Code.
2. **Copy to Another Target Repository**:
   ```bash
   cp -r .claude/skills/senior-backend-architect <target-repo>/.claude/skills/
   cp -r .claude/skills/senior-frontend-engineer <target-repo>/.claude/skills/
   ```
3. **User-Level (Global across all projects)**:
   ```bash
   mkdir -p ~/.claude/skills
   cp -r .claude/skills/senior-backend-architect ~/.claude/skills/
   cp -r .claude/skills/senior-frontend-engineer ~/.claude/skills/
   ```

Once installed, Claude Code automatically loads the relevant skill based on task context, or you can invoke them explicitly via `/senior-backend-architect` and `/senior-frontend-engineer`.

## License

This project is licensed under the [MIT License](LICENSE).

---
name: security-review
description: Comprehensive, framework-agnostic security review workflow and checklist for backend and frontend code. Use when auditing code changes, reviewing PRs/diffs, implementing authentication/authorization, handling sensitive data, payments, external integrations, user-generated content, or running /security-check.
---

# Security Review

A layered, framework-agnostic security review skill using progressive disclosure. Load only the reference file(s) relevant to the code under review.

## When to Load References

- **Backend, API, database, auth, webhooks, file I/O, or outbound HTTP changes** → Read [`references/backend.md`](references/backend.md)
- **Frontend, UI, SSR/CSR, browser storage, URL handling, or client env changes** → Read [`references/frontend.md`](references/frontend.md)
- **Fullstack / monorepo / hybrid SSR changes** → Read both `references/backend.md` and `references/frontend.md`

Always apply the baseline rules in `rules/security.md`.

## Review Workflow

1. **Determine Scope**:
   - Inspect the target changes (`git diff`, staged changes, or specified files/directories).
   - Classify which trust boundaries are touched (API endpoints, DB queries, auth/session logic, outbound requests, file handling, client rendering, env config).
2. **Load Relevant Checklist(s)**:
   - Read `references/backend.md` and/or `references/frontend.md` based on the scope.
3. **Trace Data Flow & Trust Boundaries**:
   - Follow untrusted input from entry point to sink (DB, shell, filesystem, outbound HTTP, HTML/DOM, redirect, logs, error responses).
   - Verify authentication, authorization, tenant/owner scoping, and state integrity on the server side.
4. **Assess Findings by Severity**:
   - **Critical**: Exploitable RCE, SQLi, auth bypass, cross-tenant data leak/IDOR, exposed production secrets.
   - **High**: Stored/reflected XSS, SSRF, mass assignment on privileged fields, missing authz on sensitive actions, CSRF on state-changing endpoints.
   - **Medium**: Missing rate limiting, overly verbose error responses, weak session/cookie flags, open redirect, insecure localStorage token storage where cookies are viable.
   - **Low**: Hardening gaps (missing `rel="noopener noreferrer"`, missing SRI on external scripts, minor CSP/header improvements, logging hygiene).
5. **Report Concrete Remediations**:
   - Cite exact file path and line number(s).
   - Explain the risk concisely.
   - Provide actionable, framework-appropriate fixes. Never claim a UI-only guard fixes a backend issue.

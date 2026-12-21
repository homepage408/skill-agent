# Frontend Security Checklist

Use this guide when implementing or reviewing authentication UI, session/token storage, user-generated content, URLs/redirects, environment variables, third-party scripts, or browser security policies.

## 1. Cross-Site Scripting (XSS) Prevention

- **Rely on framework auto-escaping**: Keep default text escaping enabled when rendering dynamic content.
- **Avoid unsafe HTML/JS sinks**: Flag any use of `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write()`, `v-html`, `{!! !!}`, `eval()`, or `new Function()`.
- **Sanitize when unavoidable**: If rendering rich HTML is strictly required, sanitize it with a maintained allowlist sanitizer (e.g., DOMPurify) immediately before rendering, and enforce a strict Content Security Policy (CSP).
- **Validate URL schemes**: Before binding untrusted URLs to `href`, `src`, `formAction`, or navigation targets, parse and allowlist safe schemes (`http:`, `https:`, `mailto:`, `tel:`, or relative paths). Explicitly block `javascript:`, `vbscript:`, and unsafe `data:` URIs.
- **Open redirect prevention**: Validate post-login `next`, `redirect`, or `returnTo` query parameters against an allowlist of same-origin relative paths (must start with `/` and not `//`, `\/`, or external schemes).

## 2. Auth Token & Session Storage

- **Avoid `localStorage` / `sessionStorage` for sensitive tokens**: Any script executing on the origin (XSS) can read and exfiltrate tokens from browser storage. Avoid storing JWTs, refresh tokens, or sensitive PII there when safer options are viable.
- **Prioritize `HttpOnly`, `Secure`, `SameSite` cookies**:
  - `HttpOnly` prevents JavaScript from reading the session/token cookie.
  - `Secure` restricts transmission to HTTPS.
  - `SameSite=Lax` or `Strict` mitigates cross-site request forgery.
- **CSRF protection**: When using cookie-based authentication, ensure state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`) are protected by CSRF tokens or verified origin/custom-header checks.
- **In-memory fallback**: If cookie-only sessions are not possible for an API, prefer keeping short-lived access tokens in memory and rotating via an `HttpOnly` refresh cookie.
- **Clean logout**: On logout, call the backend invalidation endpoint and clear in-memory auth state and client-side query caches so stale user data does not remain on shared devices.

## 3. Client-Side Trust Boundary

- **UI hiding is not security**: Conditional rendering, disabled buttons, hidden form fields, and client-side route guards are UX conveniences only—never security enforcement.
- **Verify everything on the backend**: Roles, permissions, ownership (IDOR prevention), pricing/discounts, quotas, and validation rules must all be re-verified server-side.
- **Report backend gaps**: If frontend code reveals missing backend authorization, exposed sensitive fields in API/SSR payloads, or unsafe defaults, report the finding and recommend the exact backend fix.
- **Avoid over-fetching sensitive data**: Ensure SSR props, Inertia/RSC payloads, GraphQL queries, and REST responses do not serialize sensitive fields (internal notes, admin flags, tokens, other users' PII) to unauthorized clients.

## 4. Secret Exposure in Client Bundles

- **No private secrets in frontend env vars**: Never place private API keys, database URLs, signing secrets, webhook secrets, or internal service tokens in public build-time environment variables such as:
  - `NEXT_PUBLIC_*`
  - `VITE_*`
  - `REACT_APP_*`
  - `NUXT_PUBLIC_*`
- **Protect server/client boundaries in hybrid frameworks**: In Next.js Server Components/Actions, Remix loaders, or similar SSR frameworks, verify that server-only modules and secrets are never imported into client components or passed in client props.
- **No secrets in URLs**: Never put tokens, API keys, or sensitive PII in query parameters (they leak via browser history, server logs, and `Referer` headers).

## 5. Browser Security Policies & External Links

- **Strict Content Security Policy (CSP)**: Avoid patterns requiring `unsafe-inline` or `unsafe-eval`. Recommend strict `script-src`, `object-src 'none'`, `base-uri 'self'`, and `frame-ancestors` (clickjacking protection) headers coordinated with the backend/edge config.
- **Safe external links**: Always include `rel="noopener noreferrer"` on anchor tags using `target="_blank"` to prevent reverse tabnabbing and limit referrer leakage.
- **Subresource Integrity (SRI)**: When loading scripts or stylesheets from third-party CDNs, include `integrity="sha384-..."` and `crossorigin="anonymous"` where supported.
- **File uploads & downloads**: Treat client-side file type/size checks as UX only; backend must validate MIME/magic bytes, size, and safe storage/serving headers (`Content-Disposition: attachment` or sandboxed domains for untrusted HTML/SVG).

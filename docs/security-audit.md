# Security audit (Stage 6)

**Date:** 4 December 2026. **Build audited:** local production build (`next build` + `next start`), commit `8494b56` and later.
**Scope:** the whole application: configuration, routing (`proxy.ts`), the contact form, rendering of HTML content, response headers, dependencies, the committed repository and the browser bundles.
**Not in scope:** the hosting platform, TLS, DNS and the live Joomla site. None of these was touched.

Severity scale: **Critical** (exploitable now, serious impact), **High**, **Medium**, **Low**, **Info** (no action needed).

## Summary

| ID | Finding | Severity | Status |
| --- | --- | --- | --- |
| S-1 | No HTTP security headers (CSP, framing, sniffing, referrer, permissions, HSTS) | Medium | **Fixed**, retested |
| S-2 | Malformed URL encoding in an article URL caused an unhandled exception (HTTP 500) | Medium | **Fixed**, retested |
| S-3 | Node `crypto` polyfill and spam-check code shipped to browsers | Low (security) / Medium (performance) | **Fixed**, retested |
| S-4 | Rate-limit key trusts the first `X-Forwarded-For` value | Low | Open: deployment requirement (documented) |
| S-5 | Rate limit and delivered-key memory are per server instance | Low | Open: documented limitation, kept visible |
| S-6 | CSP allows inline scripts (`'unsafe-inline'`) | Low | Accepted: required for prerendered pages (see below) |
| S-7 | `npm audit` | Info | 0 vulnerabilities (production and development dependencies) |
| S-8 | Secrets in the repository or browser bundles | Info | None found |

No Critical or High findings.

## Findings

### S-1. Missing security headers (Medium, fixed)

- **Affected:** every response.
- **Root cause:** `next.config.ts` set no headers. Before the fix, responses carried only caching and Next.js headers.
- **Resolution:** `next.config.ts` now sends these on every path:

| Header | Value |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'` (`'unsafe-eval'` is added in development only) |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `X-Frame-Options` | `DENY` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` |
| `Strict-Transport-Security` | `max-age=31536000`. It has no `includeSubDomains`, because other `vineyardttc.co.ke` subdomains (mail, cPanel) are outside this project. Browsers ignore it over plain HTTP. |

- **Retest:**
  - `curl -I` shows all six headers on `/`.
  - The sweep of 8 pages × 8 widths and the regression runs in Chrome, Edge and Firefox show **no CSP violations or console errors**.
  - The site loads no third-party resources, so `'self'` covers everything. The share links and WhatsApp links are ordinary navigations and are not affected by CSP.

### S-2. HTTP 500 on malformed URL encoding (Medium, fixed)

- **Affected:** `proxy.ts`, for any `/vineyard-insights/<slug>` request.
- **Root cause:** `decodeURIComponent()` throws `URIError` on input such as `%E0%A4%A` or `%`. The exception escaped the proxy, so the server answered 500. That is an error page reachable by anyone, and a cheap way to fill error logs.
- **Resolution:** `safeDecode()` catches the error and treats the slug as unknown, which gives the normal 404 page.
- **Retest:**
  - `/vineyard-insights/%E0%A4%A` and `/vineyard-insights/%` return **404**; `/vineyard-insights/nope` returns 404 and the real article 200.
  - New unit tests in `tests/stage6.test.ts` cover this.

### S-3. Server-only code in the browser bundle (fixed)

- **Affected:** `components/forms/ContactForm.tsx`.
- **Root cause:** the client form imported the constant `HONEYPOT_FIELD` from `lib/contact/spam.ts` and `initialContactState` from `lib/contact/submit.ts`. Both modules import `node:crypto`, so the bundler shipped a browserified crypto library (about 130 KB gzip) and the spam-check code to every visitor (route prefetching loads it on every page).
  - No secret was exposed: `CONTACT_FORM_SECRET` is read from `process.env` at run time on the server only.
  - The defect still revealed implementation details and was a performance problem.
- **Resolution:**
  - Client-safe values moved to `lib/contact/form-state.ts`.
  - `spam.ts`, `submit.ts` and `mailer.ts` now start with `import "server-only"`, so any future client import fails the build.
  - A test checks that no `"use client"` file imports those modules or a `node:` built-in.
- **Retest:**
  - `grep -E "pbkdf2|ripemd" .next/static/chunks/*.js` finds nothing.
  - The initial JavaScript for `/contact` drops from 348 KB to 219 KB (gzip).

### S-4. Rate limit keyed on `X-Forwarded-For` (Low, deployment requirement)

- **Affected:** `lib/contact/actions.ts`.
- **Root cause:** the client key is the first value of `X-Forwarded-For` (or `X-Real-IP`). Behind a proxy that overwrites this header (Vercel, most managed hosts, a correctly configured nginx), the value is the real client IP. If `next start` is exposed **directly** to the internet, a client can send its own header and get a fresh rate-limit bucket on every request.
- **Why it is Low:** the rate limit is the third of three spam controls. The signed token (minimum fill time, expiry, signature) and the honeypot still apply. Resend's idempotency prevents duplicate sends.
- **Requirement (in [contact-form.md](contact-form.md#remaining-production-requirements)):** deploy behind a proxy or platform that sets `X-Forwarded-For` itself. Do not expose `next start` directly.

### S-5. Per-instance rate limit (Low, documented limitation)

- The rate limiter (5 per IP per hour) and the "already delivered" idempotency list are held in server memory. They are exact on a single Node.js server.
- On serverless or multi-instance hosting each instance has its own memory. The limit is then **not** globally consistent: a determined sender can exceed it across instances.
- This limitation stays visible in `lib/contact/rate-limit.ts` and [contact-form.md](contact-form.md#known-limitation). Moving the limiter to a shared store (Redis or Upstash) is the remedy if abuse occurs.

### S-6. CSP allows inline scripts (Low, accepted)

- Nonce-based CSP requires every page to render dynamically per request. The installed Next.js guide (`node_modules/next/dist/docs/app/guides/content-security-policy.md`) states it is **incompatible with Partial Prerendering** and disables static optimisation.
- This site serves prerendered shells (Cache Components), so the guide's "Without Nonces" policy is used. Everything else is locked to `'self'`: no external scripts, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and `frame-ancestors 'none'`.
- The XSS surface is small (see below), so the remaining risk is low.

## Checks that passed

| Area | Result |
| --- | --- |
| **Environment variables** | All four variables are read on the server only; none uses the `NEXT_PUBLIC_` prefix. `.env*` is git-ignored, except `.env.example`, which holds no values. A search of the client chunks for `RESEND_API_KEY`, `CONTACT_FORM_SECRET` and `RESEND_FROM_EMAIL` found nothing |
| **Committed secrets** | `git grep` for API-key patterns (`re_…`, `sk_live`, private keys, `password=`) found nothing. No `.env` file has ever been committed (`git log --all -- .env .env.local` is empty) |
| **Contact endpoint** | It is a React Server Action. Next.js rejects a POST whose `Origin` does not match the host (`x-forwarded-host` or `host`), which is the built-in CSRF protection. Requests with no `Origin` header skip this check, but browsers always send `Origin` on cross-site POSTs, so a forged cross-site submission from a visitor's browser is still refused. Non-browser clients can post directly, which is why the token, honeypot and rate limit exist. There are no cookies or sessions to forge. Request bodies are capped by the default 1 MB Server Action limit |
| **Server-side validation** | Every submission is validated on the server with Zod (`lib/contact/schema.ts`), whatever the browser did. Values echoed back to the form are cut to 6,000 characters |
| **Header injection** | CR/LF and other control characters are removed from name, email and subject. The visitor's address is used only as `replyTo`, never as the sender. Tests cover this |
| **Spam protection** | Honeypot, signed HMAC-SHA256 token (3 s minimum, 24 h expiry, constant-time comparison) and rate limit are all verified by unit tests and the browser regression run |
| **Duplicate submission** | Idempotency key per form render: checked in the app and passed to Resend; the submit button is disabled while sending |
| **Output escaping / XSS** | All visitor input (contact form, search query) is rendered as React text, which is escaped. The only `dangerouslySetInnerHTML` uses are: the static article HTML from `lib/content/insights.ts` (copied from the original, not user input); a fixed one-line script in `app/layout.tsx`; and the JSON-LD on Home, where `<` is escaped as `<`. Search highlighting splits on escaped terms and renders `<mark>` elements as React nodes, not HTML strings |
| **Error leakage** | Visitors only ever see the fixed Joomla-style messages. Provider errors and token-rejection reasons go to the server log only (`[contact] …`). Next.js production builds replace error details with a digest. The 404 page reveals nothing |
| **Unsafe external links** | Every `target="_blank"` link (article share buttons, doctors' LinkedIn link) has `rel="noopener noreferrer"` (checked in the regression run). The social icons with no configured URL are not links |
| **Framework fingerprinting** | `poweredByHeader: false`, so there is no `X-Powered-By` header |
| **Dependencies** | `npm audit` and `npm audit --omit=dev` both report **0 vulnerabilities** (Next.js 16.5.0, React 19.3.1, Resend 6.41, Zod 4.6) |

## What still has to be done at deployment

These cannot be verified locally and are not claimed:

- Serve the site over HTTPS only, with HTTP redirected to HTTPS. HSTS then takes effect.
- Meet the `X-Forwarded-For` requirement (S-4).
- Set `CONTACT_FORM_SECRET`, `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the host's environment settings, never in the repository. See [contact-form.md](contact-form.md#remaining-production-requirements).
- If the site is served under a different host name from the one browsers use (for example behind a reverse proxy that rewrites `Host`), add that origin to `experimental.serverActions.allowedOrigins`. Otherwise the CSRF check rejects contact-form submissions.

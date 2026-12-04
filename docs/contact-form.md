# Contact form: Resend integration

**Status: built and tested locally with a fake mailer. End-to-end delivery has NOT been tested** because no Resend account, API key or verified sending domain is available yet. Until the test in [Go-live checklist](#go-live-checklist) passes, do not assume messages reach info@vineyardttc.co.ke.

## How it works

The contact page at `/contact` reproduces the original Joomla form: Name, Email, Subject, Message, the Privacy Note checkbox and "Send Email". The form posts to a React Server Action, so it works with JavaScript turned off too.

| Step | Where | What happens |
| --- | --- | --- |
| 1 | `components/forms/ContactForm.tsx` | In the browser, the form checks for empty fields and a malformed email address and shows the original Joomla messages. This is a convenience only. |
| 2 | `lib/contact/actions.ts` | The Server Action takes the client IP from `x-forwarded-for` or `x-real-ip` and calls `submitContact`. |
| 3 | `lib/contact/submit.ts` | Runs the checks in order: honeypot, field validation, form token, idempotency key, rate limit, then send. |
| 4 | `lib/contact/mailer.ts` | Sends one plain-text email through Resend. `replyTo` is set to the visitor's address, so the office can answer with "Reply". |

**Success is reported only when Resend accepts the message**, meaning the API returned an id. A missing configuration, a provider error or a network error all show the failure message: "Your message could not be sent. Please try again later, or email us directly at info@vineyardttc.co.ke." The visitor's text is kept in the form so they can retry.

### Validation (server-side, always)

These checks are in `lib/contact/schema.ts`, using Zod.

| Field | Rule | Message (original Joomla wording) |
| --- | --- | --- |
| Name | Required; at most 100 characters; control characters and line breaks removed | "Please fill in this field" |
| Email | Required; valid address; at most 254 characters | "This value is not valid" |
| Subject | Required; at most 200 characters; line breaks removed (no header injection) | "Please fill in this field" |
| Message | Required; at most 5000 characters; line breaks kept | "Please fill in this field" |
| Privacy Note | Must be ticked | "One of the options must be selected" |

When any field fails, the site shows the original alert: "The form cannot be submitted as it's missing required data. Please correct the marked fields and try again."

### Spam protection (no third-party service, no cookies)

1. **Honeypot.** A hidden `website` field. People never fill it in, bots often do. When it is filled, the visitor sees the normal success message but nothing is sent.
2. **Signed form token.** It is issued when the page is rendered and signed with HMAC-SHA256 using `CONTACT_FORM_SECRET`. The token is rejected when:
   - the form was submitted within 3 seconds, which shows the message "Please wait a moment before submitting the form.";
   - the token is older than 24 hours;
   - the signature has been forged.
3. **Rate limit.** At most 5 submissions per IP address per hour (`lib/contact/rate-limit.ts`).

### Duplicate prevention

Each rendering of the form carries a random UUID, the idempotency key. Duplicates are caught in two places:

- **In the app.** A key that has already been sent successfully is acknowledged again and not resent. This covers double clicks and resubmitting the page.
- **At Resend.** The key is passed as Resend's `idempotencyKey` (`contact-form/<uuid>`), and Resend itself refuses to send the same key twice within 24 hours.

After a successful send the form gets a new key, so a genuine second message is still possible.

### Known limitation

The rate limit and the in-app "already delivered" list live in server memory.

- **On a single Node.js server** (`next start`) they are exact.
- **On serverless or multi-instance hosting** they apply per instance only. They are then a first line of defence; the form token, the honeypot and Resend's idempotency still apply.

If abuse becomes a problem there, move both to a shared store such as Redis or Upstash.

## Configuration

All variables are server-only (none starts with `NEXT_PUBLIC_`). Template: [`.env.example`](../.env.example). Put real values in `.env.local` for local use, or in the hosting provider's environment settings. Never commit them.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Resend API key. Use a *Sending access* key, restricted to the sending domain. |
| `RESEND_FROM_EMAIL` | Yes | The sender, on a domain verified in Resend, e.g. `Website <website@your-verified-domain>`. |
| `CONTACT_TO_EMAIL` | No | The recipient. Defaults to `info@vineyardttc.co.ke`. |
| `CONTACT_FORM_SECRET` | Yes in production | 32 or more random characters, used to sign form tokens. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. |

**Missing variables have the following effects:**

- **No `CONTACT_FORM_SECRET` in production:** the server logs `CONTACT_FORM_SECRET must be set` and the form renders without a token, so every submission fails safely with the failure message. Implemented and tested in Stage 4: token verification returns `unconfigured` instead of throwing, and the page no longer crashes during render (it previously raised React error #441 in a production build).
- **No `RESEND_API_KEY` or `RESEND_FROM_EMAIL`:** the server logs `[contact] send failed: Email is not configured…` and the visitor sees the failure message.

## Sender domain: what the domain owner must do

No sender identity has been chosen and none is invented here. Resend only sends from domains that have been verified. The domain owner (or whoever manages the `vineyardttc.co.ke` DNS zone) must do the following.

1. **Add the domain in Resend.** Create a Resend account and go to Domains → Add domain. Using a subdomain is recommended, so it cannot affect the existing mailboxes; the subdomain name is the owner's choice.
2. **Publish the DNS records that Resend displays.** Their exact names and values are generated per account, so copy them from the Resend dashboard. They are typically:

   | Record | Purpose |
   | --- | --- |
   | `TXT resend._domainkey.<domain>` | DKIM public key, which signs the messages |
   | `MX send.<domain>` and `TXT send.<domain>` (`v=spf1 include:amazonses.com ~all`) | Return path and SPF for bounces |
   | `TXT _dmarc.<domain>` (optional but recommended) | DMARC policy, e.g. `v=DMARC1; p=none; rua=mailto:…`, tightened once mail is verified |

   These records are added alongside the existing ones. **Do not change or remove the domain's existing MX records**, because they deliver mail to info@vineyardttc.co.ke today.
3. **Wait until Resend shows the domain as *Verified*.** Then set `RESEND_FROM_EMAIL` to an address on that domain.
4. **Create a sending-only API key** and set it as `RESEND_API_KEY`.

These steps are DNS and production configuration changes. They were deliberately **not** made as part of this migration (owner instruction: do not change DNS or production configuration).

## Go-live checklist

- [ ] The domain shows as verified in Resend (DKIM and SPF passing).
- [ ] `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `CONTACT_FORM_SECRET` are set on the server; `CONTACT_TO_EMAIL` is checked.
- [ ] **End-to-end test:** submit the live form once and confirm all of the following.
  - [ ] The message arrives at info@vineyardttc.co.ke, and not in spam.
  - [ ] "Reply" goes to the visitor's address.
  - [ ] The Resend dashboard shows the message as delivered.
- [ ] Resubmit the same page; no second email arrives.
- [ ] Only after these pass, record the result in `docs/testing-report.md` and report the form as working.

## Tests

`tests/contact.test.ts` uses a fake mailer and covers:

- schema rules and the original messages;
- header-injection stripping;
- the token (valid, too fast, expired, forged, missing);
- the rate limiter;
- honeypot, invalid input, a valid message sent once, a duplicate key not resent, rate limiting, provider failure (never success), and retry after failure.

A browser run against `next start` was also done locally:

- **Validation:** an empty submit and an invalid email each showed the original Joomla messages.
- **Valid submit without Resend configured:** showed the failure message and kept the visitor's text.

No email was sent.

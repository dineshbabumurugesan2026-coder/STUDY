# Security

How the store handles each kind of risk, using the OWASP Top 10 (2021) as the checklist. Every control here uses open-source tools. "Tested" means an automated test in `src/test` proves it.

## Controls

| Risk | What could go wrong | What the store does | Tested |
|---|---|---|---|
| **A01 Broken access control** | Someone reads other people's orders or uses admin functions | Everything is denied unless a rule allows it. Admin endpoints need a logged-in admin session. Order codes are random (50 bits, e.g. `SD-7K2M9QX4TB`), so they can't be guessed or counted through. Tracking also needs the last 4 digits of the phone, and returns no name, phone or address. | yes |
| | Two admins overwrite each other's price edits | Stock and price edits carry a version number; a stale edit is refused. | yes |
| **A02 Cryptographic failures** | Passwords or 2FA secrets leak from a database copy | Passwords are hashed with Argon2id (OWASP's first choice). The two-factor secret is encrypted with AES-256-GCM using a key that lives only in `.env`. IP addresses are stored only as salted hashes. HTTPS everywhere, HSTS for one year, and plain HTTP redirects to HTTPS. Backups are encrypted with age. | yes (2FA secret not stored in clear) |
| **A03 Injection** | SQL injection, script injection (XSS) | All database access uses parameterised queries (JPA/JdbcTemplate). No SQL is built from strings. Inputs are checked against strict patterns (names, Indian mobile numbers, 6-digit pincodes, order codes, slugs). Unknown JSON fields are rejected. The storefront escapes every server value before it goes into the page; the admin page only uses `textContent`. The CSP allows scripts from the site itself only. | yes |
| **A04 Insecure design** | Customer changes the price in the browser; double orders; overselling | Prices are always worked out again on the server from the database, and price fields in the request are refused. Each order needs an idempotency key: a retry returns the first order, and the same key with a different cart is refused. Stock rows are locked in a fixed order, so stock is never oversold (checked under load: 7,346 concurrent orders, stock exact). | yes |
| **A05 Security misconfiguration** | Debug pages, stack traces, default accounts, open admin ports | No stack traces or SQL in error messages. The whitelabel error page is off. Spring's default in-memory user is removed. Actuator is on a separate port that is never published, only `health` is enabled, and Caddy returns 404 for `/actuator`. The database has no public port. Containers run as a non-root user with a read-only filesystem, all Linux capabilities dropped, and `no-new-privileges`. Headers: CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP. | yes (headers, deny-by-default); container settings checked by hand |
| **A06 Vulnerable components** | A library gets a known CVE | Dependabot opens update PRs weekly (Maven, Docker, Actions). CI runs Trivy on every push and weekly; it fails the build on HIGH/CRITICAL issues with a fix available. CodeQL scans Java and JavaScript. | CI |
| **A07 Identification and authentication failures** | Password guessing, session theft | Five wrong tries lock the account for 15 minutes. On top of that, logins are limited to 5 per IP per 15 minutes. Unknown usernames get the same answer in about the same time, so usernames can't be probed. Optional TOTP two-factor login; each code works only once. Passwords need 14+ characters and must not contain the username. The session id changes at login. Session cookie: `__Host-` prefix, `HttpOnly`, `Secure`, `SameSite=Strict`, 30-minute idle timeout. CSRF token required on every admin write. | yes |
| **A08 Software and data integrity failures** | Tampered builds or migrations | The database schema is managed only by versioned Flyway migrations, and Hibernate only validates it. Docker images are built from the repository in CI. | partly |
| **A09 Logging and monitoring failures** | An attack goes unnoticed | Every login (good, bad, locked), logout, 2FA change, password change, order status change and price or stock edit goes into `audit_log`, which the owner can see on the admin page. Application logs are structured JSON with no phone numbers or addresses. Caddy keeps a rotated access log. | yes (audit rows) |
| **A10 Server-side request forgery** | The server is tricked into calling other hosts | The app makes no outbound requests at all. | n/a |

## Abuse and bots

- Per-IP limits (token bucket, in memory):
  - 120 API calls a minute in general
  - 10 orders per 10 minutes
  - 5 enquiries per 10 minutes
  - 20 order lookups per 10 minutes
  - 5 admin logins per 15 minutes
- Over the limit, the API answers `429 Too Many Requests` with a `Retry-After` header. *Tested.*
- The client IP comes from `X-Forwarded-For` only when the request came through the trusted proxy (Caddy on the private Docker network), so it can't be faked. *Tested with a second IP.*
- Hidden "honeypot" fields on the order and enquiry forms: a form that fills them in is refused. *Tested.*
- Request bodies over 32 KB, chunked bodies and non-JSON bodies are refused before parsing. Caddy also caps API bodies at 64 KB and sets read timeouts against slow-client attacks.

## Personal data (DPDP Act 2023)

- Only what is needed to deliver is collected: name, phone, address, pincode. No accounts, passwords or payment data from customers.
- A nightly job blanks name, phone, address and notes on orders older than 3 years (kept that long for GST records; set with `ORDER_RETENTION_DAYS`). Enquiries are blanked after 1 year. Audit rows are removed after 2 years.
- Raw IP addresses are never stored.

## Not done yet (recommended next)

1. **Online payments.** Orders are paid by UPI, bank transfer or COD and confirmed by phone. When you add Razorpay or Cashfree, mark an order paid only from their signed webhook (check the HMAC signature on the server), never from the browser.
2. **Cloudflare free plan** in front of Caddy, for DDoS protection and edge caching. It's free, but not open source.
3. **Pin image digests** (`postgres:16-alpine@sha256:...`) and GitHub Actions to commit SHAs. Dependabot keeps the pins updated.
4. **Off-site backups**: `backup.sh` encrypts backups, but you still have to copy them off the server (rclone) and test a restore.
5. **Privacy notice** on the storefront saying what is collected and for how long.
6. **Run OWASP ZAP** (open source) against a staging copy before going live.

## Reporting a problem

Message the owner on WhatsApp, or email the address on the site. Please don't test against the live shop.

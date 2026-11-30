# Sri Deepam store: backend

The API behind the kuthuvilakku storefront and its admin page. It stores orders and wholesale enquiries, prices every cart on the server, keeps stock, and gives the owner an admin page with two-factor login.

Java 21, Spring Boot 3.5, PostgreSQL 16, Caddy. Everything is open source and free to run. The only bill is one small server.

```
 browser ──HTTPS──▶ Caddy ──▶ /            static storefront (index.html, app.js, admin/)
                     │  (free Let's Encrypt certificate, security headers)
                     └──▶ /api/*  ──▶ Spring Boot app ──▶ PostgreSQL
                                     (private network; no public ports)
```

## What it does

| Endpoint | Who | What |
|---|---|---|
| `GET /api/v1/products` | anyone | Catalogue with live prices. Says in stock / not in stock, never the exact count. Cached 60 s in the browser and 5 min in the app. |
| `POST /api/v1/orders/preview` | anyone | Prices a cart. The storefront never decides a price. |
| `POST /api/v1/orders` | anyone | Places an order. Needs an `Idempotency-Key` header (a UUID), so a double tap or a retry never makes two orders. Takes what is in stock; the rest is marked "to make". |
| `GET /api/v1/orders/track?code=&phoneLast4=` | customer | Status of one order. Needs the order code and the last 4 digits of the phone used. No name, phone or address in the answer. |
| `POST /api/v1/enquiries` | anyone | Wholesale enquiry. |
| `GET /api/v1/admin/csrf`, `POST/DELETE /api/v1/admin/session` | owner | Log in, log out. |
| `/api/v1/admin/orders`, `/enquiries`, `/sizes`, `/audit`, `/totp/*`, `/password` | owner | Orders and status changes, enquiries, stock and prices, two-factor setup, password change, activity log. |

Order status moves only forward: `NEW → CONFIRMED → PAID → DISPATCHED → DELIVERED`. An order can be cancelled until it is dispatched, and cancelling puts its stock back.

Money is stored in paise (whole numbers), so totals never have rounding errors. Discount slabs (10+ pieces 15%, 50+ pieces 25%) live in the `pricing_slab` table.

## Will it handle 10,000 users an hour?

Yes, with a lot of room to spare. 10,000 visitors an hour is about 3 a second. If each one makes around 10 API calls, that is about 30 requests a second at the busiest moment.

Measured on a 4-vCPU machine, with the app and PostgreSQL on the same box, 50 clients at once for 60 seconds. The mix was 70% catalogue reads, 25% cart pricing and 5% real orders written to the database:

| | Result |
|---|---|
| Requests | 147,910 in 60 s, **2,464 per second**, 0 errors |
| Catalogue read | p50 10 ms, p95 35 ms |
| Cart pricing | p50 26 ms, p95 86 ms |
| Order placed (row locks, stock update, insert) | p50 35 ms, p95 128 ms |
| Orders written | 7,346, with no overselling: stock taken matched stock available exactly |
| App memory | about 540 MB |

That is about 80 times the expected peak. The test script is `deploy/loadtest.py`.

What keeps it fast and cheap:
- The catalogue is read from memory (Caffeine cache), not the database, and browsers keep it for 60 s.
- Static files (HTML, JS, CSS) are served by Caddy and never touch Java.
- Java 21 virtual threads, a 10-connection database pool, and indexes on every list the admin page reads.
- Stock rows are locked in id order and nothing else is locked, so busy days do not cause deadlocks. An earlier version also locked the parent product row and deadlocked under load; the load test caught it.

If you ever outgrow one server (more than about 50 times the current traffic): put Cloudflare's free plan in front for caching and DDoS protection, then move PostgreSQL to its own server. Only after that would you need a second app server; the per-IP limits would then move to Redis.

## Cost

| Item | Monthly cost |
|---|---|
| One VPS, 2 vCPU / 4 GB RAM / 40 GB disk (Hetzner, DigitalOcean, Contabo, Linode, or an Indian provider) | roughly ₹400 to ₹1,200. Check current prices; they change. Oracle Cloud's free tier can also run it. |
| Domain name (.in or .com) | about ₹70 to ₹100 a month (₹800 to ₹1,200 a year) |
| HTTPS certificate | free (Let's Encrypt, renewed automatically by Caddy) |
| Software (Java, Spring, PostgreSQL, Caddy, Docker) | free, open source |
| Off-site backups (Backblaze B2 or Google Drive via rclone) | a few rupees for a few GB |
| CI and security scans (GitHub Actions, Trivy, CodeQL, Dependabot) | free for public repositories |

## Run it on a server

1. Get a VPS with Ubuntu 24.04. Point your domain's A record at its IP address.
2. Lock the server down:
   ```bash
   # log in with an SSH key, then:
   sudo apt update && sudo apt install -y docker.io docker-compose-v2 ufw fail2ban unattended-upgrades age
   sudo ufw default deny incoming && sudo ufw allow 22/tcp && sudo ufw allow 80/tcp && sudo ufw allow 443 && sudo ufw enable
   # in /etc/ssh/sshd_config: PasswordAuthentication no, PermitRootLogin no; then: sudo systemctl restart ssh
   ```
3. Get the code and fill in the secrets:
   ```bash
   git clone <this repo> /opt/srideepam-src && cd /opt/srideepam-src/kuthuvilakku/deploy
   cp .env.example .env && chmod 600 .env
   nano .env      # SITE_DOMAIN, DB_PASSWORD, APP_DATA_KEY, APP_IP_PEPPER, ADMIN_INITIAL_PASSWORD
   ```
   Make the secrets with `openssl rand -base64 24` (database password), `openssl rand -base64 32` (data key) and `openssl rand -hex 32` (pepper). Keep a copy of `APP_DATA_KEY` somewhere safe. Without it, two-factor login has to be set up again.
4. Start everything: `docker compose up -d --build`. Caddy gets the HTTPS certificate by itself within a minute.
5. Open `https://your-domain/admin/`. Log in as `owner` with the initial password. Then:
   - Security → set up two-factor login with Google Authenticator, Aegis or 2FAS.
   - Change the password.
   - Delete the `ADMIN_INITIAL_PASSWORD` line from `.env` and run `docker compose up -d`.
6. Set up nightly backups: make an age key with `age-keygen -o ~/backup-key.txt` and keep that file off the server. Put its public key in `AGE_RECIPIENT`, then add the cron line from `deploy/backup.sh`. Test a restore once.
7. Optional: in `Caddyfile`, allow `/admin` only from your shop's IP address.

Updating: `git pull && docker compose up -d --build`. Database changes run by themselves (Flyway).

## Run it on your computer

```bash
# PostgreSQL 16 running locally, then:
createuser -P sd_app            # password: devpass
createdb -O sd_app srideepam && createdb -O sd_app srideepam_test
cd kuthuvilakku/backend
mvn verify                      # 23 tests: unit tests + integration tests on a real database
COOKIE_SECURE=false ADMIN_USERNAME=owner ADMIN_INITIAL_PASSWORD="choose a long passphrase" mvn spring-boot:run
```

The API is on `http://localhost:8080`. To try the storefront against it, serve the `kuthuvilakku/` folder from the same origin, or set `window.SD_API_BASE = "http://localhost:8080/api/v1"` before `app.js` loads and add your page's origin to `CORS_ORIGINS`.

## Code map

```
src/main/java/com/srideepam/store/
  catalog/   products, sizes, pricing slabs, PricingService (the only place prices are calculated)
  order/     orders, idempotency, stock reservation, status changes, tracking
  enquiry/   wholesale enquiries
  admin/     login, lockout, two-factor (TOTP), password change, first-admin bootstrap
  audit/     append-only activity log
  security/  rate limiter, request size filter, TOTP, AES-GCM for secrets at rest
  privacy/   nightly job that anonymises old personal data
  config/    Spring Security, CORS, headers
src/main/resources/db/migration/   schema (V1) and starting catalogue (V2)
```

See [SECURITY.md](SECURITY.md) for how each risk is handled.

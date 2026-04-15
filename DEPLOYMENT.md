# Deploying Whilber-AI (Next.js + Prisma SQLite)

This guide assumes a **VPS** with **Plesk** (or plain Nginx/Apache) and a **.com** (or any) domain. SSL is handled by **Let’s Encrypt** inside Plesk unless you terminate TLS elsewhere.

---

## 1. Security checklist (already in code)

- **Admin APIs** (`/api/admin/*` except login/logout) require a valid **httpOnly** session cookie (JWT). Anonymous users cannot read the dashboard or change blog/SEO/blocks.
- **Admin panel** (`/admin`, `/admin/blog`, …) redirects to `/admin/login` without a valid session.
- **Contact form**: honeypot field, rate limit, optional IP block list.
- **Analytics** and **search** APIs: light **rate limits** (in-memory; restart clears counters — use a reverse proxy for stricter limits if needed).
- **Headers** (via `next.config.ts`): `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`. **HSTS** is added only when `NEXT_PUBLIC_SITE_URL` starts with `https://`.
- **Production**: set strong **`ADMIN_PASSWORD`**, **`ADMIN_JWT_SECRET`** (≥32 random characters), and run **`npm run db:seed`** once so the DB hash matches the password.

---

## 2. SEO

- **`NEXT_PUBLIC_SITE_URL`** must be the canonical site URL (e.g. `https://www.example.com`) — used for `metadataBase`, Open Graph, **sitemap**, and **robots.txt**.
- **`robots.txt`** allows crawling of public pages and **disallows `/admin`**.
- **Staging:** set **`NEXT_PUBLIC_NOINDEX=true`** so the site is `noindex` and robots disallow all (omit on production).
- **RSS:** **`/rss.xml`** lists blog posts (disabled when `NEXT_PUBLIC_NOINDEX` is set).
- **Web app manifest:** served at **`/manifest.webmanifest`** (install / PWA hints).
- After changing the domain, rebuild or redeploy so metadata and sitemap pick up the new URL.

---

## 3. Logs, errors, and monitoring

- **Application**: run under **PM2** (see `ecosystem.config.cjs`) or another supervisor; logs go to `logs/pm2-*.log` (create `mkdir logs` first).
- **Plesk**: use domain logs + “Node.js” / proxy error logs if applicable.
- **SQLite**: if the DB is missing or `DATABASE_URL` is wrong, contact and analytics degrade gracefully; admin/blog need the DB.

---

## 4. Speed

- Next **image** optimization (AVIF/WebP) is enabled in `next.config.ts`.
- **`compress: true`** is on.
- **Font**: Vazirmatn uses `display: "swap"`.
- For higher traffic, enable **HTTP caching** at the reverse proxy for `/_next/static/*` (long TTL).

---

## 5. SSL (HTTPS)

1. In **Plesk**: attach the domain → **SSL/TLS** → **Let’s Encrypt** → install and enable **“Redirect from HTTP to HTTPS”**.
2. Set **`NEXT_PUBLIC_SITE_URL=https://www.yourdomain.com`** (exact host you want canonical — see DNS section below).
3. Rebuild/restart the app so HSTS is emitted only over HTTPS (see `next.config.ts`).

---

## 5a. Cloudflare + IIS on Windows (domain-connected server)

### SSL and browser trust

1. Pick **one canonical host**: `https://whilber-ai.com` **or** `https://www.whilber-ai.com` — use it in **Search Console**, redirects, and env.
2. Set **`NEXT_PUBLIC_SITE_URL`** in `.env` to that exact URL (`https://…`, no trailing slash). Then **`npm run build`** and **`pm2 restart whilber-ai`** (or your process manager).
3. **Cloudflare** → SSL/TLS: prefer **Full (strict)** when IIS has a **valid certificate** matching the origin hostname (Let’s Encrypt on the server, Plesk, or a **Cloudflare Origin Certificate** installed in IIS). **Flexible** encrypts only browser→Cloudflare; avoid long-term if you want strict origin security.
4. **Cloudflare** → SSL/TLS → Edge Certificates: **Always Use HTTPS** = On.
5. **IIS**: site bindings for **443** with a certificate SAN matching what users type; add **80** if needed. Redirect the **non-canonical** hostname to the canonical one (**Cloudflare Redirect Rules** or IIS URL Rewrite) so Google does not index duplicates.
6. **HSTS**: the app sends HSTS when `NEXT_PUBLIC_SITE_URL` is `https://`. Enable **HSTS** at Cloudflare only after HTTPS is stable everywhere (avoid conflicting policies during rollout).

### Forward client IP to Node (rate limits / analytics)

- Cloudflare sets **`CF-Connecting-IP`**. The app reads it first in **`getClientIp`** ([`src/lib/rate-limit.ts`](src/lib/rate-limit.ts)), then **`X-Forwarded-For`**, then **`X-Real-IP`**.
- Configure **IIS ARR / URL Rewrite** so requests to Node **preserve** incoming **`CF-Connecting-IP`**, **`X-Forwarded-For`**, and **`X-Forwarded-Proto`** (do not strip `CF-Connecting-IP`).
- **Hardening**: restrict origin **80/443** to [Cloudflare IP ranges](https://www.cloudflare.com/ips/) (and admin IPs) in **Windows Firewall** / provider firewall so clients cannot bypass Cloudflare and spoof headers.

### Search indexing (operator checklist)

1. Production: **never** set **`NEXT_PUBLIC_NOINDEX=true`** (removes `noindex` and allows `robots.txt` to allow crawling).
2. **Google Search Console**: add a property for the **canonical** URL → verify (DNS TXT or HTML) → **Sitemaps** → submit `https://<canonical>/sitemap.xml`.
3. **Bing Webmaster Tools**: verify the site and submit the same sitemap (or import from Google).
4. In Cloudflare, confirm no **Worker** or legacy rule overrides **`/robots.txt`**.

### Cloudflare performance

- Turn on **Brotli**, **HTTP/2**, **HTTP/3** (smoke-test the site after HTTP/3).
- **Cache Rules**: long cache TTL for `/_next/static/*`; use default or **bypass** for HTML unless you rely on a known CDN + Next caching story.
- **Auto Minify**: optional — if anything looks wrong, disable and rely on Next’s output.

### Windows firewall

- Allow **80** and **443** from the internet to IIS.
- Keep **3001** (Node) **not** publicly reachable if IIS reverse-proxies to `127.0.0.1:3001` only.

**Quick HTTPS smoke test (PowerShell):**

```powershell
.\scripts\Verify-ProductionHttps.ps1 -BaseUrl "https://whilber-ai.com"
```

After HTTPS is trusted in the browser, run **Lighthouse** (Chrome DevTools → Lighthouse → Mobile) on the canonical URL for Core Web Vitals; CLI Lighthouse on the server may fail with certificate interstitials until SSL is fixed.

---

## 6. Backups

- **Database**: SQLite file path comes from **`DATABASE_URL`** in `.env`.
- **Windows**: schedule `powershell -File scripts\backup-sqlite.ps1` (edit `-BackupRoot` if needed).
- **Linux**: `chmod +x scripts/backup-sqlite.sh`, cron example in the script header. Set `BACKUP_ROOT` if you want a non-default folder.
- Also back up **`.env`** (securely) and the whole **`public/`** tree if you add uploads there later.

---

## 7. Changing code or content after go-live

| What to change | How |
|----------------|-----|
| **Blog / SEO DB fields / leads** | Log in to **`/admin`** (after seed + env). |
| **Marketing copy, pages, components** | Edit files → `git pull` on server → `npm ci` (or `npm install`) → `npm run build` → restart PM2. |
| **Env / secrets** | Edit `.env` on server → **restart** the Node process (env is read at startup). |

---

## 8. Typical Plesk + Node deployment

1. Upload or clone the project to e.g. `/var/www/whilber-ai` (path is your choice).
2. **Node.js 20+** on the server. For **`npm run build`** on the server you need devDependencies (e.g. Tailwind/PostCSS). If your global npm config sets **`omit=dev`**, run **`npm ci --include=dev`** (or `npm install`) before building. To install runtime-only deps without building on that machine, use `npm ci --omit=dev` on a pre-built artifact workflow instead.
3. Copy **`.env.production.example`** to **`.env`** and fill all values; **`NEXT_PUBLIC_SITE_URL`** must match public HTTPS URL.
4. `npx prisma generate && npx prisma db push` (first time) then `npm run db:seed` (sets admin user + demo data).
5. `npm run build`.
6. **Reverse proxy**: map `https://yourdomain` → `http://127.0.0.1:3000` (or the port in `ecosystem.config.cjs`). In Plesk “Node.js” UI or **Apache/Nginx proxy** to the port where `next start` listens.
7. Start: `pm2 start ecosystem.config.cjs` (from project root; create `logs/` first) or Plesk’s Node startup command: `npm run start` (default port 3000 — align proxy).

**Trusted proxy**: the app reads **`CF-Connecting-IP`** (Cloudflare), then **`X-Forwarded-For`**, then **`X-Real-IP`** for contact rate limiting and analytics. Your proxy should forward those headers from the edge.

---

## 9. Option B — You only change **nameservers** (DNS lives in Plesk on the VPS)

Use this when your registrar only lets you set **custom nameservers** and you want **Plesk on the Windows VPS** to hold the DNS zone for **whilber-ai.com** (and **www**, mail, etc.).

> **This file cannot change your registrar or Plesk for you** — follow the steps below on your side.

### 9.1 Before you touch the registrar — get the correct nameserver hostnames

Your **VPS / Plesk provider** must tell you which nameservers to use. It is almost always **one of these patterns**:

**Pattern A — Provider’s shared nameservers (simplest)**  
Examples (illustrative only): `ns1.provider.com`, `ns2.provider.com`.  
- Found in: welcome email, client area, ticket reply, or knowledge base.  
- You **do not** invent these in Plesk; you copy exactly what they give you.

**Pattern B — Nameservers on your own domain** (e.g. `ns1.whilber-ai.com`, `ns2.whilber-ai.com`)  
- Requires **glue records** at the registrar: register those hostnames and point them to **`135.181.245.19`** (your VPS IP — use the IP from your panel if different).  
- Then set the domain’s nameservers to `ns1.whilber-ai.com` / `ns2.whilber-ai.com`.  
- Plesk must be configured as authoritative DNS for the domain (see 9.4).

If you are unsure, open a ticket: *“What nameservers should I set for a domain using Plesk DNS on my VPS?”*

### 9.2 Log into the Windows VPS and Plesk

1. **Remote Desktop** to the server (example: `135.181.245.19:1214` if that is your RDP port — confirm with provider).
2. Open a browser and try **Plesk**: typically **`https://135.181.245.19:8443`** (HTTPS).  
   - If it fails, check the provider doc for the correct **Plesk URL/port**.

### 9.3 Add the domain in Plesk (creates the DNS zone on the server)

1. **Websites & Domains** → **Add Domain** (or **Add Subscription**, depending on license).
2. **Domain name:** `whilber-ai.com`
3. Turn **on** options such as:
   - **Web hosting** (or equivalent),
   - **Mail** (if you want **info@whilber-ai.com** on this server),
   - **DNS** / **Use this server as DNS** (wording varies — you want the zone hosted here).
4. For **www**: enable **www** as an alias of the site, or add **`www`** as a separate **A** record in the DNS zone (same IP as `@`) — see 9.5.

### 9.4 At the registrar — change nameservers only

1. Log into where you bought **whilber-ai.com**.
2. Find **DNS** / **Nameservers** → **Custom nameservers** / **Use custom DNS**.
3. Enter exactly the hostnames from **9.1** (e.g. `ns1....` and `ns2....`). Save.
4. Wait for propagation — often **15 minutes–a few hours**, sometimes up to **48 hours**.

**Check from your PC (CMD):**

```cmd
nslookup -type=NS whilber-ai.com
```

You should see the nameservers you entered. When they resolve globally, continue.

### 9.5 Complete the DNS zone in Plesk (after the domain is added)

Open **Websites & Domains** → **whilber-ai.com** → **DNS Settings** (or **DNS**).

Verify or add (values use **your VPS public IPv4**; example **`135.181.245.19`**):

| Record | Host / name | Points to / value | Notes |
|--------|-------------|---------------------|--------|
| **A** | `@` | `135.181.245.19` | Apex **whilber-ai.com** |
| **A** | `www` | `135.181.245.19` | **www.whilber-ai.com** |
| **A** | `mail` | `135.181.245.19` | If you use Plesk mail |
| **MX** | `@` | `mail.whilber-ai.com.` (priority **10**) | Mail delivery; trailing dot optional in some UIs |

Add **IPv6 (AAAA)** only if your provider gave you a stable public IPv6 and you know Plesk/your network use it.

**SPF (TXT on `@`)** — typical if mail sends from this server (exact string may be suggested by Plesk):

```txt
v=spf1 a mx ip4:135.181.245.19 ~all
```

**DKIM**: enable in Plesk **Mail** settings and add the **TXT** records Plesk shows (often under `default._domainkey` or similar).

### 9.6 SSL (Let’s Encrypt) in Plesk

1. **Websites & Domains** → **whilber-ai.com** → **SSL/TLS Certificates**.
2. **Let’s Encrypt** → include **`whilber-ai.com`** and **`www.whilber-ai.com`**.
3. Issue/install. Enable **Redirect from HTTP to HTTPS** for the site.

**Requirement:** **A** records for `@` and `www` must already point to this server worldwide, or validation fails.

### 9.7 Connect the **website** to this Next.js app (Node)

1. Deploy the project on the VPS (folder of your choice), **`npm run build`**, run **`next start`** on a port (e.g. **3000**) via **PM2** (`ecosystem.config.cjs`) or Plesk **Node.js** UI.
2. In Plesk, configure the **domain** to **proxy** to `http://127.0.0.1:3000` (Apache/Nginx reverse proxy or Plesk “Proxy mode” / Node integration — depends on your Plesk version).
3. Pick **one canonical host**:
   - If you want **`https://www.whilber-ai.com`**: set **hosting default** + redirect **apex → www**, or the reverse if you prefer bare domain.

### 9.8 Application environment on the server

In the app **`.env`** on the VPS:

```env
NEXT_PUBLIC_SITE_URL=https://whilber-ai.com
```

(Use **`https://whilber-ai.com`** instead if that is your canonical URL.) Then **`npm run build`** again and **restart** the Node process.

### 9.9 Mailboxes (e.g. **info@whilber-ai.com**)

1. **Mail** → **Create Email Address** → `info` @ `whilber-ai.com`.
2. Ensure **MX** (and SPF/DKIM) match **9.5**. Use Plesk’s **webmail** or configure **SMTP** in the site **`.env`** if the contact form should send through this server.

### 9.10 Windows Firewall + provider firewall

Allow inbound on the VPS: **80**, **443**, **8443** (Plesk), and your **RDP** port (e.g. **1214**). Repeat in the **provider’s control panel** if they have an extra firewall.

---

## 10. Option A (reference) — DNS at registrar

If you prefer **not** to use custom nameservers: keep registrar DNS and add **A** records for `@` and `www` to the VPS IP (see older notes in conversations / support). You do **not** need Plesk to be the nameserver host.

---

## 11. Smoke test after deploy

- Open homepage over **HTTPS**; check **no mixed content** warnings.
- **`/robots.txt`**, **`/sitemap.xml`**, **`/rss.xml`**, **`/manifest.webmanifest`** load and show the production domain where applicable.
- **Contact form** submits (and SMTP receives mail if configured).
- **`/admin/login`** works; dashboard loads; **blog save** works.
- Run **`scripts/backup-*`** once manually and confirm a `.sqlite` file appears.

---

## 12. Quick checklist for **whilber-ai.com** (Option B)

1. Obtain **nameserver hostnames** from VPS provider (9.1).  
2. **Add domain** in Plesk (9.3).  
3. Set those nameservers at **registrar** (9.4).  
4. Wait for **NS propagation**; fix **A/MX/TXT** in Plesk **DNS** (9.5).  
5. **Let’s Encrypt** in Plesk (9.6).  
6. **Reverse proxy** to Node (9.7) + **`NEXT_PUBLIC_SITE_URL`** (9.8).  
7. **Mailbox** `info@` + SPF/DKIM (9.9).  
8. **Firewall** (9.10).

---

## 13. Automated checks and saved reports (Windows)

From the repo root (PowerShell):

```powershell
npm run check:deploy:full
```

Runs **`prisma generate` + `next build`** (via `npm run build`), **`npm run lint`**, and writes a timestamped report to **`logs/reports/deployment-check-YYYYMMDD-HHmmss.txt`** (gitignored).

Quick re-check without rebuilding:

```powershell
npm run check:deploy
```

If Next.js is already running (e.g. port **3001**), include HTTP probe:

```powershell
.\scripts\Run-DeploymentChecks.ps1 -HttpPort 3001
```

**VPS — start Next behind IIS (3001):**

```powershell
.\scripts\Start-NextProduction-IIS.ps1
```

**PM2 on Windows** (after `npm run build`): `pm2 start ecosystem.config.cjs` (port **3001** in file).

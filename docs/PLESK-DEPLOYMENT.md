# Deploying this Next.js site on Plesk (Windows Server)

## Prerequisites

- Node.js **20 LTS** or **22** installed on the VPS (Plesk Node.js extension or manual install).
- Application runs as a **long-lived process** (e.g. `node server.js` after `next build`) behind IIS/nginx reverse proxy, or use Plesk’s “Node.js” UI if available.

## Database (SQLite + Prisma)

1. Set `DATABASE_URL` in `.env` (see `.env.example`), e.g. `file:./prisma/prod.db`.
2. Run: `npx prisma db push` then `npm run db:seed` (creates admin hash + sample blog rows).
3. Default admin user/password come from `ADMIN_USERNAME` / `ADMIN_PASSWORD` at seed time. Change them and re-seed, or update `SiteSetting` keys in the DB.
4. The admin UI is at `/admin` (analytics, leads, blog, SEO notes). Protect with strong `ADMIN_JWT_SECRET` in production.

## Build steps (on server or CI)

1. Upload the project or clone the repository into a directory outside the public HTTP root (recommended).
2. Copy `.env.example` to `.env` and set:
   - `NEXT_PUBLIC_SITE_URL` — your canonical `https://www.example.com` (no trailing slash).
   - `DATABASE_URL`, `ADMIN_*`, `ADMIN_JWT_SECRET`.
   - SMTP variables for the contact form.
3. Install dependencies: `npm ci` or `npm install`.
4. Run `npx prisma db push` and `npm run db:seed` (first deploy).
5. Build: `npm run build`.
6. Start: `npm run start` (default port **3000** — change with `PORT` env if needed).

## Plesk checklist

- **SSL**: Enable Let’s Encrypt (or your certificate) for the domain; force HTTPS redirect.
- **Reverse proxy**: Map the public domain to `http://127.0.0.1:3000` (or your app port). Preserve `Host` and `X-Forwarded-Proto` headers so Next.js generates correct absolute URLs if you use SSR features.
- **Firewall**: Allow local proxy only; do not expose port 3000 publicly if the proxy terminates TLS.
- **Process manager**: Use Plesk’s Node.js app manager, **PM2**, or Windows Service so the app restarts after reboot.
- **Staging**: Use a subdomain with `NEXT_PUBLIC_SITE_URL` pointing to staging; add `noindex` via env if you add that flag in `layout` metadata later.

## After go-live

- Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.
- Send a test message from the contact form and confirm email delivery.

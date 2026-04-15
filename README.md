# Whilber-AI

Persian (RTL) corporate site for AI / ML / data: Next.js 15, services and solutions catalogs, blog, projects, contact API (Zod, rate limits, optional SMTP), and an admin area (JWT) with SQLite for leads and analytics.

## Quick start

```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
```

App: [http://localhost:3000](http://localhost:3000). Admin: `/admin/login` — default credentials come from `.env.example` and `prisma/seed.ts` after seeding.

## Security

Do not commit `.env` or production database files. Copy `.env.example` to `.env` locally. See [SECURITY.md](SECURITY.md).

## Documentation

| Doc | Purpose |
|-----|---------|
| [docs/STACK.md](docs/STACK.md) | Hosting stack (Next on Plesk Node) |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Production, SSL, PM2, backups, DNS |
| [.env.example](.env.example) | Environment variables template |

## Publishing to GitHub

See [GITHUB_PUBLISH.md](GITHUB_PUBLISH.md).

## What is in the tree

Marketing pages (home, about, contact, services, solutions, blog, projects, search), JSON-LD and RSS, IndexNow hooks, deployment scripts under `scripts/`, and Prisma schema plus seed.

## Scripts

- `npm run build` — Prisma generate + production build  
- `npm run start` — production server  
- `npm run db:seed` — admin user + blog seed  
- `scripts/backup-sqlite.ps1` / `scripts/backup-sqlite.sh` — SQLite backups  

## License

Private / all rights reserved unless stated otherwise by the owner.

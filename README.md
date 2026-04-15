# Whilber-AI

Persian (**RTL**) marketing and product site for an **AI / ML / data** consultancy: large structured **services** and **solutions** catalogs, **case studies**, **blog**, lead capture, and an **admin** console. The public copy is tuned for organizations adopting **LLMs**, **classical ML**, **computer vision**, **speech**, **data platforms**, and **MLOps**—from discovery to measurable production outcomes.

Stack: **Next.js 15** (App Router), **React 19**, **TypeScript**, **Tailwind CSS 4**, **Prisma** + SQLite (leads / analytics), **Zod** APIs, **JWT** admin auth, SEO (JSON-LD, sitemap, RSS), optional **SMTP** for contact mail.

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

## Machine learning and AI surface area

- **Home and positioning** — Farsi hero and metadata centered on *هوش مصنوعی، یادگیری ماشین، علوم داده* (see `src/app/(marketing)/page.tsx`).
- **Services catalog** — Dozens of dedicated service routes under `src/app/(marketing)/services/` with long-form content in `src/content/services/` (topics include LLM applications, retrieval, fine-tuning, vision, speech, forecasting, recommender systems, feature stores, experiment tracking, deployment, monitoring, governance, and more).
- **Industry solutions** — Vertical solution pages under `src/app/(marketing)/solutions/` fed from `src/content/solutions.ts`.
- **Evidence** — Project case studies (`src/app/(marketing)/projects/`, `src/content/projects.ts`) and blog (`src/app/(marketing)/blog/`, Prisma-backed posts in admin).
- **Ops** — Deployment and IIS/Plesk notes for running the same stack in production (`DEPLOYMENT.md`, `docs/`).

This repository is the **website and content system**, not a training codebase: it showcases ML/AI offerings, captures leads, and supports editorial workflows.

## Scripts

- `npm run build` — Prisma generate + production build  
- `npm run start` — production server  
- `npm run db:seed` — admin user + blog seed  
- `scripts/backup-sqlite.ps1` / `scripts/backup-sqlite.sh` — SQLite backups  

## License

Private / all rights reserved unless stated otherwise by the owner.

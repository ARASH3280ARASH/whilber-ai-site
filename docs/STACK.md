# Stack decision — Plesk / VPS

**Chosen:** **Next.js 15** (App Router) + **TypeScript** + **Tailwind CSS** + **Prisma (SQLite)** on **Node.js**, deployed behind **Plesk** (reverse proxy + SSL).

**Not used:** PHP / Laravel on this repo. If Node hosting is unavailable on a given Plesk plan, you would need a separate PHP codebase; this project is optimized for the Node path only.

**Rationale (from roadmap):** SSG/SSR for SEO, single codebase for UI + API routes (contact, admin, analytics, search), and straightforward Plesk deployment with `next build` + `next start` or PM2 (`ecosystem.config.cjs`).

See also `DEPLOYMENT.md` and `.env.example`.

import { getSiteUrl } from "@/lib/site";
import { prisma } from "@/lib/prisma";
import { isIndexNowConfigured } from "@/lib/indexnow-config";
import { logIndexNow, postIndexNowUrlList } from "@/lib/indexnow-client";
import {
  fingerprintBlogIndex,
  fingerprintBlogPostFromPublic,
  fingerprintBlogPostFromRow,
  fingerprintHomePage,
  fingerprintServiceDetail,
  fingerprintServicesHub,
} from "@/lib/indexnow-fingerprints";
import { allServices } from "@/content/services";
import { getAllBlogPosts } from "@/lib/blog-data";

const CHUNK = 200;

export type UrlSubmission = { url: string; fingerprint: string };

function toCanonical(path: string): string {
  const base = getSiteUrl();
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

/**
 * Filter out URLs whose fingerprint matches the last successful submission (unless force).
 */
async function filterUnchanged(entries: UrlSubmission[], force: boolean): Promise<UrlSubmission[]> {
  if (force) return entries;
  const out: UrlSubmission[] = [];
  for (const e of entries) {
    try {
      const row = await prisma.indexNowUrlState.findUnique({ where: { url: e.url } });
      if (row?.fingerprint === e.fingerprint) continue;
    } catch {
      /* DB down — still try submit */
    }
    out.push(e);
  }
  return out;
}

async function persistSuccess(entries: UrlSubmission[]) {
  const now = new Date();
  for (const e of entries) {
    try {
      await prisma.indexNowUrlState.upsert({
        where: { url: e.url },
        create: { url: e.url, fingerprint: e.fingerprint, lastSuccessAt: now },
        update: { fingerprint: e.fingerprint, lastSuccessAt: now },
      });
    } catch {
      logIndexNow("warn", "persist_state_failed", { url: e.url });
    }
  }
}

async function submitChunks(entries: UrlSubmission[]): Promise<{ ok: boolean; submitted: number }> {
  if (entries.length === 0) return { ok: true, submitted: 0 };
  let allOk = true;
  let submitted = 0;
  for (let i = 0; i < entries.length; i += CHUNK) {
    const slice = entries.slice(i, i + CHUNK);
    const urls = slice.map((s) => s.url);
    const result = await postIndexNowUrlList(urls);
    if (result.ok) {
      await persistSuccess(slice);
      submitted += slice.length;
    } else {
      allOk = false;
      logIndexNow("error", "chunk_failed", {
        chunkSize: slice.length,
        status: result.status,
        attempt: result.attempt,
      });
    }
  }
  return { ok: allOk, submitted };
}

/**
 * Submit URLs to IndexNow with deduplication. Returns counts (no secrets).
 */
export async function submitIndexNowEntries(
  entries: UrlSubmission[],
  options: { force?: boolean } = {},
): Promise<{ ok: boolean; submitted: number; skipped: number; total: number }> {
  const force = options.force === true;
  const total = entries.length;
  if (!isIndexNowConfigured()) {
    logIndexNow("info", "skipped_not_configured", { total });
    return { ok: true, submitted: 0, skipped: total, total };
  }
  const pending = await filterUnchanged(entries, force);
  const skipped = total - pending.length;
  if (skipped > 0) {
    logIndexNow("info", "skipped_unchanged", { skipped, total });
  }
  const { ok, submitted } = await submitChunks(pending);
  return { ok, submitted, skipped, total };
}

/** After a blog post is saved (DB row with updatedAt). Fire-and-forget safe. */
export function scheduleIndexNowForBlogPost(row: {
  slug: string;
  titleFa: string;
  excerptFa: string;
  bodyMd: string;
  published: boolean;
}) {
  if (!row.published) return;
  void (async () => {
    const url = toCanonical(`/blog/${row.slug}`);
    const fingerprint = fingerprintBlogPostFromRow(row);
    await submitIndexNowEntries([{ url, fingerprint }], { force: false });
  })().catch((e) =>
    logIndexNow("error", "blog_schedule_failed", { error: e instanceof Error ? e.message : "unknown" }),
  );
}

export async function buildKeyPageSubmissions(): Promise<UrlSubmission[]> {
  const entries: UrlSubmission[] = [
    { url: toCanonical("/"), fingerprint: fingerprintHomePage() },
    { url: toCanonical("/services"), fingerprint: fingerprintServicesHub() },
    { url: toCanonical("/blog"), fingerprint: await fingerprintBlogIndex() },
  ];
  for (const s of allServices) {
    const fp = fingerprintServiceDetail(s.slug);
    if (fp) entries.push({ url: toCanonical(`/services/${s.slug}`), fingerprint: fp });
  }
  try {
    const rows = await prisma.blogPost.findMany({ where: { published: true } });
    if (rows.length > 0) {
      for (const row of rows) {
        entries.push({
          url: toCanonical(`/blog/${row.slug}`),
          fingerprint: fingerprintBlogPostFromRow({
            slug: row.slug,
            titleFa: row.titleFa,
            excerptFa: row.excerptFa,
            bodyMd: row.bodyMd,
            published: row.published,
          }),
        });
      }
    } else {
      const posts = await getAllBlogPosts();
      for (const p of posts) {
        entries.push({
          url: toCanonical(`/blog/${p.slug}`),
          fingerprint: fingerprintBlogPostFromPublic(p),
        });
      }
    }
  } catch {
    try {
      const posts = await getAllBlogPosts();
      for (const p of posts) {
        entries.push({
          url: toCanonical(`/blog/${p.slug}`),
          fingerprint: fingerprintBlogPostFromPublic(p),
        });
      }
    } catch {
      /* no blog URLs */
    }
  }
  return entries;
}

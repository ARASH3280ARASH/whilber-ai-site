import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth-admin";
import { getSiteUrl } from "@/lib/site";
import {
  buildKeyPageSubmissions,
  submitIndexNowEntries,
  type UrlSubmission,
} from "@/lib/indexnow-notify";
import { isIndexNowConfigured } from "@/lib/indexnow-config";
import {
  fingerprintBlogIndex,
  fingerprintBlogPostFromRow,
  fingerprintHomePage,
  fingerprintServiceDetail,
  fingerprintServicesHub,
} from "@/lib/indexnow-fingerprints";
import { prisma } from "@/lib/prisma";

const bodySchema = z.object({
  scope: z.enum(["key-pages", "services-all", "blog-all", "full", "custom"]),
  force: z.boolean().optional(),
  paths: z.array(z.string().min(1).max(500)).max(100).optional(),
});

function toCanonical(path: string): string {
  const base = getSiteUrl();
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

const SERVICE_SLUG = /^\/services\/([a-z0-9-]+)$/;
const BLOG_SLUG = /^\/blog\/([a-z0-9-]+)$/;

async function submissionsForCustomPaths(paths: string[]): Promise<{ ok: true; entries: UrlSubmission[] } | { ok: false; error: string }> {
  const entries: UrlSubmission[] = [];
  for (const raw of paths) {
    const path = raw.startsWith("/") ? raw : `/${raw}`;
    if (path === "/") {
      entries.push({ url: toCanonical("/"), fingerprint: fingerprintHomePage() });
      continue;
    }
    if (path === "/services" || path === "/services/") {
      entries.push({ url: toCanonical("/services"), fingerprint: fingerprintServicesHub() });
      continue;
    }
    if (path === "/blog") {
      entries.push({ url: toCanonical("/blog"), fingerprint: await fingerprintBlogIndex() });
      continue;
    }
    const sm = path.match(SERVICE_SLUG);
    if (sm) {
      const fp = fingerprintServiceDetail(sm[1]);
      if (!fp) return { ok: false, error: `unknown_service:${sm[1]}` };
      entries.push({ url: toCanonical(path), fingerprint: fp });
      continue;
    }
    const bm = path.match(BLOG_SLUG);
    if (bm) {
      const slug = bm[1];
      try {
        const row = await prisma.blogPost.findFirst({ where: { slug, published: true } });
        if (!row) return { ok: false, error: `unknown_blog:${slug}` };
        entries.push({
          url: toCanonical(path),
          fingerprint: fingerprintBlogPostFromRow({
            slug: row.slug,
            titleFa: row.titleFa,
            excerptFa: row.excerptFa,
            bodyMd: row.bodyMd,
            published: row.published,
          }),
        });
      } catch {
        return { ok: false, error: `blog_lookup_failed:${slug}` };
      }
      continue;
    }
    return { ok: false, error: `unsupported_path:${path}` };
  }
  return { ok: true, entries };
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const json = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  const { scope, force, paths } = parsed.data;

  if (!isIndexNowConfigured()) {
    return NextResponse.json({
      ok: false,
      error: "indexnow_not_configured",
      hint: "Set INDEXNOW_KEY in .env and ensure public key file is deployed.",
    });
  }

  let entries: UrlSubmission[] = [];

  try {
    if (scope === "full") {
      entries = await buildKeyPageSubmissions();
    } else if (scope === "key-pages") {
      entries = [
        { url: toCanonical("/"), fingerprint: fingerprintHomePage() },
        { url: toCanonical("/services"), fingerprint: fingerprintServicesHub() },
        { url: toCanonical("/blog"), fingerprint: await fingerprintBlogIndex() },
      ];
    } else if (scope === "services-all") {
      entries = await buildKeyPageSubmissions();
      entries = entries.filter((e) => {
        try {
          const p = new URL(e.url).pathname;
          return p === "/services" || p.startsWith("/services/");
        } catch {
          return false;
        }
      });
    } else if (scope === "blog-all") {
      entries = await buildKeyPageSubmissions();
      entries = entries.filter((e) => {
        try {
          const p = new URL(e.url).pathname;
          return p === "/blog" || p.startsWith("/blog/");
        } catch {
          return false;
        }
      });
    } else if (scope === "custom") {
      if (!paths?.length) {
        return NextResponse.json({ ok: false, error: "paths_required" }, { status: 400 });
      }
      const custom = await submissionsForCustomPaths(paths);
      if (!custom.ok) {
        return NextResponse.json({ ok: false, error: custom.error }, { status: 400 });
      }
      entries = custom.entries;
    }
  } catch (e) {
    return NextResponse.json(
      {
        ok: false,
        error: "build_failed",
        message: e instanceof Error ? e.message : "unknown",
      },
      { status: 500 },
    );
  }

  const result = await submitIndexNowEntries(entries, { force: force === true });
  return NextResponse.json({
    ok: result.ok,
    submitted: result.submitted,
    skipped: result.skipped,
    total: result.total,
    scope,
  });
}

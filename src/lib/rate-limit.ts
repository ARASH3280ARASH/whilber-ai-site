type Entry = { count: number; resetAt: number };

const store = new Map<string, Entry>();
const WINDOW_MS = 60_000;
const MAX = 8;

function allow(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const cur = store.get(key);
  if (!cur || now > cur.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (cur.count >= max) return false;
  cur.count += 1;
  return true;
}

export function rateLimitContact(ip: string): boolean {
  return allow(`contact:${ip}`, MAX, WINDOW_MS);
}

/** Analytics beacon: generous cap per IP to reduce abuse (in-memory; resets on process restart). */
export function rateLimitAnalytics(ip: string): boolean {
  return allow(`analytics:${ip}`, 120, 60_000);
}

/** Public search API */
export function rateLimitSearch(ip: string): boolean {
  return allow(`search:${ip}`, 45, 60_000);
}

/**
 * Client IP for rate limits and analytics. When using Cloudflare (orange cloud),
 * prefer CF headers so limits apply per visitor, not per edge node.
 * Origin should ideally only accept traffic from Cloudflare IPs so these are not spoofed.
 */
export function getClientIp(headers: Headers): string {
  const cf = headers.get("cf-connecting-ip");
  if (cf) return cf.trim();
  const trueClient = headers.get("true-client-ip");
  if (trueClient) return trueClient.trim();
  const xf = headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0]?.trim() ?? "unknown";
  const real = headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

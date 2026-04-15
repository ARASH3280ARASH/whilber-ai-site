import { getSiteUrl } from "@/lib/site";

/** IndexNow API — key must match the UTF-8 key file at `/{key}.txt` on the canonical host. */
export function isIndexNowDisabled(): boolean {
  return process.env.INDEXNOW_DISABLED === "true" || process.env.INDEXNOW_DISABLED === "1";
}

export function getIndexNowKey(): string | null {
  const k = process.env.INDEXNOW_KEY?.trim();
  return k && k.length >= 8 ? k : null;
}

export function isIndexNowConfigured(): boolean {
  return !isIndexNowDisabled() && getIndexNowKey() !== null;
}

export function getIndexNowHost(): string | null {
  try {
    return new URL(getSiteUrl()).hostname;
  } catch {
    return null;
  }
}

export function getIndexNowKeyLocationUrl(): string | null {
  const key = getIndexNowKey();
  if (!key) return null;
  const base = getSiteUrl();
  return `${base}/${key}.txt`;
}

import { getIndexNowHost, getIndexNowKey, getIndexNowKeyLocationUrl } from "@/lib/indexnow-config";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

const MAX_ATTEMPTS = 4;
const BASE_DELAY_MS = 1000;

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export type IndexNowClientResult = {
  ok: boolean;
  status: number;
  attempt: number;
};

/** Safe log line — never includes the key. */
export function logIndexNow(level: "info" | "warn" | "error", message: string, meta?: Record<string, unknown>) {
  const payload = meta ? { ...meta } : {};
  const line = `[indexnow] ${message}`;
  if (level === "info") console.info(line, payload);
  else if (level === "warn") console.warn(line, payload);
  else console.error(line, payload);
}

/**
 * POST urlList to IndexNow with exponential backoff on network errors, 429, and 5xx.
 */
export async function postIndexNowUrlList(urlList: string[]): Promise<IndexNowClientResult> {
  const key = getIndexNowKey();
  const host = getIndexNowHost();
  const keyLocation = getIndexNowKeyLocationUrl();
  if (!key || !host || !keyLocation || urlList.length === 0) {
    return { ok: false, status: 0, attempt: 0 };
  }

  const body = JSON.stringify({
    host,
    key,
    keyLocation,
    urlList,
  });

  let lastStatus = 0;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body,
      });
      lastStatus = res.status;
      if (res.ok) {
        logIndexNow("info", "submission_ok", {
          count: urlList.length,
          status: res.status,
          attempt,
        });
        return { ok: true, status: res.status, attempt };
      }
      const retryable = res.status === 429 || res.status >= 500;
      logIndexNow(retryable ? "warn" : "error", "submission_http_error", {
        status: res.status,
        attempt,
        count: urlList.length,
      });
      if (!retryable) {
        return { ok: false, status: res.status, attempt };
      }
    } catch (e) {
      logIndexNow("warn", "submission_network_error", {
        attempt,
        count: urlList.length,
        error: e instanceof Error ? e.message : "unknown",
      });
    }
    if (attempt < MAX_ATTEMPTS) {
      await sleep(BASE_DELAY_MS * 2 ** (attempt - 1));
    }
  }
  return { ok: false, status: lastStatus, attempt: MAX_ATTEMPTS };
}

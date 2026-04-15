"use client";

/** Use for /api/admin/* calls from the browser; sends session cookie and redirects if unauthorized. */
export async function adminFetch(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const res = await fetch(input, { ...init, credentials: "same-origin" });
  if (res.status === 401) {
    window.location.assign("/admin/login");
  }
  return res;
}

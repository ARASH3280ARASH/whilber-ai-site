import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NextResponse } from "next/server";

const KEY_FILE = "90491dc2e9c84db590860879a3a0cd2f.txt";

/**
 * Serves the IndexNow key as plain text. Used via rewrite from `/{KEY}.txt` because
 * Next.js metadata routes shadow arbitrary `.txt` files in `public/` (only `robots.txt` is served).
 */
export async function GET() {
  let key: string;
  try {
    key = readFileSync(join(process.cwd(), "public", KEY_FILE), "utf8").trim();
  } catch {
    key = process.env.INDEXNOW_KEY?.trim() ?? "";
  }
  if (!key) {
    return new NextResponse("Not Found", { status: 404 });
  }
  return new NextResponse(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

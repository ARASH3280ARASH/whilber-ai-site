import { NextResponse } from "next/server";
import { searchSite } from "@/lib/search-index";
import { getClientIp, rateLimitSearch } from "@/lib/rate-limit";

export async function GET(req: Request) {
  if (!rateLimitSearch(getClientIp(req.headers))) {
    return NextResponse.json(
      { hits: [], error: "تعداد درخواست بیش از حد. چند دقیقه بعد دوباره تلاش کنید." },
      { status: 429 },
    );
  }
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";
  const hits = await searchSite(q, 30);
  return NextResponse.json({ hits });
}

import { NextRequest, NextResponse } from "next/server";

const MBID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const SIZES = ["250", "500", "1200"];
const TIMEOUT_MS = 15_000;
const YEAR_SECONDS = 31_536_000;

// Browsers keep a cover for a day and the CDN for a year (s-maxage). Next's
// own fetch cache sits behind that, since the archive takes seconds to answer.
const CACHE_OK = `public, max-age=86400, s-maxage=${YEAR_SECONDS}, stale-while-revalidate=604800`;
const CACHE_MISSING = "public, max-age=3600, s-maxage=3600";

function fail(status: number, cacheControl = "no-store") {
  return new NextResponse(null, { status, headers: { "Cache-Control": cacheControl } });
}

/**
 * Proxies cover art through our own origin. The Cover Art Archive's
 * release-group endpoint 307-redirects to archive.org, and that final
 * response doesn't reliably carry CORS headers — fine for a plain <img>,
 * but WebGLRenderer.texImage2D() refuses to use a cross-origin image
 * without them (the canvas gets "tainted" and the texture silently fails).
 * Fetching it server-side and re-serving it same-origin avoids the whole
 * problem.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ mbid: string }> }
) {
  const { mbid } = await params;
  if (!MBID.test(mbid)) return fail(400);

  const size = request.nextUrl.searchParams.get("size") ?? "250";
  const safeSize = SIZES.includes(size) ? size : "250";

  try {
    const upstream = await fetch(
      `https://coverartarchive.org/release-group/${mbid}/front-${safeSize}.jpg`,
      {
        headers: {
          "User-Agent": "grant-website (https://github.com/rstr1/grant-website)",
        },
        next: { revalidate: YEAR_SECONDS },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      }
    );

    if (upstream.status === 404) return fail(404, CACHE_MISSING);
    if (!upstream.ok) return fail(502);

    // Read it fully first, so a dropped connection is an error and never a
    // half image cached for a year.
    const image = await upstream.arrayBuffer();

    return new NextResponse(image, {
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "image/jpeg",
        "Cache-Control": CACHE_OK,
      },
    });
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "TimeoutError";
    return fail(timedOut ? 504 : 502);
  }
}

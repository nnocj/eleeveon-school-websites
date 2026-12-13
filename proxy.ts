import { NextRequest, NextResponse } from "next/server";
import { isSchoolSlug } from "./lib/eleeveon/reserved-hosts";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN?.trim().toLowerCase() || "eleeveon.com";

export function proxy(request: NextRequest) {
  const hostname = (request.headers.get("host") || "").split(":")[0].trim().toLowerCase().replace(/\.+$/, "");
  const pathname = request.nextUrl.pathname;
  // Preserve the old product address, including section anchors (browser-managed).
  if (hostname === `websites.${ROOT_DOMAIN}`) {
    const target = new URL(`https://${ROOT_DOMAIN}/schools/websites`);
    target.search = request.nextUrl.search;
    return NextResponse.redirect(target, 308);
  }
  if (hostname === ROOT_DOMAIN || hostname === `www.${ROOT_DOMAIN}`) return NextResponse.next();

  const suffix = `.${ROOT_DOMAIN}`;
  if (!hostname.endsWith(suffix)) return NextResponse.next(); // localhost / Vercel preview
  const slug = hostname.slice(0, -suffix.length);
  if (!isSchoolSlug(slug)) return new NextResponse("Not found", { status: 404 });

  // Preserve existing school renderer and asset/API handling.
  if (pathname.startsWith("/_next") || pathname === "/api" ||
      pathname.startsWith("/api/") || pathname.startsWith("/sites/") ||
      pathname === "/favicon.ico" || pathname === "/robots.txt" ||
      pathname === "/sitemap.xml" || /\.[a-zA-Z0-9]+$/.test(pathname)) {
    return NextResponse.next();
  }
  const destination = request.nextUrl.clone();
  destination.pathname = `/sites/${encodeURIComponent(slug)}` + (pathname === "/" ? "" : pathname);
  return NextResponse.rewrite(destination);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};

import { NextResponse, type NextRequest } from "next/server";

/**
 * Strip trailing slashes on normal pages after next.config.ts `redirects()` has run,
 * so legacy folder URLs (e.g. /tally-course/) jump straight to /courses/tally-gst-payroll in 1 hop.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/\/+$/, "") || "/";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/:path+/"],
};

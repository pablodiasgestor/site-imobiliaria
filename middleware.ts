import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROUTES, isAdminLoginRoute, isProtectedAdminRoute } from "@/lib/constants/routes";

function hasProbableAdminSessionCookie(request: NextRequest) {
  return request.cookies.getAll().some((cookie) => {
    const name = cookie.name;
    return name === "admin_session" || (name.startsWith("sb-") && name.includes("auth-token"));
  });
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isProtectedAdminRoute(pathname)) {
    const hasSession = hasProbableAdminSessionCookie(request);

    if (!hasSession) {
      const loginUrl = new URL(ROUTES.adminLogin, request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (isAdminLoginRoute(pathname)) {
    const hasSession = hasProbableAdminSessionCookie(request);

    if (hasSession) {
      return NextResponse.redirect(new URL(ROUTES.adminRoot, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
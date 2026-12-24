import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export function proxy(request) {
  if (!getSessionCookie(request)) {
    return NextResponse.redirect(new URL("/signin?protected=1", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/product/:path*", "/profile/:path*"],
};
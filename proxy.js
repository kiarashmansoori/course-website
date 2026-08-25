import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
export function proxy(req) {
  console.log("Middleware:", req.nextUrl.pathname);
  const pathname = req.nextUrl.pathname;
  const accessCookie = req.cookies.get("accessToken")?.value;

  if (pathname == "/auth") {
    if (accessCookie) {
      try {
        const { role } = jwt.verify(
          accessCookie,
          process.env.ACCESS_TOKEN_SECRET,
        );
        const redirect = role == "admin" ? "/admin/dashboard" : "/profile";
        return NextResponse.redirect(new URL(redirect, req.url));
      } catch (error) {
        return NextResponse.next();
      }
    }
    return NextResponse.next();
  }
  if (!accessCookie) {
    return NextResponse.redirect(new URL("/auth", req.url));
  }
  try {
    jwt.verify(accessCookie, process.env.ACCESS_TOKEN_SECRET);
    return NextResponse.next();
  } catch (error) {
    return NextResponse.redirect(new URL("/auth", req.url));
  }
}

export const config = {
  matcher: ["/profile/:path*", "/admin/:path*", "/auth"],
};

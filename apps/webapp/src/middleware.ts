import type { Role, User } from "@gym/types";
import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "gym_session";

function homePathForRole(role: Role): string {
  if (role === "admin") return "/admin";
  if (role === "trainer") return "/trainer";
  return "/member";
}

function readUser(req: NextRequest): User | null {
  const raw = req.cookies.get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(raw)) as User;
  } catch {
    return null;
  }
}

function canAccess(role: Role, pathname: string): boolean {
  if (pathname.startsWith("/admin")) return role === "admin";
  if (pathname.startsWith("/trainer")) {
    return role === "trainer" || role === "admin";
  }
  if (pathname.startsWith("/member")) {
    return role === "member" || role === "trainer" || role === "admin";
  }
  return true;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const user = readUser(req);
  const isAuthPage = pathname.startsWith("/login");
  const isProtected =
    pathname.startsWith("/member") ||
    pathname.startsWith("/trainer") ||
    pathname.startsWith("/admin");

  if (isAuthPage && user) {
    return NextResponse.redirect(new URL(homePathForRole(user.role), req.url));
  }

  if (isProtected && !user) {
    const login = new URL("/login", req.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  if (user && isProtected && !canAccess(user.role, pathname)) {
    return NextResponse.redirect(new URL(homePathForRole(user.role), req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/member/:path*", "/trainer/:path*", "/admin/:path*"],
};

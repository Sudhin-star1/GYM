import type { Role, User } from "@gym/types";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "gym_session";

export function homePathForRole(role: Role): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "trainer":
      return "/trainer";
    default:
      return "/member";
  }
}

export async function getSessionUser(): Promise<User | null> {
  const jar = await cookies();
  const raw = jar.get(SESSION_COOKIE)?.value;
  if (!raw) return null;

  try {
    const user = JSON.parse(decodeURIComponent(raw)) as User;
    if (!user?.id || !user?.role || !user?.email) return null;
    return user;
  } catch {
    return null;
  }
}

export function canAccessPath(role: Role, pathname: string): boolean {
  if (pathname.startsWith("/admin")) return role === "admin";
  if (pathname.startsWith("/trainer")) {
    return role === "trainer" || role === "admin";
  }
  if (pathname.startsWith("/member")) {
    return role === "member" || role === "trainer" || role === "admin";
  }
  return true;
}

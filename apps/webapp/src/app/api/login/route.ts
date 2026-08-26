import { NextResponse } from "next/server";
import type { User } from "@gym/types";
import { SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

  const res = await fetch(`${apiUrl}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: body.email }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Login failed" }));
    return NextResponse.json(err, { status: 401 });
  }

  const data = (await res.json()) as { user: User };
  const response = NextResponse.json({ user: data.user });

  response.cookies.set({
    name: SESSION_COOKIE,
    value: encodeURIComponent(JSON.stringify(data.user)),
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}

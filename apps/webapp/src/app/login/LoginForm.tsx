"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Role, User } from "@gym/types";
import { Button } from "@gym/ui";

function homePathForRole(role: Role): string {
  if (role === "admin") return "/admin";
  if (role === "trainer") return "/trainer";
  return "/member";
}

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("member@gym.local");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({ error: "Login failed" }));
      setError(data.error ?? "Login failed");
      setLoading(false);
      return;
    }

    const data = (await res.json()) as { user: User };
    const next = searchParams.get("next");
    router.push(next || homePathForRole(data.user.role));
    router.refresh();
  }

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={onSubmit}>
        <h1>Log in</h1>
        <p>Member, trainer, and admin share one app. Role decides what you see.</p>
        {error ? <p className="error">{error}</p> : null}
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </Button>
        <p className="hint">
          Demo emails: member@gym.local, trainer@gym.local, admin@gym.local
        </p>
      </form>
    </div>
  );
}

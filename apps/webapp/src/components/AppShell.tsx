import type { ReactNode } from "react";
import type { User } from "@gym/types";
import { LogoutButton } from "@/components/LogoutButton";

const websiteUrl = process.env.NEXT_PUBLIC_WEBSITE_URL ?? "http://localhost:3000";

export function AppShell({
  user,
  children,
}: {
  user: User;
  children: ReactNode;
}) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">Subash Dada Gym</div>
        <nav>
          <span className="role">{user.role}</span>
          {(user.role === "member" ||
            user.role === "trainer" ||
            user.role === "admin") && <a href="/member">Member</a>}
          {(user.role === "trainer" || user.role === "admin") && (
            <a href="/trainer">Trainer</a>
          )}
          {user.role === "admin" && <a href="/admin">Admin</a>}
          <a href={websiteUrl}>Website</a>
          <LogoutButton />
        </nav>
      </header>
      {children}
    </div>
  );
}

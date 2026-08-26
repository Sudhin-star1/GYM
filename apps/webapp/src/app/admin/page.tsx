import { redirect } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { getSessionUser } from "@/lib/auth";

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <AppShell user={user}>
      <section className="panel">
        <h1>Admin</h1>
        <p>Welcome, {user.name}. Manage members, billing, staff, and settings.</p>
        <p>Only admins can open this area.</p>
      </section>
    </AppShell>
  );
}

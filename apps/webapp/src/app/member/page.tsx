import { redirect } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { getSessionUser } from "@/lib/auth";

export default async function MemberPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <AppShell user={user}>
      <section className="panel">
        <h1>Member portal</h1>
        <p>Welcome, {user.name}. Track workouts, attendance, and payments here.</p>
        <p>This area is available to members, trainers, and admins.</p>
      </section>
    </AppShell>
  );
}

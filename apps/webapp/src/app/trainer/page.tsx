import { redirect } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { getSessionUser } from "@/lib/auth";

export default async function TrainerPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <AppShell user={user}>
      <section className="panel">
        <h1>Trainer tools</h1>
        <p>Welcome, {user.name}. Manage schedules and member notes here.</p>
        <p>Trainers and admins can open this area.</p>
      </section>
    </AppShell>
  );
}

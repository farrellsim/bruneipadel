import { redirect } from "next/navigation";

// Accounts arrive with Supabase (phase 2). Until then, My Dashboard leads to login.
export default function DashboardPage() {
  redirect("/login?next=/dashboard");
}

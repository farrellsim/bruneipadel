import { redirect } from "next/navigation";

// Applying needs an account, which arrives with Supabase (phase 2).
export default function OrganizerApplyPage() {
  redirect("/login?next=/organizer-apply");
}

import { requireAdminUser } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { FeedbackInboxClient } from "@/components/admin/FeedbackInboxClient";

export default async function AdminFeedbackPage() {
  const user = await requireAdminUser();

  return (
    <AdminShell userEmail={user.email}>
      <FeedbackInboxClient />
    </AdminShell>
  );
}

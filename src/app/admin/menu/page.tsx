import { requireAdminUser } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { MenuManagerClient } from "@/components/admin/MenuManagerClient";

export default async function AdminMenuPage() {
  const user = await requireAdminUser();

  return (
    <AdminShell userEmail={user.email}>
      <MenuManagerClient />
    </AdminShell>
  );
}

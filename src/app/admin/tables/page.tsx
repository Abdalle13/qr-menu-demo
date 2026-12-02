import { requireAdminUser } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { TablesManagerClient } from "@/components/admin/TablesManagerClient";

export default async function AdminTablesPage() {
  const user = await requireAdminUser();

  return (
    <AdminShell userEmail={user.email}>
      <TablesManagerClient />
    </AdminShell>
  );
}

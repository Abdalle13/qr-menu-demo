import { requireAdminUser } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { OrdersManagerClient } from "@/components/admin/OrdersManagerClient";

export default async function AdminOrdersPage() {
  const user = await requireAdminUser();

  return (
    <AdminShell userEmail={user.email}>
      <OrdersManagerClient />
    </AdminShell>
  );
}

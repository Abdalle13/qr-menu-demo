import Link from "next/link";
import {
  UtensilsCrossed,
  ClipboardList,
  QrCode,
  MessageSquareHeart,
  Layers,
} from "lucide-react";
import { requireAdminUser } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminDashboardPage() {
  const user = await requireAdminUser();
  const admin = createAdminClient();

  const [
    { count: categoriesCount },
    { count: itemsCount },
    { count: tablesCount },
    { data: allOrders },
    { count: feedbackCount },
  ] = await Promise.all([
    admin.from("categories").select("*", { count: "exact", head: true }),
    admin.from("menu_items").select("*", { count: "exact", head: true }),
    admin.from("restaurant_tables").select("*", { count: "exact", head: true }),
    admin.from("orders").select("status, total_amount"),
    admin.from("feedback").select("*", { count: "exact", head: true }),
  ]);

  const ordersCount = allOrders?.length ?? 0;
  const totalRevenue = (allOrders || [])
    .filter((o) => o.status === "paid")
    .reduce((sum, o) => sum + Number(o.total_amount), 0);

  const cards = [
    {
      label: "Categories",
      value: categoriesCount ?? 0,
      href: "/admin/menu",
      icon: Layers,
      color: "bg-orange-50 text-[#FF6B00]",
    },
    {
      label: "Menu Items",
      value: itemsCount ?? 0,
      href: "/admin/menu",
      icon: UtensilsCrossed,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Active Tables",
      value: tablesCount ?? 0,
      href: "/admin/tables",
      icon: QrCode,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Paid Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      href: "/admin/orders",
      icon: ClipboardList,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Customer Reviews",
      value: feedbackCount ?? 0,
      href: "/admin/feedback",
      icon: MessageSquareHeart,
      color: "bg-pink-50 text-pink-600",
    },
  ];

  return (
    <AdminShell userEmail={user.email}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">
            Dashboard Overview
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Manage your restaurant menu, tables, and incoming orders.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                href={card.href}
                className="bg-white rounded-2xl p-4 border border-neutral-200/80 shadow-xs hover:border-orange-300 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${card.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-neutral-900">
                  {card.value}
                </p>
                <p className="text-xs font-medium text-neutral-500 mt-0.5">
                  {card.label}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Link
            href="/admin/menu"
            className="bg-white rounded-2xl p-6 border border-neutral-200/80 hover:border-[#FF6B00] transition-colors flex items-center justify-between"
          >
            <div>
              <h2 className="font-bold text-neutral-900">Menu Manager</h2>
              <p className="text-xs text-neutral-500 mt-1">
                Add new dishes, upload food photos, update prices, or mark items
                Sold Out.
              </p>
            </div>
            <UtensilsCrossed className="w-6 h-6 text-[#FF6B00] shrink-0" />
          </Link>

          <Link
            href="/admin/orders"
            className="bg-white rounded-2xl p-6 border border-neutral-200/80 hover:border-[#FF6B00] transition-colors flex items-center justify-between"
          >
            <div>
              <h2 className="font-bold text-neutral-900">
                Live Orders ({ordersCount})
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Track incoming table orders in real time and mark payments
                (EVC Plus, Cash, Card).
              </p>
            </div>
            <ClipboardList className="w-6 h-6 text-[#FF6B00] shrink-0" />
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}

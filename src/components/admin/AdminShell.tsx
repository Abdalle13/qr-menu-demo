"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  UtensilsCrossed,
  ClipboardList,
  QrCode,
  MessageSquareHeart,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { RestaurantLogo } from "@/components/RestaurantLogo";

export function AdminShell({
  children,
  userEmail,
}: {
  children: React.ReactNode;
  userEmail?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Live Orders", href: "/admin/orders", icon: ClipboardList },
    { label: "Menu Manager", href: "/admin/menu", icon: UtensilsCrossed },
    { label: "Tables & QR", href: "/admin/tables", icon: QrCode },
    { label: "Feedback", href: "/admin/feedback", icon: MessageSquareHeart },
  ];

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-neutral-200 flex flex-col shrink-0">
        <div className="p-4 border-b border-neutral-100 flex items-center justify-between md:justify-start gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center">
              <RestaurantLogo size="md" />
            </div>
            <div>
              <p className="font-bold text-sm text-neutral-900">Al-Bahr</p>
              <p className="text-[11px] text-neutral-500">Restaurant Admin</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="md:hidden text-xs font-semibold text-neutral-500 hover:text-red-600 flex items-center gap-1"
          >
            <LogOut className="w-4 h-4" />
            Exit
          </button>
        </div>

        <nav className="p-3 flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium shrink-0 transition-colors ${
                  active
                    ? "bg-[#FF6B00] text-white shadow-xs"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex flex-col gap-2 p-4 border-t border-neutral-100">
          {userEmail && (
            <p className="text-[11px] text-neutral-500 truncate px-1">
              Signed in: <span className="font-medium text-neutral-700">{userEmail}</span>
            </p>
          )}
          <Link
            href="/Table-22/categories"
            target="_blank"
            className="flex items-center justify-center gap-2 text-xs font-semibold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 py-2.5 rounded-xl transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Customer Menu
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center justify-center gap-2 text-xs font-semibold text-red-600 hover:bg-red-50 py-2.5 rounded-xl transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 max-w-6xl w-full mx-auto">
        {children}
      </main>
    </div>
  );
}

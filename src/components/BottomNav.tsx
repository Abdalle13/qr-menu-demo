"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Search, ShoppingBag, MessageSquareHeart } from "lucide-react";
import { useMenu } from "@/context/MenuContext";

interface BottomNavProps {
  table: string;
}

export function BottomNav({ table }: BottomNavProps) {
  const pathname = usePathname();
  const { totalItems } = useMenu();

  const tabs = [
    {
      label: "Menu",
      href: `/${table}/categories`,
      isActive:
        pathname.includes(`/${table}/categories`) ||
        pathname.includes(`/${table}/menu`),
      icon: LayoutGrid,
    },
    {
      label: "Search",
      href: `/${table}/search`,
      isActive: pathname.includes(`/${table}/search`),
      icon: Search,
    },
    {
      label: "Order",
      href: `/${table}/cart`,
      isActive: pathname.includes(`/${table}/cart`),
      icon: ShoppingBag,
      badge: totalItems,
    },
    {
      label: "Evaluate",
      href: `/${table}/feedback`,
      isActive: pathname.includes(`/${table}/feedback`),
      icon: MessageSquareHeart,
    },
  ];

  return (
    <nav className="sticky bottom-0 z-30 mt-auto bg-white border-t border-neutral-200 px-4 py-2 flex items-center justify-around shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <Link
            key={tab.label}
            href={tab.href}
            className="flex flex-col items-center gap-0.5 py-1 px-3 group"
          >
            <div
              className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                tab.isActive
                  ? "bg-neutral-900 text-white shadow-md scale-105"
                  : "text-neutral-500 group-hover:bg-neutral-100"
              }`}
            >
              <Icon className="w-5 h-5" />
              {typeof tab.badge === "number" && tab.badge > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF4D2D] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                  {tab.badge}
                </span>
              )}
            </div>
            <span
              className={`text-[10px] font-medium ${
                tab.isActive ? "text-neutral-900 font-semibold" : "text-neutral-500"
              }`}
            >
              {tab.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

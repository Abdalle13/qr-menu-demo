"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMenu } from "@/context/MenuContext";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";

export default function MenuGridPage() {
  const params = useParams<{ table: string }>();
  const table = params?.table || "Table-22";
  const { categories, items, restaurant } = useMenu();

  return (
    <div className="min-h-dvh flex flex-col bg-neutral-50">
      <TopHeader table={table} backHref={`/${table}/welcome`} />

      <main className="flex-1 px-4 py-4 space-y-5">
        {/* Top Highlight Banner */}
        <div className="relative h-36 rounded-2xl overflow-hidden shadow-sm">
          <img
            src={restaurant.bannerImages[0]}
            alt="Seafood specials"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-4">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-300">
              Fresh Catch Daily
            </span>
            <h2 className="text-white font-bold text-base">
              Explore All Categories
            </h2>
          </div>
        </div>

        {/* 3-Column Category Grid */}
        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat) => {
            const count = items.filter(
              (item) => item.categoryId === cat.id
            ).length;
            return (
              <Link
                key={cat.id}
                href={`/${table}/categories?cat=${cat.id}`}
                style={{ backgroundColor: cat.accentColor }}
                className="rounded-2xl p-2 flex flex-col items-center text-center shadow-sm border border-black/5 active:scale-95 transition-transform"
              >
                <div className="w-full aspect-square rounded-xl overflow-hidden mb-2 bg-white shadow-inner">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[11px] font-bold text-neutral-800 leading-tight line-clamp-2">
                  {cat.name}
                </span>
                <span className="text-[10px] text-neutral-500 mt-0.5">
                  {count} items
                </span>
              </Link>
            );
          })}
        </div>
      </main>

      <BottomNav table={table} />
    </div>
  );
}

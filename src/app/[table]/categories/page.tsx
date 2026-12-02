"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { useMenu } from "@/context/MenuContext";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";

export default function CategoriesPage() {
  const params = useParams<{ table: string }>();
  const searchParams = useSearchParams();
  const table = params?.table || "Table-22";
  const { categories, items: allItems, restaurant } = useMenu();

  const initialCat = searchParams.get("cat") || categories[0]?.id || "";
  const [activeCat, setActiveCat] = useState(initialCat);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const requestedCat = searchParams.get("cat");
    if (requestedCat && sectionRefs.current[requestedCat]) {
      setTimeout(() => {
        sectionRefs.current[requestedCat]?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [searchParams]);

  const handleTabClick = (catId: string) => {
    setActiveCat(catId);
    sectionRefs.current[catId]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-dvh flex flex-col bg-neutral-50">
      <TopHeader table={table} backHref={`/${table}/welcome`} />

      {/* Sticky Horizontal Category Strip */}
      <div className="sticky top-[62px] z-20 bg-white border-b border-neutral-200 px-3 py-2.5 shadow-xs">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleTabClick(cat.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-neutral-900 text-white shadow-sm"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Sections */}
      <main className="flex-1 px-4 py-4 space-y-7">
        {categories.map((cat) => {
          const items = allItems.filter((i) => i.categoryId === cat.id);
          if (items.length === 0) return null;

          return (
            <section
              key={cat.id}
              ref={(el) => {
                sectionRefs.current[cat.id] = el;
              }}
              className="scroll-mt-32"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold tracking-wide text-neutral-900 uppercase">
                  {cat.name}
                </h2>
              </div>

              <div className="space-y-3">
                {items.map((item) => (
                  <Link
                    key={item.id}
                    href={`/${table}/product/${item.id}`}
                    className="flex items-stretch justify-between gap-3 bg-white rounded-2xl p-3 shadow-xs border border-neutral-100 hover:border-orange-200 transition-all active:scale-[0.99]"
                  >
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-sm text-neutral-900 leading-snug">
                          {item.name}
                        </h3>
                        {item.description && (
                          <p className="text-xs text-neutral-500 mt-1 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="text-sm font-bold text-neutral-900">
                          {item.price.toFixed(2)}{" "}
                          <span className="text-xs font-semibold text-neutral-500">
                            {restaurant.currency}
                          </span>
                        </span>
                        <span className="w-7 h-7 rounded-full bg-neutral-100 text-neutral-700 flex items-center justify-center">
                          <Plus className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-neutral-100 shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <BottomNav table={table} />
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Search as SearchIcon, X } from "lucide-react";
import { useMenu } from "@/context/MenuContext";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";

export default function SearchPage() {
  const params = useParams<{ table: string }>();
  const table = params?.table || "Table-22";
  const { items, restaurant } = useMenu();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q)
      )
    : items.slice(0, 8);

  return (
    <div className="min-h-dvh flex flex-col bg-neutral-50">
      <TopHeader table={table} backHref={`/${table}/categories`} />

      <div className="p-4 bg-white border-b border-neutral-200 sticky top-[62px] z-20">
        <div className="relative">
          <SearchIcon className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes, seafood, drinks..."
            autoFocus
            className="w-full bg-neutral-100 rounded-2xl pl-10 pr-10 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:bg-white transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <main className="flex-1 px-4 py-4 space-y-3">
        <p className="text-xs font-semibold text-neutral-500">
          {q ? `${filtered.length} results for "${query}"` : "Popular Dishes"}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-14 text-neutral-400 text-sm">
            No dishes matched your search. Try &ldquo;lobster&rdquo;,
            &ldquo;fish&rdquo;, or &ldquo;pizza&rdquo;.
          </div>
        ) : (
          filtered.map((item) => (
            <Link
              key={item.id}
              href={`/${table}/product/${item.id}`}
              className="flex items-center justify-between gap-3 bg-white rounded-2xl p-3 shadow-xs border border-neutral-100 active:scale-[0.99] transition-transform"
            >
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-sm text-neutral-900 truncate">
                  {item.name}
                </h3>
                {item.description && (
                  <p className="text-xs text-neutral-500 mt-0.5 line-clamp-1">
                    {item.description}
                  </p>
                )}
                <p className="text-sm font-bold text-[#FF6B00] mt-1.5">
                  {item.price.toFixed(2)} {restaurant.currency}
                </p>
              </div>
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0 bg-neutral-100"
              />
            </Link>
          ))
        )}
      </main>

      <BottomNav table={table} />
    </div>
  );
}

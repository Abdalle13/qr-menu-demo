"use client";

import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/menu";

interface TopHeaderProps {
  table: string;
  backHref?: string;
  title?: string;
}

export function TopHeader({ table, backHref, title }: TopHeaderProps) {
  const formattedTable = decodeURIComponent(table).replace(/-/g, " ");

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-[#FF6B00] via-[#FF851B] to-[#FFA726] text-white px-4 pt-3 pb-3.5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        {backHref ? (
          <Link
            href={backHref}
            aria-label="Go back"
            className="w-9 h-9 rounded-full bg-white text-neutral-800 flex items-center justify-center shadow-sm active:scale-95 transition-transform shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
        ) : (
          <div className="w-9 shrink-0" />
        )}

        <div className="flex flex-col items-center text-center min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <UtensilsCrossed className="w-3.5 h-3.5 text-white" />
            </span>
            <span className="font-bold text-sm tracking-wide truncate">
              {title || RESTAURANT_INFO.name}
            </span>
          </div>
          <span className="text-[11px] font-medium text-white/90 tracking-wide">
            {formattedTable}
          </span>
        </div>

        <Link
          href={`/${table}/welcome`}
          className="text-[11px] font-semibold bg-white/20 hover:bg-white/30 px-2.5 py-1 rounded-full shrink-0 transition-colors"
        >
          QR
        </Link>
      </div>
    </header>
  );
}

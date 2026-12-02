"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { QrCode, ExternalLink } from "lucide-react";
import { useMenu } from "@/context/MenuContext";
import { RestaurantLogo } from "@/components/RestaurantLogo";

export default function HomePage() {
  const { restaurant, tables } = useMenu();
  const [tableNumber, setTableNumber] = useState("Table-22");
  const [origin, setOrigin] = useState("https://qr-menu-demo.vercel.app");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const cleanTable = tableNumber.trim() || "Table-22";
  const targetPath = `/${encodeURIComponent(cleanTable)}/welcome`;
  const fullUrl = `${origin}${targetPath}`;

  return (
    <div className="mx-auto min-h-screen w-full max-w-md bg-neutral-50 shadow-xl relative flex flex-col">
      <div className="bg-gradient-to-br from-[#FF6B00] via-[#FF851B] to-[#FFA726] text-white px-6 pt-7 pb-12 rounded-b-3xl shadow-md text-center">
        <div className="w-16 h-16 rounded-2xl bg-white mx-auto flex items-center justify-center shadow-md mb-3">
          <RestaurantLogo size="md" />
        </div>
        <h1 className="text-lg font-bold tracking-wide">
          {restaurant.name}
        </h1>
        <p className="text-xs text-white/90 mt-1">{restaurant.location}</p>
      </div>

      <main className="flex-1 px-5 -mt-6 pb-8">
        <div className="bg-white rounded-3xl p-6 shadow-md border border-neutral-100 flex flex-col items-center text-center">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 mb-4">
            <QrCode className="w-4 h-4 text-[#FF6B00]" />
            <span>Scan to View Menu</span>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-neutral-200 mb-4">
            <QRCodeSVG
              value={fullUrl}
              size={180}
              level="M"
              includeMargin={false}
            />
          </div>

          <div className="w-full max-w-xs mb-5">
            <label className="block text-left text-xs font-semibold text-neutral-600 mb-1.5">
              Table
            </label>
            <select
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm font-medium text-neutral-800 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            >
              {tables.map((t) => (
                <option key={t.code} value={t.code}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="w-full space-y-2.5">
            <Link
              href={targetPath}
              className="w-full flex items-center justify-center gap-2 bg-[#FF4D2D] hover:bg-[#e84325] text-white font-semibold py-3.5 rounded-2xl shadow-md transition-colors"
            >
              Open Menu
            </Link>
            <Link
              href={`/${encodeURIComponent(cleanTable)}/categories`}
              className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold py-3 rounded-2xl transition-colors text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              View Categories
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { QrCode, UtensilsCrossed, ExternalLink, Smartphone } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/menu";

export default function HomePage() {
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
    <div className="min-h-dvh flex flex-col bg-neutral-50">
      <div className="bg-gradient-to-br from-[#FF6B00] via-[#FF851B] to-[#FFA726] text-white px-6 pt-8 pb-10 rounded-b-3xl shadow-md">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-widest text-white/80 font-semibold">
              QR Menu Demo
            </p>
            <h1 className="text-lg font-bold leading-tight">
              {RESTAURANT_INFO.name}
            </h1>
          </div>
        </div>
        <p className="text-sm text-white/90 leading-relaxed">
          Scan the QR code below with any phone camera or tap{" "}
          <span className="font-semibold">Open Digital Menu</span> to preview
          the customer experience.
        </p>
      </div>

      <main className="flex-1 px-5 -mt-5 pb-8 space-y-5">
        <div className="bg-white rounded-3xl p-6 shadow-md border border-neutral-100 flex flex-col items-center text-center">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00] bg-orange-50 px-3 py-1 rounded-full mb-4">
            <QrCode className="w-3.5 h-3.5" />
            Live Table QR Code
          </div>

          <div className="p-4 bg-white rounded-2xl border-2 border-neutral-100 shadow-inner mb-4">
            <QRCodeSVG
              value={fullUrl}
              size={180}
              level="M"
              includeMargin={false}
            />
          </div>

          <p className="text-xs text-neutral-500 mb-3 break-all px-2">
            {fullUrl}
          </p>

          <div className="w-full max-w-xs mb-4">
            <label className="block text-left text-xs font-semibold text-neutral-600 mb-1">
              Switch Table Number
            </label>
            <select
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm font-medium text-neutral-800 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            >
              <option value="Table-01">Table 01</option>
              <option value="Table-05">Table 05</option>
              <option value="Table-12">Table 12</option>
              <option value="Table-22">Table 22</option>
              <option value="VIP-01">VIP 01</option>
            </select>
          </div>

          <div className="w-full space-y-2.5">
            <Link
              href={targetPath}
              className="w-full flex items-center justify-center gap-2 bg-[#FF4D2D] hover:bg-[#e84325] text-white font-semibold py-3.5 rounded-2xl shadow-md transition-colors"
            >
              <Smartphone className="w-4 h-4" />
              Open Welcome Screen
            </Link>
            <Link
              href={`/${encodeURIComponent(cleanTable)}/categories`}
              className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold py-3 rounded-2xl transition-colors text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              Jump to Menu Categories
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-neutral-200/80 text-xs text-neutral-600 space-y-1.5">
          <p className="font-semibold text-neutral-800">
            Included in this Preview:
          </p>
          <p>• Table-specific QR URLs (e.g. /Table-22/categories)</p>
          <p>• Category grid, sticky category tabs & live search</p>
          <p>• Dish details with size/side modifiers & order preview</p>
          <p>• Customer rating & feedback form</p>
        </div>
      </main>
    </div>
  );
}

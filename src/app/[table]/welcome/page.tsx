"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { UtensilsCrossed, Star, BellRing, Clock, MapPin } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/menu";
import { useMenu } from "@/context/MenuContext";

export default function WelcomePage() {
  const params = useParams<{ table: string }>();
  const table = params?.table || "Table-22";
  const formattedTable = decodeURIComponent(table).replace(/-/g, " ");
  const { showToast } = useMenu();
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % RESTAURANT_INFO.bannerImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-dvh flex flex-col bg-white pb-8">
      {/* Slanted Orange-Amber Banner */}
      <div className="relative bg-gradient-to-br from-[#FF6B00] via-[#FF851B] to-[#FFA726] h-44 pt-5 px-5">
        <div className="flex items-center justify-between text-white/95 text-xs font-semibold">
          <span className="bg-white/20 px-3 py-1 rounded-full">
            {formattedTable}
          </span>
          <Link
            href="/"
            className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors"
          >
            QR Studio
          </Link>
        </div>

        {/* Slanted white cut */}
        <div
          className="absolute bottom-0 left-0 right-0 h-10 bg-white"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
        />

        {/* Overlapping White Logo Card */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-10 w-24 h-24 rounded-3xl bg-white shadow-lg border border-neutral-100 flex flex-col items-center justify-center p-2">
          <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#FF6B00] flex items-center justify-center mb-1">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <span className="text-[9px] font-bold tracking-wider text-neutral-800 text-center leading-tight">
            AL-BAHR
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pt-14 text-center flex-1 flex flex-col">
        <h1 className="text-xl font-bold text-neutral-900 leading-snug">
          {RESTAURANT_INFO.name}
        </h1>
        <p className="text-sm text-neutral-500 mt-1.5">
          {RESTAURANT_INFO.welcomeHeadline}
        </p>

        <div className="flex items-center justify-center gap-4 text-xs text-neutral-500 mt-3">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#FF6B00]" />
            {RESTAURANT_INFO.hours}
          </span>
        </div>
        <div className="flex items-center justify-center gap-1 text-xs text-neutral-500 mt-1">
          <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
          {RESTAURANT_INFO.location}
        </div>

        {/* Action Buttons */}
        <div className="mt-7 space-y-3">
          <Link
            href={`/${table}/categories`}
            className="block w-full bg-[#FF4D2D] hover:bg-[#e84325] text-white font-semibold py-3.5 rounded-2xl shadow-md transition-all active:scale-[0.99]"
          >
            Menu
          </Link>

          <Link
            href={`/${table}/menu`}
            className="block w-full bg-orange-50 hover:bg-orange-100 text-[#FF6B00] font-semibold py-3 rounded-2xl transition-colors text-sm"
          >
            Browse by Categories
          </Link>

          <Link
            href={`/${table}/feedback`}
            className="flex items-center justify-center gap-2 w-full bg-neutral-900 hover:bg-neutral-800 text-white font-semibold py-3.5 rounded-2xl transition-colors"
          >
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            Evaluate us!
          </Link>

          <button
            type="button"
            onClick={() =>
              showToast(`Waiter notified for ${formattedTable}!`)
            }
            className="flex items-center justify-center gap-2 w-full border border-neutral-200 hover:bg-neutral-50 text-neutral-700 font-medium py-3 rounded-2xl transition-colors text-sm"
          >
            <BellRing className="w-4 h-4 text-[#FF6B00]" />
            Call Waiter to {formattedTable}
          </button>
        </div>

        {/* Photo Carousel */}
        <div className="mt-7">
          <div className="relative h-44 rounded-3xl overflow-hidden shadow-md bg-neutral-100">
            <img
              src={RESTAURANT_INFO.bannerImages[slideIndex]}
              alt="Restaurant highlight"
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
              <span className="text-white text-xs font-semibold">
                {RESTAURANT_INFO.tagline}
              </span>
              <div className="flex gap-1.5">
                {RESTAURANT_INFO.bannerImages.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => setSlideIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === slideIndex ? "w-5 bg-white" : "w-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

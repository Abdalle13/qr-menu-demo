"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/menu";
import { useMenu } from "@/context/MenuContext";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";

export default function CartPage() {
  const params = useParams<{ table: string }>();
  const table = params?.table || "Table-22";
  const formattedTable = decodeURIComponent(table).replace(/-/g, " ");
  const { cart, totalPrice, updateQuantity, updateNote, clearCart, showToast } =
    useMenu();
  const [submitted, setSubmitted] = useState(false);

  const handlePlaceOrder = () => {
    setSubmitted(true);
    clearCart();
    showToast(`Order preview sent for ${formattedTable}!`);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-neutral-50">
      <TopHeader table={table} backHref={`/${table}/categories`} />

      {/* 3-Step Progress */}
      <div className="bg-white border-b border-neutral-200 px-5 py-3 flex items-center justify-between text-xs font-semibold">
        <div className="flex items-center gap-1.5 text-emerald-600">
          <span className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
            <Check className="w-3 h-3" />
          </span>
          Menu
        </div>
        <div className="h-px flex-1 bg-neutral-200 mx-2" />
        <div className="flex items-center gap-1.5 text-[#FF4D2D]">
          <span className="w-5 h-5 rounded-full bg-[#FF4D2D] text-white flex items-center justify-center text-[11px]">
            2
          </span>
          Order List
        </div>
        <div className="h-px flex-1 bg-neutral-200 mx-2" />
        <div
          className={`flex items-center gap-1.5 ${
            submitted ? "text-emerald-600" : "text-neutral-400"
          }`}
        >
          <span
            className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
              submitted
                ? "bg-emerald-100 text-emerald-600"
                : "bg-neutral-100 text-neutral-400"
            }`}
          >
            3
          </span>
          Confirm
        </div>
      </div>

      <main className="flex-1 px-4 py-5 space-y-4">
        {submitted ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-sm border border-neutral-100 space-y-3 mt-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>
            <h2 className="text-lg font-bold text-neutral-900">
              Order Received for {formattedTable}!
            </h2>
            <p className="text-xs text-neutral-500 leading-relaxed">
              This is a preview of how table ordering works. In Digital Menu
              mode, customers can also simply show this list to their waiter.
            </p>
            <Link
              href={`/${table}/categories`}
              className="inline-block mt-2 bg-[#FF6B00] text-white text-sm font-semibold px-6 py-3 rounded-2xl"
            >
              Back to Menu
            </Link>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-16 space-y-3">
            <div className="w-16 h-16 rounded-full bg-neutral-200/70 text-neutral-400 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-bold text-neutral-800">Empty basket</h2>
            <p className="text-xs text-neutral-500 max-w-xs">
              Tap any dish from the menu to add items to your table list.
            </p>
            <Link
              href={`/${table}/categories`}
              className="mt-2 bg-[#FF4D2D] text-white text-sm font-semibold px-6 py-2.5 rounded-2xl shadow-sm"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {cart.map((c) => (
                <div
                  key={c.cartKey}
                  className="bg-white rounded-2xl p-3.5 shadow-xs border border-neutral-100 space-y-2.5"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={c.item.image}
                      alt={c.item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-neutral-100"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-sm text-neutral-900 leading-snug">
                          {c.item.name}
                        </h3>
                        <span className="text-sm font-bold text-neutral-900 shrink-0">
                          {(c.unitPrice * c.quantity).toFixed(2)}{" "}
                          {RESTAURANT_INFO.currency}
                        </span>
                      </div>

                      {Object.values(c.selectedModifiers).length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {Object.values(c.selectedModifiers).map((m, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-semibold bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded-full"
                            >
                              {m.name}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="flex items-center gap-2.5 bg-neutral-100 rounded-full px-2.5 py-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(c.cartKey, -1)}
                            aria-label="Decrease"
                            className="text-neutral-700 hover:text-black"
                          >
                            {c.quantity === 1 ? (
                              <Trash2 className="w-3.5 h-3.5 text-red-500" />
                            ) : (
                              <Minus className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <span className="text-xs font-bold w-4 text-center">
                            {c.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(c.cartKey, 1)}
                            aria-label="Increase"
                            className="text-neutral-700 hover:text-black"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={c.note}
                    onChange={(e) => updateNote(c.cartKey, e.target.value)}
                    placeholder="Add note..."
                    className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-1.5 text-neutral-700 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-[#FF6B00]"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full bg-[#FF4D2D] hover:bg-[#e84325] text-white font-bold py-3.5 rounded-2xl shadow-md flex items-center justify-between px-5 active:scale-[0.99] transition-transform"
            >
              <span>Confirm Table Order</span>
              <span>
                {totalPrice.toFixed(2)} {RESTAURANT_INFO.currency}
              </span>
            </button>
          </>
        )}
      </main>

      <BottomNav table={table} />
    </div>
  );
}

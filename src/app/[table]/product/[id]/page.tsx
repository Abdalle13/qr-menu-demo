"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";
import { MENU_ITEMS, RESTAURANT_INFO } from "@/data/menu";
import { useMenu } from "@/context/MenuContext";

export default function ProductDetailPage() {
  const params = useParams<{ table: string; id: string }>();
  const router = useRouter();
  const table = params?.table || "Table-22";
  const item = MENU_ITEMS.find((m) => m.id === params?.id);

  const { addToCart } = useMenu();
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const [selectedModifiers, setSelectedModifiers] = useState<
    Record<string, { name: string; priceDelta: number }>
  >(() => {
    if (!item?.modifiers) return {};
    const defaults: Record<string, { name: string; priceDelta: number }> = {};
    item.modifiers.forEach((group) => {
      if (group.required && group.options[0]) {
        defaults[group.id] = {
          name: group.options[0].name,
          priceDelta: group.options[0].priceDelta,
        };
      }
    });
    return defaults;
  });

  if (!item) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center p-6 text-center">
        <p className="text-neutral-600 font-medium mb-4">Dish not found.</p>
        <button
          type="button"
          onClick={() => router.push(`/${table}/categories`)}
          className="bg-[#FF6B00] text-white px-5 py-2.5 rounded-xl font-semibold text-sm"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  const modDelta = Object.values(selectedModifiers).reduce(
    (sum, m) => sum + m.priceDelta,
    0
  );
  const total = (item.price + modDelta) * quantity;

  const handleAdd = () => {
    addToCart(item, quantity, selectedModifiers, note);
    router.push(`/${table}/categories`);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-white pb-24">
      {/* Hero Image */}
      <div className="relative h-64 bg-neutral-200">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Back"
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/95 text-neutral-800 flex items-center justify-center shadow-md active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Floating Quantity Stepper */}
        <div className="absolute -bottom-5 right-5 bg-white rounded-full shadow-lg border border-neutral-100 flex items-center gap-3 px-3 py-1.5">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-bold text-sm w-4 text-center">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Dish Info */}
      <div className="px-5 pt-8 space-y-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-xl font-bold text-neutral-900">{item.name}</h1>
            <span className="text-lg font-bold text-[#FF6B00] shrink-0">
              {item.price.toFixed(2)} {RESTAURANT_INFO.currency}
            </span>
          </div>
          {item.description && (
            <p className="text-sm text-neutral-500 mt-2 leading-relaxed">
              {item.description}
            </p>
          )}
        </div>

        {/* Modifiers */}
        {item.modifiers?.map((group) => (
          <div key={group.id} className="space-y-2.5 pt-2 border-t border-neutral-100">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-neutral-900">
                {group.name}
              </h2>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
                {group.required ? "Required" : "Optional"}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.options.map((opt) => {
                const isSelected = selectedModifiers[group.id]?.name === opt.name;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setSelectedModifiers((prev) => ({
                        ...prev,
                        [group.id]: {
                          name: opt.name,
                          priceDelta: opt.priceDelta,
                        },
                      }))
                    }
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      isSelected
                        ? "bg-neutral-900 text-white border-neutral-900 shadow-sm"
                        : "bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100"
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#FF851B]" />}
                    <span>{opt.name}</span>
                    {opt.priceDelta > 0 && (
                      <span
                        className={
                          isSelected ? "text-amber-300" : "text-neutral-500"
                        }
                      >
                        (+{opt.priceDelta.toFixed(2)} {RESTAURANT_INFO.currency})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Order Note */}
        <div className="space-y-2 pt-2 border-t border-neutral-100">
          <div className="flex items-center justify-between">
            <label
              htmlFor="order-note"
              className="text-sm font-bold text-neutral-900"
            >
              Order note
            </label>
            <span className="text-[11px] font-medium text-neutral-400">
              Optional
            </span>
          </div>
          <textarea
            id="order-note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. No onions, extra spicy, lemon on the side..."
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:bg-white"
          />
        </div>
      </div>

      {/* Sticky Add Button */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-neutral-100 p-4">
        <button
          type="button"
          onClick={handleAdd}
          className="w-full bg-[#FF4D2D] hover:bg-[#e84325] text-white font-bold py-3.5 rounded-2xl shadow-md flex items-center justify-between px-5 active:scale-[0.99] transition-transform"
        >
          <span>Add to list</span>
          <span>
            {total.toFixed(2)} {RESTAURANT_INFO.currency}
          </span>
        </button>
      </div>
    </div>
  );
}

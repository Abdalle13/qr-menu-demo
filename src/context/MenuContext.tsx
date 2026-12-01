"use client";

import React, { createContext, useContext, useState } from "react";
import { MenuItem } from "@/data/menu";

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  quantity: number;
  selectedModifiers: Record<string, { name: string; priceDelta: number }>;
  note: string;
  unitPrice: number;
}

interface MenuContextValue {
  cart: CartItem[];
  totalItems: number;
  totalPrice: number;
  toastMessage: string | null;
  addToCart: (
    item: MenuItem,
    quantity: number,
    selectedModifiers: Record<string, { name: string; priceDelta: number }>,
    note: string
  ) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  updateNote: (cartKey: string, note: string) => void;
  clearCart: () => void;
  showToast: (msg: string) => void;
}

const MenuContext = createContext<MenuContextValue | undefined>(undefined);

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const addToCart = (
    item: MenuItem,
    quantity: number,
    selectedModifiers: Record<string, { name: string; priceDelta: number }>,
    note: string
  ) => {
    const modTotal = Object.values(selectedModifiers).reduce(
      (sum, m) => sum + m.priceDelta,
      0
    );
    const unitPrice = item.price + modTotal;
    const modKey = Object.entries(selectedModifiers)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}:${v.name}`)
      .join("|");
    const cartKey = `${item.id}__${modKey}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey
            ? {
                ...c,
                quantity: c.quantity + quantity,
                note: note || c.note,
              }
            : c
        );
      }
      return [
        ...prev,
        {
          cartKey,
          item,
          quantity,
          selectedModifiers,
          note,
          unitPrice,
        },
      ];
    });
    showToast(`${item.name} added`);
  };

  const updateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const updateNote = (cartKey: string, note: string) => {
    setCart((prev) =>
      prev.map((c) => (c.cartKey === cartKey ? { ...c, note } : c))
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, c) => sum + c.quantity, 0);
  const totalPrice = cart.reduce((sum, c) => sum + c.unitPrice * c.quantity, 0);

  return (
    <MenuContext.Provider
      value={{
        cart,
        totalItems,
        totalPrice,
        toastMessage,
        addToCart,
        updateQuantity,
        updateNote,
        clearCart,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] bg-neutral-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 whitespace-nowrap animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) {
    throw new Error("useMenu must be used within a MenuProvider");
  }
  return ctx;
}

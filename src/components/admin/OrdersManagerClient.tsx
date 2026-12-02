"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Clock, ChefHat, CheckCircle2, Banknote } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface OrderItemRow {
  id: string;
  item_name: string;
  unit_price: number;
  quantity: number;
  selected_modifiers: Record<string, { name: string }>;
  note: string | null;
}

interface OrderRow {
  id: string;
  table_code: string;
  status: string;
  payment_method: string;
  total_amount: number;
  created_at: string;
  order_items: OrderItemRow[];
}

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  preparing: "bg-blue-100 text-blue-800",
  ready: "bg-emerald-100 text-emerald-800",
  served: "bg-teal-100 text-teal-800",
  paid: "bg-neutral-200 text-neutral-700",
  cancelled: "bg-red-100 text-red-700",
};

export function OrdersManagerClient() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("active");
  const [paymentChoice, setPaymentChoice] = useState<Record<string, string>>({});

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/orders", { cache: "no-store" });
      const json = await res.json();
      if (json.orders) setOrders(json.orders);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();

    const supabase = createClient();
    const channel = supabase
      .channel("orders-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "orders" },
        () => {
          fetchOrders();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchOrders]);

  const updateOrder = async (
    id: string,
    updates: { status?: string; payment_method?: string }
  ) => {
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...updates }),
    });
    const json = await res.json();
    if (json.order) {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? json.order : o))
      );
    }
  };

  const filtered = orders.filter((o) => {
    if (filter === "active") {
      return ["pending", "preparing", "ready", "served"].includes(o.status);
    }
    if (filter === "all") return true;
    return o.status === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">
            Live Kitchen & Orders
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            New table orders appear here automatically in real time.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchOrders}
          className="inline-flex items-center gap-2 bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-700 text-xs font-semibold px-4 py-2.5 rounded-xl"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {[
          { key: "active", label: "Active Kitchen" },
          { key: "pending", label: "Pending" },
          { key: "preparing", label: "Preparing" },
          { key: "ready", label: "Ready" },
          { key: "paid", label: "Paid" },
          { key: "all", label: "All Orders" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors ${
              filter === tab.key
                ? "bg-neutral-900 text-white"
                : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-sm text-neutral-500 border border-neutral-200/80">
          Loading orders...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center text-sm text-neutral-500 border border-neutral-200/80">
          No orders in this view yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((order) => {
            const selectedPay = paymentChoice[order.id] || "evc_plus";
            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-5 border border-neutral-200/80 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-neutral-900">
                        {order.table_code.replace(/-/g, " ")}
                      </span>
                      <span
                        className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                          STATUS_BADGE[order.status] || "bg-neutral-100"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <span className="text-base font-bold text-[#FF6B00]">
                      ${Number(order.total_amount).toFixed(2)}
                    </span>
                  </div>

                  <p className="text-[11px] text-neutral-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(order.created_at).toLocaleString()}
                    {order.payment_method !== "unpaid" && (
                      <span className="ml-2 font-semibold text-emerald-700 uppercase">
                        • Paid ({order.payment_method.replace("_", " ")})
                      </span>
                    )}
                  </p>

                  <div className="border-t border-neutral-100 pt-3 space-y-2">
                    {order.order_items?.map((item) => {
                      const mods = Object.values(item.selected_modifiers || {});
                      return (
                        <div key={item.id} className="text-sm">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-neutral-800">
                              {item.quantity}x {item.item_name}
                            </span>
                            <span className="text-xs font-semibold text-neutral-500">
                              ${(Number(item.unit_price) * item.quantity).toFixed(2)}
                            </span>
                          </div>
                          {mods.length > 0 && (
                            <p className="text-xs text-neutral-500">
                              Options: {mods.map((m) => m.name).join(", ")}
                            </p>
                          )}
                          {item.note && (
                            <p className="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md mt-1 inline-block">
                              Note: {item.note}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action Controls */}
                {order.status !== "paid" && order.status !== "cancelled" && (
                  <div className="pt-3 border-t border-neutral-100 space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {order.status === "pending" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateOrder(order.id, { status: "preparing" })
                          }
                          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 px-3 rounded-xl"
                        >
                          <ChefHat className="w-3.5 h-3.5" />
                          Start Preparing
                        </button>
                      )}
                      {(order.status === "pending" ||
                        order.status === "preparing") && (
                        <button
                          type="button"
                          onClick={() =>
                            updateOrder(order.id, { status: "ready" })
                          }
                          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 px-3 rounded-xl"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Mark Ready
                        </button>
                      )}
                      {order.status === "ready" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateOrder(order.id, { status: "served" })
                          }
                          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold py-2 px-3 rounded-xl"
                        >
                          Mark Served
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={selectedPay}
                        onChange={(e) =>
                          setPaymentChoice((prev) => ({
                            ...prev,
                            [order.id]: e.target.value,
                          }))
                        }
                        className="rounded-xl border border-neutral-200 bg-neutral-50 px-2.5 py-2 text-xs font-semibold text-neutral-700"
                      >
                        <option value="evc_plus">EVC Plus</option>
                        <option value="cash">Cash</option>
                        <option value="card">Card</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          updateOrder(order.id, {
                            status: "paid",
                            payment_method: selectedPay,
                          })
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold py-2 px-3 rounded-xl"
                      >
                        <Banknote className="w-3.5 h-3.5" />
                        Complete & Mark Paid
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Order id is required" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("*, order_items(*)")
    .eq("id", id)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({ order: data });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const tableCode = String(body.table_code || "Table-22").trim();
    const items = Array.isArray(body.items) ? body.items : [];

    if (items.length === 0) {
      return NextResponse.json(
        { error: "Order must contain at least one item" },
        { status: 400 }
      );
    }

    const admin = createAdminClient();
    const { data: restaurant } = await admin
      .from("restaurants")
      .select("id")
      .eq("slug", "al-bahr")
      .single();

    if (!restaurant) {
      return NextResponse.json(
        { error: "Restaurant not found" },
        { status: 404 }
      );
    }

    const totalAmount = items.reduce(
      (sum: number, item: { unit_price: number; quantity: number }) =>
        sum + Number(item.unit_price) * Number(item.quantity),
      0
    );

    const { data: order, error: orderErr } = await admin
      .from("orders")
      .insert({
        restaurant_id: restaurant.id,
        table_code: tableCode,
        status: "pending",
        payment_method: "unpaid",
        total_amount: Number(totalAmount.toFixed(2)),
      })
      .select("*")
      .single();

    if (orderErr || !order) {
      return NextResponse.json(
        { error: orderErr?.message || "Failed to create order" },
        { status: 500 }
      );
    }

    const orderItemsPayload = items.map(
      (item: {
        menu_item_id?: string;
        item_name: string;
        unit_price: number;
        quantity: number;
        selected_modifiers?: Record<string, unknown>;
        note?: string;
      }) => ({
        order_id: order.id,
        menu_item_id: item.menu_item_id || null,
        item_name: item.item_name,
        unit_price: Number(item.unit_price),
        quantity: Number(item.quantity),
        selected_modifiers: item.selected_modifiers || {},
        note: item.note || null,
      })
    );

    const { error: itemsErr } = await admin
      .from("order_items")
      .insert(orderItemsPayload);

    if (itemsErr) {
      return NextResponse.json({ error: itemsErr.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, order });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to submit order";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

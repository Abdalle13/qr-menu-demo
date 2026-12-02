import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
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

    const { data, error } = await admin
      .from("feedback")
      .insert({
        restaurant_id: restaurant.id,
        table_code: String(body.table_code || "Table-22"),
        first_visit: body.first_visit !== false,
        hygiene_rating: Number(body.hygiene_rating || 5),
        satisfaction_rating: Number(body.satisfaction_rating || 5),
        revisit_rating: Number(body.revisit_rating || 5),
        comment: body.comment ? String(body.comment).trim() : null,
        customer_name: body.customer_name
          ? String(body.customer_name).trim()
          : null,
        customer_phone: body.customer_phone
          ? String(body.customer_phone).trim()
          : null,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true, feedback: data });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save feedback";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

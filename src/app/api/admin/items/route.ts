import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/supabase/server";

function toSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("menu_items")
    .select("*, categories(id, name)")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ items: data });
}

export async function POST(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const name = String(body.name || "").trim();
  const categoryId = String(body.category_id || "").trim();
  const price = Number(body.price);

  if (!name || !categoryId || Number.isNaN(price)) {
    return NextResponse.json(
      { error: "Name, category, and valid price are required" },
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
    return NextResponse.json({ error: "Restaurant not found" }, { status: 404 });
  }

  const slug = `${toSlug(name)}-${Date.now().toString(36)}`;
  const { data, error } = await admin
    .from("menu_items")
    .insert({
      restaurant_id: restaurant.id,
      category_id: categoryId,
      slug,
      name,
      description: body.description || null,
      price,
      image_url: body.image_url || null,
      badge: body.badge || null,
      is_available: body.is_available !== false,
    })
    .select("*, categories(id, name)")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ item: data });
}

export async function PATCH(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const id = String(body.id || "").trim();
  if (!id) {
    return NextResponse.json({ error: "Item id is required" }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (typeof body.name === "string") updates.name = body.name.trim();
  if (typeof body.description === "string") updates.description = body.description.trim();
  if (typeof body.category_id === "string") updates.category_id = body.category_id;
  if (body.price !== undefined) updates.price = Number(body.price);
  if (typeof body.image_url === "string") updates.image_url = body.image_url;
  if (typeof body.badge === "string") updates.badge = body.badge.trim() || null;
  if (typeof body.is_available === "boolean") updates.is_available = body.is_available;

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("menu_items")
    .update(updates)
    .eq("id", id)
    .select("*, categories(id, name)")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ item: data });
}

export async function DELETE(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing item id" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { error } = await admin.from("menu_items").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

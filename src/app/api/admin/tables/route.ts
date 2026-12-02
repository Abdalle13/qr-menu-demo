import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getAuthenticatedUser } from "@/lib/supabase/server";

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("restaurant_tables")
    .select("*")
    .order("code", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ tables: data });
}

export async function POST(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const label = String(body.label || "").trim();
  if (!label) {
    return NextResponse.json(
      { error: "Table label is required" },
      { status: 400 }
    );
  }

  const code =
    String(body.code || "")
      .trim()
      .replace(/\s+/g, "-") || label.replace(/\s+/g, "-");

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
    .from("restaurant_tables")
    .insert({
      restaurant_id: restaurant.id,
      code,
      label,
      is_active: true,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ table: data });
}

export async function PATCH(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const id = String(body.id || "").trim();
  if (!id) {
    return NextResponse.json({ error: "Table id is required" }, { status: 400 });
  }

  const { data, error } = await adminUpdateTable(id, Boolean(body.is_active));
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ table: data });
}

async function adminUpdateTable(id: string, is_active: boolean) {
  const admin = createAdminClient();
  return admin
    .from("restaurant_tables")
    .update({ is_active })
    .eq("id", id)
    .select("*")
    .single();
}

export async function DELETE(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing table id" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { error } = await admin
    .from("restaurant_tables")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

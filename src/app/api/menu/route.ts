import { NextResponse } from "next/server";
import { getLiveMenuData } from "@/lib/live-menu";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getLiveMenuData();
    return NextResponse.json(data);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load menu";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

import { createAdminClient } from "@/lib/supabase/admin";
import { CATEGORIES, MENU_ITEMS, RESTAURANT_INFO } from "@/data/menu";

const DEFAULT_TABLES = [
  { code: "Table-01", label: "Table 01" },
  { code: "Table-05", label: "Table 05" },
  { code: "Table-12", label: "Table 12" },
  { code: "Table-22", label: "Table 22" },
  { code: "VIP-01", label: "VIP 01" },
];

export async function seedDatabase() {
  const supabase = createAdminClient();

  const { data: restaurant, error: restError } = await supabase
    .from("restaurants")
    .upsert(
      {
        slug: "al-bahr",
        name: RESTAURANT_INFO.name,
        tagline: RESTAURANT_INFO.tagline,
        welcome_headline: RESTAURANT_INFO.welcomeHeadline,
        hours: RESTAURANT_INFO.hours,
        location: RESTAURANT_INFO.location,
        currency: RESTAURANT_INFO.currency,
        banner_images: RESTAURANT_INFO.bannerImages,
      },
      { onConflict: "slug" }
    )
    .select("id")
    .single();

  if (restError || !restaurant) {
    throw new Error(`Failed to upsert restaurant: ${restError?.message}`);
  }

  const restaurantId = restaurant.id;

  // Seed tables
  for (const tbl of DEFAULT_TABLES) {
    await supabase.from("restaurant_tables").upsert(
      {
        restaurant_id: restaurantId,
        code: tbl.code,
        label: tbl.label,
        is_active: true,
      },
      { onConflict: "restaurant_id,code" }
    );
  }

  // Seed categories & keep slug -> id map
  const categoryIdBySlug: Record<string, string> = {};
  for (let i = 0; i < CATEGORIES.length; i++) {
    const cat = CATEGORIES[i];
    const { data: catRow, error: catErr } = await supabase
      .from("categories")
      .upsert(
        {
          restaurant_id: restaurantId,
          slug: cat.id,
          name: cat.name,
          image_url: cat.image,
          accent_color: cat.accentColor,
          sort_order: i,
        },
        { onConflict: "restaurant_id,slug" }
      )
      .select("id")
      .single();

    if (catErr || !catRow) {
      throw new Error(`Failed to upsert category ${cat.name}: ${catErr?.message}`);
    }
    categoryIdBySlug[cat.id] = catRow.id;
  }

  // Seed menu items & modifiers
  for (let i = 0; i < MENU_ITEMS.length; i++) {
    const item = MENU_ITEMS[i];
    const categoryId = categoryIdBySlug[item.categoryId];
    if (!categoryId) continue;

    const { data: itemRow, error: itemErr } = await supabase
      .from("menu_items")
      .upsert(
        {
          restaurant_id: restaurantId,
          category_id: categoryId,
          slug: item.id,
          name: item.name,
          description: item.description ?? null,
          price: item.price,
          image_url: item.image,
          badge: item.badge ?? null,
          is_available: true,
          sort_order: i,
        },
        { onConflict: "restaurant_id,slug" }
      )
      .select("id")
      .single();

    if (itemErr || !itemRow) {
      throw new Error(`Failed to upsert item ${item.name}: ${itemErr?.message}`);
    }

    if (item.modifiers && item.modifiers.length > 0) {
      await supabase
        .from("modifier_groups")
        .delete()
        .eq("menu_item_id", itemRow.id);

      for (const mod of item.modifiers) {
        await supabase.from("modifier_groups").insert({
          menu_item_id: itemRow.id,
          name: mod.name,
          is_required: Boolean(mod.required),
          options: mod.options,
        });
      }
    }
  }

  return {
    restaurantId,
    categoriesCount: CATEGORIES.length,
    itemsCount: MENU_ITEMS.length,
    tablesCount: DEFAULT_TABLES.length,
  };
}

import { createAdminClient } from "@/lib/supabase/admin";
import { Category, MenuItem, RESTAURANT_INFO } from "@/data/menu";

export interface LiveTable {
  id: string;
  code: string;
  label: string;
  is_active: boolean;
}

export interface LiveMenuData {
  restaurant: {
    id?: string;
    name: string;
    tagline: string;
    welcomeHeadline: string;
    hours: string;
    location: string;
    currency: string;
    bannerImages: string[];
  };
  categories: Category[];
  items: MenuItem[];
  tables: LiveTable[];
}

export async function getLiveMenuData(): Promise<LiveMenuData> {
  const admin = createAdminClient();

  const { data: restaurant } = await admin
    .from("restaurants")
    .select("*")
    .eq("slug", "al-bahr")
    .single();

  if (!restaurant) {
    return {
      restaurant: RESTAURANT_INFO,
      categories: [],
      items: [],
      tables: [],
    };
  }

  const [{ data: catRows }, { data: itemRows }, { data: modRows }, { data: tableRows }] =
    await Promise.all([
      admin
        .from("categories")
        .select("*")
        .eq("restaurant_id", restaurant.id)
        .order("sort_order", { ascending: true }),
      admin
        .from("menu_items")
        .select("*")
        .eq("restaurant_id", restaurant.id)
        .eq("is_available", true)
        .order("sort_order", { ascending: true }),
      admin.from("modifier_groups").select("*"),
      admin
        .from("restaurant_tables")
        .select("*")
        .eq("restaurant_id", restaurant.id)
        .eq("is_active", true)
        .order("code", { ascending: true }),
    ]);

  const modifiersByItem = new Map<string, MenuItem["modifiers"]>();
  for (const mod of modRows || []) {
    const list = modifiersByItem.get(mod.menu_item_id) || [];
    list.push({
      id: mod.id,
      name: mod.name,
      required: Boolean(mod.is_required),
      options: Array.isArray(mod.options) ? mod.options : [],
    });
    modifiersByItem.set(mod.menu_item_id, list);
  }

  const categories: Category[] = (catRows || []).map((c) => ({
    id: c.id,
    name: c.name,
    image:
      c.image_url ||
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
    accentColor: c.accent_color || "#FFF3E0",
  }));

  const items: MenuItem[] = (itemRows || []).map((i) => ({
    id: i.slug || i.id,
    dbId: i.id,
    categoryId: i.category_id,
    name: i.name,
    description: i.description || undefined,
    price: Number(i.price),
    image:
      i.image_url ||
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80",
    badge: i.badge || undefined,
    modifiers: modifiersByItem.get(i.id),
  })) as MenuItem[];

  return {
    restaurant: {
      id: restaurant.id,
      name: restaurant.name,
      tagline: restaurant.tagline || RESTAURANT_INFO.tagline,
      welcomeHeadline:
        restaurant.welcome_headline || RESTAURANT_INFO.welcomeHeadline,
      hours: restaurant.hours || RESTAURANT_INFO.hours,
      location: restaurant.location || RESTAURANT_INFO.location,
      currency: restaurant.currency || RESTAURANT_INFO.currency,
      bannerImages:
        Array.isArray(restaurant.banner_images) &&
        restaurant.banner_images.length > 0
          ? restaurant.banner_images
          : RESTAURANT_INFO.bannerImages,
    },
    categories,
    items,
    tables: (tableRows || []).map((t) => ({
      id: t.id,
      code: t.code,
      label: t.label,
      is_active: t.is_active,
    })),
  };
}

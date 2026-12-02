"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  X,
  Search,
  CheckCircle2,
  XCircle,
} from "lucide-react";

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
}

interface MenuItemRow {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  badge: string | null;
  is_available: boolean;
  categories?: { id: string; name: string } | null;
}

export function MenuManagerClient() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [items, setItems] = useState<MenuItemRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [addingCategory, setAddingCategory] = useState(false);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItemRow | null>(null);
  const [formName, setFormName] = useState("");
  const [formCategoryId, setFormCategoryId] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formBadge, setFormBadge] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [catRes, itemRes] = await Promise.all([
        fetch("/api/admin/categories"),
        fetch("/api/admin/items"),
      ]);
      const catJson = await catRes.json();
      const itemJson = await itemRes.json();
      if (catJson.categories) setCategories(catJson.categories);
      if (itemJson.items) setItems(itemJson.items);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    setAddingCategory(true);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCategoryName.trim() }),
      });
      const json = await res.json();
      if (json.category) {
        setCategories((prev) => [...prev, json.category]);
        setNewCategoryName("");
      }
    } finally {
      setAddingCategory(false);
    }
  };

  const handleDeleteCategory = async (id: string, name: string) => {
    if (!confirm(`Delete category "${name}" and all its dishes?`)) return;
    const res = await fetch(`/api/admin/categories?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
      setItems((prev) => prev.filter((i) => i.category_id !== id));
      if (selectedCategory === id) setSelectedCategory("all");
    }
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormName("");
    setFormCategoryId(
      selectedCategory !== "all" ? selectedCategory : categories[0]?.id || ""
    );
    setFormPrice("");
    setFormDescription("");
    setFormBadge("");
    setFormImageUrl("");
    setError(null);
    setModalOpen(true);
  };

  const openEditModal = (item: MenuItemRow) => {
    setEditingItem(item);
    setFormName(item.name);
    setFormCategoryId(item.category_id);
    setFormPrice(String(item.price));
    setFormDescription(item.description || "");
    setFormBadge(item.badge || "");
    setFormImageUrl(item.image_url || "");
    setError(null);
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Image upload failed");
      } else if (json.url) {
        setFormImageUrl(json.url);
      }
    } catch {
      setError("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      id: editingItem?.id,
      name: formName.trim(),
      category_id: formCategoryId,
      price: Number(formPrice),
      description: formDescription.trim(),
      badge: formBadge.trim(),
      image_url: formImageUrl.trim(),
    };

    try {
      const res = await fetch("/api/admin/items", {
        method: editingItem ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to save dish");
        return;
      }

      if (editingItem) {
        setItems((prev) =>
          prev.map((i) => (i.id === editingItem.id ? json.item : i))
        );
      } else {
        setItems((prev) => [json.item, ...prev]);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleAvailability = async (item: MenuItemRow) => {
    const nextVal = !item.is_available;
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, is_available: nextVal } : i))
    );

    const res = await fetch("/api/admin/items", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, is_available: nextVal }),
    });
    if (!res.ok) {
      setItems((prev) =>
        prev.map((i) =>
          i.id === item.id ? { ...i, is_available: !nextVal } : i
        )
      );
    }
  };

  const handleDeleteItem = async (item: MenuItemRow) => {
    if (!confirm(`Delete "${item.name}"?`)) return;
    const res = await fetch(`/api/admin/items?id=${encodeURIComponent(item.id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== item.id));
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesCat =
      selectedCategory === "all" || item.category_id === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description?.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Menu Manager</h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            Add dishes, upload photos, update prices, or mark items Sold Out.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#e56000] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add New Dish
        </button>
      </div>

      {/* Add Category + Search */}
      <div className="grid md:grid-cols-2 gap-4">
        <form
          onSubmit={handleAddCategory}
          className="bg-white rounded-2xl p-3.5 border border-neutral-200/80 flex items-center gap-2"
        >
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="New category name (e.g. GRILLED FISH)"
            className="flex-1 text-sm bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
          />
          <button
            type="submit"
            disabled={addingCategory || !newCategoryName.trim()}
            className="bg-neutral-900 hover:bg-neutral-800 disabled:opacity-50 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shrink-0"
          >
            Add Category
          </button>
        </form>

        <div className="bg-white rounded-2xl p-3.5 border border-neutral-200/80 relative flex items-center">
          <Search className="w-4 h-4 text-neutral-400 ml-2 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dishes..."
            className="w-full text-sm px-3 py-1.5 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors ${
            selectedCategory === "all"
              ? "bg-neutral-900 text-white"
              : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-50"
          }`}
        >
          All ({items.length})
        </button>
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-l-full text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? "bg-neutral-900 text-white"
                  : "bg-white border border-r-0 border-neutral-200 text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              {cat.name}
            </button>
            <button
              type="button"
              onClick={() => handleDeleteCategory(cat.id, cat.name)}
              title={`Delete ${cat.name}`}
              className={`px-2 py-1.5 rounded-r-full text-xs transition-colors ${
                selectedCategory === cat.id
                  ? "bg-neutral-800 text-neutral-300 hover:text-red-400"
                  : "bg-white border border-neutral-200 text-neutral-400 hover:text-red-600"
              }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Items List */}
      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-sm text-neutral-500 border border-neutral-200/80">
          Loading menu items...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center text-sm text-neutral-500 border border-neutral-200/80">
          No dishes found. Click &ldquo;Add New Dish&rdquo; to create one.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl p-4 border shadow-xs flex flex-col justify-between gap-3 ${
                item.is_available
                  ? "border-neutral-200/80"
                  : "border-red-200 bg-red-50/20 opacity-80"
              }`}
            >
              <div className="flex gap-3">
                <img
                  src={
                    item.image_url ||
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80"
                  }
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 bg-neutral-100"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF6B00]">
                    {item.categories?.name || "Uncategorized"}
                  </p>
                  <h3 className="font-bold text-sm text-neutral-900 truncate mt-0.5">
                    {item.name}
                  </h3>
                  <p className="text-sm font-bold text-neutral-800 mt-1">
                    ${Number(item.price).toFixed(2)}
                  </p>
                  {item.description && (
                    <p className="text-xs text-neutral-500 line-clamp-2 mt-1">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-neutral-100 gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleAvailability(item)}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                    item.is_available
                      ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      : "bg-red-100 text-red-700 hover:bg-red-200"
                  }`}
                >
                  {item.is_available ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Available
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" />
                      Sold Out
                    </>
                  )}
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    aria-label="Edit"
                    className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteItem(item)}
                    aria-label="Delete"
                    className="p-2 rounded-lg text-neutral-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Dish Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-xl max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-neutral-900">
                {editingItem ? "Edit Dish" : "Add New Dish"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-medium px-3.5 py-2.5 rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSaveItem} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-700">
                    Dish Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Grilled Lobster"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-700">
                    Category *
                  </label>
                  <select
                    required
                    value={formCategoryId}
                    onChange={(e) => setFormCategoryId(e.target.value)}
                    className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-700">
                    Price (USD) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder="14.50"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-700">
                    Badge (Optional)
                  </label>
                  <input
                    type="text"
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    placeholder="Chef's Choice"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-neutral-700">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Short description of ingredients or preparation..."
                  className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-neutral-700 block">
                  Dish Photo
                </label>
                <div className="flex items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    {uploading ? "Uploading..." : "Upload Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      disabled={uploading}
                    />
                  </label>
                  <input
                    type="url"
                    value={formImageUrl}
                    onChange={(e) => setFormImageUrl(e.target.value)}
                    placeholder="Or paste image URL..."
                    className="flex-1 rounded-xl border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                  />
                </div>
                {formImageUrl && (
                  <img
                    src={formImageUrl}
                    alt="Preview"
                    className="w-full h-32 object-cover rounded-xl border border-neutral-200 mt-2"
                  />
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-neutral-600 hover:bg-neutral-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="bg-[#FF6B00] hover:bg-[#e56000] disabled:opacity-60 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-xs"
                >
                  {saving ? "Saving..." : editingItem ? "Save Changes" : "Create Dish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

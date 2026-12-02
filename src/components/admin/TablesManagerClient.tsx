"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { Plus, Trash2, Download, ExternalLink } from "lucide-react";

interface TableRow {
  id: string;
  code: string;
  label: string;
  is_active: boolean;
}

export function TablesManagerClient() {
  const [tables, setTables] = useState<TableRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [newLabel, setNewLabel] = useState("");
  const [adding, setAdding] = useState(false);
  const [origin, setOrigin] = useState("https://qr-menudem.netlify.app");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
    fetchTables();
  }, []);

  const fetchTables = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/tables");
      const json = await res.json();
      if (json.tables) setTables(json.tables);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    setAdding(true);
    try {
      const res = await fetch("/api/admin/tables", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ label: newLabel.trim() }),
      });
      const json = await res.json();
      if (json.table) {
        setTables((prev) => [...prev, json.table]);
        setNewLabel("");
      }
    } finally {
      setAdding(false);
    }
  };

  const handleToggle = async (tbl: TableRow) => {
    const nextVal = !tbl.is_active;
    setTables((prev) =>
      prev.map((t) => (t.id === tbl.id ? { ...t, is_active: nextVal } : t))
    );
    await fetch("/api/admin/tables", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: tbl.id, is_active: nextVal }),
    });
  };

  const handleDelete = async (tbl: TableRow) => {
    if (!confirm(`Delete ${tbl.label}?`)) return;
    const res = await fetch(`/api/admin/tables?id=${encodeURIComponent(tbl.id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setTables((prev) => prev.filter((t) => t.id !== tbl.id));
    }
  };

  const handleDownloadQr = (code: string) => {
    const svgEl = document.getElementById(`qr-svg-${code}`);
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgEl);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${code}-qr.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">
          Tables & QR Codes
        </h1>
        <p className="text-sm text-neutral-500 mt-0.5">
          Create restaurant tables and download printable QR codes for each
          table.
        </p>
      </div>

      <form
        onSubmit={handleAddTable}
        className="bg-white rounded-2xl p-4 border border-neutral-200/80 flex items-center gap-3 max-w-md"
      >
        <input
          type="text"
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          placeholder="New table name (e.g. Table 23)"
          className="flex-1 text-sm bg-neutral-50 border border-neutral-200 rounded-xl px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
        />
        <button
          type="submit"
          disabled={adding || !newLabel.trim()}
          className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#e56000] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Table
        </button>
      </form>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-sm text-neutral-500 border border-neutral-200/80">
          Loading tables...
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tables.map((tbl) => {
            const tableUrl = `${origin}/${encodeURIComponent(tbl.code)}/welcome`;
            return (
              <div
                key={tbl.id}
                className={`bg-white rounded-2xl p-5 border shadow-xs flex flex-col items-center text-center gap-3 ${
                  tbl.is_active
                    ? "border-neutral-200/80"
                    : "border-neutral-200 opacity-60"
                }`}
              >
                <div className="w-full flex items-center justify-between">
                  <span className="font-bold text-sm text-neutral-900">
                    {tbl.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggle(tbl)}
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                      tbl.is_active
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-neutral-100 text-neutral-500"
                    }`}
                  >
                    {tbl.is_active ? "Active" : "Inactive"}
                  </button>
                </div>

                <div className="p-3 bg-white rounded-2xl border border-neutral-200">
                  <QRCodeSVG
                    id={`qr-svg-${tbl.code}`}
                    value={tableUrl}
                    size={140}
                    level="M"
                  />
                </div>

                <p className="text-[11px] text-neutral-400 break-all line-clamp-1">
                  /{tbl.code}/welcome
                </p>

                <div className="w-full flex items-center gap-2 pt-2 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => handleDownloadQr(tbl.code)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold py-2 rounded-xl"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download QR
                  </button>
                  <Link
                    href={`/${encodeURIComponent(tbl.code)}/welcome`}
                    target="_blank"
                    className="p-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700"
                    title="Open table menu"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(tbl)}
                    className="p-2 rounded-xl text-neutral-400 hover:bg-red-50 hover:text-red-600"
                    title="Delete table"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Star, MessageSquareHeart } from "lucide-react";

interface FeedbackRow {
  id: string;
  table_code: string;
  first_visit: boolean;
  hygiene_rating: number;
  satisfaction_rating: number;
  revisit_rating: number;
  comment: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  created_at: string;
}

export function FeedbackInboxClient() {
  const [reviews, setReviews] = useState<FeedbackRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/feedback", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (json.feedback) setReviews(json.feedback);
      })
      .finally(() => setLoading(false));
  }, []);

  const avgSatisfaction =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.satisfaction_rating, 0) /
          reviews.length
        ).toFixed(1)
      : "—";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">
            Customer Feedback
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            Ratings and comments submitted from the Evaluate Us page.
          </p>
        </div>

        <div className="bg-white rounded-2xl px-4 py-2.5 border border-neutral-200/80 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
          <div>
            <p className="text-sm font-bold text-neutral-900">
              {avgSatisfaction} / 5.0
            </p>
            <p className="text-[11px] text-neutral-500">
              Avg. Satisfaction ({reviews.length} reviews)
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-sm text-neutral-500 border border-neutral-200/80">
          Loading feedback...
        </div>
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center text-sm text-neutral-500 border border-neutral-200/80 space-y-2">
          <MessageSquareHeart className="w-8 h-8 text-neutral-300 mx-auto" />
          <p>No customer evaluations yet.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-5 border border-neutral-200/80 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-neutral-900">
                  {rev.customer_name || "Guest"} •{" "}
                  <span className="text-[#FF6B00]">
                    {rev.table_code.replace(/-/g, " ")}
                  </span>
                </span>
                <span className="text-[11px] text-neutral-400">
                  {new Date(rev.created_at).toLocaleDateString()}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs bg-neutral-50 rounded-xl p-2.5">
                <div>
                  <span className="text-neutral-500 block">Hygiene</span>
                  <span className="font-bold text-neutral-900">
                    {rev.hygiene_rating}/5
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Satisfaction</span>
                  <span className="font-bold text-neutral-900">
                    {rev.satisfaction_rating}/5
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Revisit</span>
                  <span className="font-bold text-neutral-900">
                    {rev.revisit_rating}/5
                  </span>
                </div>
              </div>

              {rev.comment && (
                <p className="text-sm text-neutral-700 leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              )}

              <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-1">
                <span>{rev.first_visit ? "First-time visitor" : "Returning guest"}</span>
                {rev.customer_phone && <span>{rev.customer_phone}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Star, CheckCircle2 } from "lucide-react";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";
import { useMenu } from "@/context/MenuContext";

function StarRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium text-neutral-800">{label}</p>
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            aria-label={`${star} stars`}
            className="p-0.5 active:scale-90 transition-transform"
          >
            <Star
              className={`w-6 h-6 ${
                star <= value
                  ? "text-amber-400 fill-amber-400"
                  : "text-neutral-300"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FeedbackPage() {
  const params = useParams<{ table: string }>();
  const router = useRouter();
  const table = params?.table || "Table-22";
  const { showToast } = useMenu();

  const [firstVisit, setFirstVisit] = useState<"yes" | "no">("yes");
  const [hygiene, setHygiene] = useState(5);
  const [satisfaction, setSatisfaction] = useState(5);
  const [revisit, setRevisit] = useState(5);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table_code: decodeURIComponent(table),
          first_visit: firstVisit === "yes",
          hygiene_rating: hygiene,
          satisfaction_rating: satisfaction,
          revisit_rating: revisit,
          comment,
          customer_name: name,
          customer_phone: phone,
        }),
      });
      if (res.ok) {
        setSaved(true);
        showToast("Thank you for your feedback!");
      } else {
        showToast("Could not save feedback");
      }
    } catch {
      showToast("Network error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-neutral-50">
      <TopHeader
        table={table}
        backHref={`/${table}/welcome`}
        title="Customer Feedback"
      />

      <main className="flex-1 px-4 py-5">
        {saved ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-sm border border-neutral-100 space-y-3 mt-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h2 className="text-lg font-bold text-neutral-900">
              Thank You!
            </h2>
            <p className="text-xs text-neutral-500">
              Your evaluation has been recorded and helps us serve you better.
            </p>
            <button
              type="button"
              onClick={() => router.push(`/${table}/categories`)}
              className="bg-[#FF6B00] text-white text-sm font-semibold px-6 py-2.5 rounded-2xl"
            >
              Back to Menu
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-5 shadow-xs border border-neutral-100 space-y-5"
          >
            <div className="space-y-2">
              <p className="text-sm font-semibold text-neutral-800">
                Visiting for the first time?
              </p>
              <div className="flex gap-2">
                {(["yes", "no"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFirstVisit(opt)}
                    className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-colors capitalize ${
                      firstVisit === opt
                        ? "bg-neutral-900 text-white border-neutral-900"
                        : "bg-neutral-50 text-neutral-700 border-neutral-200"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <StarRow
              label="How do you evaluate hygiene?"
              value={hygiene}
              onChange={setHygiene}
            />
            <StarRow
              label="What is your general satisfaction?"
              value={satisfaction}
              onChange={setSatisfaction}
            />
            <StarRow
              label="Would you consider visiting again?"
              value={revisit}
              onChange={setRevisit}
            />

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-800">
                Anything else you want to share?
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your comments..."
                className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone number"
                className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#FF4D2D] hover:bg-[#e84325] disabled:opacity-60 text-white font-bold py-3.5 rounded-2xl shadow-md transition-colors"
            >
              {submitting ? "Saving..." : "Save Feedback"}
            </button>
          </form>
        )}
      </main>

      <BottomNav table={table} />
    </div>
  );
}

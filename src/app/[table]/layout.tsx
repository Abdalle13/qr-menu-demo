import { Suspense } from "react";

export default function TableLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center bg-white">
          <div className="w-8 h-8 rounded-full border-3 border-[#FF6B00] border-t-transparent animate-spin" />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

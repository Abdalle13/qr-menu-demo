import { Suspense } from "react";

export default function TableLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-md bg-white shadow-xl relative flex flex-col">
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="w-8 h-8 rounded-full border-3 border-[#FF6B00] border-t-transparent animate-spin" />
          </div>
        }
      >
        {children}
      </Suspense>
    </div>
  );
}

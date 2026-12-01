export function RestaurantLogo({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  if (size === "sm") {
    return (
      <svg
        viewBox="0 0 36 36"
        className="w-7 h-7 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="17" fill="#FFFFFF" fillOpacity="0.18" />
        <path
          d="M9 18c3.5-4.5 8.5-4.5 13 0-4.5 4.5-9.5 4.5-13 0Z"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M22 18l5-3.5v7L22 18Z"
          fill="#FFFFFF"
        />
        <circle cx="13.5" cy="17.5" r="1.1" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center select-none">
      <svg
        viewBox="0 0 64 44"
        className={size === "lg" ? "w-14 h-10" : "w-11 h-8"}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 20c7-9 18-9 28 0-10 9-21 9-28 0Z"
          stroke="#FF6B00"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M40 20l11-7v14l-11-7Z"
          fill="#FF6B00"
        />
        <circle cx="21" cy="19" r="2" fill="#FF6B00" />
        <path
          d="M10 34c5-2.5 9-2.5 14 0s9 2.5 14 0 9-2.5 14 0"
          stroke="#1A1A1A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[10px] font-extrabold tracking-[0.18em] text-neutral-900 uppercase mt-0.5">
        AL-BAHR
      </span>
    </div>
  );
}

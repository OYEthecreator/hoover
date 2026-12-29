"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function FloatingDiscount() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="complementary"
      aria-label="15% off promotional ribbon"
      className="fixed bottom-0 left-0 z-40 pointer-events-none select-none"
    >
      {/* Fixed bottom-left diagonal triangular charcoal ribbon */}
      <div className="relative h-[104px] w-[104px] sm:h-[118px] sm:w-[118px] pointer-events-auto">
        <div
          className="absolute inset-0 bg-[#242424] shadow-[2px_-2px_16px_rgba(0,0,0,0.28)]"
          style={{ clipPath: "polygon(0 0, 0% 100%, 100% 100%)" }}
        />

        {/* Rotated 15% OFF label centered cleanly inside the diagonal triangle */}
        <span className="absolute bottom-[30px] left-[2px] sm:bottom-[36px] sm:left-[6px] rotate-45 origin-center text-[12px] sm:text-[14px] font-extrabold tracking-[0.04em] text-white whitespace-nowrap leading-none">
          15% OFF
        </span>

        {/* Small dismiss button */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss 15% OFF ribbon"
          className="focus-hoover absolute -top-2 left-2 sm:-top-2 sm:left-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#080808] shadow-md border border-[#EAEAEA] hover:bg-[#F3F3F3] transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

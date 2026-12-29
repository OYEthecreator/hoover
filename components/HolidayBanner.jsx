"use client";

function HolidayOrnaments() {
  return (
    <svg
      viewBox="0 0 120 84"
      className="h-[68px] w-[96px] sm:h-[78px] sm:w-[112px] md:h-[88px] md:w-[126px] shrink-0"
      aria-hidden="true"
    >
      {/* Hanging strings */}
      <line x1="34" y1="0" x2="34" y2="20" stroke="#F8D9E0" strokeWidth="1.8" />
      <line x1="80" y1="0" x2="80" y2="30" stroke="#FFFFFF" strokeWidth="1.8" />

      {/* Left ornament cap */}
      <rect x="28" y="18" width="12" height="6" rx="1.5" fill="#F5DCE2" />
      <circle
        cx="34"
        cy="16"
        r="2.5"
        fill="none"
        stroke="#F5DCE2"
        strokeWidth="1.5"
      />
      {/* Left white/pink ornament sphere */}
      <circle cx="34" cy="48" r="24" fill="#FFF7F9" />
      <path
        d="M14 44 C22 36, 46 36, 54 44"
        fill="none"
        stroke="#F2B6C4"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M12 52 C22 60, 46 60, 56 52"
        fill="none"
        stroke="#E991A5"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="26" cy="40" r="3" fill="#FFFFFF" opacity="0.9" />
      <circle cx="34" cy="48" r="3.5" fill="#F6C8D3" />

      {/* Right ornament cap */}
      <rect x="74" y="28" width="12" height="6" rx="1.5" fill="#FFFFFF" />
      <circle
        cx="80"
        cy="26"
        r="2.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      {/* Right pink/white ornament sphere */}
      <circle cx="80" cy="54" r="20" fill="#F9CDD8" />
      <path
        d="M62 50 C70 43, 90 43, 98 50"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M64 60 C72 66, 88 66, 96 60"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="72" cy="46" r="2.6" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

export default function HolidayBanner({ onCtaClick }) {
  return (
    <section
      id="holiday-deals"
      aria-label="Holiday deals promotion"
      className="w-full bg-[#A90020] text-white overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px] flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 md:px-10 py-0">
        {/* Left: Hanging decorative Christmas ornaments */}
        <div
          data-aos="fade-down"
          data-aos-duration="700"
          className="flex items-start self-start -mt-0.5 shrink-0"
        >
          <HolidayOrnaments />
        </div>

        {/* Right: Copy + White pill CTA */}
        <div
          data-aos="fade-left"
          data-aos-delay="100"
          className="flex flex-1 flex-col sm:flex-row items-start sm:items-center justify-center md:justify-between gap-2.5 sm:gap-6 py-4 sm:py-5"
        >
          <p className="text-[15px] sm:text-[18px] md:text-[22px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white max-w-[230px] sm:max-w-none">
            Shop Our Holiday Deals Today!
          </p>
          <button
            type="button"
            onClick={() => onCtaClick("#featured-products")}
            className="focus-hoover inline-flex shrink-0 items-center justify-center rounded-full bg-white hover:bg-[#F3F3F3] active:scale-[0.98] px-6 sm:px-8 py-2.5 sm:py-3 text-[13px] sm:text-[14px] md:text-[15px] font-bold text-[#CC0025] transition-all cursor-pointer"
          >
            Shop now
          </button>
        </div>
      </div>
    </section>
  );
}

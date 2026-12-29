export default function MetallicShield() {
  return (
    <div
      data-aos="zoom-in"
      data-aos-duration="750"
      className="relative mx-auto flex items-center justify-center w-[124px] h-[142px] sm:w-[144px] sm:h-[164px]"
      aria-hidden="true"
    >
      {/* Back radial glow */}
      <div className="absolute inset-2 rounded-full bg-[#CC0025]/35 blur-[28px]" />

      <svg
        viewBox="0 0 180 206"
        fill="none"
        className="relative z-10 h-full w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
      >
        <defs>
          {/* Outer crimson-rimmed metallic bevel */}
          <linearGradient id="shieldRim" x1="18" y1="8" x2="162" y2="196" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF5270" />
            <stop offset="28%" stopColor="#B80022" />
            <stop offset="62%" stopColor="#5E0818" />
            <stop offset="100%" stopColor="#E6193E" />
          </linearGradient>

          {/* Brushed dark gunmetal metallic face */}
          <linearGradient id="shieldMetal" x1="25" y1="16" x2="155" y2="188" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F525A" />
            <stop offset="24%" stopColor="#26282E" />
            <stop offset="52%" stopColor="#141519" />
            <stop offset="78%" stopColor="#2E2A33" />
            <stop offset="100%" stopColor="#100D13" />
          </linearGradient>

          {/* Left-side specular highlight sheen */}
          <linearGradient id="shieldSheen" x1="20" y1="20" x2="96" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Metallic inner crest */}
          <linearGradient id="shieldCrest" x1="65" y1="62" x2="115" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#D7D9DF" />
            <stop offset="100%" stopColor="#FF6B85" />
          </linearGradient>
        </defs>

        {/* Outer metallic bevel shield */}
        <path
          d="M90 10L160 36V96C160 144.5 129.8 180.8 90 196C50.2 180.8 20 144.5 20 96V36L90 10Z"
          fill="url(#shieldRim)"
        />

        {/* Recessed gunmetal shield body */}
        <path
          d="M90 20L150 42.5V95.5C150 138.2 124.2 170.4 90 184.5C55.8 170.4 30 138.2 30 95.5V42.5L90 20Z"
          fill="url(#shieldMetal)"
        />

        {/* Diagonal half metallic gloss highlight */}
        <path
          d="M90 20L30 42.5V95.5C30 138.2 55.8 170.4 90 184.5V20Z"
          fill="url(#shieldSheen)"
        />

        {/* Inner etched security line */}
        <path
          d="M90 32L139 50.5V94.5C139 130.6 117.7 158 90 170.2C62.3 158 41 130.6 41 94.5V50.5L90 32Z"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />

        {/* Subtle glowing ring behind emblem */}
        <circle
          cx="90"
          cy="98"
          r="30"
          fill="#CC0025"
          fillOpacity="0.16"
          stroke="rgba(255,82,112,0.45)"
          strokeWidth="1.5"
        />

        {/* Crisp metallic checkmark crest */}
        <path
          d="M75.5 98.5L85.8 108.8L106.5 87.5"
          stroke="url(#shieldCrest)"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Top jewel highlight */}
        <circle cx="90" cy="24" r="2.2" fill="#FFFFFF" fillOpacity="0.7" />
      </svg>
    </div>
  );
}

export default function DecorativeRibbons() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Top-left curved deep crimson ribbon */}
      <svg
        viewBox="0 0 900 420"
        fill="none"
        className="absolute -top-24 -left-40 w-[520px] sm:w-[700px] lg:w-[880px] opacity-60"
      >
        <defs>
          <linearGradient id="ribbonRedLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CC0025" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#7A0A1E" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2A050D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 280 C110 80, 340 40, 560 150 C690 215, 790 205, 920 120"
          stroke="url(#ribbonRedLeft)"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M-40 315 C140 120, 360 85, 595 190 C725 248, 825 232, 920 160"
          stroke="#CC0025"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
      </svg>

      {/* Bottom-right flowing burgundy ribbon */}
      <svg
        viewBox="0 0 920 460"
        fill="none"
        className="absolute -bottom-28 -right-44 w-[500px] sm:w-[680px] lg:w-[860px] opacity-60"
      >
        <defs>
          <linearGradient id="ribbonRedRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#CC0025" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#6D081B" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#22040B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M960 120 C760 280, 520 340, 290 220 C160 150, 70 165, -40 245"
          stroke="url(#ribbonRedRight)"
          strokeWidth="52"
          strokeLinecap="round"
        />
        <path
          d="M960 82 C745 242, 505 302, 260 185 C135 125, 45 140, -40 210"
          stroke="#FF3B5C"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
      </svg>

      {/* Subtle ambient glow behind hero shield */}
      <div className="absolute top-[110px] left-1/2 -translate-x-1/2 h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] rounded-full bg-[#CC0025]/18 blur-[95px]" />

      {/* Ultra-fine grid texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}

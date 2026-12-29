import Link from "next/link";
import { ShieldCheck, Lock } from "lucide-react";

export default function SecureKycNavbar() {
  return (
    <header
      data-aos="fade-down"
      data-aos-duration="600"
      className="relative z-20 w-full border-b border-white/[0.08] bg-[#0B070C]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px]">
        {/* Left: SecureKYC Brand */}
        <Link
          href="/register"
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CC0025] rounded-lg"
        >
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#CC0025] to-[#6E0A1D] text-white shadow-[0_0_20px_rgba(204,0,37,0.45)] ring-1 ring-white/20">
            <ShieldCheck className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={2.2} />
          </span>
          <div className="leading-none">
            <span className="block text-[17px] sm:text-[19px] font-extrabold tracking-[-0.02em] text-white">
              HOO<span className="text-[#FF3355]">VER</span>
            </span>
            <span className="hidden sm:block mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
              Identity Portal
            </span>
          </div>
        </Link>

        {/* Right: Security badge + back link to Hoover landing page */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-white/75">
            <Lock className="h-3.5 w-3.5 text-[#FF3355]" strokeWidth={2.2} />
            <span>Protected Visual Portal</span>
          </div>

          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-4 py-1.5 sm:py-2 text-[12px] sm:text-[13px] font-semibold text-white/90 hover:text-white transition-colors"
          >
            Back 
          </Link>
        </div>
      </div>
    </header>
  );
}

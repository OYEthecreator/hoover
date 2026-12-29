import { UserCheck, ScanFace, ShieldCheck, CheckCircle2 } from "lucide-react";

const steps = [
  { id: 1, label: "Account Details", icon: UserCheck, state: "active" },
  { id: 2, label: "Identity Check", icon: ScanFace, state: "upcoming" },
  { id: 3, label: "Security Setup", icon: ShieldCheck, state: "upcoming" },
  { id: 4, label: "Complete", icon: CheckCircle2, state: "upcoming" },
];

export default function StepProgressTracker() {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay="180"
      aria-label="Registration progress"
      className="mx-auto w-full max-w-[740px] mb-8 sm:mb-10"
    >
      <ol className="grid grid-cols-4 gap-2 sm:gap-4 relative">
        {/* Connecting horizontal rail */}
        <div
          aria-hidden="true"
          className="absolute top-5 sm:top-6 left-[12.5%] right-[12.5%] h-[2px] bg-white/[0.12] pointer-events-none"
        >
          <div className="h-full w-[16%] bg-gradient-to-r from-[#CC0025] to-[#FF3355] rounded-full shadow-[0_0_12px_rgba(204,0,37,0.75)]" />
        </div>

        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = step.state === "active";

          return (
            <li
              key={step.id}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div
                className={`flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full transition-colors ${
                  isActive
                    ? "bg-gradient-to-br from-[#CC0025] to-[#8F001B] text-white ring-4 ring-[#CC0025]/25 shadow-[0_0_24px_rgba(204,0,37,0.65)]"
                    : "bg-[#18131A] text-white/45 border border-white/15"
                }`}
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
              </div>

              <span
                className={`mt-2 sm:mt-2.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] ${
                  isActive ? "text-[#FF4766]" : "text-white/40"
                }`}
              >
                Step {step.id}
              </span>
              <span
                className={`mt-0.5 text-[11px] sm:text-[13px] font-semibold leading-tight ${
                  isActive ? "text-white" : "text-white/55"
                }`}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

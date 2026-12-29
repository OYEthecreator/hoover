import DecorativeRibbons from "@/components/securekyc/DecorativeRibbons";
import SecureKycNavbar from "@/components/securekyc/SecureKycNavbar";
import MetallicShield from "@/components/securekyc/MetallicShield";
import StepProgressTracker from "@/components/securekyc/StepProgressTracker";
import RegistrationCard from "@/components/securekyc/RegistrationCard";

export const metadata = {
  title: "Hoover | Create Your Account",
  description:
    "Visual interface prototype for Hoover's account registration.",
};

export default function RegisterPage() {
  return (
    <div className="securekyc-bg relative min-h-screen w-full overflow-x-hidden text-white flex flex-col">
      {/* Decorative dark burgundy ribbons & ambient lighting */}
      <DecorativeRibbons />

      {/* SecureKYC Top Navigation Bar */}
      <SecureKycNavbar />

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[960px]">
          {/* Metallic Security Shield Illustration */}
          <div className="mb-5 sm:mb-6">
            <MetallicShield />
          </div>

          {/* Heading */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-center mb-8 sm:mb-10"
          >
            <h1 className="text-[clamp(2rem,5.2vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-white mb-3">
              Create Your Account
            </h1>
            <p className="mx-auto max-w-[520px] text-[14px] sm:text-[16px] leading-relaxed text-white/65">
              Complete the profile below to begin your hoover identity verification
              journey.
            </p>
          </div>

          {/* Four-Step Progress Tracker */}
          <StepProgressTracker />

          {/* Dark Registration Card */}
          <RegistrationCard />
        </div>
      </main>

      {/* Subtle SecureKYC footer */}
      <footer
        data-aos="fade-up"
        data-aos-offset="20"
        className="relative z-10 w-full border-t border-white/[0.06] py-6 px-4 text-center"
      >
        <p className="text-[12px] text-white/45">
          SecureKYC Identity Portal &copy; 2026 &middot; Visual Interface
          Prototype
        </p>
      </footer>
    </div>
  );
}

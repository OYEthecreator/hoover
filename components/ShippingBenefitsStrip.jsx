import { Truck, Calendar } from "lucide-react";

export default function ShippingBenefitsStrip() {
  return (
    <section
      aria-label="Shipping and return benefits"
      className="w-full bg-[#CC0025] text-white"
    >
      <div className="mx-auto max-w-[1320px] px-3 sm:px-6 md:px-10 py-4 sm:py-5">
        <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-12 md:gap-x-16 gap-y-3">
          <div
            data-aos="fade-right"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0"
          >
            <Truck
              className="h-5 w-5 sm:h-6 sm:w-6 text-white shrink-0"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span className="text-[13px] sm:text-[15px] md:text-[16px] font-semibold tracking-[0.005em] whitespace-nowrap">
              Fast &amp; Free Shipping $100+
            </span>
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="90"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0"
          >
            <Calendar
              className="h-5 w-5 sm:h-6 sm:w-6 text-white shrink-0"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span className="text-[13px] sm:text-[15px] md:text-[16px] font-semibold tracking-[0.005em] whitespace-nowrap">
              30-Day Free Returns
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

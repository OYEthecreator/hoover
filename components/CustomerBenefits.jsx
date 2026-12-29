import { Truck, Calendar, CreditCard, Headphones } from "lucide-react";

const benefits = [
  {
    id: "shipping",
    icon: Truck,
    label: "Fast & Free Shipping $100+",
  },
  {
    id: "returns",
    icon: Calendar,
    label: "30 Day Free Returns",
  },
  {
    id: "payments",
    icon: CreditCard,
    label: "Flexible Payments",
  },
  {
    id: "support",
    icon: Headphones,
    label: "Top-Notch Support",
  },
];

export default function CustomerBenefits() {
  return (
    <section
      id="customer-benefits"
      aria-label="Customer benefits"
      className="w-full px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-8 sm:pb-10"
    >
      <div
        data-aos="zoom-in"
        data-aos-duration="700"
        className="mx-auto max-w-[1320px] rounded-[24px] sm:rounded-[30px] bg-[#CC0025] text-white px-6 sm:px-10 py-8 sm:py-10 md:py-12"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8 lg:gap-6">
          {benefits.map(({ id, icon: Icon, label }, index) => (
            <div
              key={id}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className="flex flex-row sm:flex-col items-center sm:text-center gap-4 sm:gap-3.5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/12">
                <Icon
                  className="h-6 w-6 text-white"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
              </span>
              <p className="text-[16px] sm:text-[17px] font-bold leading-[1.25] tracking-[-0.01em] text-white">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

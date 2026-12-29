import Image from "next/image";

export default function SaleImageCard({ onCtaClick }) {
  return (
    <section
      id="shop-all-sale"
      aria-label="Shop all sale promotion"
      className="w-full px-3 sm:px-6 lg:px-8 pt-2 sm:pt-3 pb-6 sm:pb-8 md:pb-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <div
          data-aos="zoom-in"
          data-aos-duration="700"
          className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/8.2] overflow-hidden rounded-[24px] sm:rounded-[30px] bg-[#EAEAEA]"
        >
          <Image
            src="/images/shop-all-sale.jpg"
            alt="Person operating a Hoover carpet cleaner on a living room rug beside a sofa"
            fill
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="object-cover object-[center_28%] transition-transform duration-700 hover:scale-[1.02]"
          />

          {/* Subtle bottom contrast so the white button stands out cleanly */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/35 via-black/10 to-transparent pointer-events-none"
          />

          <div
            data-aos="fade-up"
            data-aos-delay="180"
            className="absolute inset-x-0 bottom-6 sm:bottom-8 md:bottom-10 flex justify-center px-4"
          >
            <button
              type="button"
              onClick={() => onCtaClick("#featured-products")}
              className="focus-hoover inline-flex items-center justify-center rounded-full bg-white hover:bg-[#F3F3F3] active:scale-[0.98] px-8 sm:px-11 py-3.5 sm:py-4 text-[15px] sm:text-[17px] font-bold text-[#CC0025] shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all cursor-pointer"
            >
              Shop All Sale
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

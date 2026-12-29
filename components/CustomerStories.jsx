import CustomerVideoCarousel from "./CustomerVideoCarousel";

export default function CustomerStories() {
  return (
    <section
      id="real-messes"
      aria-labelledby="real-messes-heading"
      className="w-full pt-12 sm:pt-14 md:pt-16 pb-10 sm:pb-12 md:pb-14"
    >
      <div className="mx-auto max-w-[1320px] lg:px-8">
        <h2
          id="real-messes-heading"
          data-aos="fade-up"
          className="mx-auto max-w-[270px] sm:max-w-none px-4 text-center text-[clamp(2rem,5vw,3.15rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#080808] mb-8 sm:mb-10 md:mb-12"
        >
          Real Messes. Real Solutions.
        </h2>

        <div data-aos="fade-up" data-aos-delay="110">
          <CustomerVideoCarousel />
        </div>
      </div>
    </section>
  );
}

import ProductCarousel from "./ProductCarousel";

export default function ProductSection({ onAddToCart }) {
  return (
    <section
      id="featured-products"
      aria-labelledby="clean-starts-heading"
      className="w-full px-3 sm:px-6 lg:px-8 pt-12 sm:pt-14 md:pt-16 pb-6 sm:pb-8"
    >
      <div className="mx-auto max-w-[1320px]">
        <h2
          id="clean-starts-heading"
          data-aos="fade-up"
          className="mx-auto max-w-[290px] sm:max-w-none text-center text-[clamp(2rem,5vw,3.15rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#080808] mb-8 sm:mb-10 md:mb-12"
        >
          Clean Starts Here For Less.
        </h2>

        <div data-aos="fade-up" data-aos-delay="100">
          <ProductCarousel onAddToCart={onAddToCart} />
        </div>
      </div>
    </section>
  );
}

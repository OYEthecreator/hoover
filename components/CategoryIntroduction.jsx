import ProductCategoryGrid from "./ProductCategoryGrid";

export default function CategoryIntroduction({ onSelectCategory }) {
  return (
    <section
      id="everything-you-need"
      aria-labelledby="everything-heading"
      className="w-full px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8 md:pt-10 pb-5 sm:pb-7"
    >
      <div
        data-aos="fade-up"
        className="mx-auto max-w-[1320px] rounded-[28px] sm:rounded-[34px] bg-[#F3F3F3] px-5 sm:px-8 md:px-12 pt-10 sm:pt-12 md:pt-14 pb-10 sm:pb-12 md:pb-14"
      >
        <h2
          id="everything-heading"
          data-aos="fade-up"
          data-aos-delay="60"
          className="mx-auto max-w-[290px] sm:max-w-[540px] md:max-w-none text-center text-[clamp(1.85rem,4.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#080808] mb-9 sm:mb-11 md:mb-12"
        >
          Everything You Need, Right Here.
        </h2>

        <ProductCategoryGrid onSelectCategory={onSelectCategory} />
      </div>
    </section>
  );
}

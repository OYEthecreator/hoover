import { shopByCategories } from "@/data/categories";
import CategoryImageCard from "./CategoryImageCard";

export default function ShopByCategory({ onSelectCategory }) {
  return (
    <section
      id="shop-by-category"
      aria-labelledby="shop-by-category-heading"
      className="w-full px-3 sm:px-6 lg:px-8 pt-12 sm:pt-14 md:pt-16 pb-6 sm:pb-8"
    >
      <div className="mx-auto max-w-[1320px]">
        <h2
          id="shop-by-category-heading"
          data-aos="fade-up"
          className="mx-auto max-w-[260px] sm:max-w-none text-center text-[clamp(2rem,5vw,3.15rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#080808] mb-8 sm:mb-10 md:mb-12"
        >
          Shop By Category
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {shopByCategories.map((card, index) => (
            <CategoryImageCard
              key={card.id}
              card={card}
              delay={index * 110}
              onSelect={onSelectCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

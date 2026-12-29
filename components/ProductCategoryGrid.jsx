import { productCategories } from "@/data/categories";
import ProductCategoryItem from "./ProductCategoryItem";

export default function ProductCategoryGrid({ onSelectCategory }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 sm:gap-x-6 lg:gap-x-5 gap-y-8 sm:gap-y-10 place-items-start justify-items-center">
      {productCategories.map((category, index) => (
        <ProductCategoryItem
          key={category.id}
          category={category}
          delay={index * 70}
          onSelect={onSelectCategory}
        />
      ))}
    </div>
  );
}

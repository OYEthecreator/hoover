import Image from "next/image";

export default function ProductCategoryItem({ category, delay = 0, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category.targetSection)}
      data-aos="zoom-in"
      data-aos-delay={delay}
      className="focus-hoover group flex w-full flex-col items-center text-center rounded-2xl p-1 sm:p-2 cursor-pointer"
    >
      <div className={`relative flex aspect-square w-full max-w-[144px] sm:max-w-[158px] lg:max-w-[164px] items-center justify-center rounded-full bg-white overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-transform duration-300 group-hover:-translate-y-1 ${category.fit === "cover" ? "p-0" : "p-4 sm:p-5"}`}>
        <div className="relative h-full w-full">
          <Image
            src={category.image}
            alt={category.alt}
            fill
            sizes="(max-width: 640px) 40vw, (max-width: 1024px) 24vw, 180px"
            className={`${category.fit === "cover" ? "object-cover" : "object-contain"} object-center transition-transform duration-300 group-hover:scale-105`}
          />
        </div>
      </div>
      <span className="mt-3 sm:mt-4 text-[14px] sm:text-[15px] md:text-[16px] font-bold leading-[1.3] text-[#080808] group-hover:text-[#CC0025] transition-colors">
        {category.name}
      </span>
    </button>
  );
}

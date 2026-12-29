import Image from "next/image";

export default function CategoryImageCard({ card, delay = 0, onSelect }) {
  return (
    <div
      role="button"
      tabIndex={0}
      data-aos="fade-up"
      data-aos-delay={delay}
      onClick={() => onSelect(card.targetSection)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(card.targetSection);
        }
      }}
      className="focus-hoover group relative w-full aspect-[4/4.7] sm:aspect-[4/4.8] lg:aspect-[4/4.9] overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#EAEAEA] cursor-pointer"
      aria-label={`${card.title} — scroll to featured products`}
    >
      <Image
        src={card.image}
        alt={card.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 420px"
        className={`object-cover ${card.objectPosition || "object-center"} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
      />

      {/* Natural bottom-left legibility gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none"
      />

      {/* Bottom-left bold white title ONLY — circular arrow button intentionally removed */}
      <div className="absolute bottom-6 left-6 right-6 sm:bottom-7 sm:left-7">
        <h3 className="text-[clamp(1.65rem,3.4vw,2.2rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
          {card.title}
        </h3>
      </div>
    </div>
  );
}

import Image from "next/image";

export default function HeroSlide({ slide, isPriority, onCtaClick }) {
  return (
    <div
      className="relative w-full shrink-0 basis-full select-none"
      role="group"
      aria-roledescription="slide"
    >
      <div className="relative h-[590px] sm:h-[620px] md:h-[660px] lg:h-[710px] xl:h-[750px] 2xl:h-[790px] w-full overflow-hidden bg-[#1b1b1b]">
        <Image
          src={slide.image}
          alt={slide.imageAlt}
          fill
          priority={isPriority}
          sizes="100vw"
          draggable={false}
          className={`object-cover ${slide.objectPosition || "object-center"}`}
        />

        {/* Subtle legibility gradient in the lower-middle portion without darkening the photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.06)_36%,rgba(0,0,0,0.44)_68%,rgba(0,0,0,0.58)_100%)]"
        />

        {/* Centered Hero Content positioned in lower-middle portion */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-end px-5 sm:px-8 pb-16 sm:pb-20 md:pb-24 text-center text-white">
          <div className="mx-auto max-w-[330px] sm:max-w-[540px] md:max-w-[680px] lg:max-w-[780px]">
            <p className="text-[14px] sm:text-[16px] md:text-[18px] font-semibold tracking-[0.02em] text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)] mb-2 sm:mb-3">
              {slide.eyebrow}
            </p>
            <h1 className="text-[clamp(2.15rem,6.6vw,4.6rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.32)] text-balance">
              {slide.title}
            </h1>
            <div className="mt-6 sm:mt-8">
              <button
                type="button"
                onClick={() => onCtaClick(slide.ctaTarget)}
                className="focus-hoover inline-flex items-center justify-center rounded-full bg-[#CC0025] hover:bg-[#A90020] active:scale-[0.98] px-9 sm:px-11 py-3.5 sm:py-4 text-[15px] sm:text-[16px] font-bold text-white shadow-[0_6px_20px_rgba(204,0,37,0.35)] transition-all cursor-pointer"
              >
                {slide.ctaLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import * as React from "react";
import { Link } from "react-router";
import { HERO_SLIDES } from "~/data/homepage";
import type { HeroSlide } from "~/types/homepage";

export const HeroCarousel: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = React.useState<number>(0);
  const [isPaused, setIsPaused] = React.useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState<boolean>(false);
  const totalSlides = HERO_SLIDES.length;

  // Check reduced motion preference
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mediaQuery.matches);

      const handleChange = (e: MediaQueryListEvent) => {
        setPrefersReducedMotion(e.matches);
      };
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);

  // Automatic rotation (5 seconds), disabled on hover, focus, or reduced motion
  React.useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalSlides]);

  const handlePrev = React.useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleNext = React.useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const currentSlide: HeroSlide = HERO_SLIDES[currentSlideIndex];

  return (
    <section
      aria-label="Promotional Campaigns Hero"
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden bg-neutral-900 text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      data-testid="hero-carousel"
    >
      {/* Responsive hero stage */}
      <div className="relative w-full min-h-[540px] sm:min-h-[520px] lg:min-h-[560px] flex items-center justify-center">
        {/* Slide Canvas with Dynamic Themes */}
        <div
          className={`absolute inset-0 transition-colors duration-700 ease-in-out ${
            currentSlide.theme === "emerald"
              ? "bg-gradient-to-br from-[#064e3b] via-[#043327] to-[#021f18]"
              : currentSlide.theme === "gold"
              ? "bg-gradient-to-br from-[#6b2f0e] via-[#3f1805] to-[#170902]"
              : "bg-gradient-to-br from-[#131c2e] via-[#070b14] to-[#020408]"
          }`}
        >
          {/* Subtle architectural radiance overlays */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fef3c7_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="absolute top-1/4 -left-24 w-80 h-80 rounded-full bg-amber-500/12 blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 -right-24 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 mx-auto max-w-7xl px-12 sm:px-14 lg:px-16 pt-10 pb-20 sm:py-12 w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Left Text Column */}
          <div className="w-full lg:max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-950/60 px-3.5 py-1 text-xs font-medium text-amber-200 tracking-wide mb-3 sm:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>{currentSlide.badge}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.12]">
              {currentSlide.title}
            </h2>

            <p className="mt-2 text-base sm:text-lg font-medium text-amber-200/90 font-serif tracking-wide">
              {currentSlide.subtitle}
            </p>

            <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-neutral-200/90 leading-relaxed max-w-lg mx-auto lg:mx-0">
              {currentSlide.description}
            </p>

            {/* CTAs */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <Link
                to={currentSlide.ctaHref}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-sm bg-gradient-to-r from-[#b45309] to-[#d97706] hover:from-[#92400e] hover:to-[#b45309] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white shadow-lg shadow-amber-950/40 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-neutral-900"
                data-testid="hero-primary-cta"
              >
                {currentSlide.ctaText} &rarr;
              </Link>

              {currentSlide.secondaryCtaHref && (
                <Link
                  to={currentSlide.secondaryCtaHref}
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-sm border border-neutral-300/30 bg-white/5 hover:bg-white/12 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-neutral-100 backdrop-blur-xs transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-neutral-900"
                >
                  {currentSlide.secondaryCtaText}
                </Link>
              )}
            </div>

            {/* Subtle Accent Status Note */}
            <p className="mt-4 sm:mt-5 text-[11px] text-amber-200/80 font-mono flex items-center justify-center lg:justify-start gap-1.5">
              <span className="inline-block w-1 h-1 rounded-full bg-amber-400" />
              {currentSlide.accentNote}
            </p>
          </div>

          {/* Right Studio Jewellery Photography Showcase */}
          <div className="w-full lg:max-w-[420px] flex items-center justify-center">
            <figure className="relative w-full max-w-[260px] sm:max-w-[330px] lg:max-w-[400px] aspect-square rounded-2xl border border-amber-200/25 bg-neutral-950/60 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] overflow-hidden group">
              <img
                key={currentSlide.id}
                src={currentSlide.imageSrc}
                alt={currentSlide.imageAlt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                data-testid="hero-slide-image"
                className={`w-full h-full object-cover object-center ${
                  prefersReducedMotion ? "" : "transition-transform duration-700 ease-out group-hover:scale-105"
                }`}
              />
              {/* Subtle luxury vignette & specimen plaque */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex flex-col items-start text-left">
                <span className="font-serif text-sm sm:text-base font-semibold text-amber-100 tracking-wide drop-shadow-xs">
                  {currentSlide.featuredLabel}
                </span>
                <span className="text-[11px] text-neutral-200/90 mt-0.5">
                  {currentSlide.featuredSpec}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Carousel Arrow Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-xs transition-all border border-white/15 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
          data-testid="btn-hero-prev"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-xs transition-all border border-white/15 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
          data-testid="btn-hero-next"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Slide Indicator Dots (Accessible tablist) */}
        <div
          role="tablist"
          aria-label="Hero slides"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-xs"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentSlideIndex;
            return (
              <button
                key={slide.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setCurrentSlideIndex(index)}
                className={`min-h-[44px] min-w-[44px] flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-full`}
                data-testid={`btn-slide-dot-${index + 1}`}
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive ? "w-6 h-2 bg-amber-400" : "w-2 h-2 bg-white/40 hover:bg-white/80"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

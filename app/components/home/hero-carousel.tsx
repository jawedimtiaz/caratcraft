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
      {/* Aspect-ratio container: 1:1 on mobile, 16:6 on desktop */}
      <div className="relative w-full min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] flex items-center justify-center">
        {/* Slide Canvas with Dynamic Themes */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            currentSlide.theme === "emerald"
              ? "bg-gradient-to-br from-[#064e3b] via-[#043327] to-[#021f18]"
              : currentSlide.theme === "gold"
              ? "bg-gradient-to-br from-[#78350f] via-[#451a03] to-[#1c0b02]"
              : "bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#000000]"
          }`}
        >
          {/* Subtle luxury geometric filigree background overlay */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fef3c7_1px,transparent_1px)] [background-size:24px_24px]" />

          {/* Decorative luxury ambient glows */}
          <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-16 w-full flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left Text Column */}
          <div className="w-full lg:max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-950/60 px-3.5 py-1 text-xs font-medium text-amber-200 tracking-wide mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>{currentSlide.badge}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight">
              {currentSlide.title}
            </h1>

            <p className="mt-2 text-base sm:text-lg font-medium text-amber-200/90 font-serif tracking-wide">
              {currentSlide.subtitle}
            </p>

            <p className="mt-4 text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-lg mx-auto lg:mx-0">
              {currentSlide.description}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link
                to={currentSlide.ctaHref}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-sm bg-gradient-to-r from-[#b45309] to-[#d97706] hover:from-[#92400e] hover:to-[#b45309] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white shadow-lg shadow-amber-900/30 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-neutral-900"
                data-testid="hero-primary-cta"
              >
                {currentSlide.ctaText} &rarr;
              </Link>

              {currentSlide.secondaryCtaHref && (
                <Link
                  to={currentSlide.secondaryCtaHref}
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-sm border border-neutral-400/30 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-neutral-200 backdrop-blur-xs transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-neutral-900"
                >
                  {currentSlide.secondaryCtaText}
                </Link>
              )}
            </div>

            {/* Subtle Accent Status Note */}
            <p className="mt-5 text-[11px] text-amber-300/70 font-mono flex items-center justify-center lg:justify-start gap-1.5">
              <span className="inline-block w-1 h-1 rounded-full bg-amber-400" />
              {currentSlide.accentNote}
            </p>
          </div>

          {/* Right Visual Jewellery Graphic / Silhouette */}
          <div className="w-full lg:max-w-md flex items-center justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md shadow-2xl flex items-center justify-center group overflow-hidden">
              {/* Inner Decorative Diamond Graphic */}
              <div className="relative flex flex-col items-center justify-center text-center">
                <svg
                  className="w-32 h-32 sm:w-40 sm:h-40 text-amber-300/80 drop-shadow-[0_10px_20px_rgba(251,191,36,0.3)] transition-transform duration-700 group-hover:scale-105"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label={currentSlide.imageAlt}
                >
                  <polygon
                    points="50,5 90,30 75,85 25,85 10,30"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="url(#gemGradient)"
                  />
                  <line x1="10" y1="30" x2="90" y2="30" stroke="currentColor" strokeWidth="1" />
                  <line x1="50" y1="5" x2="35" y2="30" stroke="currentColor" strokeWidth="1" />
                  <line x1="50" y1="5" x2="65" y2="30" stroke="currentColor" strokeWidth="1" />
                  <line x1="35" y1="30" x2="25" y2="85" stroke="currentColor" strokeWidth="1" />
                  <line x1="65" y1="30" x2="75" y2="85" stroke="currentColor" strokeWidth="1" />
                  <line x1="50" y1="5" x2="50" y2="85" stroke="currentColor" strokeWidth="0.75" />
                  <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                  <defs>
                    <radialGradient id="gemGradient" cx="50%" cy="40%" r="50%">
                      <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.35" />
                      <stop offset="70%" stopColor="#b45309" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#064e3b" stopOpacity="0.05" />
                    </radialGradient>
                  </defs>
                </svg>

                <div className="mt-4">
                  <span className="font-serif text-lg font-bold text-amber-100 tracking-wider">
                    JAWED JEWELLERS
                  </span>
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400 mt-0.5">
                    Artisan Fine Jewellery
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Arrow Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs transition-all border border-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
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
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs transition-all border border-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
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

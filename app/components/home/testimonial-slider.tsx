import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { CUSTOMER_TESTIMONIALS } from "~/data/homepage";
import type { CustomerTestimonial } from "~/types/homepage";
import { useScrollReveal } from "~/utils/use-scroll-reveal";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: "sm" | "md";
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxStars = 5,
  size = "sm",
}) => {
  const clampedRating = Math.max(0, Math.min(maxStars, rating));
  const iconClass = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";

  return (
    <div
      className="inline-flex items-center gap-1.5"
      role="img"
      aria-label={`${clampedRating.toFixed(1)} out of ${maxStars} stars`}
      data-testid="testimonial-star-rating"
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: maxStars }, (_, idx) => {
          const isFilled = idx < Math.round(clampedRating);
          return (
            <svg
              key={idx}
              className={`${iconClass} ${
                isFilled ? "text-amber-300" : "text-white/20"
              }`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          );
        })}
      </span>
      <span className="font-mono tabular-nums text-xs font-medium text-amber-200/95">
        {clampedRating.toFixed(1)}
      </span>
    </div>
  );
};

const TESTIMONIAL_STAGGER_CLASSES = [
  "delay-75",
  "delay-150",
  "delay-200",
] as const;

export const TestimonialSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = React.useState<number>(0);
  const [isPaused, setIsPaused] = React.useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] =
    React.useState<boolean>(false);
  const total = CUSTOMER_TESTIMONIALS.length;

  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -32px 0px",
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Auto-advance every 6s unless paused or reduced motion is preferred
  React.useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, total]);

  const handlePrev = React.useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = React.useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const averageRating = React.useMemo(() => {
    if (total === 0) return 5;
    const sum = CUSTOMER_TESTIMONIALS.reduce((acc, item) => acc + item.rating, 0);
    return sum / total;
  }, [total]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="customer-testimonials-heading"
      data-scroll-reveal="fade-slide-up"
      data-revealed={isRevealed ? "true" : "false"}
      className="relative py-16 sm:py-20 bg-[#061A14] text-white border-b border-amber-200/15 font-sans overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      data-testid="testimonial-slider"
    >
      {/* Subtle studio radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(180,83,9,0.12),transparent_60%)]"
      />

      <Container size="lg">
        <div className="relative">
          {/* Editorial Section Header with Scroll Reveal */}
          <div
            data-testid="testimonial-slider-header"
            data-revealed={isRevealed ? "true" : "false"}
            className={`max-w-2xl mx-auto text-center mb-10 sm:mb-12 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
              isRevealed
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <p className="font-sans text-xs font-medium tracking-[0.14em] text-amber-200/90">
              Client Reflections · Fictional demonstration content
            </p>

            <h2
              id="customer-testimonials-heading"
              className="mt-2.5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white [text-wrap:balance]"
            >
              Customer Testimonials
            </h2>

            <p className="mt-3 text-sm text-neutral-300/90 leading-relaxed max-w-xl mx-auto">
              Illustrative client reflections highlighting transparent gold purity
              pricing, bespoke craftsmanship, and showroom consultation across our
              demonstration boutiques.
            </p>

            {/* Quiet Unboxed Aggregate Rating Summary */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-neutral-300">
              <StarRating rating={averageRating} size="md" />
              <span aria-hidden="true" className="text-amber-300/50">
                ·
              </span>
              <span className="tabular-nums">
                {total} Illustrative Client Stories
              </span>
              <span aria-hidden="true" className="text-amber-300/50">
                ·
              </span>
              <span>Mumbai, New Delhi &amp; Bengaluru</span>
            </div>
          </div>

          {/* Responsive Testimonial Cards (3-column grid on md+, active slide on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {CUSTOMER_TESTIMONIALS.map(
              (testimonial: CustomerTestimonial, idx: number) => {
                const isActive = idx === currentIndex;
                const staggerClass =
                  TESTIMONIAL_STAGGER_CLASSES[idx] ?? "delay-150";

                return (
                  <article
                    key={testimonial.id}
                    data-testid={`testimonial-card-${testimonial.id}`}
                    data-active={isActive ? "true" : "false"}
                    data-revealed={isRevealed ? "true" : "false"}
                    onClick={() => setCurrentIndex(idx)}
                    className={`${
                      isActive ? "flex" : "hidden md:flex"
                    } flex-col justify-between rounded-xl p-6 sm:p-7 border transition-[opacity,transform,background-color,border-color,box-shadow] duration-700 ${staggerClass} ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 cursor-pointer ${
                      isRevealed
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    } ${
                      isActive
                        ? "bg-white/[0.08] border-amber-300/60 shadow-xl"
                        : "bg-white/[0.03] border-white/12 hover:border-white/30 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div>
                      {/* Top Row: Star Rating + Slide Index */}
                      <div className="flex items-center justify-between gap-3">
                        <StarRating rating={testimonial.rating} />
                        <span className="font-mono tabular-nums text-[11px] text-neutral-400">
                          0{idx + 1} / 0{total}
                        </span>
                      </div>

                      {/* Quote */}
                      <blockquote className="mt-5 font-serif text-lg sm:text-[19px] text-neutral-100 font-normal leading-relaxed italic">
                        &ldquo;{testimonial.quote}&rdquo;
                      </blockquote>
                    </div>

                    {/* Client Attribution & Featured Jewellery Piece */}
                    <div className="mt-6 pt-5 border-t border-white/10 space-y-4">
                      <div className="flex items-center gap-3">
                        <div
                          aria-hidden="true"
                          className="w-10 h-10 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 font-serif font-semibold text-sm flex items-center justify-center shrink-0"
                        >
                          {testimonial.clientInitials}
                        </div>

                        <div className="min-w-0 text-left">
                          <span className="font-semibold text-white text-sm block truncate">
                            {testimonial.clientName}
                          </span>
                          <span className="text-xs text-neutral-300/80 block truncate">
                            {testimonial.location} · Demo Profile
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2 text-xs">
                        <div className="min-w-0">
                          <span className="text-[11px] text-neutral-400 block">
                            Featured Piece · {testimonial.purity}
                          </span>
                          <Link
                            to={testimonial.pieceHref}
                            onClick={(e) => e.stopPropagation()}
                            className="font-serif text-sm font-medium text-amber-200 hover:text-amber-100 hover:underline underline-offset-4 inline-flex items-center gap-1 mt-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-xs"
                          >
                            <span className="truncate">
                              {testimonial.favouritePiece}
                            </span>
                            <span aria-hidden="true">&rarr;</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              },
            )}
          </div>

          {/* Accessible Navigation Controls (Slide Dots + Prev/Next) */}
          <div
            data-testid="testimonial-slider-controls"
            data-revealed={isRevealed ? "true" : "false"}
            className={`mt-8 flex items-center justify-between max-w-md mx-auto transition-[opacity,transform] duration-700 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
              isRevealed
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div
              className="flex items-center gap-1"
              role="tablist"
              aria-label="Customer testimonial slides"
            >
              {CUSTOMER_TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={idx === currentIndex}
                  aria-label={`View testimonial ${idx + 1} by ${t.clientName}`}
                  onClick={() => setCurrentIndex(idx)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-full cursor-pointer"
                  data-testid={`btn-story-dot-${idx + 1}`}
                >
                  <span
                    className={`block rounded-full transition-all duration-200 motion-reduce:transition-none ${
                      idx === currentIndex
                        ? "w-6 h-2 bg-amber-300"
                        : "w-2 h-2 bg-white/35 hover:bg-white/75"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous customer testimonial"
                className="flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/[0.06] hover:bg-white/15 text-white transition-colors duration-150 border border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
                data-testid="btn-story-prev"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next customer testimonial"
                className="flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/[0.06] hover:bg-white/15 text-white transition-colors duration-150 border border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
                data-testid="btn-story-next"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};


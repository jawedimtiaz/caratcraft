import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { CUSTOMER_TESTIMONIALS } from "~/data/homepage";
import type { CustomerTestimonial } from "~/types/homepage";

export const TestimonialSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = React.useState<number>(0);
  const [isPaused, setIsPaused] = React.useState<boolean>(false);
  const total = CUSTOMER_TESTIMONIALS.length;

  // Auto advance every 6s unless paused
  React.useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const currentTestimonial: CustomerTestimonial = CUSTOMER_TESTIMONIALS[currentIndex];

  return (
    <section
      aria-label="Customer Stories and Illustrative Experiences"
      className="py-16 bg-[#043327] text-white border-b border-neutral-900"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      data-testid="testimonial-slider"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-200 text-xs font-semibold uppercase tracking-wider mb-2">
            <span>Fictional demonstration content</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1">
            Customer Stories
          </h2>

          <p className="text-xs sm:text-sm text-neutral-300 mt-2 max-w-xl mx-auto">
            Illustrative customer experiences designed to demonstrate luxury client feedback workflows, transparency, and product appreciation.
          </p>
        </div>

        {/* Testimonial Active Card */}
        <div className="relative max-w-3xl mx-auto rounded-2xl bg-black/25 border border-white/10 p-8 sm:p-12 backdrop-blur-xs shadow-2xl">
          {/* Quote Mark Decoration */}
          <div className="text-amber-400 text-5xl font-serif leading-none select-none mb-3" aria-hidden="true">
            &ldquo;
          </div>

          {/* Testimonial Quote */}
          <blockquote className="font-serif text-lg sm:text-2xl text-neutral-100 font-normal leading-relaxed italic">
            {currentTestimonial.quote}
          </blockquote>

          {/* Client Details & Star Rating */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Initials Avatar */}
              <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-serif font-bold text-base flex items-center justify-center">
                {currentTestimonial.clientInitials}
              </div>

              <div className="text-left">
                <span className="font-semibold text-white text-sm block">
                  {currentTestimonial.clientName}
                </span>
                <span className="text-[11px] text-amber-200/80 block">
                  {currentTestimonial.location} • Fictional Demo Profile
                </span>
              </div>
            </div>

            {/* Design Link */}
            <div className="text-center sm:text-right">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                Demonstration Jewellery Piece:
              </span>
              <Link
                to={currentTestimonial.pieceHref}
                className="text-xs font-serif font-semibold text-amber-300 hover:underline inline-flex items-center gap-1 mt-0.5"
              >
                <span>{currentTestimonial.favouritePiece}</span>
                <span>&rarr;</span>
              </Link>
              <span className="text-[10px] text-neutral-400 block font-mono mt-0.5">
                {currentTestimonial.purity}
              </span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-8 flex items-center justify-between">
            {/* Slide Indicator Dots */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Customer story slides">
              {CUSTOMER_TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={idx === currentIndex}
                  aria-label={`Go to customer story ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-full"
                  data-testid={`btn-story-dot-${idx + 1}`}
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      idx === currentIndex ? "w-6 h-2 bg-amber-400" : "w-2 h-2 bg-white/40 hover:bg-white/80"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous customer story"
                className="flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
                data-testid="btn-story-prev"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next customer story"
                className="flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
                data-testid="btn-story-next"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

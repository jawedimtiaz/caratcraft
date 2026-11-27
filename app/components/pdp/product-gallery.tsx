/**
 * Phase 6.4 PDP Product Image Gallery Component
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { ProductImageAngle } from "~/types/product-detail";

interface ProductGalleryProps {
  images: ProductImageAngle[];
  productTitle: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  productTitle,
}) => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isZoomOpen, setIsZoomOpen] = React.useState(false);
  const [touchStartX, setTouchStartX] = React.useState<number | null>(null);

  const activeImage = images[activeIndex] || images[0];

  const handlePrev = React.useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = React.useCallback(() => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Keyboard navigation across images
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsZoomOpen(true);
    }
  };

  // Mobile Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 50) {
      handleNext(); // Swiped left -> next
    } else if (diff < -50) {
      handlePrev(); // Swiped right -> prev
    }
    setTouchStartX(null);
  };

  // Close Zoom modal on Escape
  React.useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isZoomOpen) {
        setIsZoomOpen(false);
      }
    };
    if (isZoomOpen) {
      window.addEventListener("keydown", handleGlobalKeyDown);
    }
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isZoomOpen]);

  return (
    <section
      data-testid="pdp-gallery-section"
      aria-label="Product Media Gallery"
      className="flex flex-col gap-4 w-full"
    >
      {/* Desktop & Mobile Main Viewport (Strict 1:1 Aspect Ratio) */}
      <div
        className="relative aspect-square w-full bg-[#FAF8F5] rounded-xl border border-[#E2E8F0] overflow-hidden group shadow-sm"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${productTitle} media slide ${activeIndex + 1} of ${images.length}`}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        data-testid="pdp-main-image-viewport"
      >
        <img
          key={activeImage.id}
          src={activeImage.url}
          alt={activeImage.altText}
          data-testid="pdp-main-image"
          className="w-full h-full object-cover object-center transition-all duration-300 group-hover:scale-105 cursor-zoom-in"
          onClick={() => setIsZoomOpen(true)}
        />

        {/* View Angle Badge */}
        <span
          data-testid="pdp-active-angle-badge"
          className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[#0F172A] text-xs font-semibold px-2.5 py-1 rounded shadow-xs border border-[#E2E8F0]"
        >
          {activeImage.label}
        </span>

        {/* Counter Overlay */}
        <span
          data-testid="pdp-gallery-counter"
          className="absolute top-3 right-3 bg-[#0F172A]/75 text-white text-xs font-medium px-2 py-0.5 rounded-full"
        >
          {activeIndex + 1}/{images.length}
        </span>

        {/* Desktop Prev / Next Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous product image"
          data-testid="gallery-prev-button"
          className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#0F172A] shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
        >
          <svg className="w-5 h-5 fill-none stroke-currentColor" viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next product image"
          data-testid="gallery-next-button"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#0F172A] shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
        >
          <svg className="w-5 h-5 fill-none stroke-currentColor" viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        {/* Zoom trigger prompt */}
        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          data-testid="gallery-zoom-button"
          aria-label="Open enlarged image viewer"
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0F172A] shadow-md flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
        >
          <svg className="w-4 h-4 fill-none stroke-currentColor" viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
          </svg>
        </button>
      </div>

      {/* Thumbnail Strip */}
      <div
        className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none"
        role="tablist"
        aria-label="Product thumbnails"
        data-testid="pdp-thumbnail-strip"
      >
        {images.map((img, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={img.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Select ${img.label}`}
              data-testid={`gallery-thumb-${idx}`}
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-square w-20 sm:w-24 shrink-0 rounded-lg overflow-hidden border-2 transition-all focus:outline-none focus:ring-2 focus:ring-[#B45309] ${
                isActive
                  ? "border-[#B45309] ring-2 ring-[#B45309]/30 scale-102 shadow-xs"
                  : "border-[#E2E8F0] hover:border-[#CBD5E1] opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={img.url}
                alt={img.altText}
                className="w-full h-full object-cover object-center"
              />
            </button>
          );
        })}
      </div>

      {/* Mobile Dot Indicators */}
      <div
        className="flex sm:hidden justify-center items-center gap-1.5 pt-1"
        aria-hidden="true"
        data-testid="mobile-dot-indicators"
      >
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === activeIndex ? "w-6 bg-[#064E3B]" : "w-2 bg-[#CBD5E1]"
            }`}
          />
        ))}
      </div>

      {/* Accessible Enlarged Image Viewer Dialog */}
      {isZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged viewer for ${productTitle}`}
          data-testid="gallery-zoom-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4"
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center">
            {/* Modal Header Bar */}
            <div className="w-full flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#0F172A]">{productTitle}</h3>
                <p className="text-xs text-[#64748B]">{activeImage.label} (High-Resolution Detail)</p>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Close enlarged viewer"
                data-testid="zoom-close-button"
                className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A] transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
              >
                <svg className="w-6 h-6 fill-none stroke-currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body: Large Image */}
            <div className="p-6 w-full flex items-center justify-center overflow-auto max-h-[70vh]">
              <img
                src={activeImage.url}
                alt={`${activeImage.altText} - High Resolution Enlarged View`}
                data-testid="enlarged-image"
                className="max-h-[65vh] w-auto object-contain rounded-lg shadow-sm"
              />
            </div>

            {/* Modal Navigation Footer */}
            <div className="w-full flex items-center justify-between px-6 py-3 bg-[#FAF8F5] border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={handlePrev}
                data-testid="zoom-prev-button"
                className="px-4 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-white border border-[#E2E8F0] shadow-xs"
              >
                ← Previous Angle
              </button>
              <span className="text-xs text-[#64748B] font-mono">
                {activeIndex + 1} of {images.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                data-testid="zoom-next-button"
                className="px-4 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-white border border-[#E2E8F0] shadow-xs"
              >
                Next Angle →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

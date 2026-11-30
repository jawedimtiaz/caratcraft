/**
 * Phase 6.8 PDP Product Gallery Carousel & Stone-Setting Detail Inspector
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { ProductImageAngle } from "~/types/product-detail";

export interface ProductGalleryProps {
  images: ProductImageAngle[];
  productTitle: string;
}

const ZOOM_LEVELS = [
  { scale: 1, label: "1× Fit", description: "Full piece proportion" },
  { scale: 2, label: "2× Setting", description: "Prong & bezel detail" },
  { scale: 3, label: "3× Macro", description: "Facet & pave inspection" },
] as const;

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  productTitle,
}) => {
  const safeImages = React.useMemo(
    () => (images && images.length > 0 ? images : []),
    [images],
  );
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isZoomOpen, setIsZoomOpen] = React.useState(false);
  const [zoomScale, setZoomScale] = React.useState<number>(1);
  const [panOrigin, setPanOrigin] = React.useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });
  const [isInlineMagnifierActive, setIsInlineMagnifierActive] = React.useState(false);
  const [inlineOrigin, setInlineOrigin] = React.useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});
  const [touchStartX, setTouchStartX] = React.useState<number | null>(null);

  const zoomTriggerRef = React.useRef<HTMLButtonElement | null>(null);
  const zoomCloseRef = React.useRef<HTMLButtonElement | null>(null);

  // Clamp activeIndex safely when variant image list changes
  React.useEffect(() => {
    if (safeImages.length > 0 && activeIndex >= safeImages.length) {
      setActiveIndex(0);
    }
  }, [safeImages.length, activeIndex]);

  const activeImage = safeImages[activeIndex] ?? safeImages[0];

  const handleImageError = React.useCallback((id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  }, []);

  const handlePrev = React.useCallback(() => {
    if (safeImages.length === 0) return;
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
    setPanOrigin({ x: 50, y: 50 });
  }, [safeImages.length]);

  const handleNext = React.useCallback(() => {
    if (safeImages.length === 0) return;
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
    setPanOrigin({ x: 50, y: 50 });
  }, [safeImages.length]);

  const openZoomModal = React.useCallback((initialScale = 2) => {
    setZoomScale(initialScale);
    setPanOrigin({ x: 50, y: 50 });
    setIsZoomOpen(true);
  }, []);

  const closeZoomModal = React.useCallback(() => {
    setIsZoomOpen(false);
    setZoomScale(1);
    requestAnimationFrame(() => {
      zoomTriggerRef.current?.focus();
    });
  }, []);

  // Keyboard navigation across carousel slides
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openZoomModal(2);
    }
  };

  // Mobile touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  // Desktop inline hover precision magnifier coordinates
  const handleInlineMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setInlineOrigin({ x, y });
  };

  // Modal zoomed pointer pan
  const handleZoomPanMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (zoomScale <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setPanOrigin({ x, y });
  };

  // Close zoom modal on Escape and manage initial focus
  React.useEffect(() => {
    if (!isZoomOpen) return;
    zoomCloseRef.current?.focus();

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeZoomModal();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isZoomOpen, closeZoomModal, handlePrev, handleNext]);

  if (!activeImage) {
    return (
      <section
        data-testid="pdp-gallery-section"
        aria-label="Product Media Gallery"
        className="aspect-square w-full rounded-xl border border-[#E2E8F0] bg-[#FAF8F5] flex flex-col items-center justify-center p-8 text-center"
      >
        <p className="font-serif text-xl text-[#0F172A]">{productTitle}</p>
        <p className="mt-2 text-xs text-[#64748B]">Studio gallery imagery unavailable</p>
      </section>
    );
  }

  const isMainBroken = Boolean(failedImages[activeImage.id]);

  return (
    <section
      data-testid="pdp-gallery-section"
      aria-label="Product Media Gallery"
      className="flex flex-col gap-4 w-full"
    >
      {/* Main 1:1 Carousel Viewport with Inline Hover Precision Lens */}
      <div
        className="relative aspect-square w-full bg-[#FAF8F5] rounded-xl border border-[#E2E8F0] overflow-hidden group shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${productTitle} media slide ${activeIndex + 1} of ${safeImages.length}`}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setIsInlineMagnifierActive(true)}
        onMouseLeave={() => setIsInlineMagnifierActive(false)}
        onMouseMove={handleInlineMouseMove}
        data-testid="pdp-main-image-viewport"
      >
        {isMainBroken ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#FAF8F5] to-[#F1ECE2]">
            <p className="font-serif text-2xl text-[#0F172A]">{productTitle}</p>
            <p className="mt-2 text-xs text-[#64748B]">{activeImage.label}</p>
          </div>
        ) : (
          <img
            key={activeImage.id}
            src={activeImage.url}
            alt={activeImage.altText}
            width={1000}
            height={1000}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => handleImageError(activeImage.id)}
            data-testid="pdp-main-image"
            style={
              isInlineMagnifierActive
                ? {
                    transform: "scale(1.65)",
                    transformOrigin: `${inlineOrigin.x}% ${inlineOrigin.y}%`,
                  }
                : undefined
            }
            className="w-full h-full object-cover object-center transition-transform duration-150 ease-out motion-reduce:transition-none cursor-zoom-in"
            onClick={() => openZoomModal(2)}
          />
        )}

        {/* Active View Angle Tag */}
        <span
          data-testid="pdp-active-angle-badge"
          className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-[#0F172A] text-xs font-semibold px-2.5 py-1 rounded border border-[#E2E8F0]"
        >
          {activeImage.label}
        </span>

        {/* Slide Counter */}
        <span
          data-testid="pdp-gallery-counter"
          className="absolute top-3 right-3 bg-[#0F172A]/85 text-white text-xs font-mono tabular-nums font-medium px-2.5 py-1 rounded"
        >
          {activeIndex + 1}/{safeImages.length}
        </span>

        {/* Carousel Prev / Next Controls */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous product image"
          data-testid="gallery-prev-button"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#0F172A] shadow-md flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] cursor-pointer"
        >
          <svg
            className="w-5 h-5 fill-none stroke-current"
            viewBox="0 0 24 24"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next product image"
          data-testid="gallery-next-button"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#0F172A] shadow-md flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] cursor-pointer"
        >
          <svg
            className="w-5 h-5 fill-none stroke-current"
            viewBox="0 0 24 24"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        {/* Stone-Setting Inspection Zoom Button */}
        <button
          ref={zoomTriggerRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openZoomModal(2);
          }}
          data-testid="gallery-zoom-button"
          aria-label="Open enlarged stone-setting viewer"
          className="absolute bottom-3 right-3 min-h-[44px] px-3.5 rounded-full bg-white/95 hover:bg-white text-[#0F172A] border border-[#E2E8F0] shadow-md inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] cursor-pointer"
        >
          <svg
            className="w-4 h-4 fill-none stroke-current"
            viewBox="0 0 24 24"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6"
            />
          </svg>
          <span>Inspect Detail</span>
        </button>
      </div>

      {/* Multi-Angle Thumbnail Strip */}
      <div
        className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none"
        role="tablist"
        aria-label="Product angle thumbnails"
        data-testid="pdp-thumbnail-strip"
      >
        {safeImages.map((img, idx) => {
          const isActive = idx === activeIndex;
          const isThumbBroken = Boolean(failedImages[`thumb-${img.id}`]);
          return (
            <button
              key={img.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Select ${img.label}`}
              data-testid={`gallery-thumb-${idx}`}
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-square w-20 sm:w-24 shrink-0 rounded-lg overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] cursor-pointer ${
                isActive
                  ? "border-[#B45309] ring-2 ring-[#B45309]/25 shadow-xs"
                  : "border-[#E2E8F0] hover:border-[#94A3B8] opacity-80 hover:opacity-100"
              }`}
            >
              {isThumbBroken ? (
                <div className="w-full h-full flex items-center justify-center p-1 bg-[#FAF8F5] text-[10px] text-[#475569] text-center">
                  {img.label}
                </div>
              ) : (
                <img
                  src={img.url}
                  alt={img.altText}
                  width={200}
                  height={200}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(`thumb-${img.id}`)}
                  className="w-full h-full object-cover object-center"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Mobile Dot Indicators */}
      <div
        className="flex sm:hidden justify-center items-center gap-1.5 pt-0.5"
        aria-hidden="true"
        data-testid="mobile-dot-indicators"
      >
        {safeImages.map((_, idx) => (
          <span
            key={idx}
            className={`h-2 rounded-full transition-all duration-200 ${
              idx === activeIndex ? "w-6 bg-[#064E3B]" : "w-2 bg-[#CBD5E1]"
            }`}
          />
        ))}
      </div>

      {/* Accessible Enlarged Stone-Setting Detail Viewer Dialog */}
      {isZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged viewer for ${productTitle}`}
          data-testid="gallery-zoom-modal"
          onClick={closeZoomModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[92vh] bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Modal Header */}
            <div className="w-full flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#E2E8F0] bg-white">
              <div className="min-w-0">
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0F172A] truncate">
                  {productTitle}
                </h3>
                <p className="text-xs text-[#64748B]">
                  {activeImage.label} · Stone-Setting Inspection ({zoomScale}×)
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Magnification Selector */}
                <div
                  role="group"
                  aria-label="Magnification level"
                  className="inline-flex items-center p-1 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0]"
                >
                  {ZOOM_LEVELS.map((level) => {
                    const isSelected = zoomScale === level.scale;
                    return (
                      <button
                        key={level.scale}
                        type="button"
                        onClick={() => {
                          setZoomScale(level.scale);
                          if (level.scale === 1) {
                            setPanOrigin({ x: 50, y: 50 });
                          }
                        }}
                        aria-pressed={isSelected}
                        aria-label={`${level.label} — ${level.description}`}
                        data-testid={`zoom-level-${level.scale}`}
                        className={`min-h-[36px] px-2.5 rounded-md text-xs font-mono tabular-nums font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-white text-[#0F172A] shadow-xs"
                            : "text-[#475569] hover:text-[#0F172A]"
                        }`}
                      >
                        {level.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  ref={zoomCloseRef}
                  type="button"
                  onClick={closeZoomModal}
                  aria-label="Close enlarged viewer"
                  data-testid="zoom-close-button"
                  className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] cursor-pointer"
                >
                  <svg
                    className="w-6 h-6 fill-none stroke-current"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Interactive Zoom & Pan Inspection Canvas */}
            <div
              onMouseMove={handleZoomPanMove}
              onClick={() =>
                setZoomScale((prev) => (prev === 1 ? 2 : prev === 2 ? 3 : 1))
              }
              className={`relative w-full h-[55vh] sm:h-[62vh] bg-[#FAF8F5] flex items-center justify-center overflow-hidden select-none ${
                zoomScale > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
            >
              {isMainBroken ? (
                <div className="p-8 text-center">
                  <p className="font-serif text-xl text-[#0F172A]">{productTitle}</p>
                  <p className="mt-1 text-xs text-[#64748B]">{activeImage.label}</p>
                </div>
              ) : (
                <img
                  src={activeImage.url}
                  alt={`${activeImage.altText} — Enlarged ${zoomScale}x Stone-Setting View`}
                  width={1000}
                  height={1000}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  data-testid="enlarged-image"
                  style={{
                    transform: `scale(${zoomScale})`,
                    transformOrigin: `${panOrigin.x}% ${panOrigin.y}%`,
                  }}
                  className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-150 ease-out motion-reduce:transition-none"
                />
              )}

              <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded bg-[#0F172A]/80 text-white text-[11px] font-sans whitespace-nowrap">
                {zoomScale > 1
                  ? "Move pointer to inspect prongs & stone setting · Click to cycle zoom"
                  : "Click image or select 2× / 3× to inspect stone-setting details"}
              </span>
            </div>

            {/* Modal Navigation Footer */}
            <div className="w-full flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#FAF8F5] border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={handlePrev}
                data-testid="zoom-prev-button"
                className="min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#0F172A] bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                ← Previous Angle
              </button>
              <span className="text-xs text-[#475569] font-mono tabular-nums">
                {activeIndex + 1} of {safeImages.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                data-testid="zoom-next-button"
                className="min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#0F172A] bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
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

export default ProductGallery;

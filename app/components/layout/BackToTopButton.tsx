import * as React from "react";

export interface BackToTopButtonProps {
  /** Scroll distance in pixels before the button appears (default: 320). */
  threshold?: number;
}

export const BackToTopButton: React.FC<BackToTopButtonProps> = ({
  threshold = 320,
}) => {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > threshold);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
    };
  }, [threshold]);

  const handleScrollToTop = React.useCallback(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    const headerTarget =
      document.querySelector<HTMLElement>('[data-testid="brand-logo-link"]') ??
      document.querySelector<HTMLElement>("header");

    if (headerTarget && typeof headerTarget.focus === "function") {
      headerTarget.focus({ preventScroll: true });
    }
  }, []);

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      data-testid="back-to-top-button"
      data-visible={isVisible ? "true" : "false"}
      className={`fixed bottom-20 md:bottom-7 right-4 sm:right-6 z-40 inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 py-2.5 rounded-full bg-[#064e3b] hover:bg-[#043327] text-white border border-amber-400/50 shadow-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 cursor-pointer ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <svg
        className="w-4 h-4 text-amber-300 shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2.25}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18"
        />
      </svg>
      <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider">
        Back to Top
      </span>
    </button>
  );
};

export default BackToTopButton;

import * as React from "react";

export interface UseScrollRevealOptions {
  /**
   * Fraction of the target element that must be visible before triggering reveal.
   * @default 0.12
   */
  threshold?: number;
  /**
   * Margin around the root viewport used by IntersectionObserver.
   * @default "0px 0px -32px 0px"
   */
  rootMargin?: string;
  /**
   * If true, keeps the element revealed once it has entered the viewport.
   * @default true
   */
  triggerOnce?: boolean;
}

export interface UseScrollRevealResult<T extends HTMLElement = HTMLElement> {
  ref: React.RefObject<T | null>;
  isRevealed: boolean;
  hasObserverMounted: boolean;
}

/**
 * Custom hook that uses IntersectionObserver to trigger reveal animations
 * (fade-in and slide-up) when a section scrolls into the viewport, while
 * honoring `prefers-reduced-motion: reduce`.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options: UseScrollRevealOptions = {},
): UseScrollRevealResult<T> {
  const {
    threshold = 0.12,
    rootMargin = "0px 0px -32px 0px",
    triggerOnce = true,
  } = options;

  const ref = React.useRef<T | null>(null);
  const [isRevealed, setIsRevealed] = React.useState<boolean>(false);
  const [hasObserverMounted, setHasObserverMounted] =
    React.useState<boolean>(false);

  React.useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prefersReducedMotion ||
      typeof window.IntersectionObserver === "undefined"
    ) {
      setIsRevealed(true);
      setHasObserverMounted(true);
      return;
    }

    const node = ref.current;
    if (!node) {
      setIsRevealed(true);
      setHasObserverMounted(true);
      return;
    }

    // Check if the element is already within the current viewport on mount
    const rect = node.getBoundingClientRect();
    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight;
    if (rect.top <= viewportHeight * 0.92 && rect.bottom >= 0) {
      setIsRevealed(true);
      setHasObserverMounted(true);
      if (triggerOnce) {
        return;
      }
    }

    setHasObserverMounted(true);

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            if (triggerOnce) {
              observer.unobserve(entry.target);
            }
          } else if (!triggerOnce) {
            setIsRevealed(false);
          }
        }
      },
      {
        threshold,
        rootMargin,
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isRevealed, hasObserverMounted };
}

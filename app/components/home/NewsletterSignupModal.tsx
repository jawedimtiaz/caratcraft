import * as React from "react";
import { Modal } from "~/components/ui/modal";

const STYLE_PREFERENCES = [
  "Solitaires & Diamond Bands",
  "Bridal Polki & Heritage Gold",
  "Daily Minimalist Jewellery",
] as const;

export interface NewsletterSignupModalProps {
  /** Inactivity duration in milliseconds before the modal triggers (default: 10,000ms). */
  inactivityTimeoutMs?: number;
  /** CSS selector for the featured products section to detect scroll-past trigger. */
  scrollTargetSelector?: string;
  /** SessionStorage key used to ensure the modal appears at most once per session. */
  storageKey?: string;
  /** Optional controlled override for previews or testing. */
  forceOpen?: boolean;
  /** Optional callback fired upon valid email submission. */
  onSubscribe?: (email: string, preferences: string[]) => void;
}

export const NewsletterSignupModal: React.FC<NewsletterSignupModalProps> = ({
  inactivityTimeoutMs = 10000,
  scrollTargetSelector = '[data-testid="featured-products"]',
  storageKey = "caratcraft_newsletter_modal_seen",
  forceOpen = false,
  onSubscribe,
}) => {
  const [isOpen, setIsOpen] = React.useState(forceOpen);
  const [triggerReason, setTriggerReason] = React.useState<"inactivity" | "scroll" | "manual">(
    forceOpen ? "manual" : "inactivity",
  );
  const [email, setEmail] = React.useState("");
  const [selectedPreferences, setSelectedPreferences] = React.useState<string[]>([
    STYLE_PREFERENCES[0],
  ]);
  const [error, setError] = React.useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = React.useState<string | null>(null);

  const hasTriggeredRef = React.useRef(forceOpen);

  React.useEffect(() => {
    if (forceOpen) {
      hasTriggeredRef.current = true;
      setTriggerReason("manual");
      setIsOpen(true);
    }
  }, [forceOpen]);

  const markSessionSeen = React.useCallback(() => {
    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [storageKey]);

  const openOnce = React.useCallback(
    (reason: "inactivity" | "scroll") => {
      if (hasTriggeredRef.current) return;

      try {
        if (window.sessionStorage.getItem(storageKey)) {
          hasTriggeredRef.current = true;
          return;
        }
      } catch {
        // Ignore storage read errors
      }

      // Avoid interrupting another active modal dialog (e.g. Search, Bag, or Showroom Modal)
      if (document.querySelector('[role="dialog"]')) {
        return;
      }

      hasTriggeredRef.current = true;
      markSessionSeen();
      setTriggerReason(reason);
      setIsOpen(true);
    },
    [markSessionSeen, storageKey],
  );

  // Trigger 1: 10 seconds of user inactivity; Trigger 2: Scrolling past Featured Products
  React.useEffect(() => {
    if (forceOpen) return;

    try {
      if (window.sessionStorage.getItem(storageKey)) {
        hasTriggeredRef.current = true;
        return;
      }
    } catch {
      // Ignore storage read errors
    }

    let timerId: number | undefined;

    const resetInactivityTimer = () => {
      if (hasTriggeredRef.current) return;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
      timerId = window.setTimeout(() => {
        openOnce("inactivity");
      }, inactivityTimeoutMs);
    };

    const checkScrollPastTarget = () => {
      if (hasTriggeredRef.current) return false;
      if (window.scrollY <= 80) return false;
      const featuredEl = document.querySelector(scrollTargetSelector);
      if (!featuredEl) return false;

      const rect = featuredEl.getBoundingClientRect();
      if (rect.bottom <= 0) {
        openOnce("scroll");
        return true;
      }
      return false;
    };

    const handleScroll = () => {
      if (hasTriggeredRef.current) return;
      resetInactivityTimer();
      checkScrollPastTarget();
    };

    const activityEvents = [
      "mousemove",
      "mousedown",
      "keydown",
      "touchstart",
      "pointerdown",
      "wheel",
    ] as const;

    if (!checkScrollPastTarget()) {
      resetInactivityTimer();
    }

    for (const evt of activityEvents) {
      window.addEventListener(evt, resetInactivityTimer, { passive: true });
    }
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
      for (const evt of activityEvents) {
        window.removeEventListener(evt, resetInactivityTimer);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, [forceOpen, inactivityTimeoutMs, openOnce, scrollTargetSelector, storageKey]);

  const handleClose = React.useCallback(() => {
    markSessionSeen();
    setIsOpen(false);
  }, [markSessionSeen]);

  const togglePreference = (pref: string) => {
    setSelectedPreferences((prev) =>
      prev.includes(pref) ? prev.filter((item) => item !== pref) : [...prev, pref],
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setError("Please enter a valid email address to receive jewellery style updates.");
      return;
    }

    setError(null);
    setSubscribedEmail(trimmed);
    markSessionSeen();
    onSubscribe?.(trimmed, selectedPreferences);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Receive Jewellery Style Updates"
      description="Curated lookbooks, seasonal gemstone highlights & private atelier previews"
      maxWidth="md"
    >
      <div
        data-testid="newsletter-signup-modal"
        data-trigger-reason={triggerReason}
        className="space-y-4 font-sans"
      >
        {subscribedEmail ? (
          <div
            data-testid="newsletter-modal-success"
            role="status"
            className="space-y-4 py-2"
          >
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-[#064e3b]">
              <p className="font-serif text-lg font-bold text-[#064e3b]">
                Welcome to the Jawed Jewellers Style Circle
              </p>
              <p className="mt-1.5 text-xs text-neutral-700 leading-relaxed">
                <strong className="font-semibold text-[#0f172a]">{subscribedEmail}</strong> has been saved for seasonal jewellery style updates
                {selectedPreferences.length > 0
                  ? ` across ${selectedPreferences.join(", ")}.`
                  : "."}
              </p>
              <p className="mt-2 text-[11px] text-neutral-500">
                Demonstration preview: No external emails or marketing dispatches are sent.
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleClose}
                data-testid="newsletter-modal-done"
                className="min-h-[44px] px-5 py-2 rounded-sm bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            data-testid="newsletter-modal-form"
            className="space-y-4"
          >
            <div className="rounded-xl border border-neutral-200 bg-[#FAF8F5] p-4">
              <span className="text-[11px] uppercase tracking-widest font-semibold text-[#b45309]">
                Atelier Style Dispatch
              </span>
              <p className="text-xs sm:text-sm text-neutral-700 mt-1.5 leading-relaxed">
                Stay inspired with new 18KT &amp; 22KT gold craft stories, solitaire styling notes, and upcoming trunk show previews from Jawed Jewellers.
              </p>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-xs font-semibold text-[#0f172a]">
                Style interests (optional)
              </legend>
              <div className="space-y-1.5">
                {STYLE_PREFERENCES.map((pref) => {
                  const checked = selectedPreferences.includes(pref);
                  return (
                    <label
                      key={pref}
                      className="flex items-center gap-2.5 min-h-[36px] text-xs text-neutral-700 cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePreference(pref)}
                        className="h-4 w-4 rounded-xs border-neutral-300 text-[#064e3b] focus:ring-[#b45309]"
                      />
                      <span>{pref}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="newsletter-modal-email"
                className="block text-xs font-semibold text-[#0f172a] mb-1.5"
              >
                Email address
              </label>
              <input
                id="newsletter-modal-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="name@example.com"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "newsletter-modal-error" : undefined}
                data-testid="newsletter-modal-input"
                className="w-full min-h-[44px] px-3.5 rounded-md border border-neutral-300 bg-white text-sm text-[#0f172a] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#b45309] focus:border-[#b45309]"
              />
              {error && (
                <p
                  id="newsletter-modal-error"
                  role="alert"
                  data-testid="newsletter-modal-error"
                  className="mt-1.5 text-xs text-rose-700"
                >
                  {error}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-2">
              <button
                type="submit"
                data-testid="newsletter-modal-submit"
                className="min-h-[44px] px-5 py-2.5 rounded-sm bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer"
              >
                Join Style List
              </button>

              <button
                type="button"
                onClick={handleClose}
                data-testid="newsletter-modal-dismiss"
                className="min-h-[44px] px-4 py-2 rounded-sm text-xs font-medium text-neutral-600 hover:text-[#0f172a] hover:bg-neutral-100 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer"
              >
                Maybe later
              </button>
            </div>

            <p className="text-[11px] text-neutral-500">
              Demonstration form only — no external subscription or email integration is active.
            </p>
          </form>
        )}
      </div>
    </Modal>
  );
};

export default NewsletterSignupModal;

import * as React from "react";
import { Modal } from "~/components/ui/modal";

const STYLE_PREFERENCES = [
  "Solitaires & Diamond Bands",
  "Bridal Polki & Heritage Gold",
  "Daily Minimalist Jewellery",
] as const;

export const DEFAULT_NEWSLETTER_DWELL_MS = 30000;

export interface NewsletterSignupModalProps {
  /** Time spent on the page in milliseconds before the modal triggers (default: 30,000ms / 30 seconds). */
  dwellTimeoutMs?: number;
  /** Alias for dwellTimeoutMs preserved for prop compatibility (default: 30,000ms). */
  inactivityTimeoutMs?: number;
  /** SessionStorage key used to ensure the modal appears at most once per session. */
  storageKey?: string;
  /** Optional controlled override for previews or testing. */
  forceOpen?: boolean;
  /** Optional callback fired upon valid email submission. */
  onSubscribe?: (email: string, preferences: string[], subscriberName?: string) => void;
}

export const NewsletterSignupModal: React.FC<NewsletterSignupModalProps> = ({
  dwellTimeoutMs,
  inactivityTimeoutMs,
  storageKey = "caratcraft_newsletter_modal_seen",
  forceOpen = false,
  onSubscribe,
}) => {
  const effectiveTimeoutMs =
    dwellTimeoutMs ?? inactivityTimeoutMs ?? DEFAULT_NEWSLETTER_DWELL_MS;

  const [isOpen, setIsOpen] = React.useState(forceOpen);
  const [triggerReason, setTriggerReason] = React.useState<"dwell-30s" | "manual">(
    forceOpen ? "manual" : "dwell-30s",
  );
  const [subscriberName, setSubscriberName] = React.useState("");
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
    (reason: "dwell-30s" | "manual") => {
      if (hasTriggeredRef.current && reason !== "manual") return;

      if (reason !== "manual") {
        try {
          if (window.sessionStorage.getItem(storageKey)) {
            hasTriggeredRef.current = true;
            return;
          }
        } catch {
          // Ignore storage read errors
        }
      }

      hasTriggeredRef.current = true;
      markSessionSeen();
      setTriggerReason(reason);
      setIsOpen(true);
    },
    [markSessionSeen, storageKey],
  );

  // Trigger automatically after the user spends 30 seconds (30,000ms) on the page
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

    const timerId = window.setTimeout(() => {
      openOnce("dwell-30s");
    }, effectiveTimeoutMs);

    const handleManualOpen = () => {
      openOnce("manual");
    };

    window.addEventListener("caratcraft:open-newsletter-modal", handleManualOpen);

    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener("caratcraft:open-newsletter-modal", handleManualOpen);
    };
  }, [forceOpen, effectiveTimeoutMs, openOnce, storageKey]);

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
      setError("Please enter a valid email address to subscribe to our newsletter.");
      return;
    }

    setError(null);
    setSubscribedEmail(trimmed);
    markSessionSeen();
    onSubscribe?.(trimmed, selectedPreferences, subscriberName.trim() || undefined);
  };

  return (
    <>
      {/* Hidden DOM marker exposing the configured 30-second dwell trigger threshold */}
      <span
        hidden
        aria-hidden="true"
        data-testid="newsletter-dwell-config"
        data-dwell-timeout-ms={String(effectiveTimeoutMs)}
        data-is-open={isOpen ? "true" : "false"}
      />

      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title="Join the Jawed Jewellers Newsletter"
        description="Private atelier previews, seasonal solitaire guides & bespoke collection invitations"
        maxWidth="md"
      >
        <div
          data-testid="newsletter-signup-modal"
          data-trigger-reason={triggerReason}
          data-dwell-timeout-ms={String(effectiveTimeoutMs)}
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
                  {subscriberName.trim() ? `, ${subscriberName.trim()}` : ""}
                </p>
                <p className="mt-1.5 text-xs text-neutral-700 leading-relaxed">
                  <strong className="font-semibold text-[#0f172a]">
                    {subscribedEmail}
                  </strong>{" "}
                  has been registered for seasonal jewellery dispatches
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
                  Atelier Newsletter &amp; Private Invitations
                </span>
                <p className="text-xs sm:text-sm text-neutral-700 mt-1.5 leading-relaxed">
                  Enjoy early access to 18KT &amp; 22KT gold capsule releases, solitaire education notes, and private showroom trunk shows from Jawed Jewellers.
                </p>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-xs font-semibold text-[#0f172a]">
                  Jewellery interests (optional)
                </legend>
                <div className="space-y-1.5">
                  {STYLE_PREFERENCES.map((pref) => {
                    const checked = selectedPreferences.includes(pref);
                    return (
                      <label
                        key={pref}
                        className="flex items-center gap-2.5 min-h-[34px] text-xs text-neutral-700 cursor-pointer select-none"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="newsletter-modal-name"
                    className="block text-xs font-semibold text-[#0f172a] mb-1.5"
                  >
                    Your Name (optional)
                  </label>
                  <input
                    id="newsletter-modal-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={subscriberName}
                    onChange={(e) => setSubscriberName(e.target.value)}
                    placeholder="Aarav Mehta"
                    data-testid="newsletter-modal-name-input"
                    className="w-full min-h-[44px] px-3.5 rounded-md border border-neutral-300 bg-white text-sm text-[#0f172a] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#b45309] focus:border-[#b45309]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="newsletter-modal-email"
                    className="block text-xs font-semibold text-[#0f172a] mb-1.5"
                  >
                    Email Address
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
                </div>
              </div>

              {error && (
                <p
                  id="newsletter-modal-error"
                  role="alert"
                  data-testid="newsletter-modal-error"
                  className="text-xs font-medium text-rose-700"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-2">
                <button
                  type="submit"
                  data-testid="newsletter-modal-submit"
                  className="min-h-[44px] px-5 py-2.5 rounded-sm bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer"
                >
                  Subscribe to Newsletter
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
    </>
  );
};

export default NewsletterSignupModal;

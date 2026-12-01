import * as React from "react";

export interface ProductShareButtonProps {
  productTitle: string;
  productSubtitle?: string;
  productSlug?: string;
  productUrl?: string;
  productImageUrl?: string;
  priceFormatted?: string;
  sku?: string;
  testIdPrefix?: string;
  className?: string;
}

export interface SharePlatformOption {
  id: "whatsapp" | "twitter" | "pinterest" | "email";
  name: string;
  subtitle: string;
  href: string;
  accentClass: string;
  icon: React.ReactNode;
}

function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => false);
  }
  return Promise.resolve(false);
}

export const ProductShareButton: React.FC<ProductShareButtonProps> = ({
  productTitle,
  productSubtitle,
  productSlug,
  productUrl,
  productImageUrl,
  priceFormatted,
  sku,
  testIdPrefix = "pdp-share",
  className = "",
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [activeFeedback, setActiveFeedback] = React.useState<string | null>(null);
  const [resolvedUrl, setResolvedUrl] = React.useState<string>(() => {
    if (productUrl) return productUrl;
    if (productSlug) return `https://jawedjewellers.demo/jawedjeweller/product/${productSlug}`;
    return "https://jawedjewellers.demo/jawedjeweller/poc/product";
  });

  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const dialogTitleId = React.useId();

  // Sync actual browser URL after mount
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (productUrl) {
      if (productUrl.startsWith("/")) {
        const prefix = productUrl.startsWith("/jawedjeweller")
          ? productUrl
          : `/jawedjeweller${productUrl}`;
        setResolvedUrl(`${window.location.origin}${prefix}`);
      } else {
        setResolvedUrl(productUrl);
      }
      return;
    }
    if (productSlug) {
      setResolvedUrl(`${window.location.origin}/jawedjeweller/product/${productSlug}`);
      return;
    }
    setResolvedUrl(window.location.href);
  }, [productUrl, productSlug, isOpen]);

  // Handle Escape key and focus management when dialog is open
  React.useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const shareHeadline = React.useMemo(() => {
    const pricePart = priceFormatted ? ` (${priceFormatted})` : "";
    return `Discover ${productTitle}${pricePart} at Jawed Jewellers`;
  }, [productTitle, priceFormatted]);

  const resolvedMediaUrl = React.useMemo(() => {
    if (!productImageUrl) return resolvedUrl;
    if (typeof window !== "undefined" && productImageUrl.startsWith("/")) {
      return `${window.location.origin}${productImageUrl}`;
    }
    return productImageUrl;
  }, [productImageUrl, resolvedUrl]);

  const platforms: SharePlatformOption[] = React.useMemo(() => {
    const encodedUrl = encodeURIComponent(resolvedUrl);
    const encodedHeadline = encodeURIComponent(shareHeadline);
    const encodedWhatsAppText = encodeURIComponent(`${shareHeadline} — ${resolvedUrl}`);
    const encodedMedia = encodeURIComponent(resolvedMediaUrl);

    return [
      {
        id: "whatsapp",
        name: "WhatsApp",
        subtitle: "Send directly to chat or family group",
        href: `https://api.whatsapp.com/send?text=${encodedWhatsAppText}`,
        accentClass: "hover:border-emerald-600 hover:bg-emerald-50/50 text-[#064e3b]",
        icon: (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.486 2 2 6.486 2 12c0 1.828.496 3.541 1.356 5.019L2 22l5.125-1.335A9.946 9.946 0 0012 22c5.514 0 10-4.486 10-10S17.514 2 12 2z" />
          </svg>
        ),
      },
      {
        id: "twitter",
        name: "Twitter / X",
        subtitle: "Post product link & specification",
        href: `https://twitter.com/intent/tweet?text=${encodedHeadline}&url=${encodedUrl}`,
        accentClass: "hover:border-neutral-800 hover:bg-neutral-50 text-neutral-900",
        icon: (
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        ),
      },
      {
        id: "pinterest",
        name: "Pinterest",
        subtitle: "Pin jewellery image to moodboard",
        href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedMedia}&description=${encodedHeadline}`,
        accentClass: "hover:border-amber-700 hover:bg-amber-50/50 text-[#b45309]",
        icon: (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5 1.18-5s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.35-.24 1 .5 1.82 1.49 1.82 1.79 0 3.17-1.89 3.17-4.61 0-2.41-1.73-4.1-4.2-4.1-2.86 0-4.54 2.15-4.54 4.37 0 .87.33 1.8.75 2.3.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.04.19-.15.23-.35.14-1.31-.61-2.13-2.52-2.13-4.06 0-3.3 2.4-6.33 6.92-6.33 3.63 0 6.46 2.59 6.46 6.05 0 3.61-2.28 6.51-5.44 6.51-1.06 0-2.06-.55-2.4-1.2l-.65 2.49c-.24.91-.88 2.05-1.31 2.75.99.31 2.04.47 3.13.47 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
          </svg>
        ),
      },
      {
        id: "email",
        name: "Email Concierge",
        subtitle: "Share specification via email",
        href: `mailto:?subject=${encodedHeadline}&body=${encodedWhatsAppText}`,
        accentClass: "hover:border-[#064e3b] hover:bg-emerald-50/40 text-[#0f172a]",
        icon: (
          <svg className="w-5 h-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        ),
      },
    ];
  }, [resolvedUrl, shareHeadline, resolvedMediaUrl]);

  const handleCopyLink = async () => {
    await copyTextSafely(resolvedUrl);
    setCopiedLink(true);
    setActiveFeedback("Product link copied to clipboard.");
    window.setTimeout(() => {
      setCopiedLink(false);
    }, 2200);
  };

  const handlePlatformSelect = async (platform: SharePlatformOption) => {
    await copyTextSafely(`${shareHeadline} — ${resolvedUrl}`);
    setActiveFeedback(
      `Prepared ${platform.name} share link for ${productTitle} (link copied to clipboard).`,
    );
  };

  return (
    <div className={`inline-flex items-center ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setIsOpen(true);
          setActiveFeedback(null);
        }}
        aria-label={`Share ${productTitle}`}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        data-testid={`${testIdPrefix}-button`}
        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg border border-neutral-300 bg-white hover:border-[#064e3b] hover:text-[#064e3b] text-xs font-semibold text-neutral-800 transition-colors shadow-2xs cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
      >
        <svg
          className="w-4 h-4 text-[#b45309]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
        <span>Share</span>
      </button>

      {isOpen && (
        <div
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsOpen(false);
              triggerRef.current?.focus();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/60 p-4 backdrop-blur-xs"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
            data-testid={`${testIdPrefix}-dialog`}
            className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-2xl text-left font-sans"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dialog Header */}
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-neutral-200">
              <div>
                <p className="text-[11px] font-medium tracking-wide text-[#b45309]">
                  Share Fine Jewellery Creation
                </p>
                <h2
                  id={dialogTitleId}
                  data-testid={`${testIdPrefix}-dialog-title`}
                  className="font-serif text-xl font-bold text-[#0f172a] mt-0.5"
                >
                  Share {productTitle}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Close share dialog"
                data-testid={`${testIdPrefix}-close`}
                className="min-w-[40px] min-h-[40px] rounded-lg inline-flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Product Summary Strip */}
            <div className="mt-4 p-3 rounded-xl bg-[#FAF8F5] border border-neutral-200/80 flex items-center justify-between gap-3 text-xs">
              <div className="min-w-0">
                <p className="font-serif text-sm font-bold text-[#0f172a] truncate">
                  {productTitle}
                </p>
                <p className="text-neutral-600 truncate mt-0.5">
                  {productSubtitle || "Handcrafted Fine Jewellery by Jawed Jewellers"}
                </p>
              </div>
              {(priceFormatted || sku) && (
                <div className="text-right font-mono tabular-nums shrink-0">
                  {priceFormatted && (
                    <div className="font-bold text-[#064e3b] text-sm">{priceFormatted}</div>
                  )}
                  {sku && <div className="text-[11px] text-neutral-500">{sku}</div>}
                </div>
              )}
            </div>

            {/* Social Platform Share Links (WhatsApp, Twitter, Pinterest, Email) */}
            <div className="mt-4">
              <p className="text-xs font-semibold text-neutral-700 mb-2.5">
                Share directly via platform
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {platforms.map((platform) => (
                  <a
                    key={platform.id}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      void handlePlatformSelect(platform);
                    }}
                    data-testid={`share-platform-${platform.id}`}
                    className={`flex items-center gap-3 p-3 rounded-xl border border-neutral-200 bg-white transition-colors min-h-[54px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${platform.accentClass}`}
                  >
                    <span className="w-9 h-9 rounded-lg bg-[#FAF8F5] border border-neutral-200/80 flex items-center justify-center shrink-0">
                      {platform.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-[#0f172a]">
                        {platform.name}
                      </span>
                      <span className="block text-[11px] text-neutral-500 truncate">
                        {platform.subtitle}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Direct Link & Copy Action */}
            <div className="mt-4 pt-4 border-t border-neutral-200">
              <label
                htmlFor={`${dialogTitleId}-url`}
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Direct Product Link
              </label>
              <div className="flex items-center gap-2">
                <input
                  id={`${dialogTitleId}-url`}
                  type="text"
                  readOnly
                  value={resolvedUrl}
                  data-testid="share-product-url-input"
                  className="flex-1 min-w-0 min-h-[40px] px-3 py-1.5 rounded-lg border border-neutral-300 bg-[#FAF8F5] text-xs font-mono text-neutral-700 focus:outline-none focus:ring-2 focus:ring-[#b45309]"
                />
                <button
                  type="button"
                  onClick={() => {
                    void handleCopyLink();
                  }}
                  data-testid="share-copy-link-button"
                  className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
                    copiedLink
                      ? "bg-[#b45309] text-white"
                      : "bg-[#064e3b] hover:bg-[#043327] text-white"
                  }`}
                >
                  {copiedLink ? "Copied ✓" : "Copy Link"}
                </button>
              </div>
            </div>

            {/* Accessible Live Feedback Banner */}
            {activeFeedback && (
              <div
                role="status"
                aria-live="polite"
                data-testid="share-dialog-feedback"
                className="mt-3 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-[#064e3b]"
              >
                {activeFeedback}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductShareButton;

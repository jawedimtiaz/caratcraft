import * as React from "react";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  position?: "right" | "bottom";
  "data-testid"?: string;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  position = "right",
  "data-testid": testId,
}) => {
  const drawerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const titleId = React.useId();
  const descId = React.useId();

  // Escape key listener, focus trap & restoration
  React.useEffect(() => {
    if (!isOpen) return;

    // Capture the trigger element that opened the drawer
    triggerRef.current = document.activeElement as HTMLElement | null;

    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Set initial focus inside drawer immediately, with rAF and short fallback for layout transitions
    const focusFirst = () => {
      if (!drawerRef.current) return;
      // Do not overwrite focus if focus is already placed on an interactive element inside the drawer
      if (
        document.activeElement &&
        drawerRef.current.contains(document.activeElement) &&
        document.activeElement !== drawerRef.current
      ) {
        return;
      }
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true");

      if (focusable.length > 0) {
        focusable[0].focus({ preventScroll: true });
      } else {
        drawerRef.current.focus({ preventScroll: true });
      }
    };

    focusFirst();
    const rafId = requestAnimationFrame(focusFirst);
    const focusTimer = setTimeout(focusFirst, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true");

        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        e.preventDefault();
        const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);

        if (e.shiftKey) {
          const nextIndex = currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1;
          focusable[nextIndex].focus({ preventScroll: true });
        } else {
          const nextIndex = currentIndex >= focusable.length - 1 || currentIndex === -1 ? 0 : currentIndex + 1;
          focusable[nextIndex].focus({ preventScroll: true });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      cancelAnimationFrame(rafId);
      clearTimeout(focusTimer);
      // Restore focus to original trigger
      if (triggerRef.current && typeof triggerRef.current.focus === "function") {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-neutral-950/50 backdrop-blur-xs transition-opacity"
    >
      <div
        ref={drawerRef}
        role="dialog"
        data-testid={testId}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={`w-full ${
          position === "right"
            ? "max-w-md h-full border-l"
            : "max-h-[80vh] mt-auto rounded-t-2xl border-t"
        } bg-white border-neutral-200 shadow-2xl flex flex-col focus:outline-hidden animate-in slide-in-from-right duration-200`}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-neutral-100">
          <div>
            <span className="text-[11px] font-semibold tracking-widest text-[#b45309] uppercase">
              Jawed Jewellers
            </span>
            <h2
              id={titleId}
              className="text-lg font-serif font-bold text-[#0f172a] mt-0.5"
            >
              {title}
            </h2>
            {description && (
              <p id={descId} className="text-xs text-neutral-500 mt-1">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            data-testid="btn-drawer-close"
            className="cursor-pointer -mr-1 -mt-1 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto">{children}</div>

        {/* Footer */}
        {footer && (
          <div
            className="p-4 bg-neutral-50 border-t border-neutral-100 flex items-center justify-end gap-3"
            style={{ paddingBottom: "max(16px, env(safe-area-inset-bottom))" }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

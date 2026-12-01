import * as React from "react";
import { Link } from "react-router";
import { STOREFRONT_NAVIGATION, type CategoryNavData } from "./navigation-data";
import { ResponsiveNavHeader } from "./ResponsiveNavHeader";

export interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  isOpen,
  onClose,
  triggerRef,
}) => {
  const [expandedCategories, setExpandedCategories] = React.useState<Record<string, boolean>>({
    rings: true, // open first category by default for discoverability
  });
  const drawerRef = React.useRef<HTMLDivElement>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);
  const titleId = React.useId();

  // Escape listener, focus trapping, body scroll lock, focus restoration
  React.useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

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
        ).filter((el) => el.offsetParent !== null || el.offsetWidth > 0 || el.offsetHeight > 0);

        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !drawerRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !drawerRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      clearTimeout(timer);
      if (triggerRef?.current && typeof triggerRef.current.focus === "function") {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-start bg-neutral-950/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
    >
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        id="mobile-nav-drawer"
        data-testid="mobile-nav-drawer"
        tabIndex={-1}
        className="w-full max-w-xs sm:max-w-sm h-full bg-white border-r border-neutral-200 shadow-2xl flex flex-col focus:outline-hidden animate-in slide-in-from-left duration-200 overflow-hidden"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-200 bg-neutral-50/70">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-[#b45309] uppercase block">
              Demonstration Menu
            </span>
            <h2
              id={titleId}
              className="text-lg font-serif font-bold text-[#0f172a]"
            >
              JAWED JEWELLERS
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            data-testid="btn-close-mobile-nav"
            className="cursor-pointer p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200/60 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Primary Navigation Links (Home, Shop, About, Contact) */}
        <ResponsiveNavHeader variant="mobile" onNavigate={onClose} />

        {/* Scrollable Categories List */}
        <div className="flex-1 overflow-y-auto divide-y divide-neutral-100">
          {STOREFRONT_NAVIGATION.map((cat: CategoryNavData) => {
            const isExpanded = !!expandedCategories[cat.id];
            const accordionId = `mobile-accordion-${cat.id}`;
            return (
              <div key={cat.id} className="text-sm">
                <button
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  aria-expanded={isExpanded}
                  aria-controls={accordionId}
                  data-testid={`btn-mobile-cat-${cat.id}`}
                  className="flex items-center justify-between w-full py-3.5 px-4 text-left font-serif text-base font-medium text-[#0f172a] hover:bg-neutral-50 min-h-[48px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
                >
                  <span>{cat.label}</span>
                  <svg
                    className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${
                      isExpanded ? "rotate-180 text-[#064e3b]" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isExpanded && (
                  <div
                    id={accordionId}
                    data-testid={`mobile-panel-${cat.id}`}
                    className="bg-neutral-50/80 px-4 py-2 border-t border-neutral-100 space-y-4"
                  >
                    {cat.columns.map((col, colIdx) => (
                      <div key={colIdx} className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#064e3b] block py-1">
                          {col.title}
                        </span>
                        <ul className="space-y-0.5" role="list">
                          {col.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <Link
                                to={item.href}
                                onClick={onClose}
                                className="flex items-center justify-between py-2.5 px-2 text-xs text-neutral-600 hover:text-[#064e3b] hover:bg-neutral-100 rounded min-h-[44px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
                              >
                                <span>{item.label}</span>
                                {item.isPocDemo && (
                                  <span className="text-[9px] uppercase font-bold tracking-wider px-1 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                    Interactive POC
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {/* View all in category link */}
                    <div className="pt-2 border-t border-neutral-200/60">
                      <Link
                        to={cat.href}
                        onClick={onClose}
                        className="flex items-center gap-1.5 py-2 text-xs font-bold text-[#064e3b] hover:text-[#043628] min-h-[44px]"
                      >
                        <span>View All {cat.label}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer / Utility Shortcuts */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50 space-y-2 text-xs">
          <Link
            to="/business-hub"
            onClick={onClose}
            data-testid="mobile-drawer-business-hub-link"
            className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white font-medium min-h-[44px] hover:bg-neutral-800 transition-colors"
          >
            <span>🏢 Business Hub</span>
            <span>&rarr;</span>
          </Link>
          <Link
            to="/poc/product"
            onClick={onClose}
            className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[#064e3b] font-medium min-h-[44px] hover:bg-emerald-100 transition-colors"
          >
            <span>Noor Diamond Band POC</span>
            <span className="font-mono font-bold">₹73,619</span>
          </Link>
          <Link
            to="/design-system"
            onClick={onClose}
            className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-neutral-200 text-neutral-700 font-medium min-h-[44px] hover:bg-neutral-100 transition-colors"
          >
            <span>🎨 Design System Showcase</span>
            <span>&rarr;</span>
          </Link>
          <div className="pt-2 text-center text-[11px] text-neutral-400">
            Jawed Jewellers • Fictional Demo Storefront
          </div>
        </div>
      </div>
    </div>
  );
};

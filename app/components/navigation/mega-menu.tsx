import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import type { CategoryNavData } from "./navigation-data";

export interface MegaMenuProps {
  category: CategoryNavData;
  isOpen: boolean;
  onClose: () => void;
  id: string;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  category,
  isOpen,
  onClose,
  id,
}) => {
  const menuRef = React.useRef<HTMLDivElement>(null);

  // Close on Escape key
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id={id}
      ref={menuRef}
      role="region"
      aria-label={`${category.label} Navigation Menu`}
      className="absolute left-0 right-0 top-full z-40 bg-white border-b border-neutral-200 shadow-xl transition-all duration-200 animate-in fade-in slide-in-from-top-1"
    >
      <Container size="lg" className="py-8">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-100">
          <div className="flex items-baseline gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#b45309]">
              Demonstration Category
            </span>
            <h2 className="text-xl font-serif font-bold text-[#0f172a]">
              {category.label}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${category.label} menu`}
            className="cursor-pointer text-xs text-neutral-500 hover:text-neutral-800 p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-neutral-100 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
          >
            <span className="sr-only">Close</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sub-category columns */}
          {category.columns.map((col, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#064e3b] border-b border-neutral-100 pb-2">
                {col.title}
              </h3>
              <ul className="space-y-1" role="list">
                {col.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <Link
                      to={item.href}
                      onClick={onClose}
                      className="group flex items-center justify-between py-2 text-sm text-neutral-600 hover:text-[#064e3b] hover:translate-x-0.5 transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309] rounded-md px-1.5"
                    >
                      <span className="group-hover:font-medium">{item.label}</span>
                      {item.isPocDemo && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                          Active POC
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Featured Card */}
          {category.featured && (
            <div className="rounded-xl border border-neutral-200 bg-[#fffbeb] p-5 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#b45309] px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300">
                    {category.featured.badge || "Featured"}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">Jawed Jewellers</span>
                </div>
                {category.featured.imageSrc && (
                  <div className="mt-3 aspect-[16/10] w-full rounded-lg overflow-hidden border border-amber-200/70 bg-white">
                    <img
                      src={category.featured.imageSrc}
                      alt={category.featured.imageAlt || category.featured.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}
                <h4 className="mt-3 text-base font-serif font-bold text-[#0f172a]">
                  {category.featured.title}
                </h4>
                <p className="text-xs font-medium text-[#b45309] mt-0.5">
                  {category.featured.subtitle}
                </p>
                <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                  {category.featured.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-amber-200/60">
                <Link
                  to={category.featured.href}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064e3b] hover:text-[#043628] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309] rounded px-1 py-1"
                >
                  <span>{category.featured.ctaText}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Category catalogue & POC shortcut bar */}
        <div className="mt-6 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-[11px] text-neutral-500">
          <Link
            to={category.href}
            onClick={onClose}
            className="text-[#0f172a] hover:text-[#064e3b] hover:underline font-semibold"
          >
            View All {category.label} in Catalogue &rarr;
          </Link>
          <Link
            to="/poc/product"
            onClick={onClose}
            className="text-[#064e3b] hover:underline font-medium"
          >
            Explore Product Variant POC &rarr;
          </Link>
        </div>
      </Container>
    </div>
  );
};

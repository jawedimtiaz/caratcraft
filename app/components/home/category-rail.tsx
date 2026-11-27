import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { POPULAR_CATEGORIES } from "~/data/homepage";
import type { PopularCategory } from "~/types/homepage";

// Render bespoke luxury SVG iconography for each jewellery category
const CategoryIcon: React.FC<{ type: PopularCategory["iconType"] }> = ({ type }) => {
  switch (type) {
    case "ring":
      return (
        <svg className="w-8 h-8 text-[#b45309]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="14" r="7" />
          <polygon points="12,2 15,6 9,6" fill="currentColor" opacity="0.3" />
        </svg>
      );
    case "earring":
      return (
        <svg className="w-8 h-8 text-[#b45309]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="6" r="2" fill="currentColor" opacity="0.3" />
          <path d="M12 8v4" />
          <path d="M8 17a4 4 0 0 0 8 0c0-2-4-5-4-5s-4 3-4 5z" fill="currentColor" opacity="0.2" />
        </svg>
      );
    case "necklace":
      return (
        <svg className="w-8 h-8 text-[#b45309]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4c0 7 3.5 14 8 14s8-7 8-14" />
          <polygon points="12,14 14,18 10,18" fill="currentColor" opacity="0.4" />
        </svg>
      );
    case "bracelet":
      return (
        <svg className="w-8 h-8 text-[#b45309]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="12" cy="12" rx="9" ry="5" />
          <circle cx="12" cy="7" r="1.5" fill="currentColor" />
          <circle cx="6" cy="12" r="1.5" fill="currentColor" />
          <circle cx="18" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case "bangle":
      return (
        <svg className="w-8 h-8 text-[#b45309]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="6" strokeDasharray="2 2" />
        </svg>
      );
    case "solitaire":
      return (
        <svg className="w-8 h-8 text-[#b45309]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polygon points="12,3 21,9 12,21 3,9" fill="currentColor" opacity="0.25" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="12" y1="3" x2="12" y2="21" />
        </svg>
      );
    case "mens":
      return (
        <svg className="w-8 h-8 text-[#b45309]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="10" cy="14" r="5" />
          <line x1="14" y1="10" x2="20" y2="4" />
          <polyline points="15,4 20,4 20,9" />
        </svg>
      );
    case "bridal":
      return (
        <svg className="w-8 h-8 text-[#b45309]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2l2.5 5 5.5.8-4 3.9.9 5.5L12 14.5 7.1 17.2l.9-5.5-4-3.9 5.5-.8z" fill="currentColor" opacity="0.3" />
          <circle cx="12" cy="12" r="9" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      );
    default:
      return <div className="w-8 h-8 rounded-full bg-amber-200" />;
  }
};

export const CategoryRail: React.FC = () => {
  return (
    <section
      aria-label="Popular Jewellery Categories"
      className="py-12 bg-white border-b border-neutral-100"
      data-testid="category-rail"
    >
      <Container size="lg">
        {/* Section Heading */}
        <div className="text-center mb-8">
          <span className="text-[11px] uppercase tracking-widest font-semibold text-[#b45309]">
            Explore by Category
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#064e3b] mt-1">
            Popular Jewellery Categories
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1.5 max-w-xl mx-auto">
            Discover signature artisan designs across 8 core categories. Select any category to view planned catalogue destinations.
          </p>
        </div>

        {/* Category Cards: Horizontal scroll/snap on mobile, centered flex/grid on desktop */}
        <div
          tabIndex={0}
          aria-label="Category list"
          className="flex md:flex-wrap items-center md:justify-center gap-4 sm:gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory scrollbar-none focus:outline-none focus:ring-1 focus:ring-amber-400 rounded-lg px-2"
        >
          {POPULAR_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={cat.href}
              className="group flex-shrink-0 snap-start flex flex-col items-center w-28 sm:w-32 p-3 rounded-xl border border-neutral-100 hover:border-amber-300 hover:bg-amber-50/40 hover:shadow-md transition-all duration-300 text-center focus:outline-none focus:ring-2 focus:ring-[#b45309] focus:ring-offset-2 min-h-[44px] min-w-[44px]"
              data-testid={`category-card-${cat.id}`}
            >
              {/* Circular Icon Avatar */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-amber-50 to-neutral-100 border border-amber-200/80 flex items-center justify-center shadow-xs group-hover:scale-105 group-hover:border-amber-400 transition-transform duration-300">
                <CategoryIcon type={cat.iconType} />
              </div>

              {/* Title & Subtitle */}
              <span className="mt-3 text-xs sm:text-sm font-semibold text-[#0f172a] group-hover:text-[#064e3b] transition-colors">
                {cat.title}
              </span>
              <span className="text-[10px] text-neutral-400 mt-0.5 group-hover:text-neutral-600 truncate max-w-[100px]">
                {cat.subtitle}
              </span>
            </Link>
          ))}
        </div>

        {/* Clarification footnote */}
        <div className="mt-6 text-center text-[11px] text-neutral-400">
          Planned demonstration categories • Comprehensive faceted catalogue filtering scheduled for Phase 6.3
        </div>
      </Container>
    </section>
  );
};

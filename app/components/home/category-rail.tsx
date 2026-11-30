import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { POPULAR_CATEGORIES } from "~/data/homepage";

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
            Discover signature artisan designs across 8 curated jewellery categories with instant faceted catalogue filtering.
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
              {/* Circular Studio Product Thumbnail */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FAF8F5] border border-amber-200/80 overflow-hidden shadow-xs group-hover:border-amber-400 transition-colors duration-300">
                <img
                  src={cat.imageSrc}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
                />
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
          Select any category to explore interactive metal, purity, occasion, and price filters in the catalogue.
        </div>
      </Container>
    </section>
  );
};

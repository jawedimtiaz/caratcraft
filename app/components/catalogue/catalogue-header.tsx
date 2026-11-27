import * as React from "react";
import { Link } from "react-router";
import { CATEGORY_LABELS } from "~/utils/catalogue-filters";
import type { ProductCategory } from "~/types/catalogue";

interface CatalogueHeaderProps {
  category?: ProductCategory;
  totalDesigns: number;
}

export const CatalogueHeader: React.FC<CatalogueHeaderProps> = ({
  category,
  totalDesigns,
}) => {
  const categoryTitle = category ? CATEGORY_LABELS[category] : "All Fine Jewellery";

  return (
    <header className="mb-6 pt-4 pb-2" data-testid="catalogue-header">
      {/* Semantic Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex items-center gap-2 text-xs text-[#64748B]">
          <li>
            <Link
              to="/"
              className="hover:text-[#B45309] transition-colors focus:outline-none focus:ring-1 focus:ring-[#B45309] rounded px-1"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="select-none">
            &gt;
          </li>
          <li>
            {category ? (
              <Link
                to="/catalogue"
                className="hover:text-[#B45309] transition-colors focus:outline-none focus:ring-1 focus:ring-[#B45309] rounded px-1"
              >
                Jewellery
              </Link>
            ) : (
              <span className="font-medium text-[#0F172A]" aria-current="page">
                Jewellery
              </span>
            )}
          </li>
          {category && (
            <>
              <li aria-hidden="true" className="select-none">
                &gt;
              </li>
              <li>
                <span className="font-medium text-[#0F172A]" aria-current="page">
                  {categoryTitle}
                </span>
              </li>
            </>
          )}
        </ol>
      </nav>

      {/* Main Title and Design Counter */}
      <div className="flex flex-wrap items-baseline gap-3">
        <h1
          className="font-serif text-3xl sm:text-4xl font-normal text-[#0F172A] tracking-tight"
          data-testid="catalogue-heading"
        >
          {categoryTitle}
        </h1>
        <span
          className="text-sm sm:text-base font-sans font-medium text-[#64748B]"
          data-testid="design-counter"
        >
          ({totalDesigns} {totalDesigns === 1 ? "Design" : "Designs"})
        </span>
      </div>

      <p className="mt-1 text-sm text-[#64748B] max-w-2xl font-sans">
        Discover handcrafted demonstration luxury jewellery by Jawed Jewellers. Meticulously designed with solid gold, precious gemstones, and conflict-free diamonds.
      </p>
    </header>
  );
};

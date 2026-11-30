import * as React from "react";
import { Link } from "react-router";
import { Container } from "./container";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

const DEFAULT_BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { label: "Home", to: "/" },
  { label: "Fine Jewellery Atelier" },
];

export interface BreadcrumbProps {
  items?: BreadcrumbItem[];
  variant?: "dark" | "light";
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items = DEFAULT_BREADCRUMB_ITEMS,
  variant = "dark",
}) => {
  if (!items || items.length === 0) {
    return null;
  }

  const isDark = variant === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      data-testid="layout-breadcrumb"
      className={`font-sans border-b ${
        isDark
          ? "bg-[#051813] text-neutral-300 border-white/10"
          : "bg-[#FAF8F5] text-[#475569] border-[#E2E8F0]"
      }`}
    >
      <Container size="lg">
        <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2 py-2 text-xs">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            const showLink = Boolean(item.to) && !isLast;

            return (
              <React.Fragment key={`${item.label}-${idx}`}>
                {idx > 0 && (
                  <li
                    aria-hidden="true"
                    className={`select-none ${isDark ? "text-neutral-500" : "text-[#94A3B8]"}`}
                  >
                    /
                  </li>
                )}
                <li className="inline-flex items-center">
                  {showLink && item.to ? (
                    <Link
                      to={item.to}
                      data-testid={`breadcrumb-link-${idx}`}
                      className={`inline-flex items-center min-h-[28px] px-1 rounded-xs transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${
                        isDark
                          ? "text-neutral-200 hover:text-amber-300 focus-visible:ring-amber-300"
                          : "text-[#475569] hover:text-[#064E3B] focus-visible:ring-[#B45309]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      data-testid={`breadcrumb-current-${idx}`}
                      className={`inline-flex items-center min-h-[28px] px-1 font-medium whitespace-nowrap ${
                        isDark ? "text-amber-200" : "text-[#0F172A]"
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      </Container>
    </nav>
  );
};

export default Breadcrumb;

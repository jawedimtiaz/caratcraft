import * as React from "react";
import { Link, useLocation } from "react-router";
import { Container } from "./container";

export interface BreadcrumbsItem {
  label: string;
  to?: string;
}

const SEGMENT_LABELS: Record<string, string> = {
  catalogue: "Collection",
  rings: "Rings",
  earrings: "Earrings",
  necklaces: "Necklaces",
  bracelets: "Bracelets",
  bangles: "Bangles",
  solitaires: "Solitaires",
  mens: "Men's Jewellery",
  bridal: "Bridal Jewellery",
  product: "Jewellery",
  poc: "Interactive POC",
  wishlist: "Wishlist",
  bag: "Shopping Bag",
  "business-hub": "Business Hub",
  "design-system": "Design System",
  health: "Health",
};

const SEGMENT_LINK_OVERRIDES: Record<string, string> = {
  "/product": "/catalogue",
  "/poc": "/poc/product",
};

function formatSegmentLabel(segment: string): string {
  const normalized = segment.toLowerCase();
  if (SEGMENT_LABELS[normalized]) {
    return SEGMENT_LABELS[normalized];
  }
  return decodeURIComponent(segment)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function mapPathnameToBreadcrumbs(
  pathname: string,
  options?: {
    rootLabel?: string;
    homeCurrentLabel?: string;
  },
): BreadcrumbsItem[] {
  const rootLabel = options?.rootLabel ?? "Home";
  const homeCurrentLabel = options?.homeCurrentLabel ?? "Fine Jewellery Atelier";

  // Strip mount subpath if present so SSR/CSR segment mapping stays consistent
  const cleanedPath = pathname.replace(/^\/jawedjeweller(?=\/|$)/, "") || "/";
  const segments = cleanedPath.split("/").filter(Boolean);

  if (segments.length === 0) {
    return [
      { label: rootLabel, to: "/" },
      { label: homeCurrentLabel },
    ];
  }

  const trail: BreadcrumbsItem[] = [{ label: rootLabel, to: "/" }];
  let cumulativePath = "";

  segments.forEach((segment, index) => {
    cumulativePath += `/${segment}`;
    const isLast = index === segments.length - 1;
    const resolvedTarget = SEGMENT_LINK_OVERRIDES[cumulativePath] ?? cumulativePath;

    trail.push({
      label: formatSegmentLabel(segment),
      to: isLast ? undefined : resolvedTarget,
    });
  });

  return trail;
}

export interface BreadcrumbsProps {
  items?: BreadcrumbsItem[];
  pathnameOverride?: string;
  rootLabel?: string;
  homeCurrentLabel?: string;
  variant?: "dark" | "light";
  includeJsonLd?: boolean;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  pathnameOverride,
  rootLabel = "Home",
  homeCurrentLabel = "Fine Jewellery Atelier",
  variant = "dark",
  includeJsonLd = true,
}) => {
  const location = useLocation();
  const activePathname = pathnameOverride ?? location.pathname;

  const resolvedItems = React.useMemo(() => {
    if (items && items.length > 0) {
      return items;
    }
    return mapPathnameToBreadcrumbs(activePathname, {
      rootLabel,
      homeCurrentLabel,
    });
  }, [items, activePathname, rootLabel, homeCurrentLabel]);

  const structuredData = React.useMemo(
    () =>
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: resolvedItems.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.label,
          ...(item.to ? { item: item.to } : {}),
        })),
      }),
    [resolvedItems],
  );

  if (resolvedItems.length === 0) {
    return null;
  }

  const isDark = variant === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      data-testid="layout-breadcrumb"
      data-route-path={activePathname}
      className={`font-sans border-b ${
        isDark
          ? "bg-[#051813] text-neutral-300 border-white/10"
          : "bg-[#FAF8F5] text-[#475569] border-[#E2E8F0]"
      }`}
    >
      {includeJsonLd && (
        <script
          type="application/ld+json"
          data-testid="breadcrumbs-jsonld"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
      )}

      <Container size="lg">
        <ol
          itemScope
          itemType="https://schema.org/BreadcrumbList"
          className="flex flex-wrap items-center gap-1.5 sm:gap-2 py-2 text-xs"
        >
          {resolvedItems.map((item, idx) => {
            const isLast = idx === resolvedItems.length - 1;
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
                <li
                  itemProp="itemListElement"
                  itemScope
                  itemType="https://schema.org/ListItem"
                  className="inline-flex items-center"
                >
                  {showLink && item.to ? (
                    <Link
                      to={item.to}
                      itemProp="item"
                      data-testid={`breadcrumb-link-${idx}`}
                      className={`inline-flex items-center min-h-[28px] px-1 rounded-xs transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${
                        isDark
                          ? "text-neutral-200 hover:text-amber-300 focus-visible:ring-amber-300"
                          : "text-[#475569] hover:text-[#064E3B] focus-visible:ring-[#B45309]"
                      }`}
                    >
                      <span itemProp="name">{item.label}</span>
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      itemProp="name"
                      data-testid={`breadcrumb-current-${idx}`}
                      className={`inline-flex items-center min-h-[28px] px-1 font-medium whitespace-nowrap ${
                        isDark ? "text-amber-200" : "text-[#0F172A]"
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                  <meta itemProp="position" content={String(idx + 1)} />
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      </Container>
    </nav>
  );
};

export default Breadcrumbs;

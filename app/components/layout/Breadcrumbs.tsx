import * as React from "react";
import { Link, useLocation } from "react-router";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import { getProductDetailBySlug } from "~/data/product-detail";
import { Container } from "./container";

export interface BreadcrumbsItem {
  label: string;
  to?: string;
}

const SEGMENT_LABELS: Record<string, string> = {
  catalogue: "Jewellery",
  rings: "Rings",
  earrings: "Earrings",
  necklaces: "Necklaces",
  bracelets: "Bracelets",
  bangles: "Bangles",
  solitaires: "Solitaires",
  mens: "Men's Jewellery",
  bridal: "Bridal Sets",
  product: "Jewellery",
  poc: "Interactive POC",
  wishlist: "My Wishlist",
  bag: "Shopping Bag",
  orders: "My Orders",
  "track-order": "Track Order",
  "business-hub": "Business Hub",
  "design-system": "Design System",
  health: "Health",
};

const COLLECTION_SLUGS: Record<string, string> = {
  "rani-sahiba": "Rani Sahiba Bridal",
  virasat: "Virasat Temple Gold",
  noor: "Noor Everyday Diamonds",
  falak: "Falak Modern Geometry",
};

const QUICK_CATEGORY_LINKS: { label: string; to: string }[] = [
  { label: "Rings", to: "/catalogue/rings" },
  { label: "Earrings", to: "/catalogue/earrings" },
  { label: "Necklaces", to: "/catalogue/necklaces" },
  { label: "Bracelets", to: "/catalogue/bracelets" },
  { label: "Solitaires", to: "/catalogue/solitaires" },
  { label: "Bridal Sets", to: "/catalogue/bridal" },
];

export function formatSegmentLabel(segment: string): string {
  const normalized = segment.toLowerCase();
  if (SEGMENT_LABELS[normalized]) {
    return SEGMENT_LABELS[normalized];
  }
  if (COLLECTION_SLUGS[normalized]) {
    return COLLECTION_SLUGS[normalized];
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
    search?: string;
  },
): BreadcrumbsItem[] {
  const rootLabel = options?.rootLabel ?? "Home";
  const homeCurrentLabel = options?.homeCurrentLabel ?? "Fine Jewellery Atelier";

  // Strip mount subpath if present so SSR/CSR segment mapping stays consistent
  const cleanedPath = pathname.replace(/^\/jawedjeweller(?=\/|$)/, "") || "/";
  const segments = cleanedPath.split("/").filter(Boolean);
  const searchParams = new URLSearchParams(options?.search ?? "");

  // 1. Homepage: Home / Fine Jewellery Atelier
  if (segments.length === 0) {
    return [
      { label: rootLabel, to: "/" },
      { label: homeCurrentLabel },
    ];
  }

  const firstSegment = segments[0].toLowerCase();

  // 2. Catalogue & Category hierarchy: Home / Jewellery [/ Category] [/ Collection or Search]
  if (firstSegment === "catalogue") {
    const pathCategory = segments[1]?.toLowerCase();
    const queryCategory = searchParams.get("category")?.toLowerCase() ?? undefined;
    const activeCategory = pathCategory || queryCategory;
    const activeCollection = searchParams.get("collection") ?? undefined;
    const activePurity = searchParams.get("purity") ?? undefined;
    const activeQuery = searchParams.get("q") ?? undefined;

    const trail: BreadcrumbsItem[] = [{ label: rootLabel, to: "/" }];
    const hasSubLevel = Boolean(activeCategory || activeCollection || activePurity || activeQuery);

    trail.push({
      label: "Jewellery",
      to: hasSubLevel ? "/catalogue" : undefined,
    });

    if (activeCategory) {
      const hasDeeperFilter = Boolean(activeCollection || activePurity || activeQuery);
      trail.push({
        label: formatSegmentLabel(activeCategory),
        to: hasDeeperFilter ? `/catalogue/${activeCategory}` : undefined,
      });
    }

    if (activeCollection) {
      trail.push({
        label: formatSegmentLabel(activeCollection),
      });
    } else if (activePurity) {
      trail.push({
        label: `${activePurity} Gold`,
      });
    } else if (activeQuery) {
      trail.push({
        label: `Search: "${activeQuery}"`,
      });
    }

    return trail;
  }

  // 3. Product Detail Page hierarchy: Home / Jewellery / {Category} / {Product Title}
  if (firstSegment === "product" && segments[1]) {
    const slug = segments[1];
    const detail = getProductDetailBySlug(slug);
    const catalogMatch =
      detail ?? SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.slug === slug);

    const trail: BreadcrumbsItem[] = [
      { label: rootLabel, to: "/" },
      { label: "Jewellery", to: "/catalogue" },
    ];

    if (catalogMatch) {
      trail.push({
        label: formatSegmentLabel(catalogMatch.category),
        to: `/catalogue/${catalogMatch.category}`,
      });
      trail.push({
        label: catalogMatch.title,
      });
    } else {
      trail.push({
        label: formatSegmentLabel(slug),
      });
    }

    return trail;
  }

  // 4. Interactive POC Product hierarchy: Home / Jewellery / Rings / Noor Diamond Eternity Band (POC)
  if (firstSegment === "poc" && segments[1]?.toLowerCase() === "product") {
    return [
      { label: rootLabel, to: "/" },
      { label: "Jewellery", to: "/catalogue" },
      { label: "Rings", to: "/catalogue/rings" },
      { label: "Noor Diamond Eternity Band (POC)" },
    ];
  }

  // 5. Fallback general path hierarchy
  const trail: BreadcrumbsItem[] = [{ label: rootLabel, to: "/" }];
  let cumulativePath = "";

  segments.forEach((segment, index) => {
    cumulativePath += `/${segment}`;
    const isLast = index === segments.length - 1;

    trail.push({
      label: formatSegmentLabel(segment),
      to: isLast ? undefined : cumulativePath,
    });
  });

  return trail;
}

export interface BreadcrumbsProps {
  items?: BreadcrumbsItem[];
  pathnameOverride?: string;
  searchOverride?: string;
  rootLabel?: string;
  homeCurrentLabel?: string;
  variant?: "dark" | "light" | "inline";
  includeJsonLd?: boolean;
  testId?: string;
  className?: string;
  showCategoryQuickLinks?: boolean;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  pathnameOverride,
  searchOverride,
  rootLabel = "Home",
  homeCurrentLabel = "Fine Jewellery Atelier",
  variant = "dark",
  includeJsonLd = true,
  testId = "layout-breadcrumb",
  className = "",
  showCategoryQuickLinks,
}) => {
  const location = useLocation();
  const activePathname = pathnameOverride ?? location.pathname;
  const activeSearch = searchOverride ?? location.search;
  const cleanedPath = activePathname.replace(/^\/jawedjeweller(?=\/|$)/, "") || "/";

  const resolvedItems = React.useMemo(() => {
    if (items && items.length > 0) {
      return items;
    }
    return mapPathnameToBreadcrumbs(activePathname, {
      rootLabel,
      homeCurrentLabel,
      search: activeSearch,
    });
  }, [items, activePathname, activeSearch, rootLabel, homeCurrentLabel]);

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
  const isInline = variant === "inline";
  const displayQuickCategories =
    showCategoryQuickLinks ?? (isDark && cleanedPath === "/");

  const listContent = (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <ol
        itemScope
        itemType="https://schema.org/BreadcrumbList"
        className={`flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs ${
          isInline ? "py-1" : "py-2"
        }`}
      >
        {resolvedItems.map((item, idx) => {
          const isLast = idx === resolvedItems.length - 1;
          const showLink = Boolean(item.to) && !isLast;

          return (
            <React.Fragment key={`${item.label}-${idx}`}>
              {idx > 0 && (
                <li
                  aria-hidden="true"
                  className={`select-none ${
                    isDark ? "text-neutral-500" : "text-[#94A3B8]"
                  }`}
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
                      isDark ? "text-amber-200" : "text-[#0F172A] font-semibold"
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

      {displayQuickCategories && (
        <div
          data-testid="breadcrumb-category-shortcuts"
          className="hidden md:flex items-center gap-1.5 text-[11px] py-1.5"
        >
          <span
            className={`uppercase tracking-wider font-semibold mr-1 ${
              isDark ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            Explore:
          </span>
          {QUICK_CATEGORY_LINKS.map((cat, idx) => (
            <React.Fragment key={cat.to}>
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={isDark ? "text-neutral-600" : "text-neutral-300"}
                >
                  ·
                </span>
              )}
              <Link
                to={cat.to}
                data-testid={`breadcrumb-shortcut-${cat.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`px-1.5 py-0.5 rounded-xs transition-colors whitespace-nowrap ${
                  isDark
                    ? "text-neutral-300 hover:text-amber-300"
                    : "text-neutral-600 hover:text-[#064E3B]"
                }`}
              >
                {cat.label}
              </Link>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      {includeJsonLd && (
        <span
          hidden
          aria-hidden="true"
          data-testid="breadcrumbs-jsonld"
          data-jsonld={structuredData}
        >
          {structuredData}
        </span>
      )}

      <nav
        aria-label="Breadcrumb"
        data-testid={testId}
        data-route-path={cleanedPath}
        className={`font-sans ${
          isInline
            ? ""
            : isDark
              ? "bg-[#051813] text-neutral-300 border-b border-white/10"
              : "bg-[#FAF8F5] text-[#475569] border-b border-[#E2E8F0]"
        } ${className}`.trim()}
      >
        {isInline ? listContent : <Container size="lg">{listContent}</Container>}
      </nav>
    </>
  );
};

export default Breadcrumbs;

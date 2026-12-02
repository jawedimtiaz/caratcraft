import * as React from "react";
import { Link, useLocation } from "react-router";

export interface PrimaryNavItem {
  id: "home" | "shop" | "orders" | "track-order" | "about" | "contact";
  label: string;
  to: string;
}

export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  { id: "home", label: "Home", to: "/" },
  { id: "shop", label: "Shop", to: "/catalogue" },
  { id: "orders", label: "My Orders", to: "/#my-orders" },
  { id: "track-order", label: "Track Order", to: "/track-order" },
  { id: "about", label: "About", to: "/#about" },
  { id: "contact", label: "Contact", to: "/business-hub" },
];

export interface ResponsiveNavHeaderProps {
  variant?: "desktop" | "mobile";
  items?: PrimaryNavItem[];
  onNavigate?: () => void;
  className?: string;
}

function isNavItemActive(
  item: PrimaryNavItem,
  pathname: string,
  hash: string,
): boolean {
  const withoutBase = pathname.replace(/^\/jawedjeweller(?=\/|$)/, "");
  const normalizedPath = withoutBase.replace(/\/+$/, "") || "/";
  if (item.id === "home") {
    return normalizedPath === "/" && hash !== "#about" && hash !== "#my-orders";
  }
  if (item.id === "shop") {
    return (
      normalizedPath === "/catalogue" ||
      normalizedPath.startsWith("/catalogue/") ||
      normalizedPath.startsWith("/product/")
    );
  }
  if (item.id === "orders") {
    return (
      normalizedPath === "/orders" ||
      (normalizedPath === "/" && hash === "#my-orders")
    );
  }
  if (item.id === "track-order") {
    return (
      normalizedPath === "/track-order" ||
      normalizedPath.startsWith("/track-order/")
    );
  }
  if (item.id === "about") {
    return normalizedPath === "/" && hash === "#about";
  }
  if (item.id === "contact") {
    return normalizedPath === "/business-hub";
  }
  return false;
}

export const ResponsiveNavHeader: React.FC<ResponsiveNavHeaderProps> = ({
  variant = "desktop",
  items = PRIMARY_NAV_ITEMS,
  onNavigate,
  className = "",
}) => {
  const location = useLocation();

  const handleLinkClick = (to: string) => {
    onNavigate?.();
    if (typeof document !== "undefined" && to.startsWith("/#")) {
      const targetId = to.slice(2);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        window.setTimeout(() => {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 30);
      }
    }
  };

  if (variant === "mobile") {
    return (
      <nav
        aria-label="Primary Site Navigation"
        data-testid="mobile-primary-nav"
        className={`px-4 py-3 border-b border-neutral-200 bg-[#FCFBF9] ${className}`}
      >
        <p className="text-[11px] font-medium tracking-wider text-neutral-500 mb-2">
          Explore
        </p>
        <ul className="grid grid-cols-2 gap-1.5" role="list">
          {items.map((item) => {
            const active = isNavItemActive(item, location.pathname, location.hash);
            return (
              <li key={item.id}>
                <Link
                  to={item.to}
                  onClick={() => handleLinkClick(item.to)}
                  aria-current={active ? "page" : undefined}
                  data-testid={`mobile-nav-link-${item.id}`}
                  className={`flex items-center justify-center min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
                    active
                      ? "bg-[#064e3b] text-white"
                      : "bg-white text-[#0f172a] border border-neutral-200 hover:border-[#b45309]/50 hover:text-[#064e3b]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Primary Site Navigation"
      data-testid="primary-nav-header"
      className={`hidden md:flex items-center justify-center order-last w-full border-t border-neutral-100 pt-2 lg:order-none lg:w-auto lg:border-t-0 lg:pt-0 ${className}`}
    >
      <ul className="flex items-center gap-4 lg:gap-7" role="list">
        {items.map((item) => {
          const active = isNavItemActive(item, location.pathname, location.hash);
          return (
            <li key={item.id}>
              <Link
                to={item.to}
                onClick={() => handleLinkClick(item.to)}
                aria-current={active ? "page" : undefined}
                data-testid={`header-nav-link-${item.id}`}
                className={`relative inline-flex items-center min-h-[44px] px-1 text-xs lg:text-sm font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] rounded-xs ${
                  active
                    ? "text-[#064e3b] font-semibold after:absolute after:inset-x-0 after:bottom-2 after:h-[2px] after:bg-[#b45309] after:rounded-full"
                    : "text-neutral-700 hover:text-[#064e3b] hover:underline decoration-[#b45309]/60"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default ResponsiveNavHeader;

import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { useCart } from "~/context/cart-context";
import { useCartUI } from "~/context/cart-ui-context";
import { useWishlist } from "~/context/wishlist-context";
import { STOREFRONT_NAVIGATION, type CategoryNavData } from "./navigation-data";
import { MegaMenu } from "./mega-menu";
import { SearchOverlay } from "./search-overlay";
import { MobileNavDrawer } from "./mobile-nav-drawer";
import { ResponsiveNavHeader } from "./ResponsiveNavHeader";
import { HeaderSearchBar } from "./HeaderSearchBar";

export interface GlobalHeaderProps {
  badgeText?: string;
  activeCategoryOverride?: string;
}

export const GlobalHeader: React.FC<GlobalHeaderProps> = ({
  badgeText = "Demonstration Platform",
}) => {
  const [activeMegaMenu, setActiveMegaMenu] = React.useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = React.useState(false);

  // Wishlist and Cart context counters
  const { wishlistCount, isHydrated: isWishlistHydrated } = useWishlist();
  const { itemCount: cartCount, isHydrated: isCartHydrated } = useCart();
  const { openMiniCart } = useCartUI();

  const headerRef = React.useRef<HTMLElement>(null);
  const mobileMenuBtnRef = React.useRef<HTMLButtonElement>(null);
  const categoryBtnRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  // Close mega-menu on click outside
  React.useEffect(() => {
    if (!activeMegaMenu) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMegaMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [activeMegaMenu]);

  // Handle Escape key for mega-menu
  const handleCategoryKeyDown = (e: React.KeyboardEvent, catId: string) => {
    if (e.key === "Escape" && activeMegaMenu) {
      e.preventDefault();
      setActiveMegaMenu(null);
      categoryBtnRefs.current[catId]?.focus();
    }
  };

  const toggleMegaMenu = (catId: string) => {
    setActiveMegaMenu((prev) => (prev === catId ? null : catId));
  };

  const activeCategoryData = STOREFRONT_NAVIGATION.find(
    (c) => c.id === activeMegaMenu
  );

  return (
    <header
      ref={headerRef}
      className="relative z-30 bg-white border-b border-neutral-200 shadow-xs"
    >
      {/* 1. Top Brand Micro-Bar */}
      <div className="bg-[#064e3b] text-white text-[11px] py-1.5 px-4 text-center tracking-widest font-medium uppercase">
        <span>Jawed Jewellers &bull; Mastercraft Fine Jewellery &bull; Bespoke Showroom Appointments</span>
      </div>

      {/* 2. Main Header Bar */}
      <Container size="lg">
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-1 sm:gap-x-3 lg:gap-x-8 gap-y-2 py-3.5 md:py-4">
          {/* Mobile Menu Trigger */}
          <div className="flex items-center md:hidden shrink-0">
            <button
              ref={mobileMenuBtnRef}
              type="button"
              onClick={() => setIsMobileNavOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileNavOpen}
              aria-controls="mobile-nav-drawer"
              data-testid="btn-open-mobile-nav"
              className="cursor-pointer p-2.5 -ml-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-neutral-700 hover:text-[#064e3b] hover:bg-neutral-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Brand Identity / Logo */}
          <div className="flex flex-col text-center md:text-left min-w-0 md:shrink-0">
            <span className="text-[9px] sm:text-[10px] font-bold tracking-widest text-[#b45309] uppercase truncate">
              {badgeText}
            </span>
            <Link
              to="/"
              data-testid="brand-logo-link"
              className="min-h-[44px] inline-flex items-center justify-center md:justify-start text-base sm:text-xl lg:text-2xl font-serif font-bold tracking-tight text-[#0f172a] hover:text-[#064e3b] transition-colors md:whitespace-nowrap leading-tight"
            >
              <span className="text-base sm:text-xl lg:text-2xl font-serif font-bold tracking-tight inline">
                JAWED JEWELLERS
              </span>
            </Link>
          </div>

          {/* Primary Responsive Site Navigation (Home, Shop, About, Contact) */}
          <ResponsiveNavHeader variant="desktop" />

          {/* Utility Actions */}
          <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search catalogue"
              data-testid="btn-open-search"
              className="cursor-pointer p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-neutral-600 hover:text-[#064e3b] hover:bg-neutral-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Saved Wishlist Entry Point */}
            <Link
              to="/wishlist"
              aria-label={
                isWishlistHydrated && wishlistCount > 0
                  ? `Saved Wishlist (${wishlistCount} item${wishlistCount === 1 ? "" : "s"})`
                  : "Saved Wishlist (0 items)"
              }
              data-testid="btn-wishlist-entry"
              className="cursor-pointer p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-neutral-600 hover:text-[#064e3b] hover:bg-neutral-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309] relative"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {isWishlistHydrated && wishlistCount > 0 && (
                <span
                  data-testid="header-wishlist-badge"
                  className="absolute -top-1 -right-1 bg-[#B45309] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center ring-2 ring-white shadow-xs"
                >
                  {wishlistCount}
                </span>
              )}
              <span className="sr-only">
                {isWishlistHydrated && wishlistCount > 0
                  ? `Wishlist, ${wishlistCount} saved product${wishlistCount === 1 ? "" : "s"}`
                  : "Saved items: 0"}
              </span>
            </Link>

            {/* Shopping Bag Entry Point */}
            <button
              type="button"
              onClick={openMiniCart}
              data-hydrated={isCartHydrated ? "true" : "false"}
              aria-label={
                isCartHydrated && cartCount > 0
                  ? `Shopping Bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`
                  : "Shopping Bag (0 items)"
              }
              data-testid="btn-bag-entry"
              className="cursor-pointer p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-neutral-600 hover:text-[#064e3b] hover:bg-neutral-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309] relative"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {isCartHydrated && cartCount > 0 && (
                <span
                  data-testid="header-bag-badge"
                  className="absolute -top-1 -right-1 bg-[#064E3B] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center ring-2 ring-white shadow-xs"
                >
                  {cartCount}
                </span>
              )}
              <span className="sr-only">
                {isCartHydrated && cartCount > 0
                  ? `Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`
                  : "Shopping bag: 0 items"}
              </span>
            </button>

            {/* Quick Link to Business Hub */}
            <Link
              to="/business-hub"
              data-testid="header-business-hub-link"
              className="hidden md:inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors ml-1 lg:ml-2 min-h-[44px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309] whitespace-nowrap"
            >
              <span>Business Hub &rarr;</span>
            </Link>
          </div>
        </div>

        {/* 2B. Inline Header Product Search Bar (Search by Name or Type) */}
        <div className="pb-3 pt-0.5 border-t border-neutral-100/80 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            to="/#my-orders"
            onClick={() => {
              if (typeof document !== "undefined") {
                const targetEl = document.getElementById("my-orders");
                if (targetEl) {
                  window.setTimeout(() => {
                    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
                  }, 30);
                }
              }
            }}
            data-testid="header-mobile-my-orders-link"
            className="md:hidden inline-flex items-center justify-center min-h-[44px] px-3 py-1.5 rounded-lg border border-neutral-300 bg-[#FAF8F5] hover:border-[#064e3b] text-xs font-semibold text-[#064e3b] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
          >
            My Orders
          </Link>
          <span className="hidden lg:inline text-[11px] font-medium text-neutral-500 tracking-wide whitespace-nowrap">
            Quick Catalogue Finder &bull; Search by Piece Name, Metal, or Jewelry Type
          </span>
          <HeaderSearchBar className="w-full lg:max-w-md xl:max-w-lg ml-auto" />
        </div>

        {/* 3. Desktop Category Navigation Bar */}
        <nav
          className="hidden md:flex items-center justify-center border-t border-neutral-100 py-1"
          aria-label="Main Storefront Categories"
        >
          <ul className="flex items-center gap-1 lg:gap-2 flex-wrap justify-center">
            {STOREFRONT_NAVIGATION.map((cat: CategoryNavData) => {
              const isOpen = activeMegaMenu === cat.id;
              const menuId = `mega-menu-${cat.id}`;
              return (
                <li key={cat.id} className="relative">
                  <button
                    ref={(el) => {
                      categoryBtnRefs.current[cat.id] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    id={`nav-btn-${cat.id}`}
                    data-testid={`nav-cat-${cat.id}`}
                    onClick={() => toggleMegaMenu(cat.id)}
                    onKeyDown={(e) => handleCategoryKeyDown(e, cat.id)}
                    className={`cursor-pointer group flex items-center gap-1.5 px-3 py-2 text-xs font-medium uppercase tracking-wider rounded-lg transition-all min-h-[44px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309] ${
                      isOpen
                        ? "text-[#064e3b] font-bold bg-emerald-50/80 shadow-2xs"
                        : "text-[#0f172a] hover:text-[#064e3b] hover:bg-neutral-50"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <svg
                      className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#064e3b]" : "group-hover:text-neutral-600"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>

      {/* 4. Desktop Mega-Menu Container */}
      {activeCategoryData && (
        <MegaMenu
          category={activeCategoryData}
          isOpen={true}
          onClose={() => {
            setActiveMegaMenu(null);
            if (activeMegaMenu) {
              categoryBtnRefs.current[activeMegaMenu]?.focus();
            }
          }}
          id={`mega-menu-${activeCategoryData.id}`}
        />
      )}

      {/* 5. Search Overlay Component */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* 6. Mobile Navigation Drawer */}
      <MobileNavDrawer
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        triggerRef={mobileMenuBtnRef}
      />
    </header>
  );
};

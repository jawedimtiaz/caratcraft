import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { Modal } from "~/components/ui/modal";
import { Button } from "~/components/ui/button";
import { STOREFRONT_NAVIGATION, type CategoryNavData } from "./navigation-data";
import { MegaMenu } from "./mega-menu";
import { SearchOverlay } from "./search-overlay";
import { MobileNavDrawer } from "./mobile-nav-drawer";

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

  // Demo utility states for Wishlist and Cart
  const [isWishlistModalOpen, setIsWishlistModalOpen] = React.useState(false);
  const [isBagModalOpen, setIsBagModalOpen] = React.useState(false);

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
      <div className="bg-[#064e3b] text-white text-[11px] py-1.5 px-4 text-center tracking-wider font-medium">
        <span>Explore Our Collections &bull; Crafted for Every Occasion &bull; Personal Showroom Assistance</span>
      </div>

      {/* 2. Main Header Bar */}
      <Container size="lg">
        <div className="flex items-center justify-between py-3.5 md:py-4">
          {/* Mobile Menu Trigger */}
          <div className="flex items-center md:hidden">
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
          <div className="flex flex-col text-center md:text-left">
            <span className="text-[10px] font-bold tracking-widest text-[#b45309] uppercase">
              {badgeText}
            </span>
            <Link
              to="/"
              className="text-2xl md:text-2xl font-serif font-bold tracking-tight text-[#0f172a] hover:text-[#064e3b] transition-colors"
            >
              <h1 className="text-2xl font-serif font-bold tracking-tight inline">
                JAWED JEWELLERS
              </h1>
            </Link>
          </div>

          {/* Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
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
            <button
              type="button"
              onClick={() => setIsWishlistModalOpen(true)}
              aria-label="Saved Wishlist (0 items)"
              data-testid="btn-wishlist-entry"
              className="cursor-pointer p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-neutral-600 hover:text-[#064e3b] hover:bg-neutral-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309] relative"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="sr-only">Saved items: 0</span>
            </button>

            {/* Shopping Bag Entry Point */}
            <button
              type="button"
              onClick={() => setIsBagModalOpen(true)}
              aria-label="Shopping Bag (0 items)"
              data-testid="btn-bag-entry"
              className="cursor-pointer p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-neutral-600 hover:text-[#064e3b] hover:bg-neutral-100 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309] relative"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="sr-only">Shopping bag: 0 items</span>
            </button>

            {/* Quick Link to Business Hub */}
            <Link
              to="/business-hub"
              className="hidden lg:inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors ml-2 min-h-[44px] flex items-center focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#b45309]"
            >
              <span>Business Hub &rarr;</span>
            </Link>
          </div>
        </div>

        {/* 3. Desktop Category Navigation Bar */}
        <nav
          className="hidden md:flex items-center justify-center border-t border-neutral-100 py-1"
          aria-label="Main Storefront Categories"
        >
          <ul className="flex items-center gap-1 lg:gap-2 flex-wrap justify-center" role="menubar">
            {STOREFRONT_NAVIGATION.map((cat: CategoryNavData) => {
              const isOpen = activeMegaMenu === cat.id;
              const menuId = `mega-menu-${cat.id}`;
              return (
                <li key={cat.id} role="none" className="relative">
                  <button
                    ref={(el) => {
                      categoryBtnRefs.current[cat.id] = el;
                    }}
                    type="button"
                    role="menuitem"
                    aria-haspopup="true"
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

      {/* 7. Wishlist Entry Demonstration Modal */}
      <Modal
        isOpen={isWishlistModalOpen}
        onClose={() => setIsWishlistModalOpen(false)}
        title="Saved Wishlist (0 Items)"
        description="Save your favourite jewellery designs and review them anytime during your demonstration session."
        footer={
          <div className="flex items-center justify-between w-full">
            <span className="text-[11px] text-neutral-500">Scheduled for Phase 6.5</span>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsWishlistModalOpen(false)}
            >
              Continue Browsing
            </Button>
          </div>
        }
      >
        <div className="py-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center mx-auto text-xl" aria-hidden="true">
            ♡
          </div>
          <h3 className="font-serif font-bold text-base text-[#0f172a]">
            Your Wishlist is Currently Empty
          </h3>
          <p className="text-xs text-neutral-600 max-w-sm mx-auto leading-relaxed">
            Wishlist item management will be integrated in Phase 6.5. In the meantime, explore our interactive Noor Diamond Band demonstration in the Phase 4 POC.
          </p>
          <div className="pt-2">
            <Link
              to="/poc/product"
              onClick={() => setIsWishlistModalOpen(false)}
              className="text-xs font-bold text-[#064e3b] hover:underline"
            >
              Explore Noor Diamond Band POC &rarr;
            </Link>
          </div>
        </div>
      </Modal>

      {/* 8. Shopping Bag Entry Demonstration Modal */}
      <Modal
        isOpen={isBagModalOpen}
        onClose={() => setIsBagModalOpen(false)}
        title="Your Shopping Bag (0 Items)"
        description="Review selected jewellery items before proceeding to appointment booking or simulated checkout."
        footer={
          <div className="flex items-center justify-between w-full">
            <span className="text-[11px] text-neutral-500">Scheduled for Phase 6.5</span>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsBagModalOpen(false)}
            >
              Continue Browsing
            </Button>
          </div>
        }
      >
        <div className="py-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto text-xl" aria-hidden="true">
            🛍️
          </div>
          <h3 className="font-serif font-bold text-base text-[#0f172a]">
            Your Demonstration Bag is Empty
          </h3>
          <p className="text-xs text-neutral-600 max-w-sm mx-auto leading-relaxed">
            Cart storage and simulated checkout are scheduled for Phase 6.5. You can experience dynamic pricing recalculation on the Noor Diamond Band showcase page.
          </p>
          <div className="pt-2">
            <Link
              to="/poc/product"
              onClick={() => setIsBagModalOpen(false)}
              className="text-xs font-bold text-[#064e3b] hover:underline"
            >
              View Noor Diamond Band Customiser &rarr;
            </Link>
          </div>
        </div>
      </Modal>
    </header>
  );
};

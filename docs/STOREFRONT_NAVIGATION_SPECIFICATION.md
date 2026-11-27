# Storefront Navigation & Mega-Menu Specification — Phase 6.1

This document specifies the global storefront header, desktop mega-menu, search overlay, and mobile navigation drawer for the **Jawed Jewellers** demonstration platform (**CaratCraft**).

---

## 1. Architectural Overview & Component Structure

The navigation subsystem is modularized under `app/components/navigation/`:

| Component | File Path | Role & Responsibilities |
|---|---|---|
| **GlobalHeader** | `app/components/navigation/global-header.tsx` | Master header shell rendering top micro-bar, brand wordmark, desktop category menu bar, utility controls (Search, Wishlist, Bag), and overlay coordinators. |
| **MegaMenu** | `app/components/navigation/mega-menu.tsx` | Desktop 4-column drop-down mega-panel rendering categorized sub-links, featured jewellery highlights, and interactive shortcuts. |
| **SearchOverlay** | `app/components/navigation/search-overlay.tsx` | Full-width accessible search dialog overlay featuring auto-focus, clear input, demonstration query suggestions, and feedback capture. |
| **MobileNavDrawer** | `app/components/navigation/mobile-nav-drawer.tsx` | Slide-in navigation drawer for viewport widths `< 768px` with accordion disclosures, focus trapping, and $\ge 44\times44\text{px}$ touch targets. |
| **Navigation Data** | `app/components/navigation/navigation-data.ts` | Centralized typed taxonomy, category schemas, sub-links, and sample demonstration search suggestions. |

---

## 2. Navigation Hierarchy & Categories

The navigation taxonomy organizes jewellery discovery into eight primary categories:

```mermaid
graph TD
    Root[Global Header] --> C1[New Arrivals]
    Root --> C2[Rings]
    Root --> C3[Earrings]
    Root --> C4[Necklaces]
    Root --> C5[Bracelets]
    Root --> C6[Bangles]
    Root --> C7[Men's Jewellery]
    Root --> C8[Collections]

    C2 --> S1[By Style: Solitaire, Bands, Halo, Eternity, Cocktail]
    C2 --> S2[By Metal: 14KT, 18KT Yellow, 18KT Rose, Platinum]
    C2 --> S3[By Occasion: Engagement, Wedding, Daily, Gifting]
    C2 --> S4[Featured Showcase: Noor Diamond Band]
```

### Detailed Category Taxonomy:
1. **New Arrivals**: Latest Highlights (Royal Noor Solitaires, Modern Bridal Edit), Curated by Metal (18KT Gold, Rose Gold, Platinum), and Showcase Collections.
2. **Rings**: By Style (Noor Diamond Band, Solitaire Rings, Halo & Cluster, Eternity Bands), By Metal & Karat (14KT, 18KT Yellow, 18KT Rose, Platinum), By Occasion (Engagement, Wedding, Daily, Gifting).
3. **Earrings**: By Style (Diamond Studs, Classic Gold Hoops, Drops & Dangles, Jhumkas), By Metal (18KT Yellow, 18KT Rose, White Gold), Occasion (Daily Office, Evening, Bridal).
4. **Necklaces**: By Type (Solitaire Pendants, Diamond Chokers, Chains, Collars), By Metal (22KT Gold, 18KT Diamond, Platinum), Signature Lines (Rani Sahiba, Virasat).
5. **Bracelets**: By Style (Tennis Bracelets, Flexible Chain, Charm, Cuff), By Metal (18KT Gold, Rose Gold, Platinum), Wearability (Daily Stacking, Evening, Gifts).
6. **Bangles**: By Type (Statement Kada, Matching Pairs, Slim Bangles, Diamond Encrusted), By Metal (22KT Gold, 18KT Diamond, Two-Tone), Occasion (Festive, Bridal Chooda, Daily).
7. **Men's Jewellery**: Categories (Rings, Solid Chains, Kadas, Cufflinks), By Metal (18KT Gold, Platinum 950, Dual Finish), Styling (Executive, Groom Edit, Minimalist).
8. **Collections**: Signature Lines (Noor Solitaires, Rani Sahiba Bridal, Virasat Polki, Aura Daily), Design Motifs (Flora, Art Deco, Celestial, Temple), Showroom Experience (Consultations, Design System, Business Hub).

---

## 3. Desktop Mega-Menu Behaviour

### 3.1 Interaction Model
- **Trigger**: Category buttons in the primary desktop navigation bar (`<button type="button">` with `aria-expanded` and `aria-controls`). Standard website navigation semantics with `Tab` and `Shift+Tab` keyboard navigation, avoiding application-style `role="menubar"` / `role="menuitem"` patterns.
- **Toggle Mechanism**:
  - Clicking an inactive category opens its mega-menu (`aria-expanded="true"`) and sets active state.
  - Clicking the currently active category button closes the menu (`aria-expanded="false"`).
  - Clicking another category button seamlessly transitions the open panel without closing first.
- **Dismissal**:
  - Clicking outside the `<header>` element closes the open menu.
  - Pressing `Escape` key closes the menu immediately and returns focus to the category button.
  - Clicking the explicit close button inside the mega-panel closes the menu.
  - Clicking any destination link closes the menu and executes navigation.

### 3.2 Layout & Styling
- Positioned `absolute left-0 right-0 top-full` spanning full container width.
- Crisp white background (`#FFFFFF`) with subtle bottom border (`#E2E8F0`) and luxury elevation shadow (`shadow-xl`).
- Grid structure: 3 sub-category link columns + 1 dedicated featured showcase card.
- High-contrast typography: deep emerald headings (`#064E3B`), neutral text (`#475569`), gold overline accents (`#B45309`).

---

## 4. Search Overlay Behaviour

### 4.1 Search Foundation (Phase 6.1 State)
In strict compliance with project operating principles, Phase 6.1 does not invent fake backend inventory or claim live search indexing. The search overlay provides an accessible UI foundation that will connect to the synthetic catalogue in Phase 6.3:
- **Trigger**: Search icon button in global header (`aria-label="Search catalogue"`).
- **Auto-Focus**: Focus is automatically directed to the search input (`<input type="search">`) 50ms post-mount.
- **Clear Action**: A dedicated clear button (`✕`) appears whenever the input is non-empty, clearing query state and preserving input focus.
- **Submission**: Pressing `Enter` or clicking `Search` captures the query into demonstration status state:
  `"Demonstration Search Query Captured: [Query]"` with a contextual link to view the existing Noor Diamond Band POC.
- **Demonstration Suggestions**: Quick-action pills (`Noor Diamond Band`, `18KT Solitaire Ring`, `Rani Sahiba Bridal`, etc.) instantly populate and submit queries for inspection.

---

## 5. Mobile Navigation Drawer Behaviour

### 5.1 Drawer Foundation
- **Breakpoint**: Automatically rendered for viewports below `768px` (`md`).
- **Trigger**: 44 × 44px hamburger icon button in header (`aria-label="Open navigation menu"`, `aria-expanded={isOpen}`).
- **Initial Focus**: On open, focus shifts to the drawer close button (`data-testid="btn-close-mobile-nav"`).
- **Focus Trapping**: Keyboard `Tab` / `Shift+Tab` cycles exclusively within the drawer without escaping to the underlying document.
- **Scroll Lock**: Body scroll is locked (`overflow: hidden`) during drawer open state.
- **Focus Restoration**: Dismissing via `Escape`, backdrop click, or close button restores focus to the hamburger button trigger.

### 5.2 Accordion Disclosures
- Each main category renders an expandable accordion disclosure (`aria-expanded`, `aria-controls`).
- Expanding a category smoothly reveals its sub-links.
- All accordion header buttons meet minimum 48px height (`min-h-[48px]`).
- All sub-links meet minimum 44px height (`min-h-[44px]`).

---

## 6. Route Destinations & Governance

In compliance with the project rule against broken links and honest capability descriptions:
- **Interactive Product Variant Demonstration**: Rings / Noor Diamond Band links point directly to the existing valid route `/poc/product` (tagged with `"Active POC"` badges). This route is an **interactive product variant demonstration** (proving dynamic pricing recalculation across 3 metal/purity variants: 14KT Yellow, 18KT Yellow, 18KT Rose Gold), not a complete bespoke ring customizer.
- **Existing Showcase**: Design System links point directly to `/design-system`.
- **Existing Operations**: Business Hub links point directly to `/business-hub`.
- **Planned Catalogue Destinations**: Category query-parameter URLs (`/?category=rings&style=solitaire`, etc.) are **planned catalogue destinations**. Actual catalogue filtering, faceted search, and product discovery are scheduled for **Phase 6.3**. These links are not currently operational as active catalogue filters; they route safely to the demonstration homepage with query parameters to satisfy the non-broken-link invariant without claiming unimplemented inventory or filtering capabilities.

---

## 7. Accessibility & WCAG 2.2 Alignment

| Accessibility Area | Implementation Details | Validation Status |
|---|---|---|
| **Semantic Navigation** | `<header>`, `<nav aria-label="Main Storefront Categories">`, `<ul>`, `<li>`, and `<button type="button">` with `aria-expanded` and `aria-controls`. Standard website navigation using native `Tab` and `Shift+Tab` keyboard traversal without application-style `role="menubar"` or `role="menuitem"` patterns. | **VERIFIED** |
| **ARIA State Tracking** | `aria-expanded` toggles dynamically on mega-menu and mobile accordion buttons; `aria-controls` binds triggers to menus. | **VERIFIED** |
| **Dialog Accessibility** | `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby` on Search Overlay, Mobile Drawer, and Utility Modals. | **VERIFIED** |
| **Focus Trapping** | Custom zero-dependency focus trapping in Search Overlay and Mobile Drawer; Tab never leaks to background DOM. | **VERIFIED** |
| **Focus Restoration** | Unmounting overlays restores focus to `triggerRef.current` across desktop and mobile. | **VERIFIED** |
| **Touch Target Size** | All utility buttons, category menu items, and accordion links satisfy $\ge 44 \times 44\text{ CSS px}$. | **VERIFIED** |
| **Zero Overflow** | Responsive layout verified across 1440x900, 1280x720, 390x844, and 375x812 with `scrollWidth <= clientWidth`. | **VERIFIED** |

---

## 8. Layout Isolation & Dependencies

- **Storefront vs Business Hub**: The Business Hub (`/business-hub`) retains its dedicated dark management header (`bg-neutral-900`) and does **not** inherit the consumer navigation header.
- **Outstanding Dependencies for P6.2**:
  - Hero carousel and promotional banners will mount directly beneath `<GlobalHeader />` on `/`.
- **Outstanding Dependencies for P6.3**:
  - Faceted product listing route (`/categories/:slug` or `/catalogue`) will connect to the category query parameters emitted by the mega-menu.
  - Search query handling will wire to the synthetic jewellery database.

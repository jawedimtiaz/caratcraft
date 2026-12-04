# Testing & Quality Assurance Plan

This document establishes the verification protocols, test evidence, and quality gates for the CaratCraft project.

---

## 1. Phase 1 Verification Evidence Matrix

All items below were directly executed and verified during Phase 1:

| Check Category | Target | Method / Command | Verification Result | Status |
|---|---|---|---|---|
| **Node.js Runtime** | Host Node engine | `node -v` | `v26.13.1` (Win32 x64) | PASS |
| **Package Manager** | npm CLI | `npm.cmd -v` | `11.20.0` (PowerShell bypass via `.cmd`) | PASS |
| **SSL Certificate Fix** | Node root CA | `NODE_OPTIONS=--use-system-ca` | Resolves npm registry leaf signature errors | PASS |
| **Source Control** | Git CLI & working tree | `git --version`, `git status` | `git version 2.56.0.windows.2`, branch `main` | PASS |
| **GitHub Remote** | Target repo reachability | `git ls-remote origin` | Reachable at `jawedimtiaz/caratcraft.git` | PASS |
| **REA Installation** | `rea-agents` package | `rea --version` | `6.10.1` | PASS |
| **REA Stdio MCP Server**| Protocol & Tool Listing | `rea mcp doctor` | `healthy: true`, 263 tools, 6 prompts | PASS |
| **Antigravity MCP Reg.**| Global MCP config file | `rea doctor --client antigravity` | `C:\Users\user\.gemini\config\mcp_config.json` state `aligned` | PASS |
| **REA Skill Alignment**| Antigravity skills dir | Directory check & doctor | `~/.gemini/config/skills/reverse-engineer-anything` (v63, aligned) | PASS |
| **Safe REA Inspection**| SQLite database probe | `rea inspect-sqlite-database` | Evidence `ev_bc53d4f1d5bdae838ec7684abb9daaee4a7c5f98a8723502dbc8fd0ce2727b0a` | PASS |
| **Secret Safeguards** | Repo hygiene | `.gitignore` inspection | `.env`, `.env.*`, keys, backups, logs excluded | PASS |

---

## 2. Testing Framework Architecture (Future Phases)

### 2.1 Static Quality Checks
- **TypeScript Strict Mode**: Zero implicit `any`, strict null checks, and route type-safety generated via `react-router typegen`.
- **ESLint & Prettier**: Automated linting enforcing clean code, hook dependencies, and formatting standards.

### 2.2 End-to-End Browser Testing (Playwright)
Playwright will be configured in Phase 9 to validate critical user journeys:
1. **Catalog Navigation & Search**: Keyword search query -> autocomplete dropdown -> PLP results rendering.
2. **Faceted Filtering**: Toggling metal type (Yellow Gold / Platinum) and price range filters updates product cards without full-page reload.
3. **Product Customisation**: Changing gold purity (14K to 18K) on PDP recalculates price dynamically.
4. **Appointment Booking**: Submitting appointment form validates phone/city inputs, writes demo enquiry, and renders confirmation state.
5. **Business Hub Lead Management**: Staff user toggles lead status from "New" to "Contacted" and verifies optimistic UI update.

### 2.3 Cross-Browser & Viewport Coverage
- **Desktop**: Chromium, Firefox, WebKit at 1280x800 and 1920x1080.
- **Mobile Emulation**: Mobile Safari (iPhone 14 / iPhone 15 Pro) and Mobile Chrome (Pixel 7).

### 2.4 Accessibility & Performance Standards
- **WCAG 2.1 AA Compliance**: All form controls must have associated `<label>` elements; color contrast ratio >= 4.5:1; full keyboard navigation.
- **Lighthouse CI**: Automated audit enforcing scores >= 90 across Performance, Accessibility, Best Practices, and SEO.

---

## 3. Phase 4 POC Automated Smoke Test Results

Executed on 2026-11-27 via `playwright test` against the local Cloudflare Workers `workerd` runtime (`http://127.0.0.1:8787`) running React Router v8 Framework Mode.

| Test ID | Scenario Description | Viewport | Assertion Target | Status | Duration |
|---|---|---|---|---|---|
| **SMK-01** | Root page loads with 200 OK and branding | Desktop Chrome | `h1` "JAWED JEWELLERS", "CaratCraft Technical POC" | **PASS** | 1.2s |
| **SMK-02** | Product route loads with 200 OK | Desktop Chrome | "Noor Diamond Band", SKU: JJ-RNG-042 | **PASS** | 1.3s |
| **SMK-03** | Dynamic variant price recalculation | Desktop Chrome | Variant pills update ₹74,850 → ₹59,676 → ₹76,091 | **PASS** | 2.0s |
| **SMK-04** | Business Hub metric summary cards | Desktop Chrome | Enquiries (12), Appointments (6), Catalogue (124) | **PASS** | 1.2s |
| **SMK-05** | `/health` server JSON response | Desktop Chrome | 200 OK, `status: "healthy"`, `server: "cloudflare-workers"` | **PASS** | 34ms |
| **SMK-06** | 404 error page handling | Desktop Chrome | 404 status, route not found message | **PASS** | 0.9s |
| **SMK-07** | Mobile viewport layout verification | Desktop Chrome (375x667) | Responsive header, zero horizontal scroll | **PASS** | 1.5s |
| **SMK-08** | Clean navigation across routes | Desktop Chrome | 0 console errors during client transitions | **PASS** | 1.3s |
| **SMK-09..16** | Re-verification under Mobile Chrome (Pixel 5) | Mobile Chrome (375x667) | All 8 scenarios passed identically under mobile emulation | **PASS** | ~14.9s |

**Total Suite Result**: 16 passed, 0 failed, 0 warnings (Total duration: 24.4s).
Full details recorded in `docs/CLOUDFLARE_POC_RESULTS.md`.

---

## 4. Phase 5 Design System & UI Components Automated Test Results

Executed on 2026-11-27 via `npm test` against local Cloudflare Workers `workerd` runtime (`http://127.0.0.1:8787`).
Suite includes `tests/design-system.spec.ts` (11 scenarios) and `tests/poc.spec.ts` (8 scenarios) across Desktop Chromium and Mobile Chrome (Pixel 5).

| Test ID | Scenario Description | Viewport | Target / Assertion | Status | Duration |
|---|---|---|---|---|---|
| **DS-01** | Design System Showcase Route Loads | Desktop Chrome | `h1` "Design System & UI Components", 200 OK | **PASS** | ~1.1s |
| **DS-02** | Palette Swatches & Recalculated WCAG Contrast | Desktop Chrome | Emerald (`#064E3B`, 9.72:1 AAA), Gold (`#B45309`, 5.02:1 AA), Slate (`#0F172A`, 17.85:1 AAA), Champagne (`#064E3B` on `#FEF3C7`, 8.73:1 AAA) | **PASS** | ~1.3s |
| **DS-03** | Typography Scales Render Correctly | Desktop Chrome | Cormorant Garamond display serif & Inter sans-serif elements | **PASS** | ~1.0s |
| **DS-04** | Button Variants, States & Loading Spinners | Desktop Chrome | Primary, Secondary, Outline, Ghost, Destructive; loading spinner disables button | **PASS** | ~1.5s |
| **DS-05** | Badge Variants & Neutral Showcase Text | Desktop Chrome | Default, Success, Warning, Error, Info (Showroom Assistance) | **PASS** | ~0.9s |
| **DS-06** | Input Validation & Error States | Desktop Chrome | Helper text, error message, `aria-invalid="true"`, `role="alert"` | **PASS** | ~1.4s |
| **DS-07** | Modal Focus Trap & Escape Key Dismissal | Desktop Chrome | `role="dialog"`, `aria-modal="true"`, opens on trigger, dismisses on Escape key | **PASS** | ~1.6s |
| **DS-08** | Drawer Focus Trap & Trigger Focus Restoration | Desktop Chrome | Focus enters close button, Tab traps in drawer, Escape closes drawer, focus returns to trigger | **PASS** | ~1.5s |
| **DS-09** | Toast Notifications Live Region | Desktop Chrome | Toast triggers, renders in `aria-live` region, dismisses via close button | **PASS** | ~1.8s |
| **DS-10** | Responsive Viewports & Zero Horizontal Scroll | Desktop & Mobile | 1440x900, 1280x720, 390x844, 375x812; `scrollWidth <= clientWidth` | **PASS** | ~2.5s |
| **DS-11** | Touch Target Minimum Sizing ($\ge 44\times44\text{px}$) | Desktop & Mobile | Small buttons, medium buttons, drawer close, toast dismiss | **PASS** | ~1.2s |
| **DS-12..22** | Re-verification under Mobile Chrome (Pixel 5) | Mobile Chrome (375x667) | All 11 design system scenarios re-executed and passed identically | **PASS** | ~18.5s |
| **POC-01..16** | Phase 4 Route Regression Verification | Desktop & Mobile | All 4 POC routes (`/`, `/poc/product`, `/business-hub`, `/health`) remain 100% operational | **PASS** | ~12.3s |

**Total Phase 5 Test Suite Result**: **38 passed, 0 failed, 0 warnings**.
Full specification and component documentation recorded in `docs/DESIGN_SYSTEM.md`.

---

## 5. Phase 6.1 Global Navigation & Mega-Menu Automated Test Results

Executed on 2026-11-27 via `npm test` against local Cloudflare Workers `workerd` runtime (`http://127.0.0.1:8787`).
Suite includes `tests/navigation.spec.ts` (14 scenarios) alongside existing suites across Desktop Chromium and Mobile Chrome (Pixel 5).

| Test ID | Scenario Description | Viewport | Target / Assertion | Status | Duration |
|---|---|---|---|---|---|
| **NAV-01** | Global Header & Categories Render | Desktop Chrome | Brand heading, assurance micro-bar, 8 category menu items, search/wishlist/bag buttons | **PASS** | ~1.3s |
| **NAV-02** | Brand Link Clean Navigation | Desktop Chrome | Clicking brand link navigates to `/` without page error | **PASS** | ~1.1s |
| **NAV-03** | Desktop Category Mega-Menu Opens | Desktop Chrome | Clicking "Rings" opens `MegaMenu`, displays sub-links & Noor Diamond Band feature card | **PASS** | ~1.2s |
| **NAV-04** | Direct Category Switching | Desktop Chrome | Clicking "Necklaces" while "Rings" is open switches panel directly without flicker | **PASS** | ~1.2s |
| **NAV-05** | Menu Dismissal (Toggle & Close Icon) | Desktop Chrome | Toggle click closes menu; re-open and clicking close icon closes menu | **PASS** | ~1.4s |
| **NAV-06** | Escape Key Closes Mega-Menu | Desktop Chrome | Pressing `Escape` closes open menu and restores focus to category button | **PASS** | ~1.0s |
| **NAV-07** | Search Overlay Dialog & Auto-Focus | Desktop Chrome | Search overlay opens, auto-focuses search field, clears input via `✕`, captures query | **PASS** | ~1.5s |
| **NAV-08** | Mobile Navigation Drawer & Accordions | Mobile Chrome (375x812) | Hamburger opens drawer, close button receives focus, accordion expands/collapses | **PASS** | ~1.8s |
| **NAV-09** | Touch Target Compliance ($\ge 44\times44\text{px}$) | Desktop & Mobile | Search button, wishlist button, bag button, category items all $\ge 44\text{px}$ | **PASS** | ~1.1s |
| **NAV-10** | Wishlist & Shopping Bag Entry Modals | Desktop Chrome | Both utility icons open honest demonstration modals with links to POC | **PASS** | ~1.5s |
| **NAV-11** | Zero Horizontal Overflow (4 Viewports) | Desktop & Mobile | 1440x900, 1280x720, 390x844, 375x812; `scrollWidth <= clientWidth` | **PASS** | ~2.6s |
| **NAV-12** | Business Hub Layout Isolation | Desktop Chrome | `/business-hub` renders dark management bar and does NOT inherit storefront navigation | **PASS** | ~1.0s |
| **NAV-13** | Route Regression Verification | Desktop & Mobile | `/poc/product` and `/design-system` remain 100% operational | **PASS** | ~1.2s |
| **NAV-14..27** | Re-verification under Mobile Chrome (Pixel 5) | Mobile Chrome (375x667) | All 14 navigation scenarios re-executed and passed identically | **PASS** | ~21.0s |

---

## 6. Phase 6.2 Storefront Luxury Homepage Automated Test Results

Executed on 2026-11-27 via `npm test` against local Cloudflare Workers `workerd` runtime (`http://127.0.0.1:8787`).
Suite includes `tests/homepage.spec.ts` (14 scenarios) alongside existing navigation, POC, and design system suites across Desktop Chromium and Mobile Chrome (Pixel 5).

| Test ID | Scenario Description | Viewport | Target / Assertion | Status | Duration |
|---|---|---|---|---|---|
| **HP-01** | Homepage Root Loads with 200 OK | Desktop Chrome | Page title matches Jawed Jewellers, brand wordmark visible | **PASS** | ~1.8s |
| **HP-02** | 10-Section Architectural Sequence | Desktop Chrome | All 10 sections render in strict vertical order down DOM | **PASS** | ~1.4s |
| **HP-03** | Hero Carousel Controls & Keyboard | Desktop Chrome | Next/prev buttons, slide dots 1-3, ArrowLeft/Right keys cycle slides | **PASS** | ~2.5s |
| **HP-04** | Reduced-Motion Preference | Desktop Chrome | `prefers-reduced-motion: reduce` prevents automatic slide advancement | **PASS** | ~2.3s |
| **HP-05** | Brand Ethos 4 Neutral Pillars | Desktop Chrome | 4 pillars render without unsupported certifications or guarantees | **PASS** | ~1.2s |
| **HP-06** | Popular Categories Rail & Links | Desktop Chrome | All 8 categories render with valid destination URLs | **PASS** | ~1.3s |
| **HP-07** | Curated Thematic Collections Grid | Desktop Chrome | 4 collections (Noor, Rani, Virasat, Falak) render; Noor links to POC | **PASS** | ~1.5s |
| **HP-08** | Featured Products Tab Switcher | Desktop Chrome | Latest vs Bestsellers tab toggle switches product cards | **PASS** | ~1.6s |
| **HP-09** | Honest Product Wishlist Modal | Desktop Chrome | Clicking heart opens honest demonstration modal explaining Phase 6.5 | **PASS** | ~1.5s |
| **HP-10** | Showroom Service Simulation Modal | Desktop Chrome | Service CTAs trigger honest modal without claiming live APIs | **PASS** | ~1.4s |
| **HP-11** | Customer Stories Fictional Disclaimer| Desktop Chrome | Visible "Fictional demonstration content" label; slider controls work | **PASS** | ~1.8s |
| **HP-12** | Editorial Journal Guide Modals | Desktop Chrome | 3 educational articles render; summary modal displays key craft insight | **PASS** | ~1.5s |
| **HP-13** | Luxury Footer 4-Col & Accordions | Desktop & Mobile | Desktop renders 4 open columns; mobile collapses into accordions | **PASS** | ~1.9s |
| **HP-14a** | Zero Overflow: Desktop Ultra | 1440 × 900 | `scrollWidth <= clientWidth` | **PASS** | ~1.9s |
| **HP-14b** | Zero Overflow: Desktop Compact | 1280 × 720 | `scrollWidth <= clientWidth` | **PASS** | ~1.8s |
| **HP-14c** | Zero Overflow: Mobile Standard | 390 × 844 | `scrollWidth <= clientWidth` | **PASS** | ~1.6s |
| **HP-14d** | Zero Overflow: Mobile Compact | 375 × 812 | `scrollWidth <= clientWidth` | **PASS** | ~1.5s |
| **REG-01..81**| Regression Suite (Nav, POC, DS) | Desktop & Mobile | All 64 prior regression tests pass identically with zero failures | **PASS** | ~2.2m |

---

## 7. Phase 6.3 Catalogue & PLP Verification Evidence Matrix

All 24 required test scenarios were directly automated and executed via Playwright (`tests/catalogue.spec.ts`):

| Test ID | Scenario Description | Viewport | Target / Assertion | Status | Duration |
|---|---|---|---|---|---|
| **PLP-01** | Catalogue Root Route Rendering | Desktop Chrome | `/catalogue` loads with 200 OK, luxury title, header, and grid | **PASS** | ~2.3s |
| **PLP-02** | Category Route & Breadcrumbs | Desktop Chrome | `/catalogue/rings` renders H1 "Rings", breadcrumb hierarchy, and counter | **PASS** | ~1.7s |
| **PLP-03** | Product Grid & Card Structure | Desktop Chrome | Product cards render 1:1 image, H3, price, retail price, and purity line | **PASS** | ~1.9s |
| **PLP-04** | Design Counter Accuracy | Desktop Chrome | Displays accurate count matching synthetic dataset (e.g. 16 Rings) | **PASS** | ~1.6s |
| **PLP-05** | P0 Filters (Price, Metal, Purity, Occasion, Size) | Desktop Chrome | Each P0 accordion expands, filters dataset, updates counter & chips | **PASS** | ~2.9s |
| **PLP-06** | P1 Filters (Gemstone, Style, Weight, Collection) | Desktop Chrome | Each P1 accordion expands, filters dataset, and respects facet logic | **PASS** | ~2.2s |
| **PLP-07** | OR Conjunction within Facet | Desktop Chrome | Multi-selection within facet unions results (e.g. Platinum OR Rose Gold) | **PASS** | ~2.0s |
| **PLP-08** | AND Conjunction across Facets | Desktop Chrome | Intersection across facets narrows results (Diamond AND 18 KT) | **PASS** | ~2.5s |
| **PLP-09** | Price Range Filtering | Desktop Chrome | Price bucket filters display only products within exact boundary brackets | **PASS** | ~2.0s |
| **PLP-10** | Individual Chip Dismissal | Desktop Chrome | Clicking [x] removes only that facet, preserving all other active facets | **PASS** | ~1.9s |
| **PLP-11** | Clear All Functionality | Desktop Chrome | `Clear All` removes all active facets while preserving category and sort | **PASS** | ~2.1s |
| **PLP-12** | 6 Sorting Criteria | Desktop Chrome | Featured, Latest, Discount, Price Low-High, Price High-Low, Rating sort cleanly | **PASS** | ~2.4s |
| **PLP-13** | URL Search Parameter Serialization | Desktop Chrome | Active filters & sort serialize into deep-linkable search parameters | **PASS** | ~1.7s |
| **PLP-14** | Browser Refresh State Retention | Desktop Chrome | Reloading page preserves active filter chips, sort order, and product list | **PASS** | ~1.6s |
| **PLP-15** | Browser Back & Forward Traversal | Desktop Chrome | History back/forward navigation restores exact prior filter states | **PASS** | ~1.9s |
| **PLP-16** | Direct Deep-Linked URL Access | Desktop & Mobile | Direct URL access immediately parses and renders pre-filtered state | **PASS** | ~1.6s |
| **PLP-17** | Mobile 2-Pane Drawer Open/Close | Mobile Standard | 390x844: Drawer slides in, switches categories on left, closes cleanly | **PASS** | ~1.8s |
| **PLP-18** | Mobile Drawer Apply & Reset | Mobile Standard | Checkbox selection updates matching count; Apply updates sticky bar | **PASS** | ~1.9s |
| **PLP-19** | Batch Pagination (Load More) | Desktop Chrome | Initial 20 cards render; Load More loads next 20 up to end-of-results | **PASS** | ~1.8s |
| **PLP-20** | Zero Results Empty State | Desktop Chrome | Non-matching filter combination renders empty state and Reset CTA | **PASS** | ~1.8s |
| **PLP-21** | Malformed Parameter Resilience | Desktop Chrome | Invalid query parameters gracefully fallback without crashing | **PASS** | ~1.7s |
| **PLP-22a**| Zero Overflow: Desktop Ultra | 1440 × 900 | `scrollWidth <= clientWidth` | **PASS** | ~2.0s |
| **PLP-22b**| Zero Overflow: Desktop Compact | 1280 × 720 | `scrollWidth <= clientWidth` | **PASS** | ~1.5s |
| **PLP-22c**| Zero Overflow: Mobile Standard | 390 × 844 | `scrollWidth <= clientWidth` | **PASS** | ~1.6s |
| **PLP-22d**| Zero Overflow: Mobile Compact | 375 × 812 | `scrollWidth <= clientWidth` | **PASS** | ~1.5s |

---

## 8. Phase 6.4 Product Detail Page (PDP) Automated Test Results

Executed and verified during Phase 6.4 testing and corrective acceptance review against local Cloudflare Workers `workerd` runtime (`http://127.0.0.1:8787`).
Suite includes `tests/product-detail.spec.ts` (30 scenarios, 60 total test runs across Chromium Desktop and Mobile Chrome):

| Test ID | Scenario Description | Viewport | Target / Assertion | Status | Duration |
|---|---|---|---|---|---|
| **PDP-01** | Dynamic PDP Route Rendering | Desktop Chrome | `/product/noor-celestial-diamond-band` loads with 200 OK and luxury title | **PASS** | ~3.0s |
| **PDP-02** | Product Title, SKU, Ratings & Disclosures | Desktop Chrome | Title, SKU badge, rating badge, `Demo rating`, `sample reviews`, and `Demo stock` visible | **PASS** | ~2.1s |
| **PDP-03** | Invalid Product Slug Graceful 404 | Desktop Chrome | Non-existent slug renders 404 container with catalogue recovery links | **PASS** | ~1.1s |
| **PDP-04** | Gallery 1:1 Aspect Ratio & Counter | Desktop Chrome | Gallery renders square aspect ratio with fractional counter (1/4) | **PASS** | ~1.7s |
| **PDP-05** | Thumbnail Selection & Active Angle | Desktop Chrome | Thumbnail click swaps main image and updates active angle badge | **PASS** | ~1.7s |
| **PDP-06** | Enlarged Image Viewer Modal | Desktop Chrome | Zoom modal opens on click, closes via close button and Escape key | **PASS** | ~2.1s |
| **PDP-07** | Gallery Keyboard Arrow Controls | Desktop Chrome | ArrowRight / ArrowLeft cycle slides across active gallery | **PASS** | ~1.7s |
| **PDP-08** | Metal Selection & Swatch States | Desktop Chrome | Selecting Rose Gold updates active swatch and query parameter | **PASS** | ~1.9s |
| **PDP-09** | Purity Selection & Price Update | Desktop Chrome | Switching 18KT to 14KT recalculates pricing and updates query param | **PASS** | ~2.1s |
| **PDP-10** | Diamond Quality Selection | Desktop Chrome | Selecting VVS updates quality description and query param | **PASS** | ~2.2s |
| **PDP-11** | Unsupported Variants Disabled | Desktop Chrome | Unsupported combinations are visually disabled (`opacity-40 cursor-not-allowed`) | **PASS** | ~1.7s |
| **PDP-12** | Deterministic Variant Pricing | Desktop Chrome | Price formatted in INR with currency symbol and updates cleanly | **PASS** | ~2.1s |
| **PDP-13** | Ring Size Selection & mm Labels | Desktop Chrome | Selecting Size 14 displays circumference (54 mm circ.) and diameter (17.2 mm dia.) | **PASS** | ~2.1s |
| **PDP-14** | Ring Size Validation on Purchase | Desktop Chrome | Unselected size prompts validation error; valid size opens feedback modal | **PASS** | ~2.0s |
| **PDP-15** | Ring Size Guide Modal Open/Close | Desktop Chrome | Modal opens, shows manual measurement tutorial, closes via button/Esc | **PASS** | ~2.0s |
| **PDP-16** | Dual-Column Size Metric Table | Desktop Chrome | Size guide table displays both Inner Circumference (mm) & Inner Diameter (mm) | **PASS** | ~2.1s |
| **PDP-17** | Category Tailoring (Non-Ring) | Desktop Chrome | Non-ring products (earrings) do not render ring size selectors | **PASS** | ~1.8s |
| **PDP-18** | Transparent Price Breakup Table | Desktop Chrome | Itemized accordion displays Gold, Diamonds, Making (with discount), Simulated 3% GST | **PASS** | ~1.8s |
| **PDP-19** | Mandatory Pricing Disclosure | Desktop Chrome | Visible disclosure: "Illustrative demonstration pricing and simulated GST calculation only..." | **PASS** | ~1.9s |
| **PDP-20** | Indian PIN Code Validation | Desktop Chrome | 6-digit PIN input rejects invalid length, calculates simulated delivery | **PASS** | ~2.5s |
| **PDP-21** | Delivery Simulation Disclosure | Desktop Chrome | Notice: "Demonstration estimate only. No live courier connected." | **PASS** | ~1.9s |
| **PDP-22** | Technical Specifications Table | Desktop Chrome | Itemized specs with neutral craftsmanship note explicitly safeguarding no BIS/lab/warranty claims | **PASS** | ~1.9s |
| **PDP-23** | Add to Bag Demonstration Modal | Desktop Chrome | Action opens honest demonstration modal explaining Phase 6.5 | **PASS** | ~1.8s |
| **PDP-24** | Wishlist Demonstration Modal | Desktop Chrome | Wishlist toggle opens honest demonstration feedback modal | **PASS** | ~2.1s |
| **PDP-25** | Related Products Recommendations | Desktop Chrome | Curated recommendations grid renders designs from same category | **PASS** | ~1.8s |
| **PDP-26** | URL Query Parameter Sync | Desktop Chrome | Selections sync into deep-linkable URL search parameters | **PASS** | ~2.1s |
| **PDP-27** | Refresh Preserves Variant State | Desktop Chrome | Browser reload restores exact variant configuration from URL | **PASS** | ~2.2s |
| **PDP-28** | Browser Back/Forward Traversal | Desktop Chrome | Browser history navigation restores prior variant selections | **PASS** | ~2.1s |
| **PDP-29** | Mobile Sticky Purchase Bar | Mobile Standard | Fixed bottom purchase bar (<768px) displays live price and CTA | **PASS** | ~1.8s |
| **PDP-30a**| Zero Overflow & Asymmetric 67/33 Ratio: Desktop Ultra | 1440 × 900 | Gallery: 812.28px (69.07%), Config: 363.72px (30.93%), Gap: 40px, `scrollWidth <= clientWidth` | **PASS** | ~1.9s |
| **PDP-30b**| Zero Overflow & Asymmetric 67/33 Ratio: Desktop Compact | 1280 × 720 | Gallery: 812.28px (69.07%), Config: 363.72px (30.93%), Gap: 40px, `scrollWidth <= clientWidth` | **PASS** | ~1.7s |
| **PDP-30c**| Zero Overflow: Mobile Standard | 390 × 844 | Single-column vertical stack (358px width), `scrollWidth <= clientWidth` | **PASS** | ~1.6s |
| **PDP-30d**| Zero Overflow: Mobile Compact | 375 × 812 | Single-column vertical stack (343px width), `scrollWidth <= clientWidth` | **PASS** | ~1.5s |
| **FULL**   | Full Test Suite Regression | Chromium & Mobile | 212 total tests: 196 passed, 16 skipped, 0 failed across all suites | **PASS** | ~8.0m |

### 8.1 Full Playwright Execution Breakdown Across Suites (Reported Acceptance Results)

- **Total Test Executions**: **212**
- **Passed**: **196**
- **Skipped**: **16** (Intentionally guarded desktop-only tests running under mobile-chrome; 0 failures)
- **Failed**: **0**

| Suite | File | Project `chromium` | Project `mobile-chrome` | Total Executions | Status |
|---|---|:---:|:---:|:---:|:---:|
| Smoke POC | `tests/poc.spec.ts` | 8 Passed, 0 Skipped | 8 Passed, 0 Skipped | 16 | 16 Passed, 0 Skipped |
| Luxury Design System | `tests/design-system.spec.ts` | 11 Passed, 0 Skipped | 11 Passed, 0 Skipped | 22 | 22 Passed, 0 Skipped |
| Luxury Homepage | `tests/homepage.spec.ts` | 17 Passed, 0 Skipped | 17 Passed, 0 Skipped | 34 | 34 Passed, 0 Skipped |
| Global Navigation & Mega-Menu | `tests/navigation.spec.ts` | 13 Passed, 0 Skipped | 9 Passed, 4 Skipped | 26 | 22 Passed, 4 Skipped |
| Catalogue & PLP | `tests/catalogue.spec.ts` | 27 Passed, 0 Skipped | 15 Passed, 12 Skipped | 54 | 42 Passed, 12 Skipped |
| Product Detail Page (PDP) | `tests/product-detail.spec.ts` | 30 Passed, 0 Skipped | 30 Passed, 0 Skipped | 60 | 60 Passed, 0 Skipped |
| **Combined Total** | **6 Test Files** | **106 Passed, 0 Skipped** | **90 Passed, 16 Skipped** | **212** | **196 Passed, 16 Skipped** |

### 8.2 Detailed Justification of Intentional Skips (16 Total on `mobile-chrome`)

1. **`tests/navigation.spec.ts` (4 skips)**:
   - Lines 58, 75, 91, 114: Desktop mega-menu interactions (`test.skip(Boolean(isMobile || ...), "Desktop mega-menu is exclusive to viewports >= 768px")`).
   - *Reason*: On mobile viewports, category discovery is accessed via the mobile navigation drawer (`MobileNavDrawer`) rather than desktop mega-menu dropdowns.
2. **`tests/catalogue.spec.ts` (12 skips)**:
   - Lines 65, 112, 143, 166, 187, 210, 238: Desktop persistent filter sidebar (`test.skip(isMobile, "Desktop sidebar testing")`).
   - Line 255: Desktop sort dropdown (`test.skip(isMobile, "Desktop sorting dropdown")`).
   - Lines 328, 345, 364: Desktop URL filter serialization/reload/history (`test.skip(isMobile, ...)`).
   - Line 473: Desktop empty-state layout (`test.skip(isMobile, "Desktop empty state testing")`).
   - *Reason*: On mobile viewports, catalogue faceted filtering and sorting are handled via the dedicated 2-pane mobile filter drawer (`MobileFilterDrawer`), which is validated by mobile tests 17 and 18.

### 8.3 Quality Pipeline Verification (Reported Acceptance Results)

- **TypeScript Typecheck (`npm.cmd run typecheck`)**: Exit code 0 (Pass).
- **ESLint (`npm.cmd run lint`)**: Exit code 0 (Pass; zero warnings, zero errors).
- **Production Build (`npm.cmd run build`)**: Exit code 0 (Pass; client 168 modules, server 160 modules).
- **Accepted Implementation Commit**: `205278468520d11861e6c59395fce6f9cca2e97f`.

---

## 9. Phase 6.5.2 Wishlist State & Storage Test Evidence

Executed on 2026-11-28 via Playwright against the local Cloudflare Workers `workerd` runtime (`http://127.0.0.1:8787`).
Suite includes `tests/wishlist-state.spec.ts` (13 scenarios across Desktop Chromium and Mobile Chrome).

> [!NOTE]
> **Reporting Distinction**: The test evidence below documents the exact results reported by the implementation execution run for Phase 6.5.2.

| Test ID | Scenario Description | Target / Assertion | Status |
|---|---|---|:---:|
| **WL-01** | Initial Neutral State & Hydration | Empty storage hydrates with `wishlistCount: 0`, `isHydrated: true` | **PASS** |
| **WL-02** | Product Addition & Storage Persistence | Valid `WishlistItem` stored in `caratcraft_wishlist_v1` under schemaVersion 1 | **PASS** |
| **WL-03** | Product-Level Duplicate Prevention | Repeated additions of identical product do not increment count | **PASS** |
| **WL-04** | Preferred Variant Snapshot Preservation | `SelectedConfiguration` (metal, purity, size, diamond) preserved in storage | **PASS** |
| **WL-05** | Item Removal Updating State & Storage | `removeFromWishlist` purges item from in-memory state and `localStorage` | **PASS** |
| **WL-06** | Wishlist Toggle Operation | `toggleWishlist` adds when absent and removes when present | **PASS** |
| **WL-07** | Persistence Across Page Reload | Full browser reload restores saved wishlist items accurately | **PASS** |
| **WL-08** | Malformed JSON Storage Recovery | Syntax corruption in stored JSON caught safely; storage reset without crash | **PASS** |
| **WL-09** | Outdated Schema Version Safe Reset | Unknown/incompatible `schemaVersion` reset safely without exceptions | **PASS** |
| **WL-10** | QuotaExceededError In-Memory Resilience | Simulated `QuotaExceededError` keeps in-memory state functional without crash | **PASS** |
| **WL-11** | Cross-Tab Synchronization via Storage Event | Native `StorageEvent` updates in-memory wishlist state immediately | **PASS** |
| **WL-12** | Clear Wishlist Purge Operation | `clearWishlist` empties in-memory items and removes storage key | **PASS** |
| **WL-13** | SSR Safety Across Storefront Routes | Routes render with 200 OK and zero React hydration mismatch console errors | **PASS** |

### 9.1 Test Execution Summary Across Suites (Reported Implementation Run)

- **Wishlist State Suite (`tests/wishlist-state.spec.ts`)**: 26 passed, 0 failed (13 Chromium, 13 Mobile Chrome).
- **Catalogue & PLP Regression (`tests/catalogue.spec.ts`)**: 42 passed, 12 intentional mobile skips, 0 failed.
- **Product Detail Page Regression (`tests/product-detail.spec.ts`)**: 60 passed, 0 skipped, 0 failed.
- **Combined Regression Total**: **128 passed, 12 skipped, 0 failed**.
- *Intentional Skips*: 12 mobile skips in `tests/catalogue.spec.ts` are guarded desktop-only persistent sidebar/sorting tests handled by the mobile drawer on mobile viewports.

### 9.2 Quality Pipeline Verification (Reported Acceptance Results)

- **TypeScript Typecheck (`npm run typecheck`)**: Exit code 0 (Pass; `wrangler types && react-router typegen && tsc -b`).
- **ESLint (`npm run lint`)**: Exit code 0 (Pass; zero warnings, zero errors).
- **Production Build (`npm run build`)**: Exit code 0 (Pass; client 170 modules, server 162 modules).
- **Accepted Implementation Commit**: `8b91463` (`feat(storefront): establish persistent wishlist state`; documentation checkpoint: `635e1214f0037fd76f58e3932106838a2dc21d55`).

---

## 10. Phase 6.5.3 Wishlist UI & Interactions Test Evidence

Executed on 2026-11-28 via Playwright against the local Cloudflare Workers `workerd` runtime (`http://127.0.0.1:8787`).
Suite includes `tests/wishlist-ui.spec.ts` (16 scenarios across Desktop Chromium and Mobile Chrome; 32 assertions total).

> [!NOTE]
> **Reporting Distinction**: The test evidence below documents the verified execution results reported by the Phase 6.5.3 implementation and read-only verification runs.

| Test ID | Scenario Description | Target / Assertion | Status |
|---|---|---|:---:|
| **WL-UI-01** | Header Counter Initial State | Badge hidden when count is 0; accessible label reflects 0 items | **PASS** |
| **WL-UI-02** | Catalogue Addition Updates Header | Adding a design increments header badge tally to 1 | **PASS** |
| **WL-UI-03** | Catalogue Card Heart Saved State | Visual ruby fill and `aria-pressed="true"` reflect saved state | **PASS** |
| **WL-UI-04** | Toggle Removal from Product Card | Clicking heart again removes design, resets badge, and sets `aria-pressed="false"` | **PASS** |
| **WL-UI-05** | Prevention of Unintended Navigation | Clicking heart button uses `stopPropagation()` ensuring URL remains on `/catalogue` | **PASS** |
| **WL-UI-06** | Header Navigation to `/wishlist` | Clicking header wishlist link navigates cleanly to `/wishlist` route | **PASS** |
| **WL-UI-07** | Wishlist Route Populated Grid | Saved designs render in responsive grid with title, specs, and dual pricing | **PASS** |
| **WL-UI-08** | Product Links from Wishlist to PDP | "View Design" button navigates cleanly to target `/product/:slug` PDP | **PASS** |
| **WL-UI-09** | Item Removal from Wishlist Route | Clicking "Remove" purges design and triggers empty state when last item removed | **PASS** |
| **WL-UI-10** | Header Counter Updates on Route Removal | Removing item on `/wishlist` immediately decrements/hides header badge | **PASS** |
| **WL-UI-11** | Wishlist Empty State Presentation | Informative guidance, luxury icon, and direct `/catalogue` link render when empty | **PASS** |
| **WL-UI-12** | PDP Wishlist Interaction | Primary PDP wishlist button toggles saved state and updates header counter | **PASS** |
| **WL-UI-13** | Preferred Configuration Snapshot | Multi-axis selection (metal, purity, size, diamond) preserved in wishlist state | **PASS** |
| **WL-UI-14** | Desktop & Mobile PDP Button Sync | Desktop configurator button and mobile sticky bar button share unified state | **PASS** |
| **WL-UI-15** | State Persistence Across Reloads | Full browser page reload preserves saved items and active card heart states | **PASS** |
| **WL-UI-16** | Keyboard Operation & Accessibility | Complete `Tab`/`Enter` keyboard operability and accessible labelling verified | **PASS** |

### 10.1 Test Execution Summary Across All Storefront Suites

| Suite | File Path | Total Tests | Passed | Skipped | Failed |
|---|---|---:|---:|---:|---:|
| **Wishlist UI** | `tests/wishlist-ui.spec.ts` | 32 | 32 | 0 | 0 |
| **Wishlist State** | `tests/wishlist-state.spec.ts` | 26 | 26 | 0 | 0 |
| **Navigation** | `tests/navigation.spec.ts` | 26 | 22 | 4 | 0 |
| **Catalogue & PLP** | `tests/catalogue.spec.ts` | 54 | 42 | 12 | 0 |
| **Product Detail Page** | `tests/product-detail.spec.ts` | 60 | 60 | 0 | 0 |
| **Grand Total** | | **198** | **182** | **16** | **0** |

### 10.2 Explanation of Intentional Test Skips
- **Navigation Suite (4 skips)**: Desktop-only mega-menu interactive tests (hover/focus switching, Escape key navigation) are guarded and skipped under `mobile-chrome`, where navigation is delivered via the mobile drawer accordion.
- **Catalogue Suite (12 skips)**: Desktop persistent sidebar filter accordions, desktop sorting dropdown, and desktop URL serialization tests are guarded via `test.skip(isMobile, "Desktop...")` under `mobile-chrome`, as mobile filtering is completely delegated to the 2-pane `MobileFilterDrawer`.
- **Product Detail Page Suite (0 skips)**: All 30 PDP test scenarios execute and pass across both Desktop Chromium and Mobile Chrome (60 total passed runs). Zero tests are skipped.
- **Test Attribution Clarification**: In the initial Phase 6.5.3 implementation report, the 12 skips from `tests/catalogue.spec.ts` were inadvertently misattributed to PDP in prose text (stating 50 passed, 12 skipped for PDP, and 52 passed for catalogue). Subsequent isolated executions during the read-only verification confirmed conclusively that `tests/catalogue.spec.ts` has 42 passed and 12 skipped, while `tests/product-detail.spec.ts` has 60 passed and 0 skipped. Neither test file was altered in Phase 6.5.3.

### 10.3 Quality Pipeline Verification (Reported Acceptance Results)
- **TypeScript Typecheck (`npm run typecheck`)**: Exit code 0 (Pass; `wrangler types && react-router typegen && tsc -b`).
- **ESLint (`npm run lint`)**: Exit code 0 (Pass; zero warnings, zero errors).
- **Production Build (`npm run build`)**: Exit code 0 (Pass; client 172 modules, server 163 modules).
- **Accepted Implementation Commit**: `f0f78d3b7362512ac82471639da689419629213b` (direct parent: `635e1214f0037fd76f58e3932106838a2dc21d55`).
- **Implementation Scope**: Local commit only. Zero remote push. Zero deployment. No live payment processing, cart checkout, or external customer data.

---

## 11. Phase 6.5.4 Shopping Bag State & Persistence Test Evidence

Executed on 2026-11-28 via Playwright against the local Cloudflare Workers `workerd` runtime (`http://127.0.0.1:8787`).
Suite includes `tests/cart-state.spec.ts` (29 scenarios across Desktop Chromium and Mobile Chrome; 58 assertions total).

> [!NOTE]
> **Reporting Distinction & Tool Attribution**: The test evidence below documents the verified execution results reported by the Antigravity implementation and read-only verification runs. These results originate from the Antigravity implementation report and have not been independently reproduced by ChatGPT.

### 11.1 Dedicated Cart State Suite (`tests/cart-state.spec.ts`)

| Test ID | Scenario Description | Target / Assertion | Status |
|---|---|---|:---:|
| **CART-01** | Initial Neutral State | Cart initializes with neutral state, empty items array, and zero counts | **PASS** |
| **CART-02** | Client Hydration & Price Re-evaluation | Restores stored items on mount and calculates initial canonical summary | **PASS** |
| **CART-03** | Add New Product Configuration | Creates CartItem with composite lineItemKey and persists to localStorage | **PASS** |
| **CART-04** | Duplicate Configuration Merging | Adding identical configuration increments quantity instead of duplicate line | **PASS** |
| **CART-05** | Variant Differentiation — Metal | Different metal choice creates an independent line item | **PASS** |
| **CART-06** | Variant Differentiation — Purity | Different gold purity creates an independent line item | **PASS** |
| **CART-07** | Variant Differentiation — Diamond | Different diamond quality grade creates an independent line item | **PASS** |
| **CART-08** | Variant Differentiation — Ring Size | Different ring size creates an independent line item | **PASS** |
| **CART-09** | Quantity Limit Enforcement | Maximum quantity of 5 units is strictly enforced per configuration | **PASS** |
| **CART-10** | Excess Addition Rejection | Attempting to exceed 5 units is rejected with descriptive error feedback | **PASS** |
| **CART-11** | Update Quantity Operation | Updating line quantity updates items and dynamically recalculates summary | **PASS** |
| **CART-12** | Zero Quantity Removal | Setting line quantity to 0 removes the line item completely | **PASS** |
| **CART-13** | Manual Line Item Removal | Manual removal purges line from state and localStorage | **PASS** |
| **CART-14** | Clear Cart Operation | Emptying cart removes all lines and clears storage envelope | **PASS** |
| **CART-15** | State Persistence Across Reload | Cart items and quantities persist across full browser reload | **PASS** |
| **CART-16** | Malformed Storage Recovery | Corrupted JSON in localStorage is handled gracefully without crashing | **PASS** |
| **CART-17** | Invalid Schema Recovery | Outdated schema version safely resets storage without throwing | **PASS** |
| **CART-18** | LocalStorage Exception Resilience | In-memory cart remains functional when localStorage throws | **PASS** |
| **CART-19** | QuotaExceededError Resilience | Storage quota exhaustion keeps in-memory state fully operational | **PASS** |
| **CART-20** | Cross-Tab Synchronization — Update | Storage event in another tab updates in-memory cart dynamically | **PASS** |
| **CART-21** | Cross-Tab Synchronization — Removal | Storage removal in another tab updates current tab immediately | **PASS** |
| **CART-22** | Cross-Tab Synchronization — Clear | `localStorage.clear()` in another tab resets current tab state | **PASS** |
| **CART-23** | Price Drift Detection — Increase | Canonical price increase is detected and flagged in priceChangeStatus | **PASS** |
| **CART-24** | Price Drift Detection — Decrease | Canonical price decrease is detected and flagged in priceChangeStatus | **PASS** |
| **CART-25** | Unavailable Product Handling | Out-of-stock/missing items marked and excluded from payable subtotal/GST | **PASS** |
| **CART-26** | Mandatory Ring Size Enforcement | Ring size selection strictly required for ring categories | **PASS** |
| **CART-27** | Simulated 3% GST Calculation | Simulated 3% GST rounded once on aggregate subtotal (non-cumulative) | **PASS** |
| **CART-28** | Total Units Header Counter | Header badge reflects total product units rather than unique lines | **PASS** |
| **CART-29** | SSR Safety & Hydration | Storefront routes render with 200 OK and zero React hydration errors | **PASS** |

### 11.2 Comprehensive Storefront Test Suite Execution Summary

| Suite | File Path | Total Tests | Passed | Skipped | Failed |
|---|---|---:|---:|---:|---:|
| **Proof-of-Concept Smoke** | `tests/poc.spec.ts` | 16 | 16 | 0 | 0 |
| **Design System & Primitives** | `tests/design-system.spec.ts` | 22 | 22 | 0 | 0 |
| **Luxury Homepage** | `tests/homepage.spec.ts` | 34 | 34 | 0 | 0 |
| **Global Navigation & Mega-Menu** | `tests/navigation.spec.ts` | 26 | 22 | 4 | 0 |
| **Catalogue & PLP** | `tests/catalogue.spec.ts` | 54 | 42 | 12 | 0 |
| **Product Detail Page** | `tests/product-detail.spec.ts` | 60 | 60 | 0 | 0 |
| **Wishlist State & Persistence** | `tests/wishlist-state.spec.ts` | 26 | 26 | 0 | 0 |
| **Wishlist UI & Interactions** | `tests/wishlist-ui.spec.ts` | 32 | 32 | 0 | 0 |
| **Cart State & Storage** | `tests/cart-state.spec.ts` | 58 | 58 | 0 | 0 |
| **Cart UI, Drawer & /bag** | `tests/cart-ui.spec.ts` | 58 | 56 | 2 | 0 |
| **Grand Total** | | **386** | **368** | **18** | **0** |

### 11.3 Explanation of Intentional Test Skips
All 18 skipped tests are documented, intentional responsive viewport exclusions across Chromium and Mobile Chrome:
- **Cart UI Suite (`tests/cart-ui.spec.ts`, 2 skips)**:
  - 1 desktop skip on T06: sticky mobile purchase bar is mobile-only (`test.skip(!isMobile, "Mobile-only sticky bar test")`).
  - 1 mobile skip on T04: desktop overlay backdrop click is excluded on mobile viewports (<448px) where full-width drawers occupy the screen (`test.skip(isMobile, "On mobile viewports (<448px), right slide-in drawer occupies full viewport width")`).
- **Navigation Suite (`tests/navigation.spec.ts`, 4 skips)**: Desktop-only mega-menu interactive tests (category button opening, direct switching, active toggle dismissal, Escape key navigation) are guarded and skipped under `mobile-chrome` (`test.skip(Boolean(isMobile || width < 768), "Desktop mega-menu is exclusive to viewports >= 768px")`), where navigation is delivered via the mobile drawer accordion.
- **Catalogue Suite (`tests/catalogue.spec.ts`, 12 skips)**: Desktop persistent sidebar filter accordions (P0 filters, P1 filters, OR/AND facet logic, price range segmenting, single chip dismissal, Clear All, 6 sorting criteria, URL search parameter serialization/deserialization, browser back/forward traversal, no-results state) are guarded via `test.skip(isMobile, "Desktop sidebar testing")` under `mobile-chrome`, as mobile filtering is completely delegated to the 2-pane `MobileFilterDrawer`.
- **Note on Test Counts**: All 18 skips are intentional, documented responsive viewport exclusions. Zero skipped tests have been converted to passing tests.

### 11.4 Phase 6.5.5 Mini-Cart & Shopping Bag Test Verification
- Authored 29 dedicated Playwright test scenarios (58 total test executions across Desktop Chromium and Mobile Chrome in `tests/cart-ui.spec.ts`):
  - Mini-cart drawer open/close, focus management, backdrop/escape dismissal.
  - Line items rendering, thumbnail links, specifications, steppers (1-5 limit), item removal.
  - Price drift alerts (increase banner) and unavailable product alerts.
  - Dedicated `/bag` route with asymmetric 2-column layout and sticky summary.
  - In-place catalogue Quick-Config modal with ring size validation and auto-open.
  - PDP Add to Bag auto-open mini-cart integration.
  - Canonical ring validation (`CR01`-`CR03`) ensuring rings require size selection while non-rings add cleanly.
  - Demonstration checkout confirmation dialog.
- Verification Result: 56 passed, 2 intentional skips, 0 failed.

### 11.5 Final Full Regression & Quality Pipeline Results
- **Full Regression Results**:
  - Total executions: **386**
  - Passed: **368**
  - Skipped: **18**
  - Failed: **0**
  - Execution duration: **9.2 minutes**
- **Cold-Start Transparent Disclosure**:
  - Initial attempt: 367 passed, 18 skipped, 1 failed (transient 30-second navigation timeout on test 2 `cart-state.spec.ts:46` during initial Wrangler/Workerd cold start and server bundle JIT compilation).
  - Remediation: Started and pre-warmed Wrangler using `/health` and `/` (confirming 200 OK).
  - Subsequent full regression: 368 passed, 18 skipped, 0 failed.
- **Quality Pipeline Checks**:
  - TypeScript Typecheck (`npm run typecheck`): Passed, 0 errors (`wrangler types && react-router typegen && tsc -b`).
  - ESLint (`npm run lint`): Passed, 0 warnings, 0 errors.
  - Production Build (`npm run build`): Passed cleanly; client 182 modules, server 172 modules.
  - Test Build (`npm run build:test`): Passed cleanly; diagnostic telemetry enabled for headless test harnesses.
  - Production Diagnostic Scan: 26 JavaScript files checked; `__CARATCRAFT_CART__`: 0 occurrences; `__CARATCRAFT_WISHLIST__`: 0 occurrences.
- **Build & Test-Harness Architecture**:
  - Ordinary production builds use `npm run build` (`mode === "production"` with `process.env.CARATCRAFT_TEST_BUILD` undefined), compiling `__CARATCRAFT_TEST_TELEMETRY__` to literal `false` and statically dead-code eliminating all diagnostic global assignments from client and server bundles.
  - Headless test execution uses `npm run build:test`, setting `CARATCRAFT_TEST_BUILD='true'` to compile `__CARATCRAFT_TEST_TELEMETRY__` to literal `true`, exposing `window.__CARATCRAFT_CART__` and `window.__CARATCRAFT_WISHLIST__` strictly for test assertions.
  - Playwright's `webServer` command is `npx.cmd wrangler dev --port 8787 --ip 127.0.0.1`. The test build must be generated prior to Playwright execution.
- **Technical Follow-Up Status**:
  - Follow-Up 1 (`ProductDetail.isRing` canonical ring validation): **RESOLVED** and included in accepted Phase 6.5.5.
  - Follow-Up 2 (Production diagnostic global dead-code elimination): **RESOLVED** and included in accepted Phase 6.5.5.
- **Governance Status**: Phase 6.5.5 is **ACCEPTED — OWNER APPROVED** by Jawed Web Studio.
- **Implementation Scope**: Local implementation only. Zero remote push. Zero deployment. No live payment processing, real order placement, or external customer data.

### 11.5 Phase 6.5.6 Wishlist-to-Bag Transfer & Mobile Usability Polish Test Verification
- Authored 9 dedicated test scenarios in `tests/wishlist-ui.spec.ts` (Tests 17–25; 18 total test executions across Desktop Chromium and Mobile Chrome):
  - 17: Non-ring product transfers directly to shopping bag without opening mini-cart drawer (`openDrawerOnSuccess={false}`).
  - 18: Ring with valid saved size transfers directly to bag without drawer auto-open.
  - 19: Ring without size opens `QuickConfigModal` and requires explicit ring size selection before transfer.
  - 20: Wishlist item and cart item persist across full page reload.
  - 21: Unavailable product displays status badge and disables Add to Bag while keeping View Details active.
  - 22: Cart quantity maximum limit of 5 is respected with accessible error feedback.
  - 23: Multiple wishlist items can be transferred consecutively while retaining items in wishlist.
  - 24: Mobile action touch targets meet $\ge 44\times44\text{px}$ requirements (steppers, wishlist remove, Add to Bag, View Details, Clear All).
  - 25: Mobile responsive layout verification at 375px, 390px, and 414px viewports with zero horizontal overflow.
- Hardened `tests/wishlist-state.spec.ts` Test 3 with deterministic `waitForFunction` state synchronisation.
- **Verification Outcomes**:
  - Full Regression Suite: 404 tests executed across 10 spec files: **386 passed, 18 skipped, 0 failed** (duration: 9.3 minutes).
  - Targeted Suite: 50/50 tests passing in `tests/wishlist-ui.spec.ts` (100% pass rate).
  - Intentional Skips: 18 responsive viewport skips (12 PLP desktop filter sidebar on mobile, 4 desktop mega-menu on mobile, 2 desktop-specific cart UI assertions).
  - TypeScript (`npm run typecheck`): Passed, 0 errors.
  - ESLint (`npm run lint`): Passed, 0 warnings, 0 errors.
  - Production Build (`npm run build`): Passed cleanly; client 182 modules, server 172 modules.
  - Production Diagnostic Scan: 0 occurrences of `__CARATCRAFT_CART__` or `__CARATCRAFT_WISHLIST__` across all 26 JavaScript files in `build/`.
- **Governance Status**: Phase 6.5.6 is **IMPLEMENTED — AWAITING OWNER REVIEW** by Jawed Web Studio.
- **Next Phase**: Phase 6.5.7 — Storefront Commerce E2E Verification (Status: **PLANNED — NOT STARTED — OWNER APPROVAL REQUIRED**).

### 11.7 Phase 6.5.7 Subpath & E2E Regression Test Evidence (29 November 2026)

Executed on 29 November 2026 via Playwright against the local Cloudflare Workers `workerd` runtime (`http://127.0.0.1:8787/jawedjewellers/`) with subpath routing configuration and the 6-viewport responsive matrix.

- **Full Suite Breakdown**:
  - Total executions: **434**
  - Passed: **416**
  - Skipped: **18** (intentional responsive viewport exclusions across Navigation, Catalogue, and Cart UI suites)
  - Failed: **0**
  - Execution duration: **8.0 minutes**

| Spec File | Total | Passed | Skipped | Failed | Notes |
|---|---:|---:|---:|---:|---|
| `tests/homepage.spec.ts` | 34 | 34 | 0 | 0 | 100% pass |
| `tests/navigation.spec.ts` | 26 | 22 | 4 | 0 | 4 intentional desktop mega-menu skips on mobile |
| `tests/catalogue.spec.ts` | 54 | 42 | 12 | 0 | 12 intentional desktop sidebar filter skips on mobile |
| `tests/product-detail.spec.ts` | 60 | 60 | 0 | 0 | 100% pass |
| `tests/wishlist-state.spec.ts` | 26 | 26 | 0 | 0 | 100% pass |
| `tests/wishlist-ui.spec.ts` | 50 | 50 | 0 | 0 | 100% pass |
| `tests/cart-state.spec.ts` | 58 | 58 | 0 | 0 | 100% pass |
| `tests/cart-ui.spec.ts` | 58 | 56 | 2 | 0 | 2 intentional responsive viewport skips |
| `tests/poc.spec.ts` | 16 | 16 | 0 | 0 | 100% pass |
| `tests/design-system.spec.ts` | 22 | 22 | 0 | 0 | 100% pass (Design system showcase fully passing) |
| `tests/phase-6-5-7-regression.spec.ts` | 30 | 30 | 0 | 0 | 100% pass (Subpath, CSP, caching, headers, 6-viewport matrix) |
| **Total** | **434** | **416** | **18** | **0** | **100% pass rate with zero failures** |

- **Quality Pipeline Verification**:
  - `npm run typecheck`: **PASS** (0 errors).
  - `npm run lint`: **PASS** (0 errors, 0 warnings).
  - `npm run build`: **PASS** (clean production build with 0 telemetry globals in bundles).
- **Owner Visibility Retention**: All POC verification panels, route POCs, Business Hub links, Design System showcase, and Health endpoints verified active per owner directive.

---

## 13. Phase 6.5.8 & 6.5.9 Visual QA & Design Refinement Verification

- **Visual QA Capture (`docs/PHASE_6_5_8_VISUAL_QA_REPORT.md`)**:
  - Captured 14 viewport screenshots across Desktop (1366×768) and Mobile (375×812) covering Homepage, Catalogue, PDP, Wishlist, Bag, Business Hub, and Design System (`docs/screenshots/`).
- **Targeted Design Refinement (`docs/PHASE_6_5_9_DESIGN_REFINEMENT_REPORT.md`)**:
  - Refined product card hover shadow (`hover:shadow-xl`) and border precision (`hover:border-[#B45309]/60`).
  - Upgraded top brand micro-bar messaging and uppercase letter-spacing (`tracking-widest uppercase`).
- **Verification Pipeline**:
  - `npm run typecheck`: PASSED (0 errors).
  - `npm run lint`: PASSED (0 errors, 0 warnings).
  - `npm run build`: PASSED (clean production build).
  - Playwright Regression Suite: 416 passed, 18 skipped, 0 failed.

---

## 14. Live Functional Audit Summary (2026-12-03)

Executed a read-only, evidence-based functional audit against the deployed demonstration site at `https://lab.jawed.co.in/jawedjeweller/` across Desktop (`1440×900`, `1366×768`), Tablet (`768×1024`), and Mobile (`390×844`, `375×812`) viewports. Full defect register, reproduction steps, console/network logs, and screenshot evidence are documented in `docs/LIVE_FUNCTIONAL_AUDIT.md`.

### Audit Coverage & Results Summary

| Module | Attempted | Pass | Fail | Blocked | Not Tested |
|---|---:|---:|---:|---:|---:|
| **A. Global Navigation** | 15 | 13 | 2 | 0 | 0 |
| **B. Homepage** | 14 | 10 | 4 | 0 | 0 |
| **C. Catalogue** | 12 | 10 | 1 | 0 | 1 |
| **D. Product Detail Pages** | 12 | 9 | 3 | 0 | 0 |
| **E. Wishlist & Shopping Bag** | 10 | 8 | 2 | 0 | 0 |
| **F. Customer-Facing Pages** | 8 | 5 | 3 | 0 | 0 |
| **G. Business Hub** | 11 | 2 | 9 | 0 | 0 |
| **H. Technical & Responsive** | 12 | 6 | 6 | 0 | 0 |
| **Total** | **94** | **63** | **30** | **0** | **1** |

- **Severity Breakdown:** **0 P0** | **4 P1** | **8 P2** | **5 P3** (**17 unique defects**).
- **Key P1 Findings:**
  1. `DEF-001` (P1): Uncaught `Minified React error #418` hydration mismatch across all HTML routes (`entry.client-CTgrq-pr.js:8`).
  2. `DEF-002` (P1): Homepage Featured Products `Compare` & `Add to Cart` bind mismatched SKUs/prices vs card display.
  3. `DEF-003` (P1): Catalogue/Wishlist card prices and default diamond grades (`VVS-EF`) diverge from Quick Customisation, PDP, and Shopping Bag (`FG-SI`).
  4. `DEF-004` (P1): Business Hub `Catalogue`, `Enquiries`, `Appointments`, `Showrooms`, and `Reports` tabs are inert `<span>` placeholders, and `Customers`, `Follow-ups`, and `Orders` modules are absent (`/business-hub/*` returns `404`).
- **Key P2/P3 Findings:** Client prefetch `503` responses & CSP `beacon.min.js` block (`DEF-005`), mobile `375×812` Bag/Mini-Cart `+` stepper clipping (`DEF-006`), tablet `768×1024` wrapped `342px` header (`DEF-007`), non-sticky header (`DEF-008`), Earrings/Necklaces PDPs showing Rings in Related Products (`DEF-009`), PDP unavailable variant price fallback & static Technical Specs (`DEF-010`), `/track-order/:orderNumber` ignoring path params (`DEF-011`), Business Hub KPI mismatch (`DEF-012`), floating `Chat with Us` / `Back to Top` overlap & mobile header truncation (`DEF-013`, `DEF-014`), `/orders` & `/track-order` copy/badge polish (`DEF-015`), non-persisted loyalty redemption balance (`DEF-016`), and duplicate `<h1>` on `/design-system` (`DEF-017`).
- **Scope Compliance:** Audit-only execution; zero application source code, dependencies, or configurations modified; zero external enquiries or persistent business mutations submitted.








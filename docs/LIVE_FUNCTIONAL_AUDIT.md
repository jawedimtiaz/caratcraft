# CaratCraft — Live Functional Audit Report

**Target URL:** https://lab.jawed.co.in/jawedjeweller/  
**Repository:** `jawedimtiaz/caratcraft` (branch `main`, target merged commit `acec168001ee971a145f92a267da7bb5175bf382`)  
**Audit Date:** 2026-12-03  
**Audit Type:** Live Black-Box Functional, UX, Console/Network & Responsive Audit (Read-Only / Audit-Only)  
**Test Environment:** Antigravity Chromium Webview Automation across Desktop (`1440×900`, `1366×768`), Tablet (`768×1024`), and Mobile (`390×844`, `375×812`)

---

## 1. Executive Summary & Overall Result

**Overall Audit Result:** **CONDITIONAL PASS / FAIL ON CRITICAL COMMERCE CONSISTENCY & BUSINESS HUB COMPLETENESS**

The deployed CaratCraft demonstration website at `https://lab.jawed.co.in/jawedjeweller/` loads cleanly over HTTPS (`200 OK`) across all tested public storefront routes, renders product imagery without broken assets, enforces client-side validation on forms without transmitting external enquiries or payment data, and supports core catalogue filtering, sorting, PDP variant recalculation, wishlist-to-bag transfer, and local bag persistence.

However, the live audit uncovered **17 reproducible defects** (**0 P0**, **4 P1**, **8 P2**, **5 P3**):
- **P1 Commerce & Runtime Defects:** Every HTML route throws an uncaught `Minified React error #418` (hydration mismatch); Homepage Featured Products `Compare` and `Add to Cart` bind to mismatched SKUs/prices; Catalogue/Wishlist card prices and diamond grades diverge from Quick Customisation, PDP, and Shopping Bag calculations; and 8 of 9 Business Hub management modules are either inert `<span>` placeholders or absent (`404`).
- **P2 Functional & Responsive Defects:** Cloudflare Speculation Rules / client navigation prefetches return `503` on document URLs (while `.data` succeeds); `/bag` and Mini-Cart Drawer `+` quantity stepper clips off-screen at `375×812`; Tablet (`768×1024`) wraps the desktop header to `342px`; the header is not sticky on scroll; Earrings/Necklaces PDPs display Rings in `"You May Also Admire"`; `/track-order/:orderNumber` ignores the dynamic path segment; PDP unavailable combos fall back to 18KT rate in Price Breakup while Technical Specs stay static; and Business Hub KPIs contradict storefront counts.
- **P3 Visual & Accessibility Polish:** Floating `Chat with Us` and `Back to Top` buttons overlap text/CTAs across desktop and `375×812` mobile; mobile `375px` header wraps and truncates search placeholders; `/orders` and `/track-order` show minor badge/progress/step-icon inconsistencies; loyalty points reset across `/loyalty` ↔ `/rewards-catalog`; and `/design-system` renders two `<h1>` headings.

---

## 2. Test Coverage & Summary Counts

| Module | Area | Attempted | Pass | Fail | Blocked | Not Tested |
|---|---|---:|---:|---:|---:|---:|
| **A** | Global Navigation | 15 | 13 | 2 | 0 | 0 |
| **B** | Homepage | 14 | 10 | 4 | 0 | 0 |
| **C** | Catalogue | 12 | 10 | 1 | 0 | 1 |
| **D** | Product Detail Pages (Ring, Earrings, Necklace) | 12 | 9 | 3 | 0 | 0 |
| **E** | Wishlist & Shopping Bag | 10 | 8 | 2 | 0 | 0 |
| **F** | Customer-Facing Pages | 8 | 5 | 3 | 0 | 0 |
| **G** | Business Hub | 11 | 2 | 9 | 0 | 0 |
| **H** | Technical & Responsive Matrix | 12 | 6 | 6 | 0 | 0 |
| **Total** | **All Modules (A–H)** | **94** | **63** | **30** | **0** | **1** |

> **Note on `NOT TESTED` (1):** `CAT-07` (`Quick View` on `/catalogue` cards) was not executed because `/catalogue` product cards expose `Add to Bag`, `Details`, and `Compare` only (no `Quick View` control exists on catalogue cards; `Quick View` is present on Homepage Featured cards and passed in `HP-06`).

### Routes Tested (Direct Navigation & Page Refresh)
- `/jawedjeweller/` (Homepage, `#about`, `#my-orders`) — `200 OK`
- `/jawedjeweller/catalogue`, `/catalogue/rings`, `/catalogue/earrings`, `/catalogue/necklaces`, `/catalogue?q=Diamond`, `/catalogue?q=Emerald` — `200 OK`
- `/jawedjeweller/product/noor-celestial-diamond-band` (Ring) — `200 OK`
- `/jawedjeweller/product/rani-sahiba-heritage-polki-ring` (Ring) — `200 OK`
- `/jawedjeweller/product/noor-solitaire-stud-earrings` (Earrings) — `200 OK`
- `/jawedjeweller/product/noor-solitaire-pendant-necklace` (Necklace) — `200 OK`
- `/jawedjeweller/wishlist` — `200 OK`
- `/jawedjeweller/bag` — `200 OK`
- `/jawedjeweller/contact` — `200 OK`
- `/jawedjeweller/track-order`, `/track-order?order=JJ-ORD-2089`, `/track-order/JJ-ORD-2089`, `/track-order/JJ-ORD-9999` — `200 OK`
- `/jawedjeweller/orders` — `200 OK`
- `/jawedjeweller/loyalty` — `200 OK`
- `/jawedjeweller/rewards-catalog` — `200 OK`
- `/jawedjeweller/business-hub` — `200 OK` (sub-routes `/business-hub/catalogue`, `/products`, `/customers`, `/enquiries`, `/follow-ups`, `/appointments`, `/showrooms`, `/branches`, `/orders`, `/reports` return `404`)
- `/jawedjeweller/poc/product`, `/jawedjeweller/design-system`, `/jawedjeweller/health` — `200 OK`
- `/jawedjeweller/does-not-exist` — `404` styled recovery page

### Viewports Tested
- Desktop: `1440×900`, `1366×768`
- Tablet: `768×1024`
- Mobile: `390×844`, `375×812`

---

## 3. Detailed Test Execution Matrix

### Module A: Global Navigation
| ID | Test Case | Viewports | Status | Observed Evidence |
|---|---|---|---|---|
| **NAV-01** | Brand logo (`JAWED JEWELLERS`) & `Home` link | 1440, 375 | **PASS** | Both navigate to `/jawedjeweller/` cleanly from inner routes. |
| **NAV-02** | `Shop` link (`/catalogue`) | 1440 | **PASS** | Navigates to `/jawedjeweller/catalogue` (`H1: All Fine Jewellery`, `200 OK` on direct load). |
| **NAV-03** | `My Orders` link (`/#my-orders`) | 1440 | **PASS** | Scrolls to homepage `#my-orders` (`Client Purchase Archive`, 5 purchases). |
| **NAV-04** | `Track Order` link (`/track-order`) | 1440 | **PASS** | Navigates to `/jawedjeweller/track-order` (`H1: Real-Time Order Tracking`). |
| **NAV-05** | `About` link (`/#about`) | 1440 | **PASS** | Anchors to homepage `#about` (`Quality, Craftsmanship & Mindful Heritage`); no separate `/about` route. |
| **NAV-06** | `Contact` link (`/contact`) | 1440 | **PASS** | Navigates to `/jawedjeweller/contact` (`H1: Contact Our Atelier`). |
| **NAV-07** | Search Overlay & Quick Catalogue Finder | 1440 | **PASS** | Search overlay showed 31 matches for `"Diamond"` + `Escape` dismiss; Quick Finder (`Rings` + `"Diamond"`) navigated to `/catalogue/rings?q=Diamond`. |
| **NAV-08** | Wishlist header link & badge counter | 1440, 375 | **PASS** | Updates dynamically (`0 -> 1 -> 0`) and navigates to `/jawedjeweller/wishlist`. |
| **NAV-09** | Shopping Bag icon & slide-over drawer | 1440, 375 | **PASS** | Opens `Your Shopping Bag` drawer, updates count (`0 -> 1 -> 0`), closes via `Escape`. |
| **NAV-10** | `Business Hub →` link & layout isolation | 1440 | **PASS** | Navigates to `/jawedjeweller/business-hub` with isolated dark header (`← Storefront POC`). |
| **NAV-11** | Category mega-menus (8 categories) | 1440 | **PASS** | Click toggles `aria-expanded`, switches cleanly across 8 categories (12–16 sub-links each), `Escape` closes. (Click-only; hover does not open). |
| **NAV-12** | Active route states (`aria-current="page"`) | 1440 | **PASS** | `Home`, `Shop`, `Track Order`, and `Contact` receive `aria-current="page"`, `#064e3b` text, and `#b45309` underline. |
| **NAV-13** | Sticky header behavior on scroll | 1440 | **FAIL** | At `1000px` scroll, `<header>` bounding rect `y = -1000`; header scrolls completely out of viewport (`DEF-008`). |
| **NAV-14** | Keyboard navigation (`Tab`, `Enter`, `Escape`) | 1440 | **PASS** | Visible `focus-visible:ring-2 focus-visible:ring-[#b45309]` across header links/controls; `Escape` closes overlays and mega-menus. |
| **NAV-15** | Mobile navigation drawer & header (`375×812`) | 375 | **FAIL** | Drawer opens/focuses `Close navigation menu`, restores focus on `Escape`, and toggles category accordions; **FAIL** because fixed `Chat with Us` overlaps open drawer's `"Noor Diamond Band POC"` link and Quick Finder placeholder truncates to `"Search je"` (`DEF-013`, `DEF-014`). |

### Module B: Homepage
| ID | Test Case | Viewports | Status | Observed Evidence |
|---|---|---|---|---|
| **HP-01** | Hero carousel arrows, 4 dots & `ArrowLeft`/`ArrowRight` | 1440 | **PASS** | Cycles cleanly across slides `01 / 04` to `04 / 04`. |
| **HP-02** | Hero CTAs (`Shop Collections` & `Inspect Featured Piece`) | 1440 | **PASS** | Links to `/catalogue` and dynamically updates featured product URL per slide (`/product/aarya-classic-1ct-solitaire-ring` on slide 1). |
| **HP-03** | Popular Categories cards (`8` cards) | 1440 | **PASS** | All 8 images loaded (`naturalWidth > 0`); clicking `Rings` opens `/catalogue?category=rings`. |
| **HP-04** | Signature Thematic Collections (`4` cards) | 1440 | **PASS** | `Noor` (`/poc/product`), `Rani Sahiba`, `Virasat`, `Falak` render with loaded images and valid links. |
| **HP-05** | Featured Products tabs, price filters & refresh | 1440 | **PASS** | `Latest Creations`, `Top Rated`, `Timeless Bestsellers` render 4 cards each; `Under ₹75,000` filtered `4 -> 2`. |
| **HP-06** | Homepage card `Quick View` modal | 1440 | **PASS** | Opens modal with 4 angle thumbnails, specs, Add to Cart, Wishlist, Share, Details link; closes via Close/`Escape`. |
| **HP-07** | Homepage card `Compare` tray & dossier modal | 1440 | **FAIL** | Modal opens and `Clear All` works, but binds wrong products/prices: `Noor Diamond Eternity Band` (`₹73,619`) renders as `Noor Celestial Diamond Band` (`₹38,400`); `Rani Sahiba Heritage Polki Choker` (`₹1,35,000`) renders at `₹2,45,000` (`DEF-002`). |
| **HP-08** | Homepage card Wishlist toggle | 1440 | **PASS** | Updates header counter `0 -> 1 -> 0` and toggles aria label/heart fill. |
| **HP-09** | Homepage card `Add to Cart` action | 1440 | **FAIL** | Clicking `Add to Cart` on `Noor Diamond Eternity Band` (`₹73,619`) adds `Noor Celestial Diamond Band` (`SKU: JJ-RG-101-18KY-FGSI`) at `₹47,460` (`₹48,884` incl. GST) (`DEF-002`). |
| **HP-10** | FAQ accordions, topic tabs, search & Expand/Collapse All | 1440 | **PASS** | All 10 items toggle `aria-expanded` individually and via `Expand All`/`Collapse All`; `"Polki"` search filters cleanly. |
| **HP-11** | Newsletter auto-modal dismissal & footer form | 1440 | **PASS** | Auto-popup `"Join the Jawed Jewellers Newsletter"` (~30s) dismissed cleanly via `Escape`; footer form validates email locally with `0` network requests. |
| **HP-12** | Footer links & mobile footer accordions | 1440, 375 | **FAIL** | Internal links load `200 OK`; 4 mobile accordions expand/collapse. **FAIL**: Fixed `Chat with Us` overlaps footer copyright/disclaimer and `Back to Top` occludes `X (@jawedjewellers)` (`DEF-013`). |
| **HP-13** | Floating Chat Widget (`Jawed Jewellers Concierge`) | 1440, 375 | **FAIL** | Dialog opens/closes cleanly, but fixed trigger overlaps mobile Hero `<h1>`, mobile drawer, and footer text (`DEF-013`). |
| **HP-14** | Direct reload on `/jawedjeweller/` | 1440 | **PASS** | Returns `200 OK` and renders full page without blank screen. |

### Module C: Catalogue
| ID | Test Case | Viewports | Status | Observed Evidence |
|---|---|---|---|---|
| **CAT-01** | Direct `/catalogue` load & reload | 1440 | **PASS** | `200 OK`, `All Fine Jewellery`, `"Showing 20 of 45 designs"`, 0 broken images. |
| **CAT-02** | Category routes (`/rings`, `/earrings`, `/necklaces`) & reload | 1440 | **PASS** | Breadcrumbs, design counts (`16`, `8`, `8`), and direct reload on `/catalogue/rings` all `200 OK`. |
| **CAT-03** | Search (`?q=Diamond`, Quick Finder `"Emerald"`) | 1440 | **PASS** | Returns `31` Diamond designs and `4` Emerald designs respectively. |
| **CAT-04** | Faceted filters (OR/AND), chips, `Clear All`, empty state | 1440 | **PASS** | `14 KT` (8) OR `22 KT` (17) AND `Yellow Gold` (14); chip `[x]` (9); `Clear All` (45); `Platinum + 22 KT` zero-results empty state + `Reset All Filters`. |
| **CAT-05** | Sorting (`6` sort criteria) | 1440 | **PASS** | Featured, Latest, Discount, Price Low-High (`₹9,800`), Price High-Low (`₹2,45,000`), Rating all reorder results and update URL. |
| **CAT-06** | Catalogue product cards & images | 1440 | **PASS** | All 45 card images loaded (`naturalWidth > 0`), prices/discounts rendered. |
| **CAT-07** | Catalogue `Quick View` | 1440 | **NOT TESTED** | Control not present on `/catalogue` cards (available on Homepage Featured cards only). |
| **CAT-08** | Catalogue `Compare` modal | 1440 | **PASS** | `Noor Celestial Diamond Band` (`₹38,400`) + `Rani Sahiba Heritage Polki Ring` (`₹76,500`) matched card data in Compare modal. |
| **CAT-09** | Catalogue card `Wishlist` heart toggle | 1440 | **PASS** | Toggled header count `0 -> 1 -> 0` cleanly. |
| **CAT-10** | Catalogue `Add to Bag` & Quick Customisation modal | 1440 | **FAIL** | Ring size validation works (required on rings, omitted on non-rings), **FAIL**: card prices/specs mismatch modal/bag (`Noor Celestial Diamond Band` `₹38,400` vs `₹47,460`; `Noor Solitaire Stud Earrings` `₹48,500` `VVS-EF` vs `₹36,430` `FG-SI` with `VVS-EF` absent) (`DEF-003`). |
| **CAT-11** | Load More pagination (`20 -> 40 -> 45`) | 1440 | **PASS** | Two clicks of `Load More Designs` load all 45 items and hide button. |
| **CAT-12** | Mobile Filter & Sort drawers (`375×812`) | 375 | **PASS** | `Filter Jewellery` (`14 KT` -> `Apply (8)`) & `Sort` drawers work; `Clear All` restores `45 Designs`; `0` horizontal overflow. |

### Module D: Product Detail Pages
| ID | Test Case | Viewports | Status | Observed Evidence |
|---|---|---|---|---|
| **PDP-01** | Ring PDP gallery, thumbnails, `1x/2x/3x` zoom & arrows | 1440 | **PASS** | `810.7×810.7px` gallery, `1/4 -> 2/4`, zoom modal opens/closes via `Escape`, 0 broken images. |
| **PDP-02** | Ring PDP variants & unavailable combination handling | 1440 | **FAIL** | Unavailable alert shows & disables `Add to Bag` on `14 KT + VVS`, **FAIL**: Price Breakup falls back to 18KT rate (`₹48,884`) and left-side `Technical Product Specifications` stay static (`DEF-010`). |
| **PDP-03** | Ring sizing (`5–25` + mm) & `Size Guide` modal | 1440 | **PASS** | Displays circumference/diameter and opens Indian Ring Size Chart (`5–25`). |
| **PDP-04** | Dynamic price recalculation & itemized Price Breakup | 1440 | **PASS** | `18KT FG-SI Size 12` (`₹48,884`) -> `14KT FG-SI` (`₹40,706`) -> `18KT GH-VS Size 14` (`₹54,527`) with 3% simulated GST and disclosure. |
| **PDP-05** | PIN code validation (`123`, `abc`, `400001`, `110001`) | 1440 | **PASS** | Invalid PINs display inline error; valid 6-digit PINs display simulated delivery date & demo notice. |
| **PDP-06** | Ring PDP Wishlist & Add to Bag accuracy | 1440 | **PASS** | Bag line matches PDP configuration and `₹54,527` (`₹52,939 + ₹1,588` GST). |
| **PDP-07** | URL query-state reload & Browser Back/Forward | 1440 | **PASS** | Reload preserves `?metal=rose-gold&purity=18kt&diamond=gh-vs&size=14` (`₹49,995`); `goBack()` / `goForward()` restore `Rose Gold` / `Yellow Gold`. |
| **PDP-08** | Earrings PDP (`/product/noor-solitaire-stud-earrings`) | 1440 | **FAIL** | Gallery, no ring-size selector, PIN, Bag (`₹37,523`) pass; **FAIL**: Card `₹48,500 / VVS-EF` vs PDP `₹37,523 / FG-SI` (`DEF-003`), and Related Products `"View all in earrings →"` renders 4 Rings (`DEF-009`). |
| **PDP-09** | Necklace PDP (`/product/noor-solitaire-pendant-necklace`) | 1440 | **FAIL** | Gallery, no ring-size selector, PIN, Bag (`₹52,056`) pass; **FAIL**: Card `₹52,000 / VVS-EF` vs PDP `₹52,056 / FG-SI` (`DEF-003`), and Related Products `"View all in necklaces →"` renders 4 Rings (`DEF-009`). |
| **PDP-10** | Related products card navigation (Ring PDP) | 1440 | **PASS** | 4 Ring thumbnails loaded; clicking `Rani Sahiba Heritage Polki Ring` navigated cleanly. |
| **PDP-11** | Mobile (`375×812`) PDP sticky purchase bar & layout | 375 | **PASS** | Sticky bar visible (`y=756, h=44`) across Ring, Earrings, Necklace; `0` horizontal overflow. |
| **PDP-12** | Direct PDP URL load & `page.reload()` | 1440 | **PASS** | All 3 product types returned `200 OK` on reload. |

### Module E: Wishlist & Shopping Bag
| ID | Test Case | Viewports | Status | Observed Evidence |
|---|---|---|---|---|
| **WL-01** | Wishlist empty state (`/wishlist`) & reload | 1440 | **PASS** | `200 OK` on load & reload; displays empty message and `Explore Catalogue ->` CTA. |
| **WL-02** | Add/remove items, header badge & duplicate prevention | 1440 | **PASS** | Re-visiting wishlisted ring on PDP shows `Remove from wishlist` (`aria-pressed="true"`) without duplicating item. |
| **WL-03** | Wishlist reload persistence & price consistency | 1440 | **FAIL** | Items persist across `page.reload()`, **FAIL**: `Rani Sahiba Heritage Polki Ring` shows `₹76,500` on `/wishlist` vs `₹77,249` on PDP vs `₹74,999` in Bag (`DEF-003`). |
| **WL-04** | Wishlist-to-Bag transfer & Ring-size modal | 1440 | **PASS** | Non-ring & sized ring transfer directly; unsized ring opens `Quick Customisation` modal and blocks submit until size selected. |
| **WL-05** | Wishlist item removal & `Clear All` empty state | 1440 | **PASS** | Individual remove (`3 -> 2`) and `Clear All` (`2 -> 0`) restore empty state. |
| **BAG-01** | Duplicate config merging & variant line splitting | 1440 | **PASS** | Identical Ring config merged `qty 1 -> 2` (`₹97,078`) instead of adding duplicate line. |
| **BAG-02** | Mini-Cart Drawer & `/bag` steppers (`1–5`), GST & reload | 1440 | **PASS** | Stepper caps at `5` (disabled), Subtotal + 3% GST math consistent, persists across `/bag` reload. |
| **BAG-03** | Demonstration Checkout modal (`/bag`) | 1440 | **PASS** | Opens `Demonstration Checkout Review` with honest non-transactional notices and `0` network requests. |
| **BAG-04** | Bag empty state on `/bag` & Mini-Cart Drawer | 1440 | **PASS** | Removing all items restores empty state in both views. |
| **BAG-05** | Mobile (`375×812`) Mini-Cart Drawer, `/bag` & `/wishlist` | 375 | **FAIL** | `+` stepper clips past `/bag` card (`right=376.875px`) and Mini-Cart Drawer card (`391.2px`) (`DEF-006`); `Chat with Us` overlaps `/wishlist` CTA (`DEF-013`). |

### Module F: Customer-Facing Pages
| ID | Test Case | Viewports | Status | Observed Evidence |
|---|---|---|---|---|
| **CUST-01** | Contact page (`/contact`) load, reload & directory | 1440, 375 | **PASS** | `200 OK` on load/reload, 3 fictional showrooms, `0` overflow. (Note: renders duplicate `Storefront Quick Links` bar). |
| **CUST-02** | Contact form validation & simulated local submit | 1440 | **PASS** | Validates 5 empty / 6 invalid fields with `aria-invalid="true"`; valid fictional submit generates `JJ-INQ-1874` with `0` network POSTs. |
| **CUST-03** | Appointment booking preview modals | 1440 | **PASS** | `Simulate Showroom Booking`, `Video Consultation`, and `Spa Service` open informational preview modals with non-CRM disclosures and `0` network calls. |
| **CUST-04** | Track Order (`/track-order`, `?order=...`, invalid lookup) | 1440, 375 | **PASS** | Empty/invalid lookup errors render cleanly; 5 sample order pills update `?order=` URL, timeline, and `Copy Seal Reference`. |
| **CUST-05** | Track Order dynamic path `/track-order/:orderNumber` | 1440 | **FAIL** | Direct visit to `/track-order/JJ-ORD-2089` or `/JJ-ORD-9999` ignores path param and renders `JJ-ORD-1042`; delivered `JJ-ORD-3115` Step 4 shows `"4"` instead of checkmark (`DEF-011`, `DEF-015`). |
| **CUST-06** | My Orders (`/orders` & `#my-orders`) | 1440, 375 | **FAIL** | Filters, search, sort, row expand, and `Reorder` work; **FAIL**: duplicate `Gold Tier 4,850 pts` header badges, `26% progress` vs `48.5%` spend ratio, `"View 1 Items"` grammar (`DEF-015`). |
| **CUST-07** | Loyalty & Rewards (`/loyalty` & `/rewards-catalog`) | 1440, 375 | **FAIL** | Filters and local voucher/points redemptions (`JAWED-REWARD-1K`, `0` network calls) work; **FAIL**: balance resets to `4,850 pts` across `/loyalty` ↔ `/rewards-catalog` (`DEF-016`) and `Chat with Us` obscures points at `375px` (`DEF-013`). |
| **CUST-08** | Newsletter forms across customer pages | 1440, 375 | **PASS** | Validates invalid emails locally and records fictional emails locally with `0` network requests. |

### Module G: Business Hub (`/business-hub`)
| ID | Test Case | Viewports | Status | Observed Evidence |
|---|---|---|---|---|
| **HUB-01** | Direct load, reload & `← Storefront POC` link | 1440, 375 | **PASS** | `200 OK` on load/reload (`H1: Omnichannel Operations Dashboard`); back link returns to `/jawedjeweller/`. |
| **HUB-02** | Dashboard KPI cards & Recent Enquiries table | 1440 | **FAIL** | KPI `Active Catalogue Items: 124` contradicts Storefront `45 Designs`; `Open Enquiries: 12` has only 2 static rows (`LEAD-101`, `LEAD-102`); `Scheduled Appointments: 6` has no list (`DEF-012`). |
| **HUB-03** | Product management (`Catalogue` tab) | 1440 | **FAIL** | Non-interactive `<span>` (`cursor-not-allowed`); `/business-hub/catalogue` & `/products` return `404` (`DEF-004`). |
| **HUB-04** | Customer management | 1440 | **FAIL** | Absent from Business Hub UI/nav; `/business-hub/customers` returns `404` (`DEF-004`). |
| **HUB-05** | Enquiry management (`Enquiries` tab) | 1440 | **FAIL** | Non-interactive `<span>` (`cursor-not-allowed`); no filters, search, or detail modal; `/business-hub/enquiries` returns `404` (`DEF-004`). |
| **HUB-06** | Follow-ups | 1440 | **FAIL** | Absent from Business Hub UI/nav; `/business-hub/follow-ups` returns `404` (`DEF-004`). |
| **HUB-07** | Appointments (`Appointments` tab) | 1440 | **FAIL** | Non-interactive `<span>` (`cursor-not-allowed`); `/business-hub/appointments` returns `404` (`DEF-004`). |
| **HUB-08** | Branches & salespersons (`Showrooms` tab) | 1440 | **FAIL** | Non-interactive `<span>` (`cursor-not-allowed`); `/business-hub/showrooms` & `/branches` return `404` (`DEF-004`). |
| **HUB-09** | Orders | 1440 | **FAIL** | Absent from Business Hub UI/nav; `/business-hub/orders` returns `404` (`DEF-004`). |
| **HUB-10** | Reports (`Reports` tab) | 1440 | **FAIL** | Non-interactive `<span>` (`cursor-not-allowed`); `/business-hub/reports` returns `404` (`DEF-004`). |
| **HUB-11** | Mobile (`375×812`) Business Hub scroll containment | 375 | **PASS** | `documentElement` width `360px` (`0` page overflow); nav and table scroll cleanly inside overflow wrappers. |

### Module H: Technical & Responsive Matrix
| ID | Test Case | Viewports | Status | Observed Evidence |
|---|---|---|---|---|
| **TECH-01** | Browser console errors & uncaught JS exceptions | All | **FAIL** | `Uncaught Error: Minified React error #418` (`entry.client-CTgrq-pr.js:8`) on every HTML route (`DEF-001`). |
| **TECH-02** | Network failures & CSP blocks | All | **FAIL** | CSP blocks `static.cloudflareinsights.com/beacon.min.js`; client navigation/speculation prefetches return HTTP `503` on document URLs; 6 Google font failures observed on initial desktop pass (`DEF-005`). |
| **TECH-03** | Broken images & asset paths | All | **PASS** | `0` broken images (`naturalWidth === 0`) and `0` missing `alt` attributes across all inspected routes. |
| **TECH-04** | Base-path routing (`/jawedjeweller/...`), `/health`, `/poc/product`, `404` | 1440, 768, 375 | **PASS** | `/health` returns healthy JSON; `/poc/product` loads cleanly; `/does-not-exist` returns `404` with base-path links. |
| **TECH-05** | `/design-system` heading semantics | 1440, 768, 375 | **FAIL** | Renders 2 `<h1>` tags (`Jawed Jewellers Luxury Design System` + specimen `<h1>`) (`DEF-017`). |
| **TECH-06** | Multi-viewport route load & reload (`10` core routes) | 1440, 1366, 768, 390, 375 | **PASS** | 10/10 core routes return `200 OK` on direct load & `page.reload()` across tested viewports (`0` blank screens). |
| **TECH-07** | Root document horizontal overflow (`scrollWidth <= clientWidth`) | 1440, 1366, 768, 390, 375 | **PASS** | `0` root `documentElement` overflow across all 5 viewports (element-level mobile bag clipping logged in `BAG-05`/`DEF-006`). |
| **TECH-08** | Tablet (`768×1024`) header responsive layout | 768 | **FAIL** | Renders desktop header instead of mobile drawer, wrapping primary & category bars into a `342px` header (`DEF-007`). |
| **TECH-09** | Mobile (`375×812`) header wrap, search truncation & floating CTA overlap | 375 | **FAIL** | Header expands to `260px`, placeholders clip (`"Search je"`, `"Search name or"`), and `Chat with Us` obscures key content (`DEF-013`, `DEF-014`). |
| **TECH-10** | Keyboard navigation & visible focus rings (Storefront) | 1440, 768 | **PASS** | Interactive storefront controls reachable via `Tab` with visible focus indicators and `Escape` dismissal. |
| **TECH-11** | Accessible control labels (Storefront) | 1440, 768 | **PASS** | Search `<select>`, `#header-search-input`, icon buttons, and nav items expose descriptive labels. |
| **TECH-12** | Keyboard accessibility of Business Hub tabs | 1440 | **FAIL** | 5 disabled `<span>` tabs lack `role`, `tabindex`, and `aria-disabled` (`DEF-004`). |

---

## 4. Defect Register (Sorted by Severity)

> **P0 Critical Outage / Security Defects:** **0** found.

### P1 — Major User Journey Broken (4 Defects)

#### `DEF-001` (P1): Uncaught React Hydration Mismatch (`Minified React error #418`) Across All Routes
- **Routes:** All HTML storefront and Business Hub routes (`/jawedjeweller/`, `/catalogue`, `/product/*`, `/wishlist`, `/bag`, `/contact`, `/track-order`, `/orders`, `/loyalty`, `/business-hub`).
- **Reproduction Steps:**
  1. Open browser DevTools Console.
  2. Navigate to `https://lab.jawed.co.in/jawedjeweller/` (or any HTML route).
- **Expected Result:** Clean React hydration with zero uncaught console exceptions.
- **Actual Result:** Console logs `Uncaught Error: Minified React error #418` at `https://lab.jawed.co.in/jawedjeweller/assets/entry.client-CTgrq-pr.js:8` on every route load/reload.
- **Recommended Corrective Action:** Inspect SSR vs client initial render differences (e.g., locale number/date formatting, `window`/`localStorage` reads during render, or browser-only conditional markup) and gate client-only state behind post-mount effects or consistent SSR snapshots.

#### `DEF-002` (P1): Homepage Featured Products `Compare` & `Add to Cart` Bind to Mismatched SKUs/Prices
- **Route:** `https://lab.jawed.co.in/jawedjeweller/` (Featured Products section).
- **Reproduction Steps:**
  1. On Homepage Featured Products (`Latest Creations`), locate `Noor Diamond Eternity Band` displayed at `₹73,619`.
  2. Click `Compare` on `Noor Diamond Eternity Band` and `Rani Sahiba Heritage Polki Choker` (`₹1,35,000`), then open `Compare Now (2)`.
  3. Click `Add to Cart` on `Noor Diamond Eternity Band` (`₹73,619`).
- **Expected Result:** Compare modal and Shopping Bag receive the exact product, SKU, and price shown on the Homepage card (`Noor Diamond Eternity Band`, `₹73,619`).
- **Actual Result:** Compare displays `Noor Celestial Diamond Band` at `₹38,400` and `Rani Sahiba Heritage Polki Choker` at `₹2,45,000`. `Add to Cart` adds `Noor Celestial Diamond Band` (`SKU: JJ-RG-101-18KY-FGSI`) at `₹47,460` (`₹48,884` incl. 3% simulated GST).
- **Recommended Corrective Action:** Align Homepage featured card fixtures/IDs with the canonical product catalog dataset so cards, Compare, Quick View, PDP, and Cart resolve identical canonical SKUs and prices.

#### `DEF-003` (P1): Product Card Prices & Diamond Grades Diverge Across Catalogue, Wishlist, Quick Customisation, PDP, and Bag
- **Routes:** `/catalogue`, `/wishlist`, `/product/*`, Mini-Cart Drawer, `/bag`.
- **Reproduction Steps:**
  1. On `/catalogue`, note `Noor Celestial Diamond Band` (`₹38,400`), `Rani Sahiba Heritage Polki Ring` (`₹76,500`), and `Noor Solitaire Stud Earrings` (`₹48,500`, `18 KT Yellow Gold • VVS-EF Diamond`).
  2. Click `Add to Bag` (Quick Customisation), visit each PDP, and add items to `/wishlist` and `/bag`.
- **Expected Result:** Card display price and default metal/purity/diamond specification match the default PDP price/options, Quick Customisation modal, Wishlist card, and Shopping Bag line item.
- **Actual Result:**
  - `Noor Celestial Diamond Band`: Catalogue/Wishlist show `₹38,400` vs Quick Customisation/Bag `₹47,460` (pre-GST) and PDP `₹48,884` (incl. 3% GST, Size 12).
  - `Noor Solitaire Stud Earrings`: Catalogue card shows `₹48,500` (`VVS-EF Diamond`), while PDP/Quick Customisation/Bag price it at `₹36,430` (`₹37,523` incl. GST) and default to `FG-SI` (`VVS-EF` is not selectable).
  - `Noor Solitaire Pendant Necklace`: Catalogue card shows `₹52,000` (`VVS-EF`) vs PDP `₹52,056` (`FG-SI`).
  - `Rani Sahiba Heritage Polki Ring`: Catalogue/Wishlist show `₹76,500` vs PDP `₹77,249` vs Bag `₹74,999`.
- **Recommended Corrective Action:** Compute Catalogue, Homepage, and Wishlist card base prices and default variant badges directly from the canonical variant pricing engine used by PDP and Cart.

#### `DEF-004` (P1): Business Hub Operational Modules Unimplemented / Non-Interactive
- **Route:** `/jawedjeweller/business-hub` and `/jawedjeweller/business-hub/*`.
- **Reproduction Steps:**
  1. Open `https://lab.jawed.co.in/jawedjeweller/business-hub`.
  2. Attempt to click or `Tab` to `Catalogue`, `Enquiries`, `Appointments`, `Showrooms`, and `Reports` in the Business Hub navigation bar.
  3. Look for Customer management, Follow-ups, and Orders modules or navigate directly to `/business-hub/catalogue`, `/customers`, `/enquiries`, `/follow-ups`, `/appointments`, `/showrooms`, `/orders`, `/reports`.
- **Expected Result:** All 9 Business Hub modules are navigable, keyboard-accessible, and provide functional demo data views, filters, and detail modals.
- **Actual Result:** The 5 tabs (`Catalogue`, `Enquiries`, `Appointments`, `Showrooms`, `Reports`) are inert `<span>` elements (`cursor-not-allowed`, no `role`, `tabindex`, or `aria-disabled`), `Customers`, `Follow-ups`, and `Orders` are completely absent, and all `/business-hub/*` sub-routes return `404`.
- **Recommended Corrective Action:** Implement the Business Hub module routes/tabs with interactive demo datasets, filters, search, detail drawers, and proper keyboard/ARIA semantics per `docs/BUSINESS_HUB_REQUIREMENTS.md`.

---

### P2 — Significant Functional Defects (8 Defects)

#### `DEF-005` (P2): HTTP `503` on Client Prefetch Requests & CSP Blocking Cloudflare Insights Script
- **Routes:** Navigation transitions across `/jawedjeweller/` -> `/catalogue`, `/product/*`, `/track-order`, `/contact`, `/wishlist`, `/business-hub`.
- **Reproduction Steps:**
  1. Open Network monitor and navigate across storefront links (hover/click).
  2. Inspect failed requests and Console CSP warnings.
- **Expected Result:** Navigation prefetch and analytics/script requests succeed (`200 OK`) without CSP violations.
- **Actual Result:** Document-level prefetch / Cloudflare Speculation Rules requests return `HTTP 503` (e.g., `cf-speculation-refused` on `/catalogue`, `/product/rani-sahiba-heritage-polki-ring`, `/product/noor-solitaire-stud-earrings`, `/track-order`, `/contact`, `/wishlist`, `/business-hub`) while `.data` fetches return `200`. Additionally, `https://static.cloudflareinsights.com/beacon.min.js/...` fails with `net::ERR_FAILED (csp)` on every route under `script-src 'self' 'unsafe-inline'`, and 6 Google font requests failed on initial desktop load.
- **Recommended Corrective Action:** Review Cloudflare edge Speculation Rules / prefetch headers and CSP directives (`script-src` / `font-src` or disable injected Cloudflare Web Analytics beacon on the demo zone if unsupported by strict CSP).

#### `DEF-006` (P2): Mobile (`375×812`) Shopping Bag & Mini-Cart Drawer `+` Stepper Clips Outside Card/Viewport
- **Routes:** `/jawedjeweller/bag` and Mini-Cart Drawer on `375×812`.
- **Reproduction Steps:**
  1. Add an item to Bag and resize viewport to `375×812`.
  2. Open the Mini-Cart Drawer and inspect item card controls; then open `/jawedjeweller/bag`.
- **Expected Result:** Quantity `-` / count / `+` stepper fits inside the `328px` item card and `360px`/`375px` viewport with zero clipping.
- **Actual Result:** On `/bag`, the `+` stepper (`44×44px`) renders at `x=332.875, right=376.875px`, extending past both the `article` card (`right=344px`) and the `375px` viewport edge. In Mini-Cart Drawer, the item card (`391.2px`) clips the `+` button against the right drawer edge.
- **Recommended Corrective Action:** Allow the mobile bag item row/stepper container to wrap (`flex-wrap`) or stack the price/stepper row below product title/specs below `400px`.

#### `DEF-007` (P2): Tablet (`768×1024`) Header Wraps to `342px`, Pushing Hero Above-the-Fold Content Down
- **Routes:** Storefront routes at `768×1024` (observed on Homepage, Catalogue, PDP, etc.).
- **Reproduction Steps:**
  1. Set viewport to `768×1024` and open `https://lab.jawed.co.in/jawedjeweller/`.
- **Expected Result:** Tablet viewport either uses the compact mobile drawer toggle or fits primary and category navigation without multi-line inflation.
- **Actual Result:** Desktop navigation renders at `768px`, wrapping primary links and the 8-item category bar into multiple lines and inflating `<header>` height to `342px` (vs `234px` on desktop), pushing the Hero `<h1>` below the initial fold.
- **Recommended Corrective Action:** Extend the mobile drawer breakpoint to `lg` (`1024px`) or tighten tablet nav spacing/overflow so `<header>` stays compact at `768px`.

#### `DEF-008` (P2): Global Header Is Not Sticky on Scroll
- **Routes:** Storefront routes (`1440×900`, `1366×768`).
- **Reproduction Steps:**
  1. Load `https://lab.jawed.co.in/jawedjeweller/` and scroll down `1000px`.
  2. Inspect `<header>` bounding box.
- **Expected Result:** Primary navigation bar (or compact header bar) remains accessible at the top of the viewport (`y = 0`).
- **Actual Result:** `<header>` scrolls out of view (`y = -1000` at `1000px` scroll).
- **Recommended Corrective Action:** Apply `sticky top-0 z-40` to the primary navigation bar (keeping the assurance micro-bar non-sticky so sticky height stays compact).

#### `DEF-009` (P2): Earrings & Necklaces PDPs Show Rings in `"You May Also Admire"`
- **Routes:** `/product/noor-solitaire-stud-earrings`, `/product/noor-solitaire-pendant-necklace`.
- **Reproduction Steps:**
  1. Open `/jawedjeweller/product/noor-solitaire-stud-earrings` or `/jawedjeweller/product/noor-solitaire-pendant-necklace`.
  2. Scroll to `"You May Also Admire"` (`View all in earrings →` / `View all in necklaces →`).
- **Expected Result:** Related products display items from the matching category (earrings or necklaces) or curated complementary pieces labelled accurately.
- **Actual Result:** Both PDPs display 4 **Rings** (`Noor Celestial Diamond Band`, `Daily Grace Minimalist Gold Band`, `Aura Pearl and Diamond Ring`, `Serenity Slender Diamond Band`) directly beneath `"View all in earrings/necklaces →"`.
- **Recommended Corrective Action:** Filter related product recommendations by the active product's `category` first, falling back to cross-category items only when fewer than 4 items exist in that category.

#### `DEF-010` (P2): PDP Unavailable Variant Fallback & Static Technical Specifications Panel
- **Route:** `/jawedjeweller/product/noor-celestial-diamond-band`.
- **Reproduction Steps:**
  1. Select `Yellow Gold` + `14 KT` + `VVS` (unavailable combination).
  2. Inspect Price Breakup and left-side `Technical Product Specifications`.
  3. Switch to `Rose Gold` + `14 KT` + `GH-VS` and re-check `Technical Product Specifications`.
- **Expected Result:** Unavailable combo displays unavailable pricing (`N/A`) rather than 18KT pricing, and Technical Specifications reflect the active metal/purity/diamond selection.
- **Actual Result:** Price Breakup falls back to `18KT` rate (`3.2g @ ₹7,500/g = ₹48,884`) when `14 KT + VVS` is unavailable, and `Technical Product Specifications` remains hardcoded (`18 KT`, `Yellow Gold`, `FG Colour, SI Clarity`) across all variant selections.
- **Recommended Corrective Action:** Synchronize `Technical Product Specifications` and Price Breakup state with the active variant resolver, showing `Unavailable` / `—` in Price Breakup for unsupported combinations.

#### `DEF-011` (P2): `/track-order/:orderNumber` Path Parameter Ignored
- **Route:** `/jawedjeweller/track-order/JJ-ORD-2089` and `/jawedjeweller/track-order/JJ-ORD-9999`.
- **Reproduction Steps:**
  1. Navigate directly to `https://lab.jawed.co.in/jawedjeweller/track-order/JJ-ORD-2089`.
- **Expected Result:** Page preloads order `JJ-ORD-2089` (or displays not-found state for `JJ-ORD-9999`).
- **Actual Result:** Page returns `200 OK` but silently ignores the path segment and displays default order `JJ-ORD-1042` (`In Insured Vault Transit`); only `?order=JJ-ORD-2089` works.
- **Recommended Corrective Action:** Read `params.orderNumber` in the `track-order` route loader/component alongside `?order=` search param so both URL forms resolve identically.

#### `DEF-012` (P2): Business Hub Dashboard KPIs Contradict Storefront Catalogue & Table Rows
- **Route:** `/jawedjeweller/business-hub`.
- **Reproduction Steps:**
  1. Inspect Dashboard KPI cards on `/business-hub` and compare with `/catalogue` and the Dashboard table.
- **Expected Result:** KPI figures reflect live/consistent demo dataset totals (`45` designs, matching enquiry rows, backing appointments).
- **Actual Result:** KPI shows `Active Catalogue Items: 124 (98 in stock, 26 made to order)` while Storefront Catalogue shows `45 Designs`; `Open Enquiries: 12` has only 2 static table rows; `Scheduled Appointments: 6` has no list.
- **Recommended Corrective Action:** Derive Business Hub KPI counts dynamically from the shared synthetic catalogue, enquiry, and appointment datasets.

---

### P3 — Minor Visual, Copy & Accessibility Defects (5 Defects)

#### `DEF-013` (P3): Floating `Chat with Us` & `Back to Top` Buttons Overlap Page Content & Controls
- **Routes:** Homepage, Mobile Drawer, Catalogue, Wishlist, Loyalty, Rewards Catalog, Footer (`1440×900` & `375×812`).
- **Evidence:** Directly observed in browser runs and host-verified screenshots:
  - `final_step_59.png` (`375×812` `/loyalty`): `Chat with Us` obscures `"4,850"` in `CURRENT POINTS BALANCE`.
  - `final_step_76.png` (`375×812` `/rewards-catalog`): `Chat with Us` overlaps `"Instant Voucher"` badge and `↑` Back-to-Top overlaps `"₹1,000..."`.
  - `final_step_67.png` (`1440×900` `/`): `Chat with Us` overlaps first studio highlight thumbnail edge.
  - Also observed overlapping mobile drawer's `"Noor Diamond Band POC"` link, mobile Hero `<h1>`, `/catalogue` first card price at `375px`, `/wishlist` empty state `Explore Catalogue ->` CTA, footer copyright text, and `Back to Top` occluding desktop `X (@jawedjewellers)` footer link.
- **Recommended Corrective Action:** Hide floating `Chat with Us` when drawers/modals are open (`z-index` layering), increase bottom clearance (`pb-24`) or dock floating triggers compactly on mobile viewports, and ensure interactive CTAs sit clear of fixed corners.

#### `DEF-014` (P3): Mobile (`375×812`) Header Wrap, Search Placeholder Truncation & Duplicate Sub-Header
- **Routes:** Storefront pages at `375×812`, plus Customer pages (`/contact`, `/track-order`, `/orders`, `/loyalty`, `/rewards-catalog`).
- **Actual Result:** At `375×812`, header inflates from `192px` (`390px`) to `260px`, Quick Finder placeholder truncates to `"Search je"`, secondary quick-links search truncates to `"Search name or"` (`final_step_59.png`), and customer routes render a duplicate `Storefront Quick Links` navigation/search bar below the global header.
- **Recommended Corrective Action:** Remove the legacy secondary `Navbar` (`Storefront Quick Links`) on routes that already render `GlobalHeader`, and use concise mobile placeholders (`"Search jewellery..."`) or stack the filter select cleanly below `390px`.

#### `DEF-015` (P3): `/orders` & `/track-order` Copy, Badge & Progress Inconsistencies
- **Routes:** `/jawedjeweller/orders`, `/jawedjeweller/track-order?order=JJ-ORD-3115`.
- **Actual Result:** `/orders` renders duplicate `Gold Tier 4,850 pts` badges side by side, shows `Gold 26% progress Platinum` while spend is `₹4,85,000 / ₹10,00,000` (`48.5%`), and renders `"View 1 Items"` (singular grammar); `/track-order` Step 4 displays `"4"` instead of a completed checkmark on delivered order `JJ-ORD-3115`.
- **Recommended Corrective Action:** Remove the duplicate tier pill, compute progress percentage dynamically from tier thresholds, pluralize `"1 Item"` vs `"N Items"`, and mark Step 4 completed on `Delivered & Signed` status.

#### `DEF-016` (P3): Loyalty Points Balance Resets Across `/loyalty` ↔ `/rewards-catalog`
- **Routes:** `/jawedjeweller/loyalty`, `/jawedjeweller/rewards-catalog`.
- **Actual Result:** Redeeming a reward decrements points locally (`4,850 -> 4,100` or `3,850`), but navigating between `/loyalty` and `/rewards-catalog` resets balance back to `4,850 pts`.
- **Recommended Corrective Action:** Lift demo loyalty balance/redemption state into a shared client `localStorage` store or React context matching Wishlist/Bag persistence.

#### `DEF-017` (P3): Multiple `<h1>` Elements on `/design-system`
- **Route:** `/jawedjeweller/design-system`.
- **Actual Result:** Page renders two `<h1>` elements (`"Jawed Jewellers Luxury Design System"` and `"Handcrafted Eternity Bands & Fine Jewellery Concepts"` inside the typography specimen).
- **Recommended Corrective Action:** Render the typography specimen title as a styled `<p>` or `<h2>` with `aria-hidden`/example semantics so the page maintains a single `<h1>`.

---

## 5. Console, Network & Screenshot Evidence

### Console & Network Summary
- **Consistent Console Errors:**
  1. `Uncaught Error: Minified React error #418` at `https://lab.jawed.co.in/jawedjeweller/assets/entry.client-CTgrq-pr.js:8` (observed across all HTML routes).
  2. CSP Violation: `Loading the script 'https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092' violates the following Content Security Policy directive: "script-src 'self' 'unsafe-inline'"`.
- **Network Observations:**
  - Direct GET & `page.reload()` on all valid storefront and Business Hub routes returned `200 OK`.
  - Document-level prefetch / Cloudflare Speculation Rules requests returned `HTTP 503` during navigation transitions while `.data` payloads returned `200 OK`.
  - All form actions (`/contact` inquiry, footer newsletter, homepage appointment previews, `/bag` demonstration checkout, `/loyalty` and `/rewards-catalog` redemptions) fired **`0` external POST/API requests**.
  - `0` broken images (`naturalWidth === 0`) or missing `alt` attributes observed across inspected routes.

### Host-Verified Screenshot Evidence
All screenshots below were captured during live browser execution and verified under the conversation evidence directory:
1. **Desktop Homepage (`1440×900`)** — `C:/Users/user/.gemini/antigravity/brain/72b767f3-866c-4c8c-94ff-76cdaa1093e6/browser_evidence/0da33a6b-2b6d-4299-888a-838102ec31e3/final_step_67.png` (Hero, header, category bar, and `Chat with Us` overlapping first studio thumbnail edge).
2. **Desktop Necklace PDP (`1440×900`)** — `C:/Users/user/.gemini/antigravity/brain/72b767f3-866c-4c8c-94ff-76cdaa1093e6/browser_evidence/92b97d4e-8c0b-49f4-9efb-46aafc72adc5/final_step_67.png` (`/product/noor-solitaire-pendant-necklace`, `₹52,056`, `Profile Angle 2/4`, pricing disclosure).
3. **Mobile Rewards Catalog (`375×812`)** — `C:/Users/user/.gemini/antigravity/brain/72b767f3-866c-4c8c-94ff-76cdaa1093e6/browser_evidence/fd7c27fd-0f15-48fe-a5e3-d1e6756654b7/final_step_76.png` (`/rewards-catalog`, `JAWED-REWARD-1K`, `Chat with Us` & `↑` Back-to-Top overlapping voucher card).
4. **Mobile Loyalty Dashboard (`375×812`)** — `C:/Users/user/.gemini/antigravity/brain/72b767f3-866c-4c8c-94ff-76cdaa1093e6/browser_evidence/0618cde9-d6b2-4586-bc2f-6a6792938340/final_step_59.png` (`/loyalty`, `"Search je"` & `"Search name or"` placeholder truncation, duplicate sub-header, `Chat with Us` obscuring `"4,850"` points balance).

---

## 6. Recommended Next Implementation Phase

1. **Immediate Stabilization Sprint (P1 Fixes):**
   - Resolve React hydration mismatch (`#418`) in `entry.client`.
   - Unify product SKUs, base prices, and default diamond/purity attributes across Homepage Featured cards, Catalogue cards, Quick Customisation, Wishlist, PDP, and Shopping Bag.
   - Address Business Hub module completeness (enable interactive demo routes/tabs for Catalogue, Customers, Enquiries, Follow-ups, Appointments, Showrooms, Orders, and Reports aligned with shared synthetic data).
2. **Hardening & Responsive Polish Sprint (P2/P3 Fixes):**
   - Fix Cloudflare Speculation Rules / prefetch `503` responses and CSP beacon/font handling.
   - Fix `375×812` Bag/Drawer stepper clipping, `768×1024` header wrap (`342px`), sticky header behavior, floating `Chat with Us` / `Back to Top` z-index & positioning overlaps, and duplicate customer-route sub-header.
   - Fix Earrings/Necklaces PDP related-product category filtering, PDP unavailable variant fallback/live specs, and `/track-order/:orderNumber` path param handling.

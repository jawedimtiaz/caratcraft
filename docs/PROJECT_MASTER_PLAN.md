# CaratCraft — Project Master Plan

## 1. Vision & Executive Summary

**CaratCraft** is a premier jewellery e-commerce demonstration platform developed by **Jawed Web Studio**. Branded under the fictional demonstration identity **Jawed Jewellers**, CaratCraft showcases:
1. An omnichannel, luxury consumer storefront delivering modern product discovery, faceted filtering, interactive specifications, and appointment booking.
2. A high-efficiency **Business Hub** providing showroom owners and sales teams with customer lead pipelines, appointment scheduling, product catalog management, and simulated order processing.

The primary objective is client acquisition: providing Jawed Web Studio with a working demonstration asset to acquire retail jewellery showroom clients and conduct customized client implementations upon approval.

---

## 2. Target Personas

1. **Luxury Retail Shopper**: Browsing curated collections (Rings, Necklaces, Solitaires, Men's Jewellery), filtering by metal/purity/gemstone, checking simulated pincode delivery times, and requesting in-store or virtual consultations.
2. **Showroom Sales Consultant**: Managing incoming customer enquiries, updating lead stages, tracking customer follow-up deadlines, and scheduling showroom appointments.
3. **Showroom Store Manager / Owner**: Monitoring high-level showroom KPIs (lead conversion rate, footfall appointments, trending categories), updating demo product pricing/gold rates, and administering staff branches.
4. **Jawed Web Studio Demonstration Lead**: Showcasing capabilities to prospective jewellery clients, demonstrating responsive mobile/desktop workflows, resetting demo data, and highlighting future enterprise integrations.

---

## 3. Product Scope Breakdown

### 3.1 Storefront MVP (Consumer Journey)
- **Header & Mega-Navigation**: Multi-level category hierarchy, sticky search bar, wishlist counter, and cart drawer trigger.
- **Hero & Curated Collections**: Banner carousel, seasonal collections (e.g. Bridal, Daily Wear, Solitaires), and trending products.
- **Faceted Product Listing Page (PLP)**: Filtering by Category, Metal Type (Yellow Gold, Rose Gold, White Gold, Platinum), Purity (14K, 18K, 22K), Price Range, and In-Stock availability, paired with sorting options (Price Low-to-High, High-to-Low, New Arrivals).
- **Product Detail Page (PDP)**: High-resolution image gallery, metal/carat variant selectors with instant price calculation, detailed specifications table (gross weight, net weight, diamond clarity/color, certification details), simulated pincode delivery estimator, and consultation request modal.
- **Wishlist & Cart**: Local/cookie-persisted demonstration wishlist and shopping cart with order breakdown, coupon simulation, and gift packaging options.
- **Showroom Services**: In-store appointment booking and video consultation scheduling with branch selection.

### 3.2 Business Hub MVP (Back-Office Operations)
- **Executive Dashboard**: Key demonstration metrics (Enquiries Today, Pending Appointments, Demo Order Value, Lead Stage Distribution).
- **Catalogue Administration**: View, create, edit, and archive jewellery items, metal variants, and image references.
- **Lead & Enquiry Pipeline**: Kanban/Table view of customer enquiries, lead status (New, Contacted, Appointment Booked, Lost, Converted), and follow-up notes.
- **Appointment Management**: Calendar/List view of showroom consultations with branch filtering and status toggles.
- **Simulated Order Log**: Inspection of demo orders placed through the storefront with status transitions (Processing, Showroom Pickup, Delivered).
- **Demo Data Control**: One-click demo data reset to restore default demonstration state.

---

## 4. Out-of-Scope Boundaries (Strict Demo Limits)

The following capabilities are explicitly deferred to future bespoke production implementations:
- Live payment gateways (e.g. Razorpay, Stripe, CCAvenue live keys).
- Real SMS / WhatsApp Business API automated broadcasts.
- Real customer PII (all demo data must use fictional names and synthetic phone numbers).
- Live ERP / Billing software synchronisation (e.g. Tally, Marg ERP, SAP).
- Real-time commodity market live gold rate APIs.
- Production multi-tenant custom domain provisioning.

---

## 5. Twelve-Phase Delivery Roadmap

| Phase | Title | Focus & Deliverables | Status |
|---|---|---|---|
| **Phase 1** | **Project Foundation** | Environment audit, REA configuration, MCP validation, stack evaluation, Git setup, master documentation. | **COMPLETE** |
| **Phase 2** | **Reference Research** | REA-assisted evidence collection on public reference architectures (CaratLane), user flow mapping. | **COMPLETE** |
| **Phase 3** | **Requirements & Journeys**| User stories, edge cases, interaction states, and detailed wireframe flows. | **COMPLETE** |
| **Phase 4** | **Architecture Validation & POC** | React Router Framework Mode Cloudflare Workers POC, 4 test routes, Playwright smoke tests, Supabase assessment. | **COMPLETE** |
| **Phase 5** | **Design System & Core UI Components** | Luxury tokens, Cormorant Garamond / Inter typography, 6 accessible UI components, layout foundations, `/design-system` showcase. | **COMPLETE** |
| **Phase 6** | **Storefront Development** | React Router routes for Homepage, PLP with faceted filters, PDP with dynamic pricing, Wishlist, Bag Drawer, and Appointment Booking (P6.1 Global Navigation, P6.2 Luxury Homepage, P6.3 Product Listing Page, P6.4 Product Detail Page complete & accepted; P6.5.1 Architecture & Requirements accepted; P6.5.2 Wishlist State & Storage Architecture complete & accepted [docs checkpoint: `635e1214f0037fd76f58e3932106838a2dc21d55`]; P6.5.3 Wishlist UI & Interactions complete & accepted [commit `f0f78d3b7362512ac82471639da689419629213b`]; P6.5.4 Shopping Bag State & Persistence complete & accepted [commit `bb0c75f6b4952424ccebae17722a25424981983c`]; P6.5.5 Mini-Cart Drawer & Bag Page accepted; P6.5.6 Wishlist-to-Bag Transfer & Mobile Polish implemented & stabilised — awaiting owner review; see Section 8.5 and `docs/CARATCRAFT_CURRENT_STATUS.md`). | **In Progress** |
| **Phase 7** | **Business Hub Development** | Back-office dashboard, product catalog management, lead tracking, and appointment management. | Planned |
| **Phase 7** | **Data & Auth Integration** | Supabase schema migrations, PostgREST client wiring, RLS security policies, and demo auth. | Planned |
| **Phase 8** | **Commerce Workflows** | Simulated checkout, pincode lookup, enquiry routing, and demo data reset tooling. | Planned |
| **Phase 9** | **QA, Security & Audit** | Playwright E2E suites, mobile responsiveness, WCAG 2.1 AA accessibility audit, security review. | Planned |
| **Phase 10**| **Cloudflare Demo Deploy** | Cloudflare Workers deployment, edge caching rules, non-production safeguards, and rollback test. | Planned |
| **Phase 11**| **Client Presentation Kit**| Demonstration scripts, client presentation guide, feature walkthrough videos, and feedback capture. | Planned |
| **Phase 12**| **Production Discovery** | Enterprise customization playbook, ERP integration discovery template, and production migration runbook. | Planned |

---

## 6. Phase Acceptance Criteria

A phase is only accepted when:
1. All planned tasks have documented, test-backed evidence.
2. No secrets, credentials, or `.env` files are tracked.
3. Tests, lint, and typechecks pass without regression.
4. `docs/IMPLEMENTATION_TRACKER.md` and `CHANGELOG.md` are updated.
5. User approval is obtained before advancing to subsequent phases.

---

## 7. Phase 6.5.4 Formal Acceptance & Follow-Up Register

### 7.1 Formal Acceptance Record
- **Phase**: Phase 6.5.4 — Shopping Bag State & Persistence Architecture
- **Accepted Implementation Commit**: `bb0c75f6b4952424ccebae17722a25424981983c` (`feat(storefront): establish persistent shopping bag state`)
- **Direct Parent Commit**: `fc7e1627838e5d2b2050659cbbdc5004930e7747` (`docs(project): record Phase 6.5.3 acceptance`)
- **Governance Review**: Architecture approved, implementation completed, read-only verification executed, and formal owner acceptance granted by Jawed Web Studio.
- **Deployment Boundaries**: Strictly local implementation. Zero remote push to GitHub. Zero deployment to Cloudflare Workers. No production activation, live checkout, real payment gateway, or external CRM integrations.
- **Next Planned Phase**: Phase 6.5.5 — Mini-Cart Drawer & Shopping Bag Page.

### 7.2 Accepted Follow-Up Observations Register
The following two technical observations from the Phase 6.5.4 post-implementation read-only verification have been resolved in Phase 6.5.5 and Phase 6.5.5-R1:
1. **Follow-Up 1 — Canonical Ring-Size Validation**:
   Resolved in Phase 6.5.5: `addToCart` in `app/context/cart-context.tsx` resolves canonical `ProductDetail.isRing` upfront from `getProductDetailBySlug(product.slug)`.
2. **Follow-Up 2 — Diagnostic Global Gating**:
   Resolved in Phase 6.5.5-R1: `__CARATCRAFT_TEST_TELEMETRY__` compile-time define statically eliminates `window.__CARATCRAFT_CART__` and `window.__CARATCRAFT_WISHLIST__` from production builds (`npm run build`). Verified with 0 matches across production client and server bundles. Telemetry remains active exclusively in development (`npm run dev`) and dedicated test builds (`npm run build:test`).

---

## 8. Phase 6.5.5 Formal Acceptance Record

### 8.1 Formal Acceptance Record
- **Phase**: Phase 6.5.5 — Mini-Cart Drawer, Catalogue Quick-Config & Shopping Bag
- **Status**: **ACCEPTED — OWNER APPROVED**
- **Governance Review**: Formally accepted and owner-approved by Jawed Web Studio following review of the comprehensive Phase 6.5.5-R1 final verification report.
- **Acceptance Includes**:
  - Shared `CartUIProvider` and mini-cart presentation state.
  - Accessible mini-cart drawer (`MiniCartDrawer`).
  - Catalogue in-place Quick-View / Quick-Config (`QuickConfigModal`).
  - PDP Add to Bag integration and automatic mini-cart opening.
  - Dedicated `/bag` shopping bag route.
  - Quantity controls (1 to 5 units limit), line removal, and Clear All.
  - Price drift detection and unavailable-product disclosures.
  - Simulated aggregate 3% GST calculation with demo disclosures.
  - Demonstration-only checkout confirmation dialog.
  - Canonical `ProductDetail.isRing` validation.
  - Development/test diagnostic telemetry access.
  - Production exclusion of cart and wishlist diagnostic globals (`__CARATCRAFT_CART__`, `__CARATCRAFT_WISHLIST__`).
  - R1 compile-time telemetry isolation (`__CARATCRAFT_TEST_TELEMETRY__`).
  - Successful final full regression verification.

### 8.2 Final Test Results & Quality Verification
- **Full Regression Suite Results**:
  - Total executions: **386**
  - Passed: **368**
  - Skipped: **18** (Catalogue: 12, Navigation: 4, Cart UI: 2; all 18 are intentional, documented responsive viewport exclusions)
  - Failed: **0**
  - Execution duration: **9.2 minutes**
- **Cold-Start Transparent Disclosure**:
  - Initial attempt: 367 passed, 18 skipped, 1 failed (transient 30-second navigation timeout during initial Wrangler/Workerd cold-start and server bundle compilation on test 2).
  - Remediation: Started and pre-warmed Wrangler using `/health` and `/`.
  - Subsequent full regression: 368 passed, 18 skipped, 0 failed.
- **Quality Pipeline Checks**:
  - TypeScript (`npm run typecheck`): Passed, 0 errors.
  - ESLint (`npm run lint`): Passed, 0 warnings, 0 errors.
  - Production build (`npm run build`): Passed cleanly.
  - Test build (`npm run build:test`): Passed cleanly.
  - Production diagnostic scan: 26 JavaScript files checked; `__CARATCRAFT_CART__`: 0 occurrences; `__CARATCRAFT_WISHLIST__`: 0 occurrences.
- **Build & Harness Distinction**:
  - Production build command: `npm run build` (sets `__CARATCRAFT_TEST_TELEMETRY__ = false`; diagnostic globals dead-code eliminated from production client and server bundles).
  - Test-build command: `npm run build:test` (sets `CARATCRAFT_TEST_BUILD='true'`, compiling `__CARATCRAFT_TEST_TELEMETRY__ = true` for headless test harnesses).
  - Playwright's `webServer` command: `npx.cmd wrangler dev --port 8787 --ip 127.0.0.1` (serves the generated build; test build must be generated prior to Playwright execution).

### 8.3 Phase 6.5.4 Technical Follow-Up Resolutions
- **Follow-Up 1 — Canonical Ring-Size Validation**:
  - Status: **RESOLVED** and included in accepted Phase 6.5.5.
  - Resolution: `addToCart` in `app/context/cart-context.tsx` canonically resolves `ProductDetail.isRing` upfront from `getProductDetailBySlug(product.slug)`. Verified via tests `CR01`, `CR02`, and `CR03` in `tests/cart-ui.spec.ts`.
- **Follow-Up 2 — Diagnostic Global Gating**:
  - Status: **RESOLVED** through compile-time telemetry isolation and production dead-code elimination.
  - Resolution: `__CARATCRAFT_TEST_TELEMETRY__` compile-time define statically eliminates `window.__CARATCRAFT_CART__` and `window.__CARATCRAFT_WISHLIST__` from production builds (`npm run build`). Verified with 0 matches across production client and server bundles. Telemetry remains active exclusively in development (`npm run dev`) and dedicated test builds (`npm run build:test`).

### 8.4 Phase 6.5.6 Implementation & Governance Record
- **Phase**: **Phase 6.5.6 — Wishlist-to-Bag Transfer & Mobile Usability Polish**
- **Governance Status**: **Implemented (Awaiting Owner Review)** by Jawed Web Studio.
- **Implemented Scope**:
  - Wishlist-to-bag direct transfer with dual action buttons (Primary "Add to Bag", Secondary "View Details").
  - Wishlist item retention following bag transfer (Owner Decision 1).
  - Contextual inline success feedback ("Added to Bag ✓") without opening mini-cart drawer (Owner Decision 2).
  - Catalogue availability detection with disabled "Add to Bag" on unavailable items and active "View Details" navigation (Owner Decision 4).
  - Authoritative canonical ring validation (`ProductDetail.isRing`) with direct transfer for sized rings and `QuickConfigModal` routing for unsized rings (Owner Decision 5).
  - Mobile touch target compliance ($\ge 44\times44\text{px}$) across stepper buttons, wishlist remove buttons, card actions, and Clear All buttons, plus mobile safe-area drawer padding (Owner Decision 6).
- **Verification Outcomes**:
  - Full Playwright regression: 404 tests executed, 386 passed, 18 intentional responsive viewport skips, 0 failed (duration: 9.3m).
  - Targeted verification: 50/50 tests passing in `tests/wishlist-ui.spec.ts` across Chromium and Mobile Chrome (100% pass rate).
  - Code hygiene: 0 TypeScript errors (`npm run typecheck`), 0 ESLint errors/warnings (`npm run lint`), production build clean (`npm run build`).
  - Production diagnostic isolation: 0 occurrences of `__CARATCRAFT_CART__` or `__CARATCRAFT_WISHLIST__` across all 26 JavaScript bundles in `build/`.
- **Governance Boundaries**: Strictly local implementation. Zero remote push to GitHub. Zero deployment to Cloudflare Workers. No production activation, live checkout, real payment gateway, or external CRM integrations.
- **Next Planned Phase**:
  - **Phase 6.5.7 — Storefront Commerce E2E Verification**
  - **Status**: **PLANNED — NOT STARTED — OWNER APPROVAL REQUIRED**.

### 8.5 Demo Readiness, Stabilisation & Public Deployment Checkpoint (29 November 2026)
- **Primary Continuation Handover**: See `docs/CARATCRAFT_CURRENT_STATUS.md` for the authoritative single-file project handover for future ChatGPT and GAIS sessions.
- **Branch & Published Baseline**: Repository `jawedimtiaz/caratcraft`, branch `phase-6.5.6-audit`, last published commit `c60d2b8f0187e87d0d5a3da938688e13fea27069`.
- **Updated Project Priority**: CaratCraft is formally prioritised as a **working, visually polished jewellery e-commerce demonstration** for prospective showroom clients rather than a production-ready commercial platform. Minor, non-blocking internal showcase test issues are deferred in favour of visible customer experience and demonstration reliability.
- **Stabilisation Completed (Uncommitted Workspace Changes)**:
  - Resolved header wishlist SSR hydration mismatch (`isWishlistHydrated` guard in `app/components/navigation/global-header.tsx`).
  - Resolved **DEF-01** (cross-platform `npx.cmd`/`npx` Playwright `webServer` command in `playwright.config.ts`) and **DEF-02** (chained `react-router build` under `CARATCRAFT_TEST_BUILD="true"` plus deterministic `waitForFunction` sync in `tests/wishlist-state.spec.ts` Tests 2, 7, 10), superseding the Windows-only `webServer` note in Section 8.2.
  - Resolved **DEF-03** (replaced missing `/images/products/rings/noor-1.webp` in `tests/wishlist-ui.spec.ts` Tests 21–22 with canonical synthetic primary image) and **DEF-04** (added deterministic `header-wishlist-badge` sync in `tests/wishlist-ui.spec.ts` Test 23).
- **Latest Reported Verification Evidence (29 Nov 2026 GAIS Linux Run — Not Re-Executed During Doc Checkpoint)**:
  - Full Playwright Suite: **404 total — 385 passed, 18 intentional responsive skips, 1 failed** (9.9m). All 9 storefront spec files passed 100%; the sole failure is `tests/design-system.spec.ts` Test 7 on `mobile-chrome` (non-blocking internal showcase focus-trap assertion).
  - Quality gates: `npm run typecheck` (0 errors), `npm run lint` (0 errors/warnings), `npm run build` (182 client / 172 SSR modules; 0 occurrences of `__CARATCRAFT_WISHLIST__` or `__CARATCRAFT_CART__` in production `.js`).
- **Public Demo Deployment Status**:
  - Target URL `https://lab.jawed.co.in/jawedjewellers` is **NOT DEPLOYED**.
  - Four verified blockers require owner action/decisions: (1) no Cloudflare authentication in GAIS, (2) live conflict with existing `Jawed Imtiaz | IT Support & Workplace Technology` site on `lab.jawed.co.in` (including strict CSP), (3) `/jawedjewellers` subpath routing not yet configured, and (4) internal POC panel and `Business Hub ->` header link still visible on the storefront.
  - Owner decision pending between **Option A** (requested `/jawedjewellers` subpath via independent Cloudflare Worker route) and **Option B** (dedicated demo subdomain).
- **Historical Roadmap Note**: Section 5 above preserves the original 12-phase roadmap table verbatim (which historically numbered both Business Hub Development and Data & Auth Integration as "Phase 7"); sequencing remains governed by owner approval and `docs/CARATCRAFT_CURRENT_STATUS.md`.


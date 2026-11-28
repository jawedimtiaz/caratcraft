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
| **Phase 6** | **Storefront Development** | React Router routes for Homepage, PLP with faceted filters, PDP with dynamic pricing, Wishlist, Bag Drawer, and Appointment Booking (P6.1 Global Navigation, P6.2 Luxury Homepage, P6.3 Product Listing Page, P6.4 Product Detail Page complete & accepted; P6.5.1 Architecture & Requirements accepted; P6.5.2 Wishlist State & Storage Architecture complete & accepted [docs checkpoint: `635e1214f0037fd76f58e3932106838a2dc21d55`]; P6.5.3 Wishlist UI & Interactions complete & accepted [commit `f0f78d3b7362512ac82471639da689419629213b`]; P6.5.4 Shopping Bag State & Persistence complete & accepted [commit `bb0c75f6b4952424ccebae17722a25424981983c`]; P6.5.5 Mini-Cart Drawer & Bag Page next). | **In Progress** |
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
The following two technical observations from the Phase 6.5.4 post-implementation read-only verification are formally recorded as non-blocking follow-up actions for future implementation phases:
1. **Follow-Up 1 — Canonical Ring-Size Validation**:
   The current `addToCart` implementation in `app/context/cart-context.tsx` checks ring requirement via payload `product.isRing` or category name inference (`category === "rings" || category === "solitaires"`). In Phase 6.5.5/6.5.6 when integrating UI triggers, this should be refined to resolve canonical `ProductDetail.isRing` upfront from `getProductDetailBySlug(product.slug)` before applying fallback inference.
2. **Follow-Up 2 — Diagnostic Global Gating**:
   `window.__CARATCRAFT_CART__` is currently exposed on client renders to facilitate headless Playwright end-to-end testing in the absence of user-facing UI controls. Before production hardening, this diagnostic global should be removed or gated behind `import.meta.env.DEV || window.__PLAYWRIGHT_TEST__`, with future end-to-end tests transitioning to visible user-facing DOM controls once Phase 6.5.5 and 6.5.6 UI components are introduced.

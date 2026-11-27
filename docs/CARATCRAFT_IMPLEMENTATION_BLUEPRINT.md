# CaratCraft — Master Implementation Blueprint
## Independent Jewellery Demonstration Platform for Jawed Jewellers
### Owner: Jawed Web Studio | Target Repository: jawedimtiaz/caratcraft

This master blueprint establishes the end-to-end technical, architectural, and operational execution plan for **CaratCraft**. It synthesizes research findings from Phase 2 with the rigorous requirements, customer journeys, UI state machines, and pricing algorithms defined in Phase 3.

---

## 1. System Vision & Demonstration Core

**CaratCraft** demonstrates a dual-surface jewellery enterprise platform:
1. **Public Luxury Storefront (`Jawed Jewellers`)**: An omnichannel, high-trust retail consumer experience featuring multi-level category navigation, faceted filtering across 21 parameters, multi-axis variant customization (metal karat, tone, diamond clarity, ring size), transparent mathematical price breakups, simulated pincode delivery estimation, and VIP appointment booking.
2. **Business Hub Operations (`Back-Office`)**: An executive command centre providing showroom owners, general managers, and sales consultants with live KPI metrics, full catalogue CRUD, interactive lead management (Kanban pipeline), follow-up tracking timelines, appointment scheduling calendars, and simulated order management.

---

## 2. Global Route Map (React Router v7)

```
app/
├── routes/
│   ├── _storefront.tsx                   # Public Storefront Layout (Header, Mega-Menu, Cart Drawer, Footer)
│   │   ├── _index.tsx                    # Homepage (Hero Carousel, Assurance, Curated Collections)
│   │   ├── categories.$slug.tsx          # Faceted Product Listing Page (PLP)
│   │   ├── products.$slug.tsx            # Interactive Product Detail Page (PDP)
│   │   ├── stores.tsx                    # Showroom Locator & Appointment Booking
│   │   ├── wishlist.tsx                  # Saved Items Board
│   │   ├── cart.tsx                      # Shopping Bag & Summary
│   │   ├── checkout.tsx                  # Simulated Demo Checkout Wizard
│   │   ├── checkout.success.tsx          # Demo Order Confirmation & Tracking
│   │   ├── about.tsx                     # Jawed Jewellers Heritage Story
│   │   └── gold-rate.tsx                 # Benchmark Gold & Silver Rate Calculator
│   │
│   └── _admin.tsx                        # Business Hub Staff Layout (Sidebar, Role Switcher, Top Bar)
│       ├── admin.dashboard.tsx           # Executive KPI Dashboard & Visualizations
│       ├── admin.leads.tsx               # Lead Management Kanban Board & Table
│       ├── admin.appointments.tsx        # Showroom Visit & Video Consultation Calendar
│       ├── admin.products.tsx            # Jewellery Catalogue Management (CRUD)
│       ├── admin.collections.tsx         # Category & Collection Administration
│       ├── admin.customers.tsx           # Fictional Client Profiles & 360-Timeline
│       ├── admin.orders.tsx              # Simulated Demo Orders & Status Transitions
│       └── admin.settings.tsx            # Showroom Branches, Staff Roster & Demo Reset
```

---

## 3. Core Component Library Architecture

```
app/components/
├── common/
│   ├── Button.tsx                        # Luxury button (Primary Gold, Secondary Outline, Ghost)
│   ├── Badge.tsx                         # Status & social proof chips (Bestseller, Trending, 4.9★)
│   ├── Modal.tsx                         # Accessible focus-trapped dialog with overlay
│   ├── Drawer.tsx                        # Slide-over panel (Cart Drawer, Filter Sheet)
│   └── Toast.tsx                         # Temporary feedback alerts
│
├── storefront/
│   ├── Header.tsx                        # Luxury navigation header with utilities
│   ├── MegaMenu.tsx                      # 4-column desktop mega-menu
│   ├── MobileNav.tsx                     # Slide-out accordion navigation drawer
│   ├── ProductCard.tsx                   # Catalogue card with hover zoom and quick CTAs
│   ├── FacetedFilters.tsx                # 21-facet sidebar filter accordion
│   ├── SortDropdown.tsx                  # Sort criteria selector (desktop & mobile sheet)
│   ├── ProductGallery.tsx                # PDP thumbnail rail, skin tone & finish slides
│   ├── VariantSelector.tsx               # Metal karat, tone, diamond grade, and size pills
│   ├── PriceBreakupModal.tsx             # Transparent mathematical calculation explainer
│   ├── PincodeChecker.tsx                # Simulated Indian postal code delivery estimator
│   └── AppointmentModal.tsx              # VIP showroom booking wizard
│
└── admin/
    ├── KpiCard.tsx                       # Dashboard metric card with trend indicators
    ├── LeadKanban.tsx                    # Drag-and-drop lead stage pipeline
    ├── LeadCard.tsx                      # Kanban item card with customer details
    ├── ActivityTimeline.tsx              # Vertical audit log of consultant follow-up notes
    ├── AppointmentCalendar.tsx           # Interactive day/week/month schedule
    └── ProductFormModal.tsx              # Catalogue item creation wizard
```

---

## 4. State Management & Data Flow Architecture

```
                                    +----------------------------------+
                                    |     React Router v7 Loaders      |
                                    | (Edge SSR Data Fetching via API) |
                                    +----------------------------------+
                                                     │
                                                     ▼
+---------------------------------------------------------------------------------------------------+
| CLIENT CONTEXT LAYER                                                                              |
|                                                                                                   |
|  [CartContext]               [WishlistContext]            [PricingContext]        [AuthContext]   |
|  - Line Items                - Saved Product IDs          - Benchmark Rates       - Demo Role     |
|  - Quantities                - LocalStorage Sync          - Dynamic Recalculator  - Staff Profile |
|  - Promo Discounts           - Badge Count                - Tax & Making Charges  - Role Switcher |
+---------------------------------------------------------------------------------------------------+
                                                     │
                                                     ▼
+---------------------------------------------------------------------------------------------------+
| REACT PRESENTATIONAL & INTERACTIVE VIEWS                                                          |
| (Responsive Tailwind UI, Accessible Radix/Headless Primitives, Framer Motion Transitions)         |
+---------------------------------------------------------------------------------------------------+
```

---

## 5. Execution Phasing Roadmap (Phases 4 through 12)

| Phase | Phase Title | Execution Scope & Key Deliverables | Preconditions |
|---|---|---|---|
| **Phase 4** | **Design System & Prototype** | Configure Tailwind CSS luxury tokens (gold, emerald, velvet accents, serif typography). Build reusable component library (Buttons, Cards, Modals, Inputs). Interactive prototype. | Phase 3 Blueprint Approved |
| **Phase 5** | **Storefront Development** | Implement React Router v7 routes: Homepage, Mega-Menu, Faceted PLP, Interactive PDP, Wishlist, Bag Drawer, and Pincode Checker. | Phase 4 Components Ready |
| **Phase 6** | **Business Hub Development** | Implement Back-Office routes: Executive Dashboard, Lead Kanban Board, Appointment Calendar, Catalogue Manager, and Demo Order Log. | Phase 5 Storefront Complete |
| **Phase 7** | **Data & Auth Integration** | Provision Supabase PostgreSQL schema, PostgREST API client, seed database with synthetic datasets, configure RLS security policies. | Phase 6 Hub UI Complete |
| **Phase 8** | **Commerce Workflows** | Wire simulated checkout, promo codes, pincode lookup database, lead dispatching, and One-Click Demo Data Reset utility. | Phase 7 DB Connected |
| **Phase 9** | **QA, Security & Audit** | Execute Playwright E2E suites for all 9 journeys, audit WCAG 2.1 AA accessibility, conduct mobile responsiveness verification. | Phase 8 Workflows Active |
| **Phase 10**| **Cloudflare Demo Deploy** | Configure `wrangler.jsonc`, deploy to Cloudflare Workers staging URL, verify edge caching, non-production safeguards, and rollback test. | Phase 9 Tests Passing |
| **Phase 11**| **Client Presentation Kit**| Author demonstration scripts, client presentation walkthrough guide, recorded feature demos, and client feedback capture form. | Phase 10 Staging Live |
| **Phase 12**| **Production Discovery** | Author enterprise customization playbook, ERP/billing integration blueprint (Tally/SAP), and live payment gateway migration guide. | Client Demonstration Complete |

---

## 6. Strict Governance & Demo Boundaries

1. **Brand Exclusivity**: All demonstration content represents **Jawed Jewellers**. Proprietary CaratLane photography, branding marks, and source code are strictly forbidden.
2. **Zero Paid Services**: No paid APIs, live SMS gateways, or billable cloud resources will be activated during the demonstration phases.
3. **Synthetic PII Only**: All customer records, phone numbers (`+91 98765 00000`), and addresses are fictional demo fixtures.
4. **Isolated Demo Reset**: The demonstration data reset utility remains strictly quarantined to demo mode and is automatically omitted from future production builds.

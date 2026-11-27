# CaratCraft — Functional Specification & Clean-Room Architecture
## Brand Identity: Jawed Jewellers | Owner: Jawed Web Studio

This functional specification translates REA-assisted observations of modern jewellery e-commerce benchmarks into an independent, clean-room implementation for **CaratCraft**. All demonstration branding, products, showrooms, prices, and customer records operate strictly under the fictional identity of **Jawed Jewellers**.

---

## 1. Feature Comparison & Architecture Matrix

| Reference Feature | Observed Reference Behaviour | Proposed CaratCraft Implementation (Jawed Jewellers) | Complexity | Dependencies | Acceptance Criteria |
|---|---|---|---|---|---|
| **Header & Mega-Menu** | Multi-level category hierarchy (Rings, Earrings, Necklaces, Bracelets, Solitaires, Men's) with 4-column mega-menus on hover. | Accessible Tailwind + Headless UI Mega-Menu with 4 distinct columns (By Style, By Metal, By Occasion, Bestsellers). Keyboard navigable. | Medium | React Router v7, Tailwind CSS | 1. Opens on hover/focus; closes on `Escape` or outside click.<br>2. Full category routing without full-page refresh.<br>3. Responsive collapse into mobile accordion drawer. |
| **Pincode Delivery Estimator** | Global header selector and PDP module accepting 6-digit Indian PIN codes; calculates delivery timelines and store pickup. | Client-side Indian Pincode Estimator with built-in database of major Indian metro & tier-2 postal codes; calculates simulated delivery date. | Low | Local Pincode JSON / Mock Store | 1. Accepts valid 6-digit PIN codes (e.g. 110001, 400001, 700001, 800001).<br>2. Displays estimated arrival (e.g. "Delivered by Tuesday, Dec 2").<br>3. Handles invalid PIN format with inline error. |
| **Faceted Filter Sidebar (PLP)** | 21 filter facets (Price, Metal, Karat, Weight, Ring Size, Occasion, etc.) with dynamic design counters. | URL-synced multi-facet filter engine with URL search parameter state management (`?price=...&metal=...&size=...`). | High | React Router `useSearchParams`, Supabase query builder | 1. URL search params update synchronously when facets are toggled.<br>2. Active filter chips display at top with individual remove and "Clear All".<br>3. Filter counts reflect matching demonstration catalogue items. |
| **Catalogue Sorting** | 6 sort criteria: Featured, Latest, Discount, Price Low-High, Price High-Low, Customer Rating. | Sort dropdown on desktop; bottom-sheet modal on mobile triggering client/server-side query ordering. | Low | React State / SQL `ORDER BY` | 1. Instant reordering of product grid upon selection.<br>2. Persists sort selection across pagination/infinite scroll batches. |
| **Product Card Structure** | Badges (Trending/Bestseller), title, dual pricing (discounted + strikethrough MRP), metal/purity label, wishlist heart, and quick bag CTA. | Luxury product card component with hover zoom, social proof badge, transparent purity subtitle (`18 KT • VVS-EF`), and instant bag drawer trigger. | Medium | Tailwind CSS, Cart Context | 1. Displays crisp product photography and formatted Indian Rupee (`₹`) pricing.<br>2. Wishlist toggle state persists in localStorage.<br>3. "Add to Bag" immediately updates cart counter. |
| **Multi-Axis Variant Selector (PDP)** | Interactive button selectors for Gold Purity (14K/18K), Tone (Yellow/Rose/White), Diamond Quality (SI to VVS), and Ring Size. | Dynamic PDP variant matrix with instant reactive price recalculation using Jawed Jewellers transparent formula. | High | Jewellery Pricing Engine, React State | 1. Switching Karat (14K vs 18K vs 22K) or Diamond clarity updates price instantly.<br>2. Disables combinations flagged as unavailable in demo catalog.<br>3. Ring size selector provides interactive "Find My Size" guide. |
| **Transparent Price Breakup** | Popover / modal displaying itemized formula: Gold Value + Diamond Value + Making Charges + 3% GST. | Interactive Price Breakup Modal showing live breakdown: Net Gold Weight $\times$ Rate + Diamond Carat + Making Charges + GST. | Medium | Pricing utility module | 1. Formula totals match the advertised selling price.<br>2. Explains making charge calculation transparently to customer. |
| **Showroom Appointment Booking** | Store locator search by city/PIN with showroom details; appointment booking modal with date/time picker. | Jawed Jewellers Store Experience: Showroom locator (Flagship Showroom & City Branches) + VIP Appointment Booking modal. | Medium | Appointment API, Supabase `appointments` table | 1. Shopper selects showroom branch, preferred consultation type (In-Store vs Video Call), date, and slot.<br>2. Booking instantly creates record in Business Hub lead pipeline (`/admin/appointments`). |
| **Lead / Video Consultation** | "See it live on video call" CTA on PDP and catalogue cards. | VIP Jewellery Consultation Request form triggering lead generation in the Business Hub. | Low | Lead API, Supabase `leads` table | 1. Captures customer name, phone, preferred time, and jewellery interest.<br>2. Dispatches demonstration notification to sales staff dashboard. |
| **Persistent Cart & Wishlist** | Cart drawer with line item editing, quantity increment/decrement, gift message option, and order summary. | LocalStorage + Cookie persisted Shopping Cart Drawer with simulated discount codes, gift wrapping toggle, and order summary. | Medium | React Context / LocalStorage | 1. Badge counters update immediately.<br>2. Line items can be added, updated in quantity, or removed.<br>3. Demo coupon simulation (e.g. `JAWED50` for 50% off making charges). |
| **Simulated Demo Checkout** | Multi-step address, delivery selection, and mock payment gateway. | Clean demonstration checkout flow validating synthetic shipping address and simulating order placement without real financial processing. | Medium | Checkout State Machine | 1. Enforces synthetic address validation.<br>2. Displays mock payment options (Demo UPI, Demo Card, Net Banking).<br>3. Generates mock Order Confirmation with tracking ID. |
| **Mobile Floating Action Bar** | Sticky bottom `Sort` and `Filter (N)` bar on mobile viewports. | Responsive mobile bottom navigation bar with bottom sheet drawers for sorting and faceted filtering. | Medium | Tailwind CSS, Touch Drawer | 1. Fixed to bottom on `< 768px` viewports.<br>2. Displays active filter badge count.<br>3. Smooth slide-up bottom sheet interaction. |
| **Business Hub Executive Dashboard** | Proprietary back-office ERP/CRM (inferred from customer touchpoints). | Unified Back-Office Dashboard for Jawed Jewellers showroom managers and sales consultants. | High | Supabase PostgREST, Recharts | 1. Displays live metrics: Total Enquiries, Pending Appointments, Simulated Revenue, Lead Conversion.<br>2. Interactive charts for sales pipelines and trending categories. |
| **Business Hub Catalogue Manager**| Proprietary inventory database. | Full CRUD administration for jewellery catalogue: products, metal variants, diamond specifications, pricing, and active status. | High | Supabase RLS, Form Validation | 1. Table with search, category filtering, and stock status toggles.<br>2. Modal form to create or edit jewellery items with image preview. |
| **Business Hub Lead Kanban** | Proprietary sales distribution system. | Visual Kanban Board and Table view managing customer leads across stages (New, Contacted, Appointment Booked, Lost, Converted). | High | Drag-and-drop / State machine | 1. Drag-and-drop or select-to-move leads between pipeline columns.<br>2. Log salesperson follow-up notes and timestamps. |
| **Demo Data Control** | Not applicable (production target). | One-Click Demo Reset utility in Business Hub allowing demonstration lead to restore clean baseline state anytime. | Low | Seed SQL / Reset Endpoint | 1. Clears created demo orders and reset sample leads to default.<br>2. Safe execution restricted to demo environment. |

---

## 2. Storefront Specifications (Jawed Jewellers Consumer Journey)

### 2.1 Route Architecture (React Router v7)
- `/`: Luxury Homepage (Hero, Assurance, Collections, Featured Products, Services).
- `/categories/:slug`: Faceted Product Listing Page (PLP).
- `/products/:slug`: Interactive Product Detail Page (PDP).
- `/stores`: Jawed Jewellers Showroom Locator & Appointment Booking.
- `/cart`: Shopping Bag & Order Summary.
- `/checkout`: Demonstration Safe Checkout & Shipping Input.
- `/checkout/success`: Order Confirmation & Demonstration Tracking.
- `/wishlist`: Saved Items Board.
- `/about`: Jawed Jewellers Heritage & Craftsmanship Story.
- `/gold-rate`: Daily Demonstration Gold & Silver Rate Calculator.

### 2.2 Client-Side Jewellery Pricing Engine Formula
To ensure realistic, transparent luxury jewellery pricing for Jawed Jewellers:

$$\text{Final Selling Price} = (\text{Net Gold Weight} \times \text{Applicable Karat Rate}) + \text{Diamond Carat Value} + \text{Making Charges} + \text{GST (3\%)}$$

Where:
- **24KT Gold Rate**: Configurable showroom base rate (default: ₹7,800/gram).
- **22KT Gold Rate**: $24\text{KT Rate} \times \frac{22}{24} \approx ₹7,150/\text{gram}$.
- **18KT Gold Rate**: $24\text{KT Rate} \times \frac{18}{24} \approx ₹5,850/\text{gram}$.
- **14KT Gold Rate**: $24\text{KT Rate} \times \frac{14}{24} \approx ₹4,550/\text{gram}$.
- **Diamond Rates**:
  - `SI-IJ`: Commercial quality (₹45,000 / carat).
  - `SI-GH`: Fine quality (₹55,000 / carat).
  - `VS-FG`: High quality (₹75,000 / carat).
  - `VVS-EF`: Premium luxury quality (₹1,05,000 / carat).
- **Making Charges**: Standard percentage between 10% and 18% of metal value, subject to active demo promotional discounts (e.g. "Flat 50% Off on Making Charges").
- **GST**: Statutory 3% applied on total gross value.

---

## 3. Business Hub Specifications (Showroom Operations)

### 3.1 Route Architecture
- `/admin`: Executive KPI Dashboard.
- `/admin/leads`: Customer Enquiries & Lead Pipeline (Kanban / Table view).
- `/admin/appointments`: Showroom Visits & Video Consultation Calendar.
- `/admin/products`: Jewellery Catalogue Administration (CRUD).
- `/admin/orders`: Simulated Customer Order Inspection & Status Transitions.
- `/admin/settings`: Demo Configuration & One-Click Data Reset.

### 3.2 Lead Pipeline Stages
Every customer action on the storefront (e.g. "Check Delivery", "Book Appointment", "Join Video Call", "Enquire Now") creates a lead in the Business Hub:
1. **New Enquiry**: Lead generated from storefront with timestamp, customer name, phone, and source product.
2. **Contacted / In Discussion**: Salesperson has initiated WhatsApp/call outreach.
3. **Appointment Scheduled**: Date, time slot, and branch assigned.
4. **Converted**: Customer completed a demo purchase or showroom visit.
5. **Archived / Lost**: Customer enquiry concluded.

---

## 4. Security, Demo Boundaries & Ethical Standards

1. **Synthetic Data Only**: All product titles, descriptions, customer profiles, phone numbers (`+91 98765 00000`), and addresses are fictional demonstration data.
2. **Zero Production Payment Processing**: Payment steps present a simulated checkout modal with test payment toggles; no real merchant keys or bank networks are connected.
3. **Zero Proprietary Asset Plagiarism**: All branding represents **Jawed Jewellers**. Photography uses royalty-free or synthetic demonstration assets; no CaratLane images, logos, or stylesheets are incorporated.
4. **Accessible WCAG 2.1 AA Compliance**: All forms, modals, accordions, and buttons maintain proper ARIA attributes, semantic headings, and high contrast ratios.

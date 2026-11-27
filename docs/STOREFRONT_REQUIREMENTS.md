# CaratCraft — Storefront Functional Requirements
## Demonstration Showroom Identity: Jawed Jewellers | Owner: Jawed Web Studio

This document defines the functional requirements, user stories, and acceptance criteria for all 16 core modules of the public **Jawed Jewellers** storefront.

---

## Module Index

1. [Homepage & Promotional Collections](#sf-01-homepage--promotional-collections)
2. [Header, Navigation & Category Mega-Menu](#sf-02-header-navigation--category-mega-menu)
3. [Product Catalogue (PLP)](#sf-03-product-catalogue-plp)
4. [Search, Faceted Filters & Sorting](#sf-04-search-faceted-filters--sorting)
5. [Product Cards](#sf-05-product-cards)
6. [Product Detail Page (PDP)](#sf-06-product-detail-page-pdp)
7. [Product Image Gallery & Media Rails](#sf-07-product-image-gallery--media-rails)
8. [Multi-Axis Product Variants (Metal, Karat, Purity, Tone & Size)](#sf-08-multi-axis-product-variants)
9. [Diamond & Gemstone Specifications](#sf-09-diamond--gemstone-specifications)
10. [Jewellery Pricing Display & Transparency Breakup](#sf-10-jewellery-pricing-display--transparency-breakup)
11. [Wishlist Board](#sf-11-wishlist-board)
12. [Shopping Bag & Cart Drawer](#sf-12-shopping-bag--cart-drawer)
13. [Delivery Pincode Checker (Simulated)](#sf-13-delivery-pincode-checker-simulated)
14. [Customer Enquiry Forms](#sf-14-customer-enquiry-forms)
15. [Appointment Booking & Showroom Consultation](#sf-15-appointment-booking--showroom-consultation)
16. [Showroom Locator & Branch Discovery](#sf-16-showroom-locator--branch-discovery)

---

### SF-01: Homepage & Promotional Collections
- **User Story**: As a luxury jewellery shopper, I want to view high-impact promotional campaigns, assurance commitments, and curated collections on the homepage so that I feel confident in the heritage and craftsmanship of Jawed Jewellers.
- **Business Objective**: Maximize initial visitor engagement, reduce bounce rates, and establish brand legitimacy through BIS Hallmark certification and customer trust anchors.
- **Preconditions**: User visits root URL `/`.
- **Main Flow**:
  1. System displays sticky luxury header with logo, search, pincode selector, and utilities.
  2. Hero carousel renders high-definition banners with auto-rotation (every 5 seconds) and pause-on-hover.
  3. Brand Assurance bar displays: `15-Day Inspection Return`, `1-Year Warranty`, `BIS 916 Hallmark Certified`, `Handcrafted Heritage`.
  4. Circular category row allows instant 1-tap navigation to core categories (*Rings, Earrings, Necklaces, Solitaires, Mangalsutras*).
  5. Thematic collection grid showcases curated lines (*Rani Sahiba Bridal, Noor Everyday Diamonds, Virasat Kundan, Falak Contemporary*).
  6. Customer testimonial cards display verified buyer stories with star ratings.
  7. Luxury footer provides customer service links, gold buying guides, and contact channels.
- **Alternative Flows**: User pauses or navigates carousel using slide indicators or arrow buttons.
- **Validation Rules**: Banners must adapt responsively without image distortion or CLS (Cumulative Layout Shift).
- **Error Handling**: Graceful fallback to static hero image if carousel script fails to initialize.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Hero carousel loads within 1.5 seconds on desktop and mobile.
  2. Clicking any collection card filters the catalogue to that collection slug.
  3. Assurance badges are clearly visible above the fold on 1280x720 viewports.
- **Dependencies**: React Router SSR loader, Tailwind CSS carousel component.
- **Demo vs Production**: Demo features curated static promotional images and synthetic buyer reviews; production will integrate CMS-driven banner scheduling.

---

### SF-02: Header, Navigation & Category Mega-Menu
- **User Story**: As a shopper, I want to explore a well-structured multi-level menu organized by jewellery type, metal, occasion, and style so that I can quickly navigate to my desired piece.
- **Business Objective**: Provide frictionless discovery modeled after premium e-commerce standards with zero cognitive overhead.
- **Preconditions**: Storefront loaded on desktop or mobile.
- **Main Flow (Desktop)**:
  1. User hovers over or focuses on a category item (e.g. `Rings`).
  2. A 4-column mega-menu appears smoothly with categorized sub-links:
     - *Column 1 (By Style)*: Solitaire, Bands, Cocktail, Halo, Vintage, Eternity.
     - *Column 2 (By Metal & Karat)*: 14KT Gold, 18KT Gold, 22KT Gold, Rose Gold, Platinum.
     - *Column 3 (By Occasion & Recipient)*: Daily Wear, Engagement, Wedding, Gifts for Her, Gifts for Men.
     - *Column 4 (Curated & Bestsellers)*: Featured banner highlighting the latest collection.
  3. User clicks any sub-link, routing instantly to `/categories/:slug?style=...` via client-side routing.
- **Alternative Flow (Mobile)**:
  1. User taps hamburger icon.
  2. Slide-over navigation drawer renders categories with collapsible accordion disclosures.
- **Validation Rules**: Only one mega-menu active at a time; closes on `Escape` key or click outside.
- **Error Handling**: Missing sub-category route falls back to parent category landing page.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Mega-menu opens with `< 100ms` perceived delay.
  2. Fully accessible via keyboard (`Tab`, `ArrowDown`, `ArrowUp`, `Escape`).
  3. Mobile drawer provides full touch gesture support and smooth slide animation.
- **Dependencies**: Tailwind CSS, Headless UI / Radix primitive menu.
- **Demo vs Production**: Same behaviour; future production will support dynamic menu personalization based on browsing history.

---

### SF-03: Product Catalogue (PLP)
- **User Story**: As a shopper, I want to browse a grid of jewellery designs within a selected category, viewing clear photos, purity labels, and prices so that I can evaluate multiple options.
- **Business Objective**: Enable rapid visual evaluation and sustained catalog engagement.
- **Preconditions**: User navigates to `/categories/:slug`.
- **Main Flow**:
  1. System renders category header showing Category Title, Breadcrumbs, and Total Designs Count (e.g. `Rings (124 Designs)`).
  2. Left sidebar renders 21 faceted filter groups; main area renders responsive product grid (3-column desktop, 2-column mobile).
  3. Initial batch of 12 products loads with high-resolution photography, badges, and dual pricing.
  4. Progressive infinite scroll or "Load More" button loads subsequent product batches seamlessly.
- **Alternative Flows**:
  - Filter criteria yield zero matches -> System displays clean "No products match your criteria" empty state with a "Reset Filters" CTA.
- **Validation Rules**: Slugs must be validated against known category identifiers.
- **Error Handling**: Invalid category slug redirects to `/categories` index with toast notification.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Breadcrumbs accurately reflect hierarchy: `Home > Jewellery > Rings`.
  2. Scroll position is maintained when returning from a PDP.
  3. Mobile grid displays exactly 2 columns with touch-optimized card spacing.
- **Dependencies**: React Router loader, Supabase PostgREST query pagination.
- **Demo vs Production**: Demo queries synthetic seed catalogue; production will connect live inventory.

---

### SF-04: Search, Faceted Filters & Sorting
- **User Story**: As a shopper, I want to search by keyword and apply granular filters (price range, gold purity, diamond grade, ring size) and sorting rules so that I find exactly what fits my taste and budget.
- **Business Objective**: Reduce time-to-discovery and increase conversion by supporting high-intent faceted filtering.
- **Preconditions**: User is on PLP or activates the global search bar.
- **Main Flow (Search)**:
  1. User types in search box (e.g. "Solitaire"); system debounces input (300ms) and displays autocomplete suggestions.
  2. User hits `Enter` or clicks a suggestion, routing to `/categories/all?q=solitaire`.
- **Main Flow (Faceted Filtering)**:
  1. User checks filter facets:
     - *Price*: e.g. `₹25,000 - ₹50,000`.
     - *Metal Karat*: `18KT`.
     - *Metal Tone*: `Yellow Gold`, `Rose Gold`.
     - *Diamond Clarity*: `VVS-EF`.
     - *Ring Size*: `Size 14`.
  2. System updates URL query parameters synchronously (`?price=25000-50000&karat=18k&tone=yellow,rose&clarity=vvs-ef&size=14`).
  3. Filter chips render at top of grid with individual dismiss buttons and a "Clear All" action.
  4. Grid updates smoothly with matching items.
- **Main Flow (Sorting)**:
  1. User selects from Sort Dropdown (Desktop) or Bottom Sheet (Mobile):
     - `Featured` (Default)
     - `Price: Low to High`
     - `Price: High to Low`
     - `New Arrivals`
     - `Customer Rating`
     - `Highest Discount`
  2. Grid reorders immediately.
- **Validation Rules**: Multiple facet selections within the same group evaluate as `OR`; selections across different groups evaluate as `AND`.
- **Error Handling**: Malformed search query sanitizes inputs against XSS and returns standard zero-state.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. All filter changes reflect in the browser URL without full-page reloads.
  2. Back/Forward browser navigation accurately restores filter selections.
  3. Active filter chips display badge counters.
- **Dependencies**: URL state synchronization (`useSearchParams`), client-side filter engine.
- **Demo vs Production**: Demo executes fast client-side/PostgREST filtering; production may use Algolia/Meilisearch.

---

### SF-05: Product Cards
- **User Story**: As a shopper, I want informative product cards that show design badges, dual pricing, metal purity, and quick action buttons so that I can interact without leaving the catalogue.
- **Business Objective**: Drive micro-conversions (wishlisting, quick bag addition, and live consultation interest).
- **Preconditions**: Product items rendered on PLP or homepage.
- **Main Flow**:
  1. Product card displays:
     - *Badges*: `Bestseller`, `Trending 1.2k views`, `4.9 ★`.
     - *Photography*: Primary image with subtle scale transition on hover.
     - *Wishlist Icon*: Heart button toggling saved state.
     - *Title*: e.g. "Noor Ethereal Diamond Band".
     - *Purity Subtitle*: `18 KT Yellow • VVS-EF Diamond`.
     - *Pricing*: Current Selling Price (e.g. `₹48,500`) alongside strikethrough MRP (`₹52,000`).
     - *Promotional Tag*: `Flat 50% Off on Making Charges`.
     - *Quick CTAs*: `Add to Bag` button and `Consult Live` icon.
  2. Clicking card body navigates to the PDP `/products/:slug`.
  3. Clicking `Add to Bag` adds default variant and opens cart drawer.
- **Alternative Flows**: Clicking wishlist heart toggles saved state and displays feedback toast.
- **Validation Rules**: Cards must maintain uniform aspect ratio (1:1 image box) regardless of title length.
- **Error Handling**: Broken image URLs fall back to an elegant Jawed Jewellers branded placeholder.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Wishlist state reflects accurately across all cards.
  2. Add-to-bag triggers cart badge update within `< 50ms`.
  3. Fully responsive layout with minimum touch target size of 44x44px.
- **Dependencies**: CartContext, WishlistContext.
- **Demo vs Production**: Identical behaviour.

---

### SF-06: Product Detail Page (PDP)
- **User Story**: As a luxury shopper, I want an exhaustive product detail view with multi-angle imagery, customizable specifications, transparent price breakdown, delivery estimates, and appointment options so that I have all information to make a purchase decision.
- **Business Objective**: Provide high-touch luxury presentation that overcomes purchase hesitation for high-ticket jewellery.
- **Preconditions**: User navigates to `/products/:slug`.
- **Main Flow**:
  1. System loads PDP with structured layout: Image Gallery on left, Product Information & Configuration on right.
  2. Product header displays title, SKU (`JJ-RNG-042`), rating (`4.9 ★ from 38 reviews`), and social proof tag ("18 customers bought this week").
  3. Real-time price display indicates selling price, strikethrough original price, and "MRP Inclusive of all taxes".
  4. Assurance icons render: `BIS Hallmark 916 Guaranteed`, `15 Days Inspection Return`, `Lifetime Exchange & Buyback`.
  5. Customization controls allow shopper to toggle:
     - Gold Karat & Tone: `14KT Yellow`, `18KT Yellow`, `18KT Rose`, `18KT White`.
     - Diamond Quality: `SI-IJ`, `SI-GH`, `VS-FG`, `VVS-EF`.
     - Ring Size: `Size 8` to `Size 24` with "Find My Size" modal.
  6. Price dynamically recalculates upon variant selection using the Jawed Jewellers transparent formula.
  7. Delivery module prompts for pincode input to estimate simulated dispatch dates.
  8. Action buttons provide: `Add to Bag`, `Book Showroom Appointment`, and `Request Video Consultation`.
  9. Below fold: Comprehensive Technical Specifications Table, Price Breakup Explainer, Craftsmanship Story, and Customer Reviews.
- **Alternative Flows**:
  - Out of stock variant selected -> System disables `Add to Bag` and offers `Request Custom Crafting` enquiry button.
- **Validation Rules**: Selected variant must correspond to valid configuration.
- **Error Handling**: Invalid product slug redirects to 404 with suggested trending products.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Price recalculation is instantaneous (`< 16ms`) without network roundtrip.
  2. Pincode estimator validates Indian 6-digit format.
  3. Technical specs match selected variant (gross weight, net gold weight, diamond weight).
- **Dependencies**: Jewellery Pricing Engine, React Router loader.
- **Demo vs Production**: Demo uses simulated pricing variables and synthetic delivery timelines; production connects ERP stock and live gold rates.

---

### SF-07: Product Image Gallery & Media Rails
- **User Story**: As a shopper, I want to inspect jewellery through high-resolution zoom, multiple angles, on-model photography, and metal finish previews so that I can evaluate proportions and brilliance.
- **Business Objective**: Replicate the physical showroom inspection experience visually.
- **Preconditions**: User viewing PDP.
- **Main Flow (Desktop)**:
  1. Vertical thumbnail rail displays 5–8 media assets (Front, Angle, Profile, On-Model, Hand Detail, Video).
  2. Hovering or clicking a thumbnail updates the main large viewport.
  3. Hovering main image activates an accessible pan-and-zoom magnification lens.
  4. Specialized preview pills allow switching view modes:
     - `Standard Views`: Studio cutouts.
     - `Skin Tone Preview`: Displays piece against light, medium, and deep skin backdrops.
     - `Video Demonstration`: Plays smooth 360-degree rotation video.
- **Alternative Flow (Mobile)**:
  1. Main viewport is a touch-swipeable carousel with pagination dots.
  2. Pinch-to-zoom expands image into full-screen light-box modal.
- **Validation Rules**: Images must use WebP/AVIF formats with responsive `srcset`.
- **Error Handling**: Missing asset shows branded fallback placeholder.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Zero layout shift when swapping thumbnail images.
  2. Mobile swipe is smooth and responsive to standard touch gestures.
- **Dependencies**: Lightbox modal, touch event listeners.
- **Demo vs Production**: Demo uses synthetic sample photography assets; production will support 360 WebGL interactive models.

---

### SF-08: Multi-Axis Product Variants
- **User Story**: As a customer, I want to configure the exact metal type (Yellow, Rose, White Gold, Platinum), karat purity (14K, 18K, 22K), and ring size so that the jewellery is crafted to my specific preference.
- **Business Objective**: Provide bespoke customization options that cater to diverse customer budgets and styling tastes.
- **Preconditions**: Product with variants loaded on PDP.
- **Main Flow**:
  1. Metal Purity & Tone buttons display available combinations (e.g. `14KT Yellow`, `18KT Yellow`, `18KT Rose`, `18KT White`).
  2. Selected pill displays active border and checkmark; unavailable combinations render in disabled state with strikethrough.
  3. Ring Size dropdown displays Indian sizes (Size 8 to 24).
  4. Clicking "Find My Size" opens an interactive sizing modal with ring circumference measurements and diameter scale.
  5. Selecting a new variant updates:
     - SKU displayed.
     - Net gold weight.
     - Total selling price.
     - Estimated crafting/dispatch lead time.
- **Alternative Flows**: Choosing an out-of-stock size triggers custom order lead time notice (e.g. "Made to Order: Ships in 10 business days").
- **Validation Rules**: Ring size must be selected before `Add to Bag` is enabled.
- **Error Handling**: Unhandled variant combination defaults safely to base product variant.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Variant state changes synchronously update URL hash or query for shareable links (`/products/noor-ring?variant=18k-yellow-sz12`).
  2. Specification table immediately reflects updated weights.
- **Dependencies**: Pricing engine, Product state machine.
- **Demo vs Production**: Same behaviour; production will link to live factory manufacturing lead times.

---

### SF-09: Diamond & Gemstone Specifications
- **User Story**: As a diamond jewellery buyer, I want full disclosure of diamond colour, clarity, cut, total carat weight, and certification authority (IGI, GIA, SGL) so that I have complete confidence in the authenticity and value of the stones.
- **Business Objective**: Address gemstone certification anxieties and highlight Jawed Jewellers strict sourcing standards.
- **Preconditions**: Product containing diamonds or gemstones loaded on PDP.
- **Main Flow**:
  1. Diamond Quality selector offers commercial-to-luxury grades:
     - `SI-IJ`: Commercial brilliant grade.
     - `SI-GH`: Fine near-colourless grade.
     - `VS-FG`: Premium high-brilliance grade.
     - `VVS-EF`: Flawless luxury grade.
  2. Specifications table itemizes:
     - Total Diamond Weight: e.g. `0.85 ct`.
     - Diamond Count: e.g. `24 round brilliant cut diamonds`.
     - Setting Type: `Micro-Pave & Channel Set`.
     - Certification: `IGI (International Gemological Institute) Certified`.
  3. User can click "View Sample Certificate" to preview a sample grading card.
- **Alternative Flows**: For gemstone items (e.g. Emerald, Ruby), table itemizes gemstone origin, treatment status, and weight.
- **Validation Rules**: Diamond carat weight cannot be zero for diamond-categorized items.
- **Error Handling**: Products without stones omit stone specification rows cleanly.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Selected diamond grade updates the diamond component of the price breakup.
  2. Certification badge (IGI / GIA) renders with verification guarantee tooltip.
- **Dependencies**: Diamond pricing lookup table.
- **Demo vs Production**: Demo displays synthetic IGI certificate mockups; production will allow entering serial number to verify against live IGI API.

---

### SF-10: Jewellery Pricing Display & Transparency Breakup
- **User Story**: As an informed shopper, I want to see an itemized breakdown of the price showing gold cost, diamond charges, making charges, discounts, and GST so that I know exactly what I am paying for.
- **Business Objective**: Eliminate consumer distrust around arbitrary jewellery pricing through radical price transparency.
- **Preconditions**: Product loaded on PDP or item present in cart.
- **Main Flow**:
  1. PDP displays prominent current price in Indian Rupees: e.g. `₹74,850` (strikethrough: `₹81,200`).
  2. Adjacent link: "View Price Breakup" with info icon.
  3. Clicking link opens the **Jawed Jewellers Transparent Price Breakup Modal**:
     - *Gold Component*: Net Weight ($4.25\text{g}$) $\times$ 18KT Rate ($₹5,850/\text{g}$) = $₹24,862.50$.
     - *Diamond Component*: $0.65\text{ct}$ $\times$ VVS-EF Rate ($₹1,05,000/\text{ct}$) = $₹68,250.00$.
     - *Making Charges*: $15\%$ of metal value = $₹3,729.38$.
     - *Special Promo Discount*: $50\%$ Off on Making Charges = $-₹1,864.69$.
     - *Subtotal*: $₹94,977.19$.
     - *Statutory GST (3%)*: $₹2,849.32$.
     - *Final Price*: $₹97,826.51$ (Rounded to nearest rupee: $₹97,827$).
  4. Footer note: "Prices calculated based on today's benchmark gold rate. No hidden surcharges."
- **Alternative Flows**: Plain gold items display zero diamond charge row.
- **Validation Rules**: Sum of individual breakup line items must match the final selling price exactly within ₹1 rounding tolerance.
- **Error Handling**: Negative calculations or NaN values fail-safe to base product catalogue price.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Breakup numbers re-calculate reactively when user switches variants.
  2. Modal is fully accessible with clear close button.
- **Dependencies**: Jewellery pricing mathematical model (`lib/pricingEngine.ts`).
- **Demo vs Production**: Demo uses configurable showroom benchmark rates; production will poll market gold feeds.

---

### SF-11: Wishlist Board
- **User Story**: As a shopper, I want to save pieces to a personal wishlist board so that I can compare designs, share with family, or review before purchasing.
- **Business Objective**: Increase return visits and capture consideration-stage customer intent.
- **Preconditions**: Storefront loaded.
- **Main Flow**:
  1. User clicks heart icon on any product card or PDP.
  2. Heart icon fills with luxury gold accent color, and header wishlist counter increments.
  3. Toast notification confirms: "Added to your Jawed Jewellers Wishlist".
  4. User navigates to `/wishlist` to view all saved items in a dedicated grid.
  5. From wishlist board, user can:
     - Select a ring size and click `Move to Bag`.
     - Share wishlist via generated demo URL.
     - Remove item.
- **Alternative Flows**: Empty wishlist renders elegant illustration with "Explore Trending Collections" button.
- **Validation Rules**: Item cannot be added to wishlist twice; clicking filled heart removes item.
- **Error Handling**: LocalStorage corruption gracefully resets to empty wishlist array.
- **Permissions**: Public access (LocalStorage-backed) with seamless sync to registered customer profile when logged in.
- **Acceptance Criteria**:
  1. Wishlist state persists across browser tab refreshes and browser restarts.
  2. Moving an item to bag removes it from wishlist (or allows keeping it based on user preference).
- **Dependencies**: WishlistContext, LocalStorage API.
- **Demo vs Production**: Demo stores in browser state; production syncs to Supabase `wishlists` table upon customer login.

---

### SF-12: Shopping Bag & Cart Drawer
- **User Story**: As a customer, I want to review my selected items, configure quantities, apply promotional coupons, choose gift packaging, and view delivery estimates in an interactive cart drawer so that I can proceed smoothly to simulated checkout.
- **Business Objective**: Maximize cart completion rate and provide transparent order summarization.
- **Preconditions**: At least one product added to cart.
- **Main Flow**:
  1. User clicks cart icon in header or clicks `Add to Bag` on a PDP.
  2. Slide-out Cart Drawer opens smoothly from the right side of the screen.
  3. Drawer displays:
     - List of line items with thumbnail, title, selected variant (18KT Yellow Gold, Size 12), unit price, and quantity stepper (`-`, `1`, `+`).
     - Remove item button (`trash` icon).
     - Complimentary Gift Wrap toggle: "Add complimentary luxury velvet gift packaging & personal message".
     - Promo Code Input: User can enter demo coupon (e.g. `JAWED50` for 50% off making charges) -> System applies discount with celebratory animation.
     - Order Summary: Item Total, Promotional Discount, Estimated Tax (3% GST), Shipping (Free), Total Payable.
     - Primary CTA: `Proceed to Demo Checkout`.
- **Alternative Flows**:
  - Empty cart displays "Your shopping bag is empty" with links to Bestsellers.
  - Invalid promo code displays inline error: "Coupon code is invalid or expired."
- **Validation Rules**: Quantity bounded between 1 and 5 per jewellery item in demo mode.
- **Error Handling**: Stale variant data reconciles against catalog before checkout.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Quantity adjustments update order subtotal instantly.
  2. Cart badge count in header reflects total items count.
  3. Drawer supports keyboard trap and closes on `Escape` or overlay click.
- **Dependencies**: CartContext, LocalStorage persistence.
- **Demo vs Production**: Demo processes simulated orders; production connects to ERP inventory hold and payment gateway.

---

### SF-13: Delivery Pincode Checker (Simulated)
- **User Story**: As a customer, I want to enter my 6-digit postal pincode to see estimated delivery dates and showroom pickup availability so that I know when my jewellery will arrive.
- **Business Objective**: Reassure shoppers regarding safe, insured delivery speed across Indian geographies.
- **Preconditions**: Available on Header banner, PLP cards, and PDP delivery module.
- **Main Flow**:
  1. User enters 6-digit Indian PIN code (e.g. `110001` - New Delhi, `400001` - Mumbai, `800001` - Patna).
  2. Clicks `Check` or `Locate Me`.
  3. System validates format against Indian PIN code regex (`^[1-9][0-9]{5}$`).
  4. System queries simulated postal database:
     - *Metro PIN codes (Delhi, Mumbai, Kolkata, Bengaluru)*: "Express Delivery: Dispatches tomorrow. Delivered by Thursday, Dec 4. Free fully-insured courier."
     - *Showroom City (Patna - Flagship)*: "Available for Same-Day Showroom Pickup at Flagship Showroom, Fraser Road."
     - *Tier-2 / Other Cities*: "Standard Insured Delivery: Arrives in 4–5 business days."
  5. Pincode is saved in session state so user does not need to re-enter on subsequent product pages.
- **Alternative Flows**:
  - User enters invalid format (e.g. `1234`) -> Inline error: "Please enter a valid 6-digit Indian pincode."
  - Non-serviceable demo pincode -> Displays: "Remote location: Delivery available via speed post in 7–10 days."
- **Validation Rules**: Must be numeric, exactly 6 digits, first digit cannot be 0.
- **Error Handling**: Network timeout falls back to standard national delivery estimate ("3–5 business days").
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Instant response (`< 50ms`) using client-side postal lookup.
  2. Remembers checked pincode across site navigation.
- **Dependencies**: Mock Indian pincode dataset (`lib/mockPincodes.ts`).
- **Demo vs Production**: Demo evaluates against built-in JSON; production will query logistics carrier APIs (BlueDart/Sequel Logistics/Delhivery).

---

### SF-14: Customer Enquiry Forms
- **User Story**: As a shopper with custom design questions or high-value purchase inquiries, I want to submit an enquiry form with my preferences so that a Jawed Jewellers jewellery consultant can assist me.
- **Business Objective**: Capture high-intent leads that prefer assisted selling over immediate digital self-checkout.
- **Preconditions**: Available on PDP ("Enquire About This Piece") or Contact Page.
- **Main Flow**:
  1. User clicks `Enquire About Design`.
  2. Modal opens pre-populated with current product title, SKU, and selected variant.
  3. User enters: Full Name, Phone Number, Preferred Communication (Phone Call / WhatsApp), and optional message (e.g. "Looking for matching earrings").
  4. User clicks `Submit Enquiry`.
  5. System validates inputs, creates a new record in the Business Hub `leads` pipeline, and displays a luxury confirmation modal: "Thank you, Ananya. Consultant Rajesh Verma will reach out to you within 2 hours."
- **Alternative Flows**: User submits from generic contact page without attached product SKU.
- **Validation Rules**: Name must be $\ge 2$ characters; Phone must be valid 10-digit Indian mobile format (`^[6-9][0-9]{9}$`).
- **Error Handling**: Submission failure presents retry button with friendly message.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Enquiry immediately becomes visible in Business Hub at `/admin/leads` in the `New` column.
  2. Form resets on successful submission.
- **Dependencies**: Supabase PostgREST client, LeadContext.
- **Demo vs Production**: Demo logs record to demo database; production will trigger automated SMS/WhatsApp acknowledgment to customer.

---

### SF-15: Appointment Booking & Showroom Consultation
- **User Story**: As a customer, I want to schedule an in-store VIP appointment or virtual video consultation with a showroom specialist so that I can experience personalized attention.
- **Business Objective**: Drive footfall to physical showrooms and bridge the digital-to-physical retail boundary.
- **Preconditions**: Storefront navigation link or PDP CTA "Book Appointment" / "Consult on Video Call".
- **Main Flow**:
  1. User clicks `Book Showroom Appointment`.
  2. Modal / Page wizard guides customer through 4 simple steps:
     - *Step 1 (Consultation Type)*: `In-Store VIP Visit` or `Virtual Video Consultation`.
     - *Step 2 (Showroom Branch)*: Select from Jawed Jewellers branches (*Flagship Showroom Patna*, *South Extension Delhi*, *Bandra West Mumbai*).
     - *Step 3 (Date & Time Slot)*: Calendar picker for next 14 days; select time slot (e.g. `11:00 AM - 12:00 PM`, `03:00 PM - 04:00 PM`, `06:00 PM - 07:00 PM`).
     - *Step 4 (Customer Details)*: Name, Mobile number, Email, and Jewellery of Interest.
  3. User clicks `Confirm Appointment`.
  4. System registers appointment in database, generates synthetic Appointment Code (e.g. `JJ-APT-8920`), and displays confirmation card with showroom address, Google Maps link, and consultant contact.
- **Alternative Flows**:
  - Selecting "Virtual Video Consultation" bypasses branch selection and confirms video meeting link.
- **Validation Rules**: Appointment date cannot be in the past; maximum 3 appointments per slot in demo system.
- **Error Handling**: Slot collision displays: "This slot was just booked. Please pick an adjacent slot."
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Appointment appears in the Business Hub Calendar at `/admin/appointments`.
  2. Displays clear confirmation with one-click "Add to Google Calendar" (.ics download).
- **Dependencies**: Appointment scheduling service, Supabase `appointments` table.
- **Demo vs Production**: Demo creates synthetic booking; production will integrate live staff calendar availability and WhatsApp confirmation.

---

### SF-16: Showroom Locator & Branch Discovery
- **User Story**: As a customer, I want to search and explore physical Jawed Jewellers showroom locations, viewing addresses, opening hours, contact details, and in-store amenities so that I can plan an in-person visit.
- **Business Objective**: Establish physical presence credibility and provide easy directions to brick-and-mortar stores.
- **Preconditions**: User navigates to `/stores`.
- **Main Flow**:
  1. Page renders interactive showroom search bar with city filter buttons (*Patna, New Delhi, Mumbai, All*).
  2. Displays showroom cards with:
     - Branch Name (e.g. "Jawed Jewellers — Flagship Showroom").
     - Address: "Fraser Road, Near Dak Bungalow Crossing, Patna, Bihar 800001".
     - Phone: `+91 612 220 0000`.
     - Hours: "Open All 7 Days: 10:30 AM – 8:30 PM".
     - In-Store Services Badges: `Old Gold Exchange`, `Custom Bridal Lounge`, `BOPIS Pickup`, `Valet Parking`.
     - Action Buttons: `Book VIP Visit`, `Call Showroom`, `Get Directions` (Google Maps link).
  3. Interactive map or embedded view highlights branch pin.
- **Alternative Flows**: Filter by city updates visible showroom cards dynamically.
- **Validation Rules**: All branches must have valid address and operating hours.
- **Error Handling**: Search with no results suggests closest regional showroom.
- **Permissions**: Public access.
- **Acceptance Criteria**:
  1. Clicking `Book VIP Visit` opens appointment modal with pre-selected branch.
  2. Phone links use `tel:` protocol; directions use standard Google Maps URLs.
- **Dependencies**: Mock branches dataset (`lib/mockBranches.ts`).
- **Demo vs Production**: Same behaviour; production will incorporate live GPS geolocation distance calculation.

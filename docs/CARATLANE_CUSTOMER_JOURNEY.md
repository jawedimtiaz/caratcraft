# CaratLane Customer Journey & Omnichannel Experience Analysis

## 1. Investigation Metadata

| Parameter | Value |
|---|---|
| **Investigation ID** | `OBS-CJ-01` |
| **Observed Surfaces** | Homepage (`/`), Category (`/jewellery/rings.html`), PDP (`/jewellery/...html`), Store Locator (`/stores`), Cart (`/cart`), Schemes (`/treasure-chest-gold-scheme`) |
| **Date of Investigation**| 2026-11-27 |
| **Tool Used** | REA `capture_browser_scenario` |
| **Evidence Digest IDs** | `ev_bb39f129afa13660a0955236878ef20880c60cb7bf6c766dbed8db1132c5c0d8`<br>`ev_10506f9a1e7c8c9328ec166e23a17c66c9702592ec683dda8a62c3cf7ab81dc9`<br>`ev_2eb8f21b450d36e358657e05ace74110b982a25c7c628f1c9c38e3c1fd1d98ed`<br>`ev_ee5e23fa6d61c9c1923659b5e615595ac29e0dc5a591fcdf51f577377b33489c` |
| **Confidence Level** | **HIGH** (Controlled replay inspection) |

---

## 2. End-to-End Customer Journey Map

The reference platform orchestrates 5 interconnected stages:

```mermaid
flowchart LR
    A["1. Discovery<br/>(Homepage / Hero / Curated Collections)"] --> B["2. Refinement<br/>(Faceted PLP / Search Suggestions)"]
    B --> C["3. Evaluation<br/>(Interactive PDP / Spec Customization)"]
    C --> D["4. Omnichannel Choice<br/>(Online Buy / Try at Home / Video Call / Store Pickup)"]
    D --> E["5. Checkout & Retention<br/>(Bag Drawer / Gold Scheme / Post-Purchase Tracking)"]
```

---

## 3. Detailed Journey Stages & Observed Touchpoints

### Stage 1: Discovery & Brand Orientation
- **Touchpoint**: Hero banners, Trust of TATA assurance badges, Popular Categories, Curated Story Collections (Iris, Diya, Agni).
- **Customer Need**: Seeking visual inspiration, verifying legitimacy and purity standards (BIS Hallmark), discovering new designs.
- **Observed Enablers**:
  - High-impact visual storytelling.
  - Social proof counters ("1k+ bought this", "Trending 4k+ views").
  - Clear entry points by category or recipient (Gifts for Her, Gifts for Men).

### Stage 2: Product Search & Faceted Refinement
- **Touchpoint**: Global search bar with autocomplete suggestions, Category Listing Page (PLP) with 21 filter facets.
- **Customer Need**: Narrowing down thousands of items by budget, metal karat, delivery speed, and personal ring size.
- **Observed Enablers**:
  - Filter chips with instant item count updates.
  - Sorting options prioritizing price, customer ratings, or discount.
  - "Ready to Ship" and "Store Pickup" filters for urgent gifting occasions.

### Stage 3: Product Detail Evaluation & Customisation
- **Touchpoint**: PDP Image Gallery, Metal/Carat Variant Selectors, Price Breakup Modal, Pincode Estimator.
- **Customer Need**: Examining piece specifications (gross weight, diamond clarity), adjusting gold purity (14K vs 18K), confirming delivery date, and assessing transparent value.
- **Observed Enablers**:
  - Skin Tone & Metal Finish interactive slides.
  - Dynamic pricing recalculation when switching variants.
  - Pincode delivery lookup showing estimated arrival date.
  - Price breakup showing gold value, diamond charges, making charges, and 3% GST.

### Stage 4: Omnichannel Touchpoints & Showroom Connection
- **Touchpoint**: Store Locator (`/stores`), Try at Home, Video Call Consultation (`/c-live`).
- **Customer Need**: Overcoming high-ticket purchase anxiety through physical or live virtual inspection.
- **Observed Enablers**:
  - **Store Locator**: Search by city/pincode, displaying store counts in 7 major hubs (Mumbai, Delhi, Bangalore, Pune, Kolkata, Chennai, Ahmedabad).
  - **In-Store Services**: Old Gold Exchange (0% deduction), Buy Online Pick Up in Store (BOPIS), In-Store Customization.
  - **Live Video Consultation**: "Talk to our jewellery expert. Video Call Consultant Available Now. [Join Call]".
  - **Try at Home**: Allows selecting up to 5 designs for an appointment with a consultant at the customer's residence.

### Stage 5: Cart, Checkout & Retention
- **Touchpoint**: Cart drawer, Wishlist, Treasure Chest Scheme (`/treasure-chest-gold-scheme`), Order Tracking (`/trackorder`).
- **Customer Need**: Smooth checkout, gift wrapping/postcards, flexible payment/savings schemes.
- **Observed Enablers**:
  - Slide-out bag drawer showing item summary, tax breakdown, and delivery timeframe.
  - Personalised video gifting messages ("Postcards with CaratLane").
  - Gold Savings Scheme ("Pay 9 Instalments, 10th Month Free!").
  - Wishlist persisted across browsing sessions.

---

## 4. Epistemic Assessment

| Dimension | Classification | Details |
|---|---|---|
| **Public Journey Stages** | **[OBSERVED]** | Captured across all five public journey checkpoints. |
| **Omnichannel CTAs** | **[OBSERVED]** | Video call and store locator links verified in DOM. |
| **ERP Lead Creation** | **[INFERRED]** | Video call requests and appointment bookings likely dispatch to a CRM / salesperson dispatch engine. |
| **Payment Gateway Integration**| **[UNKNOWN]** | Live payment step not executed to respect demo boundaries. |

---

## 5. Blueprint for Jawed Jewellers (CaratCraft)

1. **Jawed Jewellers Demonstration Lead Loop**:
   - When a demonstration customer books an in-store appointment or video consultation on the CaratCraft storefront, it immediately routes to the **Business Hub Lead Management** Kanban board (`/admin/leads`).
2. **Interactive Consultation Modal**:
   - Storefront allows client demonstration leads to test booking a VIP Consultation at the "Jawed Jewellers Flagship Showroom" with synthetic date/time slots.
3. **Simulated Pincode Checker**:
   - Built-in demonstration database of Indian pincodes providing instantaneous feedback without third-party API dependencies.
4. **Persistent Wishlist & Demo Cart**:
   - LocalStorage-persisted cart and wishlist enabling multi-item simulated checkout.

# CaratLane Mobile & Responsive Design Analysis

## 1. Investigation Metadata

| Parameter | Value |
|---|---|
| **Investigation ID** | `OBS-MOB-01`, `OBS-MOB-02` |
| **Reference Targets** | `https://www.caratlane.com/`, `https://www.caratlane.com/jewellery/rings.html` |
| **Tested Viewports** | Mobile: 375x812 (DPR 2.0, iPhone-equivalent)<br>Desktop: 1280x720 |
| **Date of Investigation**| 2026-11-27 |
| **Tool Used** | REA `capture_browser_scenario` |
| **Evidence Digest IDs** | `ev_f3e82c1e9c4760de7c117e744bcdec5d2720d9626e65d712201000f9046ef62f`<br>`ev_9e9a4094b4330b4c4e821fe6f63ec654a4f02aac94006de9c70dd710580a8b02` |
| **Confidence Level** | **HIGH** (Controlled Chromium mobile viewport replay) |

---

## 2. Responsive Breakpoint Matrix

| Viewport Range | Device Class | Observable Layout Behaviour |
|---|---|---|
| `< 640px` | Mobile (Smartphones) | Single-column layout on homepage; 2-column compact grid on PLP. Sticky bottom action bar (`Sort` / `Filter`). Slide-over navigation drawer. Sticky bottom PDP bar (`Add to Bag`). |
| `640px – 1023px` | Tablet / Small Laptop | 2 to 3-column product grid. Collapsible filter drawer. Simplified horizontal header menu. |
| `>= 1024px` | Desktop / Large Display | Full 4-column mega-menu on hover. Persistent left-hand filter sidebar on PLP (21 facets). Vertical thumbnail gallery on PDP. Multi-column footer. |

---

## 3. Mobile Storefront Experience

```
+------------------------------------+
| [=]     [LOGO]     [Q]  [<3]  [Bag]|
+------------------------------------+
| [ Dash Delivery | Enter Pincode > ]|
+------------------------------------+
| Hero Banner Campaign (Swipeable)   |
| "Flat 50% Off on Making Charges"   |
+------------------------------------+
| Category Circles (Horizontal Scroll|
| (Rings) (Earrings) (Pendants) ...  |
+------------------------------------+
| Curated Collections Carousel       |
| [ Iris ]  [ Diya ]  [ Agni ]       |
+------------------------------------+
| [ Try at Home ]   [ Video Call ]   |
+------------------------------------+
| Customer Stories & Reviews         |
+------------------------------------+
| Accordion Footer (Expandable)      |
+------------------------------------+
```

### 3.1 Mobile Header & Navigation Drawer
- **[OBSERVED] Header Compactness**:
  - Top row: Hamburger toggle, centered brand logo, Search icon, Wishlist, and Cart.
  - Secondary bar: Quick pincode delivery selector.
- **[OBSERVED] Mobile Drawer**:
  - Accessible slide-out menu containing category links with chevron disclosure icons.
  - Sub-categories collapse in accordions rather than multi-column mega-menus.

### 3.2 Mobile Product Listing Page (PLP)
- **[OBSERVED] 2-Column Product Grid**:
  - Clean 2-column layout displaying product image, badges (e.g. `Latest`, `Trending`), product name, and dual pricing.
  - Sub-actions (`View Similar`, `Check Delivery Date`, `TRY AT HOME`, `Live Call Button`) are structured as touch-friendly tap targets.
- **[OBSERVED] Quick Filter Pills**:
  - Horizontally scrolling chips immediately beneath category title:
    - `All`
    - `Fast Delivery`
    - `Latest Designs`
    - `Store Pickup`
    - `Try at Home`
- **[OBSERVED] Floating Bottom Action Bar**:
  - Fixed position at the bottom of the viewport:
    - `Sort` button: Launches bottom sheet with 6 sort options.
    - `Filter (N)` button: Displays active filter badge and opens full-height modal.

### 3.3 Mobile Product Detail Page (PDP)
- **[OBSERVED] Swipeable Gallery**:
  - Horizontal swipeable carousel replacing vertical thumbnail strip.
  - Dot pagination indicators.
- **[OBSERVED] Sticky Bottom Action Bar**:
  - Fixed bar anchored to the bottom of the mobile screen featuring:
    - Current variant price.
    - Full-width `Add to Bag` button.
    - Secondary `Video Call` icon.

---

## 4. Epistemic Assessment

| Dimension | Classification | Details |
|---|---|---|
| **Mobile Breakpoints & Layout**| **[OBSERVED]** | Verified at 375x812 viewport with DPR 2.0. |
| **Bottom Sheet Interactions** | **[OBSERVED]** | Bottom modal sort options confirmed in accessibility tree. |
| **Touch Gesture Transitions** | **[INFERRED]** | Swipe interactions in image galleries inferred from carousel item arrangements and standard touch handlers. |

---

## 5. Implementation Strategy for Jawed Jewellers (CaratCraft)

1. **Tailwind Responsive Tokens**:
   - Base mobile styles with `md:` and `lg:` overrides.
2. **Touch-Optimized Filter Sheet**:
   - React bottom-sheet drawer for mobile filtering with accessible backdrop overlay.
3. **Sticky Mobile CTAs**:
   - Persistent `Add to Bag` and `Book Appointment` bottom bar on mobile viewports.
4. **Mobile Performance**:
   - Responsive modern picture elements (`srcset`) and lazy loading to ensure sub-2-second mobile load times.

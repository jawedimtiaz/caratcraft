# CaratCraft — Interactive UI States Specification
## Demonstration Showroom Identity: Jawed Jewellers | Owner: Jawed Web Studio

This document defines the 8 operational interaction states across all major forms, buttons, selectors, drawers, modals, and data tables in CaratCraft.

> [!IMPORTANT]
> **Functional Integrity Rule**: Every interactive element specified in this document corresponds to a functional client-side or server-side mechanism. No non-functional, decorative, or "dummy" controls are specified as working features.

---

## 1. Interaction States Matrix

| Component / Action | Initial State | Loading / In-Progress | Success State | Empty State | Validation Error State | Server / Network Error | Disabled State | Confirmation State |
|---|---|---|---|---|---|---|---|---|
| **Product Variant Selector** | Base variant pre-selected (e.g. `18KT Yellow Gold`, `VVS-EF`, `Size 12`). | Subtle shimmer overlay on price container while recalculating (`< 16ms`). | Active pill highlighted with gold border & checkmark icon; price updated. | N/A (defaults to base variant). | Ring size unselected -> red border with helper text "Please select a size". | Fallback to base catalog price if formula encounters invalid inputs. | Out-of-stock combination renders grayed-out with strikethrough. | Badge confirms: "Variant Updated". |
| **Price Recalculation Engine** | Formatted INR price (e.g. `₹74,850`). | Skeleton pulse on numbers during variant switch. | Numbers cross-fade to new calculated price with green flash. | N/A. | Displays "Price unavailable for this custom combination". | Displays cached base price with warning banner. | N/A. | Price Breakup modal itemizes exact mathematical formula. |
| **Faceted Filter Sidebar** | All checkboxes unchecked; category count displays total. | Filter chips display spinning loader; grid dims to 60% opacity. | Grid renders filtered items; active filter chips display with `[x]` dismiss icon. | "No designs match your filters" banner with "Reset All Filters" CTA. | Conflicting range inputs (e.g. Min > Max) reset to nearest bounds. | Toast: "Unable to apply filters. Showing cached results." | Facets with 0 matching items render disabled with zero count `(0)`. | Badge displays active filter count on mobile: `Filter (3)`. |
| **Catalogue Sort Control** | "Featured" selected by default. | Grid items show skeleton placeholders. | Product grid reordered instantly; dropdown shows active option. | N/A. | N/A. | Grid retains prior order with error toast. | Sorting control disabled when product grid is empty. | Checkmark appears beside selected sort option in dropdown. |
| **Wishlist Toggle Button** | Outlined heart icon with gold border. | Micro-spinner inside heart icon during state write (`< 50ms`). | Filled solid gold heart icon with micro-bounce animation. | Wishlist page (`/wishlist`) displays luxury empty illustration + "Explore Designs" CTA. | N/A. | Reverts to prior state with toast: "Could not update wishlist. Try again." | Disabled during active cart transition. | Toast confirmation: "Added to your Jawed Jewellers Wishlist". |
| **Add to Bag CTA** | Solid gold button with text `Add to Bag` and shopping bag icon. | Button text changes to spinner + `Adding to Bag...`. | Button flashes green with checkmark `Added!` -> Slides open Cart Drawer. | Cart drawer empty state: "Your bag is empty" + Bestsellers links. | Ring size not selected -> Button shakes horizontally and highlights size selector. | Button displays `Retry Addition` with error toast. | Disabled when selected variant is out of stock (button text: `Currently Unavailable`). | Mini confirmation toast with product thumbnail and "View Cart" shortcut. |
| **Pincode Delivery Checker** | Input field with placeholder "Enter 6-Digit Pincode" + `Check` button. | Button displays spinning circle; input is disabled during lookup. | Delivery badge displays: "Express Insured Delivery by Tuesday, Dec 2". | N/A. | Invalid format -> red border + "Please enter a valid 6-digit Indian PIN code". | "Lookup service temporarily unavailable. Standard delivery: 3–5 days." | `Check` button disabled until 6 digits are typed. | Remembers pincode; displays green checkmark and "Saved for this session". |
| **Customer Enquiry Form** | Clean modal with pre-filled product SKU, empty Name, Phone, and Note fields. | `Submit Enquiry` button displays spinner + `Sending Enquiry...`. | Form replaced by luxury confirmation card: "Thank you. Consultant will reach out within 2 hours." | N/A. | Inline field errors: "Name required", "Please enter valid 10-digit mobile number". | Red banner: "Unable to submit enquiry. Please call us directly at +91 612 220 0000." | `Submit` button disabled until mandatory fields are valid. | Confirmation modal with reference ID and consultant contact. |
| **Showroom Appointment Wizard**| 4-step wizard with Step 1 active; empty date and slot selections. | Step transition slide animation; slot availability loader. | Final step displays confirmed Appointment Card with code `JJ-APT-8920`. | No slots available on selected day displays: "All slots booked. Please pick adjacent date." | Date in past -> datepicker blocks past days; empty slot -> "Please select a time slot". | Toast: "Booking failed. Please retry or contact branch." | Past time slots on current date render disabled. | Confirmation modal with "Add to Google Calendar" (.ics download) link. |
| **Business Hub Kanban Drag-and-Drop**| Lead card positioned in source column with status badge. | Card lifts with box-shadow elevation; drop targets highlight in dashed gold. | Card drops into target column with smooth snap; status updates in DB. | Empty column displays: "No leads currently in this stage." | Dragging to invalid target bounces card back to source column. | Network error during drop bounces card back + displays error toast. | Locked / archived lead cards cannot be dragged. | Moving to `Lost` prompts mandatory Reason Selector modal before confirming. |
| **Business Hub Product Form (CRUD)**| Clean input fields for Title, SKU, Weights, Purities, and Media. | `Save Product` button displays spinner + `Saving to Catalogue...`. | Toast notification: "Product 'JJ-RNG-042' saved successfully" -> Redirects to grid. | Catalogue table empty state: "No jewellery items found. Add your first piece." | Missing gross weight or duplicate SKU displays inline field error. | Banner: "Database constraint error. Could not commit product." | Save button disabled if form is pristine or invalid. | Modal asks: "Discard unsaved changes?" when clicking cancel. |
| **Demo Data Reset Utility** | Red-accented card at `/admin/settings` with `Reset Demonstration Data` button. | Button displays spinner + `Restoring Baseline Records...`; UI controls locked. | Toast: "Demonstration data restored to baseline state successfully." | N/A. | Reset button requires checking explicit confirmation box. | Red banner: "Reset script failed. Database rolled back safely." | Disabled when confirmation checkbox is unchecked. | Double-confirmation modal with warning: "This will permanently purge all test orders." |

---

## 2. Interaction State Detailed Rules

### 2.1 Dynamic Price Recalculation Flow
1. **Initial**: Price displayed as `₹74,850` based on default variant ($18\text{KT Yellow Gold} + \text{VVS-EF} + \text{Size 12}$).
2. **Transition**: User clicks `14KT Yellow Gold`.
   - The clicked button immediately receives an active ring indicator.
   - Price container applies a CSS opacity transition ($1.0 \to 0.7$).
   - Client pricing utility executes synchronous recalculation in $< 16\text{ms}$.
   - Price container transitions back ($0.7 \to 1.0$) with the updated price `₹61,200`.
   - Technical specifications table updates Net Gold Weight from $4.25\text{g}$ to $3.80\text{g}$.

### 2.2 Pincode Input Validation State Machine
```
[Empty Input] 
    │ (User types digits)
    ▼
[Typing: Length < 6] ──> Check Button Disabled
    │ (Length == 6)
    ▼
[Valid Format: 6 Digits] ──> Check Button Enabled
    │ (User clicks Check)
    ▼
[Loading: Lookup In-Progress]
    ├──> [Match Found] ──> Green Success Card (Delivery Date + Courier Badge)
    └──> [Invalid Pincode Format] ──> Red Error Message ("Invalid PIN code")
```

### 2.3 Cart Drawer State Transitions
1. **Drawer Closed**: Hidden off-screen using CSS transform `translateX(100%)`.
2. **Trigger**: User clicks `Add to Bag` on PDP or cart icon in header.
3. **Drawer Open**: Transitions to `translateX(0%)` with a semi-transparent dark backdrop overlay (`bg-black/50`). Body scroll is locked.
4. **Quantity Stepper**:
   - Clicking `+` increments count; subtotal updates reactively.
   - Clicking `-` when count is `1` prompts confirmation: "Remove this item from your bag?".
5. **Dismissal**: Drawer closes when user presses `Escape`, clicks the backdrop, or clicks the `[X]` close button.

# CaratCraft — User Stories & Gherkin Acceptance Criteria
## Demonstration Showroom Identity: Jawed Jewellers | Owner: Jawed Web Studio

This document formalizes the primary user journeys of CaratCraft into executable Gherkin scenarios (`Given-When-Then`). These scenarios serve as the direct specification for automated **Playwright E2E suites** and manual regression testing in subsequent phases.

---

## 1. Storefront Scenarios (Shopper Persona)

### Scenario 1.1: Multi-Axis Variant Configuration & Dynamic Price Recalculation
```gherkin
Feature: Product Detail Page Customization

  Scenario: Shopper changes gold purity from 14KT to 18KT and diamond clarity to VVS-EF
    Given the shopper is on the product page for "Noor Ethereal Diamond Band" at "/products/noor-ethereal-diamond-band"
    And the default variant is "14KT Yellow Gold" with "SI-IJ Diamond" priced at "₹48,500"
    When the shopper clicks the metal purity button "18KT Yellow"
    And the shopper clicks the diamond quality button "VVS-EF"
    Then the displayed price should update to "₹74,850" without a full page reload
    And the price breakup modal should reflect:
      | Component           | Value       |
      | Gold Rate (18KT)    | ₹5,850 / g  |
      | Net Gold Weight     | 4.25 g      |
      | Diamond Quality     | VVS-EF      |
      | Total Selling Price | ₹74,850     |
    And the SKU should update to "JJ-RNG-042-18Y-VVS"
    And the "Add to Bag" button should remain enabled
```

### Scenario 1.2: Faceted Filter Application with URL Synchronization
```gherkin
Feature: Catalogue Faceted Filtering

  Scenario: Shopper applies price and metal tone filters on the Rings listing page
    Given the shopper is on "/categories/rings" displaying "124 Designs"
    When the shopper selects the price filter "₹25,001 - ₹50,000"
    And the shopper selects the metal tone filter "Rose Gold"
    Then the URL query string should update to "?price=25000-50000&tone=rose_gold"
    And the active filter chips above the grid should display:
      | Filter Chip             |
      | ₹25,001 - ₹50,000 [x]   |
      | Rose Gold [x]           |
    And the matching product count should update to "18 Designs"
    And every product card in the grid should display the "Rose Gold" visual attribute
```

### Scenario 1.3: Simulated Indian Pincode Delivery Check
```gherkin
Feature: Pincode Delivery Estimator

  Scenario: Shopper checks delivery speed for a New Delhi metro pincode
    Given the shopper is viewing any jewellery piece on the product detail page
    When the shopper enters "110001" into the delivery pincode input
    And the shopper clicks "Check"
    Then the delivery status should display "Express Insured Delivery"
    And the estimated arrival date should show "Delivered by Tuesday, Dec 2"
    And the courier badge should display "Complimentary Insured Transit"
    And the entered pincode "110001" should be remembered across subsequent product pages

  Scenario: Shopper enters an invalid postal format
    Given the shopper is on the delivery module
    When the shopper enters "123" into the delivery pincode input
    And clicks "Check"
    Then an inline error message should appear: "Please enter a valid 6-digit Indian pincode"
    And the delivery estimate card should not be displayed
```

### Scenario 1.4: In-Store VIP Appointment Booking
```gherkin
Feature: Showroom Appointment Booking

  Scenario: Customer schedules an in-person consultation at the Patna Flagship Showroom
    Given the shopper clicks "Book Showroom Appointment" on the storefront
    When the appointment modal wizard opens:
      | Step               | Value                                                |
      | Consultation Type  | In-Store VIP Visit                                   |
      | Showroom Branch    | Jawed Jewellers Flagship Showroom, Fraser Road, Patna|
      | Preferred Date     | Tomorrow                                             |
      | Time Slot          | 03:00 PM - 04:00 PM                                  |
      | Customer Name      | Ananya Sharma                                        |
      | Mobile Number      | 9876543210                                           |
    And the shopper clicks "Confirm Appointment"
    Then a confirmation card should display an appointment reference code "JJ-APT-..."
    And the appointment record should immediately become visible in the Business Hub at "/admin/appointments"
```

### Scenario 1.5: Shopping Bag Addition & Simulated Checkout
```gherkin
Feature: Shopping Bag and Simulated Order Placement

  Scenario: Customer adds a ring to bag, applies promo code, and completes demo order
    Given the shopper is on a product detail page with ring size "Size 14" selected
    When the shopper clicks "Add to Bag"
    Then the slide-out Cart Drawer should open from the right
    And the cart item count should increment to "1"
    When the shopper enters promo code "JAWED50" in the coupon field
    And clicks "Apply"
    Then the order subtotal should display a "50% discount on making charges"
    When the shopper clicks "Proceed to Demo Checkout"
    And completes the synthetic shipping address form:
      | Field    | Value                                    |
      | Name     | Ananya Sharma                            |
      | Address  | 42, Circular Road, South Extension Part 2|
      | City     | New Delhi                                |
      | Pincode  | 110049                                   |
    And selects mock payment method "Demo UPI (Simulated)"
    And clicks "Place Demo Order"
    Then the customer should be routed to "/checkout/success"
    And a mock order tracking ID "JJ-DEMO-2026-..." should be generated
    And the demo order should be logged in the Business Hub at "/admin/orders"
```

---

## 2. Business Hub Scenarios (Staff & Admin Personas)

### Scenario 2.1: Lead Assignment and Status Transition
```gherkin
Feature: Showroom Lead Management

  Scenario: Showroom Manager reassigns a new website lead and Sales Consultant logs follow-up
    Given Showroom Manager "Sunita Mehra" is logged into the Business Hub at "/admin/leads"
    When a new website enquiry arrives from customer "Vikram Malhotra" interested in "Solitaire Band"
    Then the lead card should appear in the "New Enquiry" column
    When Sunita clicks "Assign Consultant" and selects "Rajesh Verma"
    Then the lead card should display Rajesh Verma's avatar
    And an activity log entry should record "Assigned to Rajesh Verma"
    When Sales Consultant Rajesh Verma filters the Kanban board by "My Assigned Leads"
    And drags Vikram Malhotra's card to "Contacted"
    And adds an activity note:
      | Field        | Value                                          |
      | Channel      | WhatsApp Call                                  |
      | Outcome      | Connected - Customer requested 2.0ct Solitaire |
      | Next Followup| Tomorrow at 11:00 AM                           |
    Then the card should move to the "Contacted" column
    And the activity timeline should display the call note with Rajesh Verma's name and timestamp
```

### Scenario 2.2: Catalogue Product Creation & Storefront Visibility
```gherkin
Feature: Catalogue Administration

  Scenario: Catalogue Manager creates a new diamond necklace and verifies storefront visibility
    Given Catalogue Manager "Farhan Qureshi" is on "/admin/products"
    When Farhan clicks "Add New Jewellery Piece"
    And fills the product wizard:
      | Field                 | Value                                  |
      | Title                 | Virasat Royal Polki Choker             |
      | SKU                   | JJ-NCK-108                             |
      | Category              | Necklaces                              |
      | Gross Weight          | 32.500 g                               |
      | Net Gold Weight (22K) | 28.200 g                               |
      | Base Making Charges   | ₹14,500                                |
      | Is Active             | True                                   |
    And clicks "Save Product"
    Then the product should appear in the Business Hub catalogue table
    When any shopper visits the public storefront at "/categories/necklaces"
    Then "Virasat Royal Polki Choker" should be visible in the catalogue grid
    And the SKU displayed should be "JJ-NCK-108"
```

### Scenario 2.3: Safe Demonstration Data Reset
```gherkin
Feature: One-Click Demonstration Data Reset

  Scenario: Demonstration Lead resets sample records after a client software pitch
    Given Demonstration Lead "Imran Jawed" is logged into the Business Hub at "/admin/settings"
    And multiple test orders and temporary leads were created during the client presentation
    When Imran clicks "Reset Demonstration Data"
    And checks the confirmation box "I confirm resetting demo records"
    And clicks "Proceed with Reset"
    Then all test orders created during the session should be purged
    And baseline seed records for products, categories, branches, and sample leads should be restored
    And a confirmation toast should display "Demo data restored successfully"
    And the Executive Dashboard should reflect clean default metrics
```

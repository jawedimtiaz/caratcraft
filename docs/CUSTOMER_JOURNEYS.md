# CaratCraft — End-to-End Customer & Operations Journey Maps
## Demonstration Showroom Identity: Jawed Jewellers | Owner: Jawed Web Studio

This document models the 9 foundational customer and back-office journeys of CaratCraft using strict Mermaid syntax. Journeys clearly demarcate active demonstration mechanics from **unimplemented future production integrations** (e.g. real payment gateways, SMS OTP, external ERP sync).

---

## Journey 1: Homepage → Category → Product Listing → Product Detail

Shopper explores curated collections on the homepage, traverses category hierarchy, filters products on the PLP, and inspects product specifications on the PDP.

```mermaid
flowchart TD
    Start(["Shopper Lands on Homepage (/)"]) --> Hero["Browse Hero Banners & Brand Assurances"]
    Hero --> CatNav{"Navigation Method"}
    CatNav -->|"Mega-Menu Click"| MegaMenu["Hover Category (e.g. Rings) -> Select Style (Solitaires)"]
    CatNav -->|"Quick Category Row"| CatRow["Click Category Icon (Rings)"]
    CatNav -->|"Curated Collection"| CollCard["Click Curated Collection Banner (Noor Diamond Collection)"]
    
    MegaMenu --> PLP["Navigate to PLP (/categories/rings)"]
    CatRow --> PLP
    CollCard --> PLP
    
    PLP --> Grid["Browse Responsive Product Grid (4,143 Designs)"]
    Grid --> InspectCard["Evaluate Product Card: Dual Price, 18KT Purity, Badges"]
    InspectCard --> ClickPDP["Click Card Body -> Navigate to PDP (/products/:slug)"]
    ClickPDP --> PDPView["Render PDP: Gallery, Customization Matrix, Specifications, Pricing"]
    PDPView --> Done(["Shopper Ready for Product Customization"])
```

---

## Journey 2: Search → Autocomplete Results → Faceted Filters → Product Detail

High-intent shopper uses the global search bar, refines results through multi-facet criteria, and drills into a matching jewellery piece.

```mermaid
flowchart TD
    Start(["Shopper on Storefront"]) --> FocusSearch["Click / Focus Search Input in Header"]
    FocusSearch --> TypeQuery["Type Search Term (e.g. 'diamond eternity ring')"]
    TypeQuery --> Debounce{"Debounce (300ms)"}
    Debounce --> ShowSuggest["Render Instant Autocomplete Dropdown"]
    
    ShowSuggest --> SelectAction{"User Action"}
    SelectAction -->|"Click Suggestion"| DirectPDP["Navigate Directly to Matching PDP"]
    SelectAction -->|"Hit Enter / View All"| SearchPLP["Navigate to /categories/all?q=diamond+eternity+ring"]
    
    SearchPLP --> ApplyFilters["Apply Left-Sidebar Facet Filters"]
    ApplyFilters --> FilterKarat["Select Metal Purity: 18KT"]
    FilterKarat --> FilterPrice["Select Price Bracket: ₹50,000 - ₹1,00,000"]
    FilterPrice --> FilterTone["Select Tone: Rose Gold"]
    
    FilterTone --> UpdateURL["System Synchronizes URL Search Params: ?q=...&karat=18k&tone=rose"]
    UpdateURL --> RefinedGrid["Grid Updates Reactively with Filtered Results"]
    RefinedGrid --> ClickItem["Shopper Clicks Matching Design"]
    ClickItem --> DirectPDP
    DirectPDP --> End(["PDP Loaded with Matching Variant Pre-Selected"])
```

---

## Journey 3: Product Configuration → Bag Drawer → Simulated Checkout

Shopper configures metal karat, tone, diamond quality, and ring size, views transparent price breakup, adds to shopping bag, applies a demo promo code, and completes a simulated checkout.

```mermaid
flowchart TD
    Start(["Shopper on PDP (/products/:slug)"]) --> SelectMetal["Select Metal Karat & Tone: 18KT Yellow Gold"]
    SelectMetal --> SelectDiamond["Select Diamond Grade: VVS-EF"]
    SelectDiamond --> SelectSize["Select Ring Size: Size 14"]
    
    SelectSize --> PriceEngine["Pricing Engine Recalculates Price: ₹74,850"]
    PriceEngine --> OpenBreakup["Click 'View Price Breakup'"]
    OpenBreakup --> ModalBreakup["Modal Displays: Gold + Diamond + Making Charges + 3% GST"]
    ModalBreakup --> CloseBreakup["Close Modal"]
    
    CloseBreakup --> AddToBag["Click 'Add to Bag'"]
    AddToBag --> BagDrawer["Cart Drawer Slides Open from Right"]
    BagDrawer --> LineItem["Review Line Item: Variant Specs, Quantity Stepper, Taxes"]
    
    LineItem --> ApplyCoupon{"Apply Coupon?"}
    ApplyCoupon -->|"Enter JAWED50"| Discount["Apply 50% Off Making Charges (Deduct ₹1,865)"]
    ApplyCoupon -->|"Skip"| Subtotal["Calculate Final Order Subtotal"]
    Discount --> Subtotal
    
    Subtotal --> CheckoutClick["Click 'Proceed to Demo Checkout'"]
    CheckoutClick --> AddressForm["Enter Synthetic Shipping Details (Name, Phone, Address, PIN)"]
    AddressForm --> PaymentMode["Select Simulated Payment (Demo UPI / Demo Card)"]
    
    PaymentMode --> PlaceOrder["Click 'Place Demo Order'"]
    PlaceOrder --> SimProcess["Simulate Transaction Approval (Local State / Demo DB)"]
    
    subgraph Future_Integration ["Future Production Boundary (Unimplemented)"]
        RazorpayGateway["Live Payment Gateway (Razorpay/Stripe API)"]
        SMSNotify["Automated SMS OTP / Courier Dispatch Webhook"]
    end
    
    SimProcess -.->|"Deferred"| RazorpayGateway
    SimProcess --> SuccessPage["Navigate to /checkout/success with Demo Reference JJ-DEMO-2026-0891"]
    SuccessPage --> HubLog["Order Appears in Business Hub at /admin/orders"]
    HubLog --> End(["Simulated Order Completed"])
```

---

## Journey 4: Wishlist → Saved Product Board → Product Detail

Shopper saves items while browsing different collections, revisits the wishlist board, and moves a saved design into the shopping bag.

```mermaid
flowchart TD
    Start(["Shopper Browsing PLP or PDP"]) --> HeartClick["Click Wishlist Heart Icon"]
    HeartClick --> LocalStore["Save Item Reference to LocalStorage / Cookie State"]
    LocalStore --> IncrementBadge["Header Wishlist Counter Increments (N)"]
    IncrementBadge --> Toast["Display Toast: 'Saved to Jawed Jewellers Wishlist'"]
    
    Toast --> ReturnLater["Shopper Returns to Site Later"]
    ReturnLater --> ClickWishlistNav["Click Header Wishlist Icon -> /wishlist"]
    ClickWishlistNav --> WishlistGrid["Render Wishlist Board with Saved Designs"]
    
    WishlistGrid --> CardAction{"User Choice"}
    CardAction -->|"Remove Item"| RemoveItem["Click Trash Icon -> Item Removed from State"]
    CardAction -->|"Inspect Details"| ToPDP["Click Product Title -> Navigate to PDP"]
    CardAction -->|"Move to Bag"| SelectSize["Select Size -> Item Moved to Cart Drawer"]
    
    SelectSize --> OpenBag["Cart Drawer Opens Ready for Checkout"]
    ToPDP --> End(["Customer Re-Engaged with Saved Design"])
    OpenBag --> End
```

---

## Journey 5: Product Enquiry → Business Hub Lead → Salesperson Follow-Up

Customer with custom jewellery preferences submits an enquiry form on the PDP. The submission creates an inbound lead on the Business Hub Kanban board, where a showroom sales consultant claims it and logs follow-up notes.

```mermaid
flowchart TD
    Start(["Shopper on PDP (/products/:slug)"]) --> ClickEnquire["Click 'Enquire About This Design'"]
    ClickEnquire --> OpenEnquiryModal["Modal Opens Pre-Populated with Title, SKU, Variant"]
    OpenEnquiryModal --> FillForm["Enter Name, Phone Number, Preferred Contact (WhatsApp/Call), Note"]
    FillForm --> SubmitEnquiry["Click 'Submit Enquiry'"]
    
    SubmitEnquiry --> DBCommit["Commit Record to Supabase 'enquiries' Table"]
    DBCommit --> ConfirmationModal["Storefront Displays: 'Thank you. A consultant will reach out shortly.'"]
    
    DBCommit --> HubAlert["Business Hub: Real-Time Inbound Event"]
    HubAlert --> KanbanNew["Card Appears in /admin/leads under 'New Enquiry'"]
    
    KanbanNew --> ConsultantAction["Showroom Sales Consultant (Rajesh Verma) Opens Lead"]
    ConsultantAction --> DragCard["Drag Card to 'Contacted' Column"]
    DragCard --> LogActivity["Click 'Add Activity Note': Log Phone Discussion & Client Preferences"]
    LogActivity --> ScheduleCallback["Set Next Follow-Up Reminder: Tomorrow 11:00 AM"]
    ScheduleCallback --> End(["Lead Tracked in Active Sales Pipeline"])
```

---

## Journey 6: Appointment Request → Business Hub Calendar → Showroom VIP Hosting

Customer books a VIP showroom consultation. The appointment synchronizes to the Business Hub calendar, where staff confirm the slot, prepare the jewellery pieces, and update appointment completion status.

```mermaid
flowchart TD
    Start(["Shopper on Storefront (/stores or PDP)"]) --> ClickBook["Click 'Book Showroom Appointment'"]
    ClickBook --> Wizard["Appointment Wizard: Select Type (In-Store VIP Visit / Video Call)"]
    Wizard --> SelectBranch["Select Showroom: Jawed Jewellers Flagship, Patna"]
    SelectBranch --> SelectSlot["Pick Date & Time Slot: Nov 28, 03:00 PM - 04:00 PM"]
    SelectSlot --> EnterDetails["Enter Customer Name, Contact Number, Pieces of Interest"]
    EnterDetails --> ConfirmBooking["Click 'Confirm Appointment'"]
    
    ConfirmBooking --> SaveApt["Save to Supabase 'appointments' Table"]
    SaveApt --> ClientReceipt["Storefront Displays Appointment Confirmation Code (JJ-APT-8920)"]
    
    subgraph Future_Calendar_Integration ["Future Production Integration (Unimplemented)"]
        GoogleSync["Bi-directional Google Calendar / Outlook Exchange Sync"]
        WhatsAppSMS["Automated WhatsApp Reminder Broadcast (24h before)"]
    end
    
    SaveApt -.->|"Deferred"| GoogleSync
    SaveApt -.->|"Deferred"| WhatsAppSMS
    
    SaveApt --> CalendarView["Appointment Appears in /admin/appointments in Purple Badge"]
    CalendarView --> StaffReview["Showroom Manager Reviews Daily Roster"]
    StaffReview --> AssignHost["Assign Host Consultant: Rajesh Verma"]
    AssignHost --> ConfirmStatus["Toggle Status: 'Confirmed'"]
    
    ConfirmStatus --> GuestArrival["Customer Arrives at Showroom on Scheduled Date"]
    GuestArrival --> MarkComplete["Consultant Toggles Status: 'Completed' / 'Converted'"]
    MarkComplete --> End(["Showroom Hospitality Journey Concluded"])
```

---

## Journey 7: Showroom Discovery → Branch Details → Appointment Request

Customer searches for a local showroom, inspects branch amenities and operating hours, and initiates an appointment booking directly from that branch card.

```mermaid
flowchart TD
    Start(["Shopper Navigates to /stores"]) --> SearchStores["Search by City or Pincode (e.g. 'Patna')"]
    SearchStores --> FilterCity["Click City Quick Pill: 'Patna'"]
    FilterCity --> DisplayCards["Filter Showroom Cards to Matching Branch"]
    
    DisplayCards --> InspectBranch["Review Flagship Showroom Card: Address, Hours, Amenities (Bridal Lounge, Valet)"]
    InspectBranch --> BranchActions{"Customer Action"}
    BranchActions -->|"Click 'Get Directions'"| GoogleMaps["Open Google Maps Navigation in New Tab"]
    BranchActions -->|"Click 'Call Showroom'"| PhoneCall["Trigger Device Phone Dialer (tel:+916122200000)"]
    BranchActions -->|"Click 'Book VIP Visit'"| BookModal["Open Appointment Modal with Branch Pre-Selected"]
    
    BookModal --> PrefilledWizard["Wizard Pre-Fills: Flagship Showroom, Patna"]
    PrefilledWizard --> CompleteBooking["Select Slot & Customer Contact -> Confirm"]
    CompleteBooking --> End(["Appointment Routed Directly to Selected Showroom Queue"])
```

---

## Journey 8: Business Hub Product Creation → Storefront Catalogue Visibility

Catalogue administrator creates a new handcrafted jewellery piece in the Business Hub, configures purities and pricing formulas, and verifies its immediate availability on the public storefront.

```mermaid
flowchart TD
    Start(["Catalogue Manager (Farhan Qureshi) on /admin/products"]) --> ClickAdd["Click 'Add New Jewellery Piece'"]
    ClickAdd --> StepGeneral["Step 1: Title ('Virasat Royal Polki Choker'), Slug, Category ('Necklaces')"]
    StepGeneral --> StepSpecs["Step 2: Gross Weight (32.5g), Net Gold 22K (28.2g), Making Charges (₹14,500)"]
    StepSpecs --> StepStones["Step 3: Uncut Diamonds (Polki) Carat (4.50ct), Gemstones (South Sea Pearls)"]
    StepStones --> StepMedia["Step 4: Product Image URLs, Display Sequence"]
    StepMedia --> StepPublish["Step 5: Toggle 'is_active = true' -> Click 'Save Product'"]
    
    StepPublish --> DBWrite["Insert into Supabase 'products' and 'product_variants' Tables"]
    DBWrite --> HubGrid["Product Renders in Business Hub Catalogue Table"]
    
    DBWrite --> StorefrontVisitor["Shopper Browses Storefront at /categories/necklaces"]
    StorefrontVisitor --> SSRLoad["React Router Server-Side Loader Queries Supabase"]
    SSRLoad --> PublicCard["'Virasat Royal Polki Choker' Appears in Public Catalogue Grid"]
    PublicCard --> ClickPublic["Click Card -> PDP Renders with Full Specifications and Real-Time Price"]
    ClickPublic --> End(["New Piece Successfully Published to Customers"])
```

---

## Journey 9: Enquiry Assignment → Follow-Up Timeline → Resolution

Incoming website enquiry is assigned by the showroom manager to an active sales consultant, who conducts multi-touch clienteling and moves the lead to final conversion.

```mermaid
flowchart TD
    Start(["Inbound Enquiry in /admin/leads ('New' Column)"]) --> MgrReview["Showroom Manager (Sunita Mehra) Inspects Lead Card"]
    MgrReview --> OpenAssign["Click 'Assign Consultant'"]
    OpenAssign --> SelectStaff["Select 'Rajesh Verma' Based on Active Workload"]
    SelectStaff --> UpdateAssign["Update 'assigned_to = Rajesh Verma' in Database"]
    
    UpdateAssign --> ConsultantFilter["Rajesh Verma Filters Board by 'My Leads'"]
    ConsultantFilter --> ViewNewLead["Rajesh Opens Customer Card (Ananya Sharma)"]
    ViewNewLead --> DragContacted["Drag Card to 'Contacted' Column"]
    
    DragContacted --> FirstTouch["Rajesh Reaches Out via Phone/WhatsApp"]
    FirstTouch --> LogNote1["Log Note: 'Customer inquiring about 18K Yellow finish. Sent design video.'"]
    
    LogNote1 --> CustomerFeedback{"Customer Response"}
    CustomerFeedback -->|"Wants Showroom Trial"| BookVisit["Rajesh Converts Lead to 'Appointment Scheduled'"]
    CustomerFeedback -->|"Budget Mismatch / Decline"| MarkLost["Select Reason ('Price') -> Move to 'Lost / Closed'"]
    CustomerFeedback -->|"Ready to Purchase"| PlaceOrder["Customer Places Storefront Demo Order"]
    
    BookVisit --> ShowroomVisit["Customer Visits Showroom Lounge on Scheduled Date"]
    ShowroomVisit --> InStoreSale["Customer Confirms Purchase"]
    InStoreSale --> MarkConverted["Drag Card to 'Converted' Column"]
    PlaceOrder --> MarkConverted
    
    MarkConverted --> End(["Lead Converted; Metrics Increment on Executive Dashboard"])
    MarkLost --> End
```

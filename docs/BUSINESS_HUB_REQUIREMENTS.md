# CaratCraft — Business Hub Functional Requirements
## Demonstration Showroom Identity: Jawed Jewellers | Owner: Jawed Web Studio

This document defines the functional requirements, user stories, and acceptance criteria for all 11 core modules of the **Jawed Jewellers Business Hub** back-office operations suite (`/admin/*`).

---

## Module Index

1. [Executive Dashboard & Summary Metrics](#bh-01-executive-dashboard--summary-metrics)
2. [Product Catalogue Management (CRUD)](#bh-02-product-catalogue-management-crud)
3. [Category & Collection Management](#bh-03-category--collection-management)
4. [Customer Records & Profiles (Fictional Data)](#bh-04-customer-records--profiles-fictional-data)
5. [Enquiry & Lead Pipeline Management](#bh-05-enquiry--lead-pipeline-management)
6. [Lead Assignment & Staff Routing](#bh-06-lead-assignment--staff-routing)
7. [Follow-Up Tracking & Activity History](#bh-07-follow-up-tracking--activity-history)
8. [Showroom Appointment & Calendar Management](#bh-08-showroom-appointment--calendar-management)
9. [Branch & Showroom Management](#bh-09-branch--showroom-management)
10. [Salesperson & Staff Profile Management](#bh-10-salesperson--staff-profile-management)
11. [Simulated Demo Order Management & Status Transitions](#bh-11-simulated-demo-order-management)
12. [Reports, Auditability & One-Click Demo Reset](#bh-12-reports-auditability--one-click-demo-reset)

---

### BH-01: Executive Dashboard & Summary Metrics
- **User Story**: As a Showroom Manager or Demonstration Lead, I want a high-level executive dashboard showing key business indicators so that I can monitor showroom footfall, website enquiries, lead conversion performance, and simulated sales.
- **Business Objective**: Provide immediate operational awareness and impress prospective jewellery retail clients during software demonstrations.
- **Preconditions**: User navigates to `/admin`.
- **Main Flow**:
  1. System displays luxury KPI metric cards:
     - *Today's Enquiries*: Count of new leads submitted today (e.g. `12 New (+4 from yesterday)`).
     - *Pending Appointments*: Showroom visits and video calls scheduled for today (e.g. `6 Appointments`).
     - *Lead Conversion Rate*: Ratio of converted leads over total leads (e.g. `34.2%`).
     - *Simulated Demo Revenue*: Cumulative value of orders placed in demonstration mode (e.g. `₹18,45,200`).
  2. Charts & Visualizations:
     - *Lead Pipeline Distribution*: Donut chart showing leads by stage (`New`, `Contacted`, `Appointment Scheduled`, `Converted`, `Lost`).
     - *Revenue by Category*: Bar chart comparing Rings, Necklaces, Solitaires, and Bangles.
     - *Recent High-Intent Enquiries*: Feed of the 5 most recent customer submissions.
  3. Quick Action toolbar provides: `Add Product`, `Book Appointment`, `Export Daily Report`, `Reset Demo Data`.
- **Alternative Flows**: User selects date filter dropdown (`Today`, `Last 7 Days`, `This Month`, `All Time`) -> Dashboard metrics re-calculate reactively.
- **Validation Rules**: All financial amounts formatted in standard Indian numbering system (`₹18,45,200`).
- **Error Handling**: Database query failure renders metric cards in graceful empty state with a "Retry Load" button.
- **Permissions**: Showroom Manager, Admin.
- **Acceptance Criteria**:
  1. Dashboard loads within 1.0 second on modern desktop browsers.
  2. Clicking any KPI card filters and navigates directly to the corresponding module (e.g. clicking "12 Enquiries" navigates to `/admin/leads?status=new`).
  3. Interactive tooltips on all chart bars and pie slices.
- **Dependencies**: Recharts / Chart.js, Supabase PostgREST aggregation RPC or client-side calculation.
- **Demo vs Production**: Demo computes metrics over fictional seed records; production aggregates real live transactions and ERP feeds.

---

### BH-02: Product Catalogue Management (CRUD)
- **User Story**: As a Catalogue Manager, I want to create, inspect, edit, and archive jewellery items, adjusting metal purities, weights, diamond grades, and base making charges so that the online storefront accurately reflects our current craftsmanship.
- **Business Objective**: Maintain an up-to-date luxury jewellery inventory with zero technical friction.
- **Preconditions**: User is logged in to `/admin/products`.
- **Main Flow**:
  1. System renders searchable data table of all jewellery items with columns:
     - Thumbnail image.
     - Title & SKU.
     - Category & Gender.
     - Base Metal Weight (Gross & Net).
     - Price Range (Min - Max).
     - Active Status (Toggle).
     - Actions (`Edit`, `Duplicate`, `Archive`).
  2. Clicking `Add New Jewellery Piece` opens a structured modal wizard:
     - *Step 1 (General)*: Title, Slug, Category, Description, Gender, Collection.
     - *Step 2 (Metal Specs)*: Gross weight, Net gold weight, Supported Purities (14K, 18K, 22K), Supported Tones (Yellow, Rose, White).
     - *Step 3 (Stones)*: Diamond carat, count, clarity options, gemstone details.
     - *Step 4 (Pricing & Making)*: Base making charge rate, promo discount eligibility.
     - *Step 5 (Media)*: Image asset URLs and display ordering.
  3. Clicks `Save Product`.
  4. System validates inputs, commits record to database, displays success toast, and refreshes catalogue table.
- **Alternative Flows**:
  - Toggling `Active Status` switch immediately updates storefront visibility without deleting database record.
- **Validation Rules**: Gross weight must be $\ge$ net gold weight; SKU must be unique; title $\ge 3$ characters.
- **Error Handling**: Duplicate SKU displays inline validation error: "SKU 'JJ-RNG-001' already exists."
- **Permissions**: Catalogue Manager, Admin.
- **Acceptance Criteria**:
  1. Product created in Business Hub reflects on the public storefront (`/categories/:slug`) upon page refresh.
  2. Table supports search by title/SKU and filtering by category.
- **Dependencies**: Supabase `products` and `product_variants` tables.
- **Demo vs Production**: Demo allows modifying synthetic products with instantaneous local DB updates; production will enforce dual-authorization workflow for price overrides.

---

### BH-03: Category & Collection Management
- **User Story**: As a Merchandise Administrator, I want to manage categories and thematic promotional collections so that seasonal campaigns (e.g. Bridal Festive, Valentine's Solitaires) are highlighted on the storefront.
- **Business Objective**: Keep storefront promotions fresh and aligned with Indian festival calendars (Diwali, Dhanteras, Akshaya Tritiya, Wedding Season).
- **Preconditions**: User navigates to `/admin/collections`.
- **Main Flow**:
  1. System renders list of active Collections with banner previews, product counts, and active dates.
  2. User clicks `Create Collection`:
     - Enters Collection Name (e.g. "Rani Sahiba — Royal Kundan Heritage").
     - Slug (`rani-sahiba-heritage`).
     - Tagline ("Centuries of royal artistry handcrafted for the modern bride").
     - Banner image URL.
     - Selects products from catalogue to associate with this collection.
  3. Clicks `Publish Collection`.
  4. Collection immediately appears in homepage carousel and mega-menu.
- **Alternative Flows**: Reordering collections via drag-and-drop updates display sequence on the homepage.
- **Validation Rules**: Collection name and slug must be unique; tagline maximum 120 characters.
- **Error Handling**: Attempting to delete a collection containing active products prompts: "Collection contains 14 items. Dissociate items before deleting."
- **Permissions**: Catalogue Manager, Admin.
- **Acceptance Criteria**:
  1. Published collection displays on homepage within the Curated Collections section.
  2. Empty collections cannot be set to `is_active = true`.
- **Dependencies**: Supabase `collections` and `collection_products` tables.
- **Demo vs Production**: Same behaviour.

---

### BH-04: Customer Records & Profiles (Fictional Data)
- **User Story**: As a Showroom Consultant, I want to access customer profiles with historical enquiries, showroom appointments, wishlisted items, and purchase preferences so that I can provide personalized clienteling.
- **Business Objective**: Deliver high-touch clienteling that turns one-time shoppers into lifelong luxury jewellery patrons.
- **Preconditions**: User navigates to `/admin/customers`.
- **Main Flow**:
  1. Table displays fictional demonstration customers:
     - Customer Name (e.g. "Ananya Sharma", "Vikram Malhotra", "Pooja Singhania").
     - Contact Mobile (Fictional demo numbers: `+91 98765 43210`).
     - City / Locality (e.g. "South Extension, New Delhi").
     - Total Enquiries & Appointments count.
     - Lifetime Demo Value.
  2. Clicking a customer row opens the **360-Degree Client Profile**:
     - Contact & Preference Card: Preferred metal (18KT Yellow Gold), Ring size (Size 12), Anniversary date.
     - Timeline: Chronological log of all interactions (Enquiry submitted -> WhatsApp outreach -> Showroom visit completed).
     - Saved / Wishlisted designs.
     - Order history.
- **Alternative Flows**: Search bar filters customers by name, phone, or city.
- **Validation Rules**: Customer phone numbers must follow synthetic formatting; no real PII stored.
- **Error Handling**: Non-existent customer ID redirects to customer directory.
- **Permissions**: Sales Consultant, Showroom Manager, Admin.
- **Acceptance Criteria**:
  1. Client profile renders full interaction timeline in chronological order.
  2. Quick CTA buttons allow consultant to `Log Call Note` or `Schedule Appointment`.
- **Dependencies**: Supabase `demo_customers` table.
- **Demo vs Production**: Demo operates on 100% synthetic records; production will enforce encrypted PII at rest and customer privacy compliance (DPDP Act).

---

### BH-05: Enquiry & Lead Pipeline Management
- **User Story**: As a Sales Consultant or Manager, I want a visual Kanban board and table view to manage customer leads across stages so that no incoming sales opportunity is missed.
- **Business Objective**: Systematize the jewellery sales conversion funnel and prevent lead leakage.
- **Preconditions**: User navigates to `/admin/leads`.
- **Main Flow**:
  1. System renders **Interactive Lead Kanban Board** with 5 pipeline columns:
     - `1. New Enquiry`: Inbound submissions from website forms.
     - `2. Contacted`: Sales consultant has reached out.
     - `3. Appointment Scheduled`: In-store visit or video call confirmed.
     - `4. Converted`: Order placed or in-store purchase completed.
     - `5. Lost / Closed`: Customer declined or budget mismatch.
  2. Each lead card displays:
     - Customer Name & City.
     - Interested Jewellery Piece & Thumbnail.
     - Estimated Value (e.g. `₹74,850`).
     - Assigned Consultant Avatar.
     - Time in current stage badge (e.g. `2h ago`).
  3. User drags and drops a lead card from `New` to `Contacted`.
  4. System updates lead status, records activity timestamp, and displays prompt to log notes.
- **Alternative Flows**:
  - Switch to Table View: Renders sortable tabular view for bulk actions (Export CSV, Bulk Assign).
- **Validation Rules**: Moving to `Lost` requires selecting a mandatory reason (e.g. Price too high, Out of stock, Decided later, Non-responsive).
- **Error Handling**: Network failure during card drag reverts card to original column with error toast.
- **Permissions**: Sales Consultant (sees assigned), Manager (sees all), Admin.
- **Acceptance Criteria**:
  1. Dragging card updates status in database within `< 100ms`.
  2. Storefront enquiry submission automatically creates card in `New` column without manual refresh.
- **Dependencies**: Drag-and-drop library (dnd-kit / react-beautiful-dnd), Supabase `enquiries` table.
- **Demo vs Production**: Demo uses synthetic lead values; production will incorporate automated WhatsApp messaging on status transition.

---

### BH-06: Lead Assignment & Staff Routing
- **User Story**: As a Showroom Manager, I want to assign incoming leads to specific sales consultants based on product expertise and branch locality so that enquiries are handled by the right expert.
- **Business Objective**: Balance salesperson workload and ensure prompt customer follow-up within 2 hours.
- **Preconditions**: Lead present in `/admin/leads`.
- **Main Flow**:
  1. Manager views unassigned leads in the `New` column (badged `Unassigned`).
  2. Clicks `Assign Consultant` on lead card or detail modal.
  3. Dropdown displays active sales staff with current active lead count (e.g. "Rajesh Verma (Patna - 4 Active)", "Priya Sen (Delhi - 2 Active)").
  4. Manager selects consultant and clicks `Confirm Assignment`.
  5. System assigns lead, logs an activity entry ("Lead assigned to Rajesh Verma by Sunita Mehra"), and notifies consultant dashboard.
- **Alternative Flows**: Lead created with specific branch selection automatically auto-assigns to branch lead queue via round-robin.
- **Validation Rules**: Inactive or on-leave consultants cannot be assigned new leads.
- **Error Handling**: Assignment collision handles gracefully with latest state.
- **Permissions**: Showroom Manager, Admin.
- **Acceptance Criteria**:
  1. Assigned consultant avatar appears on the lead card.
  2. Sales consultant filtering by "My Leads" now includes the assigned record.
- **Dependencies**: Supabase `staff_profiles` and `enquiries` tables.
- **Demo vs Production**: Same behaviour; production will include push notifications to salesperson mobile app.

---

### BH-07: Follow-Up Tracking & Activity History
- **User Story**: As a Sales Consultant, I want to record phone calls, customer feedback, preferred metal designs, and scheduled callbacks so that I maintain continuity throughout the customer relationship.
- **Business Objective**: Build institutional memory and enable seamless handover between showroom staff.
- **Preconditions**: User opens lead detail modal.
- **Main Flow**:
  1. Consultant opens lead detail modal.
  2. Modal displays customer details, product thumbnail, price, and the **Activity Timeline**.
  3. Consultant types note in `Add Activity Note`:
     - Selects Activity Type: `Phone Call`, `WhatsApp Chat`, `Showroom Visit`, `Email`.
     - Selects Outcome: `Connected - Interested`, `Left Voicemail`, `Requested Price Quote`, `Requested Callback`.
     - Sets Next Follow-up Date/Time: e.g. `Tomorrow at 3:00 PM`.
     - Types detailed notes: "Customer likes the 18KT Yellow Gold finish. Inquiring about matching bangles. Sent quote on WhatsApp."
  4. Clicks `Save Note`.
  5. Note is immediately appended to the vertical timeline with consultant name and exact timestamp.
- **Alternative Flows**: Overdue follow-up deadlines flag the card with a red `Follow-up Overdue` warning tag.
- **Validation Rules**: Note text must be $\ge 5$ characters; follow-up date cannot be in the past.
- **Error Handling**: Failed note save displays retry option without losing typed text.
- **Permissions**: Sales Consultant, Showroom Manager, Admin.
- **Acceptance Criteria**:
  1. Timeline entries are immutable once submitted (read-only audit trail).
  2. Overdue indicators update dynamically based on current time.
- **Dependencies**: Supabase `enquiry_activities` table.
- **Demo vs Production**: Same behaviour.

---

### BH-08: Showroom Appointment & Calendar Management
- **User Story**: As a Showroom Consultant or Manager, I want an interactive appointment calendar showing scheduled in-store visits and video calls so that our showroom lounge is prepared for VIP guests.
- **Business Objective**: Provide flawless showroom hospitality and eliminate customer waiting times.
- **Preconditions**: User navigates to `/admin/appointments`.
- **Main Flow**:
  1. System renders calendar view (Day, Week, Month, or List view).
  2. Appointments display color-coded by type:
     - **Purple**: In-Store VIP Showroom Visit.
     - **Teal**: Virtual Video Consultation.
  3. Clicking an appointment card opens appointment drawer:
     - Customer Name, Contact, Branch.
     - Requested Date & Slot (e.g. `Nov 28, 2026 at 03:00 PM`).
     - Pieces of Interest: Thumbnails and titles of jewellery requested for viewing.
     - Status: `Requested`, `Confirmed`, `In-Showroom`, `Completed`, `Cancelled`, `No-Show`.
  4. Consultant toggles status to `Confirmed`.
  5. System logs status update.
- **Alternative Flows**:
  - Reschedule: Consultant drags appointment to a new time slot or edits date -> System updates record.
- **Validation Rules**: Double-booking the same private bridal lounge slot triggers a warning banner.
- **Error Handling**: Conflict detection prevents saving overlapping VIP appointments for the same consultant.
- **Permissions**: Sales Consultant, Showroom Manager, Admin.
- **Acceptance Criteria**:
  1. Appointments booked on the public storefront appear in the calendar in real-time.
  2. Filtering by branch displays only that showroom's calendar.
- **Dependencies**: FullCalendar / Custom React Calendar, Supabase `appointments` table.
- **Demo vs Production**: Demo maintains synthetic calendar; production will synchronize bi-directionally with Google Calendar / Microsoft Outlook.

---

### BH-09: Branch & Showroom Management
- **User Story**: As a Business Hub Administrator, I want to manage our showroom branch profiles, operational hours, consultation amenities, and staff roster so that showroom information is always accurate.
- **Business Objective**: Enable multi-branch retail scalability under the Jawed Jewellers brand.
- **Preconditions**: User navigates to `/admin/settings/branches`.
- **Main Flow**:
  1. System displays list of active branches:
     - *Flagship Showroom — Fraser Road, Patna*.
     - *South Extension Showroom — New Delhi*.
     - *Bandra West Showroom — Turner Road, Mumbai*.
  2. Admin can edit branch details:
     - Branch Name, Code (`JJ-PAT-01`), Address, GPS Coordinates, Contact Phone, Email.
     - Operating hours for weekdays and weekends.
     - Amenities: `Bridal Lounge`, `Old Gold Testing Lab`, `Valet Parking`, `Video Studio`.
     - Active Status toggle.
  3. Clicks `Save Branch`.
- **Alternative Flows**: Admin adds a new branch -> Storefront `/stores` page immediately displays the new showroom.
- **Validation Rules**: Branch code must be unique; operating hours must be valid times.
- **Error Handling**: Attempting to delete a branch with active appointments requires reassigning appointments first.
- **Permissions**: Admin.
- **Acceptance Criteria**:
  1. Edits to branch operating hours immediately reflect on storefront store locator cards.
- **Dependencies**: Supabase `branches` table.
- **Demo vs Production**: Same behaviour.

---

### BH-10: Salesperson & Staff Profile Management
- **User Story**: As a Showroom Manager, I want to manage our sales team profiles, role assignments, and branch associations so that staff have appropriate access to customer leads.
- **Business Objective**: Enforce role-based access control and track sales consultant performance.
- **Preconditions**: User navigates to `/admin/settings/staff`.
- **Main Flow**:
  1. Table displays staff members with Name, Email, Assigned Branch, Role (`sales_consultant`, `manager`, `catalog_admin`, `superadmin`), and Active Status.
  2. Manager clicks `Add Staff Member`:
     - Enters Name: "Amit Roy".
     - Email: `amit.roy@jawedjewellers.demo`.
     - Branch: `Patna Flagship`.
     - Role: `sales_consultant`.
  3. Clicks `Save Staff`.
- **Alternative Flows**: Deactivating staff member prompts to reassign all pending leads.
- **Validation Rules**: Email must be unique; role must be from approved enum.
- **Error Handling**: System prevents self-deactivation of the logged-in user.
- **Permissions**: Showroom Manager (can manage own branch staff), Admin (all branches).
- **Acceptance Criteria**:
  1. Newly added consultant immediately becomes available in the lead assignment dropdown.
- **Dependencies**: Supabase `staff_profiles` table.
- **Demo vs Production**: Demo uses mock staff profiles; production connects to Supabase Auth user provisioning.

---

### BH-11: Simulated Demo Order Management
- **User Story**: As a Showroom Manager or Demonstration Lead, I want to inspect simulated orders placed through the demo storefront, reviewing line items, pricing, delivery addresses, and updating fulfillment statuses so that prospective clients see complete order management in action.
- **Business Objective**: Demonstrate the complete end-to-end e-commerce order lifecycle without real payment processing.
- **Preconditions**: User navigates to `/admin/orders`.
- **Main Flow**:
  1. System renders searchable data table of demo orders:
     - Order Reference (e.g. `JJ-DEMO-2026-0891`).
     - Customer Name (e.g. "Ananya Sharma").
     - Total Order Value (`₹1,24,500`).
     - Items Count (`2 items`).
     - Order Status (`Order Placed`, `Crafting in Workshop`, `Ready for Pickup / Dispatch`, `Delivered`).
     - Order Date & Time.
  2. Clicking an order opens the **Order Inspection Drawer**:
     - Line items with product photo, selected variant (18KT Yellow Gold, Size 14), unit price, making charges, and taxes.
     - Shipping / Delivery details.
     - Simulated Payment Method (Demo UPI / Demo Card).
     - Status transition dropdown: User updates status from `Order Placed` to `Ready for Pickup`.
  3. Clicks `Update Order Status`.
- **Alternative Flows**: Filter orders by status or branch pickup location.
- **Validation Rules**: Status transitions must follow logical lifecycle progression.
- **Error Handling**: Invalid order reference returns 404 drawer.
- **Permissions**: Sales Consultant (view), Manager (update status), Admin.
- **Acceptance Criteria**:
  1. Orders placed on the storefront checkout wizard appear in this table instantly.
  2. Changing status updates the demo tracking page on the storefront (`/checkout/success`).
- **Dependencies**: Supabase `demo_orders` and `demo_order_items` tables.
- **Demo vs Production**: Demo records orders with simulated payment flags; production connects to ERP billing (Tally/SAP) and automated shipping API.

---

### BH-12: Reports, Auditability & One-Click Demo Reset
- **User Story**: As a Demonstration Lead (Imran Jawed), I want to view operational summary reports and have a single-click Demo Data Reset button so that after presenting the platform to a prospective client, I can restore clean baseline data instantly.
- **Business Objective**: Ensure CaratCraft is always presentation-ready for prospective jewellery showroom client pitches.
- **Preconditions**: User navigates to `/admin/settings`.
- **Main Flow (Reports)**:
  1. Reports tab generates tabular summaries: Lead Source Distribution, Average Order Value, Showroom Appointment Completion Rate.
  2. Export button exports clean CSV of demo records.
- **Main Flow (Demo Reset Utility)**:
  1. Admin navigates to `Demo Maintenance` card.
  2. Warning badge displays: "Demo Environment Active — Resetting will clear test orders, reset customer enquiries to default seed records, and restore standard catalogue pricing."
  3. Admin clicks `Reset Demonstration Data`.
  4. System prompts confirmation modal with double-confirmation checkbox.
  5. Admin confirms; system executes seed restoration script, resetting tables to baseline state in `< 500ms`.
  6. Success toast confirms: "Demo data restored successfully. Ready for client presentation."
- **Alternative Flows**: Admin exports backup JSON before triggering reset.
- **Validation Rules**: Demo reset utility is strictly disabled in production builds via environment variable `VITE_DEMO_MODE=true`.
- **Error Handling**: Database error during seed rollback rolls back transaction safely.
- **Permissions**: **Business Hub Administrator ONLY**.
- **Acceptance Criteria**:
  1. Resetting demo data completely purges user-created test orders and enquiries.
  2. Default seed products, categories, branches, and sample leads remain intact.
- **Dependencies**: Seed data restoration script (`lib/seedDatabase.ts`).
- **Demo vs Production**: **Strictly a demonstration utility; completely absent from production builds.**

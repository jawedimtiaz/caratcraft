# CaratCraft — User Personas & Permission Matrix
## Demonstration Showroom Identity: Jawed Jewellers | Owner: Jawed Web Studio

This document defines the primary user personas, their mental models, goals, frustrations, and an explicit permissions matrix that strictly separates **Demo Phase Capabilities** from **Future Production Capabilities**.

---

## 1. Persona Profiles

### Persona 1: Ananya Sharma — The Luxury Retail Shopper (Storefront Visitor)
- **Role**: Public Website Visitor / Prospective Jewellery Customer
- **Demographics**: 29 years old, Tech Professional, resident of New Delhi.
- **Context & Motivation**: Looking for an engagement ring and daily-wear diamond jewellery. Wants high design transparency, certified gold purity (BIS Hallmark), diamond clarity details, and convenient showroom consultation.
- **Goals**:
  - Browse curated collections and filter by budget, metal tone, and ring size.
  - Customize gold purity (14K vs 18K) and diamond grade (SI vs VVS) with instant price recalculation.
  - Check simulated delivery timeline for her pincode (`110001`).
  - Book an in-store VIP appointment at the Jawed Jewellers showroom.
- **Frustrations**:
  - Hidden making charges, opaque diamond grading, complicated return policies, and sluggish mobile browsing.
- **Demo Scope**: Can freely navigate, filter, customize variants, manage a persistent wishlist and demo cart, check mock pincodes, submit enquiries, and book appointments.

### Persona 2: Vikram Malhotra — The Registered Customer (Future Production Persona)
- **Role**: Authenticated Storefront Account Holder
- **Demographics**: 36 years old, Business Executive, repeat jewellery investor.
- **Context & Motivation**: Enrolled in the Jawed Jewellers "Swarna Sanchay" gold savings scheme. Wants order history tracking, saved delivery addresses, and digital gold balance inspection.
- **Goals**:
  - Log in via OTP/SSO, manage saved addresses, track dispatched orders with courier tracking IDs.
  - Pay monthly gold scheme installments and view accumulated demo gold weight.
- **Frustrations**:
  - Fragmented order updates and manual billing receipts.
- **Demo Scope vs Future Production**:
  - *Demo Phase*: Simulated authentication with mock profiles (`Ananya Sharma`, `Vikram Malhotra`); orders and wishlists stored in browser state / demo DB without real OTP SMS.
  - *Future Production*: Live Supabase Auth with SMS OTP via Twilio/Gupshup, payment gateway tokenization, and real KYC validation.

### Persona 3: Rajesh Verma — The Showroom Sales Consultant (Business Hub User)
- **Role**: Retail Jewellery Sales Consultant
- **Demographics**: 32 years old, 7 years in luxury jewellery retail at Jawed Jewellers Flagship Showroom.
- **Context & Motivation**: Assigned to handle high-intent leads generated through the website (pincode lookups, video consultation requests, and appointment bookings).
- **Goals**:
  - Review incoming customer leads assigned to him on the Business Hub Kanban pipeline.
  - Log follow-up activities (WhatsApp call attempted, customer preferred 18KT yellow gold, requested video call).
  - Confirm showroom appointment slots and update lead status from `New` to `Appointment Scheduled` to `Converted`.
- **Frustrations**:
  - Lost leads on physical notebooks, lack of product context when calling customers.
- **Demo Scope**: Full interactive access to the Lead Pipeline (`/admin/leads`), Appointment Calendar (`/admin/appointments`), and activity logging for demo records.

### Persona 4: Sunita Mehra — The Showroom Manager (Business Hub Manager)
- **Role**: Store General Manager (Flagship Showroom)
- **Demographics**: 44 years old, oversees showroom operations, sales staff, and VIP client appointments.
- **Context & Motivation**: Needs real-time visibility into daily footfall appointments, salesperson follow-up discipline, and showroom lead conversion ratios.
- **Goals**:
  - Monitor the Executive Dashboard (`/admin`) for daily KPIs (Pending Appointments, Unassigned Leads, Simulated Revenue).
  - Reassign leads among sales consultants based on workload.
  - Review branch performance and manage salesperson profiles.
- **Frustrations**:
  - Inability to hold sales team accountable for missed follow-up deadlines.
- **Demo Scope**: Access to showroom KPI charts, branch management, salesperson assignment, and order review.

### Persona 5: Farhan Qureshi — The Catalogue & Product Manager (Business Hub Administrator)
- **Role**: Merchandise & Catalogue Administrator
- **Demographics**: 35 years old, coordinates with master goldsmiths and diamond cutters.
- **Context & Motivation**: Manages the jewellery catalog, metal variant definitions, diamond specifications, base making charges, and promotional collection tags.
- **Goals**:
  - Create, update, or archive jewellery products in the Business Hub (`/admin/products`).
  - Configure multi-axis variants (gross weight, net gold weight, diamond carat, stone setting).
  - Update daily demo gold benchmark rates (e.g. 24K: ₹7,800/g) to recalculate catalogue prices.
- **Frustrations**:
  - Tedious inventory updates and mismatched product specs on the storefront.
- **Demo Scope**: Full CRUD on synthetic demonstration products, categories, collections, and pricing rules.

### Persona 6: Imran Jawed — The Business Hub Administrator & Demonstration Lead
- **Role**: Agency Owner / System Administrator (Jawed Web Studio)
- **Demographics**: 38 years old, Solution Architect presenting CaratCraft to prospective jewellery retail clients.
- **Context & Motivation**: Demonstrating a turnkey e-commerce and CRM platform to jewellery showroom owners. Needs the ability to run live walkthroughs, generate sample leads, simulate checkout, and reset all demo data with a single click.
- **Goals**:
  - Showcase seamless omnichannel flows (Storefront -> CRM -> Appointment).
  - Trigger one-click Demo Data Reset (`/admin/settings`) to restore clean demonstration records after a client pitch.
- **Frustrations**:
  - Leftover test data cluttering client presentations.
- **Demo Scope**: Complete administrative authority, including the One-Click Demo Reset utility and system audit logs.

---

## 2. Role-Based Permissions Matrix

The following matrix distinguishes permissions across all user roles, explicitly highlighting **Demo Behaviour** versus **Future Production Enforcement**:

| Functional Domain / Action | Shopper (Visitor) | Registered Customer | Sales Consultant | Showroom Manager | Catalogue Manager | Business Hub Admin | Demo Enforcement Mechanism | Future Production Enforcement |
|---|---|---|---|---|---|---|---|---|
| **Browse Catalogue & Filter** | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | Public access via React Router SSR loaders. | Public CDN edge caching rules. |
| **PDP Customization & Pricing**| ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | Client-side pricing engine recalculation. | Edge-validated server pricing. |
| **Manage Wishlist & Cart** | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | Browser LocalStorage + Cookie persistence. | Synced to Supabase `cart_items` table. |
| **Simulated Delivery Checker** | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | Client-side mock Indian pincode database. | Live Postal/Logistics API (Delhivery/BlueDart). |
| **Submit Enquiry / Booking** | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | Form creates demo record in Supabase `leads`. | Rate-limited POST with hCaptcha/Turnstile. |
| **Simulated Demo Checkout** | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | ALLOWED | Simulated checkout wizard; no real payment. | Live Razorpay/Stripe checkout session. |
| **View Customer Account** | DENIED | ALLOWED (Demo) | ALLOWED | ALLOWED | ALLOWED | ALLOWED | Demo profile switcher (`Ananya` / `Vikram`). | Supabase Auth JWT + RLS `auth.uid() = customer_id`. |
| **View Executive Dashboard** | DENIED | DENIED | DENIED | ALLOWED | DENIED | ALLOWED | Protected route `/admin`; mock session check. | Supabase RLS role check: `manager` or `admin`. |
| **View Assigned Leads** | DENIED | DENIED | ALLOWED (Assigned) | ALLOWED (All) | DENIED | ALLOWED (All) | Filtered in UI by `salesperson_id`. | Postgres RLS: `staff_id = auth.uid()` or role = manager. |
| **Update Lead Stage & Notes** | DENIED | DENIED | ALLOWED | ALLOWED | DENIED | ALLOWED | Saves to Supabase `enquiry_activities`. | Postgres RLS write policy with staff audit log. |
| **Manage Appointments** | DENIED | DENIED | ALLOWED | ALLOWED | DENIED | ALLOWED | Interactive calendar with status toggle. | Bi-directional Google Calendar/Outlook sync. |
| **Catalogue CRUD (Products)** | DENIED | DENIED | DENIED | DENIED | ALLOWED | ALLOWED | Protected form at `/admin/products`. | Postgres RLS: `role in ('catalog_admin', 'superadmin')`. |
| **Update Benchmark Gold Rates**| DENIED | DENIED | DENIED | ALLOWED | ALLOWED | ALLOWED | Modal updating demo rates in mock settings. | Role-gated cron or secure ERP webhook. |
| **Manage Branches & Staff** | DENIED | DENIED | DENIED | ALLOWED (Branch) | DENIED | ALLOWED (All) | Table management at `/admin/settings/staff`. | Postgres RLS with multi-branch tenant scoping. |
| **One-Click Demo Data Reset** | DENIED | DENIED | DENIED | DENIED | DENIED | ALLOWED | Button at `/admin/settings` executing seed SQL. | **DISABLED IN PRODUCTION** (Safe demo tool only). |

---

## 3. Demo vs Future Production Boundaries Summary

> [!IMPORTANT]
> - **Demo Mode Transparency**: In the demo version of CaratCraft, all Business Hub routes (`/admin/*`) provide a demo role selector banner (allowing the user to switch seamlessly between *Sales Consultant*, *Showroom Manager*, and *Admin* for demonstration purposes).
> - **Zero PII Storage**: All customer names, contact numbers, and postal addresses are synthetic demonstration records.
> - **Zero Real Payment Processing**: Checkout flows strictly terminate in a mock confirmation screen with a simulated order reference (e.g. `JJ-DEMO-2026-0891`).

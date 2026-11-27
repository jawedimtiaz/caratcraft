# Feature Requirements Specification

This document details the functional and non-functional requirements for the CaratCraft (Jawed Jewellers) demonstration platform.

---

## 1. Storefront Functional Requirements (Consumer Experience)

### 1.1 Global Header & Navigation
- **Branding**: Displays "Jawed Jewellers" luxury logo with tagline "Crafted Elegance".
- **Mega-Menu**:
  - Hierarchical categories: Rings (Engagement, Daily Wear, Cocktail), Earrings (Studs, Drops, Hoops), Necklaces & Pendants, Solitaires, Men's Jewellery.
  - Quick filters in menu: "Under ₹25,000", "Bestsellers", "New In Showroom".
- **Search Bar**: Sticky search input with instant suggestion dropdown showing matched products and category suggestions.
- **Action Icons**: Quick links for Wishlist (with badge count), Cart (with badge count), and Store Locator / Appointment Booking.

### 1.2 Homepage Experience
- **Hero Showcase**: High-impact luxury carousel showcasing hero demonstration collections.
- **Curated Collections Grid**: Quick navigation tiles for "Solitaire Collection", "Wedding Masterpieces", "Lightweight Daily Diamonds".
- **Bestsellers Carousel**: Interactive product card slider with hover image swap, wishlist toggle, and quick specification highlights.
- **Trust Badges**: Demonstration badges: "100% Certified Diamonds", "BIS Hallmarked Gold", "Free Insured Delivery (Demo)", "Lifetime Exchange".
- **Showroom Consultation Banner**: Call-to-action for scheduling an in-store viewing at Jawed Jewellers.

### 1.3 Product Listing Page (PLP)
- **Faceted Sidebar Filter**:
  - Price Range (slider / preset buckets).
  - Metal Type (Yellow Gold, Rose Gold, White Gold, Platinum).
  - Gold Purity (14K, 18K, 22K).
  - Gemstone / Diamond Weight (e.g. 0.05ct - 0.25ct, 0.25ct - 0.50ct, 1.00ct+).
  - Gender (Women, Men, Unisex).
- **Sorting Controls**: Popularity, Price: Low to High, Price: High to Low, New Arrivals.
- **Product Card**:
  - Primary image with secondary hover view.
  - Product title, metal type, diamond weight indicator.
  - Formatted demo price in INR (₹) with strike-through MRP and discount badge.
  - Wishlist quick-toggle button.

### 1.4 Product Detail Page (PDP)
- **Gallery**: Multi-angle image preview with zoom capability and thumbnail selector.
- **Variant Selectors**:
  - Metal Selection: 14K Yellow Gold, 18K Yellow Gold, 18K Rose Gold, 18K White Gold, 950 Platinum. Dynamic price adjustment based on metal selection.
  - Size Selector: Ring size guide with selector (Size 8 to Size 22).
- **Price Breakdown Modal**: Transparent breakdown showing Gold Value, Diamond Value, Making Charges, and Simulated GST (3%).
- **Delivery Estimator**: Pincode input validating against simulated 6-digit Indian PIN codes, displaying estimated delivery window (e.g. "Order now for delivery by Friday").
- **Specification Matrix**: Tabulated details: Gross Weight (g), Net Gold Weight (g), Diamond Clarity (VVS-VS), Diamond Color (G-H), Certificate Authority (IGI / SGL / BIS).
- **Primary Actions**: "Add to Cart", "Book Showroom Appointment", "Enquire on WhatsApp (Simulated)".

### 1.5 Wishlist & Cart
- **Wishlist**: Displays saved items with one-click "Move to Cart" and "Remove".
- **Cart Drawer / Page**: Line item summaries with selected metal and size, quantity adjuster, order subtotal, simulated coupon discount box, and "Proceed to Checkout" flow.
- **Simulated Checkout**: Simulated multi-step delivery address entry, simulated payment options (UPI, Card, NetBanking, Pay-at-Store), and confirmation screen with sample Order ID.

---

## 2. Business Hub Requirements (Showroom Management)

### 2.1 Dashboard Overview
- **Metric Cards**:
  - Total Enquiries (Today / Week).
  - Showroom Appointments Scheduled.
  - Active Catalog Items.
  - Demonstration Order Value.
- **Activity Feed**: Real-time log of recent enquiries, customer appointment requests, and simulated orders.

### 2.2 Catalogue Management
- **Item Listing**: Searchable, paginated table of all jewellery items with thumbnail, SKU, category, base gold weight, and price.
- **Item Editor**: Form to add or update items, configure metal/purity options, upload image references, and set featured status.
- **Archive / Restore**: Ability to soft-delete items without breaking historical orders.

### 2.3 Lead & Enquiry Pipeline
- **Kanban Pipeline**: Columns: New Lead -> Contacted -> Showroom Visit Scheduled -> Quotation Provided -> Won -> Lost.
- **Enquiry Details Modal**: Customer contact information (demo), interested product SKU, source (PDP enquiry, WhatsApp button, appointment form), follow-up date picker, and salesperson notes.

### 2.4 Appointment Management
- **Calendar & List View**: Filter by Date, Branch, Consultant, and Status (Pending, Confirmed, Completed, Cancelled).
- **Appointment Actioning**: Update status, assign salesperson, and record consultation notes.

### 2.5 Demonstration Controls
- **Demo Mode Banner**: Clear persistent watermark "CaratCraft — Demo Environment for Jawed Jewellers".
- **Reset Demo Data**: Administrative utility to reset enquiries, appointments, and orders back to initial demonstration seed data.

---

## 3. Non-Functional Requirements

| Category | Requirement | Target |
|---|---|---|
| **Performance** | Time to First Byte (TTFB) on edge CDN | < 150ms globally |
| **Lighthouse** | Performance, Accessibility, Best Practices, SEO | Score >= 90 across all categories |
| **Responsiveness** | Responsive viewport breakpoints | Mobile (360px+), Tablet (768px+), Desktop (1024px+) |
| **Accessibility** | Semantic HTML, ARIA tags, keyboard navigation | WCAG 2.1 Level AA compliant |
| **Security** | Secrets handling, RLS, sanitized inputs | Zero credentials committed; OWASP Top 10 compliance |

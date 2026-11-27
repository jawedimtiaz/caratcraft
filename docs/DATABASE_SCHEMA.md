# Database Schema & Data Dictionary

This document defines the relational database architecture designed for CaratCraft on **Supabase PostgreSQL**.

> [!IMPORTANT]
> **Status in Phase 1**: Schema planning only. **No database has been provisioned** or connected during Phase 1, in adherence to strict project boundaries.

---

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : categorizes
    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    PRODUCTS ||--o{ PRODUCT_IMAGES : displays
    METAL_PURITIES ||--o{ PRODUCT_VARIANTS : specifies
    PRODUCTS ||--o{ PRODUCT_GEMSTONES : contains
    GEMSTONES ||--o{ PRODUCT_GEMSTONES : details
    DEMO_CUSTOMERS ||--o{ ENQUIRIES : initiates
    DEMO_CUSTOMERS ||--o{ APPOINTMENTS : books
    DEMO_CUSTOMERS ||--o{ DEMO_ORDERS : places
    BRANCHES ||--o{ APPOINTMENTS : hosts
    BRANCHES ||--o{ STAFF_PROFILES : employs
    STAFF_PROFILES ||--o{ ENQUIRY_ACTIVITIES : logs
    ENQUIRIES ||--o{ ENQUIRY_ACTIVITIES : tracks
    DEMO_ORDERS ||--o{ DEMO_ORDER_ITEMS : contains
    PRODUCTS ||--o{ DEMO_ORDER_ITEMS : references
```

---

## 2. Table Specifications & Constraints

### 2.1 Catalogue Entities

#### `categories`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, default `gen_random_uuid()` | Unique identifier |
| `name` | `TEXT` | NOT NULL | Category name (e.g., Rings, Earrings) |
| `slug` | `TEXT` | NOT NULL, UNIQUE | URL slug (e.g., `rings`, `earrings`) |
| `description` | `TEXT` | NULL | Category description for SEO |
| `image_url` | `TEXT` | NULL | Banner / thumbnail URL |
| `parent_id` | `UUID` | FK `categories(id)`, NULL | For hierarchical subcategories |
| `display_order`| `INT` | default 0 | Ordering in menus |
| `created_at` | `TIMESTAMPTZ` | default `now()` | Creation timestamp |

#### `products`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, default `gen_random_uuid()` | Product identifier |
| `category_id` | `UUID` | FK `categories(id)`, NOT NULL | Category association |
| `sku` | `TEXT` | NOT NULL, UNIQUE | Product SKU (e.g. `JJ-RNG-001`) |
| `title` | `TEXT` | NOT NULL | Product display title |
| `slug` | `TEXT` | NOT NULL, UNIQUE | URL slug |
| `description` | `TEXT` | NOT NULL | Marketing and product copy |
| `gender` | `TEXT` | CHECK in (`women`, `men`, `unisex`)| Target recipient |
| `base_gross_weight_g` | `DECIMAL(6,3)`| NOT NULL | Total jewellery weight in grams |
| `base_net_gold_weight_g`| `DECIMAL(6,3)`| NOT NULL | Pure metal weight in grams |
| `making_charges_inr` | `DECIMAL(10,2)`| default 0 | Making charges |
| `is_featured` | `BOOLEAN` | default false | Featured on homepage |
| `is_active` | `BOOLEAN` | default true | Active catalog listing |
| `created_at` | `TIMESTAMPTZ` | default `now()` | Record creation timestamp |

#### `metal_purities`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, default `gen_random_uuid()` | Purity identifier |
| `metal_type` | `TEXT` | CHECK in (`yellow_gold`, `rose_gold`, `white_gold`, `platinum`) | Metal type |
| `purity_label`| `TEXT` | NOT NULL | Display label (e.g. `14K`, `18K`, `22K`, `950 Plat`) |
| `fineness` | `DECIMAL(4,3)` | NOT NULL | Purity ratio (e.g. 0.750 for 18K) |

#### `product_variants`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, default `gen_random_uuid()` | Variant identifier |
| `product_id` | `UUID` | FK `products(id)`, NOT NULL | Product reference |
| `metal_purity_id`| `UUID` | FK `metal_purities(id)`, NOT NULL| Metal reference |
| `size_label` | `TEXT` | NULL | Size specification (e.g. `14`, `16`) |
| `calculated_price_inr` | `DECIMAL(10,2)` | NOT NULL | Calculated variant demo price |
| `stock_status`| `TEXT` | default `in_stock` | `in_stock`, `made_to_order` |

---

### 2.2 Showroom Operations Entities

#### `branches`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, default `gen_random_uuid()` | Branch identifier |
| `name` | `TEXT` | NOT NULL | Showroom branch name |
| `city` | `TEXT` | NOT NULL | City location |
| `address` | `TEXT` | NOT NULL | Full showroom address |
| `phone` | `TEXT` | NOT NULL | Contact telephone (demo) |
| `email` | `TEXT` | NOT NULL | Contact email (demo) |

#### `enquiries`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, default `gen_random_uuid()` | Enquiry identifier |
| `customer_name`| `TEXT` | NOT NULL | Demo customer name |
| `customer_phone`|`TEXT` | NOT NULL | Demo phone number |
| `customer_email`|`TEXT` | NULL | Demo email |
| `product_id` | `UUID` | FK `products(id)`, NULL | Enquired jewellery piece |
| `source` | `TEXT` | NOT NULL | `pdp_form`, `whatsapp_button`, `header` |
| `status` | `TEXT` | default `new` | `new`, `contacted`, `appointment`, `converted`, `lost` |
| `assigned_staff_id`| `UUID` | FK `staff_profiles(id)`, NULL| Assigned salesperson |
| `next_followup_at`| `TIMESTAMPTZ`| NULL | Follow-up deadline |
| `created_at` | `TIMESTAMPTZ` | default `now()` | Enquiry timestamp |

#### `appointments`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | PK, default `gen_random_uuid()` | Appointment identifier |
| `branch_id` | `UUID` | FK `branches(id)`, NOT NULL | Showroom location |
| `customer_name`| `TEXT` | NOT NULL | Customer name |
| `customer_phone`|`TEXT` | NOT NULL | Customer phone |
| `appointment_type`|`TEXT` | CHECK in (`in_store`, `video_call`)| Consultation type |
| `scheduled_at`| `TIMESTAMPTZ` | NOT NULL | Appointment date & time |
| `status` | `TEXT` | default `scheduled` | `scheduled`, `completed`, `cancelled` |
| `notes` | `TEXT` | NULL | Consultant notes |

---

## 3. Row Level Security (RLS) Policy Architecture

To ensure strict data security and tenant isolation:
1. **Public Read Policies**:
   - `categories`, `products`, `product_variants`, `product_images`, `branches`: Open to `anon` and `authenticated` roles for active records (`is_active = true`).
2. **Public Insert Policies**:
   - `enquiries`, `appointments`, `demo_orders`: Insert permitted for `anon` role (subject to strict payload validation).
3. **Staff-Only Policies**:
   - Full CRUD on `enquiries`, `appointments`, `staff_profiles`, `demo_orders`, and `products` restricted to `authenticated` users possessing the `staff` or `manager` role in `staff_profiles`.

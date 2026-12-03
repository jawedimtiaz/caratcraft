# CaratCraft — Project Handoff Record

**Handoff Date:** 3 December 2026 (`2026-12-03`)  
**Repository:** `jawedimtiaz/caratcraft`  
**Observed Local Branch:** `fix/phase-7-1-product-consistency`  
**Observed Local `HEAD`:** `e3419d9e0b710b40841cb2be87f1915847fbf2a7`  
**Parent / `main` (`origin/main`) Baseline:** `ac0ae7d0bdf21f05bc1203985feecdcfa5387849`  
**Document Purpose:** Durable continuation record so architecture review, decision sign-off, and bounded implementation can resume accurately after a ChatGPT conversation or context limit.

> [!IMPORTANT]
> This is a documentation-only handoff snapshot. No application source code, test files, dependencies, or deployment state were changed in creating this file. Historical snapshots such as [CARATCRAFT_CURRENT_STATUS.md](file:///c:/Users/user/Projects/caratcraft/docs/CARATCRAFT_CURRENT_STATUS.md) (dated 29 November 2026 on `phase-6.5.6-audit`) reflect earlier checkpoints and must not be treated as current state.

---

## 1. Evidence and Status Discipline

Every statement in this handoff belongs strictly to one of the following six categories:

| Category | Definition & Scope in This Document |
|---|---|
| **Verified Implementation** | Code/commits verified in the local Git repository at `HEAD` `e3419d9e0b710b40841cb2be87f1915847fbf2a7` (`fix/phase-7-1-product-consistency`) and `ac0ae7d0bdf21f05bc1203985feecdcfa5387849` (`main`). |
| **Reported Test Results (Commit-Bound)** | Validation results previously reported for the DEF-002 Stage 1 checkpoint (`e3419d9e0b710b40841cb2be87f1915847fbf2a7`); **not** re-executed during this documentation-only task and **not** applicable to later or proposed changes. |
| **Read-Only Investigation Findings** | Findings established by read-only code inspection and live audit/reproduction in [LIVE_FUNCTIONAL_AUDIT.md](file:///c:/Users/user/Projects/caratcraft/docs/LIVE_FUNCTIONAL_AUDIT.md) and [PHASE_7_1_PRODUCT_CONSISTENCY_INVESTIGATION.md](file:///c:/Users/user/Projects/caratcraft/docs/PHASE_7_1_PRODUCT_CONSISTENCY_INVESTIGATION.md). |
| **Approved Design Decisions** | Architecture and policy directions approved for DEF-003 (Section 7); **not** completed implementation. |
| **Proposed Implementation** | The read-only DEF-003 Stage 2 proposal reviewed on 3 December 2026 (Section 9); zero files changed, zero tests executed, **not** yet authorised for implementation. |
| **Unresolved Decisions** | The four open approval questions from the Stage 2 proposal (Section 9.2) that must be resolved before Stage 2 implementation begins. |

---

## 2. Project Identity and Boundaries

| Field | Value |
|---|---|
| **Project** | CaratCraft |
| **Owner** | Jawed Web Studio |
| **Demonstration Showroom** | Jawed Jewellers |
| **Repository** | `jawedimtiaz/caratcraft` (`https://github.com/jawedimtiaz/caratcraft.git`) |
| **Demo URL** | `https://lab.jawed.co.in/jawedjeweller/` |
| **Cloudflare Worker** | `caratcraft` |

### Technology Baseline
Verified from [package.json](file:///c:/Users/user/Projects/caratcraft/package.json):
- **UI Framework:** React 19 (`19.3.1`)
- **Routing / SSR:** React Router Framework Mode v8 (`8.5.3`)
- **Build Tool:** Vite 8 (`8.0.3`)
- **Language:** TypeScript 5.9 (`5.9.3`)
- **Styling:** Tailwind CSS v4 (`4.2.2`, `@tailwindcss/vite`)
- **Edge Runtime:** Cloudflare Workers (`@cloudflare/vite-plugin` `1.70.2`, `wrangler` `4.168.0`)
- **Testing & Lint:** Playwright (`1.65.1`), ESLint (`10.15.0`)
- **Planned Persistence (Not Implemented):** Supabase PostgreSQL is planned only and must not be represented as an implemented integration unless verified.

### Hard Project Boundaries
- Keep CaratCraft strictly independent of all other Jawed Web Studio and client repositories.
- Use fictional products, customers, branches, prices, and business records only.
- Do not introduce production deployment, paid services, real payment gateways, external WhatsApp messaging, or live billing integrations without explicit approval.
- Do not copy proprietary CaratLane assets, code, content, or branding.
- Never commit secrets, tokens, private keys, credentials, or `.env` files.

---

## 3. Governance and Roles

| Role / Tool | Responsibility |
|---|---|
| **ChatGPT** | Architecture, research, requirements, technical review, documentation, and QA oversight. |
| **Antigravity** | Primary implementation agent and local test runner. |
| **Google AI Studio** | Primarily UI and design experimentation. |
| **GitHub** | Version control and review (`jawedimtiaz/caratcraft`). |

### Controlled Delivery Process
Every phase follows the controlled sequence defined in [PROJECT_INSTRUCTIONS.md](file:///c:/Users/user/Projects/caratcraft/PROJECT_INSTRUCTIONS.md):
1. Research
2. Requirements & acceptance criteria
3. Architecture
4. Bounded implementation
5. Local testing
6. Security & code review
7. Commit
8. CI checks
9. Verification
10. Documentation

**Non-negotiable governance rule:** Never claim a phase, fix, test pass, or deployment complete without direct evidence.

---

## 4. Verified Implementation Checkpoint (DEF-002 Stage 1)

Verified in the local Git repository on 3 December 2026:

- **Branch:** `fix/phase-7-1-product-consistency`
- **Commit SHA:** `e3419d9e0b710b40841cb2be87f1915847fbf2a7`
- **Commit Message:** `fix(homepage): enforce canonical featured product identity`
- **Parent Commit:** `ac0ae7d0bdf21f05bc1203985feecdcfa5387849` (`origin/main`, `main` — `fix(hydration): self-host fonts to prevent Cloudflare edge mismatch`)
- **Scope:** DEF-002 Stage 1 was committed locally on `fix/phase-7-1-product-consistency`.
- **Files in Commit `e3419d9e0b710b40841cb2be87f1915847fbf2a7`** (verified via `git show --stat`):
  - `app/components/home/FeaturedProducts.tsx`
  - `app/data/homepage.ts`
  - `tests/homepage.spec.ts`
- **Reported Validation for This Checkpoint** *(historical report tied strictly to commit `e3419d9e0b710b40841cb2be87f1915847fbf2a7`; not re-run during this documentation task)*:
  - Typecheck, lint, and production build reported passing.
  - Targeted Playwright suite reported: **104 passed, 0 failed, 0 skipped**.
  - These results apply **only** to the Stage 1 checkpoint (`e3419d9e0b710b40841cb2be87f1915847fbf2a7`), not to any later, uncommitted, or proposed changes.
- **Push / Merge / Deployment Status:** Local Git evidence confirms `main` and `origin/main` remain at `ac0ae7d0bdf21f05bc1203985feecdcfa5387849`; no push, merge, or deployment was performed as part of the Stage 1 checkpoint.

---

## 5. Existing Working-Tree Changes (Pre-Existing, Uncommitted)

Mandatory `git status --short --branch` inspection prior to creating this handoff document observed the following pre-existing working-tree state on `fix/phase-7-1-product-consistency`:

### Modified Files (Unstaged)
- `AGENTS.md`
- `PROJECT_INSTRUCTIONS.md`
- `docs/TESTING_AND_QA.md`
- `worker-configuration.d.ts`

### Untracked Files
- `docs/LIVE_FUNCTIONAL_AUDIT.md`
- `docs/PHASE_7_1_PRODUCT_CONSISTENCY_INVESTIGATION.md`

> [!NOTE]
> All six items above are pre-existing local work. They were **not** part of commit `e3419d9e0b710b40841cb2be87f1915847fbf2a7`, were **not** modified, staged, or committed in this handoff task, and remain preserved in the working tree.

---

## 6. Defect Status & DEF-003 Problem Statement

### 6.1 Prior Defect Closure — DEF-001
- **DEF-001** (Uncaught React hydration mismatch / `Minified React error #418` across HTML routes) is recorded as **resolved/closed** based on prior project evidence (`main` commit `ac0ae7d0bdf21f05bc1203985feecdcfa5387849`: `fix(hydration): self-host fonts to prevent Cloudflare edge mismatch`, and Phase `P7.1` in [IMPLEMENTATION_TRACKER.md](file:///c:/Users/user/Projects/caratcraft/docs/IMPLEMENTATION_TRACKER.md)).
- Do not reopen DEF-001 without fresh reproduction evidence.

### 6.2 DEF-003 Read-Only Investigation Findings
Summarised from [PHASE_7_1_PRODUCT_CONSISTENCY_INVESTIGATION.md](file:///c:/Users/user/Projects/caratcraft/docs/PHASE_7_1_PRODUCT_CONSISTENCY_INVESTIGATION.md) and [LIVE_FUNCTIONAL_AUDIT.md](file:///c:/Users/user/Projects/caratcraft/docs/LIVE_FUNCTIONAL_AUDIT.md) (read-only code inspection + live Playwright reproduction against `https://lab.jawed.co.in/jawedjeweller/`):

1. **Homepage vs Bag/PDP Price Inconsistency:** Homepage featured product prices and Bag/PDP calculated prices are inconsistent (DEF-002 Stage 1 addressed featured card identity binding to `SYNTHETIC_CATALOGUE_PRODUCTS`; the underlying divergence between static `CatalogueProduct.price` and calculated Bag/PDP pricing remains part of DEF-003, and `HomeHero.tsx` hardcoded showcase pricing was also noted separately in the investigation).
2. **`VVS-EF` Type & Map Omission:** `VVS-EF` exists in catalogue specifications (`app/data/catalogue.ts`, e.g. `prod-e01` *Noor Solitaire Stud Earrings*) but is absent from the `DiamondQuality` union type (`"FG-SI" | "GH-VS" | "VVS"` in `app/types/product-detail.ts`) and related exhaustive maps.
3. **Five Identity Collisions in `DETAILED_PRODUCTS`:** Five of the six `DETAILED_PRODUCTS` records in `app/data/product-detail.ts` collide on `id` and `sku` with different products in `SYNTHETIC_CATALOGUE_PRODUCTS` (`prod-r06`, `prod-s01`, `prod-e01`, `prod-n01`, `prod-b01`).
4. **Destructive Fallback Product Generator:** For the 39 non-flagship catalogue products, the `getProductDetailBySlug()` fallback generator (`app/data/product-detail.ts`) fabricates or drops supported variant attributes—hardcoding `FG-SI` / `["FG-SI", "GH-VS"]` and `0.2 ct`, overwriting `VVS-EF` and dropping Platinum/other catalogue attributes, while emitting only 1 variant alongside multiple advertised `supportedMetals` and `supportedPurities`.
5. **Silent `variants[0]` Fallback:** Several product, Quick Config, cart, and wishlist resolution paths (`QuickConfigModal`, `ProductDetailPage`, `CartContext`) silently fall back to `variants[0]` when an unsupported combination is selected, causing `PriceBreakdown` to display rates for `variants[0]` while `ProductSpecifications` stays static.
6. **Cross-Surface Price & GST Split:** Price and GST presentation differs across surfaces—Catalogue, Compare, and Wishlist display static `CatalogueProduct.price`, Quick Config and Bag line items display pre-GST `priceBreakup.subtotal`, and PDP displays GST-inclusive `priceBreakup.totalPrice` (including 3% simulated GST).

---

## 7. Approved Architecture Decisions (Design Direction Only — Not Implemented)

The following decisions are **approved design directions** for DEF-003. None of these changes have been implemented yet.

### 7.1 Pricing and Tax
- **Option A selected:** `CatalogueProduct.price` values are the authoritative default **pre-GST** selling prices.
- Keep the simulated GST rate at **3%** unless separately approved.
- Show pre-GST selling prices consistently across shopping surfaces.
- Disclose GST separately and show the final GST-inclusive total in the order summary.
- Do **not** invent making charges, metal rates, diamond rates, gemstone values, or discounts to force a formula to match catalogue prices.
- Define variant price adjustments explicitly and traceably.

### 7.2 Diamond Grade
- Preserve `VVS-EF` as a distinct grade.
- Do **not** silently convert `VVS-EF` to `VVS`.
- Do **not** invent a `VVS-EF` pricing rate.
- Preserve URL compatibility for existing `?diamond=vvs` links and selectors.

### 7.3 Product Identity
- Resolve all five detail/catalogue identity collisions with unique detail IDs and SKUs.
- Preserve public product slugs and routes.
- Preserve explicit catalogue-to-detail relationships.
- Do **not** invent product specifications.

### 7.4 Variant Integrity
- Only offer combinations backed by actual variant records.
- Unsupported selections must produce an unavailable/rejected state.
- Never silently substitute `variants[0]`.
- Keep broad dynamic `ProductSpecifications` redesign deferred unless a strict dependency is demonstrated.

---

## 8. DEF-003 Staged Implementation Plan

DEF-003 remediation is split into three bounded stages. **Do not combine these stages into a single oversized change.**

### Stage 2 — Canonical Product Identity and Variant Integrity *(Next Stage — Awaiting Proposal Approval)*
- De-collide detail product IDs and SKUs.
- Preserve public slugs and route compatibility.
- Add `VVS-EF` to the type and URL-state model.
- Preserve actual catalogue attributes in generated product details.
- Advertise only real supported variants.
- Add a shared strict variant resolver.
- Reject unsupported selections in PDP, Quick Config, Cart, and Wishlist transfer paths.
- Keep pricing formulas and GST presentation strictly out of scope.

### Stage 3 — Unified Pricing Engine and Pre-GST Contract *(Planned)*
- Reconcile `CatalogueProduct.price`, `variant.basePrice`, retail price, and `calculatePriceBreakup()`.
- Keep GST treatment explicit.
- Avoid invented pricing components.

### Stage 4 — Commerce Component Integration *(Planned)*
- Standardise price and GST presentation across Catalogue, Homepage, Quick Config, PDP, Compare, Wishlist, Mini Cart, and Bag.
- Handle preferred-configuration pricing in Wishlist.
- Add cross-journey regression tests.

---

## 9. Latest DEF-003 Stage 2 Proposal Status

**Proposal Status:** Supplied and reviewed on **3 December 2026** as a **read-only** proposal.

> [!WARNING]
> - **Zero files changed** by the Stage 2 proposal.
> - **Zero tests executed** for the Stage 2 proposal.
> - **Stage 2 implementation has NOT been authorised.**
> - ChatGPT must review the proposal and resolve the four open decisions below before implementation starts.

### 9.1 Proposed Stage 2 Files
- `app/types/product-detail.ts`
- `app/utils/product-url-state.ts`
- `app/data/product-detail.ts`
- `app/routes/product.tsx`
- `app/components/pdp/product-configurator.tsx`
- `app/components/catalogue/quick-config-modal.tsx`
- `app/context/cart-context.tsx`
- `app/routes/wishlist.tsx`
- `app/utils/product-pricing.ts` *(type-exhaustiveness dependency requiring approval)*
- `app/components/pdp/diamond-quality-selector.tsx` *(type-exhaustiveness and availability-filter dependency requiring approval)*
- Focused tests and any strictly necessary fixture updates.

### 9.2 Unresolved Approval Questions (Must Be Resolved Before Stage 2 Implementation)
1. **Temporary `VVS-EF` Pricing Rate:** Whether to add a temporary `VVS-EF` rate of `145000` to `SYNTHETIC_DIAMOND_RATES`. This rate is **not approved** and must not be invented or implemented without explicit approval.
2. **Unsupported Variant Price-Breakup State:** How to represent price-breakup state when a URL selects an unsupported variant. A neutral fallback must not misrepresent an unavailable configuration as purchasable.
3. **Invalid Variant Fixture in `tests/cart-state.spec.ts`:** Existing `tests/cart-state.spec.ts` fixtures use `prod-r01` with `Rose Gold + 18 KT + VVS` although that exact variant is absent. Do not add unsupported variants merely to satisfy tests; review and correct fixture assumptions only after confirming intended product data.
4. **Generated Fallback Diamond Carat/Piece Values:** Whether generated fallback diamond carat/piece values should remain temporarily unchanged or be deferred for Stage 3 reconciliation. Do not invent new product data.

---

## 10. Next Action

1. ChatGPT reviews the DEF-003 Stage 2 proposal, confirms/revises the exact Stage 2 file boundary (including the `product-pricing.ts` and `diamond-quality-selector.tsx` dependencies), and resolves the **four open approval questions** in Section 9.2.
2. Only after those decisions are explicitly approved should Antigravity receive a bounded implementation prompt for DEF-003 Stage 2.
3. **No push, merge, or deployment** is authorised by this documentation task.

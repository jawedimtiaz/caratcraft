# CaratCraft — Stage 3D-2B Architecture Proposal (Final Revised Edition)

**Document Status:** Final Architecture Proposal (Investigation & Documentation Only)  
**Repository:** `jawedimtiaz/caratcraft`  
**Branch:** `fix/phase-7-1-product-consistency`  
**Baseline HEAD:** `94917b79222f48c104be524f73be112018632973` (`fix(pricing): harden VVS-EF default variant validation`)  
**Authorisation Status:** Stage 1 implementation is **NOT authorised**. No code, tests, dependencies, or Git state have been modified.

---

## Executive Summary & Preserved Baseline

This document is the complete, self-contained Stage 3D-2B architecture specification for **CaratCraft (Jawed Jewellers demonstration storefront)**. It incorporates all DEF-003 pricing contract v1.0 requirements, Stage 3D-2B clarifications, and independent architecture review corrections:

1. **Product-by-Product `VVS-EF` Adapter Eligibility:** No assumption is made that all six Gold `VVS-EF` products are purchasable; Stage 2 establishes eligibility product by product after verifying metal-purity evidence, non-overridable composition restrictions, a valid `defaultVariantId`, exact allowlist membership, and all required pricing inputs. The four overlapping Platinum `VVS-EF` items remain non-purchasable while metal purity is unverified (`PT950` is never auto-assigned).
2. **Non-Overridable Composition Restrictions:** Sapphire, Pearl, restricted heritage crafts (Polki, Kundan, Meenakari, Jadau, uncut stone), and mixed Ruby/Emerald + diamond compositions are blocked by hard runtime rules regardless of authored flags such as `manualApprovalRequired: false`.
3. **Migration-Compatible `defaultVariantId` Plan:** Stage 1 introduces schemas and validators without assuming every existing product already defines `defaultVariantId` and never infers `variants[0]`; Stage 2 explicitly populates and validates `defaultVariantId` for every canonical product (all 50 products), requiring exactly one valid default variant per product at Stage 2 acceptance.
4. **Approved DEF-003 Rate Tables Only:** Legacy synthetic tables (`SYNTHETIC_METAL_RATES`, `SYNTHETIC_DIAMOND_RATES`) and legacy fallback rates are removed from active pricing paths. Only `DEF003_METAL_RATES`, `DEF003_DIAMOND_RATES`, `DEF003_CERTIFIED_SOLITAIRE_RATE_PER_CARAT`, and `DEF003_GEMSTONE_RATES` are used; legacy grades (`FG-SI`, `GH-VS`, `VVS`) remain `legacy-unmapped-diamond-grade` even if carat weight is verified.
5. **Discriminated Verification Evidence & Single Variant-Level Stone Source:** All physical weights, stone counts, purities, and certifications live in domain-specific discriminated evidence unions at the variant level (`ProductVariantOption`), with read-only derived projections on `CatalogueProduct` and `ProductDetail`.
6. **Independent Pricing vs Availability & Backup-First Storage Recovery:** Pricing eligibility is evaluated independently from stock/fulfilment; corrupted `localStorage` payloads are never wiped on hydration and require read-back-verified backup before replacement writes.

### Mandatory Preservations (Unchanged)
- **DEF-003 Approved Pricing Contract v1.0** and all approved rates ([docs/JEWELLERY_PRICING_SPECIFICATION.md](./JEWELLERY_PRICING_SPECIFICATION.md)).
- **`DEC-01` through `DEC-05`**, preserved without alteration or reinterpretation.
- **Prohibition on Invented Data:** Never invent missing product specifications, weights, carats, purities, certifications, rates, fees, discounts, grade mappings, tax treatments, or purchase policies.
- **Immutable Historical Order Snapshots:** `MyOrdersSection.tsx`, `TrackOrderSection.tsx`, and `orders.tsx` remain untouched, preserving the owner-approved `JJ-ORD-2718` record and the unresolved status of `JJ-ORD-1042` and `JJ-ORD-3115`.
- **VVS-EF Adapter Strict Allowlist** (10 product IDs) and the **two mixed Sapphire + `VVS-EF` product blocks** (`prod-e07`, `prod-b05`).
- **Explicit Exclusions:** `app/routes/poc.product.tsx` (`/poc/product`) and `app/components/home/HomeHero.tsx` are excluded from this migration.

---

## 1. Updated Type and Data Model Design

### 1.1 Catalogue Read-Model Types (`app/types/catalogue.ts`)

`CatalogueProduct` is a read-only projection derived from canonical product overlays and their default variants, never a separately authored source of purity, verification, or pricing truth.

```ts
export type GoldPurity = "14 KT" | "18 KT" | "22 KT" | "24 KT"; // 24 KT schema/rate readiness only; 0 catalogue products exist
export type PlatinumPurity = "PT950";
export type MetalPurity = GoldPurity | PlatinumPurity;

export type VerificationStatus =
  | "verified"
  | "unverified"
  | "manual_approval_only"
  | "rejected";

export type CraftTag =
  | "polki"
  | "kundan"
  | "meenakari"
  | "jadau"
  | "uncut_stone"
  | "temple_craft";
```

- **Derived Read-Only Catalogue Purity Projection (Zero Separate Authored Fields):**
  - Remove separately authored `purity` and `purityVerificationStatus` pairs that could disagree.
  - On `CatalogueProduct`:
    - `readonly purity: MetalPurity | "Unverified"` — projected exclusively from `defaultVariant.metalPurityEvidence`: equals `verifiedValue.purity` when `status === "verified"`, otherwise `"Unverified"`.
    - `readonly isPurityVerified: boolean` — projected strictly from `defaultVariant.metalPurityEvidence.status === "verified"`.
    - `readonly isPriceEligible: boolean` and `readonly isDefaultPurchasable: boolean` — projected from Stage 3 evaluators.
    - `readonly craftTags: readonly CraftTag[]` — projected from `overlay.composition.craftTags`.
  - On `CatalogueFilterState`:
    - `purities: MetalPurity[]` — accepts only verified Gold/Platinum purities (`"Unverified"` is never filterable, and `"24 KT"` is never emitted as a catalogue filter option while 0 verified `24 KT` products exist).

### 1.2 Product Detail, Discriminated Evidence & Single-Source Variant Models (`app/types/product-detail.ts`)

#### Diamond Grade Taxonomy
```ts
export type ApprovedFormulaDiamondGrade = "SI-IJ" | "SI-GH" | "VS-FG" | "VVS-EF";
export type CertifiedSolitaireGrade = "VVS2-E";
export type LegacyUnmappedDiamondGrade = "FG-SI" | "GH-VS" | "VVS";

export type DiamondQuality =
  | ApprovedFormulaDiamondGrade
  | CertifiedSolitaireGrade
  | LegacyUnmappedDiamondGrade;
```

#### Discriminated Verification Evidence Unions
Every verified record enforces exact domain matching, permitted domain `sourceType` (including `bis_huid_registry_ref` under `"certification"`), required ISO-8601 `verifiedAt`, and either a non-empty `referenceId` or complete `ownerSignOff`. Unverified, manual-approval-only, and rejected records structurally forbid `verifiedValue`.

```ts
export type EvidenceDomain =
  | "metal_purity"
  | "metal_weight"
  | "diamond_weight"
  | "gemstone_weight"
  | "certification";

export type MetalPuritySource =
  | "bis_huid_assay_record"
  | "atelier_assay_sheet"
  | "owner_signoff";

export type MetalWeightSource =
  | "bench_scale_sheet"
  | "cad_bom_weighment"
  | "owner_signoff";

export type DiamondWeightSource =
  | "gemological_dossier"
  | "parcel_assortment_manifest"
  | "owner_signoff";

export type GemstoneWeightSource =
  | "gemological_lab_report"
  | "atelier_stone_invoice_manifest";

export type CertificationSource =
  | "bis_huid_registry_ref"
  | "gemological_dossier";

export interface OwnerSignOffEvidence {
  approvalId: string;
  approvedBy: string;          // Named owner/role; never "system" or "auto"
  approvedAt: string;          // Valid ISO-8601 UTC timestamp
  referencedArtifact: string;  // Structured manifest/policy ID; never prose/description
  attestedDomains: EvidenceDomain[];
  demoOnlyDisclosure: string;
}

type VerifiedProvenance<S extends string> =
  | {
      sourceType: Exclude<S, "owner_signoff">;
      referenceId: string;
      ownerSignOff?: OwnerSignOffEvidence;
    }
  | {
      sourceType: Extract<S, "owner_signoff">;
      referenceId?: string;
      ownerSignOff: OwnerSignOffEvidence;
    };

export type DomainEvidenceRecord<D extends EvidenceDomain, S extends string, V> =
  | ({
      domain: D;
      status: "verified";
      verifiedAt: string;
      verifiedValue: V;
    } & VerifiedProvenance<S>)
  | {
      domain: D;
      status: "unverified" | "manual_approval_only" | "rejected";
      verifiedValue?: never;
      reason?: string;
    };

export type MetalPurityEvidenceRecord = DomainEvidenceRecord<
  "metal_purity",
  MetalPuritySource,
  { metal: MetalType; purity: MetalPurity }
>;

export type MetalWeightEvidenceRecord = DomainEvidenceRecord<
  "metal_weight",
  MetalWeightSource,
  { netMetalWeightGrams: number; grossWeightGrams?: number }
>;

export type DiamondWeightEvidenceRecord = DomainEvidenceRecord<
  "diamond_weight",
  DiamondWeightSource,
  { totalCaratWeight: number; stoneCount: number }
>;

export type GemstoneWeightEvidenceRecord = DomainEvidenceRecord<
  "gemstone_weight",
  GemstoneWeightSource,
  {
    stoneType: Exclude<GemstoneType, "Diamond" | "None">;
    variety?: string;
    totalCaratWeight: number;
    stoneCount: number;
  }
>;

export type CertificationEvidenceRecord = DomainEvidenceRecord<
  "certification",
  CertificationSource,
  {
    scheme: "BIS_HUID" | "GIA" | "IGI";
    reportNumber: string;
    caratWeight?: number;
    stoneCount?: number;
    grade?: string;
  }
>;

export type VerificationEvidenceRecord =
  | MetalPurityEvidenceRecord
  | MetalWeightEvidenceRecord
  | DiamondWeightEvidenceRecord
  | GemstoneWeightEvidenceRecord
  | CertificationEvidenceRecord;
```

#### Single Variant-Level Source of Truth for Stone Components & Weights
`CompositionPolicyMetadata` at product level stores **classification and policy only**—it does **not** hold `stoneComponents`, weights, or stone counts. Authoritative physical weights, stone counts, and certifications live solely on `ProductVariantOption`.

```ts
export interface SolitaireCertificationDossier {
  lab: "GIA" | "IGI";
  reportNumber: string;         // Runtime-validated lab dossier number
  centerStoneCarat: 1.0;        // Exact 1.00 ct (zero tolerance band)
  centerStoneCount: 1;          // Exact 1 center stone
  clarityGrade: "VVS2";
  colourGrade: "E";
  combinedGrade: "VVS2-E";
  evidence: Extract<CertificationEvidenceRecord, { status: "verified" }> & {
    sourceType: "gemological_dossier";
  };
}

export type StoneComponentSpec =
  | {
      stoneCategory: "diamond";
      role: "center" | "accent" | "halo" | "pave";
      diamondQuality?: DiamondQuality;
      weightEvidence: DiamondWeightEvidenceRecord;         // Strictly domain: "diamond_weight"
      certificationEvidence?: CertificationEvidenceRecord; // Strictly domain: "certification"
      solitaireDossier?: SolitaireCertificationDossier;
    }
  | {
      stoneCategory: "gemstone";
      stoneType: Exclude<GemstoneType, "Diamond" | "None">;
      role: "center" | "primary" | "accent";
      weightEvidence: GemstoneWeightEvidenceRecord;        // Strictly domain: "gemstone_weight"
      certificationEvidence?: CertificationEvidenceRecord; // Strictly domain: "certification"
    };

export interface CompositionPolicyMetadata {
  compositionType:
    | "plain_metal"
    | "diamond_only"
    | "certified_solitaire"
    | "single_gemstone"
    | "mixed_composition"
    | "heritage_craft";
  craftTags: CraftTag[];
  manualApprovalRequired: boolean;
  approvedMixedCompositionPolicyRef?: string;
}
```

#### Variant, Overlay & Independent Evaluation Contracts
- **`ProductVariantOption` (sole authoritative physical & stock record):**
  - `id: string`, `sku: string`, `metal: MetalType`, `diamondQuality?: DiamondQuality`
  - `metalPurityEvidence: MetalPurityEvidenceRecord` (sole purity authority)
  - `metalWeightEvidence: MetalWeightEvidenceRecord` (sole metal-weight authority)
  - `hallmarkEvidence?: CertificationEvidenceRecord`
  - `stoneComponents: StoneComponentSpec[]` (sole stone-component authority)
  - `inStock: boolean`, `readyToShip: boolean`, `deliveryDays: number`, `supportedSizes?: number[]`
  - Legacy plain numeric fields (`netGoldWeightGrams`, `grossWeightGrams`, `diamondCaratWeight`, `diamondPieces`, `pricingOnlyCaratFallback`) are phased out in Stage 2–3 and never read as verified pricing inputs once overlays are normalized.
- **`CanonicalProductOverlay` / `ProductDetail`:**
  - Stage 1 schema defines `defaultVariantId?: string` on `ProductDetail` (migration-compatible while overlays are built) and `defaultVariantId: string` required on `CanonicalProductOverlay`.
  - Stage 2 populates and enforces non-empty, unique, matching `defaultVariantId` for all 50 canonical products.
  - `productStatus: "active" | "discontinued" | "manual_approval_only"`.
  - `composition: CompositionPolicyMetadata` (classification & policy only).
  - `integrityStatus: "valid" | "invalid-default-variant" | "invalid-schema"`.
  - Product-level summaries (`defaultMetal`, `defaultPurity`, `defaultDiamondQuality`, `supportedMetals`, `supportedPurities`, `supportedDiamondQualities`, stone display summaries) are **derived read-only projections** from `variants[]` and `defaultVariant`, never independently editable.

```ts
export type PricingIneligibilityReason =
  | "integrity-error"
  | "unverified-metal-purity"
  | "unverified-metal-weight"
  | "unverified-diamond-weight"
  | "unverified-gemstone-weight"
  | "legacy-unmapped-diamond-grade"
  | "manual-approval-only"
  | "unverified-solitaire-dossier"
  | "vvs-ef-adapter-scope-mismatch"
  | "vvs-ef-adapter-price-invalid"
  | "missing-approved-rate";

export interface VariantPricingEvaluation {
  isPriceEligible: boolean;
  pricingSource:
    | "formula"
    | "catalogue-vvs-ef-default"
    | "certified-solitaire"
    | "price-unavailable";
  isPreGst: true;
  sellingPricePreGst: number | null;
  gstAmount: number | null;
  totalWithGst: number | null;
  retailPrice: number | null;
  breakup: PriceBreakupDetails | null;
  priceLabel: string;
  ineligibilityReason?: PricingIneligibilityReason;
  unavailableReason?: string;
}

export interface VariantAvailabilityEvaluation {
  isAvailable: boolean;      // productStatus === "active", valid URL params, explicit variant matched
  isFulfillable: boolean;    // variant.inStock && valid supported ring size
  variant: ProductVariantOption | null;
  reason?: VariantResolutionReason;
}

export interface VariantPurchasabilityResult {
  isPurchasable: boolean;    // integrityValid && pricing.isPriceEligible && availability.isAvailable && availability.isFulfillable
  pricing: VariantPricingEvaluation;
  availability: VariantAvailabilityEvaluation;
}
```

### 1.3 Persisted Cart & Wishlist Types (`app/types/commerce.ts`)
- `SelectedConfiguration.purity: MetalPurity`.
- `StorageQuarantineNotice`:
```ts
export interface StorageQuarantineNotice {
  storageKey: string;
  backupKey?: string;
  backupVerified: boolean;
  persistenceBlocked: boolean;
  reason:
    | "corrupted-json"
    | "unsupported-schema-version"
    | "existing-backup-conflict"
    | "backup-verification-failed"
    | "primary-write-failed"
    | "invalid-items-quarantined";
  quarantinedCount: number;
}
```
- `CartItem` & `WishlistItem` include optional `isPersistedInvalid?: boolean` and `validationError?: string` for quarantined records.

---

## 2. Evidence Validation and Storage Recovery Design

### 2.1 Evidence & Overlay Runtime Validation (`app/utils/runtime-validators.ts`)

TypeScript types alone are insufficient at runtime. A zero-dependency runtime validation module enforces:

1. **No Prose Inference:** `description`, `subtitle`, `images.altText`, `makingChargeOffer`, and `specifications` strings are never parsed to populate weights, carats, purities, or certifications. Missing data remains missing (`status: "unverified"`).
2. **Discriminated Evidence Checks (`validateVerificationEvidence`):**
   - Validates `domain` is one of the 5 allowed `EvidenceDomain` values.
   - Validates `sourceType` belongs strictly to that domain's permitted source set (`bis_huid_registry_ref` and `gemological_dossier` under `"certification"`, etc.).
   - When `status === "verified"`:
     - Requires valid non-empty ISO-8601 `verifiedAt` timestamp (`!Number.isNaN(Date.parse(verifiedAt))` and strict ISO pattern).
     - Requires non-empty `referenceId` when `sourceType !== "owner_signoff"`, OR complete `ownerSignOff` (`approvalId`, non-system `approvedBy`, valid ISO `approvedAt`, structured `referencedArtifact` not pointing to marketing prose, non-empty `demoOnlyDisclosure`, and `attestedDomains.includes(record.domain)`).
     - Requires `verifiedValue` to exist and satisfy domain invariants (e.g., `netMetalWeightGrams > 0`, `grossWeightGrams >= netMetalWeightGrams`, `totalCaratWeight > 0`, `stoneCount >= 1` integer, `Metal` ↔ `MetalPurity` compatibility).
   - When `status !== "verified"` (`"unverified" | "manual_approval_only" | "rejected"`):
     - Rejects any record that still carries `verifiedValue !== undefined`.
3. **Stone Component & Certification Domain Isolation (`validateStoneComponent`):**
   - Diamond components must carry `weightEvidence.domain === "diamond_weight"` (never `"gemstone_weight"`).
   - Gemstone components must carry `weightEvidence.domain === "gemstone_weight"` (never `"diamond_weight"`).
   - Any `certificationEvidence` / `hallmarkEvidence` must carry `domain === "certification"`.
4. **Certified Solitaire Runtime Check (`validateSolitaireDossier`):**
   - `lab === "GIA" || lab === "IGI"`, non-empty `reportNumber` matching lab format, `centerStoneCarat === 1` (exact `1.00 ct`, zero tolerance band), `centerStoneCount === 1`, `clarityGrade === "VVS2"`, `colourGrade === "E"`, `combinedGrade === "VVS2-E"`, and `evidence` passing `validateVerificationEvidence` with `domain === "certification"`, `sourceType === "gemological_dossier"`, `status === "verified"`.
   - `"owner_signoff"` alone never satisfies Certified Solitaire certification.
5. **Cross-Level Consistency (`validateCanonicalOverlay`):**
   - Unique product `id`, `sku`, `slug` and unique variant `id`, `sku` across the entire 50-product registry.
   - `defaultVariantId` exists, is non-empty, and matches **exactly 1** variant in `variants`.
   - `overlay.composition.compositionType` agrees with variant `stoneComponents` (e.g., `"plain_metal"` has 0 stone components; `"diamond_only"` has 0 `"gemstone"` components).

### 2.2 Non-Destructive Corrupted Storage Recovery (`cart-storage.ts`, `wishlist-storage.ts`)

Both storage adapters (`caratcraft_cart_v1`, `caratcraft_wishlist_v1`) remove all automatic `clearCartFromStorage()` / `clearWishlistFromStorage()` calls from load/hydration paths and enforce a strict backup-first protocol:

1. **Hydration (`loadCartFromStorage` / `loadWishlistFromStorage`):**
   - Read raw string `rawOriginal` from `primaryKey`. **Never write, overwrite, or delete `primaryKey` during hydration.**
   - If JSON parsing fails or `schemaVersion` is unsupported: return `validItems: []` + `StorageQuarantineNotice` (`corrupted-json` or `unsupported-schema-version`) while keeping `rawOriginal` untouched.
   - If `schemaVersion === 1` with `Array.isArray(items)`: validate each item via `runtime-validators.ts` (including `Metal` ↔ `MetalPurity` compatibility, finite non-negative snapshots, valid integer `ringSize`). Valid items load normally; invalid/contradictory items are quarantined in-memory (`isPersistedInvalid: true`, `isAvailable: false`, excluded from payable totals, checkout hard-blocked in `/bag`) and preserved in `items[]` until the user explicitly removes them.
2. **Pre-Write Backup Guard (when `primaryKey` currently holds unreadable JSON or an unsupported schema version):**
   - Let `backupKey = "${primaryKey}_corrupt_backup_v1"` (`caratcraft_cart_v1_corrupt_backup_v1` / `caratcraft_wishlist_v1_corrupt_backup_v1`).
   - **Step A (Existing Backup Conflict Check):** Read `existingBackup = localStorage.getItem(backupKey)`. If `existingBackup !== null && existingBackup !== rawOriginal`, **abort write** (`persistenceBlocked: true`, `reason: "existing-backup-conflict"`). Do **not** overwrite the existing backup and do **not** overwrite `primaryKey`.
   - **Step B (Backup Write & Read-Back Confirmation):** Write `rawOriginal` to `backupKey` inside `try/catch`. Immediately read back `verifyBackup = localStorage.getItem(backupKey)`. If writing throws OR `verifyBackup !== rawOriginal`, **abort write** (`persistenceBlocked: true`, `reason: "backup-verification-failed"`) and retain `rawOriginal` in `primaryKey` untouched.
   - **Step C (Primary Replacement Write):** Only after `verifyBackup === rawOriginal` succeeds, write the new `schemaVersion: 1` envelope to `primaryKey`. If the primary write throws, return `false` (`reason: "primary-write-failed"`), preserve the confirmed backup, and surface the persistence error.
3. **Explicit User Reset Only:** Only an explicit user action (`Remove` item, `Clear Bag` / `Clear Wishlist`, or `Clear Preserved Backup`) may clear preserved primary or backup data.

---

## 3. Product Composition and Pricing Eligibility Rules

### 3.1 Approved DEF-003 Rate Tables (`app/utils/product-pricing.ts`)

All legacy synthetic tables (`SYNTHETIC_METAL_RATES`, `SYNTHETIC_DIAMOND_RATES`) and legacy fallback rates (`14 KT: 5850`, `18 KT: 7500`, `22 KT: 9160`, `FG-SI: 95000`, `GH-VS: 115000`, `VVS: 145000`) are removed from active pricing. Active pricing uses only:

- **`DEF003_METAL_RATES` (`Record<MetalPurity, { ratePerGram: number; purityPct: number }>`):**
  - `"14 KT"`: `₹4,550/g` (`58.33%`)
  - `"18 KT"`: `₹5,850/g` (`75.00%`)
  - `"22 KT"`: `₹7,150/g` (`91.67%`)
  - `"24 KT"`: `₹7,800/g` (`99.90%`) *(schema & rate readiness only; 0 catalogue products exist)*
  - `"PT950"`: `₹4,200/g` (`95.00%`) *(verified `PT950` evidence required; never auto-assigned)*
- **`DEF003_DIAMOND_RATES` (`Partial<Record<ApprovedFormulaDiamondGrade, number>>`):**
  - `"SI-IJ"`: `₹45,000/ct`
  - `"SI-GH"`: `₹55,000/ct`
  - `"VS-FG"`: `₹75,000/ct`
  - `"VVS-EF"`: `₹1,05,000/ct` *(for eligible non-adapter formula variants only; never a fallback for failed adapter items or certified solitaires)*
  - Legacy `"FG-SI"`, `"GH-VS"`, `"VVS"`: **unmapped** (`undefined`; never enter formula pricing even if carat weight is verified).
- **`DEF003_CERTIFIED_SOLITAIRE_RATE_PER_CARAT`:** `₹4,25,000/ct` (exact `1.00 ct`, `1` center stone, `VVS2-E`, verified GIA/IGI dossier).
- **`DEF003_GEMSTONE_RATES`:** `"Burmese Ruby": ₹28,000/ct`, `"Zambian Emerald": ₹24,000/ct`.
- **Simulated GST:** `3.0%` applied single-pass on pre-GST subtotal.

### 3.2 Non-Overridable Composition Restrictions (Hard Runtime Rules)

Composition eligibility is enforced by **hard runtime inspection** of `variant.stoneComponents`, `overlay.composition.craftTags`, and `overlay.gemstone`, **never** trusted from a boolean flag alone:

```ts
// Hard runtime restriction check (cannot be bypassed by manualApprovalRequired: false)
const hasSapphireOrPearl =
  product.gemstone === "Sapphire" ||
  product.gemstone === "Pearl" ||
  variant.stoneComponents.some(
    (s) => s.stoneCategory === "gemstone" && (s.stoneType === "Sapphire" || s.stoneType === "Pearl")
  );

const hasRestrictedCraft =
  product.composition.craftTags.some((tag) =>
    ["polki", "kundan", "meenakari", "jadau", "uncut_stone"].includes(tag)
  );

const hasRubyOrEmerald =
  product.gemstone === "Ruby" ||
  product.gemstone === "Emerald" ||
  variant.stoneComponents.some(
    (s) => s.stoneCategory === "gemstone" && (s.stoneType === "Ruby" || s.stoneType === "Emerald")
  );

const hasDiamondComponent =
  variant.diamondQuality !== undefined ||
  variant.stoneComponents.some((s) => s.stoneCategory === "diamond");

const isMixedRubyEmeraldDiamond = hasRubyOrEmerald && hasDiamondComponent;

const requiresManualApprovalPolicy =
  hasSapphireOrPearl ||
  hasRestrictedCraft ||
  isMixedRubyEmeraldDiamond ||
  product.composition.manualApprovalRequired;
```
- If `requiresManualApprovalPolicy` is `true` and no valid `approvedMixedCompositionPolicyRef` exists in an explicit `APPROVED_MIXED_COMPOSITION_POLICIES` registry (empty by default until owner policy exists), the pricing engine **must** fail closed (`isPriceEligible: false`, `ineligibilityReason: "manual-approval-only"`, `pricingSource: "price-unavailable"`), **even if `manualApprovalRequired: false` was authored in data**.
- If `manualApprovalRequired: false` is authored alongside any restricted composition without an approved policy, both runtime validation and pricing evaluation block automatic pricing and purchase.

### 3.3 Unambiguous `VVS-EF` Adapter vs Formula vs Solitaire Precedence

Pricing evaluation (`evaluateVariantPricingEligibility`) is independent of stock/fulfilment (`evaluateVariantAvailability`) and executes with **zero cross-path fallback**:

1. **Gate 0 — Overlay & Default Variant Integrity:** `overlay.integrityStatus === "valid"` and `defaultVariantId` resolves to exactly 1 valid variant. *Fail → `integrity-error`.*
2. **Gate 1 — Metal Purity Verification:** `variant.metalPurityEvidence.status === "verified"` and `metal` ↔ `purity` compatible (`Platinum` ↔ `PT950`; Gold ↔ `14/18/22/24 KT`). *Fail → `unverified-metal-purity`.*
3. **Gate 2 — Hard Non-Overridable Composition Policy Gate:** Blocks Sapphire, Pearl, restricted heritage crafts (Polki, Kundan, Meenakari, Jadau, uncut stone), mixed Ruby/Emerald + diamond, and `manualApprovalRequired: true` unless an approved policy exists in `APPROVED_MIXED_COMPOSITION_POLICIES`. *Fail → `manual-approval-only`.*
4. **Gate 3 — Certified Solitaire Path (`compositionType === "certified_solitaire"`):**
   - Strictly isolated path: requires verified `metalWeightEvidence` (`netMetalWeightGrams > 0`) and runtime-validated `SolitaireCertificationDossier` (`1.00 ct` exact, `1` center stone, `VVS2-E`, verified `GIA`/`IGI` dossier). Any failure → `unverified-solitaire-dossier` (**never** falls back to `VVS-EF` adapter or melee rates).
5. **Gate 4 — Preserved 10-Product `VVS-EF` Adapter (`catalogue-vvs-ef-default`):**
   - Bound **only** to `VVS_EF_ADAPTER_ALLOWLIST` (`prod-r04, prod-r07, prod-r11, prod-e01, prod-n02, prod-n07, prod-b01, prod-s01, prod-s02, prod-s04`, excluding `prod-e07` and `prod-b05`) when `variant.id === product.defaultVariantId` and `variant.diamondQuality === "VVS-EF"`.
   - **Non-default variants** of allowlisted products are **always blocked** from `catalogue-vvs-ef-default`.
   - Allowlisted default `VVS-EF` products are treated as **potentially eligible** only after individually passing Gates 0–2 plus valid canonical `defaultVariantId` and finite positive `catalogueBasePricePreGst`. Stage 2 establishes eligibility **product by product** without promising a fixed eligible count; the 4 overlapping Platinum products (`prod-r07`, `prod-r11`, `prod-n07`, `prod-s01`) stay non-purchasable while metal purity is unverified.
   - If an allowlisted default `VVS-EF` variant fails `catalogue-vvs-ef-default`, it **fails closed (`price-unavailable`) and never falls back** to `DEF003_DIAMOND_RATES["VVS-EF"]`.
6. **Gate 5 — Formula Pricing Path (`DEF003_*`):**
   - Applies only when the variant is **not** `certified_solitaire` and **not** a default `VVS-EF` variant of an allowlisted product (including `VVS-EF` outside the 10-product allowlist or non-default variants of allowlisted products).
   - Rejects legacy diamond grades `FG-SI`, `GH-VS`, `VVS` as `legacy-unmapped-diamond-grade` even if carat weight is verified.
   - Requires verified `metalWeightEvidence` (`netMetalWeightGrams > 0`), approved `DEF003_METAL_RATES[purity]`, and:
     - Plain metal (`gemstone === "None"`, 0 stone components): Category 1 formula.
     - Approved diamond formula (`SI-IJ`, `SI-GH`, `VS-FG`, or non-adapter `VVS-EF`): every `"diamond"` component in `variant.stoneComponents` must have an approved grade and `weightEvidence.status === "verified"` (`totalCaratWeight > 0`, `stoneCount > 0`).
     - Pure non-heritage/non-mixed Ruby or Emerald: `gemstone_weight` verified evidence (`totalCaratWeight > 0`) and matching approved `DEF003_GEMSTONE_RATES` (`Burmese Ruby` / `Zambian Emerald`).
   - Any missing input fails closed (`price-unavailable`) with **no fallback** to the adapter or legacy rates.

### 3.4 Combined Purchasability (`resolvePurchasability`)
- `evaluateVariantAvailability(overlay, variant, selection)` independently checks `productStatus === "active"`, URL param validity, explicit variant match (no `variants[0]` fallback), `variant.inStock`, and ring-size support.
- `isPurchasable = integrityValid && pricing.isPriceEligible && availability.isAvailable && availability.isFulfillable`.

---

## 4. Canonical Default-Variant Migration Plan (`defaultVariantId`)

1. **Stage 1 (Migration-Compatible Schema & Validator Readiness):**
   - Introduce `defaultVariantId?: string` on `ProductDetail` (and `defaultVariantId: string` on `CanonicalProductOverlay`) alongside `validateDefaultVariantIntegrity(product)`.
   - Stage 1 does **not** assume every un-migrated product record already defines `defaultVariantId` so the codebase remains compilable prior to Stage 2 overlay authoring.
   - **Never** infer a default variant using `variants[0]`. If `defaultVariantId` is missing, blank, duplicated, or matches `!== 1` variant, `validateDefaultVariantIntegrity` returns `integrityStatus: "invalid-default-variant"` and the product fails closed (`isPriceEligible: false`, `isPurchasable: false`).
2. **Stage 2 (Full Canonical Overlay Population & Product-by-Product Audit):**
   - Explicitly author `defaultVariantId` and `variants[]` for **all 50 canonical products** (`45` catalogue + `5` standalone) in `app/data/canonical-overlays.ts`.
   - Enforce `validateCanonicalOverlay` across all 50 items at registry assembly: Stage 2 acceptance requires **every canonical product** (50/50) to resolve **exactly one** valid default variant (`defaultVariantId` unique and matched), while missing physical/evidence fields remain explicitly `status: "unverified"` (never invented).
   - Eliminate separately authored duplicate product-level fields (`defaultMetal`, `defaultPurity`, `defaultDiamondQuality`, `supportedMetals`, `supportedPurities`, `supportedDiamondQualities`, and writable `CatalogueProduct.purity`) by projecting them strictly from the validated overlay and its default variant.

---

## 5. Five Implementation Stages & Dependencies

```
Stage 1 (Schemas, Runtime Validators, Backup-First Storage + Stage 1 Focused Integrity Tests)
   │
   ▼
Stage 2 (Canonical Overlays for 50 Products, defaultVariantId Normalization, Derived Catalogue Projections)
   │
   ▼
Stage 3 (DEF003_* Rate Tables, Legacy Grade Blocking, Hard Composition Rules, Independent Pricing/Availability)
   │
   ▼
Stage 4 (Non-Destructive Contexts, Metal Purity Filters, PDP/QuickConfig/Compare/Bag/Wishlist Compatibility)
   │
   ▼
Stage 5 (Full Cross-Journey Regression & Negative Suite, Docs Closure, Final QA Gate)
```

| Stage | Prerequisites | Scope Summary |
|---|---|---|
| **Stage 1** | Approved Stage 3D-2B proposal | Add discriminated evidence unions, variant-only stone components, policy-only composition metadata, `defaultVariantId` migration-compatible types, `runtime-validators.ts`, backup-first storage adapters, and **Stage 1 focused unit/integrity tests**. |
| **Stage 2** | Stage 1 green (`typecheck`, `lint`, Stage 1 tests) | Author `canonical-overlays.ts` for all 50 products with explicit `defaultVariantId`, product-by-product evidence status (zero invented specs), derived `CatalogueProduct` & `ProductDetail` projections, and removal of `@deprecated pricingOnlyCaratFallback`. |
| **Stage 3** | Stage 2 all 50 products passing `validateDefaultVariantIntegrity` | Replace `SYNTHETIC_*` rate tables with `DEF003_*`, block `FG-SI`/`GH-VS`/`VVS` as `legacy-unmapped-diamond-grade`, enforce hard composition rules & independent `evaluateVariantPricingEligibility` / `evaluateVariantAvailability` / `resolvePurchasability`. |
| **Stage 4** | Stage 3 passing `typecheck` & pricing unit checks | Wire storage quarantine/backup notices into contexts & `/bag`/`/wishlist`; update `Metal Purity` filter facets using derived `isPurityVerified` (no unverified/`24 KT` filter values); update PDP/QuickConfig/Compare UI cleanly. |
| **Stage 5** | Stages 1–4 complete | Execute full cross-journey Playwright regression & negative suite (verifying `poc/product`, `HomeHero.tsx`, and historical orders untouched) and close documentation. |

---

## 6. Stage-Specific Acceptance Criteria

- **Stage 1 Acceptance:**
  - Zero TypeScript, ESLint, or build errors; all Stage 1 focused integrity tests pass.
  - Runtime validators reject mismatched evidence domains/sources, invalid timestamps, incomplete owner sign-off, unverified records carrying `verifiedValue`, and `variants[0]` fallback.
  - Storage adapters preserve corrupted `localStorage` payloads untouched on hydration and enforce backup-before-write with read-back verification and conflict protection.
- **Stage 2 Acceptance:**
  - All 50 canonical products have an explicit, unique, matching `defaultVariantId` (exactly 1 valid default variant per product) verified by `validateCanonicalOverlay`.
  - Zero duplicate writable `stoneComponents` on `CompositionPolicyMetadata`, zero separately authored `CatalogueProduct.purity` / `purityVerificationStatus` fields, and zero prose-derived specs.
  - Each of the 10 `VVS-EF` allowlist products has been individually audited for evidence and composition; zero invented weights/purities.
- **Stage 3 Acceptance:**
  - `SYNTHETIC_METAL_RATES` and `SYNTHETIC_DIAMOND_RATES` are absent from active pricing; only `DEF003_*` tables exist.
  - Legacy `FG-SI`, `GH-VS`, `VVS` grades fail closed even with verified carats; `VVS-EF` adapter vs formula vs `VVS2-E` solitaire paths have zero cross-path fallback.
  - Hard runtime composition rules block Sapphire, Pearl, restricted crafts, and mixed Ruby/Emerald + diamond even when `manualApprovalRequired: false`.
  - Pricing eligibility and stock/fulfilment availability evaluate independently.
- **Stage 4 Acceptance:**
  - Catalogue displays `Metal Purity` when Gold and Platinum are represented; unverified purities (including Platinum items lacking verified `PT950`) and `"24 KT"` never appear in filter options or counts.
  - Compare, PDP, Quick Config, Wishlist, and Bag reflect independent pricing/availability accurately without blanket HUID/IGI/Gold-Purity claims, and surface non-destructive storage notices cleanly.
- **Stage 5 Acceptance:**
  - Full Playwright regression suite + `typecheck` + `lint` + production `build` pass cleanly.
  - `poc.product.tsx`, `HomeHero.tsx`, and historical orders (`JJ-ORD-2718`, `JJ-ORD-1042`, `JJ-ORD-3115`, `JJ-ORD-2940`) remain completely preserved.
  - Governance docs (`IMPLEMENTATION_TRACKER.md`, `CHANGELOG.md`, `TESTING_AND_QA.md`, `JEWELLERY_PRICING_SPECIFICATION.md`) updated with verified test evidence.

---

## 7. Stage 1 Focused Test Plan

Executed in Stage 1 via `npx playwright test tests/stage1-integrity-and-storage.spec.ts` (before Stage 2–5):

1. **Evidence Validation Unit Cases:**
   - Accepts valid `verified` records across all 5 domains (including `bis_huid_registry_ref` under `certification`, valid `referenceId`, valid ISO-8601 `verifiedAt`, and valid `owner_signoff`).
   - Rejects wrong domain (`diamond_weight` on gemstone component, `gemstone_weight` on diamond component, missing `certification` domain).
   - Rejects disallowed `sourceType` for a domain (e.g., `owner_signoff` on `gemstone_weight` or `certification`).
   - Rejects missing, blank, or non-ISO-8601 `verifiedAt` timestamps.
   - Rejects incomplete `owner_signoff` (missing `approvalId`, `"system"` `approvedBy`, prose `referencedArtifact`, missing domain in `attestedDomains`, or missing `demoOnlyDisclosure`).
   - Rejects `"unverified"`, `"manual_approval_only"`, or `"rejected"` records that carry `verifiedValue`.
   - Rejects missing, duplicated, or non-matching `defaultVariantId` without falling back to `variants[0]`.
2. **Corrupted Storage Recovery Cases (Cart & Wishlist):**
   - *Hydration preservation:* Corrupted JSON and `schemaVersion: 99` leave `caratcraft_cart_v1` / `caratcraft_wishlist_v1` untouched on load.
   - *Existing backup conflict:* Pre-populated `*_corrupt_backup_v1` with different content causes replacement write to fail (`existing-backup-conflict`), leaving both primary and existing backup payloads untouched.
   - *Backup read-back mismatch:* Write to `*_corrupt_backup_v1` succeeds while `getItem(backupKey)` returns a different string → primary write is blocked (`backup-verification-failed`) and original primary payload remains untouched.
   - *Primary write failure after successful backup:* Backup write + read-back succeed, then primary `setItem` throws → returns failure (`primary-write-failed`), retains confirmed backup and original primary payload untouched.
   - *Repeated hydration after failed backup:* Repeated reloads/hydrations keep original primary payload byte-identical, surface quarantine/blocked notice, and block checkout until explicit user reset.

---

## 8. Stage 5 Regression Test Plan

Executed across Desktop and Mobile viewports in Stage 5:

1. **Product-by-Product `VVS-EF` & Platinum Gating:** Verify allowlisted default `VVS-EF` items behave strictly per Stage 2 verified evidence; non-default variants are blocked from `catalogue-vvs-ef-default`; the 4 overlapping Platinum items and 2 Sapphire+`VVS-EF` items remain non-purchasable without auto-`PT950`.
2. **Non-Overridable Composition Negative Tests:** Deliberately mutate/construct fixtures with `manualApprovalRequired: false` on Sapphire, Pearl, Polki, Kundan, Meenakari, and mixed Ruby/Emerald + diamond products; verify pricing returns `price-unavailable` (`manual-approval-only` / `integrity-error`) and `Add to Bag` / `addToCart` fail closed.
3. **Legacy Grade & Rate Isolation:** Verify `FG-SI`, `GH-VS`, `VVS` with verified carat weights remain blocked (`legacy-unmapped-diamond-grade`); verify zero legacy synthetic rates (`5850` 14KT, `7500` 18KT, `9160` 22KT, `95k/115k/145k`) appear anywhere in pricing or breakup.
4. **Certified Solitaire Exact Gate:** Reject `0.99 ct`, `1.01 ct`, `1.25 ct`, `2` stones, `VVS-EF`, and invalid/unverified GIA/IGI `reportNumber`; verify zero fallback to `VVS-EF` or melee rates.
5. **Independent Pricing vs Availability:** Out-of-stock priced variant vs in-stock unpriced variant across PDP, Quick Config, Wishlist, Compare, and Cart.
6. **Purity Filters & UI Honesty:** Verify `Metal Purity` label when Gold & Platinum are present, exclusion of unverified purities and `24 KT`, and removal of blanket HUID/IGI/Gold-Purity labels in Compare.
7. **Preservation Regression:** Confirm `/poc/product`, `HomeHero.tsx`, `JJ-ORD-2718`, `JJ-ORD-2940`, `JJ-ORD-1042`, and `JJ-ORD-3115` retain exact expected behaviour.

---

## 9. Exact File Boundaries

- **Stage 1:**
  - `app/types/catalogue.ts`, `app/types/product-detail.ts`, `app/types/commerce.ts`
  - **New:** `app/utils/runtime-validators.ts`, `tests/stage1-integrity-and-storage.spec.ts`
  - `app/utils/cart-storage.ts`, `app/utils/wishlist-storage.ts`
- **Stage 2:**
  - **New:** `app/data/canonical-overlays.ts`
  - `app/data/product-detail.ts`, `app/data/catalogue.ts`, `app/data/homepage.ts`
- **Stage 3:**
  - `app/utils/product-pricing.ts`, `app/utils/product-url-state.ts`
- **Stage 4:**
  - `app/context/cart-context.tsx`, `app/context/wishlist-context.tsx`
  - `app/utils/catalogue-filters.ts`, `app/utils/catalogue-url-state.ts`, `app/routes/catalogue.tsx`
  - `app/components/catalogue/filter-sidebar.tsx`, `app/components/catalogue/mobile-filter-drawer.tsx`, `app/components/catalogue/active-filter-chips.tsx`, `app/components/catalogue/product-card.tsx`, `app/components/catalogue/quick-config-modal.tsx`
  - `app/components/pdp/purity-selector.tsx`, `app/components/pdp/diamond-quality-selector.tsx`, `app/components/pdp/product-configurator.tsx`, `app/components/pdp/product-specifications.tsx`, `app/components/pdp/price-breakdown.tsx`, `app/components/pdp/product-price.tsx`, `app/components/pdp/sticky-mobile-purchase-bar.tsx`
  - `app/components/compare/ProductCompareDrawer.tsx`
  - `app/routes/product.tsx`, `app/routes/wishlist.tsx`, `app/routes/bag.tsx`, `app/components/cart/cart-line-item.tsx`
- **Stage 5:**
  - `tests/product-identity-and-variants.spec.ts`, `tests/cart-state.spec.ts`, `tests/wishlist-state.spec.ts`, `tests/catalogue.spec.ts`, `tests/product-detail.spec.ts`, `tests/cart-ui.spec.ts`
  - `docs/IMPLEMENTATION_TRACKER.md`, `CHANGELOG.md`, `docs/TESTING_AND_QA.md`, `docs/JEWELLERY_PRICING_SPECIFICATION.md`
- **Explicitly Excluded Across All Stages:**
  - `app/routes/poc.product.tsx`
  - `app/components/home/HomeHero.tsx`
  - `app/components/home/MyOrdersSection.tsx`, `app/components/home/TrackOrderSection.tsx`, `app/routes/orders.tsx`

---

## 10. Unresolved Owner Decisions

*(Stage 1 is unblocked once this proposal is approved; these items apply to Stage 2–4 data and UI policy.)*

1. **Owner-Approved Grade Mapping & Evidence Scope for Stage 2:** Which specific products among legacy `FG-SI`/`GH-VS`/`VVS` items, the 4 Platinum `VVS-EF` items, and pure non-heritage Ruby (`prod-r10`) should receive explicit owner-approved DEF-003 grade mappings (`SI-IJ`, `SI-GH`, `VS-FG`) and verified weight/purity evidence in Stage 2, versus remaining intentionally `price-unavailable`?
2. **PLP & Compare Display for `isPriceEligible: false` Products (Stage 4):** Confirm whether `ProductCard` (`app/components/catalogue/product-card.tsx`) and `ProductCompareDrawer` (`app/components/compare/ProductCompareDrawer.tsx`) should replace static `CatalogueProduct.price` with `"Pricing Unavailable"` / `"Consultation Required"` when `isPriceEligible === false`.
3. **Resolving `JJ-ORD-1042` & `JJ-ORD-3115`:** Remains an independent unresolved historical-order decision outside Stage 3D-2B.

---

## 11. Risks, Assumptions and Limitations

- **Expected Purchasability Contraction:** Because legacy grades (`FG-SI`, `GH-VS`, `VVS`), unverified Platinum purities, and unverified weights will fail closed in Stages 2–3, fewer products will be automatically purchasable until explicit owner-approved DEF-003 grade mappings and verified evidence manifests are authored.
- **Test Fixture Impact:** Existing Playwright tests in `tests/catalogue.spec.ts`, `tests/product-detail.spec.ts`, `tests/cart-ui.spec.ts`, and `tests/product-identity-and-variants.spec.ts` that rely on legacy `FG-SI`/`GH-VS`/`VVS` rates or `SYNTHETIC_DIAMOND_RATES` will need coordinated Stage 5 updates alongside Stage 3–4 activation.
- **No Live External Verification:** Consistent with `PROJECT_INSTRUCTIONS.md`, BIS HUID and GIA/IGI dossier numbers represent fictional demonstration evidence validated structurally at runtime, not live external registry queries.
- **Browser `localStorage` Limits:** Backup-first recovery relies on available browser `localStorage` quota; under quota exhaustion, persistence is safely blocked rather than silently dropping user data.

---

## 12. Repository Status Evidence (Pre-Write Baseline)

- **Branch (Before):** `fix/phase-7-1-product-consistency`
- **HEAD (Before):** `94917b79222f48c104be524f73be112018632973`
- **`git status --short` (Before):** 29 modified tracked files (`M`) and 3 untracked `docs/` files (`??`), all preserved untouched; post-write status is reported in the accompanying handoff summary after creating `docs/STAGE_3D_2B_ARCHITECTURE_PROPOSAL.md`.

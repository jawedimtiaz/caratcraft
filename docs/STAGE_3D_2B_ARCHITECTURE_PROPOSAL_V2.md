# CaratCraft — Stage 3D-2B Architecture Proposal (V2 — Final)

**Document Status:** Complete Revised Architecture Specification (Investigation & Documentation Only)  
**Repository:** `jawedimtiaz/caratcraft`  
**Branch:** `fix/phase-7-1-product-consistency`  
**Baseline HEAD:** `94917b79222f48c104be524f73be112018632973` (`fix(pricing): harden VVS-EF default variant validation`)  
**Authorisation Status:** Stage 1 implementation is **NOT authorised**. Zero source, test, config, dependency, or Git state modifications performed.

---

## Executive Summary & Mandatory Preservations

This document supersedes the previous draft ([docs/STAGE_3D_2B_ARCHITECTURE_PROPOSAL.md](./STAGE_3D_2B_ARCHITECTURE_PROPOSAL.md), preserved intact) as the complete, self-contained **Stage 3D-2B Architecture Proposal (V2)** for **CaratCraft (Jawed Jewellers demonstration storefront)**. It incorporates all DEF-003 pricing contract v1.0 requirements and all independent review corrections:

1. **Original Approved DEF-003 Gemstone Rates Preserved:** `DEF003_GEMSTONE_RATES` uses **exactly** `Ruby: ₹28,000/ct` and `Emerald: ₹24,000/ct`—without introducing `Burmese Ruby` or `Zambian Emerald` classifications as approved pricing requirements.
2. **Mixed-Composition Policy Registry Empty by Default:** `APPROVED_MIXED_COMPOSITION_POLICIES` remains **strictly empty** until explicit owner approval. Neither an `approvedMixedCompositionPolicyRef` string nor a metadata flag (`manualApprovalRequired: false`) can establish approval; hard runtime restrictions always take precedence.
3. **Owner-Approved Restrictions vs Proposed Conservative Safeguards Clearly Separated:**
   - **Existing Owner-Approved Restrictions (Mandatory):** Sapphire, Pearl, heritage crafts **Polki / Kundan / Meenakari**, and mixed **Ruby/Emerald + diamond** compositions.
   - **Proposed Conservative Safeguards (Pending Owner Confirmation, Not Existing Decisions):** Additional craft tags `jadau`, `uncut_stone`, and `temple_craft`.
4. **Product-by-Product `VVS-EF` Adapter Eligibility:** No guaranteed eligible count is promised; Stage 2 evaluates each allowlisted product individually against metal-purity evidence, non-overridable composition rules, a valid `defaultVariantId`, allowlist membership, and all required pricing inputs. The four overlapping Platinum `VVS-EF` items remain non-purchasable while metal purity is unverified (`PT950` is never auto-assigned).
5. **Migration-Compatible `defaultVariantId` Plan:** Stage 1 introduces schemas and validators without assuming every existing product already defines `defaultVariantId` and never infers `variants[0]`; Stage 2 explicitly populates and validates `defaultVariantId` for all 50 canonical products, requiring exactly one valid default variant per product at Stage 2 acceptance.
6. **Single Variant-Level Stone Source, Discriminated Evidence Unions, Independent Pricing/Availability, and Backup-First Storage Recovery.**

### Mandatory Preservations (Unchanged)
- **DEF-003 Approved Pricing Contract v1.0** and approved rates ([docs/JEWELLERY_PRICING_SPECIFICATION.md](./JEWELLERY_PRICING_SPECIFICATION.md)).
- **`DEC-01` through `DEC-05`** preserved without alteration or reinterpretation.
- **Zero Invented Data:** Never invent missing weights, carats, purities, diamond grades, certifications, rates, fees, discounts, tax treatments, or purchase policies.
- **Immutable Historical Order Snapshots:** `MyOrdersSection.tsx`, `TrackOrderSection.tsx`, and `orders.tsx` remain untouched, preserving the owner-approved `JJ-ORD-2718` record, `JJ-ORD-2940`, and the unresolved status of `JJ-ORD-1042` and `JJ-ORD-3115`.
- **Strict 10-Product `VVS-EF` Adapter Allowlist** and the **two mixed Sapphire + `VVS-EF` blocks** (`prod-e07`, `prod-b05`).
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

// Owner-approved restricted craft tags vs proposed conservative safeguards (clearly separated)
export type ApprovedRestrictedCraftTag = "polki" | "kundan" | "meenakari";
export type ProposedSafeguardCraftTag = "jadau" | "uncut_stone" | "temple_craft";
export type CraftTag = ApprovedRestrictedCraftTag | ProposedSafeguardCraftTag;
```

- **Derived Read-Only Catalogue Purity Projection (Zero Separate Authored Fields):**
  - Remove separately authored `purity` and `purityVerificationStatus` fields that could disagree.
  - On `CatalogueProduct`:
    - `readonly purity: MetalPurity | "Unverified"` — projected solely from `defaultVariant.metalPurityEvidence`: equals `verifiedValue.purity` when `status === "verified"`, otherwise `"Unverified"`.
    - `readonly isPurityVerified: boolean` — projected strictly from `defaultVariant.metalPurityEvidence.status === "verified"`.
    - `readonly isPriceEligible: boolean` and `readonly isDefaultPurchasable: boolean` — projected from Stage 3 evaluators.
    - `readonly craftTags: readonly CraftTag[]` — projected from `overlay.composition.craftTags`.
  - On `CatalogueFilterState`:
    - `purities: MetalPurity[]` — never accepts `"Unverified"`, and `"24 KT"` is never emitted as a catalogue filter option while 0 verified `24 KT` products exist.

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
    stoneType: Exclude<GemstoneType, "Diamond" | "None">; // Exact DEF-003 stoneType ("Ruby" | "Emerald" | "Sapphire" | "Pearl")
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
  approvedMixedCompositionPolicyRef?: string; // Cannot establish approval unless registered in APPROVED_MIXED_COMPOSITION_POLICIES (empty by default)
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
  - Legacy plain numeric fields (`netGoldWeightGrams`, `grossWeightGrams`, `diamondCaratWeight`, `diamondPieces`, `pricingOnlyCaratFallback`) are retired across Stages 2–3 and never read as verified pricing inputs once overlays are normalized.
- **`CanonicalProductOverlay` / `ProductDetail`:**
  - Stage 1 schema defines `defaultVariantId?: string` on `ProductDetail` (migration-compatible) and `defaultVariantId: string` required on `CanonicalProductOverlay`.
  - Stage 2 populates and enforces non-empty, unique, matching `defaultVariantId` for all 50 canonical products.
  - `productStatus: "active" | "discontinued" | "manual_approval_only"`.
  - `composition: CompositionPolicyMetadata` (classification & policy only).
  - `integrityStatus: "valid" | "invalid-default-variant" | "invalid-schema"`.
  - Product-level summaries (`defaultMetal`, `defaultPurity`, `defaultDiamondQuality`, `supportedMetals`, `supportedPurities`, `supportedDiamondQualities`, stone summaries) are **derived read-only projections** from `variants[]` and `defaultVariant`, never independently editable.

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
- `CartItem` & `WishlistItem` carry optional `isPersistedInvalid?: boolean` and `validationError?: string` for quarantined records.

---

## 2. Evidence Validation and Storage Recovery Design

### 2.1 Evidence & Overlay Runtime Validation (`app/utils/runtime-validators.ts`)

1. **No Prose Inference:** `description`, `subtitle`, `images.altText`, `makingChargeOffer`, and `specifications` strings are never parsed to populate weights, carats, purities, or certifications. Missing data remains missing (`status: "unverified"`).
2. **Discriminated Evidence Checks (`validateVerificationEvidence`):**
   - Validates `domain` is one of the 5 allowed `EvidenceDomain` values.
   - Validates `sourceType` belongs strictly to that domain's permitted source set (`bis_huid_registry_ref` and `gemological_dossier` under `"certification"`, etc.).
   - When `status === "verified"`:
     - Requires valid non-empty ISO-8601 `verifiedAt` timestamp (`!Number.isNaN(Date.parse(verifiedAt))` and strict ISO pattern).
     - Requires non-empty `referenceId` when `sourceType !== "owner_signoff"`, OR complete `ownerSignOff` (`approvalId`, non-system `approvedBy`, valid ISO `approvedAt`, structured `referencedArtifact` not pointing to prose, non-empty `demoOnlyDisclosure`, and `attestedDomains.includes(record.domain)`).
     - Requires `verifiedValue` to exist and satisfy domain invariants (`netMetalWeightGrams > 0`, `grossWeightGrams >= netMetalWeightGrams`, `totalCaratWeight > 0`, integer `stoneCount >= 1`, `Metal` ↔ `MetalPurity` compatibility).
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
   - Unique product `id`, `sku`, `slug` and unique variant `id`, `sku` across all 50 canonical items.
   - `defaultVariantId` exists, is non-empty, and matches **exactly 1** variant in `variants`.
   - `overlay.composition.compositionType` agrees with variant `stoneComponents` (e.g., `"plain_metal"` has 0 stone components; `"diamond_only"` has 0 `"gemstone"` components).

### 2.2 Non-Destructive Corrupted Storage Recovery (`cart-storage.ts`, `wishlist-storage.ts`)

Both storage adapters (`caratcraft_cart_v1`, `caratcraft_wishlist_v1`) remove all automatic `clearCartFromStorage()` / `clearWishlistFromStorage()` calls from load/hydration paths and enforce a strict backup-first protocol:

1. **Hydration (`loadCartFromStorage` / `loadWishlistFromStorage`):**
   - Read raw string `rawOriginal` from `primaryKey`. **Never write, overwrite, or delete `primaryKey` during hydration.**
   - If JSON parsing fails or `schemaVersion` is unsupported: return `validItems: []` + `StorageQuarantineNotice` while leaving `rawOriginal` untouched.
   - If `schemaVersion === 1` with `Array.isArray(items)`: validate each item via `runtime-validators.ts` (`Metal` ↔ `MetalPurity` compatibility, finite non-negative snapshots, valid integer `ringSize`). Valid items load normally; invalid/contradictory items are quarantined in-memory (`isPersistedInvalid: true`, `isAvailable: false`, excluded from payable totals, checkout hard-blocked in `/bag`) and preserved until explicit user removal.
2. **Pre-Write Backup Guard (when `primaryKey` currently holds unreadable JSON or an unsupported schema version):**
   - Let `backupKey = "${primaryKey}_corrupt_backup_v1"`.
   - **Step A (Existing Backup Conflict Check):** Read `existingBackup = localStorage.getItem(backupKey)`. If `existingBackup !== null && existingBackup !== rawOriginal`, **abort write** (`persistenceBlocked: true`, `reason: "existing-backup-conflict"`). Do **not** overwrite the existing backup and do **not** overwrite `primaryKey`.
   - **Step B (Backup Write & Read-Back Confirmation):** Write `rawOriginal` to `backupKey` inside `try/catch`. Immediately read back `verifyBackup = localStorage.getItem(backupKey)`. If writing throws OR `verifyBackup !== rawOriginal`, **abort write** (`persistenceBlocked: true`, `reason: "backup-verification-failed"`) and retain `rawOriginal` in `primaryKey` untouched.
   - **Step C (Primary Replacement Write):** Only after `verifyBackup === rawOriginal` succeeds, write the new `schemaVersion: 1` envelope to `primaryKey`. If primary write throws, return `false` (`reason: "primary-write-failed"`), retain the confirmed backup, and surface the persistence error.
3. **Explicit User Reset Only:** Only explicit user actions (`Remove` item, `Clear Bag` / `Clear Wishlist`, or `Clear Preserved Backup`) may delete preserved primary or backup data.

---

## 3. Product Composition and Pricing Eligibility Rules

### 3.1 Approved DEF-003 Rate Tables (`app/utils/product-pricing.ts`)

All legacy synthetic rate tables (`SYNTHETIC_METAL_RATES`, `SYNTHETIC_DIAMOND_RATES`) and legacy fallback rates (`14 KT: 5850`, `18 KT: 7500`, `22 KT: 9160`, `FG-SI: 95000`, `GH-VS: 115000`, `VVS: 145000`) are removed from active pricing. Active pricing uses only:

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
- **`DEF003_GEMSTONE_RATES` (`Partial<Record<"Ruby" | "Emerald", number>>`):**
  - `"Ruby"`: `₹28,000/ct`
  - `"Emerald"`: `₹24,000/ct`
  - *(Preserves exact DEF-003 gemstone rates without introducing `Burmese Ruby` or `Zambian Emerald` classifications as approved pricing requirements; pure non-restricted Ruby/Emerald only with verified `gemstone_weight` evidence.)*
- **Simulated GST:** `3.0%` applied single-pass on pre-GST subtotal.

### 3.2 Hard Runtime Composition Rules & Empty Mixed-Composition Policy Registry

```ts
// Empty by design until explicit owner approval of a complete mixed-composition pricing policy.
// No policyRef string or metadata flag alone can establish approval.
export const APPROVED_MIXED_COMPOSITION_POLICIES: Readonly<
  Record<string, ApprovedMixedCompositionPolicy>
> = Object.freeze({});
```

Composition restrictions are enforced by **hard runtime rules** inspecting `variant.stoneComponents`, `overlay.composition.craftTags`, and `overlay.gemstone`. **Hard runtime restrictions always take precedence over metadata flags** such as `manualApprovalRequired: false` or an unrecognized `approvedMixedCompositionPolicyRef`:

1. **Existing Owner-Approved Mandatory Restrictions (Cannot Be Overridden by Metadata):**
   - **Sapphire & Pearl compositions:** Primary `gemstone` is `"Sapphire"` or `"Pearl"`, or any `stoneComponents` entry has `stoneType: "Sapphire" | "Pearl"`.
   - **Approved restricted heritage crafts:** `craftTags` includes `"polki"`, `"kundan"`, or `"meenakari"`.
   - **Mixed Ruby/Emerald + diamond compositions:** Any `"Ruby"` or `"Emerald"` piece that also has a `"diamond"` entry in `stoneComponents` or `variant.diamondQuality !== undefined`.
2. **Proposed Conservative Safeguards (Explicitly Labeled as Proposed, Pending Owner Confirmation):**
   - `craftTags` values `"jadau"`, `"uncut_stone"`, and `"temple_craft"` (when unpriced) are proposed as conservative Stage 3D-2B safeguards so traditional unpriced craft pieces stay blocked until owner-confirmed—never represented as prior existing owner decisions.
3. **Precedence Rule:**
   - If any restricted composition is detected at runtime, it resolves to `isPriceEligible: false`, `ineligibilityReason: "manual-approval-only"`, `pricingSource: "price-unavailable"`, **even if `manualApprovalRequired: false` is set in data** and **even if `approvedMixedCompositionPolicyRef` is populated** (because `APPROVED_MIXED_COMPOSITION_POLICIES` is empty and no policy reference string alone can grant approval).

### 3.3 Unambiguous `VVS-EF` Paths & Independent Pricing/Availability Evaluation

Pricing evaluation (`evaluateVariantPricingEligibility`) is strictly independent of stock/fulfilment (`evaluateVariantAvailability`) and executes with **zero cross-path fallback**:

1. **Gate 0 — Overlay & Default Variant Integrity:** `overlay.integrityStatus === "valid"` and `defaultVariantId` resolves to exactly 1 valid variant. *Fail → `integrity-error`.*
2. **Gate 1 — Metal Purity Verification:** `variant.metalPurityEvidence.status === "verified"` and `metal` ↔ `purity` compatible (`Platinum` ↔ `PT950`; Gold ↔ `14/18/22/24 KT`). *Fail → `unverified-metal-purity`.*
3. **Gate 2 — Hard Non-Overridable Composition Gate:** Enforces Section 3.2 restrictions regardless of `manualApprovalRequired: false` or unregistered `approvedMixedCompositionPolicyRef`. *Fail → `manual-approval-only`.*
4. **Gate 3 — Certified Solitaire Path (`compositionType === "certified_solitaire"`):**
   - Strictly isolated path: requires verified `metalWeightEvidence` (`netMetalWeightGrams > 0`) and runtime-validated `SolitaireCertificationDossier` (`1.00 ct` exact, `1` center stone, `VVS2-E`, verified `GIA`/`IGI` dossier). Any failure → `unverified-solitaire-dossier` (**never** falls back to `VVS-EF` adapter or melee rates).
5. **Gate 4 — Preserved 10-Product `VVS-EF` Adapter (`catalogue-vvs-ef-default`):**
   - Bound **only** to `VVS_EF_ADAPTER_ALLOWLIST` (`prod-r04, prod-r07, prod-r11, prod-e01, prod-n02, prod-n07, prod-b01, prod-s01, prod-s02, prod-s04`, excluding `prod-e07` and `prod-b05`) when `variant.id === product.defaultVariantId` and `variant.diamondQuality === "VVS-EF"`.
   - **Non-default variants** of allowlisted products are **always blocked** from `catalogue-vvs-ef-default`.
   - Allowlisted products (including the Gold `VVS-EF` items) are treated as **potentially eligible only after individually verifying**: metal-purity evidence, non-overridable composition restrictions, a valid canonical `defaultVariantId`, exact allowlist membership, and finite positive `catalogueBasePricePreGst`. Stage 2 establishes eligibility **product by product** with **no promised eligible count**; the 4 overlapping Platinum items stay non-purchasable while purity is unverified.
   - If an allowlisted default `VVS-EF` variant fails `catalogue-vvs-ef-default`, it **fails closed (`price-unavailable`) and never falls back** to `DEF003_DIAMOND_RATES["VVS-EF"]`.
6. **Gate 5 — Formula Pricing Path (`DEF003_*`):**
   - Applies only when the variant is **not** `certified_solitaire` and **not** a default `VVS-EF` variant of an allowlisted product (including `VVS-EF` outside the 10-product allowlist or non-default variants of allowlisted products).
   - Rejects legacy diamond grades `FG-SI`, `GH-VS`, `VVS` as `legacy-unmapped-diamond-grade` even if carat weight is verified.
   - Requires verified `metalWeightEvidence` (`netMetalWeightGrams > 0`), approved `DEF003_METAL_RATES[purity]`, and:
     - Plain metal (`gemstone === "None"`, 0 stone components): Category 1 formula.
     - Approved diamond formula (`SI-IJ`, `SI-GH`, `VS-FG`, or non-adapter `VVS-EF`): every `"diamond"` component in `variant.stoneComponents` must have an approved grade and `weightEvidence.status === "verified"` (`totalCaratWeight > 0`, `stoneCount > 0`).
     - Pure non-restricted `"Ruby"` or `"Emerald"` (no diamonds, no restricted craft): `gemstone_weight` verified evidence (`totalCaratWeight > 0`) priced strictly via `DEF003_GEMSTONE_RATES["Ruby"]` (`₹28,000/ct`) or `DEF003_GEMSTONE_RATES["Emerald"]` (`₹24,000/ct`).
   - Any missing input fails closed (`price-unavailable`) with **no fallback** to the adapter or legacy rates.

### 3.4 Combined Purchasability (`resolvePurchasability`)
- `evaluateVariantAvailability(overlay, variant, selection)` independently checks `productStatus === "active"`, URL param validity, explicit variant match (no `variants[0]` fallback), `variant.inStock`, and ring-size support.
- `isPurchasable = integrityValid && pricing.isPriceEligible && availability.isAvailable && availability.isFulfillable`.

---

## 4. Canonical Default-Variant Migration Plan (`defaultVariantId`)

1. **Stage 1 (Migration-Compatible Schema & Validator Readiness):**
   - Introduces `defaultVariantId?: string` on `ProductDetail` (and `defaultVariantId: string` on `CanonicalProductOverlay`) alongside `validateDefaultVariantIntegrity(product)`.
   - Stage 1 does **not** assume every existing un-migrated product record already defines `defaultVariantId`.
   - **Never** infer a default variant using `variants[0]`. If `defaultVariantId` is missing, blank, duplicated, or matches `!== 1` variant, `validateDefaultVariantIntegrity` returns `integrityStatus: "invalid-default-variant"` and the product fails closed (`isPriceEligible: false`, `isPurchasable: false`).
2. **Stage 2 (Explicit Population & Product-by-Product Validation):**
   - Explicitly populates and validates `defaultVariantId` and `variants[]` for **every canonical product** (all 50 products: 45 catalogue + 5 standalone) in `app/data/canonical-overlays.ts`.
   - Stage 2 acceptance requires **exactly one** valid default variant (`defaultVariantId` unique and matching 1 variant) for every canonical product, while missing physical/evidence fields stay `status: "unverified"` (never invented).
   - Eliminates duplicate writable product-level fields (`defaultMetal`, `defaultPurity`, `defaultDiamondQuality`, `supportedMetals`, `supportedPurities`, `supportedDiamondQualities`, writable `CatalogueProduct.purity`) by deriving them solely from the validated overlay and its default variant.

---

## 5. Five Implementation Stages & Dependencies

```
Stage 1: Schemas, Runtime Validators, Backup-First Storage + Stage 1 Focused Integrity Tests
   │
   ▼
Stage 2: Canonical Overlays (50 Products), Explicit defaultVariantId, Derived Catalogue Projections
   │
   ▼
Stage 3: DEF003_* Rate Tables, Hard Composition Rules, Independent Pricing & Availability Engine
   │
   ▼
Stage 4: Non-Destructive Contexts, Metal Purity Filters & Storefront UI Compatibility
   │
   ▼
Stage 5: Cross-Journey Regression & Negative Suite, Docs Closure, Final QA Gate
```

| Stage | Prerequisites | Scope Summary |
|---|---|---|
| **Stage 1** | Approved Stage 3D-2B V2 proposal | Discriminated evidence unions, variant-only stone components, policy-only composition metadata, migration-compatible `defaultVariantId`, `runtime-validators.ts`, backup-first storage adapters, and **Stage 1 focused integrity tests**. |
| **Stage 2** | Stage 1 green (`typecheck`, `lint`, Stage 1 tests) | Author `canonical-overlays.ts` for all 50 products with explicit `defaultVariantId`, product-by-product evidence audit (no guaranteed `VVS-EF` count, zero invented specs), derived `CatalogueProduct` & `ProductDetail` projections, retire `pricingOnlyCaratFallback`. |
| **Stage 3** | Stage 2 all 50 products passing `validateDefaultVariantIntegrity` | Replace `SYNTHETIC_*` rate tables with `DEF003_*` (exact `Ruby: 28000`, `Emerald: 24000`), keep `APPROVED_MIXED_COMPOSITION_POLICIES` empty, enforce hard non-overridable composition rules, block legacy diamond grades, and enforce independent pricing/availability evaluators with zero cross-path fallback. |
| **Stage 4** | Stage 3 passing `typecheck` & pricing unit checks | Wire storage quarantine/backup notices into contexts & `/bag`/`/wishlist`; update `Metal Purity` filter facets using derived `isPurityVerified` (no unverified/`24 KT` filter values); update PDP/QuickConfig/Compare UI cleanly. |
| **Stage 5** | Stages 1–4 complete | Run full Playwright cross-journey regression & negative suite (including `manualApprovalRequired: false` override negatives), confirm `poc/product`, `HomeHero.tsx`, and historical orders untouched, and close docs. |

---

## 6. Stage-Specific Acceptance Criteria

- **Stage 1 Acceptance:**
  - Zero TypeScript, ESLint, or build errors; 100% pass on `tests/stage1-integrity-and-storage.spec.ts`.
  - Runtime validators reject domain/source mismatches, invalid timestamps, incomplete owner sign-off, unverified records carrying `verifiedValue`, and `variants[0]` inference.
  - Storage adapters preserve corrupted `localStorage` payloads untouched on hydration and enforce backup-before-write with read-back verification and conflict protection.
- **Stage 2 Acceptance:**
  - Every canonical product (50/50) resolves **exactly one** valid `defaultVariantId` via `validateCanonicalOverlay`.
  - Zero duplicate `stoneComponents` on `CompositionPolicyMetadata`, zero separately authored `CatalogueProduct.purity` / `purityVerificationStatus` fields, and zero prose-derived physical specs.
  - Individual product-by-product eligibility established across all 10 `VVS-EF` allowlist items without promising a guaranteed purchasable count; zero invented specs.
- **Stage 3 Acceptance:**
  - Legacy `SYNTHETIC_METAL_RATES` and `SYNTHETIC_DIAMOND_RATES` absent from active pricing; `DEF003_GEMSTONE_RATES` contains strictly `Ruby: 28000` and `Emerald: 24000`; `APPROVED_MIXED_COMPOSITION_POLICIES` is empty (`Object.freeze({})`).
  - Legacy `FG-SI`, `GH-VS`, `VVS` grades fail closed even with verified carats; `VVS-EF` adapter vs formula vs `VVS2-E` solitaire paths have zero cross-path fallback.
  - Hard runtime composition rules block Sapphire, Pearl, Polki, Kundan, Meenakari (plus proposed conservative safeguards if confirmed), and mixed Ruby/Emerald + diamond even when `manualApprovalRequired: false` or an unrecognized `policyRef` is present.
  - Pricing eligibility and stock/fulfilment availability evaluate independently.
- **Stage 4 Acceptance:**
  - Catalogue displays `Metal Purity` when Gold and Platinum are represented; unverified purities (including Platinum items lacking verified `PT950`) and `"24 KT"` never appear in filter options or counts.
  - Compare, PDP, Quick Config, Wishlist, and Bag reflect independent pricing/availability accurately without blanket HUID/IGI/Gold-Purity claims, and surface non-destructive storage notices cleanly.
- **Stage 5 Acceptance:**
  - Full Playwright regression suite + `typecheck` + `lint` + production `build` pass cleanly.
  - `poc.product.tsx`, `HomeHero.tsx`, and historical orders (`JJ-ORD-2718`, `JJ-ORD-2940`, `JJ-ORD-1042`, `JJ-ORD-3115`) remain completely preserved.
  - Governance docs (`IMPLEMENTATION_TRACKER.md`, `CHANGELOG.md`, `TESTING_AND_QA.md`, `JEWELLERY_PRICING_SPECIFICATION.md`) updated with verified test evidence.

---

## 7. Stage 1 Focused Test Plan

Executed in Stage 1 via `npx playwright test tests/stage1-integrity-and-storage.spec.ts`:

1. **Evidence Validation Unit Cases:**
   - Valid `verified` records across all 5 domains (`bis_huid_registry_ref` under `certification`, valid `referenceId`, valid ISO-8601 `verifiedAt`, complete `owner_signoff`).
   - Incorrect evidence domains (`diamond_weight` on gemstone component, `gemstone_weight` on diamond component, non-`certification` on `certificationEvidence`).
   - Disallowed `sourceType` per domain (`owner_signoff` rejected on `gemstone_weight` and `certification`).
   - Missing, blank, or non-ISO-8601 `verifiedAt` timestamps.
   - Incomplete `owner_signoff` (missing `approvalId`, `"system"` `approvedBy`, invalid `approvedAt`, prose `referencedArtifact`, missing domain in `attestedDomains`, missing `demoOnlyDisclosure`).
   - `"unverified"`, `"manual_approval_only"`, or `"rejected"` records carrying `verifiedValue`.
   - Missing, duplicated, or non-matching `defaultVariantId` failing closed without `variants[0]` fallback.
2. **Corrupted Storage Recovery Cases (Cart & Wishlist):**
   - Corrupted JSON / `schemaVersion: 99` hydration leaves `caratcraft_cart_v1` / `caratcraft_wishlist_v1` byte-identical.
   - Existing backup key containing different data blocks replacement write (`existing-backup-conflict`), preserving both backup and primary payloads.
   - Backup write succeeding while read-back returns a different value blocks primary write (`backup-verification-failed`), preserving original primary payload.
   - Primary write failing after successful backup returns `primary-write-failed` and retains both confirmed backup and original primary payload.
   - Repeated hydrations after a failed backup keep original primary payload untouched, preserve quarantine/blocked notice, and block checkout until explicit user reset.

---

## 8. Stage 5 Regression Test Plan

Executed across Desktop and Mobile viewports in Stage 5:

1. **Non-Overridable Composition Negative Tests (Mandatory):** Deliberately author `manualApprovalRequired: false` (and dummy `approvedMixedCompositionPolicyRef: "POLICY-OVERRIDE-TEST"`) on Sapphire, Pearl, Polki, Kundan, Meenakari, mixed Ruby/Emerald + diamond, and `jadau`/`uncut_stone` (if confirmed) fixtures; assert `evaluateVariantPricingEligibility` returns `isPriceEligible: false` (`manual-approval-only`), `APPROVED_MIXED_COMPOSITION_POLICIES` remains empty, and `Add to Bag` / `addToCart` fail closed.
2. **Product-by-Product `VVS-EF` & Platinum Gating:** Verify allowlisted default `VVS-EF` items behave per individually verified Stage 2 evidence; non-default variants are blocked from `catalogue-vvs-ef-default`; the 4 Platinum overlap items and 2 Sapphire+`VVS-EF` items remain non-purchasable without auto-`PT950`; failed adapter items never fall back to formula `VVS-EF`.
3. **DEF-003 Gemstone & Diamond Rate Isolation:** Verify `Ruby: ₹28,000/ct`, `Emerald: ₹24,000/ct`, `14/18/22/24 KT` & `PT950` rates, and `SI-IJ/SI-GH/VS-FG/VVS-EF` rates; verify `FG-SI`, `GH-VS`, `VVS` with verified carats fail as `legacy-unmapped-diamond-grade`; verify zero legacy synthetic rates appear.
4. **Certified Solitaire Exact Gate:** Reject `0.99 ct`, `1.01 ct`, `1.25 ct`, `2` stones, `VVS-EF`, and invalid/unverified GIA/IGI `reportNumber`; verify zero fallback.
5. **Independent Pricing vs Availability & `defaultVariantId` Integrity:** Out-of-stock priced variant vs in-stock unpriced variant; missing/duplicated/unmatched `defaultVariantId` fails closed across PDP, Quick Config, Compare, Wishlist, and Cart.
6. **Purity Filters & UI Honesty:** `Metal Purity` label when Gold & Platinum are present; unverified purities and `24 KT` absent from filters; no blanket HUID/IGI/Gold-Purity claims in Compare.
7. **Preservation Regression:** Confirm `/poc/product`, `HomeHero.tsx`, `JJ-ORD-2718`, `JJ-ORD-2940`, `JJ-ORD-1042`, and `JJ-ORD-3115` remain untouched.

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
  - `app/routes/poc.product.tsx`, `app/components/home/HomeHero.tsx`, `app/components/home/MyOrdersSection.tsx`, `app/components/home/TrackOrderSection.tsx`, `app/routes/orders.tsx`

---

## 10. Unresolved Owner Decisions

*(Stage 1 is unblocked once this V2 proposal is approved; these items apply to Stage 2–4 policy and data scope.)*

1. **Proposed Conservative Craft Safeguards (`jadau`, `uncut_stone`, `temple_craft`):** Confirm whether these proposed safeguards should be enforced alongside the existing owner-approved restrictions (`polki`, `kundan`, `meenakari`) in Stage 3, or narrowed strictly to the existing owner-approved list.
2. **Owner-Approved Grade Mapping & Evidence Scope for Stage 2:** Which specific products among legacy `FG-SI`/`GH-VS`/`VVS` items, the 4 Platinum `VVS-EF` items, and pure non-restricted Ruby (`prod-r10`) should receive explicit owner-approved DEF-003 grade mappings (`SI-IJ`, `SI-GH`, `VS-FG`) and verified weight/purity evidence in Stage 2, versus remaining intentionally `price-unavailable`?
3. **PLP & Compare Display for `isPriceEligible: false` Products (Stage 4):** Confirm whether `ProductCard` (`app/components/catalogue/product-card.tsx`) and `ProductCompareDrawer` (`app/components/compare/ProductCompareDrawer.tsx`) should replace static `CatalogueProduct.price` with `"Pricing Unavailable"` / `"Consultation Required"` when `isPriceEligible === false`.
4. **Resolving `JJ-ORD-1042` & `JJ-ORD-3115`:** Remains an independent unresolved historical-order decision outside Stage 3D-2B.

---

## 11. Risks, Assumptions and Limitations

- **Expected Purchasability Contraction:** Because legacy diamond grades (`FG-SI`, `GH-VS`, `VVS`), unverified Platinum purities, and unverified weights fail closed across Stages 2–3, fewer products will be automatically purchasable until explicit owner-approved DEF-003 grade mappings and verified evidence manifests are authored.
- **Test Fixture Impact:** Existing Playwright tests in `tests/catalogue.spec.ts`, `tests/product-detail.spec.ts`, `tests/cart-ui.spec.ts`, and `tests/product-identity-and-variants.spec.ts` that rely on legacy `FG-SI`/`GH-VS`/`VVS` rates or `SYNTHETIC_DIAMOND_RATES` will require coordinated Stage 5 updates alongside Stage 3–4 activation.
- **No Live External Verification:** Per `PROJECT_INSTRUCTIONS.md`, BIS HUID and GIA/IGI dossier numbers represent fictional demonstration evidence validated structurally at runtime, not live external registry queries.
- **Browser `localStorage` Quota Limits:** Backup-first recovery depends on available browser `localStorage` quota; under quota exhaustion or backup conflict, persistence is safely blocked rather than silently overwriting user data.

---

## 12. Repository Status Evidence (Pre-Write Baseline)

- **Branch (Before):** `fix/phase-7-1-product-consistency`
- **HEAD (Before):** `94917b79222f48c104be524f73be112018632973`
- **`git status --short` (Before):** 29 modified tracked files (`M`) and 4 untracked `docs/` files (`??`, including preserved `docs/STAGE_3D_2B_ARCHITECTURE_PROPOSAL.md`). Complete pre- and post-write status is reported in the accompanying handoff summary.

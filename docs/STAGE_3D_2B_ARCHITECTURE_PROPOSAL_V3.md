# CaratCraft — Stage 3D-2B Architecture Proposal (V3 — Final)

**Document Status:** Final Technical Architecture Specification (Investigation & Documentation Only)  
**Repository:** `jawedimtiaz/caratcraft`  
**Branch:** `fix/phase-7-1-product-consistency`  
**Baseline HEAD:** `94917b79222f48c104be524f73be112018632973` (`fix(pricing): harden VVS-EF default variant validation`)  
**Authorisation Status:** Stage 1 implementation is **NOT authorised**. Zero source, test, config, dependency, or Git state modifications performed.

---

## Executive Summary & V3 Clarifications

This document supersedes V1 ([docs/STAGE_3D_2B_ARCHITECTURE_PROPOSAL.md](./STAGE_3D_2B_ARCHITECTURE_PROPOSAL.md)) and V2 ([docs/STAGE_3D_2B_ARCHITECTURE_PROPOSAL_V2.md](./STAGE_3D_2B_ARCHITECTURE_PROPOSAL_V2.md)), both preserved untouched, as the complete **Stage 3D-2B Architecture Proposal (V3)** for **CaratCraft (Jawed Jewellers demonstration storefront)**. It resolves all three final technical clarifications (`DEF-01`, `DEF-02`, `DEF-03`) alongside all prior DEF-003, DEC-01–DEC-05, and historical order requirements:

1. **`DEF-01` — `VerifiedProvenance` Type / Runtime Consistency:** Compile-time TypeScript `VerifiedProvenance<S>` and runtime `validateVerificationEvidence()` enforce **identical rules**. When `sourceType !== "owner_signoff"`, a non-empty `referenceId` is **strictly mandatory** (`ownerSignOff` is optional corroborating metadata only and **cannot** substitute for missing `referenceId`). When `sourceType === "owner_signoff"` (permitted only for `metal_purity`, `metal_weight`, `diamond_weight`—never `gemstone_weight` or `certification`), complete `ownerSignOff` is strictly mandatory (`referenceId` is optional, non-empty if present).
2. **`DEF-02` — Quarantined Cart / Wishlist Preservation:** Invalid/contradictory records inside a valid `schemaVersion: 1` envelope are retained as `QuarantinedStorageRecord`s alongside valid items, survive every subsequent valid write (`addToCart`, `updateQuantity`, `removeFromCart`, `addToWishlist`, `removeFromWishlist`, `toggleWishlist`) across reloads, hard-block `/bag` checkout while any quarantined record remains, and are removed **only** via explicit user removal (`removeQuarantinedRecord(quarantineId)`) or explicit `clearCart()` / `clearWishlist()`.
3. **`DEF-03` — Backup Recovery Boundaries:** Separately specifies and tests all six storage failure/recovery scenarios—(1) corrupted JSON, (2) unsupported schema versions, (3) valid JSON containing invalid items, (4) existing backup conflicts, (5) backup verification failures, and (6) primary write failures after successful backup—preserving original data in every failure scenario and never silently overwriting existing backups.

### Mandatory Preservations (Unchanged)
- **DEF-003 Approved Pricing Contract v1.0** and approved rates ([docs/JEWELLERY_PRICING_SPECIFICATION.md](./JEWELLERY_PRICING_SPECIFICATION.md)): `Ruby: ₹28,000/ct`, `Emerald: ₹24,000/ct` (no `Burmese Ruby` or `Zambian Emerald` classifications), `14 KT: ₹4,550/g`, `18 KT: ₹5,850/g`, `22 KT: ₹7,150/g`, `24 KT: ₹7,800/g`, `PT950: ₹4,200/g`, `SI-IJ: ₹45,000/ct`, `SI-GH: ₹55,000/ct`, `VS-FG: ₹75,000/ct`, `VVS-EF: ₹1,05,000/ct`, `Certified Solitaire (1.00ct VVS2-E): ₹4,25,000/ct`, `3.0%` simulated GST.
- **`DEC-01` through `DEC-05`** preserved without alteration or reinterpretation.
- **Zero Invented Data:** Never invent missing weights, carats, purities, grades, certifications, rates, fees, discounts, tax treatments, or purchase policies.
- **Immutable Historical Order Snapshots:** `MyOrdersSection.tsx`, `TrackOrderSection.tsx`, and `orders.tsx` remain untouched, preserving `JJ-ORD-2718`, `JJ-ORD-2940`, and the unresolved status of `JJ-ORD-1042` and `JJ-ORD-3115`.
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

// Existing owner-approved restricted craft tags vs proposed conservative safeguards
export type ApprovedRestrictedCraftTag = "polki" | "kundan" | "meenakari";
export type ProposedSafeguardCraftTag = "jadau" | "uncut_stone" | "temple_craft";
export type CraftTag = ApprovedRestrictedCraftTag | ProposedSafeguardCraftTag;
```

- **Derived Read-Only Catalogue Purity Projection (Zero Separate Authored Fields):**
  - Remove separately authored `purity` and `purityVerificationStatus` fields.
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

#### `DEF-01`: Exact Compile-Time / Runtime Aligned `VerifiedProvenance<S>` & Discriminated Evidence Unions

Non-`owner_signoff` verified records **must** supply a non-empty `referenceId` (`ownerSignOff` is optional corroborating metadata only and cannot substitute for `referenceId`). `owner_signoff` verified records are permitted **only** on domains whose source union includes `"owner_signoff"` (`metal_purity`, `metal_weight`, `diamond_weight`) and **must** supply a complete `OwnerSignOffEvidence` (`referenceId` optional, non-empty if present).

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

export type VerifiedProvenance<S extends string> =
  | {
      sourceType: Exclude<S, "owner_signoff">;
      referenceId: string;                 // Mandatory non-empty reference; ownerSignOff cannot substitute
      ownerSignOff?: OwnerSignOffEvidence; // Optional corroborating metadata; validated if provided
    }
  | (Extract<S, "owner_signoff"> extends never
      ? never
      : {
          sourceType: "owner_signoff";
          referenceId?: string;              // Optional; if present, must be non-empty trimmed string
          ownerSignOff: OwnerSignOffEvidence; // Mandatory complete owner sign-off
        });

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
  - `metalPurityEvidence: MetalPurityEvidenceRecord`, `metalWeightEvidence: MetalWeightEvidenceRecord`, `hallmarkEvidence?: CertificationEvidenceRecord`, `stoneComponents: StoneComponentSpec[]`
  - `inStock: boolean`, `readyToShip: boolean`, `deliveryDays: number`, `supportedSizes?: number[]`
  - Legacy plain numeric fields (`netGoldWeightGrams`, `grossWeightGrams`, `diamondCaratWeight`, `diamondPieces`, `pricingOnlyCaratFallback`) are retired across Stages 2–3 and never read as verified pricing inputs once overlays are normalized.
- **`CanonicalProductOverlay` / `ProductDetail`:**
  - Stage 1 schema defines `defaultVariantId?: string` on `ProductDetail` (migration-compatible) and `defaultVariantId: string` required on `CanonicalProductOverlay`.
  - Stage 2 populates and validates `defaultVariantId` for all 50 canonical products.
  - `productStatus: "active" | "discontinued" | "manual_approval_only"`, `composition: CompositionPolicyMetadata`, `integrityStatus: "valid" | "invalid-default-variant" | "invalid-schema"`.
  - Product-level summaries (`defaultMetal`, `defaultPurity`, `defaultDiamondQuality`, `supportedMetals`, `supportedPurities`, `supportedDiamondQualities`, stone summaries) are derived read-only projections.
- **Independent Evaluators:** `VariantPricingEvaluation` (`isPriceEligible`, `pricingSource`, `ineligibilityReason`, pre-GST figures), `VariantAvailabilityEvaluation` (`isAvailable`, `isFulfillable`, `variant`, `reason`), and `VariantPurchasabilityResult` (`isPurchasable`).

### 1.3 Persisted Cart & Wishlist Types (`app/types/commerce.ts`)

- `SelectedConfiguration.purity: MetalPurity`.
- **`DEF-02` & `DEF-03` Quarantine and Recovery Types:**
```ts
export interface QuarantinedStorageRecord {
  quarantineId: string;        // Deterministic key e.g. `quarantine__${index}__${rawHint}`
  rawEntry: unknown;           // Exact original parsed item preserved verbatim across subsequent writes
  validationError: string;
  productIdHint?: string;
  titleHint?: string;
}

export type StorageRecoveryReason =
  | "corrupted-json"
  | "unsupported-schema-version"
  | "invalid-items-quarantined"
  | "existing-backup-conflict"
  | "backup-verification-failed"
  | "primary-write-failed";

export interface StorageQuarantineNotice {
  storageKey: string;
  backupKey?: string;
  backupVerified: boolean;
  persistenceBlocked: boolean;
  reason: StorageRecoveryReason;
  quarantinedCount: number;
}

export interface StorageLoadResult<T> {
  validItems: T[];
  quarantinedRecords: QuarantinedStorageRecord[];
  notice?: StorageQuarantineNotice;
  rawEnvelopeState: "empty" | "valid-v1" | "corrupted-json" | "unsupported-schema-version";
}

export interface StorageSaveResult {
  success: boolean;
  persistenceBlocked: boolean;
  notice?: StorageQuarantineNotice;
}
```
- Extend `CartSummary`:
  - `hasQuarantinedItems: boolean`, `quarantinedCount: number` (while `hasUnavailableItems` is `true` whenever `quarantinedRecords.length > 0` OR any evaluated canonical item has `isAvailable === false`).
- Extend `CartContextValue` & `WishlistContextValue`:
  - `quarantinedRecords: QuarantinedStorageRecord[]`, `storageNotice?: StorageQuarantineNotice`
  - `removeQuarantinedRecord: (quarantineId: string) => StorageSaveResult`
  - `clearStorageBackup: () => boolean` (explicit user reset of backup key only when explicitly invoked by user).

---

## 2. Evidence Validation, Quarantined Preservation & Backup Recovery Design

### 2.1 Evidence & Overlay Runtime Validation (`app/utils/runtime-validators.ts`)

1. **No Prose Inference:** `description`, `subtitle`, `images.altText`, `makingChargeOffer`, and `specifications` strings are never parsed for physical specs; missing fields remain `status: "unverified"`.
2. **`DEF-01` Identical Compile-Time / Runtime `validateVerificationEvidence(record, expectedDomain)`:**
   - Checks `record.domain === expectedDomain` and `record.domain` ∈ `EvidenceDomain`.
   - When `record.status !== "verified"` (`"unverified" | "manual_approval_only" | "rejected"`):
     - **Rejects** if `"verifiedValue" in record && record.verifiedValue !== undefined`.
     - **Rejects** if `"verifiedAt" in record && record.verifiedAt !== undefined`.
   - When `record.status === "verified"`:
     - Validates `record.sourceType` belongs strictly to `PERMITTED_SOURCES[record.domain]` (`bis_huid_registry_ref` and `gemological_dossier` under `"certification"`, etc.).
     - Validates `record.verifiedAt` is a strict non-empty ISO-8601 UTC/offset timestamp (`ISO_TIMESTAMP_REGEX.test(...) && !Number.isNaN(Date.parse(...))`).
     - **Exact `VerifiedProvenance<S>` Branch Rule (No Substitution):**
       - *Branch A (`record.sourceType === "owner_signoff"`):*
         - Fails if `"owner_signoff"` is not permitted for `record.domain` (`gemstone_weight` and `certification` always reject `"owner_signoff"`).
         - Requires `record.ownerSignOff` to be present and pass `validateOwnerSignOffEvidence(record.ownerSignOff, record.domain)`.
         - If `record.referenceId !== undefined`, requires `typeof record.referenceId === "string" && record.referenceId.trim().length > 0`.
       - *Branch B (`record.sourceType !== "owner_signoff"`):*
         - Requires `typeof record.referenceId === "string" && record.referenceId.trim().length > 0`. **Even if a complete `ownerSignOff` is attached, a missing or whitespace-only `referenceId` MUST fail validation.**
         - If `record.ownerSignOff !== undefined`, validates `validateOwnerSignOffEvidence(record.ownerSignOff, record.domain)` so malformed optional metadata is never silently accepted.
     - Validates `record.verifiedValue` domain invariants (`netMetalWeightGrams > 0`, `grossWeightGrams >= netMetalWeightGrams`, `totalCaratWeight > 0`, integer `stoneCount >= 1`, `Metal` ↔ `MetalPurity` compatibility).
3. **Stone Component, Solitaire & Overlay Consistency:**
   - Diamond components accept only `weightEvidence.domain === "diamond_weight"`; gemstone components accept only `weightEvidence.domain === "gemstone_weight"`; certifications accept only `domain === "certification"`.
   - `validateSolitaireDossier`: `lab` ∈ `["GIA", "IGI"]`, valid `reportNumber`, `centerStoneCarat === 1`, `centerStoneCount === 1`, `clarityGrade === "VVS2"`, `colourGrade === "E"`, `combinedGrade === "VVS2-E"`, and `evidence` passing `validateVerificationEvidence` with `domain: "certification"`, `sourceType: "gemological_dossier"`, `status: "verified"`.
   - `validateCanonicalOverlay`: unique product `id`/`sku`/`slug` and variant `id`/`sku` across all 50 products, `defaultVariantId` non-empty and matching **exactly 1** variant, and `overlay.composition.compositionType` consistent with variant `stoneComponents`.

### 2.2 `DEF-02` — Quarantined Cart & Wishlist Record Preservation (`cart-storage.ts`, `wishlist-storage.ts`, `cart-context.tsx`, `wishlist-context.tsx`)

1. **Hydration Partitioning (Non-Destructive):**
   - When `primaryKey` contains a valid `schemaVersion: 1` envelope (`Array.isArray(parsed.items)`), iterate every element `rawEntry` at index `i`:
     - If valid per `isValidStoredCartItem` / `isValidWishlistItem` (enforcing `Metal` ↔ `MetalPurity` compatibility, finite non-negative snapshots, valid integer `ringSize`, valid enums): add to `validItems`.
     - If invalid/contradictory: create a `QuarantinedStorageRecord` holding `rawEntry` **verbatim** (`quarantineId`, `rawEntry`, `validationError`, safe optional hints) and add to `quarantinedRecords`. **Do not modify `localStorage` on load.**
2. **Surviving Subsequent Valid Writes:**
   - `saveCartToStorage(validItems, quarantinedRecords)` and `saveWishlistToStorage(validItems, quarantinedRecords)` serialize:
     - `items: [...sanitizedValidItems, ...quarantinedRecords.map((q) => q.rawEntry)]`.
   - Adding a valid item, updating quantity on a valid item, or removing a valid item **preserves every `quarantinedRecords` entry verbatim** in `localStorage` across writes and reloads.
3. **Checkout Blocking:**
   - In `CartProvider` / `deriveCartSummary`: `hasQuarantinedItems = quarantinedRecords.length > 0`, `hasUnavailableItems = hasUnavailableItems || hasQuarantinedItems`.
   - Quarantined records are excluded from `subtotal`, `totalSavings`, and `simulatedGst`, and **`bag.tsx` hard-disables `btn-proceed-checkout` and closes any open checkout modal** while `quarantinedRecords.length > 0` or `hasUnavailableItems` is `true`.
4. **Explicit User Removal:**
   - `/bag` and `/wishlist` render each `QuarantinedStorageRecord` in a distinct quarantined-item alert card with its `validationError`, optional hint, and a **`Remove Invalid Item`** button invoking `removeQuarantinedRecord(quarantineId)`.
   - `removeQuarantinedRecord(quarantineId)` filters out **only** that targeted record from `quarantinedRecords` and persists remaining valid + remaining quarantined records; `clearCart()` / `clearWishlist()` clears `primaryKey` only on explicit user click.

### 2.3 `DEF-03` — Separate Recovery Boundaries (6-Scenario Matrix)

All automatic `clearCartFromStorage()` / `clearWishlistFromStorage()` calls are removed from load paths. Every scenario follows a distinct, deterministic contract (`backupKey = "${primaryKey}_corrupt_backup_v1"`):

| # | Scenario | Hydration (`load*FromStorage`) | Subsequent Persistence Write (`save*ToStorage`) | Primary Key State | Backup Key State |
|---|---|---|---|---|---|
| **1** | **Corrupted JSON** (unparseable string in `primaryKey`) | Returns `validItems: []`, `quarantinedRecords: []`, `rawEnvelopeState: "corrupted-json"`, `notice` (`corrupted-json`). **Does not write/delete `primaryKey`.** | Checks `backupKey` for conflict → writes `rawOriginal` to `backupKey` → verifies `getItem(backupKey) === rawOriginal` → writes replacement `v1` envelope to `primaryKey`. | Preserved untouched on load; replaced **only** after verified backup. | Holds `rawOriginal`. |
| **2** | **Unsupported Schema Version** (valid JSON with `schemaVersion !== 1` or non-envelope structure) | Returns `validItems: []`, `quarantinedRecords: []`, `rawEnvelopeState: "unsupported-schema-version"`, `notice` (`unsupported-schema-version`). **Does not write/delete `primaryKey`.** | Runs exact backup-first guard (conflict check → write `rawOriginal` to `backupKey` → read-back verify → write replacement `v1` envelope to `primaryKey`). | Preserved untouched on load; replaced **only** after verified backup. | Holds `rawOriginal`. |
| **3** | **Valid JSON (`schemaVersion: 1`) Containing Invalid Items** | Valid items load into `validItems`; invalid items load into `quarantinedRecords` (`notice: "invalid-items-quarantined"`). **Does not write/delete `primaryKey`.** Checkout blocked. | No backup rotation triggered; writes `[...sanitizedValidItems, ...quarantinedRecords.map(q => q.rawEntry)]` back to `primaryKey`, preserving all invalid items verbatim until explicit user removal. | Retains valid items + verbatim `rawEntry` of invalid items. | Untouched. |
| **4** | **Existing Backup Conflict** (`backupKey` already holds `existingBackup !== null && existingBackup !== rawOriginal`) | Hydration leaves both `primaryKey` and `backupKey` untouched. | **Aborts write immediately** (`success: false`, `persistenceBlocked: true`, `reason: "existing-backup-conflict"`). Never overwrites `backupKey` or `primaryKey`. | Original `rawOriginal` preserved untouched. | Existing `existingBackup` preserved untouched (never silently overwritten). |
| **5** | **Backup Verification Failure** (`setItem(backupKey, rawOriginal)` throws OR `getItem(backupKey) !== rawOriginal`) | Hydration leaves `primaryKey` untouched; repeated hydrations continue returning `rawOriginal`-preserved notice. | **Aborts write before touching `primaryKey`** (`success: false`, `persistenceBlocked: true`, `reason: "backup-verification-failed"`). | Original `rawOriginal` preserved untouched. | No unverified backup accepted; existing data untouched. |
| **6** | **Primary Write Failure After Successful Backup** (`backupKey` write + read-back succeeded, then `setItem(primaryKey, nextJson)` throws e.g. `QuotaExceededError`) | Subsequent hydrations preserve original `primaryKey` (`corrupted-json` / `unsupported-schema-version`) and keep confirmed backup intact. | Returns `{ success: false, persistenceBlocked: true, notice: { reason: "primary-write-failed", backupVerified: true } }`; surfaces error; never deletes either key. | Original `rawOriginal` preserved untouched. | Confirmed `rawOriginal` preserved in `backupKey`. |

---

## 3. Product Composition and Pricing Eligibility Rules

### 3.1 Approved DEF-003 Rate Tables (`app/utils/product-pricing.ts`)

Legacy `SYNTHETIC_METAL_RATES`, `SYNTHETIC_DIAMOND_RATES`, and legacy fallback rates (`14 KT: 5850`, `18 KT: 7500`, `22 KT: 9160`, `FG-SI: 95000`, `GH-VS: 115000`, `VVS: 145000`) are removed from active pricing. Active tables contain strictly approved DEF-003 values:
- **`DEF003_METAL_RATES` (`Record<MetalPurity, { ratePerGram: number; purityPct: number }>`):** `14 KT: ₹4,550/g` (`58.33%`), `18 KT: ₹5,850/g` (`75.00%`), `22 KT: ₹7,150/g` (`91.67%`), `24 KT: ₹7,800/g` (`99.90%`, schema/rate readiness only), `PT950: ₹4,200/g` (`95.00%`, requires verified `PT950` evidence; never auto-assigned).
- **`DEF003_DIAMOND_RATES` (`Partial<Record<ApprovedFormulaDiamondGrade, number>>`):** `SI-IJ: ₹45,000/ct`, `SI-GH: ₹55,000/ct`, `VS-FG: ₹75,000/ct`, `VVS-EF: ₹1,05,000/ct` (`FG-SI`, `GH-VS`, `VVS` unmapped → `legacy-unmapped-diamond-grade`).
- **`DEF003_CERTIFIED_SOLITAIRE_RATE_PER_CARAT`:** `₹4,25,000/ct` (`1.00 ct` exact, `1` center stone, `VVS2-E`, verified GIA/IGI dossier).
- **`DEF003_GEMSTONE_RATES` (`Partial<Record<"Ruby" | "Emerald", number>>`):** `Ruby: ₹28,000/ct`, `Emerald: ₹24,000/ct` (no `Burmese Ruby` or `Zambian Emerald` classifications introduced).
- **Simulated GST:** `3.0%` applied single-pass on pre-GST subtotal.

### 3.2 Hard Non-Overridable Composition Restrictions & Empty Policy Registry

- `APPROVED_MIXED_COMPOSITION_POLICIES` is strictly empty (`Object.freeze({})`) until explicit owner approval.
- Hard runtime restrictions evaluate `variant.stoneComponents`, `overlay.composition.craftTags`, and `overlay.gemstone`, always taking precedence over `manualApprovalRequired: false` or any `approvedMixedCompositionPolicyRef` string:
  - **Existing Owner-Approved Mandatory Restrictions:** Sapphire, Pearl, heritage crafts **Polki / Kundan / Meenakari**, and mixed **Ruby/Emerald + diamond** compositions.
  - **Proposed Conservative Safeguards (Pending Owner Confirmation, Not Existing Decisions):** `jadau`, `uncut_stone`, and `temple_craft` (when unpriced).
- Unless an explicitly approved entry exists in `APPROVED_MIXED_COMPOSITION_POLICIES`, any restricted composition fails closed as `manual-approval-only` (`isPriceEligible: false`, `pricingSource: "price-unavailable"`), even when `manualApprovalRequired: false` is authored.

### 3.3 Unambiguous `VVS-EF` Paths & Independent Evaluation (Zero Cross-Path Fallback)

1. **Gate 0 — Integrity:** `overlay.integrityStatus === "valid"` and `defaultVariantId` resolves to exactly 1 valid variant.
2. **Gate 1 — Metal Purity Verification:** `variant.metalPurityEvidence.status === "verified"` and `metal` ↔ `purity` compatible.
3. **Gate 2 — Hard Non-Overridable Composition Gate:** Enforces Section 3.2 regardless of metadata flags.
4. **Gate 3 — Certified Solitaire (`compositionType === "certified_solitaire"`):** Verified `metalWeightEvidence` + runtime-validated `SolitaireCertificationDossier` (`1.00 ct`, `1` center stone, `VVS2-E`, verified `GIA`/`IGI` dossier). Zero fallback to `VVS-EF` adapter or melee rates.
5. **Gate 4 — Preserved 10-Product `VVS-EF` Adapter (`catalogue-vvs-ef-default`):** Bound solely to `VVS_EF_ADAPTER_ALLOWLIST` (`prod-r04, prod-r07, prod-r11, prod-e01, prod-n02, prod-n07, prod-b01, prod-s01, prod-s02, prod-s04`, excluding `prod-e07`, `prod-b05`) when `variant.id === product.defaultVariantId` and `variant.diamondQuality === "VVS-EF"`. Non-default variants are always blocked from the adapter. Eligibility is established product by product in Stage 2 (no guaranteed eligible count; the 4 Platinum overlap items remain non-purchasable while unverified). Failed adapter variants fail closed (`price-unavailable`) with zero fallback to `DEF003_DIAMOND_RATES["VVS-EF"]`.
6. **Gate 5 — Formula Path (`DEF003_*`):** Only non-adapter, non-solitaire variants. Legacy `FG-SI`/`GH-VS`/`VVS` fail as `legacy-unmapped-diamond-grade` even if carat weight is verified. Requires verified `metalWeightEvidence`, `DEF003_METAL_RATES[purity]`, and verified `diamond_weight` (for `SI-IJ`/`SI-GH`/`VS-FG`/non-adapter `VVS-EF`) or verified `gemstone_weight` (for pure non-restricted `Ruby`/`Emerald`).
- **Independent Availability (`evaluateVariantAvailability`) & Combined `resolvePurchasability`:** `isPurchasable = integrityValid && pricing.isPriceEligible && availability.isAvailable && availability.isFulfillable`.

---

## 4. Canonical `defaultVariantId` Migration Plan

- **Stage 1 (Migration-Compatible):** Introduces `defaultVariantId?: string` on `ProductDetail` and `validateDefaultVariantIntegrity` without assuming all un-migrated records already have `defaultVariantId`. Never infers `variants[0]`; missing, blank, duplicated, or unmatched `defaultVariantId` fails closed (`integrityStatus: "invalid-default-variant"`, non-purchasable).
- **Stage 2 (Explicit Population & Validation):** Populates and validates explicit `defaultVariantId` for all 50 canonical products (`canonical-overlays.ts`). Stage 2 acceptance requires **exactly one** valid default variant for every canonical product (50/50), while missing evidence remains `status: "unverified"` and duplicate product-level fields become derived projections.

---

## 5. Five Implementation Stages & Dependencies

1. **Stage 1 — Schema Foundations, Runtime Validators & Non-Destructive Storage + Stage 1 Focused Tests:** Types (`DEF-01` aligned `VerifiedProvenance`, `DEF-02` quarantine types, `DEF-03` backup types, variant-only stone components, migration-compatible `defaultVariantId`), `runtime-validators.ts`, backup-first storage adapters, and `tests/stage1-integrity-and-storage.spec.ts`.
2. **Stage 2 — Canonical Overlays & Product Normalization:** Author `canonical-overlays.ts` for all 50 products (explicit `defaultVariantId` 50/50, product-by-product evidence audit with zero invented specs), derived `CatalogueProduct` & `ProductDetail` projections, retire `pricingOnlyCaratFallback`. *(Prereq: Stage 1 green.)*
3. **Stage 3 — Pricing Integration & Fail-Closed Rules:** Replace `SYNTHETIC_*` with `DEF003_*` (`Ruby: 28000`, `Emerald: 24000`), empty `APPROVED_MIXED_COMPOSITION_POLICIES`, hard composition precedence, legacy diamond grade blocking, and independent pricing/availability evaluators with zero cross-path fallback. *(Prereq: Stage 2 all 50 overlays valid.)*
4. **Stage 4 — Persistence, Filters & Storefront Compatibility:** Wire `DEF-02` quarantine preservation, `removeQuarantinedRecord`, `DEF-03` backup notices, and checkout hard-blocking into `CartContext`/`WishlistContext`/`/bag`/`/wishlist`; update `Metal Purity` filters via derived `isPurityVerified` (no unverified/`24 KT` options); update PDP/QuickConfig/Compare UI. *(Prereq: Stage 3 typecheck/unit green.)*
5. **Stage 5 — Regression Tests, Documentation & Acceptance:** Full cross-journey Playwright & negative test suite, verification that `poc/product`, `HomeHero.tsx`, and historical orders are untouched, and governance doc closure. *(Prereq: Stages 1–4 green.)*

---

## 6. Stage-Specific Acceptance Criteria

- **Stage 1:** Clean `typecheck`, `lint`, `build`; 100% pass on `tests/stage1-integrity-and-storage.spec.ts` covering `DEF-01` type/runtime parity, `DEF-02` quarantine survival across writes/reloads, and all 6 `DEF-03` backup/recovery scenarios.
- **Stage 2:** 50/50 canonical products resolve exactly 1 valid `defaultVariantId`; zero duplicate `stoneComponents` or separately authored `CatalogueProduct.purity`; individual product-by-product evidence audit with zero invented specs or promised `VVS-EF` counts.
- **Stage 3:** `SYNTHETIC_*` tables gone; `DEF003_GEMSTONE_RATES` strictly `Ruby: 28000` / `Emerald: 24000`; `APPROVED_MIXED_COMPOSITION_POLICIES` empty; `FG-SI`/`GH-VS`/`VVS` blocked; hard composition rules override `manualApprovalRequired: false`; zero cross-path fallback; independent pricing vs availability.
- **Stage 4:** `Metal Purity` filter label when Gold & Platinum represented; unverified purities & `24 KT` excluded; quarantine/backup banners & `removeQuarantinedRecord` live in `/bag` & `/wishlist`; checkout hard-blocked while quarantined records remain; Compare/PDP free of blanket HUID/IGI/Gold-Purity claims.
- **Stage 5:** Full Playwright regression + `typecheck` + `lint` + `build` pass; `poc/product`, `HomeHero.tsx`, and historical orders (`JJ-ORD-2718`, `JJ-ORD-2940`, `JJ-ORD-1042`, `JJ-ORD-3115`) preserved; docs updated.

---

## 7. Stage 1 Focused Test Plan (`tests/stage1-integrity-and-storage.spec.ts`)

1. **`DEF-01` `VerifiedProvenance` Positive & Negative Tests:**
   - *Positive:* Non-`owner_signoff` verified records with non-empty `referenceId` (with and without valid optional `ownerSignOff`); `"owner_signoff"` records on `metal_purity` / `metal_weight` / `diamond_weight` with complete `ownerSignOff` (with and without optional `referenceId`).
   - *Negative:* Non-`owner_signoff` verified record (e.g., `bis_huid_assay_record`, `gemological_dossier`) missing/blank `referenceId` **even when complete `ownerSignOff` is provided** → rejected; non-`owner_signoff` with malformed optional `ownerSignOff` → rejected; `"owner_signoff"` on `gemstone_weight` or `certification` → rejected; `"owner_signoff"` missing/incomplete `ownerSignOff` even with `referenceId` → rejected; wrong domain/source pairings, invalid/missing `verifiedAt`, unverified/rejected records carrying `verifiedValue`, and missing/duplicated/unmatched `defaultVariantId` without `variants[0]` fallback → all rejected.
2. **`DEF-02` Quarantined Cart & Wishlist Preservation Tests:**
   - Seed `schemaVersion: 1` envelope with 1 valid item + 1 invalid item (`Platinum` + `18 KT` or negative price).
   - Hydration loads valid item into active items and invalid item into `quarantinedRecords` without touching `localStorage`.
   - Adding a new valid item, updating quantity on a valid item, or removing a valid item **preserves the quarantined item verbatim** in `localStorage` and across page reloads.
   - Checkout remains hard-blocked (`btn-proceed-checkout` disabled / guarded) while quarantined record remains.
   - Explicit `removeQuarantinedRecord(quarantineId)` removes only that quarantined record and leaves remaining valid (and any other quarantined) records intact.
3. **`DEF-03` Six-Scenario Backup Recovery Tests (Cart & Wishlist):**
   - Corrupted JSON hydration preserves primary key; subsequent valid write backs up raw payload, verifies read-back, then writes `v1`.
   - Unsupported schema version (`schemaVersion: 99`) hydration preserves primary key; subsequent write backs up raw payload, verifies read-back, then writes `v1`.
   - Valid `v1` JSON with invalid items preserves invalid items via quarantine without rotating backup key.
   - Existing backup key containing different data blocks replacement write (`existing-backup-conflict`) and leaves both keys untouched.
   - Backup write succeeding while `getItem(backupKey)` returns a mismatched string blocks primary write (`backup-verification-failed`) and preserves original primary payload across repeated hydrations.
   - Primary write throwing after confirmed backup returns `primary-write-failed` and preserves both confirmed backup and original primary payload across repeated hydrations.

---

## 8. Stage 5 Regression Test Plan

1. **Non-Overridable Composition Negative Tests:** Mutate fixtures to `manualApprovalRequired: false` + fake `approvedMixedCompositionPolicyRef` on Sapphire, Pearl, Polki, Kundan, Meenakari, mixed Ruby/Emerald + diamond, and `jadau`/`uncut_stone` (if confirmed); assert `price-unavailable` (`manual-approval-only`), empty `APPROVED_MIXED_COMPOSITION_POLICIES`, and blocked `Add to Bag` / `addToCart`.
2. **Product-by-Product `VVS-EF` & Platinum Gating:** Verify allowlisted default `VVS-EF` items per Stage 2 evidence; non-default variants blocked from adapter; 4 Platinum overlap items & 2 Sapphire+`VVS-EF` items stay non-purchasable without auto-`PT950`; zero fallback to formula `VVS-EF`.
3. **DEF-003 Rates & Legacy Grade Blocking:** Verify `Ruby: ₹28,000/ct`, `Emerald: ₹24,000/ct`, metal/diamond/solitaire rates; verify `FG-SI`, `GH-VS`, `VVS` blocked even with verified carats; zero legacy rates anywhere.
4. **Certified Solitaire, Independent Pricing/Availability, `defaultVariantId` & Purity Filters:** Solitaire exact `1.00 ct` + `1` stone + `VVS2-E` + GIA/IGI dossier checks; out-of-stock priced vs in-stock unpriced; `Metal Purity` filter label and exclusion of unverified/`24 KT` options; end-to-end `/bag` quarantine & checkout gate.
5. **Preservation Regression:** Confirm `/poc/product`, `HomeHero.tsx`, `JJ-ORD-2718`, `JJ-ORD-2940`, `JJ-ORD-1042`, and `JJ-ORD-3115` untouched.

---

## 9. Exact File Boundaries

- **Stage 1:** `app/types/catalogue.ts`, `app/types/product-detail.ts`, `app/types/commerce.ts`, **new** `app/utils/runtime-validators.ts`, `app/utils/cart-storage.ts`, `app/utils/wishlist-storage.ts`, **new** `tests/stage1-integrity-and-storage.spec.ts`.
- **Stage 2:** **new** `app/data/canonical-overlays.ts`, `app/data/product-detail.ts`, `app/data/catalogue.ts`, `app/data/homepage.ts`.
- **Stage 3:** `app/utils/product-pricing.ts`, `app/utils/product-url-state.ts`.
- **Stage 4:** `app/context/cart-context.tsx`, `app/context/wishlist-context.tsx`, `app/utils/catalogue-filters.ts`, `app/utils/catalogue-url-state.ts`, `app/routes/catalogue.tsx`, `app/components/catalogue/filter-sidebar.tsx`, `app/components/catalogue/mobile-filter-drawer.tsx`, `app/components/catalogue/active-filter-chips.tsx`, `app/components/catalogue/product-card.tsx`, `app/components/catalogue/quick-config-modal.tsx`, `app/components/pdp/purity-selector.tsx`, `app/components/pdp/diamond-quality-selector.tsx`, `app/components/pdp/product-configurator.tsx`, `app/components/pdp/product-specifications.tsx`, `app/components/pdp/price-breakdown.tsx`, `app/components/pdp/product-price.tsx`, `app/components/pdp/sticky-mobile-purchase-bar.tsx`, `app/components/compare/ProductCompareDrawer.tsx`, `app/routes/product.tsx`, `app/routes/wishlist.tsx`, `app/routes/bag.tsx`, `app/components/cart/cart-line-item.tsx`.
- **Stage 5:** `tests/product-identity-and-variants.spec.ts`, `tests/cart-state.spec.ts`, `tests/wishlist-state.spec.ts`, `tests/catalogue.spec.ts`, `tests/product-detail.spec.ts`, `tests/cart-ui.spec.ts`, `docs/IMPLEMENTATION_TRACKER.md`, `CHANGELOG.md`, `docs/TESTING_AND_QA.md`, `docs/JEWELLERY_PRICING_SPECIFICATION.md`.
- **Explicitly Excluded:** `app/routes/poc.product.tsx`, `app/components/home/HomeHero.tsx`, `app/components/home/MyOrdersSection.tsx`, `app/components/home/TrackOrderSection.tsx`, `app/routes/orders.tsx`.

---

## 10. Unresolved Owner Decisions

*(Stage 1 is unblocked upon V3 approval; items below apply to Stage 2–4 scope.)*

1. **Proposed Conservative Craft Safeguards (`jadau`, `uncut_stone`, `temple_craft`):** Confirm whether these proposed safeguards should be enforced alongside the existing owner-approved restrictions (`polki`, `kundan`, `meenakari`) in Stage 3, or narrowed strictly to the existing owner-approved list.
2. **Owner-Approved Grade Mapping & Evidence Scope for Stage 2:** Which specific products among legacy `FG-SI`/`GH-VS`/`VVS` items, the 4 Platinum `VVS-EF` items, and pure non-restricted Ruby (`prod-r10`) should receive explicit owner-approved DEF-003 grade mappings (`SI-IJ`, `SI-GH`, `VS-FG`) and verified weight/purity evidence in Stage 2, versus remaining intentionally `price-unavailable`?
3. **PLP & Compare Display for `isPriceEligible: false` Products (Stage 4):** Confirm whether `ProductCard` and `ProductCompareDrawer` should replace static `CatalogueProduct.price` with `"Pricing Unavailable"` / `"Consultation Required"` when `isPriceEligible === false`.
4. **Resolving `JJ-ORD-1042` & `JJ-ORD-3115`:** Remains an independent unresolved historical-order decision outside Stage 3D-2B.

---

## 11. Risks, Assumptions and Limitations

- **Expected Purchasability Contraction:** Legacy diamond grades (`FG-SI`, `GH-VS`, `VVS`), unverified Platinum purities, and unverified weights fail closed across Stages 2–3 until explicit owner-approved DEF-003 grade mappings and verified evidence manifests exist.
- **Test Fixture Impact:** Existing Playwright specs relying on legacy grades or `SYNTHETIC_DIAMOND_RATES` will need coordinated Stage 5 updates alongside Stage 3–4 activation.
- **No Live External Verification:** Per `PROJECT_INSTRUCTIONS.md`, BIS HUID and GIA/IGI dossier references represent fictional demonstration evidence validated structurally at runtime, not live external registry queries.
- **Browser `localStorage` Quota Limits:** Backup-first recovery depends on available `localStorage` quota; under quota exhaustion or backup conflicts, persistence blocks safely rather than overwriting user data.

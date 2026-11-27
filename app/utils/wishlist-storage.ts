/**
 * Phase 6.5 Persistent Wishlist Storage Adapter & Runtime Validator
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import type {
  SelectedConfiguration,
  WishlistItem,
  WishlistStorageSchema,
} from "~/types/commerce";

export const WISHLIST_STORAGE_KEY = "caratcraft_wishlist_v1";
export const CURRENT_WISHLIST_SCHEMA_VERSION = 1;

/**
 * Verifies if running in a browser environment with accessible localStorage.
 */
export function isBrowserStorageAvailable(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const testKey = "__cc_storage_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validates whether an unknown object adheres to the SelectedConfiguration contract.
 */
export function isValidSelectedConfiguration(
  config: unknown
): config is SelectedConfiguration {
  if (!config || typeof config !== "object") {
    return false;
  }
  const c = config as Record<string, unknown>;
  if (typeof c.metal !== "string" || !c.metal.trim()) return false;
  if (typeof c.purity !== "string" || !c.purity.trim()) return false;
  if (c.diamondQuality !== undefined && typeof c.diamondQuality !== "string") {
    return false;
  }
  if (c.ringSize !== undefined && typeof c.ringSize !== "number") {
    return false;
  }
  return true;
}

/**
 * Runtime type-guard validating an unknown entity as a valid WishlistItem.
 */
export function isValidWishlistItem(item: unknown): item is WishlistItem {
  if (!item || typeof item !== "object") {
    return false;
  }
  const i = item as Record<string, unknown>;
  if (typeof i.productId !== "string" || !i.productId.trim()) return false;
  if (typeof i.productSlug !== "string" || !i.productSlug.trim()) return false;
  if (typeof i.title !== "string" || !i.title.trim()) return false;
  if (typeof i.category !== "string" || !i.category.trim()) return false;
  if (typeof i.primaryImage !== "string" || !i.primaryImage.trim()) return false;
  if (typeof i.basePrice !== "number" || isNaN(i.basePrice) || i.basePrice < 0) {
    return false;
  }
  if (
    typeof i.retailPrice !== "number" ||
    isNaN(i.retailPrice) ||
    i.retailPrice < 0
  ) {
    return false;
  }
  if (typeof i.addedAt !== "string" || !i.addedAt.trim()) return false;
  if (
    i.preferredConfiguration !== undefined &&
    !isValidSelectedConfiguration(i.preferredConfiguration)
  ) {
    return false;
  }

  return true;
}

/**
 * Runtime type-guard validating the top-level WishlistStorageSchema envelope.
 */
export function isValidWishlistStorageSchema(
  data: unknown
): data is WishlistStorageSchema {
  if (!data || typeof data !== "object") {
    return false;
  }
  const s = data as Record<string, unknown>;
  if (s.schemaVersion !== CURRENT_WISHLIST_SCHEMA_VERSION) {
    return false;
  }
  if (typeof s.updatedAt !== "string") {
    return false;
  }
  if (!Array.isArray(s.items)) {
    return false;
  }
  return s.items.every(isValidWishlistItem);
}

/**
 * SSR-safe, defensive retrieval of Wishlist items from browser storage.
 * Gracefully recovers from malformed JSON or invalid schemas by falling back to empty.
 */
export function loadWishlistFromStorage(): WishlistItem[] {
  if (!isBrowserStorageAvailable()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);

    // Standard versioned schema check
    if (isValidWishlistStorageSchema(parsed)) {
      return parsed.items;
    }

    // Defensive recovery: if raw data is an array of valid items (legacy or unversioned)
    if (Array.isArray(parsed) && parsed.every(isValidWishlistItem)) {
      // Re-save in compliant versioned format
      saveWishlistToStorage(parsed);
      return parsed;
    }

    // Malformed schema: log warning, clear corrupted storage, return empty
    console.warn(
      `[CaratCraft Wishlist] Corrupted or unsupported storage schema in ${WISHLIST_STORAGE_KEY}. Resetting.`
    );
    clearWishlistFromStorage();
    return [];
  } catch (error) {
    console.warn(
      `[CaratCraft Wishlist] Failed to parse stored wishlist JSON:`,
      error
    );
    clearWishlistFromStorage();
    return [];
  }
}

/**
 * SSR-safe, defensive persistence of Wishlist items to browser storage.
 * Returns true on success, false if storage is unavailable or quota is exceeded.
 */
export function saveWishlistToStorage(items: WishlistItem[]): boolean {
  if (!isBrowserStorageAvailable()) {
    return false;
  }

  try {
    const validItems = items.filter(isValidWishlistItem);
    const schema: WishlistStorageSchema = {
      schemaVersion: CURRENT_WISHLIST_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      items: validItems,
    };

    window.localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(schema)
    );
    return true;
  } catch (error) {
    console.warn(
      `[CaratCraft Wishlist] Unable to persist wishlist to localStorage (quota or security):`,
      error
    );
    return false;
  }
}

/**
 * SSR-safe clear operation removing the wishlist key from localStorage.
 */
export function clearWishlistFromStorage(): boolean {
  if (!isBrowserStorageAvailable()) {
    return false;
  }

  try {
    window.localStorage.removeItem(WISHLIST_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

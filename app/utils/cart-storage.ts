/**
 * Phase 6.5.4 Persistent Shopping Bag Storage Adapter & Runtime Validator
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import type {
  CartItem,
  CartStorageSchema,
  SelectedConfiguration,
  StoredCartItem,
} from "~/types/commerce";
import { isValidSelectedConfiguration } from "~/utils/wishlist-storage";

export const CART_STORAGE_KEY = "caratcraft_cart_v1";
export const CURRENT_CART_SCHEMA_VERSION = 1;
export const MAX_ITEM_QUANTITY = 5;

/**
 * Generates a deterministic composite key for a unique product configuration.
 * Different configurations (metal, purity, diamond, size) produce separate keys.
 */
export function generateLineItemKey(
  productId: string,
  config: SelectedConfiguration
): string {
  const metal = config.metal.toLowerCase().replace(/\s+/g, "-");
  const purity = config.purity.toLowerCase().replace(/\s+/g, "-");
  const diamond = (config.diamondQuality || "none")
    .toLowerCase()
    .replace(/\s+/g, "-");
  const size = config.ringSize !== undefined ? String(config.ringSize) : "none";
  return `${productId}__${metal}__${purity}__${diamond}__${size}`;
}

/**
 * Verifies if running in a browser environment with accessible localStorage.
 */
export function isBrowserStorageAvailable(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const testKey = "__cc_cart_storage_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Runtime type-guard validating an unknown object as a StoredCartItem.
 */
export function isValidStoredCartItem(item: unknown): item is StoredCartItem {
  if (!item || typeof item !== "object") {
    return false;
  }
  const i = item as Record<string, unknown>;
  if (typeof i.lineItemKey !== "string" || !i.lineItemKey.trim()) return false;
  if (typeof i.productId !== "string" || !i.productId.trim()) return false;
  if (typeof i.productSlug !== "string" || !i.productSlug.trim()) return false;
  if (typeof i.title !== "string" || !i.title.trim()) return false;
  if (typeof i.category !== "string" || !i.category.trim()) return false;
  if (typeof i.primaryImage !== "string" || !i.primaryImage.trim()) return false;
  if (
    typeof i.unitPriceSnapshot !== "number" ||
    isNaN(i.unitPriceSnapshot) ||
    i.unitPriceSnapshot < 0
  ) {
    return false;
  }
  if (
    typeof i.retailPriceSnapshot !== "number" ||
    isNaN(i.retailPriceSnapshot) ||
    i.retailPriceSnapshot < 0
  ) {
    return false;
  }
  if (
    typeof i.quantity !== "number" ||
    isNaN(i.quantity) ||
    i.quantity <= 0 ||
    i.quantity > MAX_ITEM_QUANTITY
  ) {
    return false;
  }
  if (typeof i.addedAt !== "string" || !i.addedAt.trim()) return false;
  if (!isValidSelectedConfiguration(i.configuration)) return false;

  return true;
}

/**
 * Runtime type-guard validating the top-level CartStorageSchema envelope.
 */
export function isValidCartStorageSchema(
  data: unknown
): data is CartStorageSchema {
  if (!data || typeof data !== "object") {
    return false;
  }
  const s = data as Record<string, unknown>;
  if (s.schemaVersion !== CURRENT_CART_SCHEMA_VERSION) {
    return false;
  }
  if (typeof s.updatedAt !== "string") {
    return false;
  }
  if (!Array.isArray(s.items)) {
    return false;
  }
  return true;
}

/**
 * Loads stored cart items from browser localStorage with safe JSON parsing and recovery.
 */
export function loadCartFromStorage(): StoredCartItem[] {
  if (!isBrowserStorageAvailable()) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isValidCartStorageSchema(parsed)) {
      console.warn(
        "[CartStorage] Invalid or outdated cart schema envelope, resetting storage"
      );
      clearCartFromStorage();
      return [];
    }

    const validItems: StoredCartItem[] = [];
    for (const item of parsed.items) {
      if (isValidStoredCartItem(item)) {
        validItems.push({
          ...item,
          quantity: Math.max(1, Math.min(MAX_ITEM_QUANTITY, Math.floor(item.quantity))),
        });
      }
    }
    return validItems;
  } catch (err) {
    console.warn(
      "[CartStorage] Corrupted JSON detected in cart storage, resetting:",
      err
    );
    clearCartFromStorage();
    return [];
  }
}

/**
 * Safely persists cart items to browser localStorage.
 * Automatically sanitizes items to strip derived dynamic attributes.
 */
export function saveCartToStorage(
  items: (StoredCartItem | CartItem)[]
): boolean {
  if (!isBrowserStorageAvailable()) {
    return false;
  }
  try {
    const sanitizedItems: StoredCartItem[] = items.map((item) => ({
      lineItemKey: item.lineItemKey,
      productId: item.productId,
      productSlug: item.productSlug,
      sku: item.sku,
      variantId: item.variantId,
      title: item.title,
      category: item.category,
      primaryImage: item.primaryImage,
      configuration: {
        metal: item.configuration.metal,
        purity: item.configuration.purity,
        diamondQuality: item.configuration.diamondQuality,
        ringSize: item.configuration.ringSize,
      },
      unitPriceSnapshot: item.unitPriceSnapshot,
      retailPriceSnapshot: item.retailPriceSnapshot,
      quantity: Math.max(1, Math.min(MAX_ITEM_QUANTITY, Math.floor(item.quantity))),
      addedAt: item.addedAt,
    }));

    const envelope: CartStorageSchema = {
      schemaVersion: CURRENT_CART_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      items: sanitizedItems,
    };

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(envelope));
    return true;
  } catch (err) {
    console.warn(
      "[CartStorage] Failed to save cart state to localStorage:",
      err
    );
    return false;
  }
}

/**
 * Safely removes the cart storage key from browser localStorage.
 */
export function clearCartFromStorage(): boolean {
  if (!isBrowserStorageAvailable()) {
    return false;
  }
  try {
    window.localStorage.removeItem(CART_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

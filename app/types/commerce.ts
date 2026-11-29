/**
 * Phase 6.5 Commerce Strongly Typed Domain Models
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import type {
  CatalogueProduct,
  GoldPurity,
  MetalType,
  ProductCategory,
} from "~/types/catalogue";
import type { DiamondQuality, ProductDetail } from "~/types/product-detail";

declare global {
  const __CARATCRAFT_TEST_TELEMETRY__: boolean;
}

/**
 * Multi-axis configuration chosen on PDP or preferred in Wishlist.
 */
export interface SelectedConfiguration {
  metal: MetalType;
  purity: GoldPurity;
  diamondQuality?: DiamondQuality;
  ringSize?: number;
}

/**
 * Product-level saved design in Wishlist with optional preferred variant snapshot.
 */
export interface WishlistItem {
  productId: string;
  productSlug: string;
  title: string;
  category: ProductCategory;
  primaryImage: string;
  basePrice: number;
  retailPrice: number;
  preferredConfiguration?: SelectedConfiguration;
  addedAt: string;
}

/**
 * Versioned schema for persistent browser storage of Wishlist state.
 */
export interface WishlistStorageSchema {
  schemaVersion: 1;
  updatedAt: string;
  items: WishlistItem[];
}

/**
 * Public API exposed by WishlistContext.
 */
export interface WishlistContextValue {
  items: WishlistItem[];
  wishlistCount: number;
  isHydrated: boolean;
  addToWishlist: (
    product: CatalogueProduct | ProductDetail,
    preferredConfiguration?: SelectedConfiguration
  ) => void;
  removeFromWishlist: (productId: string) => void;
  toggleWishlist: (
    product: CatalogueProduct | ProductDetail,
    preferredConfiguration?: SelectedConfiguration
  ) => void;
  isWishlisted: (productId: string) => boolean;
  clearWishlist: () => void;
}

/**
 * Price drift indicator relative to the stored price snapshot.
 */
export type CartPriceChangeStatus =
  | "unchanged"
  | "increased"
  | "decreased"
  | "unavailable";

/**
 * Minimal persisted snapshot of a cart line item in browser storage.
 * Does not store derived canonical prices or price change statuses.
 */
export interface StoredCartItem {
  lineItemKey: string;
  productId: string;
  productSlug: string;
  sku?: string;
  variantId?: string;
  title: string;
  category: ProductCategory;
  primaryImage: string;
  configuration: SelectedConfiguration;
  unitPriceSnapshot: number;
  retailPriceSnapshot: number;
  quantity: number;
  addedAt: string;
}

/**
 * Full in-memory representation of an active shopping bag line item.
 * Includes re-evaluated canonical pricing and availability state.
 */
export interface CartItem extends StoredCartItem {
  canonicalUnitPrice: number;
  priceChangeStatus: CartPriceChangeStatus;
  isAvailable: boolean;
}

/**
 * Versioned schema for persistent browser storage of Cart state.
 */
export interface CartStorageSchema {
  schemaVersion: 1;
  updatedAt: string;
  items: StoredCartItem[];
}

/**
 * Comprehensive order and pricing summary derived from current in-memory cart lines.
 */
export interface CartSummary {
  uniqueLineCount: number;
  totalQuantity: number;
  subtotal: number;
  totalSavings: number;
  simulatedGst: number;
  finalTotal: number;
  hasPriceChanges: boolean;
  hasUnavailableItems: boolean;
}

/**
 * Product payload accepted by addToCart.
 */
export interface AddToCartProductPayload {
  id: string;
  slug: string;
  title: string;
  category: ProductCategory;
  images: { primary: string };
  price: number;
  retailPrice: number;
  sku?: string;
  isRing?: boolean;
}

/**
 * Public API exposed by CartContext.
 */
export interface CartContextValue {
  items: CartItem[];
  summary: CartSummary;
  itemCount: number;
  isHydrated: boolean;
  addToCart: (
    product: AddToCartProductPayload,
    configuration: SelectedConfiguration,
    quantity?: number
  ) => { success: boolean; error?: string; lineItemKey?: string };
  updateQuantity: (
    lineItemKey: string,
    nextQuantity: number
  ) => { success: boolean; error?: string };
  removeFromCart: (lineItemKey: string) => void;
  clearCart: () => void;
  getCartItem: (lineItemKey: string) => CartItem | undefined;
}

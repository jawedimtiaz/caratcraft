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

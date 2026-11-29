/**
 * Phase 6.5 Wishlist Context & Persistent State Provider
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import type { CatalogueProduct } from "~/types/catalogue";
import type {
  SelectedConfiguration,
  WishlistContextValue,
  WishlistItem,
} from "~/types/commerce";
import type { ProductDetail } from "~/types/product-detail";
import {
  clearWishlistFromStorage,
  loadWishlistFromStorage,
  saveWishlistToStorage,
  WISHLIST_STORAGE_KEY,
} from "~/utils/wishlist-storage";

const WishlistContext = React.createContext<WishlistContextValue | null>(null);

declare global {
  interface Window {
    __CARATCRAFT_WISHLIST__?: WishlistContextValue;
  }
}

export interface WishlistProviderProps {
  children: React.ReactNode;
}

export const WishlistProvider: React.FC<WishlistProviderProps> = ({
  children,
}) => {
  // Neutral initial state for safe server-side rendering
  const [items, setItems] = React.useState<WishlistItem[]>([]);
  const [isHydrated, setIsHydrated] = React.useState(false);

  // Client-only hydration effect
  React.useEffect(() => {
    const storedItems = loadWishlistFromStorage();
    setItems(storedItems);
    setIsHydrated(true);

    // Cross-tab synchronization via standard storage event
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === WISHLIST_STORAGE_KEY) {
        if (event.newValue === null) {
          setItems([]);
        } else {
          const reloaded = loadWishlistFromStorage();
          setItems(reloaded);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Add to Wishlist (Product-level identity, duplicate prevention)
  const addToWishlist = React.useCallback(
    (
      product: CatalogueProduct | ProductDetail,
      preferredConfiguration?: SelectedConfiguration
    ) => {
      setItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (item) => item.productId === product.id
        );

        if (existingIndex >= 0) {
          // If already wishlisted, preserve existing item or update preferredConfiguration if provided
          if (preferredConfiguration) {
            const updated = [...prevItems];
            updated[existingIndex] = {
              ...updated[existingIndex],
              preferredConfiguration,
            };
            saveWishlistToStorage(updated);
            return updated;
          }
          return prevItems;
        }

        const newItem: WishlistItem = {
          productId: product.id,
          productSlug: product.slug,
          title: product.title,
          category: product.category,
          primaryImage: product.images.primary,
          basePrice: product.price,
          retailPrice: product.retailPrice,
          preferredConfiguration,
          addedAt: new Date().toISOString(),
        };

        const next = [newItem, ...prevItems];
        saveWishlistToStorage(next);
        return next;
      });
    },
    []
  );

  // Remove from Wishlist
  const removeFromWishlist = React.useCallback((productId: string) => {
    setItems((prevItems) => {
      const next = prevItems.filter((item) => item.productId !== productId);
      saveWishlistToStorage(next);
      return next;
    });
  }, []);

  // Toggle Wishlist
  const toggleWishlist = React.useCallback(
    (
      product: CatalogueProduct | ProductDetail,
      preferredConfiguration?: SelectedConfiguration
    ) => {
      setItems((prevItems) => {
        const exists = prevItems.some((item) => item.productId === product.id);
        if (exists) {
          const next = prevItems.filter((item) => item.productId !== product.id);
          saveWishlistToStorage(next);
          return next;
        } else {
          const newItem: WishlistItem = {
            productId: product.id,
            productSlug: product.slug,
            title: product.title,
            category: product.category,
            primaryImage: product.images.primary,
            basePrice: product.price,
            retailPrice: product.retailPrice,
            preferredConfiguration,
            addedAt: new Date().toISOString(),
          };
          const next = [newItem, ...prevItems];
          saveWishlistToStorage(next);
          return next;
        }
      });
    },
    []
  );

  // Check if wishlisted
  const isWishlisted = React.useCallback(
    (productId: string): boolean => {
      return items.some((item) => item.productId === productId);
    },
    [items]
  );

  // Clear Wishlist
  const clearWishlist = React.useCallback(() => {
    setItems([]);
    clearWishlistFromStorage();
  }, []);

  const contextValue = React.useMemo<WishlistContextValue>(
    () => ({
      items,
      wishlistCount: items.length,
      isHydrated,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isWishlisted,
      clearWishlist,
    }),
    [
      items,
      isHydrated,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isWishlisted,
      clearWishlist,
    ]
  );

  // Expose on window in browser for headless E2E verification in development or test environments
  React.useEffect(() => {
    if (__CARATCRAFT_TEST_TELEMETRY__ && typeof window !== "undefined") {
      window.__CARATCRAFT_WISHLIST__ = contextValue;
    }
  }, [contextValue]);

  return (
    <WishlistContext.Provider value={contextValue}>
      {children}
    </WishlistContext.Provider>
  );
};

/**
 * Hook to access Wishlist state and mutations.
 */
export function useWishlist(): WishlistContextValue {
  const context = React.useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}

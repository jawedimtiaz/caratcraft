/**
 * Phase 6.5.4 Shopping Bag Context & Persistent State Provider
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 */

import * as React from "react";
import { getProductDetailBySlug } from "~/data/product-detail";
import type {
  AddToCartProductPayload,
  CartContextValue,
  CartItem,
  CartPriceChangeStatus,
  CartSummary,
  SelectedConfiguration,
  StoredCartItem,
} from "~/types/commerce";
import {
  CART_STORAGE_KEY,
  clearCartFromStorage,
  generateLineItemKey,
  loadCartFromStorage,
  MAX_ITEM_QUANTITY,
  saveCartToStorage,
} from "~/utils/cart-storage";
import { resolveVariantPricing } from "~/utils/product-pricing";
import { resolveProductVariant } from "~/utils/product-url-state";
import { isValidSelectedConfiguration } from "~/utils/wishlist-storage";

const CartContext = React.createContext<CartContextValue | null>(null);

declare global {
  interface Window {
    __CARATCRAFT_CART__?: CartContextValue;
  }
}

export interface CartProviderProps {
  children: React.ReactNode;
}

/**
 * Re-evaluates canonical pricing and availability for a stored cart item.
 * Never falls back to variants[0].
 */
function evaluateCanonicalItem(stored: StoredCartItem): CartItem {
  const detail = getProductDetailBySlug(stored.productSlug);
  if (!detail || !detail.inStock || stored.productId !== detail.id) {
    return {
      ...stored,
      canonicalUnitPrice: stored.unitPriceSnapshot,
      priceChangeStatus: "unavailable",
      isAvailable: false,
    };
  }

  const variantResolution = resolveProductVariant(detail, stored.configuration, {
    requireRingSize: detail.isRing,
  });

  if (!variantResolution.isAvailable || !variantResolution.variant) {
    return {
      ...stored,
      canonicalUnitPrice: stored.unitPriceSnapshot,
      priceChangeStatus: "unavailable",
      isAvailable: false,
    };
  }

  const pricing = resolveVariantPricing(
    detail,
    variantResolution.variant,
    stored.configuration
  );

  if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
    return {
      ...stored,
      canonicalUnitPrice: stored.unitPriceSnapshot,
      priceChangeStatus: "unavailable",
      isAvailable: false,
    };
  }

  const canonicalUnitPrice = pricing.sellingPricePreGst;
  const retailPriceSnapshot =
    pricing.pricingSource === "catalogue-vvs-ef-default"
      ? canonicalUnitPrice
      : stored.retailPriceSnapshot;

  let priceChangeStatus: CartPriceChangeStatus = "unchanged";
  if (canonicalUnitPrice > stored.unitPriceSnapshot) {
    priceChangeStatus = "increased";
  } else if (canonicalUnitPrice < stored.unitPriceSnapshot) {
    priceChangeStatus = "decreased";
  }

  return {
    ...stored,
    retailPriceSnapshot,
    canonicalUnitPrice,
    priceChangeStatus,
    isAvailable: true,
  };
}

/**
 * Derives comprehensive CartSummary metrics from in-memory cart items.
 */
function deriveCartSummary(items: CartItem[]): CartSummary {
  let totalQuantity = 0;
  let subtotal = 0;
  let totalSavings = 0;
  let hasPriceChanges = false;
  let hasUnavailableItems = false;

  for (const item of items) {
    totalQuantity += item.quantity;
    if (!item.isAvailable || item.priceChangeStatus === "unavailable") {
      hasUnavailableItems = true;
      continue; // Unavailable items are excluded from payable subtotal, savings, and GST
    }

    if (
      item.priceChangeStatus === "increased" ||
      item.priceChangeStatus === "decreased"
    ) {
      hasPriceChanges = true;
    }

    const lineSubtotal = item.canonicalUnitPrice * item.quantity;
    subtotal += lineSubtotal;

    if (item.retailPriceSnapshot > item.canonicalUnitPrice) {
      totalSavings +=
        (item.retailPriceSnapshot - item.canonicalUnitPrice) * item.quantity;
    }
  }

  // Simulated GST (3%) applied once to the aggregate cart subtotal
  const simulatedGst = Math.round(subtotal * 0.03);
  const finalTotal = subtotal + simulatedGst;

  return {
    uniqueLineCount: items.length,
    totalQuantity,
    subtotal,
    totalSavings,
    simulatedGst,
    finalTotal,
    hasPriceChanges,
    hasUnavailableItems,
  };
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  // Neutral initial state for safe server-side rendering
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = React.useState(false);

  // Client-only hydration and cross-tab synchronisation
  React.useEffect(() => {
    const rawStored = loadCartFromStorage();
    const evaluated = rawStored.map(evaluateCanonicalItem);
    setItems(evaluated);
    setIsHydrated(true);

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) {
        if (event.newValue === null) {
          setItems([]);
        } else {
          const freshStored = loadCartFromStorage();
          setItems(freshStored.map(evaluateCanonicalItem));
        }
      } else if (event.key === null) {
        // localStorage.clear() occurred in another tab
        setItems([]);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Summary derived via useMemo
  const summary = React.useMemo(() => deriveCartSummary(items), [items]);
  const itemCount = summary.totalQuantity;

  // Add to Cart
  const addToCart = React.useCallback(
    (
      product: AddToCartProductPayload,
      configuration: SelectedConfiguration,
      quantity = 1
    ) => {
      // 1. Configuration schema validation
      if (!isValidSelectedConfiguration(configuration)) {
        return {
          success: false,
          error: "Invalid design configuration specified.",
        };
      }

      // 2. Canonical product, ring size, strict variant, and pricing validation
      const detail = getProductDetailBySlug(product.slug);
      if (!detail || !detail.inStock) {
        return {
          success: false,
          error: "This design is currently unavailable.",
        };
      }

      const variantResolution = resolveProductVariant(detail, configuration, {
        requireRingSize: detail.isRing,
      });

      if (!variantResolution.isAvailable || !variantResolution.variant) {
        if (variantResolution.reason === "missing-ring-size") {
          return {
            success: false,
            error: "Ring size selection is required for ring designs.",
          };
        }
        return {
          success: false,
          error: "Selected configuration is not available for this design.",
        };
      }

      const pricing = resolveVariantPricing(
        detail,
        variantResolution.variant,
        configuration
      );
      if (!pricing.isPurchasable || pricing.sellingPricePreGst === null) {
        return {
          success: false,
          error:
            pricing.unavailableReason ||
            "Pricing is unavailable for the selected configuration.",
        };
      }

      const canonicalUnitPrice = pricing.sellingPricePreGst;
      const retailPriceSnapshot =
        pricing.retailPrice ?? pricing.sellingPricePreGst;
      const matchedVariant = variantResolution.variant;

      const lineItemKey = generateLineItemKey(detail.id, configuration);
      const requestedQty = Math.max(1, Math.floor(quantity));

      const existing = items.find((item) => item.lineItemKey === lineItemKey);
      if (existing && existing.quantity >= MAX_ITEM_QUANTITY) {
        return {
          success: false,
          error: `Maximum limit of ${MAX_ITEM_QUANTITY} units reached for this design configuration.`,
          lineItemKey,
        };
      }

      const resultStatus: {
        success: boolean;
        error?: string;
        lineItemKey?: string;
      } = {
        success: true,
        lineItemKey,
      };

      setItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (item) => item.lineItemKey === lineItemKey
        );

        if (existingIndex >= 0) {
          const itemToUpdate = prevItems[existingIndex];
          const targetQty = Math.min(
            MAX_ITEM_QUANTITY,
            itemToUpdate.quantity + requestedQty
          );
          const updated = [...prevItems];
          updated[existingIndex] = {
            ...itemToUpdate,
            quantity: targetQty,
          };
          saveCartToStorage(updated);
          return updated;
        }

        const newItem: CartItem = {
          lineItemKey,
          productId: detail.id,
          productSlug: detail.slug,
          sku: matchedVariant.sku || detail.sku,
          variantId: matchedVariant.id,
          title: detail.title,
          category: detail.category,
          primaryImage: detail.images.primary,
          configuration: {
            metal: configuration.metal,
            purity: configuration.purity,
            diamondQuality: configuration.diamondQuality,
            ringSize: configuration.ringSize,
          },
          unitPriceSnapshot: canonicalUnitPrice,
          retailPriceSnapshot,
          canonicalUnitPrice,
          quantity: Math.min(MAX_ITEM_QUANTITY, requestedQty),
          priceChangeStatus: "unchanged",
          isAvailable: true,
          addedAt: new Date().toISOString(),
        };

        const updated = [...prevItems, newItem];
        saveCartToStorage(updated);
        return updated;
      });

      return resultStatus;
    },
    [items]
  );

  // Update Quantity
  const updateQuantity = React.useCallback(
    (lineItemKey: string, nextQuantity: number) => {
      let resultStatus: { success: boolean; error?: string } = {
        success: true,
      };

      setItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (item) => item.lineItemKey === lineItemKey
        );
        if (existingIndex < 0) {
          return prevItems;
        }

        if (nextQuantity <= 0) {
          const updated = prevItems.filter(
            (item) => item.lineItemKey !== lineItemKey
          );
          saveCartToStorage(updated);
          return updated;
        }

        if (!prevItems[existingIndex].isAvailable) {
          resultStatus = {
            success: false,
            error: "Unavailable items cannot be updated. Please remove them from your bag.",
          };
          return prevItems;
        }

        const clampedQty = Math.min(
          MAX_ITEM_QUANTITY,
          Math.max(1, Math.floor(nextQuantity))
        );
        if (nextQuantity > MAX_ITEM_QUANTITY) {
          resultStatus = {
            success: true,
            error: `Quantity capped at maximum limit of ${MAX_ITEM_QUANTITY} units.`,
          };
        }

        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: clampedQty,
        };
        saveCartToStorage(updated);
        return updated;
      });

      return resultStatus;
    },
    [items]
  );

  // Remove from Cart
  const removeFromCart = React.useCallback((lineItemKey: string) => {
    setItems((prevItems) => {
      const updated = prevItems.filter(
        (item) => item.lineItemKey !== lineItemKey
      );
      saveCartToStorage(updated);
      return updated;
    });
  }, []);

  // Clear Cart
  const clearCart = React.useCallback(() => {
    setItems([]);
    clearCartFromStorage();
  }, []);

  // Get Cart Item
  const getCartItem = React.useCallback(
    (lineItemKey: string) => {
      return items.find((item) => item.lineItemKey === lineItemKey);
    },
    [items]
  );

  const contextValue: CartContextValue = React.useMemo(
    () => ({
      items,
      summary,
      itemCount,
      isHydrated,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getCartItem,
    }),
    [
      items,
      summary,
      itemCount,
      isHydrated,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getCartItem,
    ]
  );

  // Expose in-browser telemetry for Playwright tests in development or test environments
  React.useEffect(() => {
    if (__CARATCRAFT_TEST_TELEMETRY__ && typeof window !== "undefined") {
      window.__CARATCRAFT_CART__ = contextValue;
    }
  }, [contextValue]);

  return (
    <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
  );
};

/**
 * Hook to consume CartContext.
 */
export function useCart(): CartContextValue {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

/**
 * Phase 6.5.5 Shopping Bag UI State Provider
 * Demonstration Brand: Jawed Jewellers (Owner: Jawed Web Studio)
 *
 * Keeps UI drawer visibility decoupled from persisted cart data.
 */

import * as React from "react";

export interface CartUIContextValue {
  isMiniCartOpen: boolean;
  openMiniCart: () => void;
  closeMiniCart: () => void;
  toggleMiniCart: () => void;
}

const CartUIContext = React.createContext<CartUIContextValue | null>(null);

export interface CartUIProviderProps {
  children: React.ReactNode;
}

export const CartUIProvider: React.FC<CartUIProviderProps> = ({ children }) => {
  const [isMiniCartOpen, setIsMiniCartOpen] = React.useState(false);

  const openMiniCart = React.useCallback(() => {
    setIsMiniCartOpen(true);
  }, []);

  const closeMiniCart = React.useCallback(() => {
    setIsMiniCartOpen(false);
  }, []);

  const toggleMiniCart = React.useCallback(() => {
    setIsMiniCartOpen((prev) => !prev);
  }, []);

  const value = React.useMemo<CartUIContextValue>(
    () => ({
      isMiniCartOpen,
      openMiniCart,
      closeMiniCart,
      toggleMiniCart,
    }),
    [isMiniCartOpen, openMiniCart, closeMiniCart, toggleMiniCart]
  );

  return (
    <CartUIContext.Provider value={value}>{children}</CartUIContext.Provider>
  );
};

export function useCartUI(): CartUIContextValue {
  const context = React.useContext(CartUIContext);
  if (!context) {
    throw new Error("useCartUI must be used within a CartUIProvider");
  }
  return context;
}

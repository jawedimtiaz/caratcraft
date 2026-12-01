import * as React from "react";
import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type { CatalogueProduct } from "~/types/catalogue";

export const MAX_COMPARE_ITEMS = 4;
const COMPARE_STORAGE_KEY = "caratcraft_compare_v1";

export interface ToggleCompareResult {
  added: boolean;
  limitReached: boolean;
}

export interface CompareContextValue {
  compareItems: CatalogueProduct[];
  compareCount: number;
  maxCompareItems: number;
  isCompareModalOpen: boolean;
  lastLimitNotice: string | null;
  isComparing: (productId: string) => boolean;
  toggleCompare: (product: CatalogueProduct) => ToggleCompareResult;
  addToCompare: (product: CatalogueProduct) => ToggleCompareResult;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  openCompareModal: () => void;
  closeCompareModal: () => void;
  dismissLimitNotice: () => void;
}

const CompareContext = React.createContext<CompareContextValue | undefined>(
  undefined,
);

function loadStoredCompareIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(COMPARE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((id): id is string => typeof id === "string")
      .slice(0, MAX_COMPARE_ITEMS);
  } catch {
    return [];
  }
}

function saveStoredCompareIds(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    if (ids.length === 0) {
      window.localStorage.removeItem(COMPARE_STORAGE_KEY);
    } else {
      window.localStorage.setItem(
        COMPARE_STORAGE_KEY,
        JSON.stringify(ids.slice(0, MAX_COMPARE_ITEMS)),
      );
    }
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export const CompareProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [compareItems, setCompareItems] = React.useState<CatalogueProduct[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = React.useState(false);
  const [lastLimitNotice, setLastLimitNotice] = React.useState<string | null>(
    null,
  );
  const [isHydrated, setIsHydrated] = React.useState(false);

  React.useEffect(() => {
    const storedIds = loadStoredCompareIds();
    if (storedIds.length > 0) {
      const hydrated = storedIds
        .map((id) => SYNTHETIC_CATALOGUE_PRODUCTS.find((p) => p.id === id))
        .filter((p): p is CatalogueProduct => Boolean(p));
      setCompareItems(hydrated);
    }
    setIsHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!isHydrated) return;
    saveStoredCompareIds(compareItems.map((item) => item.id));
  }, [compareItems, isHydrated]);

  const isComparing = React.useCallback(
    (productId: string) =>
      compareItems.some((existing) => existing.id === productId),
    [compareItems],
  );

  const addToCompare = React.useCallback(
    (product: CatalogueProduct): ToggleCompareResult => {
      const alreadyInList = compareItems.some((item) => item.id === product.id);
      if (alreadyInList) {
        return { added: false, limitReached: false };
      }
      if (compareItems.length >= MAX_COMPARE_ITEMS) {
        setLastLimitNotice(
          `You can compare up to ${MAX_COMPARE_ITEMS} jewellery pieces at once. Remove an item to add ${product.title}.`,
        );
        return { added: false, limitReached: true };
      }
      setLastLimitNotice(null);
      setCompareItems((prev) => {
        if (prev.some((item) => item.id === product.id)) return prev;
        if (prev.length >= MAX_COMPARE_ITEMS) return prev;
        return [...prev, product];
      });
      return { added: true, limitReached: false };
    },
    [compareItems],
  );

  const toggleCompare = React.useCallback(
    (product: CatalogueProduct): ToggleCompareResult => {
      const alreadyInList = compareItems.some((item) => item.id === product.id);
      if (alreadyInList) {
        setLastLimitNotice(null);
        setCompareItems((prev) => prev.filter((item) => item.id !== product.id));
        return { added: false, limitReached: false };
      }

      if (compareItems.length >= MAX_COMPARE_ITEMS) {
        setLastLimitNotice(
          `You can compare up to ${MAX_COMPARE_ITEMS} jewellery pieces at once. Remove an item to add ${product.title}.`,
        );
        return { added: false, limitReached: true };
      }

      setLastLimitNotice(null);
      setCompareItems((prev) => {
        if (prev.some((item) => item.id === product.id)) return prev;
        if (prev.length >= MAX_COMPARE_ITEMS) return prev;
        return [...prev, product];
      });
      return { added: true, limitReached: false };
    },
    [compareItems],
  );

  const removeFromCompare = React.useCallback((productId: string) => {
    setLastLimitNotice(null);
    setCompareItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const clearCompare = React.useCallback(() => {
    setLastLimitNotice(null);
    setCompareItems([]);
    setIsCompareModalOpen(false);
  }, []);

  const openCompareModal = React.useCallback(() => {
    setIsCompareModalOpen(true);
  }, []);

  const closeCompareModal = React.useCallback(() => {
    setIsCompareModalOpen(false);
  }, []);

  const dismissLimitNotice = React.useCallback(() => {
    setLastLimitNotice(null);
  }, []);

  const value = React.useMemo<CompareContextValue>(
    () => ({
      compareItems,
      compareCount: compareItems.length,
      maxCompareItems: MAX_COMPARE_ITEMS,
      isCompareModalOpen,
      lastLimitNotice,
      isComparing,
      toggleCompare,
      addToCompare,
      removeFromCompare,
      clearCompare,
      openCompareModal,
      closeCompareModal,
      dismissLimitNotice,
    }),
    [
      compareItems,
      isCompareModalOpen,
      lastLimitNotice,
      isComparing,
      toggleCompare,
      addToCompare,
      removeFromCompare,
      clearCompare,
      openCompareModal,
      closeCompareModal,
      dismissLimitNotice,
    ],
  );

  return (
    <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
  );
};

export function useCompare(): CompareContextValue {
  const context = React.useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}

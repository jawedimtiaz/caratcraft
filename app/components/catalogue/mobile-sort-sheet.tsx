import * as React from "react";
import type { SortOptionKey } from "~/types/catalogue";
import { SORT_OPTIONS } from "~/utils/catalogue-filters";

interface MobileSortSheetProps {
  isOpen: boolean;
  onClose: () => void;
  currentSort: SortOptionKey;
  onSelectSort: (sortKey: SortOptionKey) => void;
}

export const MobileSortSheet: React.FC<MobileSortSheetProps> = ({
  isOpen,
  onClose,
  currentSort,
  onSelectSort,
}) => {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sort Options"
      data-testid="mobile-sort-sheet"
      className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 animate-in fade-in duration-150"
    >
      <div
        className="w-full bg-white rounded-t-2xl p-5 shadow-2xl max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <h3 className="font-serif text-base font-semibold text-[#0F172A]">
            Sort By
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sort options"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#64748B]"
          >
            &times;
          </button>
        </div>

        <ul className="py-2 space-y-1">
          {SORT_OPTIONS.map((opt) => {
            const isSelected = opt.key === currentSort;
            return (
              <li key={opt.key}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSort(opt.key);
                    onClose();
                  }}
                  data-testid={`mobile-sort-option-${opt.key}`}
                  className={`w-full min-h-[44px] flex items-center justify-between px-3 py-2 text-xs text-left rounded-md transition-colors ${
                    isSelected
                      ? "bg-[#064E3B]/10 text-[#064E3B] font-bold"
                      : "text-[#334155] hover:bg-neutral-50"
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-[#064E3B]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

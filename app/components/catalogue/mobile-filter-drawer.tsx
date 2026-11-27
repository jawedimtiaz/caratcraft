import * as React from "react";
import type { FilterFacetGroup } from "~/types/catalogue";

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  groups: FilterFacetGroup[];
  readyToShipOnly: boolean;
  onToggleReadyToShip: () => void;
  onOptionToggle: (groupId: string, optionValue: string) => void;
  onClearAll: () => void;
  matchingDesignCount: number;
}

export const MobileFilterDrawer: React.FC<MobileFilterDrawerProps> = ({
  isOpen,
  onClose,
  groups,
  readyToShipOnly,
  onToggleReadyToShip,
  onOptionToggle,
  onClearAll,
  matchingDesignCount,
}) => {
  const [selectedGroupId, setSelectedGroupId] = React.useState<string>(groups[0]?.id || "price");

  // Close on Escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentGroup = groups.find((g) => g.id === selectedGroupId) || groups[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Filter Catalogue"
      data-testid="mobile-filter-drawer"
      className="fixed inset-0 z-50 flex flex-col bg-white animate-in fade-in duration-200"
    >
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E8F0] bg-white">
        <h2 className="font-serif text-lg font-semibold text-[#0F172A]">
          Filter Jewellery
        </h2>
        <button
          type="button"
          onClick={onClose}
          data-testid="close-mobile-filter-drawer"
          aria-label="Close filter drawer"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#64748B] hover:text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#B45309]"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Two-Pane Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Pane: Categories */}
        <div className="w-2/5 sm:w-1/3 bg-[#F8FAFC] border-r border-[#E2E8F0] overflow-y-auto">
          <button
            type="button"
            onClick={onToggleReadyToShip}
            data-testid="mobile-rts-toggle"
            className={`w-full text-left px-3 py-3 text-xs font-medium border-b border-[#E2E8F0] flex items-center justify-between ${
              readyToShipOnly ? "bg-white text-[#064E3B] font-bold" : "text-[#475569]"
            }`}
          >
            <span>Express Ship</span>
            {readyToShipOnly && <span className="w-2 h-2 rounded-full bg-[#064E3B]" />}
          </button>

          {groups.map((group) => {
            const isCurrent = group.id === currentGroup?.id;
            const selectedCount = group.options.filter((o) => o.selected).length;

            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroupId(group.id)}
                data-testid={`mobile-drawer-tab-${group.id}`}
                className={`w-full text-left px-3 py-3 text-xs border-b border-[#E2E8F0] flex items-center justify-between transition-colors ${
                  isCurrent
                    ? "bg-white text-[#0F172A] font-bold border-l-4 border-l-[#064E3B]"
                    : "text-[#475569] hover:bg-neutral-100"
                }`}
              >
                <span>{group.title}</span>
                {selectedCount > 0 && (
                  <span className="w-4 h-4 rounded-full text-[10px] font-bold bg-[#064E3B] text-white flex items-center justify-center">
                    {selectedCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Pane: Options */}
        <div className="w-3/5 sm:w-2/3 p-4 overflow-y-auto" data-testid="mobile-drawer-options-pane">
          {currentGroup && (
            <div className="space-y-3">
              <h3 className="font-semibold text-xs uppercase tracking-wider text-[#64748B] mb-2">
                {currentGroup.title} Options
              </h3>
              {currentGroup.options.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center justify-between py-2 text-xs text-[#0F172A] cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={opt.selected}
                      onChange={() => onOptionToggle(currentGroup.id, opt.value)}
                      data-testid={`mobile-checkbox-${currentGroup.id}-${opt.value}`}
                      className="w-5 h-5 rounded border-[#CBD5E1] text-[#064E3B] focus:ring-2 focus:ring-[#064E3B]"
                    />
                    <span className={opt.selected ? "font-bold text-[#064E3B]" : "font-normal"}>
                      {opt.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#94A3B8]">({opt.count})</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Actions */}
      <div className="flex items-center gap-3 p-4 border-t border-[#E2E8F0] bg-white">
        <button
          type="button"
          onClick={onClearAll}
          data-testid="mobile-drawer-clear-all"
          className="min-h-[44px] flex-1 py-2.5 px-4 rounded border border-[#CBD5E1] text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
        >
          Clear All
        </button>
        <button
          type="button"
          onClick={onClose}
          data-testid="mobile-drawer-apply-filters"
          className="min-h-[44px] flex-1 py-2.5 px-4 rounded bg-[#064E3B] text-xs font-semibold text-white hover:bg-[#043327] transition-colors shadow-sm"
        >
          Apply ({matchingDesignCount})
        </button>
      </div>
    </div>
  );
};

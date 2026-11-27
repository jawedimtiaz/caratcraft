import * as React from "react";
import type { FilterFacetGroup } from "~/types/catalogue";
import { FilterAccordion } from "./filter-accordion";

interface FilterSidebarProps {
  groups: FilterFacetGroup[];
  readyToShipOnly: boolean;
  onToggleReadyToShip: () => void;
  onOptionToggle: (groupId: string, optionValue: string) => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  groups,
  readyToShipOnly,
  onToggleReadyToShip,
  onOptionToggle,
  onClearAll,
  hasActiveFilters,
}) => {
  // Local state for accordion expansion
  const [expandedGroups, setExpandedGroups] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    groups.forEach((g) => {
      initial[g.id] = !!g.expandedByDefault;
    });
    return initial;
  });

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  return (
    <aside
      aria-label="Catalogue Filters"
      data-testid="filter-sidebar"
      className="hidden md:block w-64 lg:w-72 shrink-0 pr-6 border-r border-[#E2E8F0]"
    >
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 space-y-4">
        {/* Header with Title and Clear Action */}
        <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
          <h2 className="font-serif text-lg font-semibold text-[#0F172A] tracking-tight">
            Filters
          </h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearAll}
              data-testid="sidebar-clear-all"
              className="text-xs font-semibold text-[#B45309] hover:text-[#92400E] underline focus:outline-none focus:ring-1 focus:ring-[#B45309] rounded px-1"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Quick Delivery Filter (P2) */}
        <div className="py-2 border-b border-[#E2E8F0]">
          <label className="flex items-center justify-between text-xs font-medium text-[#0F172A] cursor-pointer select-none">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#059669]" aria-hidden="true" />
              Ready to Ship Designs
            </span>
            <input
              type="checkbox"
              checked={readyToShipOnly}
              onChange={onToggleReadyToShip}
              data-testid="filter-rts-toggle"
              className="w-4 h-4 rounded border-[#CBD5E1] text-[#064E3B] focus:ring-2 focus:ring-[#064E3B]"
            />
          </label>
        </div>

        {/* Accordion Facet Groups */}
        <div className="space-y-1">
          {groups.map((group) => (
            <FilterAccordion
              key={group.id}
              group={group}
              isOpen={!!expandedGroups[group.id]}
              onToggle={() => toggleGroup(group.id)}
              onOptionToggle={(value) => onOptionToggle(group.id, value)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
};

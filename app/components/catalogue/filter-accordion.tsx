import * as React from "react";
import type { FilterFacetGroup } from "~/types/catalogue";

interface FilterAccordionProps {
  group: FilterFacetGroup;
  isOpen: boolean;
  onToggle: () => void;
  onOptionToggle: (optionValue: string) => void;
}

export const FilterAccordion: React.FC<FilterAccordionProps> = ({
  group,
  isOpen,
  onToggle,
  onOptionToggle,
}) => {
  const contentId = `filter-content-${group.id}`;
  const headingId = `filter-heading-${group.id}`;
  const selectedCount = group.options.filter((o) => o.selected).length;

  return (
    <div className="border-b border-[#E2E8F0] py-3" data-testid={`filter-group-${group.id}`}>
      <h3>
        <button
          type="button"
          id={headingId}
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
          className="w-full flex items-center justify-between text-left font-sans text-sm font-semibold text-[#0F172A] hover:text-[#B45309] transition-colors py-1 focus:outline-none focus:ring-2 focus:ring-[#B45309] rounded"
          data-testid={`accordion-trigger-${group.id}`}
        >
          <span className="flex items-center gap-2">
            <span>{group.title}</span>
            {selectedCount > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold bg-[#064E3B] text-white">
                {selectedCount}
              </span>
            )}
          </span>
          <svg
            className={`w-4 h-4 text-[#64748B] transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </h3>

      {isOpen && (
        <div
          id={contentId}
          role="region"
          aria-labelledby={headingId}
          className="pt-2 pb-1 space-y-1.5"
          data-testid={`accordion-content-${group.id}`}
        >
          {group.options.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center justify-between text-xs text-[#334155] hover:text-[#0F172A] cursor-pointer py-1 px-1 rounded hover:bg-[#F8FAFC] transition-colors select-none"
            >
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={opt.selected}
                  onChange={() => onOptionToggle(opt.value)}
                  data-testid={`filter-checkbox-${group.id}-${opt.value}`}
                  className="w-4 h-4 rounded border-[#CBD5E1] text-[#064E3B] focus:ring-2 focus:ring-[#064E3B]"
                />
                <span className={opt.selected ? "font-semibold text-[#064E3B]" : ""}>
                  {opt.label}
                </span>
              </div>
              <span className="text-[11px] text-[#94A3B8] font-mono">
                {opt.count}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

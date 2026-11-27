import * as React from "react";
import type { SortOptionKey } from "~/types/catalogue";
import { SORT_OPTIONS } from "~/utils/catalogue-filters";

interface SortControlProps {
  currentSort: SortOptionKey;
  onSortChange: (sortKey: SortOptionKey) => void;
}

export const SortControl: React.FC<SortControlProps> = ({
  currentSort,
  onSortChange,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const activeOption =
    SORT_OPTIONS.find((opt) => opt.key === currentSort) || SORT_OPTIONS[0];

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selectSort = (key: SortOptionKey) => {
    onSortChange(key);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative inline-block text-left" data-testid="sort-control">
      <div className="flex items-center gap-2">
        <label
          htmlFor="sort-button"
          className="text-xs font-semibold text-[#64748B] uppercase tracking-wider hidden sm:inline"
        >
          Sort:
        </label>
        <button
          id="sort-button"
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          data-testid="sort-trigger"
          className="inline-flex items-center justify-between gap-2 px-3 py-1.5 border border-[#CBD5E1] rounded text-xs font-medium text-[#0F172A] bg-white hover:border-[#B45309] hover:text-[#B45309] transition-colors focus:outline-none focus:ring-2 focus:ring-[#B45309]"
        >
          <span>Sort By: {activeOption.label}</span>
          <svg
            className={`w-3.5 h-3.5 text-[#64748B] transition-transform duration-200 ${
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
      </div>

      {isOpen && (
        <ul
          role="listbox"
          aria-labelledby="sort-button"
          data-testid="sort-dropdown-menu"
          className="absolute right-0 z-30 mt-1 w-52 bg-white rounded-md shadow-lg border border-[#E2E8F0] py-1 text-xs focus:outline-none ring-1 ring-black ring-opacity-5"
        >
          {SORT_OPTIONS.map((opt) => {
            const isSelected = opt.key === currentSort;
            return (
              <li
                key={opt.key}
                role="option"
                aria-selected={isSelected}
                onClick={() => selectSort(opt.key)}
                data-testid={`sort-option-${opt.key}`}
                className={`flex items-center justify-between px-3 py-2 cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-[#064E3B]/10 text-[#064E3B] font-semibold"
                    : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && (
                  <svg
                    className="w-4 h-4 text-[#064E3B]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";

export type FAQCategory =
  | "all"
  | "jewelry-care"
  | "shipping"
  | "returns"
  | "certification";

export interface FAQItem {
  id: string;
  category: Exclude<FAQCategory, "all">;
  topic: string;
  question: string;
  answer: string;
  highlights?: string[];
  actionLink?: {
    label: string;
    to: string;
  };
}

export const FAQ_CATEGORIES: {
  id: FAQCategory;
  label: string;
  shortLabel: string;
}[] = [
  { id: "all", label: "All Inquiries", shortLabel: "All" },
  { id: "jewelry-care", label: "Jewelry Care", shortLabel: "Care" },
  { id: "shipping", label: "Shipping & Delivery", shortLabel: "Shipping" },
  { id: "returns", label: "Returns & Exchange", shortLabel: "Returns" },
  { id: "certification", label: "Purity & Bespoke", shortLabel: "Purity" },
];

export const DEFAULT_FAQ_ITEMS: FAQItem[] = [
  {
    id: "hallmark-certification",
    category: "certification",
    topic: "Purity & Certification",
    question: "Are all Jawed Jewellers gold and diamond pieces hallmarked and certified?",
    answer:
      "Every fine gold piece in our atelier catalogue carries BIS 750 (18KT) or BIS 916 (22KT) hallmarking specifications with a unique 6-character HUID code, paired with independent IGI or SGL diamond grading certificates detailing cut, clarity, colour, and carat weight.",
    highlights: [
      "BIS 750 (18KT) and BIS 916 (22KT) hallmark laser-inscribed on every inner shank or clasp",
      "Independent IGI or SGL certificate enclosed in a sealed dossier with every diamond creation",
      "6-digit HUID traceable for purity verification",
    ],
    actionLink: {
      label: "Explore Certified Catalogue →",
      to: "/catalogue",
    },
  },
  {
    id: "pricing-transparency",
    category: "certification",
    topic: "Pricing Breakdown",
    question: "How are metal weight, diamond value, and making charges calculated?",
    answer:
      "Each Product Detail Page displays a complete line-item breakdown showing net 18KT or 22KT gold weight, natural diamond valuation, artisanal making charges, and 3% GST before you review any order summary.",
    highlights: [
      "Live variant recalculation across 14KT, 18KT, and 22KT gold selections",
      "Itemised gold value, stone weight, making charges, and tax disclosure",
      "No hidden packaging or certification surcharges at checkout",
    ],
  },
  {
    id: "jewelry-care-cleaning",
    category: "jewelry-care",
    topic: "Jewelry Care & Maintenance",
    question: "How should I clean and store my 18KT gold and diamond jewelry at home?",
    answer:
      "To preserve brilliant light performance, soak 18KT gold and diamond solitaire pieces for 15 minutes in lukewarm water mixed with a few drops of pH-neutral mild liquid soap. Gently brush behind the pavilion settings with an ultra-soft bristle brush, rinse in clean water, and pat dry with a lint-free microfiber cloth.",
    highlights: [
      "Apply perfumes, hairsprays, and lotions at least 10 minutes before putting on fine jewelry",
      "Store each piece in a separate fabric-lined compartment to prevent diamond edges from scratching gold surfaces",
      "Visit any Jawed Jewellers showroom for complimentary annual ultrasonic cleaning and 6-prong tension checks",
    ],
  },
  {
    id: "polki-kundan-preservation",
    category: "jewelry-care",
    topic: "Heirloom & Polki Care",
    question: "What special care do 22KT uncut Polki, Kundan, and Meenakari heritage pieces require?",
    answer:
      "Traditional Polki and Kundan settings use delicate gold foil (Jaadtar) backing behind uncut diamonds and hand-fired Meenakari enamel. Never submerge Polki or Kundan jewelry in water, soap solutions, or ultrasonic cleaners, as moisture can tarnish the reflective foil backing.",
    highlights: [
      "Wipe gently with a dry, soft chamois or suede cloth after every celebration",
      "Keep away from direct steam, ultrasonic baths, and alcohol-based fragrances",
      "Wrap in acid-free cotton or velvet pouches with silica moisture absorbers during monsoon storage",
    ],
  },
  {
    id: "insured-delivery",
    category: "shipping",
    topic: "Shipping & Delivery",
    question: "How long does insured Pan-India delivery take for ready-to-ship and bespoke designs?",
    answer:
      "Ready-to-ship creations are dispatched in tamper-evident velvet presentation boxes within 2 to 3 business days, while made-to-order Polki, Kundan, and custom bridal sets are handcrafted and dispatched within 5 to 10 business days. Every shipment carries 100% transit insurance until doorstep handover.",
    highlights: [
      "2–3 business days insured express dispatch for ready-to-ship archive pieces",
      "5–10 business days atelier crafting window for custom ring sizes and bridal sets",
      "Mandatory government ID and 6-digit OTP verification upon doorstep delivery",
    ],
    actionLink: {
      label: "Track an Existing Order →",
      to: "/track-order",
    },
  },
  {
    id: "shipping-tracking-packaging",
    category: "shipping",
    topic: "Order Tracking & Gift Packaging",
    question: "How is my jewelry packaged for shipping, and can I track transit milestones?",
    answer:
      "Each creation is sealed inside an outer tamper-evident security flyer containing our signature emerald-and-cream wooden presentation box, microfiber polishing cloth, and physical BIS/IGI certificates. You can monitor every milestone from Hallmarking QC to Out for Delivery using your order reference.",
    highlights: [
      "Tamper-evident serialized security seal with unbranded outer security packaging for discretion",
      "Complimentary luxury gift box and personalized gift card enclosure on request",
      "Real-time 5-stage milestone lookup on our dedicated Order Tracking page",
    ],
    actionLink: {
      label: "Open Live Order Tracker →",
      to: "/track-order",
    },
  },
  {
    id: "returns-exchange",
    category: "returns",
    topic: "Returns & Refunds",
    question: "What is your 14-day return and exchange policy if a piece does not meet expectations?",
    answer:
      "Demonstration policy guidelines provide a 14-day inspection and return window from the date of delivery for unworn pieces in original condition with the security tag intact and original IGI/SGL certificates enclosed. We arrange complimentary insured reverse-pickup from eligible PIN codes.",
    highlights: [
      "14-day return or exchange eligibility on unworn jewelry with original tags and certificates",
      "Complimentary insured reverse-pickup scheduled directly through client concierge",
      "Full refund or exchange credit processed within 5 to 7 business days after atelier quality check",
    ],
  },
  {
    id: "lifetime-buyback-upgrade",
    category: "returns",
    topic: "Lifetime Exchange & Buyback",
    question: "How do your lifetime exchange and diamond solitaire upgrade programs work?",
    answer:
      "Beyond the initial 14-day return window, all Jawed Jewellers hallmarked creations are eligible for lifetime exchange across our showrooms. You receive 100% of the prevailing gold value at current market rates and up to 90% of the prevailing diamond valuation toward a new creation.",
    highlights: [
      "100% prevailing metal value calculated on net BIS hallmarked gold weight",
      "Transparent solitaire upgrade path with original certificate and invoice verification",
      "Instant valuation sheet provided during private showroom consultations",
    ],
  },
  {
    id: "ring-sizing-bespoke",
    category: "certification",
    topic: "Sizing & Bespoke",
    question: "Can I select a custom ring size or request complimentary resizing after delivery?",
    answer:
      "Yes. Interactive sizing selectors on our ring and solitaire pages span Indian ring sizes 8 through 22, and bespoke bridal or heirloom designs support one complimentary sizing adjustment within 30 days of delivery.",
    highlights: [
      "Indian ring sizes 8 to 22 with diameter (mm) conversion guidance on every ring page",
      "One complimentary resizing service (+/- 2 sizes) within 30 days of purchase",
    ],
  },
  {
    id: "showroom-appointments",
    category: "certification",
    topic: "Showroom Visits",
    question: "Can I preview pieces in person or book a private jewellery consultation?",
    answer:
      "You can explore simulated private showroom appointments and virtual try-on previews for our Bandra West (Mumbai), Connaught Place (New Delhi), and Indiranagar (Bengaluru) demonstration studios.",
    highlights: [
      "Private VIP viewing suites in Mumbai, New Delhi, and Bengaluru",
      "Guided diamond magnification loupe walk-through with certified gemologists",
    ],
    actionLink: {
      label: "Explore Showroom Services →",
      to: "/business-hub",
    },
  },
];

export interface FAQSectionProps {
  items?: FAQItem[];
  defaultOpenId?: string | null;
  initialCategory?: FAQCategory;
  heading?: string;
  subheading?: string;
  compact?: boolean;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  items = DEFAULT_FAQ_ITEMS,
  defaultOpenId = DEFAULT_FAQ_ITEMS[0]?.id ?? null,
  initialCategory = "all",
  heading = "Frequently Asked Questions",
  subheading = "Comprehensive guidance on fine jewelry care and preservation, insured Pan-India shipping, 14-day returns, and BIS hallmark certification.",
  compact = false,
}) => {
  const [activeCategory, setActiveCategory] =
    React.useState<FAQCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [openIds, setOpenIds] = React.useState<string[]>(
    defaultOpenId ? [defaultOpenId] : [],
  );

  const triggerRefs = React.useRef<Record<string, HTMLButtonElement | null>>(
    {},
  );

  const filteredItems = React.useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      const searchableText = [
        item.topic,
        item.question,
        item.answer,
        ...(item.highlights ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return searchableText.includes(normalizedQuery);
    });
  }, [items, activeCategory, searchQuery]);

  const categoryCounts = React.useMemo(() => {
    const counts: Record<FAQCategory, number> = {
      all: items.length,
      "jewelry-care": 0,
      shipping: 0,
      returns: 0,
      certification: 0,
    };
    for (const item of items) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [items]);

  const toggleItem = React.useCallback((id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const handleSelectCategory = (category: FAQCategory) => {
    setActiveCategory(category);
    const matching = items.filter(
      (item) => category === "all" || item.category === category,
    );
    if (matching.length > 0) {
      const hasOpenInCategory = matching.some((item) =>
        openIds.includes(item.id),
      );
      if (!hasOpenInCategory) {
        setOpenIds([matching[0].id]);
      }
    }
  };

  const allVisibleExpanded =
    filteredItems.length > 0 &&
    filteredItems.every((item) => openIds.includes(item.id));

  const handleToggleAll = () => {
    if (allVisibleExpanded) {
      const visibleSet = new Set(filteredItems.map((i) => i.id));
      setOpenIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([
        ...openIds,
        ...filteredItems.map((item) => item.id),
      ]);
      setOpenIds(Array.from(merged));
    }
  };

  const handleResetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    if (defaultOpenId) {
      setOpenIds([defaultOpenId]);
    }
  };

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    if (filteredItems.length <= 1) return;
    let targetIndex: number | null = null;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      targetIndex = (currentIndex + 1) % filteredItems.length;
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      targetIndex =
        (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    } else if (event.key === "Home") {
      event.preventDefault();
      targetIndex = 0;
    } else if (event.key === "End") {
      event.preventDefault();
      targetIndex = filteredItems.length - 1;
    }

    if (targetIndex !== null) {
      const targetId = filteredItems[targetIndex]?.id;
      if (targetId && triggerRefs.current[targetId]) {
        triggerRefs.current[targetId]?.focus();
      }
    }
  };

  const faqSchemaJsonLd = React.useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    }),
    [items],
  );

  return (
    <section
      aria-labelledby="faq-section-heading"
      className={`${compact ? "py-12" : "py-16"} bg-white border-b border-neutral-200 font-sans`}
      data-testid="faq-section"
    >
      <script
        type="application/ld+json"
        data-testid="faq-schema-jsonld"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaJsonLd) }}
      />
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Intro, Topic Pillars & Assistance */}
          <div className="lg:col-span-4">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-[#b45309]">
              Client Care & Policies
            </span>
            <h2
              id="faq-section-heading"
              className="font-serif text-3xl sm:text-4xl font-bold text-[#064e3b] mt-1.5 leading-tight [text-wrap:balance]"
            >
              {heading}
            </h2>
            <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
              {subheading}
            </p>

            {/* Quick Policy Benchmarks (Jewelry Care, Shipping, Returns) */}
            <div
              className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200"
              data-testid="faq-policy-highlights"
            >
              <button
                type="button"
                onClick={() => handleSelectCategory("jewelry-care")}
                data-testid="faq-pillar-jewelry-care"
                className="w-full py-3.5 text-left flex items-start justify-between gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] rounded-xs"
              >
                <div>
                  <span className="block text-xs font-semibold text-[#0f172a] group-hover:text-[#064e3b] transition-colors">
                    Jewelry Care & Preservation
                  </span>
                  <span className="block text-xs text-neutral-500 mt-0.5">
                    18KT solitaire cleaning · 22KT Polki care · Annual ultrasonic spa
                  </span>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#b45309] shrink-0 pt-0.5">
                  {categoryCounts["jewelry-care"]} Q&A →
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectCategory("shipping")}
                data-testid="faq-pillar-shipping"
                className="w-full py-3.5 text-left flex items-start justify-between gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] rounded-xs"
              >
                <div>
                  <span className="block text-xs font-semibold text-[#0f172a] group-hover:text-[#064e3b] transition-colors">
                    Insured Pan-India Shipping
                  </span>
                  <span className="block text-xs text-neutral-500 mt-0.5">
                    2–3 day ready dispatch · 100% transit cover · OTP handover
                  </span>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#b45309] shrink-0 pt-0.5">
                  {categoryCounts.shipping} Q&A →
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectCategory("returns")}
                data-testid="faq-pillar-returns"
                className="w-full py-3.5 text-left flex items-start justify-between gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] rounded-xs"
              >
                <div>
                  <span className="block text-xs font-semibold text-[#0f172a] group-hover:text-[#064e3b] transition-colors">
                    Returns & Lifetime Exchange
                  </span>
                  <span className="block text-xs text-neutral-500 mt-0.5">
                    14-day return window · Free reverse pickup · 100% gold exchange
                  </span>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#b45309] shrink-0 pt-0.5">
                  {categoryCounts.returns} Q&A →
                </span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleToggleAll}
                data-testid="faq-toggle-all"
                className="min-h-[44px] px-4 py-2 rounded-sm border border-neutral-300 bg-[#FAF8F5] hover:bg-amber-50 text-xs font-semibold text-[#064e3b] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer"
              >
                {allVisibleExpanded ? "Collapse All" : "Expand All"}
              </button>

              <Link
                to="/business-hub"
                data-testid="faq-showrooms-link"
                className="min-h-[44px] inline-flex items-center text-xs font-semibold text-[#064e3b] hover:text-[#b45309] underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] rounded-xs px-1"
              >
                Visit Demonstration Showrooms →
              </Link>
            </div>
          </div>

          {/* Right Column: Filter Bar, Search & Accessible Accordion List */}
          <div className="lg:col-span-8">
            {/* Responsive Filter Controls & Keyword Search */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Interactive Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter frequently asked questions by topic"
                data-testid="faq-category-tabs"
                className="flex items-center gap-1 p-1 bg-[#FAF8F5] border border-neutral-200 rounded-lg overflow-x-auto"
              >
                {FAQ_CATEGORIES.map((cat) => {
                  const isSelected = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      data-testid={`faq-category-tab-${cat.id}`}
                      onClick={() => handleSelectCategory(cat.id)}
                      className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
                        isSelected
                          ? "bg-[#064e3b] text-white shadow-2xs"
                          : "text-neutral-600 hover:text-neutral-900 hover:bg-white/70"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`ml-1.5 font-mono tabular-nums text-[11px] ${
                          isSelected ? "text-amber-200" : "text-neutral-400"
                        }`}
                      >
                        ({categoryCounts[cat.id]})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Keyword Filter Input */}
              <div className="relative min-w-[210px] sm:max-w-[240px] w-full">
                <label htmlFor="faq-keyword-search" className="sr-only">
                  Search FAQ questions
                </label>
                <input
                  id="faq-keyword-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search care, shipping, returns..."
                  data-testid="faq-search-input"
                  className="w-full min-h-[40px] pl-3 pr-8 py-1.5 text-xs bg-[#FAF8F5] border border-neutral-200 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#b45309] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear FAQ search"
                    data-testid="faq-search-clear"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-neutral-500 hover:text-neutral-900 px-1 py-0.5 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Active Result Summary Metadata (Clean unboxed text with separators) */}
            <div
              className="mb-3 flex items-center justify-between text-xs text-neutral-500"
              data-testid="faq-results-meta"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono tabular-nums font-semibold text-neutral-700">
                  Showing {filteredItems.length} of {items.length} inquiries
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {
                    FAQ_CATEGORIES.find((c) => c.id === activeCategory)?.label
                  }
                </span>
              </div>
              {(activeCategory !== "all" || searchQuery.trim() !== "") && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  data-testid="faq-reset-filters-inline"
                  className="text-xs font-semibold text-[#064e3b] hover:text-[#b45309] underline underline-offset-4 cursor-pointer"
                >
                  Show All Inquiries
                </button>
              )}
            </div>

            {filteredItems.length === 0 ? (
              <div
                data-testid="faq-empty-state"
                className="py-12 px-6 text-center border border-neutral-200 rounded-lg bg-[#FAF8F5]"
              >
                <p className="font-serif text-lg font-semibold text-[#0f172a]">
                  No matching inquiries found
                </p>
                <p className="text-xs text-neutral-600 mt-1 max-w-md mx-auto">
                  We could not find an FAQ matching &ldquo;{searchQuery}&rdquo; in this category. Reset filters to browse all jewelry care, shipping, and return policies.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  data-testid="faq-reset-filters"
                  className="mt-4 min-h-[40px] px-4 py-2 rounded-sm bg-[#064e3b] text-white text-xs font-semibold hover:bg-[#064e3b]/90 transition-colors cursor-pointer"
                >
                  Reset FAQ Filters
                </button>
              </div>
            ) : (
              <div
                className="divide-y divide-neutral-200 border-y border-neutral-200"
                data-testid="faq-accordion-list"
              >
                {filteredItems.map((item, index) => {
                  const isOpen = openIds.includes(item.id);
                  const buttonId = `faq-trigger-${item.id}`;
                  const panelId = `faq-panel-${item.id}`;
                  const orderLabel = String(index + 1).padStart(2, "0");

                  return (
                    <div
                      key={item.id}
                      data-testid={`faq-item-${item.id}`}
                      data-category={item.category}
                      className="py-1"
                    >
                      <h3>
                        <button
                          ref={(el) => {
                            triggerRefs.current[item.id] = el;
                          }}
                          type="button"
                          id={buttonId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(item.id)}
                          onKeyDown={(e) => handleTriggerKeyDown(e, index)}
                          data-testid={`faq-trigger-${item.id}`}
                          className="w-full min-h-[56px] py-4 px-1 flex items-start justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] rounded-xs cursor-pointer"
                        >
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <span
                              aria-hidden="true"
                              className="font-mono tabular-nums text-xs font-semibold text-[#b45309] pt-1 shrink-0"
                            >
                              {orderLabel}
                            </span>
                            <div className="min-w-0">
                              <span className="block text-[11px] text-neutral-500 font-medium mb-0.5">
                                {item.topic}
                              </span>
                              <span className="block font-serif text-lg sm:text-xl font-semibold text-[#0f172a] group-hover:text-[#064e3b] transition-colors leading-snug">
                                {item.question}
                              </span>
                            </div>
                          </div>

                          <span
                            aria-hidden="true"
                            className={`mt-1 w-8 h-8 rounded-full border border-neutral-200 bg-[#FAF8F5] group-hover:border-amber-300 flex items-center justify-center text-[#064e3b] shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                              isOpen
                                ? "rotate-180 bg-amber-50 border-amber-300"
                                : ""
                            }`}
                          >
                            <svg
                              className="w-4 h-4 fill-none stroke-current"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        hidden={!isOpen}
                        data-testid={`faq-panel-${item.id}`}
                        className="pb-5 pl-8 sm:pl-10 pr-2 sm:pr-10"
                      >
                        <p className="text-sm text-neutral-600 leading-relaxed max-w-[68ch]">
                          {item.answer}
                        </p>

                        {item.highlights && item.highlights.length > 0 && (
                          <ul
                            data-testid={`faq-highlights-${item.id}`}
                            className="mt-3.5 space-y-1.5 text-xs text-neutral-700 max-w-[66ch]"
                          >
                            {item.highlights.map((point, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 leading-relaxed"
                              >
                                <span
                                  aria-hidden="true"
                                  className="text-[#b45309] font-bold select-none"
                                >
                                  ·
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.actionLink && (
                          <div className="mt-3.5">
                            <Link
                              to={item.actionLink.to}
                              data-testid={`faq-action-link-${item.id}`}
                              className="inline-flex items-center text-xs font-semibold text-[#064e3b] hover:text-[#b45309] underline underline-offset-4 transition-colors"
                            >
                              {item.actionLink.label}
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FAQSection;

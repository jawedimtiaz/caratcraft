import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";

export interface FAQItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const DEFAULT_FAQ_ITEMS: FAQItem[] = [
  {
    id: "hallmark-certification",
    topic: "Purity & Certification",
    question: "Are all Jawed Jewellers gold and diamond pieces hallmarked and certified?",
    answer:
      "Every fine gold piece in our atelier catalogue carries BIS 750 (18KT) or BIS 916 (22KT) hallmarking specifications, paired with independent IGI or SGL diamond grading certificates detailing cut, clarity, colour, and carat weight.",
  },
  {
    id: "pricing-transparency",
    topic: "Pricing Breakdown",
    question: "How are metal weight, diamond value, and making charges calculated?",
    answer:
      "Each Product Detail Page displays a complete line-item breakdown showing 18KT or 22KT gold weight, gemstone valuation, making charges, and applicable demonstration offers before you review any order summary.",
  },
  {
    id: "ring-sizing-bespoke",
    topic: "Sizing & Bespoke",
    question: "Can I select a custom ring size or request complimentary resizing?",
    answer:
      "Yes. Interactive sizing selectors on our ring and solitaire pages span Indian ring sizes 8 through 22, and bespoke bridal or heirloom designs support one complimentary sizing adjustment within 30 days of delivery.",
  },
  {
    id: "insured-delivery",
    topic: "Delivery & Packaging",
    question: "How long does insured Pan-India delivery take for ready-to-ship designs?",
    answer:
      "Ready-to-ship creations are dispatched in tamper-evident velvet presentation boxes within 2 to 3 business days, while made-to-order Polki, Kundan, and custom bridal sets typically craft within 5 to 10 business days.",
  },
  {
    id: "returns-exchange",
    topic: "Returns & Buyback",
    question: "What is your return, upgrade, and lifetime exchange policy?",
    answer:
      "Demonstration policy guidelines include a 14-day inspection window for unworn pieces in original sealed packaging alongside 100% prevailing gold-value exchange and transparent diamond buyback terms at our showrooms.",
  },
  {
    id: "showroom-appointments",
    topic: "Showroom Visits",
    question: "Can I preview pieces in person or book a private jewellery consultation?",
    answer:
      "You can explore simulated private showroom appointments and virtual try-on previews for our Bandra West (Mumbai), Connaught Place (New Delhi), and Indiranagar (Bengaluru) demonstration studios.",
  },
];

export interface FAQSectionProps {
  items?: FAQItem[];
  defaultOpenId?: string | null;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  items = DEFAULT_FAQ_ITEMS,
  defaultOpenId = DEFAULT_FAQ_ITEMS[0]?.id ?? null,
}) => {
  const [openIds, setOpenIds] = React.useState<string[]>(
    defaultOpenId ? [defaultOpenId] : [],
  );

  const toggleItem = React.useCallback((id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const allExpanded = items.length > 0 && openIds.length === items.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(items.map((item) => item.id));
    }
  };

  return (
    <section
      aria-labelledby="faq-section-heading"
      className="py-16 bg-white border-b border-neutral-200 font-sans"
      data-testid="faq-section"
    >
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Intro & Assistance */}
          <div className="lg:col-span-4">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-[#b45309]">
              Client Guidance
            </span>
            <h2
              id="faq-section-heading"
              className="font-serif text-3xl sm:text-4xl font-bold text-[#064e3b] mt-1.5 leading-tight [text-wrap:balance]"
            >
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
              Clear answers on BIS gold hallmarking, IGI diamond grading, bespoke sizing, insured delivery, and our demonstration showroom consultations.
            </p>

            <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleToggleAll}
                data-testid="faq-toggle-all"
                className="min-h-[44px] px-4 py-2 rounded-sm border border-neutral-300 bg-[#FAF8F5] hover:bg-amber-50 text-xs font-semibold text-[#064e3b] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] cursor-pointer"
              >
                {allExpanded ? "Collapse All" : "Expand All"}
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

          {/* Right Column: Accessible Accordion List */}
          <div className="lg:col-span-8">
            <div
              className="divide-y divide-neutral-200 border-y border-neutral-200"
              data-testid="faq-accordion-list"
            >
              {items.map((item, index) => {
                const isOpen = openIds.includes(item.id);
                const buttonId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;
                const orderLabel = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={item.id}
                    data-testid={`faq-item-${item.id}`}
                    className="py-1"
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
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
                            isOpen ? "rotate-180 bg-amber-50 border-amber-300" : ""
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
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FAQSection;

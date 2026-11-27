import * as React from "react";
import { Container } from "~/components/layout/container";
import { Modal } from "~/components/ui/modal";
import { JOURNAL_ARTICLES } from "~/data/homepage";
import type { JournalArticle } from "~/types/homepage";

export const JournalPreview: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = React.useState<JournalArticle | null>(null);

  return (
    <section
      aria-label="Editorial Journal and Jewellery Guides"
      className="py-16 bg-white border-b border-neutral-200"
      data-testid="journal-preview"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[11px] uppercase tracking-widest font-semibold text-[#b45309]">
            The Jewellery Journal
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#064e3b] mt-1">
            Guides & Fine Jewellery Insights
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-xl mx-auto">
            Deepen your understanding of precious metals, diamond grading benchmarks, and traditional wedding jewellery styling.
          </p>
        </div>

        {/* 3 Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50/50 p-6 shadow-xs hover:border-amber-300 hover:bg-white hover:shadow-lg transition-all duration-300"
              data-testid={`article-card-${article.id}`}
            >
              <div>
                {/* Category & Read Time */}
                <div className="flex items-center justify-between text-[11px] mb-3">
                  <span className="font-semibold text-[#b45309] uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span className="text-neutral-400 font-mono">
                    {article.readTime}
                  </span>
                </div>

                {/* Article Title */}
                <h3 className="font-serif text-xl font-bold text-[#0f172a] group-hover:text-[#064e3b] transition-colors leading-snug">
                  {article.title}
                </h3>

                {/* Summary */}
                <p className="text-xs text-neutral-600 mt-3 leading-relaxed">
                  {article.summary}
                </p>

                {/* Key Takeaway Box */}
                <div className="mt-4 p-3 rounded-lg bg-amber-50/60 border border-amber-200/50 text-[11px] text-amber-900 leading-normal">
                  <span className="font-bold block mb-0.5">Key Insight:</span>
                  {article.keyTakeaway}
                </div>
              </div>

              {/* Action */}
              <div className="mt-6 pt-4 border-t border-neutral-200/60">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064e3b] hover:text-[#b45309] transition-colors min-h-[44px] focus:outline-none focus:underline"
                >
                  <span>Read Guide Summary</span>
                  <span>&rarr;</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </Container>

      {/* Guide Summary Modal */}
      {selectedArticle && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedArticle(null)}
          title={selectedArticle.title}
          description={selectedArticle.category}
          maxWidth="lg"
        >
          <div className="space-y-4 text-xs text-neutral-600">
            <div className="p-3 bg-neutral-100 rounded-md font-mono text-[11px] text-neutral-700 flex items-center justify-between">
              <span>{selectedArticle.category}</span>
              <span>{selectedArticle.readTime}</span>
            </div>

            <p className="text-sm leading-relaxed text-neutral-800">
              {selectedArticle.summary}
            </p>

            <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
              <span className="font-bold block text-xs mb-1">Expert Craft Insight:</span>
              <p className="text-xs leading-relaxed">{selectedArticle.keyTakeaway}</p>
            </div>

            <p className="text-[11px] text-neutral-500">
              Demonstration educational guide authored for Jawed Jewellers. Full long-form journal repository scheduled for future content expansion.
            </p>

            <div className="pt-3 flex items-center justify-end gap-3 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="min-h-[44px] px-5 rounded-sm bg-[#064e3b] text-white hover:bg-[#043327] font-semibold text-xs uppercase tracking-wider"
              >
                Close Article
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};

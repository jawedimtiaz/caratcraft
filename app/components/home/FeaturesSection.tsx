import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { useScrollReveal } from "~/utils/use-scroll-reveal";

interface JewelleryFeatureItem {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  highlights: string[];
  href: string;
  ctaLabel: string;
  icon: React.ReactNode;
}

const JEWELLERY_FEATURES: JewelleryFeatureItem[] = [
  {
    id: "quality",
    indexLabel: "01. Quality",
    title: "Enduring Jewellery Quality",
    description:
      "Crafted in luminous 18KT and 22KT gold alongside Platinum 950, with carefully matched diamonds selected for fire, clarity, and everyday resilience.",
    highlights: ["18KT & 22KT Gold", "Platinum 950", "Fine Clarity Selection"],
    href: "/catalogue?category=solitaires",
    ctaLabel: "View Solitaires",
    icon: (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
        <path d="M2 9h20" />
        <path d="M12 21L8.5 9 12 3l3.5 6L12 21z" />
      </svg>
    ),
  },
  {
    id: "craftsmanship",
    indexLabel: "02. Craftsmanship",
    title: "Master Artisan Craftsmanship",
    description:
      "Every band, bridal choker, and carved kada is hand-finished by experienced goldsmiths—uniting Indian heritage motifs with precise stone setting.",
    highlights: ["Hand-Set Prongs", "Carved Relief", "Mirror & Satin Finish"],
    href: "/catalogue?category=bridal",
    ctaLabel: "Explore Bridal Craft",
    icon: (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v3" />
        <path d="M12 18v3" />
        <path d="M3 12h3" />
        <path d="M18 12h3" />
      </svg>
    ),
  },
  {
    id: "sustainability",
    indexLabel: "03. Sustainability",
    title: "Thoughtful Sustainability",
    description:
      "Created for generational longevity through responsibly sourced precious metals, mindful small-batch studio production, and recyclable heirloom packaging.",
    highlights: ["Responsible Sourcing", "Small-Batch Atelier", "Heirloom Longevity"],
    href: "/catalogue",
    ctaLabel: "Browse Collection",
    icon: (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
];

const STAGGER_DELAY_CLASSES = ["delay-75", "delay-150", "delay-200"] as const;

export const FeaturesSection: React.FC = () => {
  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -32px 0px",
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="features-section-heading"
      data-scroll-reveal="fade-slide-up"
      data-revealed={isRevealed ? "true" : "false"}
      className="scroll-mt-20 bg-[#FCFBF9] text-[#0F172A] border-b border-neutral-200/80 py-12 sm:py-16 font-sans overflow-hidden"
      data-testid="features-section"
    >
      <Container size="lg">
        {/* Editorial Section Header with Scroll Reveal */}
        <div
          data-testid="features-section-header"
          data-revealed={isRevealed ? "true" : "false"}
          className={`max-w-2xl mx-auto text-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            isRevealed
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <p className="font-sans text-xs font-semibold tracking-[0.16em] text-[#B45309]">
            Features
          </p>
          <h2
            id="features-section-heading"
            className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]"
          >
            Quality, Craftsmanship &amp; Mindful Heritage
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
            Every design in the Jawed Jewellers showcase balances enduring
            material purity, hand-finished artistry, and sustainable heirloom
            stewardship.
          </p>
        </div>

        {/* Three-Pillar Feature Grid with Staggered Slide-Up Reveal */}
        <div className="mt-9 sm:mt-11 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {JEWELLERY_FEATURES.map((feature, index) => {
            const staggerClass =
              STAGGER_DELAY_CLASSES[index] ?? "delay-150";

            return (
              <article
                key={feature.id}
                data-testid={`feature-card-${feature.id}`}
                data-revealed={isRevealed ? "true" : "false"}
                className={`group flex flex-col justify-between rounded-xl bg-white border border-neutral-200/90 p-6 sm:p-8 transition-[opacity,transform,box-shadow,border-color] duration-700 ${staggerClass} ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] hover:-translate-y-0.5 hover:border-[#B45309]/45 hover:shadow-md motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                  isRevealed
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-[#064E3B]/[0.06] border border-[#064E3B]/15 text-[#064E3B] shrink-0">
                      {feature.icon}
                    </div>
                    <span className="font-sans text-xs font-medium text-neutral-500 tabular-nums">
                      {feature.indexLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl sm:text-[22px] font-medium text-[#0F172A] leading-snug">
                    {feature.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-neutral-600 leading-[1.65]">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100">
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {feature.highlights.map((item, idx) => (
                      <React.Fragment key={item}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="mx-1.5 text-neutral-300">
                            ·
                          </span>
                        )}
                        <span>{item}</span>
                      </React.Fragment>
                    ))}
                  </p>

                  <Link
                    to={feature.href}
                    data-testid={`feature-link-${feature.id}`}
                    className="mt-3 inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold tracking-wider uppercase text-[#064E3B] hover:text-[#B45309] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:rounded-xs"
                  >
                    <span>{feature.ctaLabel}</span>
                    <svg
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FeaturesSection;


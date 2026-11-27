import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import { CURATED_COLLECTIONS } from "~/data/homepage";

export const CollectionGrid: React.FC = () => {
  return (
    <section
      aria-label="Curated Thematic Collections"
      className="py-16 bg-neutral-900 text-white"
      data-testid="collection-grid"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[11px] uppercase tracking-widest font-semibold text-amber-400">
            Curated Jewellery Lines
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-1">
            Signature Thematic Collections
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-2 max-w-2xl mx-auto">
            Each collection represents a distinct jewellery narrative — from everyday lightweight diamond bands to opulent royal wedding heirlooms.
          </p>
        </div>

        {/* 4-Card Responsive Grid: 1-col mobile, 2-col tablet, 4-col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CURATED_COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className={`flex flex-col justify-between rounded-xl border ${col.palette.border} ${col.palette.bg} p-6 shadow-xl backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              data-testid={`collection-card-${col.id}`}
            >
              <div>
                {/* Purity & Design Count Badges */}
                <div className="flex items-center justify-between text-[11px] mb-4">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 text-neutral-200 border border-white/15">
                    {col.itemCountText}
                  </span>
                  <span className={`font-mono text-[10px] ${col.palette.accent}`}>
                    {col.purityBadge}
                  </span>
                </div>

                {/* Decorative Motif Illustration */}
                <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-amber-300 mb-4" aria-hidden="true">
                  {col.motif === "celestial" && <span className="text-2xl">✨</span>}
                  {col.motif === "royal" && <span className="text-2xl">👑</span>}
                  {col.motif === "temple" && <span className="text-2xl">🏛️</span>}
                  {col.motif === "lotus" && <span className="text-2xl">🪷</span>}
                </div>

                {/* Collection Name & Tagline */}
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-white">
                  {col.name}
                </h3>
                <p className={`text-xs font-medium ${col.palette.accent} mt-1 font-serif`}>
                  {col.tagline}
                </p>

                {/* Description */}
                <p className="text-xs text-neutral-300 mt-3 leading-relaxed">
                  {col.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-4 border-t border-white/10">
                <Link
                  to={col.href}
                  className="inline-flex items-center justify-center w-full min-h-[44px] rounded-sm bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-colors border border-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  {col.ctaText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

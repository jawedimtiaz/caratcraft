import * as React from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/container";
import solitaireImg from "~/assets/images/products/prod-s01.webp";
import diamondBandImg from "~/assets/images/products/prod-r01.webp";
import bridalNecklaceImg from "~/assets/images/products/prod-n01.webp";
import goldKadaImg from "~/assets/images/products/prod-bg01.webp";

interface StudioShowcasePiece {
  id: string;
  title: string;
  collectionName: string;
  categoryLabel: string;
  specSummary: string;
  priceInr: number;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const STUDIO_SHOWCASE_PIECES: StudioShowcasePiece[] = [
  {
    id: "solitaire",
    title: "Aarya Classic 1.0ct Solitaire Ring",
    collectionName: "Aarya Solitaire Edit",
    categoryLabel: "Solitaires",
    specSummary: "Platinum 950 & 18KT Gold · VVS-EF Clarity · 3.8g",
    priceInr: 215000,
    href: "/product/aarya-classic-1ct-solitaire-ring",
    imageSrc: solitaireImg,
    imageAlt:
      "Aarya Classic 1.0ct round-cut diamond solitaire ring set in polished Platinum 950 and 18KT gold prongs, photographed on dark studio stone",
  },
  {
    id: "band",
    title: "Noor Celestial Diamond Band",
    collectionName: "The Noor Collection",
    categoryLabel: "Bands",
    specSummary: "18KT Yellow Gold · Micro-Pavé Diamonds · 3.2g",
    priceInr: 42500,
    href: "/product/noor-celestial-diamond-band",
    imageSrc: diamondBandImg,
    imageAlt:
      "Noor Celestial micro-pave diamond eternity band crafted in polished 18KT yellow gold under studio lighting",
  },
  {
    id: "bridal",
    title: "Rani Sahiba Heritage Polki Choker",
    collectionName: "Rani Sahiba Bridal",
    categoryLabel: "Necklaces",
    specSummary: "22KT Heritage Gold · Uncut Polki & Emerald Tone · 42.0g",
    priceInr: 385000,
    href: "/product/rani-sahiba-heritage-polki-choker",
    imageSrc: bridalNecklaceImg,
    imageAlt:
      "Rani Sahiba 22KT heritage gold bridal choker necklace set with uncut Polki diamonds and emerald-toned drops",
  },
  {
    id: "kada",
    title: "Virasat Antique Temple Gold Kada",
    collectionName: "Virasat 22KT Gold",
    categoryLabel: "Bangles",
    specSummary: "22KT Pure Gold · Deep-Carved Temple Relief · 32.5g",
    priceInr: 118000,
    href: "/product/virasat-antique-temple-gold-kada",
    imageSrc: goldKadaImg,
    imageAlt:
      "Virasat 22KT pure antique matte gold temple kada bangle featuring deep-carved motif relief in warm studio lighting",
  },
];

export interface HomeHeroProps {
  featuredImage?: string;
  featuredImageAlt?: string;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  featuredImage,
  featuredImageAlt,
}) => {
  const [selectedIndex, setSelectedIndex] = React.useState<number>(0);
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});

  const showcasePieces = React.useMemo(() => {
    if (!featuredImage && !featuredImageAlt) {
      return STUDIO_SHOWCASE_PIECES;
    }
    return STUDIO_SHOWCASE_PIECES.map((piece, idx) =>
      idx === 0
        ? {
            ...piece,
            imageSrc: featuredImage ?? piece.imageSrc,
            imageAlt: featuredImageAlt ?? piece.imageAlt,
          }
        : piece,
    );
  }, [featuredImage, featuredImageAlt]);

  const activePiece = showcasePieces[selectedIndex] ?? showcasePieces[0];
  const pieceCount = showcasePieces.length;

  const handleImageError = React.useCallback((id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  }, []);

  const handlePrevPiece = React.useCallback(() => {
    setSelectedIndex((prev) => (prev - 1 + pieceCount) % pieceCount);
  }, [pieceCount]);

  const handleNextPiece = React.useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % pieceCount);
  }, [pieceCount]);

  const handleTabKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrevPiece();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNextPiece();
      }
    },
    [handlePrevPiece, handleNextPiece],
  );

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(activePiece.priceInr);

  return (
    <section
      aria-label="Jawed Jewellers Flagship Atelier Hero"
      className="relative bg-[#061A14] text-white border-b border-amber-200/15 overflow-hidden font-sans"
      data-testid="home-hero"
    >
      {/* Subtle studio lighting gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(180,83,9,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.10),transparent_50%)]"
      />

      <Container size="lg">
        <div className="relative py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-7 lg:gap-9 text-center lg:text-left">
            <div>
              <p className="font-sans text-xs sm:text-[13px] font-medium tracking-[0.14em] text-amber-200/90">
                Jawed Jewellers · Mumbai Flagship Atelier
              </p>

              <h1 className="mt-3 sm:mt-4 font-serif text-[clamp(2.25rem,4.2vw,3.65rem)] font-normal tracking-tight text-white leading-[1.08] [text-wrap:balance] max-w-xl mx-auto lg:mx-0">
                Handcrafted Gold{" "}
                <em className="italic font-normal text-amber-200">
                  &amp; Solitaire
                </em>{" "}
                Masterpieces
              </h1>

              <p className="mt-4 sm:mt-5 font-sans text-[15px] sm:text-base text-neutral-200/90 leading-[1.65] max-w-lg mx-auto lg:mx-0">
                Discover luminous 18KT diamond bands, 22KT heritage kadas, and
                bridal Polki heirlooms shaped by master artisans—complete with
                transparent metal, purity, and sizing selection.
              </p>

              {/* Primary Collection CTA + Secondary Featured Inspection */}
              <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 font-sans">
                <Link
                  to="/catalogue"
                  data-testid="home-hero-primary-cta"
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-sm bg-[#B45309] hover:bg-[#92400E] text-white text-xs sm:text-[13px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061A14]"
                >
                  <span>Shop Collections</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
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

                <Link
                  to={activePiece.href}
                  data-testid="home-hero-piece-cta"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-sm border border-white/25 bg-white/[0.04] hover:bg-white/[0.12] hover:border-amber-200/50 text-neutral-100 text-xs sm:text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#061A14]"
                >
                  Inspect Featured Piece
                </Link>
              </div>

              {/* Quiet Unboxed Atelier Metadata */}
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs text-neutral-300/85">
                <span className="tabular-nums">45+ Signature Designs</span>
                <span aria-hidden="true" className="text-amber-300/60">
                  ·
                </span>
                <span>18KT &amp; 22KT Gold</span>
                <span aria-hidden="true" className="text-amber-300/60">
                  ·
                </span>
                <span>Custom Ring Sizing</span>
              </div>
            </div>

            {/* Interactive Thumbnail Selector for Bundled WebP Studio Assets */}
            <div className="pt-5 sm:pt-6 border-t border-white/12 font-sans">
              <div className="flex items-center justify-between text-xs text-neutral-300 mb-3">
                <span>Featured Studio Highlights</span>
                <span className="font-mono tabular-nums text-amber-200/90">
                  0{selectedIndex + 1} / 0{pieceCount}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Select studio piece preview"
                onKeyDown={handleTabKeyDown}
                className="grid grid-cols-4 gap-2 sm:gap-3"
              >
                {showcasePieces.map((piece, idx) => {
                  const isActive = idx === selectedIndex;
                  const hasFailed = Boolean(failedImages[piece.id]);
                  return (
                    <button
                      key={piece.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Preview ${piece.title}`}
                      onClick={() => setSelectedIndex(idx)}
                      data-testid={`home-hero-thumb-${piece.id}`}
                      className={`group relative flex flex-col text-left rounded-lg overflow-hidden border transition-all duration-200 motion-reduce:transition-none min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer ${
                        isActive
                          ? "border-amber-300/90 bg-white/12"
                          : "border-white/15 bg-white/[0.04] hover:border-white/35"
                      }`}
                    >
                      <div className="aspect-square w-full bg-[#102921] overflow-hidden">
                        {hasFailed ? (
                          <div className="w-full h-full flex items-center justify-center p-2 text-center text-[11px] font-serif text-amber-200">
                            {piece.categoryLabel}
                          </div>
                        ) : (
                          <img
                            src={piece.imageSrc}
                            alt={piece.imageAlt}
                            width={800}
                            height={800}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(piece.id)}
                            className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
                          />
                        )}
                      </div>
                      <span
                        className={`px-1.5 sm:px-2 py-1.5 font-sans text-[11px] font-medium text-center sm:text-left truncate w-full ${
                          isActive ? "text-amber-200" : "text-neutral-200"
                        }`}
                      >
                        {piece.categoryLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Studio Media Showcase */}
          <div className="lg:col-span-6 flex items-stretch order-first lg:order-last">
            <figure className="relative w-full aspect-[4/3] sm:aspect-square lg:aspect-auto lg:h-full rounded-xl overflow-hidden border border-amber-200/20 bg-gradient-to-br from-[#0F2F25] to-[#04110D] shadow-2xl">
              {failedImages[activePiece.id] ? (
                <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center">
                  <p className="font-serif text-2xl text-amber-200">
                    {activePiece.title}
                  </p>
                  <p className="mt-2 font-sans text-xs text-neutral-300">
                    {activePiece.specSummary}
                  </p>
                </div>
              ) : (
                <img
                  key={activePiece.id}
                  src={activePiece.imageSrc}
                  alt={activePiece.imageAlt}
                  width={800}
                  height={800}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(activePiece.id)}
                  data-testid="home-hero-main-image"
                  className="w-full h-full max-h-[480px] lg:max-h-none object-cover object-center transition-opacity duration-200 motion-reduce:transition-none"
                />
              )}

              {/* Subtle Top Scrim & Piece Navigation Controls */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent"
              />
              <div className="absolute inset-x-0 top-0 p-3.5 sm:p-5 flex items-center justify-between gap-3">
                <span className="font-sans text-xs font-medium tracking-wide text-amber-100/95">
                  {activePiece.collectionName}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevPiece}
                    aria-label="Previous featured piece"
                    data-testid="home-hero-prev"
                    className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] rounded-full border border-white/20 bg-black/45 hover:bg-black/70 text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPiece}
                    aria-label="Next featured piece"
                    data-testid="home-hero-next"
                    className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] rounded-full border border-white/20 bg-black/45 hover:bg-black/70 text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Measured bottom contrast scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/95 via-black/65 to-transparent"
              />

              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="font-sans text-[11px] sm:text-xs text-amber-200 font-medium">
                    {activePiece.specSummary}
                  </p>
                  <h2 className="mt-0.5 sm:mt-1 font-serif text-lg sm:text-2xl font-normal text-white leading-snug">
                    <Link
                      to={activePiece.href}
                      className="hover:text-amber-200 transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                    >
                      {activePiece.title}
                    </Link>
                  </h2>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <span className="hidden sm:block font-sans text-[11px] text-neutral-300">
                    Demonstration Price
                  </span>
                  <span className="font-mono tabular-nums text-sm sm:text-lg font-semibold text-amber-200">
                    {formattedPrice}
                  </span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HomeHero;

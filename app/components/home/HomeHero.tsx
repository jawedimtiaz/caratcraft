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

  const handleImageError = React.useCallback((id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  }, []);

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(activePiece.priceInr);

  return (
    <section
      aria-label="Jawed Jewellers Flagship Atelier Hero"
      className="relative bg-[#071D17] text-white border-b border-emerald-900/50 overflow-hidden font-sans"
      data-testid="home-hero"
    >
      <Container size="lg">
        <div className="py-8 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
          {/* Left Editorial Column (Desktop) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 lg:gap-8 text-center lg:text-left">
            <div>
              <p className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-amber-300/90">
                Jawed Jewellers · Mumbai Flagship Atelier
              </p>

              <h1 className="mt-3 sm:mt-4 font-serif text-3xl sm:text-4xl lg:text-[3.25rem] font-normal tracking-tight text-white leading-[1.12] [text-wrap:balance] max-w-xl mx-auto lg:mx-0">
                Handcrafted Gold &amp; Solitaire Masterpieces
              </h1>

              <p className="mt-3 sm:mt-4 font-sans text-sm sm:text-base text-neutral-200/90 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Studio-photographed 18KT diamond bands, 22KT heritage kadas, and bridal Polki necklaces engineered with live metal, clarity, and size configuration.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 font-sans">
                <Link
                  to="/catalogue"
                  data-testid="home-hero-primary-cta"
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-sm bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-semibold uppercase tracking-widest transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071D17]"
                >
                  Shop Collections
                </Link>

                <Link
                  to={activePiece.href}
                  data-testid="home-hero-piece-cta"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-sm border border-white/25 bg-white/5 hover:bg-white/15 text-neutral-100 text-xs font-semibold uppercase tracking-widest transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071D17]"
                >
                  Inspect Featured Piece
                </Link>
              </div>
            </div>

            {/* Interactive Thumbnail Selector for Bundled WebP Studio Assets */}
            <div className="pt-5 sm:pt-6 border-t border-white/10 font-sans">
              <div className="flex items-center justify-between text-xs text-neutral-300 mb-3">
                <span>Featured Studio Highlights</span>
                <span className="font-mono tabular-nums text-amber-200/90">
                  0{selectedIndex + 1} / 0{showcasePieces.length}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Select studio piece preview"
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
                      className={`group relative flex flex-col text-left rounded-lg overflow-hidden border transition-all duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer ${
                        isActive
                          ? "border-amber-400 bg-white/10"
                          : "border-white/15 bg-white/5 hover:border-white/35"
                      }`}
                    >
                      <div className="aspect-square w-full bg-[#132C24] overflow-hidden">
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
                            className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
                          />
                        )}
                      </div>
                      <span className="px-1.5 sm:px-2 py-1.5 font-sans text-[11px] font-medium text-neutral-100 text-center sm:text-left truncate w-full">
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
            <figure className="relative w-full aspect-[4/3] sm:aspect-square lg:aspect-auto lg:h-full rounded-xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#0F2F25] to-[#04110D] shadow-xl">
              {failedImages[activePiece.id] ? (
                <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center">
                  <p className="font-serif text-2xl text-amber-200">{activePiece.title}</p>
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
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(activePiece.id)}
                  data-testid="home-hero-main-image"
                  className="w-full h-full max-h-[480px] lg:max-h-none object-cover object-center transition-opacity duration-200"
                />
              )}

              {/* Measured bottom contrast scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/95 via-black/65 to-transparent"
              />

              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-2">
                <div>
                  <p className="font-sans text-[11px] sm:text-xs text-amber-200 font-medium">
                    {activePiece.specSummary}
                  </p>
                  <h2 className="mt-0.5 sm:mt-1 font-serif text-base sm:text-xl font-medium text-white">
                    {activePiece.title}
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

/**
 * Type definitions for the Jawed Jewellers Storefront Homepage.
 * Strongly typed synthetic demonstration structures for Phase 6.2.
 */

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  theme: "emerald" | "gold" | "slate";
  imageSrc: string;
  imageAlt: string;
  featuredLabel: string;
  featuredSpec: string;
  accentNote: string;
}

export interface BrandPillar {
  id: string;
  icon: string;
  title: string;
  description: string;
  tagline: string;
}

export interface PopularCategory {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
  iconType: "ring" | "earring" | "necklace" | "bracelet" | "bangle" | "solitaire" | "mens" | "bridal";
  imageSrc: string;
}

export interface CuratedCollection {
  id: string;
  name: string;
  tagline: string;
  description: string;
  itemCountText: string;
  purityBadge: string;
  href: string;
  ctaText: string;
  imageSrc: string;
  imageAlt: string;
  palette: {
    bg: string;
    border: string;
    accent: string;
  };
  motif: "lotus" | "royal" | "temple" | "celestial";
}

export interface FeaturedProduct {
  id: string;
  catalogueProductId?: string;
  sku: string;
  name: string;
  subtitle: string;
  category: string;
  metalPurity: string;
  grossWeight: string;
  diamondWeight?: string;
  mrp: number;
  demonstrationPrice: number;
  discountPercentage?: number;
  badge?: string;
  href: string;
  isPocProduct?: boolean;
}

export interface ShowroomService {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  perks: string[];
  ctaLabel: string;
  dialogTitle: string;
  dialogDescription: string;
}

export interface CustomerTestimonial {
  id: string;
  clientInitials: string;
  clientName: string;
  location: string;
  rating: number;
  quote: string;
  favouritePiece: string;
  pieceHref: string;
  purity: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  keyTakeaway: string;
  href: string;
}

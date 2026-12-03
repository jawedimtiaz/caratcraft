import { SYNTHETIC_CATALOGUE_PRODUCTS } from "~/data/catalogue";
import type {
  HeroSlide,
  BrandPillar,
  PopularCategory,
  CuratedCollection,
  FeaturedProduct,
  ShowroomService,
  CustomerTestimonial,
  JournalArticle,
} from "~/types/homepage";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-noor",
    badge: "Signature Collection",
    title: "The Noor Collection",
    subtitle: "Handcrafted 18KT Diamond Bands",
    description:
      "A harmonious blend of brilliant round diamonds and radiant 18KT gold, engineered with dynamic variant pricing and artisan precision.",
    ctaText: "Explore Noor Diamond Band",
    ctaHref: "/poc/product",
    secondaryCtaText: "Browse All Collections",
    secondaryCtaHref: "/catalogue",
    theme: "emerald",
    imageSrc: "/jawedjeweller/assets/products/hero-noor.webp",
    imageAlt: "The Noor Collection signature 18KT yellow gold diamond eternity band photographed on champagne suede",
    featuredLabel: "Noor Diamond Eternity Band",
    featuredSpec: "18KT Yellow Gold • Pavé Brilliant Diamonds",
    accentNote: "Interactive Product Variant POC Active",
  },
  {
    id: "slide-rani",
    badge: "Royal Heritage Showcase",
    title: "Rani Sahiba Bridal",
    subtitle: "Regal Kundan & Polki Masterpieces",
    description:
      "Centuries of royal Indian craftsmanship celebrating weddings and grand occasions with pure 22KT gold, uncut Polki, and South Sea pearls.",
    ctaText: "Explore Bridal Showcase",
    ctaHref: "/catalogue?category=necklaces&collection=rani-sahiba",
    secondaryCtaText: "Showroom Appointments",
    secondaryCtaHref: "/business-hub",
    theme: "gold",
    imageSrc: "/jawedjeweller/assets/products/hero-rani.webp",
    imageAlt: "Rani Sahiba bridal heritage choker crafted in 22KT gold with uncut Polki, emeralds, and pearls",
    featuredLabel: "Rani Sahiba Polki Choker",
    featuredSpec: "22KT Heritage Gold • Emerald & Pearl Drops",
    accentNote: "Fictional Demonstration Concept",
  },
  {
    id: "slide-virasat",
    badge: "Heirloom Edition",
    title: "Virasat 22KT Gold",
    subtitle: "Ancestral Artistry & Sacred Kundan",
    description:
      "Timeless temple iconography, delicate filigree, and antique matte gold finishes crafted to be treasured and passed through generations.",
    ctaText: "Discover Virasat Gold",
    ctaHref: "/catalogue?category=rings&collection=virasat",
    secondaryCtaText: "22KT Gold Collection",
    secondaryCtaHref: "/catalogue?purity=22%20KT",
    theme: "slate",
    imageSrc: "/jawedjeweller/assets/products/hero-virasat.webp",
    imageAlt: "Virasat sacred temple embossed gold kada bangle photographed on dark slate stone",
    featuredLabel: "Virasat Antique Temple Kada",
    featuredSpec: "22KT Pure Gold • Hand-Carved Relief",
    accentNote: "Fictional Demonstration Concept",
  },
];

export const BRAND_PILLARS: BrandPillar[] = [
  {
    id: "pillar-collections",
    icon: "💎",
    title: "Explore Our Collections",
    description: "Curated demonstration catalogue of signature fine jewellery concepts.",
    tagline: "Over 8 Core Categories",
  },
  {
    id: "pillar-design",
    icon: "✨",
    title: "Fine Jewellery Design",
    description: "Contemporary elegance inspired by timeless Indian heritage motifs.",
    tagline: "Artisan Craftsmanship",
  },
  {
    id: "pillar-showroom",
    icon: "🤝",
    title: "Personal Showroom Assistance",
    description: "Dedicated consultation, sizing guidance, and styling workflows.",
    tagline: "Expert Stylists",
  },
  {
    id: "pillar-occasion",
    icon: "🌟",
    title: "Crafted for Every Occasion",
    description: "Celebration heirlooms and everyday luxury fine jewellery designs.",
    tagline: "Daily to Bridal",
  },
];

export const POPULAR_CATEGORIES: PopularCategory[] = [
  {
    id: "rings",
    title: "Rings",
    subtitle: "Solitaires & Bands",
    href: "/catalogue?category=rings",
    iconType: "ring",
    imageSrc: "/jawedjeweller/assets/products/cat-rings.webp",
  },
  {
    id: "earrings",
    title: "Earrings",
    subtitle: "Studs, Drops & Jhumkas",
    href: "/catalogue?category=earrings",
    iconType: "earring",
    imageSrc: "/jawedjeweller/assets/products/cat-earrings.webp",
  },
  {
    id: "necklaces",
    title: "Necklaces",
    subtitle: "Chokers & Chains",
    href: "/catalogue?category=necklaces",
    iconType: "necklace",
    imageSrc: "/jawedjeweller/assets/products/cat-necklaces.webp",
  },
  {
    id: "bracelets",
    title: "Bracelets",
    subtitle: "Tennis & Cuffs",
    href: "/catalogue?category=bracelets",
    iconType: "bracelet",
    imageSrc: "/jawedjeweller/assets/products/cat-bracelets.webp",
  },
  {
    id: "bangles",
    title: "Bangles",
    subtitle: "Heritage Kadas",
    href: "/catalogue?category=bangles",
    iconType: "bangle",
    imageSrc: "/jawedjeweller/assets/products/cat-bangles.webp",
  },
  {
    id: "solitaires",
    title: "Solitaires",
    subtitle: "Certified Cuts",
    href: "/catalogue?category=solitaires",
    iconType: "solitaire",
    imageSrc: "/jawedjeweller/assets/products/cat-solitaires.webp",
  },
  {
    id: "mens",
    title: "Men's Jewellery",
    subtitle: "Kadas & Rings",
    href: "/catalogue?category=mens",
    iconType: "mens",
    imageSrc: "/jawedjeweller/assets/products/cat-mens.webp",
  },
  {
    id: "bridal",
    title: "Bridal Sets",
    subtitle: "Grand Wedding Suites",
    href: "/catalogue?category=bridal",
    iconType: "bridal",
    imageSrc: "/jawedjeweller/assets/products/cat-bridal.webp",
  },
];

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    id: "col-noor",
    name: "Noor Everyday Diamonds",
    tagline: "Subtle Radiance for Daily Grace",
    description:
      "Lightweight, brilliant-cut diamonds handset in luminous 18KT yellow, white, and rose gold. Tailored for modern workdays and effortless evening sparkle.",
    itemCountText: "12 Curated Designs",
    purityBadge: "18KT Gold • SI/VVS Diamonds",
    href: "/poc/product",
    ctaText: "Explore Noor Band POC →",
    imageSrc: "/jawedjeweller/assets/products/col-noor.webp",
    imageAlt: "Noor 18KT yellow gold diamond eternity band studio preview",
    palette: {
      bg: "bg-emerald-950/90",
      border: "border-emerald-700/40",
      accent: "text-emerald-300",
    },
    motif: "celestial",
  },
  {
    id: "col-rani",
    name: "Rani Sahiba Bridal",
    tagline: "Royal Heritage & Imperial Splendour",
    description:
      "Opulent bridal suites showcasing uncut Polki diamonds, hand-enamelled meenakari revivals, and cascading South Sea pearls celebrating eternal unions.",
    itemCountText: "8 Grand Suites",
    purityBadge: "22KT Heritage Gold • Uncut Polki",
    href: "/catalogue?category=necklaces&collection=rani-sahiba",
    ctaText: "View Bridal Showcase →",
    imageSrc: "/jawedjeweller/assets/products/col-rani.webp",
    imageAlt: "Rani Sahiba 22KT gold bridal Polki choker with emerald drops",
    palette: {
      bg: "bg-amber-950/90",
      border: "border-amber-700/40",
      accent: "text-amber-300",
    },
    motif: "royal",
  },
  {
    id: "col-virasat",
    name: "Virasat Temple Gold",
    tagline: "Sacred Iconography & Heirloom Artistry",
    description:
      "Handcrafted 22KT gold jewels featuring antique nakashi carving, auspicious motifs, and matte temple finishes designed to be cherished across generations.",
    itemCountText: "14 Heirloom Pieces",
    purityBadge: "22KT Pure Gold • Nakashi Finish",
    href: "/catalogue?category=rings&collection=virasat",
    ctaText: "Discover Virasat →",
    imageSrc: "/jawedjeweller/assets/products/col-virasat.webp",
    imageAlt: "Virasat 22KT antique carved temple gold kada bangle",
    palette: {
      bg: "bg-stone-900/90",
      border: "border-amber-600/30",
      accent: "text-amber-200",
    },
    motif: "temple",
  },
  {
    id: "col-falak",
    name: "Falak Modern Geometry",
    tagline: "Contemporary Lines & Flowing Pavé",
    description:
      "Architectural jewellery expressing contemporary kinetic rhythms through flowing diamond ribbons and structural platinum-gold fusions.",
    itemCountText: "10 Modern Concepts",
    purityBadge: "18KT Gold & Platinum • Pavé Cuts",
    href: "/catalogue?category=bracelets&collection=falak",
    ctaText: "Explore Falak →",
    imageSrc: "/jawedjeweller/assets/products/col-falak.webp",
    imageAlt: "Falak modern 18KT white gold diamond tennis bracelet",
    palette: {
      bg: "bg-slate-950/90",
      border: "border-slate-700/40",
      accent: "text-slate-300",
    },
    motif: "lotus",
  },
];

export function createFeaturedProductFromCatalogue(config: {
  id: string;
  catalogueProductId: string;
  badge?: string;
}): FeaturedProduct {
  const canonical = SYNTHETIC_CATALOGUE_PRODUCTS.find(
    (product) => product.id === config.catalogueProductId,
  );
  if (!canonical) {
    return {
      id: config.id,
      catalogueProductId: config.catalogueProductId,
      sku: "",
      name: "Unavailable Featured Creation",
      subtitle: "Canonical catalogue record missing or invalid.",
      category: "",
      metalPurity: "",
      grossWeight: "",
      mrp: 0,
      demonstrationPrice: 0,
      href: "#",
      isPocProduct: false,
    };
  }

  const categoryLabel =
    canonical.category.charAt(0).toUpperCase() + canonical.category.slice(1);
  const stoneSummary =
    canonical.diamondSpec ??
    (canonical.gemstone && canonical.gemstone !== "None"
      ? canonical.gemstone
      : undefined);

  return {
    id: config.id,
    catalogueProductId: canonical.id,
    sku: canonical.sku,
    name: canonical.title,
    subtitle: canonical.description,
    category: categoryLabel,
    metalPurity: `${canonical.purity} ${canonical.metal}`,
    grossWeight: `${canonical.weightGrams.toFixed(1)}g`,
    diamondWeight: stoneSummary,
    mrp: canonical.retailPrice,
    demonstrationPrice: canonical.price,
    discountPercentage: canonical.discountPercentage,
    badge: config.badge ?? canonical.badge,
    href: `/product/${canonical.slug}`,
    isPocProduct: false,
  };
}

export const FEATURED_PRODUCTS_LATEST: FeaturedProduct[] = [
  createFeaturedProductFromCatalogue({
    id: "prod-noor-band",
    catalogueProductId: "prod-r01",
    badge: "Bestseller",
  }),
  createFeaturedProductFromCatalogue({
    id: "prod-gulmohar-earrings",
    catalogueProductId: "prod-e03",
    badge: "New Creation",
  }),
  createFeaturedProductFromCatalogue({
    id: "prod-mayur-choker",
    catalogueProductId: "prod-n01",
    badge: "Artisan Pick",
  }),
  createFeaturedProductFromCatalogue({
    id: "prod-roop-bracelet",
    catalogueProductId: "prod-b01",
    badge: "Bestseller Concept",
  }),
];

export const FEATURED_PRODUCTS_BESTSELLERS: FeaturedProduct[] = [
  createFeaturedProductFromCatalogue({
    id: "prod-aarya-solitaire",
    catalogueProductId: "prod-s01",
    badge: "Timeless Classic",
  }),
  createFeaturedProductFromCatalogue({
    id: "prod-chandrakor-jhumka",
    catalogueProductId: "prod-e06",
    badge: "Festive Favourite",
  }),
  createFeaturedProductFromCatalogue({
    id: "prod-sultana-rani-haar",
    catalogueProductId: "prod-n05",
    badge: "Bridal Masterpiece",
  }),
  createFeaturedProductFromCatalogue({
    id: "prod-kada-heritage",
    catalogueProductId: "prod-bg01",
    badge: "Heritage Kada",
  }),
];

export const SHOWROOM_SERVICES: ShowroomService[] = [
  {
    id: "service-appointment",
    icon: "🏛️",
    title: "Showroom Appointment",
    subtitle: "Private Boutique Suite Consultation",
    description:
      "Schedule a dedicated one-on-one session with our senior master jeweller at our Mumbai, New Delhi, or Bengaluru showrooms for bespoke bridal consultations.",
    perks: ["Dedicated Private Suite", "Bespoke Ring Sizing", "Gemologist Consultation"],
    ctaLabel: "Simulate Showroom Booking",
    dialogTitle: "Simulated Showroom Appointment",
    dialogDescription:
      "In this demonstration platform, live showroom scheduling is simulated locally across our fictional Mumbai, New Delhi, and Bengaluru branches. No live booking or external CRM system is connected.",
  },
  {
    id: "service-video",
    icon: "📹",
    title: "Virtual Video Consultation",
    subtitle: "Live Diamond & Jewellery Preview",
    description:
      "Examine jewellery brilliance up-close from the comfort of your home. Our showroom consultants provide guided HD previews of cut, fire, and proportions.",
    perks: ["1080p High-Resolution Feed", "Detailed Diamond Inspection", "No Commitment Required"],
    ctaLabel: "Simulate Video Consultation",
    dialogTitle: "Simulated Video Consultation",
    dialogDescription:
      "Interactive video call consultation is a simulated omnichannel demonstration workflow. Zero external video, WhatsApp, or telephony APIs are active.",
  },
  {
    id: "service-spa",
    icon: "✨",
    title: "Showroom Jewellery Spa",
    subtitle: "Care, Polish & Ultrasonic Cleaning",
    description:
      "Maintain the pristine radiance of your heirloom jewellery. Every Jawed Jewellers boutique provides complimentary prong inspection and ultrasonic care.",
    perks: ["Complimentary Ultrasonic Bath", "Prong & Setting Safety Check", "Steam Finish & Polish"],
    ctaLabel: "Simulate Spa Service",
    dialogTitle: "Simulated Jewellery Care Service",
    dialogDescription:
      "Showroom jewellery care services reflect standard luxury boutique workflows. Simulated demonstration only; no commercial services are rendered.",
  },
];

export const CUSTOMER_TESTIMONIALS: CustomerTestimonial[] = [
  {
    id: "test-01",
    clientInitials: "AM",
    clientName: "Aarav & Meera K.",
    location: "Mumbai",
    rating: 5,
    quote:
      "Exploring the Noor Diamond Band demonstration allowed us to clearly understand dynamic gold purity calculations before visiting a physical boutique. The transparent cost breakdown is refreshing.",
    favouritePiece: "Noor Diamond Eternity Band",
    pieceHref: "/poc/product",
    purity: "18KT Yellow Gold",
  },
  {
    id: "test-02",
    clientInitials: "PS",
    clientName: "Priya S.",
    location: "New Delhi",
    rating: 5,
    quote:
      "The itemized pricing transparency demonstration proves that luxury jewellery e-commerce can be honest. The visual contrast and typography feel exceptionally regal.",
    favouritePiece: "Iris Emerald Drop Earrings",
    pieceHref: "/catalogue?category=earrings",
    purity: "18KT Gold & Zambian Emeralds",
  },
  {
    id: "test-03",
    clientInitials: "RM",
    clientName: "Rajesh & Sunita M.",
    location: "Bengaluru",
    rating: 5,
    quote:
      "A beautifully architected digital showroom concept. The responsive layout across mobile and desktop makes evaluating heritage wedding concepts a delightful experience.",
    favouritePiece: "Rani Sahiba Heritage Polki Choker",
    pieceHref: "/catalogue?category=necklaces",
    purity: "22KT Heritage Gold",
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "art-gold-purity",
    title: "Gold Purity Demystified: 14KT, 18KT & 22KT",
    category: "Metals & Alloys Guide",
    readTime: "4 min read",
    summary:
      "Understand the metallurgical differences between 14KT, 18KT, and 22KT gold alloys, balancing daily durability with heirloom intrinsic value.",
    keyTakeaway: "18KT gold offers the ideal equilibrium of 75% pure gold richness and structural durability for diamond settings.",
    href: "/catalogue?purity=18%20KT",
  },
  {
    id: "art-diamond-4cs",
    title: "The Diamond 4Cs: Cut, Clarity, Colour & Carat",
    category: "Gemology Guide",
    readTime: "5 min read",
    summary:
      "A comprehensive walkthrough of the four fundamental pillars determining natural diamond fire, scintillation, and transparent pricing.",
    keyTakeaway: "Cut precision has the single greatest impact on light performance and visual brilliance.",
    href: "/catalogue?gemstone=Diamond",
  },
  {
    id: "art-bridal-styling",
    title: "Bridal Jewellery Styling for Auspicious Traditions",
    category: "Bridal Editorial",
    readTime: "6 min read",
    summary:
      "Harmonizing heritage Polki chokers, multi-tier rani haars, and delicate floral earrings for timeless North and South Indian wedding ensembles.",
    keyTakeaway: "Layering chokers with a longer rani haar creates royal visual depth without overwhelming the bridal neckline.",
    href: "/catalogue?occasion=Bridal%20%26%20Wedding",
  },
];

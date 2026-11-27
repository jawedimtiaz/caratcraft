export interface NavItem {
  label: string;
  href: string;
  isPocDemo?: boolean;
}

export interface NavColumn {
  title: string;
  items: NavItem[];
}

export interface FeaturedCard {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  href: string;
  badge?: string;
}

export interface CategoryNavData {
  id: string;
  label: string;
  href: string;
  columns: NavColumn[];
  featured?: FeaturedCard;
}

export const STOREFRONT_NAVIGATION: CategoryNavData[] = [
  {
    id: "new-arrivals",
    label: "New Arrivals",
    href: "/catalogue?sort=latest",
    columns: [
      {
        title: "Latest Highlights",
        items: [
          { label: "Royal Noor Solitaires", href: "/poc/product", isPocDemo: true },
          { label: "Modern Bridal Edit", href: "/?category=new-arrivals&curation=bridal" },
          { label: "Everyday Eternity Bands", href: "/?category=new-arrivals&curation=eternity" },
          { label: "Contemporary Floral Motifs", href: "/?category=new-arrivals&curation=floral" },
        ],
      },
      {
        title: "Curated by Metal",
        items: [
          { label: "18KT Heritage Gold", href: "/?category=new-arrivals&metal=18kt-gold" },
          { label: "Rose Gold Accents", href: "/?category=new-arrivals&metal=rose-gold" },
          { label: "Lustrous Platinum", href: "/?category=new-arrivals&metal=platinum" },
          { label: "Dual Tone Creations", href: "/?category=new-arrivals&metal=dual-tone" },
        ],
      },
      {
        title: "Showcase Collections",
        items: [
          { label: "Noor Fine Jewellery", href: "/poc/product", isPocDemo: true },
          { label: "Virasat Kundan Concepts", href: "/?category=new-arrivals&collection=virasat" },
          { label: "Rani Sahiba Bridal Concepts", href: "/?category=new-arrivals&collection=rani-sahiba" },
        ],
      },
    ],
    featured: {
      badge: "Showcase Concept",
      title: "The Noor Collection",
      subtitle: "Handcrafted 18KT Diamond Bands",
      description: "Explore our signature interactive diamond band demonstration with dynamic pricing and metal purity selection.",
      ctaText: "Explore Noor Variant POC",
      href: "/poc/product",
    },
  },
  {
    id: "rings",
    label: "Rings",
    href: "/catalogue?category=rings",
    columns: [
      {
        title: "By Style",
        items: [
          { label: "Noor Diamond Band", href: "/poc/product", isPocDemo: true },
          { label: "Solitaire Rings", href: "/?category=rings&style=solitaire" },
          { label: "Halo & Cluster Rings", href: "/?category=rings&style=halo" },
          { label: "Eternity Bands", href: "/?category=rings&style=eternity" },
          { label: "Classic Cocktail Rings", href: "/?category=rings&style=cocktail" },
        ],
      },
      {
        title: "By Metal & Karat",
        items: [
          { label: "14KT Yellow Gold", href: "/?category=rings&metal=14kt-yellow" },
          { label: "18KT Yellow Gold", href: "/?category=rings&metal=18kt-yellow" },
          { label: "18KT Rose Gold", href: "/?category=rings&metal=18kt-rose" },
          { label: "Pure Platinum 950", href: "/?category=rings&metal=platinum" },
        ],
      },
      {
        title: "By Occasion",
        items: [
          { label: "Engagement & Proposal", href: "/?category=rings&occasion=engagement" },
          { label: "Wedding & Anniversary", href: "/?category=rings&occasion=wedding" },
          { label: "Daily Elegance", href: "/?category=rings&occasion=daily" },
          { label: "Celebration Gifts", href: "/?category=rings&occasion=gifting" },
        ],
      },
    ],
    featured: {
      badge: "Interactive POC",
      title: "Noor Diamond Band",
      subtitle: "SKU: JJ-RNG-042",
      description: "Experience dynamic live pricing recalculation across 14KT/18KT yellow and rose gold variants.",
      ctaText: "Explore Variant Pricing",
      href: "/poc/product",
    },
  },
  {
    id: "earrings",
    label: "Earrings",
    href: "/catalogue?category=earrings",
    columns: [
      {
        title: "By Style",
        items: [
          { label: "Diamond Studs", href: "/?category=earrings&style=studs" },
          { label: "Classic Gold Hoops", href: "/?category=earrings&style=hoops" },
          { label: "Drop & Dangle Earrings", href: "/?category=earrings&style=drops" },
          { label: "Traditional Jhumkas", href: "/?category=earrings&style=jhumkas" },
          { label: "Modern Ear Cuffs", href: "/?category=earrings&style=cuffs" },
        ],
      },
      {
        title: "By Metal",
        items: [
          { label: "18KT Yellow Gold", href: "/?category=earrings&metal=18kt-yellow" },
          { label: "18KT Rose Gold", href: "/?category=earrings&metal=18kt-rose" },
          { label: "White Gold & Platinum", href: "/?category=earrings&metal=white-gold" },
        ],
      },
      {
        title: "Occasion",
        items: [
          { label: "Daily Office Wear", href: "/?category=earrings&occasion=workwear" },
          { label: "Evening Gala", href: "/?category=earrings&occasion=evening" },
          { label: "Bridal Trouseau", href: "/?category=earrings&occasion=bridal" },
        ],
      },
    ],
    featured: {
      badge: "Curated Motif",
      title: "Gul Drop Earrings",
      subtitle: "Flora-Inspired Brilliance",
      description: "Delicate petals of 18KT gold capturing natural light with timeless elegance.",
      ctaText: "Explore Earring Concepts",
      href: "/?category=earrings",
    },
  },
  {
    id: "necklaces",
    label: "Necklaces",
    href: "/catalogue?category=necklaces",
    columns: [
      {
        title: "By Type",
        items: [
          { label: "Solitaire Pendants", href: "/?category=necklaces&type=pendants" },
          { label: "Diamond Chokers", href: "/?category=necklaces&type=chokers" },
          { label: "Layered Chains", href: "/?category=necklaces&type=chains" },
          { label: "Heritage Collar Sets", href: "/?category=necklaces&type=collars" },
        ],
      },
      {
        title: "By Metal & Karat",
        items: [
          { label: "22KT Traditional Gold", href: "/?category=necklaces&metal=22kt-gold" },
          { label: "18KT Modern Diamonds", href: "/?category=necklaces&metal=18kt-diamond" },
          { label: "Platinum & Solitaire", href: "/?category=necklaces&metal=platinum" },
        ],
      },
      {
        title: "Collections",
        items: [
          { label: "Rani Sahiba Bridal", href: "/?category=necklaces&collection=bridal" },
          { label: "Virasat Royal Kundan", href: "/?category=necklaces&collection=kundan" },
          { label: "Contemporary Geometrics", href: "/?category=necklaces&collection=geometric" },
        ],
      },
    ],
    featured: {
      badge: "Bridal Concept",
      title: "Rani Sahiba Choker",
      subtitle: "Royal Heritage Craftsmanship",
      description: "Showcase neckpiece featuring intricate gold wirework and luminous stones.",
      ctaText: "View Necklace Concepts",
      href: "/?category=necklaces",
    },
  },
  {
    id: "bracelets",
    label: "Bracelets",
    href: "/catalogue?category=bracelets",
    columns: [
      {
        title: "By Style",
        items: [
          { label: "Diamond Tennis Bracelets", href: "/?category=bracelets&style=tennis" },
          { label: "Flexible Chain Bracelets", href: "/?category=bracelets&style=chain" },
          { label: "Charm & Motif Bracelets", href: "/?category=bracelets&style=charm" },
          { label: "Cuff Bracelets", href: "/?category=bracelets&style=cuff" },
        ],
      },
      {
        title: "By Metal",
        items: [
          { label: "18KT Yellow Gold", href: "/?category=bracelets&metal=18kt-yellow" },
          { label: "18KT Rose Gold", href: "/?category=bracelets&metal=18kt-rose" },
          { label: "Platinum Accents", href: "/?category=bracelets&metal=platinum" },
        ],
      },
      {
        title: "Wearability",
        items: [
          { label: "Everyday Stacking", href: "/?category=bracelets&wear=stacking" },
          { label: "Evening Statement", href: "/?category=bracelets&wear=statement" },
          { label: "Gift Editions", href: "/?category=bracelets&wear=gifts" },
        ],
      },
    ],
    featured: {
      badge: "Tennis Classic",
      title: "Noor Line Bracelet",
      subtitle: "Continuous Diamond Stream",
      description: "A continuous ribbon of hand-set stones engineered with a double-safety luxury clasp.",
      ctaText: "Discover Bracelets",
      href: "/?category=bracelets",
    },
  },
  {
    id: "bangles",
    label: "Bangles",
    href: "/catalogue?category=bangles",
    columns: [
      {
        title: "By Type",
        items: [
          { label: "Single Statement Kada", href: "/?category=bangles&type=kada" },
          { label: "Matching Pair Bangles", href: "/?category=bangles&type=pairs" },
          { label: "Everyday Slim Bangles", href: "/?category=bangles&type=slim" },
          { label: "Diamond Encrusted Bangles", href: "/?category=bangles&type=diamond" },
        ],
      },
      {
        title: "By Metal",
        items: [
          { label: "22KT Heritage Gold", href: "/?category=bangles&metal=22kt" },
          { label: "18KT Diamond Set", href: "/?category=bangles&metal=18kt" },
          { label: "Two-Tone Gold & Rhodium", href: "/?category=bangles&metal=two-tone" },
        ],
      },
      {
        title: "Occasion",
        items: [
          { label: "Festive & Auspicious", href: "/?category=bangles&occasion=festive" },
          { label: "Bridal Chooda Sets", href: "/?category=bangles&occasion=bridal" },
          { label: "Daily Heritage", href: "/?category=bangles&occasion=daily" },
        ],
      },
    ],
    featured: {
      badge: "Heritage Kada",
      title: "Mayur Filigree Kada",
      subtitle: "Traditional Patna Metalwork",
      description: "Sculpted filigree bangles celebrating historic Indian jewellery architectural traditions.",
      ctaText: "Explore Bangles",
      href: "/?category=bangles",
    },
  },
  {
    id: "mens-jewellery",
    label: "Men's Jewellery",
    href: "/catalogue?category=rings",
    columns: [
      {
        title: "Categories",
        items: [
          { label: "Men's Diamond Rings", href: "/?category=mens-jewellery&type=rings" },
          { label: "Solid Gold Chains", href: "/?category=mens-jewellery&type=chains" },
          { label: "Men's Kada & Cuffs", href: "/?category=mens-jewellery&type=kadas" },
          { label: "Formal Cufflinks & Kurta Buttons", href: "/?category=mens-jewellery&type=cufflinks" },
        ],
      },
      {
        title: "By Metal",
        items: [
          { label: "18KT Yellow Gold", href: "/?category=mens-jewellery&metal=18kt-yellow" },
          { label: "Platinum 950", href: "/?category=mens-jewellery&metal=platinum" },
          { label: "Dual Finish Matte & Polish", href: "/?category=mens-jewellery&metal=dual-finish" },
        ],
      },
      {
        title: "Styling",
        items: [
          { label: "Executive Daily Wear", href: "/?category=mens-jewellery&style=executive" },
          { label: "Wedding Groom Edit", href: "/?category=mens-jewellery&style=groom" },
          { label: "Minimalist Modern", href: "/?category=mens-jewellery&style=minimal" },
        ],
      },
    ],
    featured: {
      badge: "Groom Edit",
      title: "Raja Signet Ring",
      subtitle: "Bold Architectural Form",
      description: "A commanding balance of heavy gold weight and subtle diamond accenting.",
      ctaText: "Explore Men's Edit",
      href: "/?category=mens-jewellery",
    },
  },
  {
    id: "collections",
    label: "Collections",
    href: "/catalogue",
    columns: [
      {
        title: "Signature Lines",
        items: [
          { label: "The Noor Solitaires", href: "/poc/product", isPocDemo: true },
          { label: "Rani Sahiba Bridal", href: "/?category=collections&line=bridal" },
          { label: "Virasat Polki & Kundan", href: "/?category=collections&line=virasat" },
          { label: "Aura Contemporary Daily", href: "/?category=collections&line=aura" },
        ],
      },
      {
        title: "Design Concepts",
        items: [
          { label: "Flora & Nature Motifs", href: "/?category=collections&concept=flora" },
          { label: "Geometric Art Deco", href: "/?category=collections&concept=art-deco" },
          { label: "Celestial Constellations", href: "/?category=collections&concept=celestial" },
          { label: "Heritage Temple Inspirations", href: "/?category=collections&concept=temple" },
        ],
      },
      {
        title: "Showroom Experience",
        items: [
          { label: "Consultation Booking Flow", href: "/design-system#modals" },
          { label: "Interactive Design System", href: "/design-system" },
          { label: "Business Hub Operations", href: "/business-hub" },
        ],
      },
    ],
    featured: {
      badge: "Design System",
      title: "Tokens & Core UI",
      subtitle: "Phase 5 Verified Library",
      description: "Inspect the underlying luxury design tokens, typography scales, and accessible overlay components.",
      ctaText: "View Design System",
      href: "/design-system",
    },
  },
];

export const DEMO_SEARCH_SUGGESTIONS = [
  "Noor Diamond Band",
  "18KT Solitaire Ring",
  "Rani Sahiba Bridal",
  "Diamond Tennis Bracelet",
  "Gold Jhumkas",
  "Men's Platinum Kada",
];

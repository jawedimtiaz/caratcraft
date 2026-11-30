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
  imageSrc?: string;
  imageAlt?: string;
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
          { label: "Modern Bridal Edit", href: "/catalogue?occasion=Bridal%20%26%20Wedding&sort=latest" },
          { label: "Everyday Eternity Bands", href: "/catalogue?category=rings&style=Eternity" },
          { label: "Contemporary Floral Motifs", href: "/catalogue?collection=Iris&sort=latest" },
        ],
      },
      {
        title: "Curated by Metal",
        items: [
          { label: "18KT Heritage Gold", href: "/catalogue?purity=18%20KT&sort=latest" },
          { label: "Rose Gold Accents", href: "/catalogue?metal=Rose%20Gold&sort=latest" },
          { label: "Lustrous Platinum", href: "/catalogue?metal=Platinum&sort=latest" },
          { label: "White Gold Creations", href: "/catalogue?metal=White%20Gold&sort=latest" },
        ],
      },
      {
        title: "Showcase Collections",
        items: [
          { label: "Noor Fine Jewellery", href: "/poc/product", isPocDemo: true },
          { label: "Virasat Kundan Concepts", href: "/catalogue?collection=virasat" },
          { label: "Rani Sahiba Bridal Concepts", href: "/catalogue?collection=rani-sahiba" },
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
      imageSrc: "/jawedjeweller/assets/products/prod-r01.webp",
      imageAlt: "The Noor Collection 18KT yellow gold diamond eternity band",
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
          { label: "Solitaire Rings", href: "/catalogue?category=rings&style=Solitaire" },
          { label: "Halo & Cluster Rings", href: "/catalogue?category=rings&style=Halo" },
          { label: "Eternity Bands", href: "/catalogue?category=rings&style=Eternity" },
          { label: "Classic Cocktail Rings", href: "/catalogue?category=rings&style=Cocktail" },
        ],
      },
      {
        title: "By Metal & Karat",
        items: [
          { label: "14KT Yellow Gold", href: "/catalogue?category=rings&metal=Yellow%20Gold&purity=14%20KT" },
          { label: "18KT Yellow Gold", href: "/catalogue?category=rings&metal=Yellow%20Gold&purity=18%20KT" },
          { label: "18KT Rose Gold", href: "/catalogue?category=rings&metal=Rose%20Gold&purity=18%20KT" },
          { label: "Pure Platinum 950", href: "/catalogue?category=rings&metal=Platinum" },
        ],
      },
      {
        title: "By Occasion",
        items: [
          { label: "Engagement & Proposal", href: "/catalogue?category=solitaires" },
          { label: "Wedding & Anniversary", href: "/catalogue?category=rings&occasion=Bridal%20%26%20Wedding" },
          { label: "Daily Elegance", href: "/catalogue?category=rings&occasion=Daily%20Wear" },
          { label: "Celebration Gifts", href: "/catalogue?category=rings&occasion=Party%20%26%20Evening" },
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
      imageSrc: "/jawedjeweller/assets/products/prod-r01.webp",
      imageAlt: "Noor Diamond Eternity Band",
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
          { label: "Diamond Studs", href: "/catalogue?category=earrings&q=Stud" },
          { label: "Classic Gold Hoops", href: "/catalogue?category=earrings&q=Hoop" },
          { label: "Drop & Dangle Earrings", href: "/catalogue?category=earrings&q=Drop" },
          { label: "Traditional Jhumkas", href: "/catalogue?category=earrings&q=Jhumka" },
          { label: "Modern Ear Climbers", href: "/catalogue?category=earrings&q=Climber" },
        ],
      },
      {
        title: "By Metal",
        items: [
          { label: "18KT Yellow Gold", href: "/catalogue?category=earrings&metal=Yellow%20Gold&purity=18%20KT" },
          { label: "18KT Rose Gold", href: "/catalogue?category=earrings&metal=Rose%20Gold" },
          { label: "White Gold & Platinum", href: "/catalogue?category=earrings&metal=White%20Gold" },
        ],
      },
      {
        title: "Occasion",
        items: [
          { label: "Daily Office Wear", href: "/catalogue?category=earrings&occasion=Office%20Wear" },
          { label: "Evening Gala", href: "/catalogue?category=earrings&occasion=Party%20%26%20Evening" },
          { label: "Bridal Trousseau", href: "/catalogue?category=earrings&occasion=Bridal%20%26%20Wedding" },
        ],
      },
    ],
    featured: {
      badge: "Curated Motif",
      title: "Iris Emerald Drop Earrings",
      subtitle: "Flora-Inspired Brilliance",
      description: "Delicate petals of 18KT gold capturing natural light with timeless elegance.",
      ctaText: "Explore Earring Collection",
      href: "/catalogue?category=earrings",
      imageSrc: "/jawedjeweller/assets/products/prod-e03.webp",
      imageAlt: "Iris Emerald Drop Earrings",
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
          { label: "Solitaire Pendants", href: "/catalogue?category=necklaces&q=Pendant" },
          { label: "Diamond & Polki Chokers", href: "/catalogue?category=necklaces&q=Choker" },
          { label: "Layered Chains", href: "/catalogue?category=necklaces&q=Chain" },
          { label: "Heritage Collar Sets", href: "/catalogue?category=necklaces&q=Collar" },
        ],
      },
      {
        title: "By Metal & Karat",
        items: [
          { label: "22KT Traditional Gold", href: "/catalogue?category=necklaces&purity=22%20KT" },
          { label: "18KT Modern Diamonds", href: "/catalogue?category=necklaces&purity=18%20KT" },
          { label: "Platinum & Solitaire", href: "/catalogue?category=necklaces&metal=Platinum" },
        ],
      },
      {
        title: "Collections",
        items: [
          { label: "Rani Sahiba Bridal", href: "/catalogue?category=necklaces&collection=rani-sahiba" },
          { label: "Virasat Royal Heritage", href: "/catalogue?category=necklaces&collection=virasat" },
          { label: "Falak Contemporary", href: "/catalogue?category=necklaces&collection=falak" },
        ],
      },
    ],
    featured: {
      badge: "Bridal Concept",
      title: "Rani Sahiba Polki Choker",
      subtitle: "Royal Heritage Craftsmanship",
      description: "Showcase neckpiece featuring intricate gold wirework and luminous stones.",
      ctaText: "View Necklace Collection",
      href: "/catalogue?category=necklaces",
      imageSrc: "/jawedjeweller/assets/products/prod-n01.webp",
      imageAlt: "Rani Sahiba Polki Choker",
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
          { label: "Diamond Tennis Bracelets", href: "/catalogue?category=bracelets&q=Tennis" },
          { label: "Flexible Link Bracelets", href: "/catalogue?category=bracelets&q=Link" },
          { label: "Kada & Heritage Bracelets", href: "/catalogue?category=bracelets&q=Kada" },
          { label: "Cuff Bracelets", href: "/catalogue?category=bracelets&q=Cuff" },
        ],
      },
      {
        title: "By Metal",
        items: [
          { label: "18KT Yellow Gold", href: "/catalogue?category=bracelets&metal=Yellow%20Gold" },
          { label: "18KT Rose Gold", href: "/catalogue?category=bracelets&metal=Rose%20Gold" },
          { label: "White Gold & Platinum", href: "/catalogue?category=bracelets&metal=White%20Gold" },
        ],
      },
      {
        title: "Wearability",
        items: [
          { label: "Everyday Stacking", href: "/catalogue?category=bracelets&occasion=Daily%20Wear" },
          { label: "Evening Statement", href: "/catalogue?category=bracelets&occasion=Party%20%26%20Evening" },
          { label: "Ready to Ship", href: "/catalogue?category=bracelets&rts=true" },
        ],
      },
    ],
    featured: {
      badge: "Tennis Classic",
      title: "Noor Diamond Tennis Bracelet",
      subtitle: "Continuous Diamond Stream",
      description: "A continuous ribbon of hand-set stones engineered with a double-safety luxury clasp.",
      ctaText: "Discover Bracelets",
      href: "/catalogue?category=bracelets",
      imageSrc: "/jawedjeweller/assets/products/prod-b01.webp",
      imageAlt: "Noor Diamond Tennis Bracelet",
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
          { label: "Antique Gold Bangles", href: "/catalogue?category=bangles&collection=virasat" },
          { label: "Stackable Diamond Bangles", href: "/catalogue?category=bangles&gemstone=Diamond" },
          { label: "Contemporary Rose Gold", href: "/catalogue?category=bangles&metal=Rose%20Gold" },
          { label: "Everyday Plain Gold", href: "/catalogue?category=bangles&occasion=Daily%20Wear" },
        ],
      },
      {
        title: "By Metal",
        items: [
          { label: "22KT Heritage Gold", href: "/catalogue?category=bangles&purity=22%20KT" },
          { label: "18KT Diamond Set", href: "/catalogue?category=bangles&purity=18%20KT" },
          { label: "Rose Gold Finish", href: "/catalogue?category=bangles&metal=Rose%20Gold" },
        ],
      },
      {
        title: "Occasion",
        items: [
          { label: "Bridal & Wedding", href: "/catalogue?category=bangles&occasion=Bridal%20%26%20Wedding" },
          { label: "Party & Festive", href: "/catalogue?category=bangles&occasion=Party%20%26%20Evening" },
          { label: "Daily Heritage", href: "/catalogue?category=bangles&occasion=Daily%20Wear" },
        ],
      },
    ],
    featured: {
      badge: "Heritage Kada",
      title: "Virasat Antique Gold Bangles",
      subtitle: "Traditional Indian Filigree Metalwork",
      description: "Sculpted filigree bangles celebrating historic Indian jewellery architectural traditions.",
      ctaText: "Explore Bangles",
      href: "/catalogue?category=bangles",
      imageSrc: "/jawedjeweller/assets/products/prod-bg01.webp",
      imageAlt: "Virasat Antique Gold Bangles",
    },
  },
  {
    id: "mens-jewellery",
    label: "Men's Jewellery",
    href: "/catalogue?category=mens",
    columns: [
      {
        title: "Categories",
        items: [
          { label: "Men's Platinum Pieces", href: "/catalogue?category=mens" },
          { label: "Gold & Diamond Bands", href: "/catalogue?category=rings&style=Band" },
          { label: "Heritage Kadas & Bangles", href: "/catalogue?category=bangles" },
          { label: "Contemporary Chains", href: "/catalogue?category=necklaces&q=Chain" },
        ],
      },
      {
        title: "By Metal",
        items: [
          { label: "18KT Yellow Gold", href: "/catalogue?metal=Yellow%20Gold&purity=18%20KT" },
          { label: "Platinum 950", href: "/catalogue?metal=Platinum" },
          { label: "White Gold Finish", href: "/catalogue?metal=White%20Gold" },
        ],
      },
      {
        title: "Styling",
        items: [
          { label: "Executive Daily Wear", href: "/catalogue?occasion=Office%20Wear" },
          { label: "Wedding Groom Edit", href: "/catalogue?occasion=Bridal%20%26%20Wedding" },
          { label: "Minimalist Modern", href: "/catalogue?collection=falak" },
        ],
      },
    ],
    featured: {
      badge: "Groom Edit",
      title: "Platinum & Gold Bands",
      subtitle: "Bold Architectural Form",
      description: "A commanding balance of solid precious metal weight and subtle diamond accenting.",
      ctaText: "Explore Men's Edit",
      href: "/catalogue?category=mens",
      imageSrc: "/jawedjeweller/assets/products/cat-mens.webp",
      imageAlt: "Men's Platinum and Gold Band",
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
          { label: "Rani Sahiba Bridal", href: "/catalogue?collection=rani-sahiba" },
          { label: "Virasat Polki & Kundan", href: "/catalogue?collection=virasat" },
          { label: "Iris Contemporary Daily", href: "/catalogue?collection=iris" },
        ],
      },
      {
        title: "Design Concepts",
        items: [
          { label: "Noor Everyday Diamonds", href: "/catalogue?collection=noor" },
          { label: "Falak Modern Geometry", href: "/catalogue?collection=falak" },
          { label: "Certified Solitaires", href: "/catalogue?category=solitaires" },
          { label: "Ready-to-Ship Express", href: "/catalogue?rts=true" },
        ],
      },
      {
        title: "Showroom Experience",
        items: [
          { label: "Consultation Booking Flow", href: "/design-system#overlays" },
          { label: "Interactive Design System", href: "/design-system" },
          { label: "Business Hub Operations", href: "/business-hub" },
        ],
      },
    ],
    featured: {
      badge: "Design System",
      title: "Tokens & Core UI",
      subtitle: "Verified Component Library",
      description: "Inspect the underlying luxury design tokens, typography scales, and accessible overlay components.",
      ctaText: "View Design System",
      href: "/design-system",
    },
  },
];

export const DEMO_SEARCH_SUGGESTIONS = [
  "Noor Diamond Band",
  "Solitaire Ring",
  "Rani Sahiba",
  "Tennis Bracelet",
  "Jhumkas",
  "Platinum",
];

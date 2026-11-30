import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "app", "assets", "images", "products");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Flagship generated AI photo source paths
const FLAGSHIP_PHOTOS = {
  "prod-r01": path.join(ROOT, "src/assets/images/noor_diamond_band_1796014985962.jpg"),
  "prod-s01": path.join(ROOT, "src/assets/images/solitaire_engagement_ring_1796014988529.jpg"),
  "prod-n01": path.join(ROOT, "src/assets/images/rani_bridal_necklace_1796014988336.jpg"),
  "prod-bg01": path.join(ROOT, "src/assets/images/virasat_gold_kada_1796014990091.jpg"),
  "prod-b01": path.join(ROOT, "src/assets/images/diamond_tennis_bracelet_1796014989359.jpg"),
  "prod-e01": path.join(ROOT, "src/assets/images/starlight_drop_earrings_1796014990783.jpg"),
  "prod-e03": path.join(ROOT, "src/assets/images/starlight_drop_earrings_1796014990783.jpg"),
};

// Catalogue products catalog definition
const PRODUCTS = [
  { id: "prod-r01", title: "Noor Celestial Diamond Band", category: "rings", metal: "Yellow Gold", purity: "18 KT", stones: "Diamond", style: "eternity" },
  { id: "prod-r02", title: "Rani Sahiba Heritage Polki Ring", category: "rings", metal: "Yellow Gold", purity: "22 KT", stones: "Polki", style: "kundan" },
  { id: "prod-r03", title: "Virasat Classic Kundan Band", category: "rings", metal: "Yellow Gold", purity: "22 KT", stones: "Kundan", style: "temple" },
  { id: "prod-r04", title: "Falak Solitaire Open Ring", category: "rings", metal: "White Gold", purity: "18 KT", stones: "Diamond", style: "open" },
  { id: "prod-r05", title: "Iris Emerald Halo Cocktail Ring", category: "rings", metal: "Yellow Gold", purity: "18 KT", stones: "Emerald", style: "halo" },
  { id: "prod-r06", title: "Daily Grace Minimalist Gold Band", category: "rings", metal: "Yellow Gold", purity: "14 KT", stones: "Plain", style: "band" },
  { id: "prod-r07", title: "Starlight Three Stone Platinum Ring", category: "rings", metal: "White Gold", purity: "18 KT", stones: "Diamond", style: "trilogy" },
  { id: "prod-r08", title: "Whispering Leaf Rose Gold Ring", category: "rings", metal: "Rose Gold", purity: "14 KT", stones: "Diamond", style: "nature" },
  { id: "prod-r09", title: "Azure Sapphire Cocktail Ring", category: "rings", metal: "White Gold", purity: "18 KT", stones: "Sapphire", style: "cocktail" },
  { id: "prod-r10", title: "Florence Eternity Ruby Band", category: "rings", metal: "Yellow Gold", purity: "18 KT", stones: "Ruby", style: "eternity" },
  { id: "prod-r11", title: "Eternal Knot Solitaire Ring", category: "rings", metal: "Yellow Gold", purity: "18 KT", stones: "Diamond", style: "solitaire" },
  { id: "prod-r12", title: "Aura Pearl and Diamond Ring", category: "rings", metal: "Yellow Gold", purity: "18 KT", stones: "Pearl", style: "pearl" },
  { id: "prod-r13", title: "Geometric Radiance Cocktail Ring", category: "rings", metal: "Rose Gold", purity: "18 KT", stones: "Diamond", style: "geometric" },
  { id: "prod-r14", title: "Serenity Slender Diamond Band", category: "rings", metal: "White Gold", purity: "14 KT", stones: "Diamond", style: "pave" },
  { id: "prod-r15", title: "Royal Meenakari Cocktail Ring", category: "rings", metal: "Yellow Gold", purity: "22 KT", stones: "Polki", style: "meenakari" },
  { id: "prod-r16", title: "Twilight Crossover Diamond Ring", category: "rings", metal: "Rose Gold", purity: "18 KT", stones: "Diamond", style: "crossover" },

  { id: "prod-e01", title: "Noor Solitaire Stud Earrings", category: "earrings", metal: "White Gold", purity: "18 KT", stones: "Diamond", style: "studs" },
  { id: "prod-e02", title: "Rani Sahiba Regal Chandbalis", category: "earrings", metal: "Yellow Gold", purity: "22 KT", stones: "Polki", style: "chandbali" },
  { id: "prod-e03", title: "Iris Emerald Drop Earrings", category: "earrings", metal: "White Gold", purity: "18 KT", stones: "Emerald", style: "drops" },
  { id: "prod-e04", title: "Falak Geometric Hoop Earrings", category: "earrings", metal: "Yellow Gold", purity: "18 KT", stones: "Diamond", style: "hoops" },
  { id: "prod-e05", title: "Daily Gleam Gold Stud Earrings", category: "earrings", metal: "Yellow Gold", purity: "14 KT", stones: "Plain", style: "studs" },
  { id: "prod-e06", title: "Virasat Antique Jhumkas", category: "earrings", metal: "Yellow Gold", purity: "22 KT", stones: "Pearl", style: "jhumka" },
  { id: "prod-e07", title: "Sapphire Twinkle Drop Earrings", category: "earrings", metal: "White Gold", purity: "18 KT", stones: "Sapphire", style: "drops" },
  { id: "prod-e08", title: "Luminous Arc Rose Gold Climbers", category: "earrings", metal: "Rose Gold", purity: "14 KT", stones: "Diamond", style: "climber" },

  { id: "prod-n01", title: "Rani Sahiba Heritage Polki Choker", category: "necklaces", metal: "Yellow Gold", purity: "22 KT", stones: "Polki", style: "choker" },
  { id: "prod-n02", title: "Noor Solitaire Pendant Necklace", category: "necklaces", metal: "Yellow Gold", purity: "18 KT", stones: "Diamond", style: "pendant" },
  { id: "prod-n03", title: "Iris Emerald & Diamond Collar", category: "necklaces", metal: "White Gold", purity: "18 KT", stones: "Emerald", style: "collar" },
  { id: "prod-n04", title: "Falak Celestial Layered Chain", category: "necklaces", metal: "Yellow Gold", purity: "18 KT", stones: "Plain", style: "layered" },
  { id: "prod-n05", title: "Virasat Temple Gold Haram", category: "necklaces", metal: "Yellow Gold", purity: "22 KT", stones: "Kundan", style: "haram" },
  { id: "prod-n06", title: "Minimalist Bar Pendant Necklace", category: "necklaces", metal: "Rose Gold", purity: "14 KT", stones: "Diamond", style: "bar" },
  { id: "prod-n07", title: "Platinum Solitaire Chevron Necklace", category: "necklaces", metal: "White Gold", purity: "18 KT", stones: "Diamond", style: "chevron" },
  { id: "prod-n08", title: "South Sea Pearl String Necklace", category: "necklaces", metal: "Yellow Gold", purity: "18 KT", stones: "Pearl", style: "pearl-string" },

  { id: "prod-b01", title: "Noor Classic Diamond Tennis Bracelet", category: "bracelets", metal: "White Gold", purity: "18 KT", stones: "Diamond", style: "tennis" },
  { id: "prod-b02", title: "Falak Sleek Open Cuff Bracelet", category: "bracelets", metal: "Yellow Gold", purity: "18 KT", stones: "Diamond", style: "cuff" },
  { id: "prod-b03", title: "Rani Sahiba Polki Kada Bracelet", category: "bracelets", metal: "Yellow Gold", purity: "22 KT", stones: "Polki", style: "kada" },
  { id: "prod-b04", title: "Daily Charm Link Bracelet", category: "bracelets", metal: "Yellow Gold", purity: "14 KT", stones: "Plain", style: "charm" },
  { id: "prod-b05", title: "Iris Sapphire Accent Bracelet", category: "bracelets", metal: "White Gold", purity: "18 KT", stones: "Sapphire", style: "tennis" },

  { id: "prod-s01", title: "Empress Round Solitaire Ring", category: "solitaires", metal: "White Gold", purity: "18 KT", stones: "Diamond", style: "solitaire" },
  { id: "prod-s02", title: "Royal Cushion Halo Solitaire", category: "solitaires", metal: "White Gold", purity: "18 KT", stones: "Diamond", style: "halo" },
  { id: "prod-s03", title: "Aurora Oval Solitaire Ring", category: "solitaires", metal: "Rose Gold", purity: "18 KT", stones: "Diamond", style: "solitaire" },
  { id: "prod-s04", title: "Luminary Emerald Cut Solitaire", category: "solitaires", metal: "Yellow Gold", purity: "18 KT", stones: "Diamond", style: "solitaire" },

  { id: "prod-bg01", title: "Virasat Antique Gold Bangles Pair", category: "bangles", metal: "Yellow Gold", purity: "22 KT", stones: "Plain", style: "antique-kada" },
  { id: "prod-bg02", title: "Noor Stackable Diamond Bangle", category: "bangles", metal: "White Gold", purity: "18 KT", stones: "Diamond", style: "stackable" },
  { id: "prod-bg03", title: "Falak Contemporary Rose Gold Bangle", category: "bangles", metal: "Rose Gold", purity: "18 KT", stones: "Plain", style: "torque" },
  { id: "prod-bg04", title: "Daily Grace Plain Gold Bangle", category: "bangles", metal: "Yellow Gold", purity: "14 KT", stones: "Plain", style: "round-bangle" },
];

/**
 * Generates an ultra-detailed SVG scene for procedural studio rendering
 */
function generateRealisticJewellerySvg(product, angle = "pedestal") {
  const isYellow = product.metal.includes("Yellow");
  const isRose = product.metal.includes("Rose");
  const isWhite = product.metal.includes("White") || product.metal.includes("Platinum");
  const isAntique22 = product.purity === "22 KT";

  // Metal Palette
  let metalStart = "#FFDF73";
  let metalMid = "#D4AF37";
  let metalDeep = "#8A6208";
  let metalShadow = "#4A3200";

  if (isAntique22) {
    metalStart = "#FDE68A";
    metalMid = "#D97706";
    metalDeep = "#92400E";
    metalShadow = "#451A03";
  } else if (isRose) {
    metalStart = "#FFE4DE";
    metalMid = "#F43F5E";
    metalDeep = "#9F1239";
    metalShadow = "#4C0519";
  } else if (isWhite) {
    metalStart = "#FFFFFF";
    metalMid = "#E2E8F0";
    metalDeep = "#94A3B8";
    metalShadow = "#334155";
  }

  // Gemstone Palette
  let gemPrimary = "#FFFFFF";
  let gemSecondary = "#E0F2FE";
  let gemDeep = "#93C5FD";
  let gemFlare = "#FFFFFF";

  if (product.stones === "Emerald") {
    gemPrimary = "#34D399";
    gemSecondary = "#059669";
    gemDeep = "#064E3B";
    gemFlare = "#A7F3D0";
  } else if (product.stones === "Sapphire") {
    gemPrimary = "#60A5FA";
    gemSecondary = "#2563EB";
    gemDeep = "#1E3A8A";
    gemFlare = "#BFDBFE";
  } else if (product.stones === "Ruby") {
    gemPrimary = "#F87171";
    gemSecondary = "#DC2626";
    gemDeep = "#7F1D1D";
    gemFlare = "#FECACA";
  } else if (product.stones === "Pearl") {
    gemPrimary = "#FFFBEB";
    gemSecondary = "#FDE68A";
    gemDeep = "#D97706";
    gemFlare = "#FFFFFF";
  } else if (product.stones === "Polki" || product.stones === "Kundan") {
    gemPrimary = "#FEF3C7";
    gemSecondary = "#F59E0B";
    gemDeep = "#78350F";
    gemFlare = "#FFFBEB";
  }

  // Zoom / scale depending on angle
  let transform = "translate(400, 420)";
  if (angle === "macro") {
    transform = "translate(400, 400) scale(1.6)";
  } else if (angle === "angle") {
    transform = "translate(400, 430) rotate(-12)";
  } else if (angle === "model") {
    transform = "translate(400, 440) scale(0.9)";
  }

  // Category specific realistic elements
  let jewelleryElements = "";

  if (product.category === "rings" || product.category === "solitaires") {
    jewelleryElements = `
      <!-- Ring 3D Shank Back -->
      <ellipse cx="0" cy="-30" rx="130" ry="60" fill="none" stroke="url(#metalDarkGrad)" stroke-width="26" />
      <!-- Interior Hallmarks -->
      <text x="0" y="-30" font-family="sans-serif" font-size="10" font-weight="700" fill="${metalShadow}" text-anchor="middle" letter-spacing="3" opacity="0.8">JJ 750</text>
      <!-- Ring 3D Shank Front -->
      <path d="M-130,-30 C-130,80 130,80 130,-30" fill="none" stroke="url(#metalGrad)" stroke-width="28" stroke-linecap="round" />
      <path d="M-130,-30 C-130,80 130,80 130,-30" fill="none" stroke="url(#metalHighlight)" stroke-width="6" stroke-linecap="round" opacity="0.65" />
      
      <!-- Crown / Head & Stone -->
      <g transform="translate(0, -95)">
        <!-- Prongs Base -->
        <rect x="-35" y="15" width="70" height="25" rx="6" fill="url(#metalGrad)" />
        <ellipse cx="0" cy="25" rx="35" ry="12" fill="url(#metalHighlight)" opacity="0.7" />

        ${
          product.stones === "Plain"
            ? `<!-- Heavy gold signet plate -->
               <polygon points="-50,-10 50,-10 40,25 -40,25" fill="url(#metalGrad)" />
               <ellipse cx="0" cy="5" rx="30" ry="12" fill="url(#metalHighlight)" />`
            : product.style === "halo"
            ? `<!-- Halo of micro-diamonds -->
               <ellipse cx="0" cy="-5" rx="60" ry="50" fill="url(#metalDarkGrad)" />
               <ellipse cx="0" cy="-5" rx="55" ry="45" fill="url(#metalGrad)" />
               <!-- Micro pavé stones -->
               ${Array.from({ length: 16 })
                 .map((_, i) => {
                   const a = (i / 16) * 2 * Math.PI;
                   const x = Math.cos(a) * 46;
                   const y = Math.sin(a) * 36 - 5;
                   return `<circle cx="${x}" cy="${y}" r="6" fill="${gemPrimary}" stroke="#E2E8F0" stroke-width="1" />
                           <circle cx="${x - 1}" cy="${y - 1}" r="2" fill="#FFFFFF" />`;
                 })
                 .join("")}
               <!-- Central Gem -->
               <polygon points="0,-40 32,-15 24,20 -24,20 -32,-15" fill="${gemPrimary}" stroke="${metalDeep}" stroke-width="1.5" />
               <polygon points="0,-35 24,-12 18,15 -18,15 -24,-12" fill="${gemSecondary}" opacity="0.9" />
               <polygon points="0,-25 15,-8 10,8 -10,8 -15,-8" fill="#FFFFFF" opacity="0.8" />
               <!-- Prongs -->
               <circle cx="-32" cy="-15" r="4.5" fill="url(#metalHighlight)" />
               <circle cx="32" cy="-15" r="4.5" fill="url(#metalHighlight)" />
               <circle cx="-24" cy="20" r="4.5" fill="url(#metalHighlight)" />
               <circle cx="24" cy="20" r="4.5" fill="url(#metalHighlight)" />`
            : `<!-- Brilliant Cut Solitaire Diamond with 57 Facet simulation -->
               <!-- Pavilion Glow & Caustics -->
               <ellipse cx="0" cy="30" rx="40" ry="12" fill="url(#diamondCaustic)" opacity="0.8" />
               <!-- Faceted Diamond Crown -->
               <polygon points="0,-50 45,-15 32,25 -32,25 -45,-15" fill="${gemSecondary}" stroke="#E2E8F0" stroke-width="1" />
               <!-- Star & Upper Girdle Facets -->
               <polygon points="0,-50 20,-25 -20,-25" fill="#FFFFFF" />
               <polygon points="0,-50 45,-15 20,-25" fill="${gemPrimary}" />
               <polygon points="0,-50 -45,-15 -20,-25" fill="${gemPrimary}" />
               <polygon points="20,-25 45,-15 32,25 15,10" fill="${gemDeep}" />
               <polygon points="-20,-25 -45,-15 -32,25 -15,10" fill="${gemDeep}" />
               <!-- Table Facet (Center Octagon) -->
               <polygon points="-20,-25 20,-25 25,-5 15,10 -15,10 -25,-5" fill="#FFFFFF" opacity="0.95" />
               <polygon points="-12,-18 12,-18 16,-4 8,6 -8,6 -16,-4" fill="${gemSecondary}" opacity="0.75" />
               <!-- Specular Sparkle Star -->
               <path d="M0,-22 L3,-15 L10,-15 L4,-10 L7,-3 L0,-8 L-7,-3 L-4,-10 L-10,-15 L-3,-15 Z" fill="#FFFFFF" opacity="0.95" />
               <!-- Precision 6-Prongs -->
               <circle cx="-42" cy="-15" r="5" fill="url(#metalHighlight)" stroke="${metalShadow}" stroke-width="0.5" />
               <circle cx="42" cy="-15" r="5" fill="url(#metalHighlight)" stroke="${metalShadow}" stroke-width="0.5" />
               <circle cx="-30" cy="25" r="5" fill="url(#metalHighlight)" stroke="${metalShadow}" stroke-width="0.5" />
               <circle cx="30" cy="25" r="5" fill="url(#metalHighlight)" stroke="${metalShadow}" stroke-width="0.5" />
               <circle cx="-20" cy="-45" r="5" fill="url(#metalHighlight)" stroke="${metalShadow}" stroke-width="0.5" />
               <circle cx="20" cy="-45" r="5" fill="url(#metalHighlight)" stroke="${metalShadow}" stroke-width="0.5" />`
        }
      </g>
    `;
  } else if (product.category === "earrings") {
    jewelleryElements = `
      <!-- Pair of Earrings -->
      <g transform="translate(-85, 0)">
        <!-- Left Earring Hook / Post -->
        <path d="M0,-140 C0,-170 30,-170 30,-140 L30,-120" fill="none" stroke="url(#metalGrad)" stroke-width="8" stroke-linecap="round" />
        <!-- Earring Main Body -->
        <g transform="translate(0, -90)">
          ${
            product.style === "jhumka"
              ? `<!-- Traditional Bell Jhumka -->
                 <circle cx="0" cy="-10" r="24" fill="url(#metalGrad)" />
                 <path d="M-50,45 C-50,-10 50,-10 50,45 Z" fill="url(#metalGrad)" stroke="${metalShadow}" stroke-width="1.5" />
                 <ellipse cx="0" cy="45" rx="50" ry="12" fill="url(#metalDarkGrad)" />
                 <!-- Hanging Pearl Droplets -->
                 ${[-40, -20, 0, 20, 40]
                   .map(
                     (x) =>
                       `<line x1="${x}" y1="45" x2="${x}" y2="65" stroke="url(#metalGrad)" stroke-width="2.5" />
                        <circle cx="${x}" cy="70" r="7" fill="${gemPrimary}" stroke="#E2E8F0" stroke-width="1" />`
                   )
                   .join("")}`
              : `<!-- Chandelier / Drop Earring -->
                 <circle cx="0" cy="-10" r="16" fill="url(#metalHighlight)" />
                 <circle cx="0" cy="-10" r="10" fill="${gemPrimary}" />
                 <line x1="0" y1="6" x2="0" y2="30" stroke="url(#metalGrad)" stroke-width="6" />
                 <!-- Articulated Pear Drop -->
                 <g transform="translate(0, 75)">
                   <path d="M0,-35 C28,-5 35,25 0,45 C-35,25 -28,-5 0,-35 Z" fill="url(#metalGrad)" stroke="${metalShadow}" stroke-width="1" />
                   <path d="M0,-30 C22,-5 28,20 0,38 C-28,20 -22,-5 0,-30 Z" fill="${gemSecondary}" />
                   <polygon points="0,-25 15,5 0,25 -15,5" fill="${gemPrimary}" />
                   <circle cx="0" cy="0" r="6" fill="#FFFFFF" opacity="0.8" />
                 </g>`
          }
        </g>
      </g>

      <g transform="translate(85, 0)">
        <!-- Right Earring Hook / Post -->
        <path d="M0,-140 C0,-170 30,-170 30,-140 L30,-120" fill="none" stroke="url(#metalGrad)" stroke-width="8" stroke-linecap="round" />
        <!-- Earring Main Body -->
        <g transform="translate(0, -90)">
          ${
            product.style === "jhumka"
              ? `<!-- Traditional Bell Jhumka -->
                 <circle cx="0" cy="-10" r="24" fill="url(#metalGrad)" />
                 <path d="M-50,45 C-50,-10 50,-10 50,45 Z" fill="url(#metalGrad)" stroke="${metalShadow}" stroke-width="1.5" />
                 <ellipse cx="0" cy="45" rx="50" ry="12" fill="url(#metalDarkGrad)" />
                 <!-- Hanging Pearl Droplets -->
                 ${[-40, -20, 0, 20, 40]
                   .map(
                     (x) =>
                       `<line x1="${x}" y1="45" x2="${x}" y2="65" stroke="url(#metalGrad)" stroke-width="2.5" />
                        <circle cx="${x}" cy="70" r="7" fill="${gemPrimary}" stroke="#E2E8F0" stroke-width="1" />`
                   )
                   .join("")}`
              : `<!-- Chandelier / Drop Earring -->
                 <circle cx="0" cy="-10" r="16" fill="url(#metalHighlight)" />
                 <circle cx="0" cy="-10" r="10" fill="${gemPrimary}" />
                 <line x1="0" y1="6" x2="0" y2="30" stroke="url(#metalGrad)" stroke-width="6" />
                 <!-- Articulated Pear Drop -->
                 <g transform="translate(0, 75)">
                   <path d="M0,-35 C28,-5 35,25 0,45 C-35,25 -28,-5 0,-35 Z" fill="url(#metalGrad)" stroke="${metalShadow}" stroke-width="1" />
                   <path d="M0,-30 C22,-5 28,20 0,38 C-28,20 -22,-5 0,-30 Z" fill="${gemSecondary}" />
                   <polygon points="0,-25 15,5 0,25 -15,5" fill="${gemPrimary}" />
                   <circle cx="0" cy="0" r="6" fill="#FFFFFF" opacity="0.8" />
                 </g>`
          }
        </g>
      </g>
    `;
  } else if (product.category === "necklaces") {
    jewelleryElements = `
      <!-- Luxury Necklace Display on Velvet Plinth -->
      <path d="M-150,-160 C-140,50 140,50 150,-160" fill="none" stroke="url(#metalDarkGrad)" stroke-width="22" stroke-linecap="round" />
      <path d="M-150,-160 C-140,50 140,50 150,-160" fill="none" stroke="url(#metalGrad)" stroke-width="18" stroke-linecap="round" />
      <path d="M-150,-160 C-140,50 140,50 150,-160" fill="none" stroke="url(#metalHighlight)" stroke-width="4" stroke-linecap="round" opacity="0.7" />

      <!-- Centerpiece / Medallion -->
      <g transform="translate(0, 15)">
        <ellipse cx="0" cy="0" rx="45" ry="35" fill="url(#metalGrad)" stroke="${metalShadow}" stroke-width="1.5" />
        <ellipse cx="0" cy="0" rx="35" ry="25" fill="${gemSecondary}" />
        <polygon points="0,-20 20,0 0,20 -20,0" fill="${gemPrimary}" />
        <circle cx="0" cy="0" r="8" fill="#FFFFFF" opacity="0.85" />
        
        <!-- Hanging Teardrop Gem/Pearl -->
        <path d="M0,35 C15,48 20,68 0,82 C-20,68 -15,48 0,35 Z" fill="${gemPrimary}" stroke="${metalDeep}" stroke-width="1" />
        <circle cx="0" cy="62" r="6" fill="#FFFFFF" opacity="0.75" />
      </g>
    `;
  } else if (product.category === "bracelets" || product.category === "bangles") {
    jewelleryElements = `
      <!-- Realistic 3D Elliptical Bangle / Bracelet Track -->
      <ellipse cx="0" cy="-20" rx="170" ry="75" fill="none" stroke="url(#metalDarkGrad)" stroke-width="32" />
      <ellipse cx="0" cy="-20" rx="170" ry="75" fill="none" stroke="url(#metalGrad)" stroke-width="26" />
      <ellipse cx="0" cy="-20" rx="170" ry="75" fill="none" stroke="url(#metalHighlight)" stroke-width="6" opacity="0.75" />

      ${
        product.stones === "Diamond"
          ? `<!-- Continuous Diamond Stones around Bangle -->
             ${Array.from({ length: 22 })
               .map((_, i) => {
                 const a = (i / 22) * 2 * Math.PI;
                 const x = Math.cos(a) * 170;
                 const y = Math.sin(a) * 75 - 20;
                 return `<circle cx="${x}" cy="${y}" r="6.5" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1" />
                         <circle cx="${x - 1}" cy="${y - 1}" r="2" fill="#FFFFFF" />`;
               })
               .join("")}`
          : product.style.includes("kada")
          ? `<!-- Handcrafted Temple Relief Carvings -->
             <ellipse cx="0" cy="-20" rx="170" ry="75" fill="none" stroke="${metalShadow}" stroke-width="6" stroke-dasharray="14 8" />
             <circle cx="-168" cy="-20" r="16" fill="url(#metalHighlight)" />
             <circle cx="168" cy="-20" r="16" fill="url(#metalHighlight)" />`
          : `<!-- Smooth Polished High-Gloss Highlight -->
             <ellipse cx="0" cy="-20" rx="170" ry="75" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="60 120" opacity="0.8" />`
      }
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
    <defs>
      <!-- Luxury Studio Pedestal Lighting Gradient -->
      <radialGradient id="studioBg" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="55%" stop-color="#FBFBF9" />
        <stop offset="85%" stop-color="#F1EFEA" />
        <stop offset="100%" stop-color="#E2DFD8" />
      </radialGradient>

      <!-- Soft Realistic Anisotropic Contact Drop Shadow -->
      <radialGradient id="pedestalShadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#0F172A" stop-opacity="0.32" />
        <stop offset="45%" stop-color="#0F172A" stop-opacity="0.12" />
        <stop offset="75%" stop-color="#0F172A" stop-opacity="0.03" />
        <stop offset="100%" stop-color="#0F172A" stop-opacity="0" />
      </radialGradient>

      <!-- Precious Metal Gradients -->
      <linearGradient id="metalGrad" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="${metalStart}" />
        <stop offset="25%" stop-color="${metalMid}" />
        <stop offset="50%" stop-color="${metalStart}" />
        <stop offset="75%" stop-color="${metalDeep}" />
        <stop offset="100%" stop-color="${metalShadow}" />
      </linearGradient>

      <linearGradient id="metalHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${metalStart}" stop-opacity="0.4" />
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.95" />
        <stop offset="100%" stop-color="${metalStart}" stop-opacity="0.3" />
      </linearGradient>

      <linearGradient id="metalDarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${metalDeep}" />
        <stop offset="60%" stop-color="${metalShadow}" />
        <stop offset="100%" stop-color="#1E1605" />
      </linearGradient>

      <!-- Prismatic Diamond Caustic Reflection -->
      <radialGradient id="diamondCaustic" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.75" />
        <stop offset="40%" stop-color="#FEF08A" stop-opacity="0.45" />
        <stop offset="70%" stop-color="#FBCFE8" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
      </radialGradient>

      <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    <!-- Studio Background Surface -->
    <rect width="800" height="800" fill="url(#studioBg)" />

    <!-- Soft Contact Pedestal Shadow -->
    <ellipse cx="400" cy="560" rx="230" ry="50" fill="url(#pedestalShadow)" />
    <ellipse cx="400" cy="545" rx="140" ry="24" fill="url(#pedestalShadow)" opacity="0.6" />

    <!-- Main Jewellery Assembly -->
    <g transform="${transform}">
      ${jewelleryElements}
    </g>

    <!-- Subtle Brand Signature Watermark Plate -->
    <text x="400" y="745" font-family="'Cinzel', Georgia, serif" font-size="12" font-weight="600" fill="#94A3B8" text-anchor="middle" letter-spacing="3" opacity="0.6">JAWED JEWELLERS • LUXURY ATELIER</text>
  </svg>`;
}

async function buildAll() {
  console.log("Generating photorealistic WebP product assets...");
  const dataMapping = {};

  for (const product of PRODUCTS) {
    const isFlagship = Boolean(FLAGSHIP_PHOTOS[product.id]);
    const webpPath = path.join(OUT_DIR, `${product.id}.webp`);
    let primaryDataUri = "";
    const angleUris = {};

    if (isFlagship && fs.existsSync(FLAGSHIP_PHOTOS[product.id])) {
      const srcJpg = FLAGSHIP_PHOTOS[product.id];
      // 1. Primary full view (800x800)
      const primaryBuf = await sharp(srcJpg)
        .resize(800, 800, { fit: "cover" })
        .webp({ quality: 85 })
        .toBuffer();
      fs.writeFileSync(webpPath, primaryBuf);
      primaryDataUri = `data:image/webp;base64,${primaryBuf.toString("base64")}`;
      angleUris.pedestal = primaryDataUri;

      // 2. Macro crop (2x center zoom)
      const resized1200 = await sharp(srcJpg)
        .resize(1200, 1200, { fit: "cover" })
        .toBuffer();
      const macroBuf = await sharp(resized1200)
        .extract({ left: 300, top: 300, width: 600, height: 600 })
        .resize(800, 800)
        .webp({ quality: 85 })
        .toBuffer();
      angleUris.macro = `data:image/webp;base64,${macroBuf.toString("base64")}`;

      // 3. Profile Angle view (subtle crop)
      const resized1000 = await sharp(srcJpg)
        .resize(1000, 1000, { fit: "cover" })
        .toBuffer();
      const angleBuf = await sharp(resized1000)
        .extract({ left: 100, top: 100, width: 800, height: 800 })
        .webp({ quality: 85 })
        .toBuffer();
      angleUris.angle = `data:image/webp;base64,${angleBuf.toString("base64")}`;

      // 4. Model / scale view
      const modelBuf = await sharp(srcJpg)
        .resize(800, 800, { fit: "contain", background: { r: 248, g: 247, b: 245, alpha: 1 } })
        .webp({ quality: 85 })
        .toBuffer();
      angleUris.model = `data:image/webp;base64,${modelBuf.toString("base64")}`;
    } else {
      // Procedural studio lighting render
      const svgPedestal = generateRealisticJewellerySvg(product, "pedestal");
      const primaryBuf = await sharp(Buffer.from(svgPedestal))
        .webp({ quality: 88 })
        .toBuffer();
      fs.writeFileSync(webpPath, primaryBuf);
      primaryDataUri = `data:image/webp;base64,${primaryBuf.toString("base64")}`;
      angleUris.pedestal = primaryDataUri;

      const svgMacro = generateRealisticJewellerySvg(product, "macro");
      const macroBuf = await sharp(Buffer.from(svgMacro))
        .webp({ quality: 88 })
        .toBuffer();
      angleUris.macro = `data:image/webp;base64,${macroBuf.toString("base64")}`;

      const svgAngle = generateRealisticJewellerySvg(product, "angle");
      const angleBuf = await sharp(Buffer.from(svgAngle))
        .webp({ quality: 88 })
        .toBuffer();
      angleUris.angle = `data:image/webp;base64,${angleBuf.toString("base64")}`;

      const svgModel = generateRealisticJewellerySvg(product, "model");
      const modelBuf = await sharp(Buffer.from(svgModel))
        .webp({ quality: 88 })
        .toBuffer();
      angleUris.model = `data:image/webp;base64,${modelBuf.toString("base64")}`;
    }

    dataMapping[product.id] = {
      primary: primaryDataUri,
      angles: angleUris,
    };
    console.log(`[Generated] ${product.id}: ${product.title} (${isFlagship ? "Studio Photograph" : "Realistic 3D Render"})`);
  }

  // Write module export
  const moduleContent = `/**
 * Phase 6.8 Realistic Jewellery Product Assets
 * Photorealistic studio product photography & 3D renders for Jawed Jewellers.
 */
export const PRODUCT_REALISTIC_IMAGES: Record<
  string,
  {
    primary: string;
    angles: {
      pedestal: string;
      angle: string;
      model: string;
      macro: string;
    };
  }
> = ${JSON.stringify(dataMapping, null, 2)};
`;

  fs.writeFileSync(path.join(ROOT, "app", "data", "jewellery-images.ts"), moduleContent, "utf8");
  console.log("Successfully created app/data/jewellery-images.ts!");
}

buildAll().catch((err) => {
  console.error(err);
  process.exit(1);
});

import { Buffer } from "node:buffer";
import console from "node:console";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import vm from "node:vm";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "app", "assets", "images", "products");
const SRC_PHOTOS_DIR = path.join(ROOT, "src", "assets", "images");

const PHOTOS = {
  noorBand: path.join(SRC_PHOTOS_DIR, "noor_diamond_band_1796014985962.jpg"),
  solitaireRing: path.join(SRC_PHOTOS_DIR, "solitaire_engagement_ring_1796014988529.jpg"),
  raniChoker: path.join(SRC_PHOTOS_DIR, "rani_bridal_necklace_1796014988336.jpg"),
  virasatKada: path.join(SRC_PHOTOS_DIR, "virasat_gold_kada_1796014990091.jpg"),
  tennisBracelet: path.join(SRC_PHOTOS_DIR, "diamond_tennis_bracelet_1796014989359.jpg"),
  dropEarrings: path.join(SRC_PHOTOS_DIR, "starlight_drop_earrings_1796014990783.jpg"),
};

/**
 * Parse canonical product records directly from app/data/catalogue.ts
 * so image generation stays 100% synchronized with SKU metadata.
 */
function loadCatalogueProducts() {
  const rawTs = fs.readFileSync(path.join(ROOT, "app", "data", "catalogue.ts"), "utf8");
  const startIdx = rawTs.indexOf("export const SYNTHETIC_CATALOGUE_PRODUCTS");
  if (startIdx === -1) {
    throw new Error("Could not find SYNTHETIC_CATALOGUE_PRODUCTS in app/data/catalogue.ts");
  }
  const eqIdx = rawTs.indexOf("=", startIdx);
  const arrayLiteral = rawTs.slice(eqIdx + 1).replace(/;\s*$/, "").trim();
  const context = {
    createJewellerySvg: (title) => title,
  };
  const parsed = vm.runInNewContext(`(${arrayLiteral})`, context);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("Failed to parse SYNTHETIC_CATALOGUE_PRODUCTS");
  }
  return parsed;
}

/**
 * Clean existing generated files in OUT_DIR to prevent orphaned assets.
 */
function prepareOutputDir() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const file of fs.readdirSync(OUT_DIR)) {
    if (/\.(webp|jpg|jpeg|png)$/i.test(file)) {
      fs.unlinkSync(path.join(OUT_DIR, file));
    }
  }
}

/**
 * Resize and safely extract a square or rectangular region using two-step buffer
 * so Sharp never raises `extract_area: bad extract area`.
 * Composites calibrated 1000x1000 gemstone overlays BEFORE cropping so all 4
 * PDP angles (pedestal, angle, model, macro) remain pixel-locked to the stones.
 */
async function safeCropResize(srcPath, resizeW, resizeH, extractRect, outW, outH, options = {}) {
  const baseW = options.overlaySvg ? 1000 : resizeW;
  const baseH = options.overlaySvg ? 1000 : resizeH;

  let pipeline = sharp(srcPath).resize(baseW, baseH, {
    fit: "cover",
    position: options.position || "centre",
  });

  if (options.modulate) {
    pipeline = pipeline.modulate(options.modulate);
  }
  if (options.tint) {
    pipeline = pipeline.tint(options.tint);
  }
  if (options.linear) {
    pipeline = pipeline.linear(options.linear[0], options.linear[1]);
  }

  let baseBuf = await pipeline.toBuffer();

  if (options.overlaySvg) {
    const overlayPng = await sharp(Buffer.from(options.overlaySvg))
      .resize(1000, 1000)
      .png()
      .toBuffer();
    baseBuf = await sharp(baseBuf)
      .composite([{ input: overlayPng, blend: options.overlayBlend || "multiply" }])
      .toBuffer();
    if (resizeW !== 1000 || resizeH !== 1000) {
      baseBuf = await sharp(baseBuf).resize(resizeW, resizeH, { fit: "cover" }).toBuffer();
    }
  }

  let outPipeline = sharp(baseBuf);
  if (extractRect) {
    outPipeline = outPipeline.extract(extractRect);
  }
  outPipeline = outPipeline.resize(outW, outH, { fit: "cover" });

  return outPipeline.webp({ quality: options.quality || 84 }).toBuffer();
}

/**
 * Soft-feathered gemstone tint overlay aligned pixel-for-pixel in 1000x1000 space
 * with `starlight_drop_earrings_1796014990783.jpg` (leaving the white diamond halo untouched).
 */
function buildDropEarringGemOverlay(hexColor, midColor) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
    <defs>
      <radialGradient id="gemTintGrad" cx="50%" cy="46%" r="54%">
        <stop offset="0%" stop-color="${midColor}" stop-opacity="0.72" />
        <stop offset="68%" stop-color="${hexColor}" stop-opacity="0.88" />
        <stop offset="100%" stop-color="${hexColor}" stop-opacity="0.18" />
      </radialGradient>
      <filter id="gemSoftEdge" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
    <rect width="1000" height="1000" fill="#FFFFFF" />
    <g fill="url(#gemTintGrad)" filter="url(#gemSoftEdge)">
      <!-- Left earring top marquise [391,226] & bottom pear center [389,762] -->
      <ellipse cx="391" cy="226" rx="19" ry="38" />
      <path d="M389,680 C432,742 440,806 389,836 C338,806 346,742 389,680 Z" />
      <!-- Right earring top marquise [608,226] & bottom pear center [607,764] -->
      <ellipse cx="608" cy="226" rx="19" ry="38" />
      <path d="M607,682 C650,744 658,808 607,838 C556,808 564,744 607,682 Z" />
    </g>
  </svg>`;
}

/**
 * Calibrated alternating ruby tint overlay aligned in 1000x1000 space
 * with the center stones of `noor_diamond_band_1796014985962.jpg`.
 */
function buildEternityRubyOverlay() {
  const stones = [
    [379, 588, 25],
    [503, 592, 26],
    [624, 574, 23],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
    <defs>
      <radialGradient id="rubyGem" cx="45%" cy="42%" r="55%">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.72" />
        <stop offset="72%" stop-color="#991B1B" stop-opacity="0.88" />
        <stop offset="100%" stop-color="#991B1B" stop-opacity="0" />
      </radialGradient>
      <filter id="rubySoft" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="2.5" />
      </filter>
    </defs>
    <rect width="1000" height="1000" fill="#FFFFFF" />
    <g filter="url(#rubySoft)">
      ${stones.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#rubyGem)" />`).join("")}
    </g>
  </svg>`;
}

/**
 * Calibrated alternating sapphire accent overlay aligned in 1000x1000 space
 * with `diamond_tennis_bracelet_1796014989359.jpg`.
 */
function buildTennisSapphireOverlay() {
  const points = [
    [236, 704, 21],
    [321, 658, 21],
    [404, 589, 22],
    [470, 528, 22],
    [552, 456, 22],
    [622, 369, 21],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
    <defs>
      <radialGradient id="sapphireGem" cx="45%" cy="42%" r="55%">
        <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.76" />
        <stop offset="72%" stop-color="#1E3A8A" stop-opacity="0.9" />
        <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0" />
      </radialGradient>
      <filter id="sapphireSoft" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="2.5" />
      </filter>
    </defs>
    <rect width="1000" height="1000" fill="#FFFFFF" />
    <g filter="url(#sapphireSoft)">
      ${points.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sapphireGem)" />`).join("")}
    </g>
  </svg>`;
}

/**
 * Photo-backed product configurations (direct flagship studio photos & calibrated photo-derived variants).
 */
const PHOTO_PRODUCT_RECIPES = {
  "prod-r01": {
    src: PHOTOS.noorBand,
    kind: "studio-photo",
    modulate: { brightness: 1.02, saturation: 1.04 },
  },
  "prod-r10": {
    src: PHOTOS.noorBand,
    kind: "photo-variant",
    modulate: { brightness: 1.01, saturation: 1.05 },
    overlaySvg: buildEternityRubyOverlay(),
    overlayBlend: "multiply",
  },
  "prod-r14": {
    src: PHOTOS.noorBand,
    kind: "photo-variant",
    modulate: { brightness: 1.05, saturation: 0.1 },
    tightCrop: true,
  },
  "prod-r16": {
    src: PHOTOS.noorBand,
    kind: "photo-variant",
    modulate: { brightness: 1.02, saturation: 0.92, hue: 344 },
  },
  "prod-s01": {
    src: PHOTOS.solitaireRing,
    kind: "studio-photo",
    modulate: { brightness: 1.02, saturation: 1.0 },
  },
  "prod-r11": {
    src: PHOTOS.solitaireRing,
    kind: "photo-variant",
    modulate: { brightness: 1.03, saturation: 0.9 },
    tightCrop: true,
  },
  "prod-s02": {
    src: PHOTOS.solitaireRing,
    kind: "photo-variant",
    modulate: { brightness: 1.01, saturation: 1.15 },
    tint: { r: 255, g: 232, b: 175 },
    solitaireMacroFrame: true,
  },
  "prod-s03": {
    src: PHOTOS.solitaireRing,
    kind: "photo-variant",
    modulate: { brightness: 1.01, saturation: 1.1 },
    tint: { r: 255, g: 218, b: 205 },
    solitaireMacroFrame: true,
  },
  "prod-n01": {
    src: PHOTOS.raniChoker,
    kind: "studio-photo",
    modulate: { brightness: 1.02, saturation: 1.05 },
  },
  "prod-bg01": {
    src: PHOTOS.virasatKada,
    kind: "studio-photo",
    modulate: { brightness: 1.03, saturation: 1.05 },
  },
  "prod-b03": {
    src: PHOTOS.virasatKada,
    kind: "photo-variant",
    modulate: { brightness: 1.06, saturation: 0.95, hue: 6 },
    tightCrop: true,
  },
  "prod-b01": {
    src: PHOTOS.tennisBracelet,
    kind: "studio-photo",
    modulate: { brightness: 1.02, saturation: 1.0 },
  },
  "prod-b05": {
    src: PHOTOS.tennisBracelet,
    kind: "photo-variant",
    modulate: { brightness: 1.01, saturation: 1.04 },
    overlaySvg: buildTennisSapphireOverlay(),
    overlayBlend: "multiply",
  },
  "prod-e03": {
    src: PHOTOS.dropEarrings,
    kind: "photo-variant",
    modulate: { brightness: 1.02, saturation: 1.0 },
    overlaySvg: buildDropEarringGemOverlay("#065F46", "#10B981"),
    overlayBlend: "multiply",
  },
  "prod-e07": {
    src: PHOTOS.dropEarrings,
    kind: "photo-variant",
    modulate: { brightness: 1.02, saturation: 1.0 },
    overlaySvg: buildDropEarringGemOverlay("#1E3A8A", "#3B82F6"),
    overlayBlend: "multiply",
  },
  "noor-cascade-diamond-earrings": {
    src: PHOTOS.dropEarrings,
    kind: "studio-photo",
    modulate: { brightness: 1.02, saturation: 1.0 },
  },
};

/**
 * Generates clean 4-angle PDP WebP buffers from a real studio photograph.
 */
async function generatePhotoAngles(recipe, outSize = 760) {
  const { src, modulate, tint, overlaySvg, overlayBlend, tightCrop, solitaireMacroFrame } = recipe;

  const baseCrop = solitaireMacroFrame
    ? { left: 45, top: 215, width: 690, height: 690 }
    : tightCrop
    ? { left: 95, top: 110, width: 760, height: 760 }
    : { left: 20, top: 20, width: 960, height: 960 };

  const angleCrop = solitaireMacroFrame
    ? { left: 75, top: 255, width: 640, height: 640 }
    : tightCrop
    ? { left: 170, top: 140, width: 740, height: 740 }
    : { left: 120, top: 90, width: 840, height: 840 };

  const modelCrop = solitaireMacroFrame
    ? { left: 30, top: 160, width: 740, height: 740 }
    : { left: 0, top: 0, width: 920, height: 920 };

  const macroCrop = solitaireMacroFrame
    ? { left: 75, top: 295, width: 480, height: 480 }
    : { left: 310, top: 310, width: 640, height: 640 };

  const pedestal = await safeCropResize(src, 1000, 1000, baseCrop, outSize, outSize, {
    modulate,
    tint,
    overlaySvg,
    overlayBlend,
  });

  const angle = await safeCropResize(src, 1080, 1080, angleCrop, outSize, outSize, {
    modulate,
    tint,
    overlaySvg,
    overlayBlend,
  });

  const model = await safeCropResize(src, 920, 920, modelCrop, outSize, outSize, {
    modulate: { ...modulate, brightness: (modulate?.brightness || 1) * 0.99 },
    tint,
    overlaySvg,
    overlayBlend,
  });

  const macro = await safeCropResize(src, 1300, 1300, macroCrop, outSize, outSize, {
    modulate,
    tint,
    overlaySvg,
    overlayBlend,
  });

  return { pedestal, angle, model, macro };
}

/**
 * Studio metal & gemstone colour palettes for realistic 3D-shaded renders.
 */
function getMetalPalette(metal = "Yellow Gold", purity = "18 KT") {
  const m = metal.toLowerCase();
  if (m.includes("rose")) {
    return {
      hi: "#FFF0EC",
      bright: "#F6C2B5",
      mid: "#D98A78",
      deep: "#9E5344",
      shadow: "#4E2119",
      stroke: "#7C392C",
      backdrop: "warm-linen",
    };
  }
  if (m.includes("white") || m.includes("platinum")) {
    return {
      hi: "#FFFFFF",
      bright: "#F1F5F9",
      mid: "#CBD5E1",
      deep: "#7E8B9B",
      shadow: "#334155",
      stroke: "#475569",
      backdrop: "cool-slate",
    };
  }
  if (purity === "22 KT") {
    return {
      hi: "#FFF6D1",
      bright: "#F7CE68",
      mid: "#C88A1E",
      deep: "#845208",
      shadow: "#3F2302",
      stroke: "#633D05",
      backdrop: "obsidian-velvet",
    };
  }
  return {
    hi: "#FFF9E2",
    bright: "#F6D984",
    mid: "#CFA03E",
    deep: "#8E6312",
    shadow: "#442D04",
    stroke: "#6D4B0A",
    backdrop: "warm-travertine",
  };
}

function getGemPalette(gemstone = "Diamond") {
  const g = gemstone.toLowerCase();
  if (g.includes("emerald")) {
    return {
      hi: "#D1FAE5",
      light: "#34D399",
      mid: "#059669",
      deep: "#064E3B",
      caustic: "#6EE7B7",
    };
  }
  if (g.includes("sapphire")) {
    return {
      hi: "#DBEAFE",
      light: "#60A5FA",
      mid: "#2563EB",
      deep: "#1E3A8A",
      caustic: "#93C5FD",
    };
  }
  if (g.includes("ruby")) {
    return {
      hi: "#FFE4E6",
      light: "#F87171",
      mid: "#DC2626",
      deep: "#7F1D1D",
      caustic: "#FCA5A5",
    };
  }
  if (g.includes("pearl")) {
    return {
      hi: "#FFFFFF",
      light: "#FFFDF7",
      mid: "#F1ECE1",
      deep: "#C9BFB0",
      caustic: "#FFFBEB",
    };
  }
  if (g.includes("polki") || g.includes("kundan")) {
    return {
      hi: "#FFFFFF",
      light: "#FEF9E7",
      mid: "#E8DFC8",
      deep: "#9A8964",
      caustic: "#FEF3C7",
    };
  }
  return {
    hi: "#FFFFFF",
    light: "#F0F9FF",
    mid: "#CBD5E1",
    deep: "#64748B",
    caustic: "#E0F2FE",
  };
}

function renderFacetedStone(cx, cy, r, shape, gem, metal) {
  if (gem.mid === "#F1ECE1") {
    // South Sea Pearl with nacre luster
    return `<g>
      <circle cx="${cx}" cy="${cy + 3}" r="${r}" fill="#0F172A" opacity="0.18" />
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#pearlGrad)" stroke="${metal.deep}" stroke-width="0.8" />
      <ellipse cx="${cx - r * 0.32}" cy="${cy - r * 0.32}" rx="${r * 0.28}" ry="${r * 0.18}" transform="rotate(-30 ${cx - r * 0.32} ${cy - r * 0.32})" fill="#FFFFFF" opacity="0.92" />
    </g>`;
  }

  if (shape === "pear") {
    const w = r * 0.85;
    const h = r * 1.3;
    return `<g transform="translate(${cx}, ${cy})">
      <path d="M0,${-h} C${w * 0.7},${-h * 0.2} ${w * 1.05},${h * 0.35} 0,${h * 0.85} C${-w * 1.05},${h * 0.35} ${-w * 0.7},${-h * 0.2} 0,${-h} Z"
        fill="url(#gemBodyGrad)" stroke="${metal.bright}" stroke-width="2.2" />
      <path d="M0,${-h * 0.7} L${w * 0.48},${h * 0.12} L0,${h * 0.58} L${-w * 0.48},${h * 0.12} Z" fill="${gem.light}" opacity="0.7" />
      <polygon points="0,${-h * 0.45} ${w * 0.26},${h * 0.08} 0,${h * 0.35} ${-w * 0.26},${h * 0.08}" fill="${gem.hi}" opacity="0.85" />
      <circle cx="${-w * 0.18}" cy="${-h * 0.18}" r="${Math.max(2, r * 0.1)}" fill="#FFFFFF" opacity="0.95" />
    </g>`;
  }

  if (shape === "octagon" || shape === "emerald-cut") {
    const rw = r * 0.85;
    const rh = r * 1.05;
    const c = r * 0.28;
    return `<g transform="translate(${cx}, ${cy})">
      <polygon points="${-rw + c},${-rh} ${rw - c},${-rh} ${rw},${-rh + c} ${rw},${rh - c} ${rw - c},${rh} ${-rw + c},${rh} ${-rw},${rh - c} ${-rw},${-rh + c}"
        fill="${gem.deep}" stroke="${metal.bright}" stroke-width="2.5" />
      <polygon points="${-rw * 0.75 + c * 0.7},${-rh * 0.75} ${rw * 0.75 - c * 0.7},${-rh * 0.75} ${rw * 0.75},${-rh * 0.75 + c * 0.7} ${rw * 0.75},${rh * 0.75 - c * 0.7} ${rw * 0.75 - c * 0.7},${rh * 0.75} ${-rw * 0.75 + c * 0.7},${rh * 0.75} ${-rw * 0.75},${rh * 0.75 - c * 0.7} ${-rw * 0.75},${-rh * 0.75 + c * 0.7}"
        fill="${gem.mid}" />
      <rect x="${-rw * 0.46}" y="${-rh * 0.5}" width="${rw * 0.92}" height="${rh}" rx="2" fill="${gem.light}" opacity="0.85" />
      <line x1="${-rw * 0.35}" y1="${-rh * 0.45}" x2="${rw * 0.35}" y2="${rh * 0.45}" stroke="#FFFFFF" stroke-width="2" opacity="0.65" />
      <circle cx="${-rw * 0.28}" cy="${-rh * 0.32}" r="${Math.max(2.5, r * 0.1)}" fill="#FFFFFF" />
    </g>`;
  }

  // Round brilliant cut simulation
  return `<g transform="translate(${cx}, ${cy})">
    <circle cx="0" cy="0" r="${r}" fill="${gem.deep}" stroke="${metal.mid}" stroke-width="1.4" />
    <polygon points="0,${-r} ${r * 0.7},${-r * 0.7} ${r},0 ${r * 0.7},${r * 0.7} 0,${r} ${-r * 0.7},${r * 0.7} ${-r},0 ${-r * 0.7},${-r * 0.7}" fill="${gem.mid}" />
    <polygon points="0,${-r * 0.95} ${r * 0.38},${-r * 0.38} ${-r * 0.38},${-r * 0.38}" fill="${gem.hi}" opacity="0.95" />
    <polygon points="${r * 0.95},0 ${r * 0.38},${-r * 0.38} ${r * 0.38},${r * 0.38}" fill="${gem.light}" opacity="0.85" />
    <polygon points="${-r * 0.95},0 ${-r * 0.38},${-r * 0.38} ${-r * 0.38},${r * 0.38}" fill="${gem.light}" opacity="0.75" />
    <polygon points="0,${r * 0.95} ${r * 0.38},${r * 0.38} ${-r * 0.38},${r * 0.38}" fill="${gem.deep}" opacity="0.85" />
    <polygon points="${-r * 0.42},${-r * 0.42} ${r * 0.42},${-r * 0.42} ${r * 0.42},${r * 0.42} ${-r * 0.42},${r * 0.42}" fill="${gem.hi}" opacity="0.9" />
    <circle cx="${-r * 0.2}" cy="${-r * 0.22}" r="${Math.max(1.8, r * 0.14)}" fill="#FFFFFF" />
  </g>`;
}

function renderDiamondSparkle(cx, cy, size = 10) {
  return `<path d="M${cx},${cy - size} L${cx + size * 0.22},${cy - size * 0.22} L${cx + size},${cy} L${cx + size * 0.22},${cy + size * 0.22} L${cx},${cy + size} L${cx - size * 0.22},${cy + size * 0.22} L${cx - size},${cy} L${cx - size * 0.22},${cy - size * 0.22} Z" fill="#FFFFFF" opacity="0.92" />`;
}

/**
 * Generates clean studio SVG scenes (zero text watermarks) per silhouette & angle.
 */
function buildProceduralJewellerySvg(product, angle = "pedestal", isMensBand = false) {
  const metal = getMetalPalette(product.metal, product.purity);
  const gem = getGemPalette(product.gemstone || "Diamond");
  const titleLower = (product.title || "").toLowerCase();
  const styleLower = (product.style || "").toLowerCase();
  const hasGems = product.gemstone && product.gemstone !== "None";

  // Studio background selection matching material contrast
  let bgStops = `<stop offset="0%" stop-color="#FDFBF7" /><stop offset="65%" stop-color="#F1ECE3" /><stop offset="100%" stop-color="#DFD7C8" />`;
  let shadowAlpha = "0.24";
  if (metal.backdrop === "obsidian-velvet") {
    bgStops = `<stop offset="0%" stop-color="#2D2722" /><stop offset="60%" stop-color="#1D1916" /><stop offset="100%" stop-color="#0E0C0A" />`;
    shadowAlpha = "0.55";
  } else if (metal.backdrop === "cool-slate") {
    bgStops = `<stop offset="0%" stop-color="#F8FAFC" /><stop offset="60%" stop-color="#E8EDF3" /><stop offset="100%" stop-color="#CFD8E3" />`;
    shadowAlpha = "0.22";
  } else if (metal.backdrop === "warm-linen") {
    bgStops = `<stop offset="0%" stop-color="#FFF9F6" /><stop offset="65%" stop-color="#F3EAE4" /><stop offset="100%" stop-color="#E2D3CA" />`;
    shadowAlpha = "0.22";
  }

  let viewTransform = "translate(400, 410)";
  if (angle === "angle") {
    viewTransform = "translate(400, 415) rotate(-14) scale(1.03)";
  } else if (angle === "model") {
    viewTransform = "translate(400, 420) scale(0.92)";
  } else if (angle === "macro") {
    viewTransform = "translate(400, 410) scale(1.52)";
  }

  let body;

  // MEN'S BAND SPECIAL OR RINGS / SOLITAIRES
  if (isMensBand || product.category === "rings" || product.category === "solitaires") {
    if (isMensBand) {
      // Sculptural men's brushed platinum & gold dual-tone band
      body = `
        <g transform="translate(0, 10)">
          <ellipse cx="0" cy="-25" rx="145" ry="62" fill="none" stroke="url(#metalDark)" stroke-width="46" />
          <path d="M-145,-25 C-145,95 145,95 145,-25" fill="none" stroke="url(#metalMain)" stroke-width="48" stroke-linecap="round" />
          <path d="M-145,-25 C-145,95 145,95 145,-25" fill="none" stroke="#F6D984" stroke-width="6" stroke-linecap="round" opacity="0.9" />
          <path d="M-138,-22 C-138,85 138,85 138,-22" fill="none" stroke="url(#metalHighlight)" stroke-width="10" stroke-linecap="round" opacity="0.55" />
          ${renderFacetedStone(0, 62, 11, "round", getGemPalette("Diamond"), metal)}
        </g>
      `;
    } else if (!hasGems || titleLower.includes("fluted") || titleLower.includes("minimalist")) {
      // Pure Gold Band / Virasat Fluted Gold Band
      const isFluted = titleLower.includes("fluted");
      const bandWidth = titleLower.includes("minimalist") ? 20 : 32;
      body = `
        <g transform="translate(0, 10)">
          <ellipse cx="0" cy="-25" rx="138" ry="58" fill="none" stroke="url(#metalDark)" stroke-width="${bandWidth}" />
          <ellipse cx="0" cy="-25" rx="138" ry="58" fill="none" stroke="${metal.shadow}" stroke-width="${bandWidth - 6}" opacity="0.2" />
          <path d="M-138,-25 C-138,90 138,90 138,-25" fill="none" stroke="url(#metalMain)" stroke-width="${bandWidth + 2}" stroke-linecap="round" />
          <path d="M-130,-20 C-130,82 130,82 130,-20" fill="none" stroke="url(#metalHighlight)" stroke-width="${bandWidth * 0.28}" stroke-linecap="round" opacity="0.82" />
          ${
            isFluted
              ? Array.from({ length: 13 })
                  .map((_, i) => {
                    const x = -114 + i * 19;
                    const y = 36 + Math.cos((i - 6) / 4.2) * 32;
                    return `<line x1="${x}" y1="${y - 11}" x2="${x}" y2="${y + 11}" stroke="${metal.hi}" stroke-width="2.5" opacity="0.7" />
                            <line x1="${x + 4}" y1="${y - 11}" x2="${x + 4}" y2="${y + 11}" stroke="${metal.shadow}" stroke-width="2" opacity="0.45" />`;
                  })
                  .join("")
              : ""
          }
        </g>
      `;
    } else if (titleLower.includes("open") || titleLower.includes("leaf") || titleLower.includes("crossover")) {
      // Open bypass / nature leaf / crossover rose-gold ring
      body = `
        <g transform="translate(0, 10)">
          <ellipse cx="0" cy="-24" rx="135" ry="58" fill="none" stroke="url(#metalDark)" stroke-width="18" />
          <path d="M-135,-24 C-135,76 -20,90 -10,20" fill="none" stroke="url(#metalMain)" stroke-width="20" stroke-linecap="round" />
          <path d="M135,-24 C135,76 20,90 10,45" fill="none" stroke="url(#metalMain)" stroke-width="20" stroke-linecap="round" />
          <path d="M-130,-20 C-130,68 -28,78 -14,22" fill="none" stroke="url(#metalHighlight)" stroke-width="5" stroke-linecap="round" opacity="0.75" />
          ${renderFacetedStone(-22, 18, 22, "round", gem, metal)}
          ${renderFacetedStone(18, 42, 14, "round", gem, metal)}
          ${renderDiamondSparkle(-36, 4, 14)}
        </g>
      `;
    } else if (styleLower.includes("halo") || styleLower.includes("cocktail") || titleLower.includes("meenakari") || titleLower.includes("polki") || titleLower.includes("kundan")) {
      // Statement Halo / Emerald / Sapphire / Polki / Pearl Ring
      const stoneShape = product.gemstone === "Emerald" ? "octagon" : "round";
      body = `
        <g transform="translate(0, 15)">
          <ellipse cx="0" cy="-28" rx="132" ry="58" fill="none" stroke="url(#metalDark)" stroke-width="22" />
          <path d="M-132,-28 C-132,85 132,85 132,-28" fill="none" stroke="url(#metalMain)" stroke-width="24" stroke-linecap="round" />
          <path d="M-126,-24 C-126,78 126,78 126,-24" fill="none" stroke="url(#metalHighlight)" stroke-width="6" stroke-linecap="round" opacity="0.75" />
          <!-- Halo / Gallery Head -->
          <g transform="translate(0, -96)">
            <ellipse cx="0" cy="8" rx="68" ry="54" fill="url(#metalDark)" />
            <ellipse cx="0" cy="0" rx="64" ry="50" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="1.5" />
            ${Array.from({ length: 16 })
              .map((_, i) => {
                const a = (i / 16) * Math.PI * 2;
                const sx = Math.cos(a) * 51;
                const sy = Math.sin(a) * 39;
                return renderFacetedStone(sx, sy, 6.2, "round", getGemPalette("Diamond"), metal);
              })
              .join("")}
            ${renderFacetedStone(0, 0, 36, stoneShape, gem, metal)}
            ${renderDiamondSparkle(-18, -22, 16)}
          </g>
        </g>
      `;
    } else if (titleLower.includes("three stone")) {
      // Three-Stone Platinum Ring
      body = `
        <g transform="translate(0, 15)">
          <ellipse cx="0" cy="-26" rx="132" ry="56" fill="none" stroke="url(#metalDark)" stroke-width="22" />
          <path d="M-132,-26 C-132,86 132,86 132,-26" fill="none" stroke="url(#metalMain)" stroke-width="24" stroke-linecap="round" />
          <g transform="translate(0, -88)">
            ${renderFacetedStone(-52, 8, 22, "round", gem, metal)}
            ${renderFacetedStone(52, 8, 22, "round", gem, metal)}
            ${renderFacetedStone(0, -4, 34, "round", gem, metal)}
            ${renderDiamondSparkle(-14, -22, 18)}
          </g>
        </g>
      `;
    } else {
      // Emerald Cut / Solitaire
      const shape = titleLower.includes("emerald cut") ? "octagon" : "round";
      body = `
        <g transform="translate(0, 18)">
          <ellipse cx="0" cy="-26" rx="134" ry="56" fill="none" stroke="url(#metalDark)" stroke-width="22" />
          <path d="M-134,-26 C-134,86 134,86 134,-26" fill="none" stroke="url(#metalMain)" stroke-width="24" stroke-linecap="round" />
          <path d="M-128,-22 C-128,78 128,78 128,-22" fill="none" stroke="url(#metalHighlight)" stroke-width="6" opacity="0.78" />
          <g transform="translate(0, -94)">
            <rect x="-24" y="18" width="48" height="24" rx="8" fill="url(#metalMain)" />
            ${renderFacetedStone(0, -2, 42, shape, gem, metal)}
            ${renderDiamondSparkle(-18, -24, 18)}
          </g>
        </g>
      `;
    }
  } else if (product.category === "earrings") {
    if (titleLower.includes("stud")) {
      // Pair of Stud Earrings on angled studio cushion
      body = `
        <g transform="translate(-105, -10)">
          <circle cx="0" cy="0" r="64" fill="url(#metalDark)" />
          <circle cx="0" cy="0" r="58" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="2" />
          ${
            hasGems
              ? `${renderFacetedStone(0, 0, 44, "round", gem, metal)}
                 ${[-34, 34].map((x) => `<circle cx="${x}" cy="${-34}" r="6" fill="url(#metalHighlight)" /><circle cx="${x}" cy="${34}" r="6" fill="url(#metalHighlight)" />`).join("")}
                 ${renderDiamondSparkle(-16, -20, 18)}`
              : `<circle cx="0" cy="0" r="46" fill="url(#metalHighlight)" opacity="0.85" />
                 <circle cx="0" cy="0" r="24" fill="url(#metalMain)" />`
          }
        </g>
        <g transform="translate(105, 18)">
          <circle cx="0" cy="0" r="64" fill="url(#metalDark)" />
          <circle cx="0" cy="0" r="58" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="2" />
          ${
            hasGems
              ? `${renderFacetedStone(0, 0, 44, "round", gem, metal)}
                 ${[-34, 34].map((x) => `<circle cx="${x}" cy="${-34}" r="6" fill="url(#metalHighlight)" /><circle cx="${x}" cy="${34}" r="6" fill="url(#metalHighlight)" />`).join("")}
                 ${renderDiamondSparkle(-16, -20, 18)}`
              : `<circle cx="0" cy="0" r="46" fill="url(#metalHighlight)" opacity="0.85" />
                 <circle cx="0" cy="0" r="24" fill="url(#metalMain)" />`
          }
        </g>
      `;
    } else if (titleLower.includes("hoop")) {
      // Faceted Diamond Huggie Hoops
      body = [-95, 95]
        .map(
          (ox) => `
          <g transform="translate(${ox}, ${ox > 0 ? 14 : -8})">
            <ellipse cx="0" cy="0" rx="68" ry="88" fill="none" stroke="url(#metalDark)" stroke-width="26" />
            <ellipse cx="0" cy="0" rx="68" ry="88" fill="none" stroke="url(#metalMain)" stroke-width="20" />
            <ellipse cx="-8" cy="-4" rx="58" ry="78" fill="none" stroke="url(#metalHighlight)" stroke-width="4" opacity="0.7" />
            ${[-55, -28, 0, 28, 55]
              .map((dy) => renderFacetedStone(ox > 0 ? -64 : 64, dy, 8.5, "round", gem, metal))
              .join("")}
          </g>`
        )
        .join("");
    } else if (titleLower.includes("chandbali")) {
      // Pair of Regal Crescent Chandbalis with seed pearls
      body = [-115, 115]
        .map(
          (ox) => `
          <g transform="translate(${ox}, -15)">
            <circle cx="0" cy="-95" r="20" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="1.5" />
            ${renderFacetedStone(0, -95, 12, "round", gem, metal)}
            <path d="M-70,0 A70,70 0 1,0 70,0 A46,48 0 1,1 -70,0 Z" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="2" />
            ${[-45, -24, 0, 24, 45].map((dx) => renderFacetedStone(dx, 38 - Math.abs(dx) * 0.25, 9, "round", getGemPalette("Polki"), metal)).join("")}
            ${[-54, -36, -18, 0, 18, 36, 54]
              .map((dx) => {
                const yTop = 58 - Math.abs(dx) * 0.25;
                return `<line x1="${dx}" y1="${yTop}" x2="${dx}" y2="${yTop + 26}" stroke="url(#metalMain)" stroke-width="2.5" />
                        ${renderFacetedStone(dx, yTop + 33, 8.5, "round", getGemPalette("Pearl"), metal)}`;
              })
              .join("")}
          </g>`
        )
        .join("");
    } else if (titleLower.includes("jhumka")) {
      // Antique Temple Jhumkas
      body = [-108, 108]
        .map(
          (ox) => `
          <g transform="translate(${ox}, -20)">
            <circle cx="0" cy="-95" r="24" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="2" />
            ${renderFacetedStone(0, -95, 14, "round", gem, metal)}
            <path d="M-58,25 C-55,-58 55,-58 58,25 Z" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="2" />
            <ellipse cx="0" cy="25" rx="58" ry="14" fill="url(#metalDark)" />
            <path d="M-46,-10 Q0,-35 46,-10" fill="none" stroke="url(#metalHighlight)" stroke-width="4" opacity="0.7" />
            ${[-44, -22, 0, 22, 44]
              .map(
                (dx) => `<line x1="${dx}" y1="30" x2="${dx}" y2="56" stroke="url(#metalMain)" stroke-width="2.5" />
                          ${renderFacetedStone(dx, 64, 8, "round", getGemPalette("Pearl"), metal)}`
              )
              .join("")}
          </g>`
        )
        .join("");
    } else {
      // Ear Climbers
      body = [-95, 95]
        .map(
          (ox) => `
          <g transform="translate(${ox}, 0) scale(${ox > 0 ? 1 : -1}, 1)">
            <path d="M-25,95 C15,40 32,-35 -10,-105" fill="none" stroke="url(#metalDark)" stroke-width="18" stroke-linecap="round" />
            <path d="M-25,95 C15,40 32,-35 -10,-105" fill="none" stroke="url(#metalMain)" stroke-width="12" stroke-linecap="round" />
            ${[
              [-22, 82, 16],
              [2, 42, 14],
              [16, -2, 12],
              [14, -46, 10],
              [-4, -88, 9],
            ]
              .map(([x, y, r]) => renderFacetedStone(x, y, r, "round", gem, metal))
              .join("")}
            ${renderDiamondSparkle(-26, 72, 14)}
          </g>`
        )
        .join("");
    }
  } else if (product.category === "necklaces") {
    if (titleLower.includes("solitaire pendant") || titleLower.includes("chevron")) {
      const isChevron = titleLower.includes("chevron");
      body = `
        <path d="M-165,-210 L0,45 L165,-210" fill="none" stroke="url(#metalMain)" stroke-width="${isChevron ? 12 : 6}" stroke-linecap="round" stroke-linejoin="round" />
        ${
          isChevron
            ? `<path d="M-75,-55 L0,52 L75,-55" fill="none" stroke="url(#metalHighlight)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" />`
            : ""
        }
        <g transform="translate(0, 65)">
          <rect x="-8" y="-32" width="16" height="24" rx="6" fill="url(#metalMain)" />
          ${renderFacetedStone(0, 12, 34, "round", gem, metal)}
          ${renderDiamondSparkle(-14, -6, 18)}
        </g>
      `;
    } else if (titleLower.includes("bar")) {
      body = `
        <path d="M-160,-210 C-145,-35 -80,15 -50,25" fill="none" stroke="url(#metalMain)" stroke-width="5.5" />
        <path d="M160,-210 C145,-35 80,15 50,25" fill="none" stroke="url(#metalMain)" stroke-width="5.5" />
        <rect x="-78" y="14" width="156" height="20" rx="6" fill="url(#metalDark)" />
        <rect x="-78" y="12" width="156" height="18" rx="6" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="1" />
        <rect x="-70" y="15" width="140" height="5" rx="2.5" fill="url(#metalHighlight)" opacity="0.85" />
      `;
    } else if (titleLower.includes("layered")) {
      body = `
        <path d="M-150,-210 C-110,-25 110,-25 150,-210" fill="none" stroke="url(#metalMain)" stroke-width="5" />
        <path d="M-170,-210 C-140,85 140,85 170,-210" fill="none" stroke="url(#metalMain)" stroke-width="5" />
        ${[-80, 0, 80].map((x) => renderFacetedStone(x, -68 + Math.abs(x) * -0.1, 10, "round", gem, metal)).join("")}
        ${[-100, -45, 0, 45, 100].map((x) => renderFacetedStone(x, 12 - Math.abs(x) * 0.25, 11, "round", gem, metal)).join("")}
      `;
    } else if (titleLower.includes("pearl string")) {
      const pearlCount = 21;
      body = Array.from({ length: pearlCount })
        .map((_, i) => {
          const t = i / (pearlCount - 1);
          const anglePos = Math.PI * (0.12 + t * 0.76);
          const x = Math.cos(anglePos) * 168 * -1;
          const y = Math.sin(anglePos) * 195 - 145;
          const r = 13 + Math.sin(t * Math.PI) * 7;
          return renderFacetedStone(x, y, r, "round", getGemPalette("Pearl"), metal);
        })
        .join("") + renderFacetedStone(0, 62, 16, "round", getGemPalette("Diamond"), metal);
    } else if (titleLower.includes("haram")) {
      // Heritage 22KT Temple Coin Haram
      const coins = 11;
      body = `
        <path d="M-160,-200 C-145,115 145,115 160,-200" fill="none" stroke="url(#metalDark)" stroke-width="28" stroke-linecap="round" />
        <path d="M-160,-200 C-145,115 145,115 160,-200" fill="none" stroke="url(#metalMain)" stroke-width="22" stroke-linecap="round" />
        ${Array.from({ length: coins })
          .map((_, i) => {
            const t = i / (coins - 1);
            const a = Math.PI * (0.14 + t * 0.72);
            const x = -Math.cos(a) * 155;
            const y = Math.sin(a) * 190 - 135;
            return `<circle cx="${x}" cy="${y}" r="22" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="2" />
                    <circle cx="${x}" cy="${y}" r="14" fill="url(#metalHighlight)" opacity="0.55" />
                    ${renderFacetedStone(x, y, 7, "round", gem, metal)}`;
          })
          .join("")}
        <g transform="translate(0, 82)">
          <circle cx="0" cy="0" r="44" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="2.5" />
          ${renderFacetedStone(0, 0, 20, "round", gem, metal)}
          ${renderFacetedStone(0, 56, 16, "pear", gem, metal)}
        </g>
      `;
    } else {
      // Iris Emerald & Diamond Collar
      body = `
        <path d="M-168,-180 C-140,45 140,45 168,-180" fill="none" stroke="url(#metalDark)" stroke-width="32" stroke-linecap="round" />
        <path d="M-168,-180 C-140,45 140,45 168,-180" fill="none" stroke="url(#metalMain)" stroke-width="24" stroke-linecap="round" />
        ${[-110, -72, -36, 0, 36, 72, 110]
          .map((x) => {
            const y = 8 - (Math.abs(x) / 110) * 65;
            return `${renderFacetedStone(x, y, 13, "round", getGemPalette("Diamond"), metal)}
                    ${renderFacetedStone(x, y + 36, 15, "pear", gem, metal)}`;
          })
          .join("")}
      `;
    }
  } else {
    // BRACELETS & BANGLES
    if (titleLower.includes("cuff")) {
      body = `
        <g transform="translate(0, -10)">
          <path d="M-55,75 A175,78 0 1,1 55,75" fill="none" stroke="url(#metalDark)" stroke-width="28" stroke-linecap="round" />
          <path d="M-55,75 A175,78 0 1,1 55,75" fill="none" stroke="url(#metalMain)" stroke-width="22" stroke-linecap="round" />
          <path d="M-52,70 A168,72 0 1,1 52,70" fill="none" stroke="url(#metalHighlight)" stroke-width="6" stroke-linecap="round" opacity="0.75" />
          ${renderFacetedStone(-58, 76, 15, "round", gem, metal)}
          ${renderFacetedStone(58, 76, 15, "round", gem, metal)}
        </g>
      `;
    } else if (titleLower.includes("charm link")) {
      const links = 8;
      body = `
        <g transform="translate(0, -10)">
          ${Array.from({ length: links })
            .map((_, i) => {
              const a = (i / links) * Math.PI * 2;
              const x = Math.cos(a) * 135;
              const y = Math.sin(a) * 62;
              const rot = (a * 180) / Math.PI + 90;
              return `<ellipse cx="${x}" cy="${y}" rx="42" ry="18" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="url(#metalMain)" stroke-width="11" />`;
            })
            .join("")}
          <circle cx="0" cy="82" r="18" fill="url(#metalMain)" stroke="${metal.stroke}" stroke-width="1.5" />
        </g>
      `;
    } else if (titleLower.includes("rose gold bangle")) {
      // Sculptural twisted torque bangle
      body = `
        <g transform="translate(0, -10)">
          <ellipse cx="0" cy="0" rx="170" ry="74" fill="none" stroke="url(#metalDark)" stroke-width="26" />
          <ellipse cx="0" cy="0" rx="170" ry="74" fill="none" stroke="url(#metalMain)" stroke-width="20" />
          <ellipse cx="0" cy="0" rx="168" ry="72" fill="none" stroke="url(#metalHighlight)" stroke-width="5" stroke-dasharray="36 22" opacity="0.85" />
          ${[-120, -60, 0, 60, 120].map((x) => renderFacetedStone(x, 66 - Math.abs(x) * 0.25, 7.5, "round", gem, metal)).join("")}
        </g>
      `;
    } else if (titleLower.includes("stackable")) {
      body = `
        <g transform="translate(0, -10)">
          <ellipse cx="0" cy="0" rx="172" ry="76" fill="none" stroke="url(#metalDark)" stroke-width="26" />
          <ellipse cx="0" cy="0" rx="172" ry="76" fill="none" stroke="url(#metalMain)" stroke-width="22" />
          ${Array.from({ length: 18 })
            .map((_, i) => {
              const a = (i / 18) * Math.PI * 2;
              return renderFacetedStone(Math.cos(a) * 172, Math.sin(a) * 76, 7, "round", gem, metal);
            })
            .join("")}
        </g>
      `;
    } else {
      // Plain gold bangle pair
      body = `
        <g transform="translate(-14, -22)">
          <ellipse cx="0" cy="0" rx="164" ry="70" fill="none" stroke="url(#metalDark)" stroke-width="24" />
          <ellipse cx="0" cy="0" rx="164" ry="70" fill="none" stroke="url(#metalMain)" stroke-width="19" />
          <ellipse cx="0" cy="0" rx="162" ry="68" fill="none" stroke="url(#metalHighlight)" stroke-width="5" opacity="0.8" />
        </g>
        <g transform="translate(16, 12)">
          <ellipse cx="0" cy="0" rx="164" ry="70" fill="none" stroke="url(#metalDark)" stroke-width="24" />
          <ellipse cx="0" cy="0" rx="164" ry="70" fill="none" stroke="url(#metalMain)" stroke-width="19" />
          <ellipse cx="0" cy="0" rx="162" ry="68" fill="none" stroke="url(#metalHighlight)" stroke-width="5" opacity="0.8" />
        </g>
      `;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
    <defs>
      <radialGradient id="studioBg" cx="50%" cy="42%" r="68%">
        ${bgStops}
      </radialGradient>
      <radialGradient id="softShadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#090D16" stop-opacity="${shadowAlpha}" />
        <stop offset="55%" stop-color="#090D16" stop-opacity="0.08" />
        <stop offset="100%" stop-color="#090D16" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="metalMain" x1="8%" y1="6%" x2="92%" y2="94%">
        <stop offset="0%" stop-color="${metal.hi}" />
        <stop offset="22%" stop-color="${metal.mid}" />
        <stop offset="48%" stop-color="${metal.bright}" />
        <stop offset="76%" stop-color="${metal.deep}" />
        <stop offset="100%" stop-color="${metal.shadow}" />
      </linearGradient>
      <linearGradient id="metalHighlight" x1="0%" y1="0%" x2="100%" y2="30%">
        <stop offset="0%" stop-color="${metal.bright}" stop-opacity="0.2" />
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.95" />
        <stop offset="100%" stop-color="${metal.bright}" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="metalDark" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${metal.deep}" />
        <stop offset="65%" stop-color="${metal.shadow}" />
        <stop offset="100%" stop-color="#140D02" />
      </linearGradient>
      <radialGradient id="gemBodyGrad" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="${gem.hi}" />
        <stop offset="45%" stop-color="${gem.light}" />
        <stop offset="85%" stop-color="${gem.mid}" />
        <stop offset="100%" stop-color="${gem.deep}" />
      </radialGradient>
      <radialGradient id="pearlGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="45%" stop-color="#F7F2E8" />
        <stop offset="85%" stop-color="#DDD4C3" />
        <stop offset="100%" stop-color="#A89B84" />
      </radialGradient>
      <filter id="studioDropShadow" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#090D16" flood-opacity="0.28" />
      </filter>
    </defs>

    <!-- Studio surface background -->
    <rect width="800" height="800" fill="url(#studioBg)" />

    <!-- Subtle silk / stone pedestal vignette & contact shadow -->
    <ellipse cx="400" cy="568" rx="235" ry="48" fill="url(#softShadow)" />
    <ellipse cx="400" cy="552" rx="140" ry="22" fill="url(#softShadow)" opacity="0.65" />

    <!-- Clean luxury product studio render -->
    <g filter="url(#studioDropShadow)" transform="${viewTransform}">
      ${body}
    </g>
  </svg>`;
}

async function generateProceduralAngles(product, outSize = 760, isMensBand = false) {
  const render = async (angle) => {
    const svg = buildProceduralJewellerySvg(product, angle, isMensBand);
    return sharp(Buffer.from(svg))
      .resize(outSize, outSize)
      .webp({ quality: 84 })
      .toBuffer();
  };

  return {
    pedestal: await render("pedestal"),
    angle: await render("angle"),
    model: await render("model"),
    macro: await render("macro"),
  };
}

async function buildAll() {
  prepareOutputDir();
  const products = loadCatalogueProducts();

  let directPhotoCount = 0;
  let derivedPhotoCount = 0;
  let proceduralCount = 0;

  // 1. Hero Section Studio Images (1000x1000 WebP)
  console.log("Building Hero Section photography...");
  fs.writeFileSync(
    path.join(OUT_DIR, "hero-noor.webp"),
    await safeCropResize(PHOTOS.noorBand, 1080, 1080, { left: 40, top: 40, width: 1000, height: 1000 }, 1000, 1000, { quality: 88 })
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "hero-rani.webp"),
    await safeCropResize(PHOTOS.raniChoker, 1040, 1040, { left: 20, top: 20, width: 1000, height: 1000 }, 1000, 1000, { quality: 88 })
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "hero-virasat.webp"),
    await safeCropResize(PHOTOS.virasatKada, 1040, 1040, { left: 20, top: 20, width: 1000, height: 1000 }, 1000, 1000, { quality: 88 })
  );

  // 2. Curated Collections (720x480 landscape studio editorial crops)
  console.log("Building Curated Collection photography...");
  fs.writeFileSync(
    path.join(OUT_DIR, "col-noor.webp"),
    await safeCropResize(PHOTOS.noorBand, 900, 900, { left: 90, top: 210, width: 720, height: 480 }, 720, 480, { quality: 85 })
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "col-rani.webp"),
    await safeCropResize(PHOTOS.raniChoker, 900, 900, { left: 90, top: 190, width: 720, height: 480 }, 720, 480, { quality: 85 })
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "col-virasat.webp"),
    await safeCropResize(PHOTOS.virasatKada, 900, 900, { left: 90, top: 190, width: 720, height: 480 }, 720, 480, { quality: 85 })
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "col-falak.webp"),
    await safeCropResize(PHOTOS.tennisBracelet, 900, 900, { left: 90, top: 180, width: 720, height: 480 }, 720, 480, { quality: 85 })
  );

  // 3. Category Rail Circular Thumbnails (320x320)
  console.log("Building Category Rail studio thumbnails...");
  const categorySpecs = [
    ["cat-rings.webp", PHOTOS.noorBand, { left: 100, top: 120, width: 800, height: 800 }],
    ["cat-earrings.webp", PHOTOS.dropEarrings, { left: 60, top: 60, width: 880, height: 880 }],
    ["cat-necklaces.webp", PHOTOS.raniChoker, { left: 40, top: 40, width: 920, height: 920 }],
    ["cat-bracelets.webp", PHOTOS.tennisBracelet, { left: 40, top: 40, width: 920, height: 920 }],
    ["cat-bangles.webp", PHOTOS.virasatKada, { left: 40, top: 40, width: 920, height: 920 }],
    ["cat-solitaires.webp", PHOTOS.solitaireRing, { left: 40, top: 40, width: 920, height: 920 }],
    ["cat-bridal.webp", PHOTOS.raniChoker, { left: 120, top: 140, width: 760, height: 760 }],
  ];
  for (const [name, src, rect] of categorySpecs) {
    fs.writeFileSync(
      path.join(OUT_DIR, name),
      await safeCropResize(src, 1000, 1000, rect, 320, 320, { quality: 84 })
    );
  }
  // Men's Jewellery thumbnail (Platinum & Gold Band)
  const mensSvg = buildProceduralJewellerySvg(
    { id: "cat-mens", title: "Men's Platinum Gold Band", category: "rings", metal: "Platinum", purity: "18 KT", gemstone: "Diamond" },
    "pedestal",
    true
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "cat-mens.webp"),
    await sharp(Buffer.from(mensSvg)).resize(320, 320).webp({ quality: 84 }).toBuffer()
  );

  // 4. All 45 Catalogue Products + 4 PDP Angles
  console.log(`Building assets for ${products.length} catalogue products...`);
  for (const product of products) {
    const recipe = PHOTO_PRODUCT_RECIPES[product.id];
    let angles;

    if (recipe) {
      angles = await generatePhotoAngles(recipe, 760);
      if (recipe.kind === "studio-photo") {
        directPhotoCount++;
      } else {
        derivedPhotoCount++;
      }
    } else {
      angles = await generateProceduralAngles(product, 760, false);
      proceduralCount++;
    }

    // Primary card image (640x640 optimized for catalogue grid)
    const primaryCardBuf = await sharp(angles.pedestal).resize(640, 640).webp({ quality: 82 }).toBuffer();
    fs.writeFileSync(path.join(OUT_DIR, `${product.id}.webp`), primaryCardBuf);
    fs.writeFileSync(path.join(OUT_DIR, `${product.id}-pedestal.webp`), angles.pedestal);
    fs.writeFileSync(path.join(OUT_DIR, `${product.id}-angle.webp`), angles.angle);
    fs.writeFileSync(path.join(OUT_DIR, `${product.id}-model.webp`), angles.model);
    fs.writeFileSync(path.join(OUT_DIR, `${product.id}-macro.webp`), angles.macro);
  }

  // 5. Special Flagship PDP Slugs whose IDs share with different catalogue pieces
  // 5a. virasat-fluted-gold-band (DETAILED_PRODUCTS slug sharing id prod-r06)
  const flutedAngles = await generateProceduralAngles(
    {
      id: "virasat-fluted-gold-band",
      title: "Virasat Fluted Gold Band",
      category: "rings",
      metal: "Yellow Gold",
      purity: "22 KT",
      gemstone: "None",
      style: "Band",
    },
    760,
    false
  );
  fs.writeFileSync(path.join(OUT_DIR, "virasat-fluted-gold-band-pedestal.webp"), flutedAngles.pedestal);
  fs.writeFileSync(path.join(OUT_DIR, "virasat-fluted-gold-band-angle.webp"), flutedAngles.angle);
  fs.writeFileSync(path.join(OUT_DIR, "virasat-fluted-gold-band-model.webp"), flutedAngles.model);
  fs.writeFileSync(path.join(OUT_DIR, "virasat-fluted-gold-band-macro.webp"), flutedAngles.macro);

  // 5b. noor-cascade-diamond-earrings (DETAILED_PRODUCTS slug sharing id prod-e01)
  const cascadeAngles = await generatePhotoAngles(PHOTO_PRODUCT_RECIPES["noor-cascade-diamond-earrings"], 760);
  fs.writeFileSync(path.join(OUT_DIR, "noor-cascade-diamond-earrings-pedestal.webp"), cascadeAngles.pedestal);
  fs.writeFileSync(path.join(OUT_DIR, "noor-cascade-diamond-earrings-angle.webp"), cascadeAngles.angle);
  fs.writeFileSync(path.join(OUT_DIR, "noor-cascade-diamond-earrings-model.webp"), cascadeAngles.model);
  fs.writeFileSync(path.join(OUT_DIR, "noor-cascade-diamond-earrings-macro.webp"), cascadeAngles.macro);

  const totalFiles = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
  console.log("Asset generation complete!");
  console.log(`- Catalogue SKUs using direct AI studio photos: ${directPhotoCount}`);
  console.log(`- Catalogue SKUs using photo-derived metal/stone studio variants: ${derivedPhotoCount}`);
  console.log(`- Catalogue SKUs using 3D-shaded studio procedural renders: ${proceduralCount}`);
  console.log(`- Total .webp files created in app/assets/images/products/: ${totalFiles}`);
}

buildAll().catch((err) => {
  console.error(err);
  process.exit(1);
});

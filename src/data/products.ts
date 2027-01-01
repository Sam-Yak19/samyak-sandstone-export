import type { ImageKey } from "./images";

export type StoneSlug = "kandla-grey" | "autumn-brown" | "mandana-red" | "buff";
export type FormatId = "patio-packs" | "single-size-pavers" | "coping-steps" | "cobbles-setts";

export type Stone = {
  slug: StoneSlug;
  name: string;
  flag?: string;
  tagline: string;
  description: string[];
  colourNotes: string;
  finishes: string[];
  applications: string[];
  dryImage: ImageKey;
  wetImage: ImageKey;
  formats?: FormatId[];
  seoTitle: string;
  seoDescription: string;
};

export const ALL_FINISHES = [
  "Natural Riven",
  "Sawn & Honed (Matte)",
  "Shot-Blasted",
  "Sandblasted",
  "Brushed",
  "Tumbled",
];

export const stones: Stone[] = [
  {
    slug: "kandla-grey",
    name: "Kandla Grey",
    flag: "Flagship",
    tagline: "Cool silver-grey sandstone with a calm, even tone — our highest-volume export stone.",
    description: [
      "Kandla Grey is a dense, fine-grained quartzitic sandstone from the Kota–Dabi belt. Its light silver-grey face reads cool and contemporary when dry and deepens to a blue-grey when wet.",
      "We select blocks at the quarry face for consistent bed thickness and tone, then split, calibrate and finish them for patio packs, single-size paving, pool coping, steps and setts.",
    ],
    colourNotes:
      "Light to mid grey, occasional soft buff or darker veining. Deeper blue-grey when wet.",
    finishes: ["Natural Riven", "Sawn & Honed (Matte)", "Shot-Blasted", "Sandblasted", "Tumbled"],
    applications: [
      "Garden patios & terraces",
      "Pool surrounds & coping",
      "Paths, steps & treads",
      "Driveway setts & edging",
      "Commercial & public landscaping",
    ],
    dryImage: "kandlaGreyDry",
    wetImage: "kandlaGreyWet",
    seoTitle: "Kandla Grey Sandstone Exporter India | Samyak Sales Corporation",
    seoDescription:
      "Kandla Grey sandstone direct from a Rajasthan manufacturer: 22mm calibrated patio packs, sawn pavers, pool coping and setts for UK, EU and USA importers. MOQ 1 × 20ft container.",
  },
  {
    slug: "autumn-brown",
    name: "Autumn Brown",
    tagline: "Warm blended browns, tans and plum tones for traditional and country-style schemes.",
    description: [
      "Autumn Brown is a hard-wearing sandstone with a natural blend of brown, tan, plum and grey tones across every crate. It is one of the most established Indian paving colours in UK and Irish garden centres and landscaping depots.",
      "Each lot is dry-laid and wet-checked before packing so the colour blend in the crate matches what your customers expect on the ground.",
    ],
    colourNotes: "Blended browns, tans, plum and soft grey. Richer and darker when wet.",
    finishes: ["Natural Riven", "Sawn & Honed (Matte)", "Sandblasted", "Brushed", "Tumbled"],
    applications: [
      "Garden patios & terraces",
      "Paths & stepping stones",
      "Steps, treads & wall coping",
      "Driveway setts & edging",
      "Traditional & period properties",
    ],
    dryImage: "autumnBrownDry",
    wetImage: "autumnBrownWet",
    seoTitle: "Autumn Brown Sandstone Paving Manufacturer India | Samyak Sales Corporation",
    seoDescription:
      "Autumn Brown Indian sandstone paving from a direct Rajasthan manufacturer: calibrated 4-size patio packs, single sizes, coping and setts for UK, EU and USA importers.",
  },
  {
    slug: "mandana-red",
    name: "Mandana Red",
    tagline: "Earthy terracotta-red sandstone with a consistent, confident colour.",
    description: [
      "Mandana Red is a fine-grained red sandstone with an even terracotta tone. It is specified where a warm, distinctive colour is wanted — from garden terraces to public squares and pool decks.",
      "Because the colour is naturally uniform, Mandana Red works well in sawn formats and larger single sizes where tonal consistency matters.",
    ],
    colourNotes: "Even earthy red to terracotta brown. Deeper brick red when wet.",
    finishes: ["Natural Riven", "Sawn & Honed (Matte)", "Shot-Blasted", "Sandblasted", "Brushed"],
    applications: [
      "Terraces & courtyards",
      "Pool decks & coping",
      "Steps & treads",
      "Public squares & streetscapes",
      "Setts, borders & feature bands",
    ],
    dryImage: "mandanaRedDry",
    wetImage: "mandanaRedWet",
    seoTitle: "Mandana Red Sandstone Exporter Rajasthan | Samyak Sales Corporation",
    seoDescription:
      "Mandana Red sandstone from a direct Indian manufacturer: riven and sawn pavers, pool coping, steps and setts for UK, EU and USA importers. MOQ 1 × 20ft container.",
  },
  {
    slug: "buff",
    name: "Buff",
    tagline: "Warm buff sandstone for UK garden patios and single-size paving.",
    description: [
      "Buff sandstone brings warm cream, sandy beige and soft golden tones to garden paving.",
      "Available from Samyak as four-size patio packs and single-size pavers. Request photos of your actual lot to confirm the colour blend and finish before ordering.",
    ],
    colourNotes: "Warm buff, cream and sandy beige; natural shade variation between slabs.",
    finishes: ["Natural Riven", "Sawn & Honed (Matte)"],
    applications: [
      "Garden patios & terraces",
      "Paths & stepping stones",
      "Single-size garden paving",
    ],
    dryImage: "buffDry",
    wetImage: "buffWet",
    formats: ["patio-packs", "single-size-pavers"],
    seoTitle: "Buff Sandstone Patio Packs & Pavers UK | Samyak Sales Corporation",
    seoDescription:
      "Buff sandstone patio packs and single-size pavers from Samyak Sales Corporation, Rajasthan. Request actual lot photos and a dated FOB/CIF export quotation.",
  },
];

export function getStone(slug: string): Stone | undefined {
  return stones.find((s) => s.slug === slug);
}

export type Format = {
  id: FormatId;
  name: string;
  market: string;
  summary: string;
  keySizes: string;
  image: ImageKey;
};

export const formats: Format[] = [
  {
    id: "patio-packs",
    name: "Patio Packs",
    market: "UK & Ireland",
    summary: "4-size 600-series packs, 22mm calibrated, hand-dressed edges.",
    keySizes: "900×600, 600×600, 600×290, 290×290 mm",
    image: "patioPack",
  },
  {
    id: "single-size-pavers",
    name: "Single-Size Pavers",
    market: "UK, EU & USA",
    summary: "Riven or sawn single sizes and planks in metric or inch formats.",
    keySizes: '900×600, 600×600, 800×800 mm · 12"×24", 24"×24", 24"×36"',
    image: "thicknessCheck",
  },
  {
    id: "coping-steps",
    name: "Pool Coping & Steps",
    market: "USA & EU",
    summary: '2" / 50mm bullnose or rock-faced coping, steps and treads.',
    keySizes: '12"×24", 12"×36", 48"×16"',
    image: "poolCoping",
  },
  {
    id: "cobbles-setts",
    name: "Cobbles & Setts",
    market: "UK & EU",
    summary: "Hand-cut and tumbled setts made from slab offcuts.",
    keySizes: "100×100, 200×100, 135×135, 150×150, 200×150 mm",
    image: "cobbles",
  },
];

export function getFormat(id: string): Format | undefined {
  return formats.find((f) => f.id === id);
}

/** Specification rows shared by every stone detail page. */
export const sharedSpecRows: { label: string; values: string[] }[] = [
  {
    label: "Edge & Back Options",
    values: ["Hand-Dressed or Sawn edges", "Calibrated ±2mm (riven) / ±1–2mm (sawn)"],
  },
  {
    label: "UK / EU Sizes (mm)",
    values: [
      "4-Size Patio Pack: 900×600, 600×600, 600×290, 290×290",
      "Sawn Series: 600×295, 295×295",
      "Single Sizes: 900×600, 600×600, 800×800",
      "Planks: 900×150",
      "Thickness: 20 / 22mm calibrated",
    ],
  },
  {
    label: "USA Sizes (inches)",
    values: [
      'Pavers: 12"×12", 12"×24", 18"×18", 24"×24", 24"×36" in 1" / 1.25"',
      'Coping & Steps: 12"×24", 12"×36", 48"×16" in 2" / 50mm Bullnose or Rock-Faced',
    ],
  },
];

export const NATURAL_VARIATION_DISCLAIMER =
  "Sandstone is a natural material. Colour, veining, texture and fossil markings vary from slab to slab and lot to lot, and stone looks darker when wet. Pre-shipment photos and video of your actual lot are shared for approval before packing.";

export const patioPack = {
  title: "UK 4-Size Patio Pack",
  summary: "Standard 60-pc crate (~18.19 sq.m actual stone / ~18.9 sq.m laid coverage)",
  thickness: "22mm calibrated",
  rows: [
    { size: "900×600 mm", pieces: 16 },
    { size: "600×600 mm", pieces: 16 },
    { size: "600×290 mm", pieces: 16 },
    { size: "290×290 mm", pieces: 12 },
  ],
};

export const cobbleSpecs = [
  { size: "100×100 & 200×100 mm", thickness: "25–35mm", use: "Walkways & garden paths" },
  { size: "100×100 & 200×100 mm", thickness: "40–60mm", use: "Driveways" },
  {
    size: "135×135, 150×150, 200×150 mm",
    thickness: "50mm",
    use: "Driveways, borders & feature bands",
  },
];

export function supportsFormat(stone: Stone, format: string): boolean {
  return (stone.formats ?? formats.map((f) => f.id)).some((id) => id === format);
}

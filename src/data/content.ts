import { company } from "@/config/company";

export const faqs: { q: string; a: string }[] = [
  {
    q: "Are you a manufacturer or trader?",
    a: `We are a direct manufacturer and exporter based in the Kota–Dabi stone belt of Rajasthan. Blocks are selected at the quarry face, split by our 15 in-house artisans, and machine-finished at dedicated partner units under our own QC supervision. You deal with ${company.contactPerson}, ${company.contactRole}, not a broker.`,
  },
  {
    q: "What is your MOQ and can I mix colors?",
    a: `Our minimum order is ${company.moq}. You are welcome to mix up to 3 stone colors or formats in one container — for example Kandla Grey patio packs, Autumn Brown patio packs and setts.`,
  },
  {
    q: "What finishes & thicknesses do you supply?",
    a: "Natural Riven, Sawn & Honed (Matte), Shot-Blasted, Sandblasted, Brushed and Tumbled. Paving is typically 20 or 22mm calibrated for the UK and EU, 1\" or 1.25\" for the USA, and 2\" / 50mm for coping and steps. Setts run from 25mm to 60mm depending on use.",
  },
  {
    q: "How do UK 290mm patio packs work?",
    a: "The 600-series pack uses four sizes — 900×600, 600×600, 600×290 and 290×290 mm — sized so that two smaller pieces plus a joint equal one larger piece. A standard 60-piece crate holds 16 + 16 + 16 + 12 pieces: about 18.19 sq.m of actual stone, or about 18.9 sq.m laid coverage with joints.",
  },
  {
    q: "How are slabs packed for sea transit?",
    a: "Slabs are packed vertically on edge in seasoned, bark-free, heat-treated wooden crates with the IPPC stamp (ISPM-15), lined with EPE foam and polythene and secured with PET strapping. A crate weighs about 1,000–1,050 kg gross, with about 25–26 crates per 20ft container.",
  },
  {
    q: "How do I get physical samples?",
    a: `We send sample boxes of ${company.samplePolicy}`,
  },
  {
    q: "What are your lead time & payment terms?",
    a: `Lead time is ${company.leadTime}. Payment: ${company.paymentTerms}. We quote ${company.tradeTerms}. Pricing is given only by dated FOB/CIF quotation.`,
  },
];

export const marketTable = [
  {
    market: "UK & Ireland",
    colours: "Kandla Grey, Autumn Brown, Buff",
    sizes: "4-size patio packs 900×600 / 600×600 / 600×290 / 290×290 mm, 22mm calibrated; sawn 600×295 mm",
    applications: "Garden patios, paths, driveway setts",
    ports: "Felixstowe, Southampton",
  },
  {
    market: "USA",
    colours: "Kandla Grey, Autumn Brown, Mandana Red",
    sizes: "Pavers 12\"×24\", 24\"×24\", 24\"×36\" in 1\" / 1.25\"; coping & treads in 2\"",
    applications: "Pool decks & coping, patios, steps",
    ports: "New York/NJ, Savannah, Houston",
  },
  {
    market: "Germany & Wider Europe",
    colours: "Kandla Grey, Mandana Red",
    sizes: "600×600, 800×800, 900×600 mm; planks 900×150 mm; setts 100×100 mm",
    applications: "Terraces, public squares, garden paths",
    ports: "Hamburg, Rotterdam, Antwerp",
  },
];

export const qcSteps = [
  {
    title: "Single-Belt Quarry Sourcing",
    text: "Blocks for one order come from one belt (Parana or Bijolia), selected at the quarry face, so tone and bedding stay consistent across the container.",
  },
  {
    title: "Dry-Lay & Wet-Shade Inspection",
    text: "Slabs are laid out dry, then wetted, to check the colour blend and reject off-shade or heavily banded pieces before finishing.",
  },
  {
    title: "4-Corner Thickness & Diagonal Check",
    text: "Thickness is measured at all four corners and diagonals are checked for squareness against the order tolerance.",
  },
  {
    title: "Acoustic Crack Testing",
    text: "Each slab is tapped and listened to; a dull note indicates a hidden hairline crack and the piece is set aside.",
  },
  {
    title: "Pre-Shipment Buyer Photo/Video Approval",
    text: "You receive photos and video of your actual lot — dry, wet and crated — and approve it before the container is stuffed.",
  },
];

export const certificates = [
  {
    title: "GST Registration",
    status: "Active — Upload PDF",
    note: "Goods & Services Tax registration for Samyak Sales Corporation, Kota, Rajasthan.",
    group: "core",
  },
  {
    title: "Importer-Exporter Code (IEC)",
    status: "Upload / Pending Slot",
    note: "DGFT Importer-Exporter Code required for all export shipments from India.",
    group: "core",
  },
  {
    title: "CAPEXIL RCMC Membership",
    status: "Upload / Pending Slot",
    note: "Registration-Cum-Membership Certificate with the export promotion council covering natural stone.",
    group: "core",
  },
  {
    title: "ISPM-15 Heat-Treatment Partner Certification",
    status: "Supplied Per Shipment",
    note: "Heat-treatment certificate and IPPC stamp details for the wooden crates used in your container.",
    group: "core",
  },
  {
    title: "ISO 9001:2015",
    status: "Optional Future Audit Slot",
    note: "Reserved for a quality management system certificate if and when an audit is completed.",
    group: "future",
  },
  {
    title: "NABL / BS EN 1341 Lab Report",
    status: "Optional Future Audit Slot",
    note: "Reserved for independent laboratory test reports. Lot-specific reports are available on request.",
    group: "future",
  },
  {
    title: "Ethical Sourcing Audit",
    status: "Optional Future Audit Slot",
    note: "Reserved for a third-party ethical sourcing or social compliance audit report.",
    group: "future",
  },
] as const;

/** Layout placeholders only — no real or invented customer names. */
export const testimonialSlots = [
  { region: "UK & Ireland", role: "Wholesale importer / landscaping depot" },
  { region: "USA", role: "Hardscape distributor" },
  { region: "Germany & Wider Europe", role: "Natural stone importer" },
];

/**
 * Single source of truth for company details.
 * Edit values here and they update across the whole website.
 */

/** Set to false to hide every "Draft Slot" badge on certificate and testimonial cards. */
export const SHOW_DRAFT_BADGES = true;

export const DRAFT_DOCUMENT_LABEL = "Draft Slot — Replace with Verified Document/Quote Before Launch";
export const DRAFT_TESTIMONIAL_LABEL = "Sample Layout — Replace With Verified Importer Quotes";

export const company = {
  name: "Samyak Sales Corporation",
  shortName: "Samyak",
  tagline: "Natural Stone Manufacturers",
  contactPerson: "Samyak Jain",
  contactRole: "Head of Exports",
  phoneDisplay: "+91-6377425971",
  phoneHref: "tel:+916377425971",
  whatsappNumber: "916377425971",
  email: "exports@samyaksales.com", // placeholder until live
  domain: "www.samyaksales.com", // placeholder until registered
  instagramHandle: "@samyaksales", // placeholder
  instagramUrl: "https://www.instagram.com/samyaksales",
  linkedinLabel: "linkedin.com/company/samyaksales", // placeholder
  linkedinUrl: "https://www.linkedin.com/company/samyaksales",
  address: "76, New Hadoti Stone Mandi, Kota, Rajasthan, India",
  stoneBelt: "Kota–Dabi (Parana & Bijolia Belts), Rajasthan, India",
  ports: "Mundra Port / Nhava Sheva Port, India",
  portsShort: "Mundra & Nhava Sheva",
  moq: "1 × 20ft Container",
  moqNote: "Mixed up to 3 stone colors or formats welcome",
  capacity: "150,000 sq. ft (~14,000 sq.m) / Month",
  experience: "35+ Years Stone Belt Heritage",
  team: "15 Skilled Natural-Split Artisans + Dedicated Partner Machine-Finishing Units",
  leadTime: "15–20 working days per 20ft container (from order confirmation & deposit)",
  tradeTerms: "EXW Factory, FOB Mundra / Nhava Sheva, CFR, CIF Destination Port (Incoterms® 2020)",
  paymentTerms: "T/T (30% advance, 70% against Bill of Lading copy) or Irrevocable L/C at Sight",
  hsCodes: [
    { code: "6802 99 00", label: "Worked Sandstone" },
    { code: "2516 20 00", label: "Trimmed / Rough" },
  ],
  // TODO: confirm real office hours
  businessHours: "Monday – Saturday, 10:00 – 19:00 IST (GMT+5:30)",
  samplePolicy:
    "100×100 or 150×150 mm sets, 2–3 pcs/stone, dispatched via DHL/FedEx in 3–4 working days; stone free, buyer covers courier or shares account — credited on first container.",
  /** Placeholder path — drop the real catalogue PDF into /public with this name, or change the path. */
  cataloguePdf: "/catalogue-placeholder.pdf",
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Samyak Sales Corporation, I am an importer and would like a FOB/CIF quotation for Indian sandstone. Company: ___ | Country: ___ | Stone & format: ___ | Quantity (20ft containers): ___";

/** Click-to-chat link with a pre-filled message. */
export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

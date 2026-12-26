# Samyak Sandstone Export

ROLE & GOAL
Build a modern, high-converting, multi-page B2B export website for "Samyak Sales Corporation" — a direct manufacturer and exporter of Indian natural sandstone based in Kota–Dabi, Rajasthan, India, supplying wholesale importers, regional landscaping depots, and hardscape distributors in the UK, Europe, and USA.

Design inspiration & conversion architecture: Inspired by leading Indian stone exporters like Regatta Universal Exports (clear manufacturer positioning, upfront MOQ, country-specific UK/USA/Europe buyer table, dedicated Quality/Packing/Certificates pages, FAQ accordion, CSR/ethical section, buyer testimonials layout, and instant WhatsApp/RFQ inquiry access) — upgraded with a cleaner, calmer, luxury European architectural aesthetic.

STRICT CONTENT & CREDIBILITY RULES
1. NEVER use the word "Trading" anywhere (we are a direct manufacturer & exporter).
2. NEVER use the word "Polished" for sandstone (always use "Sawn & Honed (Matte)").
3. NEVER display any prices anywhere on the website (pricing is strictly via dated FOB/CIF quotations).
4. NEVER fabricate or display fake ISO, CE, TÜV SÜD, or One Star Export House certificate numbers/logos, and NEVER invent fake customer names/reviews. For Certificates and Testimonials in this replica preview, render clean, realistic UI cards clearly tagged "Draft Slot — Replace with Verified Document/Quote Before Launch" (with an easy flag `SHOW_DRAFT_BADGES = true` in a config file so I can hide or update them later).
5. Use international number formatting (`150,000 sq. ft`, NOT `1,50,000`).
6. Copyright year must dynamically use `new Date().getFullYear()`.

BRAND IDENTITY & CONTACT CONFIG (PUT IN `src/config/company.ts` SO I CAN EDIT IN 1 PLACE)
- Company Name: Samyak Sales Corporation
- Tagline: Natural Stone Manufacturers
- Contact Person: Samyak Jain — Head of Exports
- Phone / WhatsApp: +91-6377425971 (click-to-chat link: https://wa.me/916377425971)
- Export Email (placeholder until live): exports@samyaksales.com
- Domain (placeholder until registered): www.samyaksales.com
- Socials (placeholders): @samyaksales (Instagram) | linkedin.com/company/samyaksales
- Address: 76, New Hadoti Stone Mandi, Kota, Rajasthan, India
- Stone Belt: Kota–Dabi (Parana & Bijolia Belts), Rajasthan, India
- Port of Loading: Mundra Port / Nhava Sheva Port, India
- MOQ: 1 × 20ft Container (Mixed up to 3 stone colors or formats welcome)
- Production Capacity: 150,000 sq. ft (~14,000 sq.m) / Month
- Experience: 35+ Years Stone Belt Heritage
- In-House Team: 15 Skilled Natural-Split Artisans + Dedicated Partner Machine-Finishing Units
- Lead Time: 15–20 working days per 20ft container (from order confirmation & deposit)
- Trade Terms: EXW Factory, FOB Mundra / Nhava Sheva, CFR, CIF Destination Port (Incoterms® 2020)
- Payment Terms: T/T (30% advance, 70% against Bill of Lading copy) or Irrevocable L/C at Sight
- HS Export Codes: 6802 99 00 (Worked Sandstone) / 2516 20 00 (Trimmed / Rough)

VISUAL DESIGN SYSTEM
- Palette: Pure White (#FFFFFF), Soft Warm Stone (#F8F7F4), Deep Charcoal (#22252A), Terracotta Sandstone Accent (#B5654D), Muted Slate Gray (#6D7076).
- Typography: Google Fonts 'Montserrat' (Semi-Bold/Bold for headings & eyebrows) + 'Open Sans' (Regular/Semi-Bold for body text & hairline specification tables).
- Mood: Luxury European architectural stone catalogue — sharp corners or subtle 2–4px radius, generous whitespace, hairline borders (#CFCAC1), high contrast, crisp desktop & mobile responsiveness.
- Persistent UI elements:
  - Slim top utility bar (charcoal): "MOQ: 1 × 20ft Container | Port: Mundra & Nhava Sheva | exports@samyaksales.com | +91-6377425971"
  - Sticky clean navbar with logo mark ("SJ" minimalist monogram + "SAMYAK SALES CORPORATION / Natural Stone Manufacturers"), links: Home, About Us, Products (dropdown: Kandla Grey, Autumn Brown, Mandana Red, Patio Packs, Coping & Steps, Cobbles), Quality & Packing, Certificates, Contact — plus primary terracotta CTA button "Request Quote".
  - Floating bottom-right WhatsApp button (green or charcoal with WhatsApp icon) opening a pre-filled WhatsApp inquiry message.

IMAGE STRATEGY (ROYALTY-FREE PLACEHOLDERS ONLY — NO COMPETITOR SCRAPING)
- Do NOT scrape or link images from competitor websites (Regatta, London Stone, etc.).
- Create a single centralized image config file (`src/data/images.ts`) mapping every visual slot (hero patio paving, quarry/artisan yard, Kandla Grey dry & wet, Autumn Brown dry & wet, Mandana Red dry & wet, 4-size patio pack, bullnose pool coping, cobbles/setts, slab thickness tape check, wooden export crate/pallet loading, container shipping port, sample box).
- Populate each slot with realistic, high-resolution, royalty-free commercial-safe photos (e.g., valid Unsplash/Pexels URLs depicting grey/brown/red natural sandstone paving, stone masonry, garden patios, cobbles, wooden shipping crates, and shipping containers) — verify images actually load cleanly with zero broken links. Add clean CSS `object-cover` framing and an easy comment next to each URL (`// TODO: Replace with real Samyak Kota–Dabi daylight photo`) so I can swap my own photos later without touching layout code.
- Include a clean disclaimer on stone product cards: "Representative natural stone imagery. Real lot photos & video shared prior to packing."

PAGES & SECTIONS TO BUILD

1. HOME PAGE (`/`)
   - Full-width Architectural Hero: Headline "Direct Manufacturer & Exporter of Indian Natural Sandstone", subheadline "Dense, frost-resistant Kandla Grey, Autumn Brown & Mandana Red paving slabs, patio packs, pool coping & cobbles from Rajasthan's Kota–Dabi belt to UK, EU & USA importers." Buttons: "Request FOB/CIF Quote" + "Order Physical Sample Box".
   - Trust Strip (4 clean metric blocks): 35+ Years Stone Belt Heritage | 150,000 sq. ft (~14,000 sq.m)/Month | MOQ: 1 × 20ft Container | Adults-Only Ethical Yard.
   - Core Sandstone Varieties (3 sleek cards linking to dedicated detail pages): Kandla Grey (Flagship), Autumn Brown, Mandana Red — each with photo, short tagline, finishes badge list, and "View Full Specs →".
   - Export Formats Showcase (3 cards): UK 4-Size Patio Packs (600-Series), USA/EU Pool Coping, Steps & Sawn Pavers, Natural Cobbles & Setts.
   - Why Partner With Samyak (Regatta-inspired 4-pillar grid): Quarry-Face Selection (Parana & Bijolia Belts), In-House + Dedicated Finishing Units, 5-Step Strict Export QC, ISPM-15 Packing & On-Time Mundra Dispatch.
   - Market Comparison Table ("Sandstone for UK, USA & Europe Buyers"): Side-by-side table comparing Market (UK & Ireland | USA | Germany & Wider Europe), Popular Colours, Key Sizes/Units (mm vs. inches), Top Applications, and Common Destination Ports (Felixstowe, Southampton | New York/NJ, Savannah, Houston | Hamburg, Rotterdam, Antwerp). Note: "Standard import duties apply — confirm current rates with your customs broker."
   - Certificates & Compliance Preview strip (clean link to `/certificates` with draft placeholder badges: GST & Current Account Ready, IEC Ready Slot, CAPEXIL RCMC Slot, ISPM-15 HT Partner Certified).
   - Ethical Operations & Community Commitment banner (adults-only, fair wages, safe dust-controlled yard practices, stone offcut upcycling into cobbles).
   - Buyer Testimonials layout (3 realistic card slots clearly labeled "Sample Layout — Replace With Verified Importer Quotes").
   - Interactive FAQ Accordion (7 B2B questions: Are you a manufacturer or trader? What is your MOQ and can I mix colors? What finishes & thicknesses do you supply? How do UK 290mm patio packs work? How are slabs packed for sea transit? How do I get physical samples? What are your lead time & payment terms?).
   - Final Charcoal RFQ CTA Banner + Comprehensive Footer.

2. ABOUT US PAGE (`/about`)
   - Story rooted in Kota–Dabi region (35+ years), proximity to Parana & Bijolia veins, direct quarry selection vs. brokers.
   - Production setup clearly and honestly explained: 15 in-house natural-split artisans + dedicated local partner units for calibration, edge sawing, shot-blasting, sandblasting, bullnosing & tumbling under our QC supervision.
   - Capacity breakdown, Ethical & Safe Yard Practices, Offcut Sustainability (turning slab offcuts into cobbles/setts), and Mundra/Nhava Sheva shipping proximity.

3. PRODUCTS OVERVIEW (`/products`) + INDIVIDUAL PRODUCT DETAIL PAGES (`/products/kandla-grey`, `/products/autumn-brown`, `/products/mandana-red`)
   - Filterable overview by Stone Color and Format (Patio Packs, Single-Size Pavers, Pool Coping & Steps, Cobbles & Setts).
   - Each stone detail page includes: Dry Surface + Wet Surface side-by-side gallery, description, hairline Specification Table covering Available Finishes (Natural Riven, Sawn & Honed Matte, Shot-Blasted, Sandblasted, Brushed, Tumbled), Edge & Back Options (Hand-Dressed/Sawn, Calibrated ±2mm riven / ±1–2mm sawn), UK/EU Sizes in mm (4-Size Patio Pack 900×600, 600×600, 600×290, 290×290; Sawn Series 600×295, 295×295; Single 900×600, 600×600, 800×800; Planks 900×150; 20/22mm calibrated), USA Sizes in inches (Pavers 12"×12", 12"×24", 18"×18", 24"×24", 24"×36" in 1"/1.25"; Coping & Steps 12"×24", 12"×36", 48"×16" in 2"/50mm Bullnose or Rock-Faced), Applications, Natural Variation Disclaimer, and a pre-filled "Request Quote for [Stone Name]" button.
   - UK 4-Size Patio Pack Breakdown Card: Standard 60-pc crate (~18.19 sq.m actual stone / ~18.9 sq.m laid coverage): 900×600 (16), 600×600 (16), 600×290 (16), 290×290 (12) — 22mm calibrated.
   - Cobbles & Setts spec box: 100×100 & 200×100 mm (25–35mm walkways, 40–60mm driveways); also 135×135, 150×150, 200×150 mm (50mm thick).

4. QUALITY & PACKAGING PAGE (`/quality-packaging`)
   - 5-Step Strict Export QC timeline: (1) Single-Belt Quarry Sourcing, (2) Dry-Lay & Wet-Shade Inspection, (3) 4-Corner Thickness & Diagonal Check, (4) Acoustic Crack Testing, (5) Pre-Shipment Buyer Photo/Video Approval.
   - ISPM-15 Packaging specs: Seasoned bark-free HT wooden crates with official IPPC stamp & certificate, vertical on-edge packing, EPE foam + polythene liner, PET strapping, ~1,000–1,050 kg gross/crate, ~25–26 crates per 20ft container (~455–480 sq.m for 22mm pavers | ~27 MT max gross payload).
   - Trade & Compliance Reference box: HS Codes (`6802 99 00` Worked Sandstone / `2516 20 00` Trimmed/Rough), indicative dense quartzitic sandstone properties, and note that independent NABL / BS EN 1341 test reports are available on request.
   - Include a downloadable "Export Catalogue (PDF)" button linked to a placeholder path `/catalogue-placeholder.pdf` (configured in `company.ts`).

5. CERTIFICATES & COMPLIANCE PAGE (`/certificates`)
   - Clean grid of document/registration cards designed to host real certificate PDFs/scans later:
     - GST Registration (Active — Upload PDF)
     - Importer-Exporter Code / IEC (Upload / Pending Slot)
     - CAPEXIL RCMC Membership (Upload / Pending Slot)
     - ISPM-15 Heat-Treatment Partner Certification (Supplied Per Shipment)
     - Optional Future Audit Slots: ISO 9001:2015 | NABL / BS EN 1341 Lab Report | Ethical Sourcing Audit
   - Short section explaining "Why Documentation & Transparency Matter to B2B Importers."

6. CONTACT & RFQ PAGE (`/contact`)
   - Clean 2-column layout: Left = Complete **B2B Request for Quote (RFQ) Form** (Company Name, Country, Contact Name, Work Email, WhatsApp/Phone, Stone Selection multi-select, Format & Thickness, Quantity in 20ft containers, Preferred Incoterm EXW/FOB/CFR/CIF + Destination Port, Sample Box Request checkbox, Message). Submitting shows a polished confirmation screen and formats a ready-to-send `mailto:` + WhatsApp summary button so it works immediately even without a backend.
   - Right = Samyak Jain contact details, clickable WhatsApp/Email, Kota Mandi address, Ports of Loading, Business Hours (IST), and Sample Box Policy ("100×100 or 150×150 mm sets, 2–3 pcs/stone, dispatched via DHL/FedEx in 3–4 working days; stone free, buyer covers courier or shares account — credited on first container").

TECHNICAL QUALITY
- React + TypeScript + Tailwind CSS (clean modular components).
- SEO meta tags & Open Graph tags per page targeting keywords like "Kandla Grey sandstone exporter India", "Indian sandstone manufacturer Rajasthan", "22mm calibrated patio packs supplier UK".
- Smooth subtle scroll animations, fast load, mobile-first hamburger menu, clean accessible contrast.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://samyak-sandstone-export.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fb282623-60f8-4c5c-98ee-5896c717a213).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

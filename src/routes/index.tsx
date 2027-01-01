import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CtaBanner, DraftBadge, SectionHeading } from "@/components/site/blocks";
import { StoneImage } from "@/components/site/StoneImage";
import { Reveal } from "@/components/site/Reveal";
import { btnOnDark, btnPrimary, textLink } from "@/components/site/styles";
import { DRAFT_DOCUMENT_LABEL, DRAFT_TESTIMONIAL_LABEL } from "@/config/company";
import { faqs, marketTable, testimonialSlots } from "@/data/content";
import { heroVideoSrc, IMAGE_DISCLAIMER, images } from "@/data/images";
import { formats, stones } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Indian Sandstone Manufacturer Rajasthan | Samyak Sales Corporation" },
      {
        name: "description",
        content:
          "Direct manufacturer and exporter of Kandla Grey, Autumn Brown, Mandana Red and Buff sandstone: 22mm calibrated patio packs, pool coping and cobbles for UK, EU and USA importers.",
      },
      {
        property: "og:title",
        content: "Indian Sandstone Manufacturer Rajasthan | Samyak Sales Corporation",
      },
      {
        property: "og:description",
        content:
          "Direct manufacturer and exporter of Kandla Grey, Autumn Brown, Mandana Red and Buff sandstone: 22mm calibrated patio packs, pool coping and cobbles for UK, EU and USA importers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const trust = [
  "35+ Years Stone Belt Heritage",
  "150,000 sq. ft (~14,000 sq.m)/Month",
  "MOQ: 1 × 20ft Container",
  "Adults-Only Ethical Yard",
];
const pillars = [
  [
    "Quarry-Face Selection",
    "Blocks chosen directly in the Parana & Bijolia belts, not through brokers.",
  ],
  [
    "In-House + Dedicated Finishing Units",
    "15 natural-split artisans plus partner machine units under our QC supervision.",
  ],
  [
    "5-Step Strict Export QC",
    "Shade, thickness, diagonal and crack checks before your photo/video approval.",
  ],
  [
    "ISPM-15 Packing & On-Time Mundra Dispatch",
    "Heat-treated crates, on-edge packing and planned port dispatch.",
  ],
] as const;
const compliance = [
  "GST & Current Account Ready",
  "IEC Ready Slot",
  "CAPEXIL RCMC Slot",
  "ISPM-15 HT Partner Certified",
];

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-charcoal text-charcoal-foreground">
        {heroVideoSrc ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={images.heroPatio.src}
            aria-hidden="true"
            className="absolute inset-0 -z-20 size-full object-cover"
          >
            <source src={heroVideoSrc} type="video/mp4" />
          </video>
        ) : (
          <img
            src={images.heroPatio.src}
            alt=""
            fetchPriority="high"
            width={1792}
            height={1008}
            className="absolute inset-0 -z-20 size-full object-cover"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-charcoal/65" />
        <div className="container-site py-24 md:py-36">
          <p className="eyebrow">Kota–Dabi, Rajasthan · Direct Manufacturer</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold sm:text-5xl md:text-6xl">
            Direct Manufacturer &amp; Exporter of Indian Natural Sandstone
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
            Kandla Grey, Autumn Brown &amp; Mandana Red paving, coping and cobbles, plus Buff
            sandstone patio packs and single-size pavers from Rajasthan's Kota–Dabi belt to UK, EU
            &amp; USA importers.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className={btnPrimary}>
              Request FOB/CIF Quote
            </Link>
            <Link to="/contact" className={btnOnDark}>
              Order Physical Sample Box
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-stone">
        <ul className="container-site grid grid-cols-2 lg:grid-cols-4">
          {trust.map((t) => (
            <li
              key={t}
              className="border-border px-2 py-7 text-center font-display text-sm font-semibold lg:border-l lg:first:border-l-0"
            >
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-site py-20">
        <SectionHeading
          eyebrow="Core Varieties"
          title="Four sandstone colours, selected for your market"
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stones.map((s) => (
            <Reveal key={s.slug}>
              <Link
                to="/products/$slug"
                params={{ slug: s.slug }}
                className="group block border border-border bg-card"
              >
                <StoneImage imageKey={s.dryImage} />
                <div className="p-6">
                  <h3 className="text-xl">
                    {s.name} {s.flag ? <span className="eyebrow ml-2">{s.flag}</span> : null}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.tagline}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {s.finishes.map((f) => (
                      <li key={f} className="rounded-sm border border-border px-2 py-0.5 text-xs">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className={`${textLink} mt-5`}>
                    View Full Specs <ArrowRight className="size-3.5" />
                  </p>
                  <p className="mt-4 text-[0.7rem] text-muted-foreground">{IMAGE_DISCLAIMER}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-stone py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Export Formats" title="Packed for your market" />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {formats
              .filter((f) => f.id !== "single-size-pavers")
              .map((f) => (
                <Link
                  key={f.id}
                  to="/products"
                  search={{ format: f.id }}
                  className="block border border-border bg-card"
                >
                  <img
                    src={images[f.image].src}
                    alt={images[f.image].alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-6">
                    <p className="eyebrow">{f.market}</p>
                    <h3 className="mt-2 text-lg">{f.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{f.summary}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionHeading
          eyebrow="Why Partner With Samyak"
          title="One accountable manufacturer from quarry face to port"
        />
        <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(([title, text], i) => (
            <div key={title} className="bg-card p-6">
              <p className="eyebrow">0{i + 1}</p>
              <h3 className="mt-3 text-base">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-stone py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Market Guide" title="Sandstone for UK, USA & Europe Buyers" />
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[46rem] text-left text-sm">
              <thead>
                <tr className="border-y border-border font-display text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {[
                    "Market",
                    "Popular Colours",
                    "Key Sizes / Units",
                    "Top Applications",
                    "Common Destination Ports",
                  ].map((h) => (
                    <th key={h} scope="col" className="py-3 pr-4 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {marketTable.map((r) => (
                  <tr key={r.market} className="border-b border-border align-top">
                    <th scope="row" className="py-4 pr-4 font-semibold">
                      {r.market}
                    </th>
                    <td className="py-4 pr-4">{r.colours}</td>
                    <td className="py-4 pr-4">{r.sizes}</td>
                    <td className="py-4 pr-4">{r.applications}</td>
                    <td className="py-4">{r.ports}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Standard import duties apply — confirm current rates with your customs broker.
          </p>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionHeading
          eyebrow="Certificates & Compliance"
          title="Documents importers ask for, in one place"
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {compliance.map((c) => (
            <li key={c} className="border border-border p-5">
              <p className="font-display text-sm font-semibold">{c}</p>
              <DraftBadge label={DRAFT_DOCUMENT_LABEL} className="mt-3" />
            </li>
          ))}
        </ul>
        <Link to="/certificates" className={`${textLink} mt-6`}>
          View Certificates <ArrowRight className="size-3.5" />
        </Link>
      </section>

      <section className="bg-charcoal py-16 text-charcoal-foreground">
        <div className="container-site">
          <p className="eyebrow">Ethical Operations & Community Commitment</p>
          <h2 className="mt-3 max-w-3xl text-2xl md:text-3xl">
            Adults-only yard, fair wages, safe dust-controlled practices, and slab offcuts upcycled
            into cobbles.
          </h2>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionHeading eyebrow="Buyer Testimonials" title="What importers say" />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonialSlots.map((t) => (
            <figure key={t.region} className="border border-border p-6">
              <DraftBadge label={DRAFT_TESTIMONIAL_LABEL} />
              <blockquote className="mt-4 text-sm italic leading-relaxed text-muted-foreground">
                Verified importer quote will appear here.
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold">
                {t.role} · {t.region}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-stone py-20">
        <div className="container-site max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions importers ask first" />
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="font-display text-base font-semibold">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

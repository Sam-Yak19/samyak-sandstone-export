import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";

import { CtaBanner, PageHero, SectionHeading, SpecTable } from "@/components/site/blocks";
import { btnOutline } from "@/components/site/styles";
import { company } from "@/config/company";
import { qcSteps } from "@/data/content";
import { images } from "@/data/images";

export const Route = createFileRoute("/quality-packaging")({
  head: () => ({
    meta: [
      { title: "Quality & Packaging | ISPM-15 Sandstone Export Packing | Samyak Sales Corporation" },
      { name: "description", content: "5-step export QC and ISPM-15 heat-treated crate packing for Indian sandstone shipped from Mundra and Nhava Sheva." },
      { property: "og:title", content: "Quality & Packaging | ISPM-15 Sandstone Export Packing | Samyak Sales Corporation" },
      { property: "og:description", content: "5-step export QC and ISPM-15 heat-treated crate packing for Indian sandstone shipped from Mundra and Nhava Sheva." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Quality,
});

function Quality() {
  return (
    <>
      <PageHero eyebrow="Quality & Packing" title="5-step export QC and sea-worthy ISPM-15 packing" intro="Every lot is checked and approved by you on photo and video before the container is loaded." />
      <section className="container-site py-20">
        <SectionHeading eyebrow="Quality Control" title="5-Step Strict Export QC" />
        <ol className="mt-10 border-l border-border">
          {qcSteps.map((s, i) => (
            <li key={s.title} className="relative pb-8 pl-8">
              <span className="absolute -left-4 flex size-8 items-center justify-center rounded-full bg-primary font-display text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="text-lg">{s.title}</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="border-y border-border bg-stone py-20">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div className="grid gap-4">
            <img src={images.exportCrate.src} alt={images.exportCrate.alt} loading="lazy" className="aspect-[3/2] w-full object-cover" />
            <img src={images.containerPort.src} alt={images.containerPort.alt} loading="lazy" className="aspect-[3/2] w-full object-cover" />
          </div>
          <div>
            <SectionHeading eyebrow="Packaging" title="ISPM-15 Packaging Specs" />
            <div className="mt-8">
              <SpecTable
                rows={[
                  { label: "Crates", values: "Seasoned bark-free HT wooden crates with official IPPC stamp & certificate" },
                  { label: "Packing", values: "Vertical on-edge packing, EPE foam + polythene liner, PET strapping" },
                  { label: "Crate Weight", values: "~1,000–1,050 kg gross per crate" },
                  { label: "Per 20ft Container", values: "~25–26 crates (~455–480 sq.m for 22mm pavers | ~27 MT max gross payload)" },
                ]}
              />
            </div>
            <h3 className="mt-10 text-xl">Trade & Compliance Reference</h3>
            <div className="mt-4">
              <SpecTable
                rows={[
                  { label: "HS Codes", values: company.hsCodes.map((h) => `${h.code} (${h.label})`).join(" / ") },
                  { label: "Stone Type", values: "Dense quartzitic sandstone; indicative properties shared with each quotation" },
                  { label: "Test Reports", values: "Independent NABL / BS EN 1341 test reports are available on request" },
                ]}
              />
            </div>
            <a href={company.cataloguePdf} download className={`${btnOutline} mt-8`}>
              <Download className="size-4" /> Export Catalogue (PDF)
            </a>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

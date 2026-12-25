import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";

import { CtaBanner, DraftBadge, PageHero, SectionHeading } from "@/components/site/blocks";
import { DRAFT_DOCUMENT_LABEL } from "@/config/company";
import { certificates } from "@/data/content";

export const Route = createFileRoute("/certificates")({
  head: () => ({
    meta: [
      { title: "Certificates & Compliance | Samyak Sales Corporation" },
      { name: "description", content: "Registration and compliance documents for Samyak Sales Corporation, Indian sandstone manufacturer and exporter." },
      { property: "og:title", content: "Certificates & Compliance | Samyak Sales Corporation" },
      { property: "og:description", content: "Registration and compliance documents for Samyak Sales Corporation, Indian sandstone manufacturer and exporter." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Certificates,
});

function Certificates() {
  return (
    <>
      <PageHero eyebrow="Certificates & Compliance" title="Registrations and documents, shown openly" intro="Each card below is a slot for the real document. Nothing is shown as certified until the verified scan is uploaded." />
      <section className="container-site py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c) => (
            <article key={c.title} className="flex flex-col border border-border p-6">
              <FileText className="size-7 text-primary" />
              <h2 className="mt-4 text-lg">{c.title}</h2>
              <p className="mt-1 font-display text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{c.status}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{c.note}</p>
              <DraftBadge label={DRAFT_DOCUMENT_LABEL} className="mt-4" />
            </article>
          ))}
        </div>
        <SectionHeading
          className="mt-20"
          eyebrow="Transparency"
          title="Why Documentation & Transparency Matter to B2B Importers"
          intro="Importers carry the customs, quality and reputational risk of every container. Clear registrations, heat-treatment certificates per shipment and lot-specific test reports let your team clear cargo without delays and answer your own customers with confidence."
        />
      </section>
      <CtaBanner />
    </>
  );
}

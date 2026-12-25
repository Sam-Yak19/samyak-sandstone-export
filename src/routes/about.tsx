import { createFileRoute } from "@tanstack/react-router";

import { CtaBanner, PageHero, SpecTable } from "@/components/site/blocks";
import { company } from "@/config/company";
import { images } from "@/data/images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Indian Sandstone Manufacturer Rajasthan | Samyak Sales Corporation" },
      { name: "description", content: "35+ years in the Kota–Dabi stone belt: direct quarry selection, in-house natural-split artisans and supervised partner finishing units." },
      { property: "og:title", content: "About Us | Indian Sandstone Manufacturer Rajasthan | Samyak Sales Corporation" },
      { property: "og:description", content: "35+ years in the Kota–Dabi stone belt: direct quarry selection, in-house natural-split artisans and supervised partner finishing units." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Rooted in the Kota–Dabi stone belt for 35+ years"
        intro="We sit close to the Parana and Bijolia veins and select stone directly at the quarry face rather than buying through brokers."
      />
      <section className="container-site grid gap-12 py-20 lg:grid-cols-2">
        <img src={images.quarryYard.src} alt={images.quarryYard.alt} className="aspect-[3/2] w-full object-cover" />
        <div>
          <h2 className="text-2xl md:text-3xl">How we actually produce</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Our own team is 15 skilled natural-split artisans. Calibration, edge sawing, shot-blasting, sandblasting,
            bullnosing and tumbling are done at dedicated local partner units, under our QC supervision.
          </p>
          <div className="mt-8">
            <SpecTable
              rows={[
                { label: "Capacity", values: company.capacity },
                { label: "Team", values: company.team },
                { label: "Ethical & Safe Yard", values: "Adults-only workforce, fair wages and dust-controlled yard practices." },
                { label: "Offcut Sustainability", values: "Slab offcuts are cut into cobbles and setts instead of being dumped." },
                { label: "Shipping", values: `Containers move by road/rail to ${company.ports}.` },
              ]}
            />
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { CobbleSpecBox, CtaBanner, PatioPackCard, SpecTable } from "@/components/site/blocks";
import { btnPrimary } from "@/components/site/styles";
import { whatsappLink } from "@/config/company";
import { IMAGE_DISCLAIMER, images } from "@/data/images";
import { ALL_FINISHES, getStone, NATURAL_VARIATION_DISCLAIMER, sharedSpecRows } from "@/data/products";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const stone = getStone(params.slug);
    if (!stone) throw notFound();
    return { stone };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.stone.seoTitle ?? "Sandstone | Samyak Sales Corporation";
    const description = loaderData?.stone.seoDescription ?? "Indian natural sandstone from a direct manufacturer.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: StonePage,
  notFoundComponent: () => (
    <div className="container-site py-24 text-center">
      <h1 className="text-3xl">Stone not found</h1>
      <Link to="/products" className={`${btnPrimary} mt-6`}>
        View all products
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container-site py-24 text-center">
      <h1 className="text-3xl">This page didn't load</h1>
    </div>
  ),
});

function StonePage() {
  const { stone } = Route.useLoaderData();
  const list = (items: string[]) => (
    <ul className="space-y-1">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );

  return (
    <>
      <section className="border-b border-border bg-stone">
        <div className="container-site py-14 md:py-20">
          <p className="eyebrow">{stone.flag ? `${stone.flag} Sandstone` : "Sandstone"}</p>
          <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl">{stone.name} Sandstone</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{stone.tagline}</p>
        </div>
      </section>

      <section className="container-site py-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {(
            [
              ["Dry Surface", stone.dryImage],
              ["Wet Surface", stone.wetImage],
            ] as const
          ).map(([label, key]) => (
            <figure key={label}>
              <img src={images[key].src} alt={images[key].alt} width={1536} height={1024} className="aspect-[3/2] w-full object-cover" />
              <figcaption className="mt-2 font-display text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {label}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{IMAGE_DISCLAIMER}</p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            {stone.description.map((p) => (
              <p key={p} className="mb-4 leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            <a
              href={whatsappLink(`Hello, I would like a FOB/CIF quotation for ${stone.name} sandstone. Company: ___ | Country: ___ | Format & sizes: ___ | Quantity (20ft containers): ___`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnPrimary} mt-4`}
            >
              Request Quote for {stone.name}
            </a>
          </div>
          <div>
            <h2 className="mb-5 text-2xl">Specification</h2>
            <SpecTable
              rows={[
                { label: "Colour", values: stone.colourNotes },
                { label: "Available Finishes", values: ALL_FINISHES.join(" · ") },
                ...sharedSpecRows.map((r) => ({ label: r.label, values: list(r.values) })),
                { label: "Applications", values: list(stone.applications) },
                { label: "Natural Variation", values: NATURAL_VARIATION_DISCLAIMER },
              ]}
            />
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <PatioPackCard />
          <CobbleSpecBox />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

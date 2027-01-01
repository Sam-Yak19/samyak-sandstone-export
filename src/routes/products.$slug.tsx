import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { z } from "zod";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CtaBanner, PatioPackCard, SpecTable, CobbleSpecBox } from "@/components/site/blocks";
import { StoneImage } from "@/components/site/StoneImage";
import { btnPrimary } from "@/components/site/styles";
import { whatsappLink } from "@/config/company";
import { faqs } from "@/data/content";
import { IMAGE_DISCLAIMER, images, productGalleryKeys } from "@/data/images";
import { productPageCopy, productSections } from "@/data/product-page";
import {
  formats,
  getFormat,
  getStone,
  NATURAL_VARIATION_DISCLAIMER,
  sharedSpecRows,
  stones,
  supportsFormat,
} from "@/data/products";

export const Route = createFileRoute("/products/$slug")({
  validateSearch: z.object({ format: z.string().optional() }),
  loaderDeps: ({ search }) => ({ format: search.format }),
  loader: ({ params, deps }) => {
    const stone = getStone(params.slug);
    if (!stone) throw notFound();
    const format = deps.format ? getFormat(deps.format) : undefined;
    if (deps.format && (!format || !supportsFormat(stone, deps.format))) throw notFound();
    return { stone, format };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.stone.name} ${loaderData.format?.name ?? "Sandstone"} | Samyak Sales Corporation`
      : "Sandstone | Samyak Sales Corporation";
    const description =
      loaderData?.stone.seoDescription ?? "Indian sandstone from a direct manufacturer.";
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
      <h1 className="text-3xl">Product combination not available</h1>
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
  const { stone, format } = Route.useLoaderData();
  const title = `${stone.name} ${format?.name ?? "Sandstone"}`;
  const available = formats.filter((f) => supportsFormat(stone, f.id));
  const gallery = productGalleryKeys[stone.slug].filter((key) => images[key].src);
  const list = (items: string[]) => (
    <ul className="space-y-1">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
  const sectionClass = "scroll-mt-48 border-b border-border py-12";
  return (
    <>
      <section className="border-b border-border bg-stone">
        <div className="container-site py-14 md:py-20">
          <p className="eyebrow">{format?.name ?? "Sandstone"}</p>
          <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{stone.tagline}</p>
        </div>
      </section>
      <section className="container-site py-12" aria-label="Product gallery">
        {gallery.length === 0 ? <StoneImage imageKey={stone.dryImage} /> : null}
        <div className="grid gap-4 sm:grid-cols-2">
          {gallery.map((key, i) => (
            <figure key={key}>
              <StoneImage imageKey={key} priority={i === 0} />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                {i === 0 ? "Dry Surface" : i === 1 ? "Wet Surface" : `Product photo ${i + 1}`}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{IMAGE_DISCLAIMER}</p>
        <p className="mt-2 text-xs text-muted-foreground">{productPageCopy.galleryNote}</p>
      </section>
      <nav
        aria-label="Product sections"
        className="sticky top-[4.5rem] z-20 bg-charcoal text-charcoal-foreground"
      >
        <div className="container-site flex items-center gap-4 py-3">
          <div className="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto py-2">
            {productSections.map((s) => (
              <Link
                key={s.id}
                to="/products/$slug"
                params={{ slug: stone.slug }}
                search={format ? { format: format.id } : {}}
                hash={s.id}
                className="shrink-0 whitespace-nowrap font-display text-[0.65rem] font-semibold uppercase tracking-widest hover:text-charcoal-muted"
              >
                {s.label}
              </Link>
            ))}
          </div>
          <a
            href={whatsappLink(
              `Hello, please send a FOB/CIF quotation for ${title}. Company: ___ | Country: ___ | Quantity: ___`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnPrimary} shrink-0`}
          >
            Get a Quote
          </a>
        </div>
      </nav>
      <div className="container-site">
        <section id="see-it-made" className={sectionClass}>
          <p className="eyebrow">From quarry to crate</p>
          <h2 className="mt-3 text-2xl">See It Made</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            {productPageCopy.manufacture}
          </p>
          <Link
            to="/quality-packaging"
            className="mt-4 inline-block text-sm text-primary underline"
          >
            Explore quality and packing
          </Link>
        </section>
        <section id="for-you" className={sectionClass}>
          <h2 className="text-2xl">For You</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">{productPageCopy.buyer}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {available.map((f) => (
              <Link
                key={f.id}
                to="/products/$slug"
                params={{ slug: stone.slug }}
                search={{ format: f.id }}
                className={`border px-4 py-2 text-sm ${format?.id === f.id ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
              >
                {f.name}
              </Link>
            ))}
          </div>
        </section>
        <section id="what-it-is" className={sectionClass}>
          <h2 className="text-2xl">What It Is</h2>
          {stone.description.map((p) => (
            <p key={p} className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
          <p className="mt-4 text-sm text-muted-foreground">{NATURAL_VARIATION_DISCLAIMER}</p>
        </section>
        <section id="plan-a-patio" className={sectionClass}>
          <h2 className="text-2xl">Plan a Patio</h2>
          <p className="my-5 max-w-3xl text-muted-foreground">{productPageCopy.planning}</p>
          {!format || format.id === "patio-packs" ? (
            <PatioPackCard />
          ) : (
            <p className="text-sm">{format.keySizes}</p>
          )}
        </section>
        <section id="finishes" className={sectionClass}>
          <h2 className="text-2xl">Finishes</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {stone.finishes.map((f) => (
              <span key={f} className="border border-border bg-stone px-4 py-3 text-sm">
                {f}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Confirm finish availability and approve a physical sample for your order.
          </p>
        </section>
        <section id="compare" className={sectionClass}>
          <h2 className="text-2xl">Compare Sandstone Colours</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stones.map((s) => (
              <Link
                key={s.slug}
                to="/products/$slug"
                params={{ slug: s.slug }}
                search={format && supportsFormat(s, format.id) ? { format: format.id } : {}}
                className="border border-border p-5"
              >
                <h3>{s.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.colourNotes}</p>
              </Link>
            ))}
          </div>
        </section>
        <section id="where-used" className={sectionClass}>
          <h2 className="mb-5 text-2xl">Where It’s Used</h2>
          {list(stone.applications)}
        </section>
        <section id="laying-care" className={sectionClass}>
          <h2 className="text-2xl">Laying and Care</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            {productPageCopy.care}
          </p>
        </section>
        <section id="specification" className={sectionClass}>
          <h2 className="mb-5 text-2xl">Specification</h2>
          <SpecTable
            rows={[
              { label: "Colour", values: stone.colourNotes },
              { label: "Available Formats", values: available.map((f) => f.name).join(" · ") },
              { label: "Available Finishes", values: stone.finishes.join(" · ") },
              ...sharedSpecRows
                .filter((r) => !(stone.slug === "buff" && r.label === "USA Sizes (inches)"))
                .map((r) => ({ label: r.label, values: list(r.values) })),
              ...(format ? [{ label: "Selected Format Sizes", values: format.keySizes }] : []),
              { label: "Natural Variation", values: NATURAL_VARIATION_DISCLAIMER },
            ]}
          />
          {stone.slug !== "buff" && (!format || format.id === "cobbles-setts") ? (
            <div className="mt-8">
              <CobbleSpecBox />
            </div>
          ) : null}
        </section>
        <section id="faq" className={sectionClass}>
          <h2 className="text-2xl">FAQ</h2>
          <Accordion type="single" collapsible className="mt-5">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>
                  {stone.slug === "buff" && f.q === "What finishes & thicknesses do you supply?"
                    ? "Buff is offered only as Patio Packs and Single-Size Pavers. Confirm your finish, thickness and sizes with the export desk."
                    : f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
      <CtaBanner />
    </>
  );
}

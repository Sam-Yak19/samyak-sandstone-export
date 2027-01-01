import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { CobbleSpecBox, CtaBanner, PageHero, PatioPackCard } from "@/components/site/blocks";
import { IMAGE_DISCLAIMER } from "@/data/images";
import { formats, stones, supportsFormat } from "@/data/products";
import { StoneImage } from "@/components/site/StoneImage";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/")({
  validateSearch: z.object({ stone: z.string().optional(), format: z.string().optional() }),
  head: () => ({
    meta: [
      {
        title:
          "Sandstone Products | 22mm Calibrated Patio Packs Supplier UK | Samyak Sales Corporation",
      },
      {
        name: "description",
        content:
          "Kandla Grey, Autumn Brown, Mandana Red and Buff sandstone in patio packs, single-size pavers, pool coping, steps, cobbles and setts.",
      },
      {
        property: "og:title",
        content:
          "Sandstone Products | 22mm Calibrated Patio Packs Supplier UK | Samyak Sales Corporation",
      },
      {
        property: "og:description",
        content:
          "Kandla Grey, Autumn Brown, Mandana Red and Buff sandstone in patio packs, single-size pavers, pool coping, steps, cobbles and setts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Products,
});

const chip =
  "rounded-sm border px-3 py-1.5 font-display text-[0.7rem] font-semibold uppercase tracking-[0.12em]";

function Products() {
  const { stone, format } = Route.useSearch();
  const shownStones = stones.filter((s) => !stone || s.slug === stone);
  const shownFormats = formats.filter((f) => !format || f.id === format);
  const on = "border-primary bg-primary text-primary-foreground";
  const off = "border-border hover:border-foreground";

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Sandstone colours and export formats"
        intro="Filter by stone colour and format. Buff is available only in Patio Packs and Single-Size Pavers. Mix up to three available colours or formats in one 20ft container."
      />
      <section className="container-site py-16">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm text-muted-foreground">Stone colour</span>
            <Link
              to="/products"
              search={(p) => ({ ...p, stone: undefined })}
              className={cn(chip, stone ? off : on)}
            >
              All
            </Link>
            {stones.map((s) => (
              <Link
                key={s.slug}
                to="/products"
                search={(p) => ({ ...p, stone: s.slug })}
                className={cn(chip, stone === s.slug ? on : off)}
              >
                {s.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm text-muted-foreground">Format</span>
            <Link
              to="/products"
              search={(p) => ({ ...p, format: undefined })}
              className={cn(chip, format ? off : on)}
            >
              All
            </Link>
            {formats.map((f) => (
              <Link
                key={f.id}
                to="/products"
                search={(p) => ({ ...p, format: f.id })}
                className={cn(chip, format === f.id ? on : off)}
              >
                {f.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shownStones.flatMap((s) =>
            shownFormats
              .filter((f) => supportsFormat(s, f.id))
              .map((f) => (
                <Link
                  key={s.slug + f.id}
                  to="/products/$slug"
                  params={{ slug: s.slug }}
                  search={{ format: f.id }}
                  className="block border border-border bg-card"
                >
                  <StoneImage imageKey={s.dryImage} />
                  <div className="p-5">
                    <p className="eyebrow">{f.name}</p>
                    <h2 className="mt-2 text-lg">
                      {s.name} {f.name}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">{f.keySizes}</p>
                    <p className="mt-3 text-[0.7rem] text-muted-foreground">{IMAGE_DISCLAIMER}</p>
                  </div>
                </Link>
              )),
          )}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <PatioPackCard />
          {stone !== "buff" ? <CobbleSpecBox /> : null}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

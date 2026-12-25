import { Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import type { ReactNode } from "react";

import { company, SHOW_DRAFT_BADGES, whatsappLink } from "@/config/company";
import { cobbleSpecs, patioPack } from "@/data/products";
import { cn } from "@/lib/utils";

import { btnOnDark, btnPrimary } from "./styles";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="border-b border-border bg-stone">
      <div className="container-site py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-3xl sm:text-4xl md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{intro}</p>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 leading-relaxed text-muted-foreground">{intro}</p> : null}
    </div>
  );
}

/** Hidden everywhere when SHOW_DRAFT_BADGES is false in src/config/company.ts. */
export function DraftBadge({ label, className }: { label: string; className?: string }) {
  if (!SHOW_DRAFT_BADGES) return null;
  return (
    <p
      className={cn(
        "inline-block rounded-sm border border-draft-foreground/30 bg-draft px-2.5 py-1 text-[0.68rem] font-semibold leading-snug text-draft-foreground",
        className,
      )}
    >
      {label}
    </p>
  );
}

export function SpecTable({ rows }: { rows: { label: string; values: ReactNode }[] }) {
  return (
    <dl className="border-t border-border text-sm">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
          <dt className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {row.label}
          </dt>
          <dd className="leading-relaxed">{row.values}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PatioPackCard() {
  const total = patioPack.rows.reduce((n, r) => n + r.pieces, 0);
  return (
    <div className="rounded-sm border border-border bg-card p-6 md:p-8">
      <p className="eyebrow">Pack Breakdown</p>
      <h3 className="mt-3 text-xl md:text-2xl">{patioPack.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {patioPack.summary} — {patioPack.thickness}.
      </p>
      <table className="mt-6 w-full text-sm">
        <thead>
          <tr className="border-y border-border text-left font-display text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
            <th scope="col" className="py-2.5 font-semibold">
              Slab size
            </th>
            <th scope="col" className="py-2.5 text-right font-semibold">
              Pieces per crate
            </th>
          </tr>
        </thead>
        <tbody>
          {patioPack.rows.map((r) => (
            <tr key={r.size} className="border-b border-border">
              <td className="py-3">{r.size}</td>
              <td className="py-3 text-right tabular-nums">{r.pieces}</td>
            </tr>
          ))}
          <tr className="font-semibold">
            <td className="py-3">Total</td>
            <td className="py-3 text-right tabular-nums">{total} pcs</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function CobbleSpecBox() {
  return (
    <div className="rounded-sm border border-border bg-card p-6 md:p-8">
      <p className="eyebrow">Spec Box</p>
      <h3 className="mt-3 text-xl md:text-2xl">Cobbles &amp; Setts</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Hand-cut or tumbled setts, made largely from slab offcuts so less stone goes to waste.
      </p>
      <table className="mt-6 w-full text-sm">
        <thead>
          <tr className="border-y border-border text-left font-display text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
            <th scope="col" className="py-2.5 font-semibold">
              Size
            </th>
            <th scope="col" className="py-2.5 font-semibold">
              Thickness
            </th>
            <th scope="col" className="py-2.5 font-semibold">
              Use
            </th>
          </tr>
        </thead>
        <tbody>
          {cobbleSpecs.map((r) => (
            <tr key={r.size + r.thickness} className="border-b border-border align-top">
              <td className="py-3 pr-3">{r.size}</td>
              <td className="py-3 pr-3 whitespace-nowrap">{r.thickness}</td>
              <td className="py-3">{r.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CtaBanner() {
  return (
    <section className="bg-charcoal text-charcoal-foreground">
      <div className="container-site grid gap-8 py-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:py-20">
        <div>
          <p className="eyebrow">Request for Quote</p>
          <h2 className="mt-3 max-w-2xl text-2xl sm:text-3xl md:text-4xl">
            Send your sizes and destination port. We reply with a dated FOB/CIF quotation.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal-muted">
            MOQ {company.moq}. {company.moqNote}. Lead time {company.leadTime}.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Link to="/contact" className={btnPrimary}>
            <FileText className="size-4" /> Request FOB/CIF Quote
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btnOnDark}>
            <WhatsAppIcon className="size-4" /> WhatsApp Export Desk
          </a>
        </div>
      </div>
    </section>
  );
}

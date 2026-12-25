import { Link } from "@tanstack/react-router";

import { company, whatsappLink } from "@/config/company";
import { stones } from "@/data/products";

import { Logo } from "./Logo";

const heading = "font-display text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-charcoal-foreground";
const item = "text-sm text-charcoal-muted transition-colors hover:text-charcoal-foreground";

export function Footer() {
  return (
    <footer className="bg-charcoal text-charcoal-foreground">
      <div className="container-site grid gap-10 border-t border-charcoal-border py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo onDark />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-charcoal-muted">
            Direct manufacturer and exporter of Indian natural sandstone from the {company.stoneBelt}.
          </p>
          <p className="mt-4 text-sm text-charcoal-muted">
            {company.experience} · {company.capacity}
          </p>
        </div>
        <div>
          <h2 className={heading}>Products</h2>
          <ul className="mt-4 space-y-2.5">
            {stones.map((s) => (
              <li key={s.slug}>
                <Link to="/products/$slug" params={{ slug: s.slug }} className={item}>
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/products" search={{ format: "patio-packs" }} className={item}>
                Patio Packs
              </Link>
            </li>
            <li>
              <Link to="/products" search={{ format: "coping-steps" }} className={item}>
                Coping &amp; Steps
              </Link>
            </li>
            <li>
              <Link to="/products" search={{ format: "cobbles-setts" }} className={item}>
                Cobbles &amp; Setts
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={heading}>Company</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link to="/about" className={item}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/quality-packaging" className={item}>
                Quality &amp; Packing
              </Link>
            </li>
            <li>
              <Link to="/certificates" className={item}>
                Certificates &amp; Compliance
              </Link>
            </li>
            <li>
              <Link to="/contact" className={item}>
                Contact &amp; RFQ
              </Link>
            </li>
            <li>
              <a href={company.cataloguePdf} className={item}>
                Export Catalogue (PDF)
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={heading}>Export Desk</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-charcoal-muted">
            <li className="text-charcoal-foreground">
              {company.contactPerson} — {company.contactRole}
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={item}>
                WhatsApp {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className={item}>
                {company.email}
              </a>
            </li>
            <li>{company.address}</li>
            <li>Port of loading: {company.ports}</li>
            <li>
              <a href={company.instagramUrl} target="_blank" rel="noopener noreferrer" className={item}>
                {company.instagramHandle}
              </a>
              {" · "}
              <a href={company.linkedinUrl} target="_blank" rel="noopener noreferrer" className={item}>
                {company.linkedinLabel}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-charcoal-border">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-charcoal-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>
            HS {company.hsCodes.map((h) => h.code).join(" / ")} · {company.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}

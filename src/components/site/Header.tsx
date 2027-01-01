import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { company } from "@/config/company";

import { Logo } from "./Logo";
import { btnPrimary } from "./styles";

const stoneLinks = [
  { slug: "kandla-grey", label: "Kandla Grey" },
  { slug: "autumn-brown", label: "Autumn Brown" },
  { slug: "mandana-red", label: "Mandana Red" },
  { slug: "buff", label: "Buff" },
] as const;

const formatLinks = [
  { format: "patio-packs", label: "Patio Packs" },
  { format: "coping-steps", label: "Coping & Steps" },
  { format: "cobbles-setts", label: "Cobbles" },
] as const;

const navLink =
  "font-display text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary";
const activeProps = { className: "text-primary" };

export function TopBar() {
  return (
    <div className="bg-charcoal text-charcoal-foreground">
      <div className="container-site flex flex-wrap items-center justify-center gap-x-5 gap-y-1 py-2 text-[0.7rem] tracking-wide sm:justify-between">
        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span>MOQ: {company.moq}</span>
          <span aria-hidden="true" className="text-charcoal-muted">
            |
          </span>
          <span>Port: {company.portsShort}</span>
        </p>
        <p className="hidden flex-wrap items-center gap-x-4 sm:flex">
          <a href={`mailto:${company.email}`} className="hover:underline">
            {company.email}
          </a>
          <span aria-hidden="true" className="text-charcoal-muted">
            |
          </span>
          <a href={company.phoneHref} className="hover:underline">
            {company.phoneDisplay}
          </a>
        </p>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
        <Link to="/" aria-label={`${company.name} — home`} className="min-w-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          <Link to="/" className={navLink} activeProps={activeProps} activeOptions={{ exact: true }}>
            Home
          </Link>
          <Link to="/about" className={navLink} activeProps={activeProps}>
            About Us
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger className={`${navLink} flex items-center gap-1 outline-hidden`}>
              Products <ChevronDown className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56 rounded-sm">
              <DropdownMenuItem asChild>
                <Link to="/products">All Products</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {stoneLinks.map((s) => (
                <DropdownMenuItem key={s.slug} asChild>
                  <Link to="/products/$slug" params={{ slug: s.slug }}>
                    {s.label}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              {formatLinks.map((f) => (
                <DropdownMenuItem key={f.format} asChild>
                  <Link to="/products" search={{ format: f.format }}>
                    {f.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link to="/quality-packaging" className={navLink} activeProps={activeProps}>
            Quality &amp; Packing
          </Link>
          <Link to="/certificates" className={navLink} activeProps={activeProps}>
            Certificates
          </Link>
          <Link to="/contact" className={navLink} activeProps={activeProps}>
            Contact
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link to="/contact" className={`${btnPrimary} hidden px-5 py-3 sm:inline-flex`}>
            Request Quote
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="flex size-11 items-center justify-center rounded-sm border border-border xl:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm overflow-y-auto p-6">
              <SheetTitle className="eyebrow">Menu</SheetTitle>
              <nav aria-label="Mobile" className="mt-6 flex flex-col">
                {(
                  [
                    { to: "/", label: "Home" },
                    { to: "/about", label: "About Us" },
                    { to: "/products", label: "All Products" },
                  ] as const
                ).map((l) => (
                  <Link key={l.to} to={l.to} onClick={close} className={`${navLink} border-b border-border py-4`}>
                    {l.label}
                  </Link>
                ))}
                <div className="border-b border-border py-3 pl-4">
                  {stoneLinks.map((s) => (
                    <Link
                      key={s.slug}
                      to="/products/$slug"
                      params={{ slug: s.slug }}
                      onClick={close}
                      className="block py-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      {s.label}
                    </Link>
                  ))}
                  {formatLinks.map((f) => (
                    <Link
                      key={f.format}
                      to="/products"
                      search={{ format: f.format }}
                      onClick={close}
                      className="block py-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      {f.label}
                    </Link>
                  ))}
                </div>
                {(
                  [
                    { to: "/quality-packaging", label: "Quality & Packing" },
                    { to: "/certificates", label: "Certificates" },
                    { to: "/contact", label: "Contact" },
                  ] as const
                ).map((l) => (
                  <Link key={l.to} to={l.to} onClick={close} className={`${navLink} border-b border-border py-4`}>
                    {l.label}
                  </Link>
                ))}
                <Link to="/contact" onClick={close} className={`${btnPrimary} mt-6`}>
                  Request Quote
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

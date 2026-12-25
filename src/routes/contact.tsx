import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { PageHero } from "@/components/site/blocks";
import { btnOutline, btnPrimary } from "@/components/site/styles";
import { company, whatsappLink } from "@/config/company";
import { formats, stones } from "@/data/products";
import { buildRfqSummary, INCOTERMS, rfqMailto, rfqSchema, rfqWhatsapp, type RfqData } from "@/lib/rfq";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Request for Quote | Samyak Sales Corporation" },
      { name: "description", content: "Request a dated FOB/CIF quotation or a physical sample box of Indian sandstone from Samyak Sales Corporation, Kota, Rajasthan." },
      { property: "og:title", content: "Contact & Request for Quote | Samyak Sales Corporation" },
      { property: "og:description", content: "Request a dated FOB/CIF quotation or a physical sample box of Indian sandstone from Samyak Sales Corporation, Kota, Rajasthan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const field = "mt-1.5 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm outline-hidden focus:border-primary";
const label = "block text-sm font-semibold";

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<RfqData | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const text = (k: string) => String(fd.get(k) ?? "");
    const result = rfqSchema.safeParse({
      companyName: text("companyName"),
      country: text("country"),
      contactName: text("contactName"),
      email: text("email"),
      phone: text("phone"),
      stones: fd.getAll("stones").map(String),
      format: text("format"),
      thickness: text("thickness"),
      containers: text("containers"),
      incoterm: text("incoterm"),
      port: text("port"),
      sampleBox: fd.get("sampleBox") === "on",
      message: text("message"),
    });
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(result.data);
    window.scrollTo({ top: 0 });
  }

  const err = (k: string) => (errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]}</p> : null);
  const input = (name: string, title: string, type = "text") => (
    <div>
      <label className={label} htmlFor={name}>
        {title}
      </label>
      <input id={name} name={name} type={type} className={field} />
      {err(name)}
    </div>
  );

  return (
    <>
      <PageHero eyebrow="Contact & RFQ" title="Request a dated FOB/CIF quotation" intro={`MOQ ${company.moq}. ${company.moqNote}.`} />
      <section className="container-site grid gap-12 py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        {sent ? (
          <div className="border border-border p-6 md:p-8">
            <p className="eyebrow">Request Ready</p>
            <h2 className="mt-3 text-2xl">Your request is prepared — send it in one tap</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Choose email or WhatsApp below to send this summary to our export desk.
            </p>
            <pre className="mt-6 whitespace-pre-wrap border border-border bg-stone p-4 font-sans text-sm">{buildRfqSummary(sent)}</pre>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={rfqMailto(sent)} className={btnPrimary}>
                Send by Email
              </a>
              <a href={rfqWhatsapp(sent)} target="_blank" rel="noopener noreferrer" className={btnOutline}>
                Send by WhatsApp
              </a>
            </div>
            <button type="button" onClick={() => setSent(null)} className="mt-6 text-sm underline">
              Edit request
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
            {input("companyName", "Company Name")}
            {input("country", "Country")}
            {input("contactName", "Contact Name")}
            {input("email", "Work Email", "email")}
            {input("phone", "WhatsApp / Phone", "tel")}
            {input("containers", "Quantity (20ft containers)")}
            <fieldset className="sm:col-span-2">
              <legend className={label}>Stone Selection</legend>
              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {[...stones.map((s) => s.name), "Mixed / Not sure"].map((s) => (
                  <label key={s} className="flex items-center gap-2">
                    <input type="checkbox" name="stones" value={s} className="size-4 accent-primary" /> {s}
                  </label>
                ))}
              </div>
              {err("stones")}
            </fieldset>
            <fieldset className="sm:col-span-2">
              <legend className={label}>Format</legend>
              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {formats.map((f) => (
                  <label key={f.id} className="flex items-center gap-2">
                    <input type="radio" name="format" value={f.name} className="size-4 accent-primary" /> {f.name}
                  </label>
                ))}
              </div>
              {err("format")}
            </fieldset>
            {input("thickness", "Thickness & Finish")}
            {input("port", "Destination Port")}
            <fieldset className="sm:col-span-2">
              <legend className={label}>Preferred Incoterm</legend>
              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {INCOTERMS.map((i) => (
                  <label key={i} className="flex items-center gap-2">
                    <input type="radio" name="incoterm" value={i} className="size-4 accent-primary" /> {i}
                  </label>
                ))}
              </div>
              {err("incoterm")}
            </fieldset>
            <label className="flex items-center gap-2 text-sm sm:col-span-2">
              <input type="checkbox" name="sampleBox" className="size-4 accent-primary" /> Send me a physical sample box
            </label>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="message">
                Message
              </label>
              <textarea id="message" name="message" rows={4} className={field} />
              {err("message")}
            </div>
            <button type="submit" className={`${btnPrimary} sm:col-span-2 sm:justify-self-start`}>
              Prepare My Request
            </button>
          </form>
        )}

        <aside className="space-y-6 border border-border bg-stone p-6 text-sm leading-relaxed md:p-8">
          <div>
            <p className="eyebrow">Export Desk</p>
            <p className="mt-2 text-lg font-semibold">{company.contactPerson}</p>
            <p className="text-muted-foreground">{company.contactRole}</p>
          </div>
          <p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">
              WhatsApp {company.phoneDisplay}
            </a>
            <br />
            <a href={`mailto:${company.email}`} className="font-semibold text-primary">
              {company.email}
            </a>
          </p>
          <p>
            <strong>Address</strong>
            <br />
            {company.address}
          </p>
          <p>
            <strong>Ports of Loading</strong>
            <br />
            {company.ports}
          </p>
          <p>
            <strong>Business Hours</strong>
            <br />
            {company.businessHours}
          </p>
          <p>
            <strong>Sample Box Policy</strong>
            <br />
            {company.samplePolicy}
          </p>
        </aside>
      </section>
    </>
  );
}

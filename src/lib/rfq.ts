import { z } from "zod";

import { formats, getStone, supportsFormat } from "@/data/products";

import { company, mailtoLink, whatsappLink } from "@/config/company";

export const INCOTERMS = ["EXW", "FOB", "CFR", "CIF"] as const;

export const rfqSchema = z
  .object({
    companyName: z.string().trim().min(1, "Enter your company name").max(120),
    country: z.string().trim().min(1, "Enter your country").max(80),
    contactName: z.string().trim().min(1, "Enter your name").max(100),
    email: z.string().trim().email("Enter a valid work email").max(255),
    phone: z
      .string()
      .trim()
      .min(6, "Enter a WhatsApp or phone number")
      .max(30)
      .regex(/^[+\d][\d\s().-]*$/, "Use digits, spaces and + only"),
    stones: z.array(z.string().max(40)).min(1, "Select at least one stone").max(6),
    format: z.string().trim().min(1, "Choose a format").max(60),
    thickness: z.string().trim().max(80),
    containers: z
      .string()
      .trim()
      .regex(/^[1-9]\d{0,2}$/, "Enter a whole number of containers (1 or more)"),
    incoterm: z.enum(INCOTERMS, { message: "Choose an Incoterm" }),
    port: z.string().trim().max(100),
    sampleBox: z.boolean(),
    message: z.string().trim().max(1500, "Keep the message under 1,500 characters"),
  })
  .refine(
    (data) => {
      const format = formats.find((f) => f.name === data.format);
      return data.stones.every((name) => {
        const stone = getStone("buff");
        return name !== "Buff" || !!(stone && format && supportsFormat(stone, format.id));
      });
    },
    { path: ["format"], message: "Buff is available only in Patio Packs and Single-Size Pavers." },
  );

export type RfqData = z.infer<typeof rfqSchema>;

export function buildRfqSummary(d: RfqData): string {
  const lines = [
    `Request for Quote — ${company.name}`,
    "",
    `Company: ${d.companyName}`,
    `Country: ${d.country}`,
    `Contact: ${d.contactName}`,
    `Work email: ${d.email}`,
    `WhatsApp / Phone: ${d.phone}`,
    "",
    `Stone: ${d.stones.join(", ")}`,
    `Format: ${d.format}`,
    `Thickness / finish: ${d.thickness || "To be advised"}`,
    `Quantity: ${d.containers} × 20ft container${d.containers === "1" ? "" : "s"}`,
    `Incoterm: ${d.incoterm}`,
    `Destination port: ${d.port || "To be advised"}`,
    `Sample box requested: ${d.sampleBox ? "Yes" : "No"}`,
  ];
  if (d.message) lines.push("", `Message: ${d.message}`);
  return lines.join("\n");
}

export function rfqMailto(d: RfqData): string {
  return mailtoLink(`RFQ — ${d.companyName} (${d.country})`, buildRfqSummary(d));
}

export function rfqWhatsapp(d: RfqData): string {
  return whatsappLink(buildRfqSummary(d));
}

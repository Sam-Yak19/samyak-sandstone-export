import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { buildRfqSummary, rfqSchema, rfqWhatsapp } from "@/lib/rfq";

const valid = {
  companyName: "Northfield Paving Ltd",
  country: "United Kingdom",
  contactName: "A. Buyer",
  email: "buyer@example.com",
  phone: "+44 7700 900123",
  stones: ["Kandla Grey", "Autumn Brown"],
  format: "Patio Packs",
  thickness: "22mm calibrated",
  containers: "2",
  incoterm: "CIF" as const,
  port: "Felixstowe",
  sampleBox: true,
  message: "",
};

describe("RFQ form", () => {
  it("puts every buyer detail into the summary sent by email / WhatsApp", () => {
    const summary = buildRfqSummary(rfqSchema.parse(valid));
    expect(summary).toContain("Company: Northfield Paving Ltd");
    expect(summary).toContain("Stone: Kandla Grey, Autumn Brown");
    expect(summary).toContain("Quantity: 2 × 20ft containers");
    expect(summary).toContain("Incoterm: CIF");
    expect(summary).toContain("Destination port: Felixstowe");
    expect(summary).toContain("Sample box requested: Yes");
  });

  it("sends the WhatsApp summary to the company number", () => {
    expect(rfqWhatsapp(rfqSchema.parse(valid))).toMatch(/^https:\/\/wa\.me\/916377425971\?text=/);
  });

  it("rejects a request with no stone, a bad email or zero containers", () => {
    expect(rfqSchema.safeParse({ ...valid, stones: [] }).success).toBe(false);
    expect(rfqSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(rfqSchema.safeParse({ ...valid, containers: "0" }).success).toBe(false);
  });
});

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "test" || name === "ui" ? [] : sourceFiles(path);
    return /\.(tsx?|css)$/.test(name) && name !== "routeTree.gen.ts" ? [path] : [];
  });
}

describe("content rules", () => {
  const files = sourceFiles(join(process.cwd(), "src")).map((path) => ({
    path,
    text: readFileSync(path, "utf8"),
  }));

  it.each([
    ["the word Trading", /trading/i],
    ["the word Polished", /polish/i],
    ["Indian-style number grouping", /\b\d,\d{2},\d{3}\b/],
    ["a currency price", /[$£€₹]\s?\d/],
  ])("never shows %s", (_label, pattern) => {
    const offenders = files.filter((f) => pattern.test(f.text)).map((f) => f.path);
    expect(offenders).toEqual([]);
  });
});

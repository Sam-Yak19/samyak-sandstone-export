import { describe, expect, it } from "vitest";
import { getStone, supportsFormat } from "@/data/products";
import { rfqSchema } from "@/lib/rfq";

describe("Buff availability", () => {
  it("offers only patio packs and single-size pavers", () => {
    const buff = getStone("buff");
    expect(buff).toBeDefined();
    if (!buff) throw new Error("Buff missing");
    expect(supportsFormat(buff, "patio-packs")).toBe(true);
    expect(supportsFormat(buff, "single-size-pavers")).toBe(true);
    expect(supportsFormat(buff, "coping-steps")).toBe(false);
    expect(supportsFormat(buff, "cobbles-setts")).toBe(false);
  });
  it("does not allow an RFQ for Buff coping or setts", () => {
    const data = {
      companyName: "Buyer",
      country: "UK",
      contactName: "Buyer",
      email: "buyer@example.com",
      phone: "+44 7700 900123",
      stones: ["Buff"],
      format: "Patio Packs",
      thickness: "22mm",
      containers: "1",
      incoterm: "FOB",
      port: "Felixstowe",
      sampleBox: false,
      message: "",
    };
    expect(rfqSchema.safeParse(data).success).toBe(true);
    expect(rfqSchema.safeParse({ ...data, format: "Single-Size Pavers" }).success).toBe(true);
    expect(rfqSchema.safeParse({ ...data, format: "Pool Coping & Steps" }).success).toBe(false);
    expect(rfqSchema.safeParse({ ...data, format: "Cobbles & Setts" }).success).toBe(false);
  });
});

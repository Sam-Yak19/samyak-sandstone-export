import { company } from "@/config/company";

export const productSections = [
  { id: "see-it-made", label: "See It Made" },
  { id: "for-you", label: "For You" },
  { id: "what-it-is", label: "What It Is" },
  { id: "plan-a-patio", label: "Plan a Patio" },
  { id: "finishes", label: "Finishes" },
  { id: "compare", label: "Compare" },
  { id: "where-used", label: "Where It’s Used" },
  { id: "laying-care", label: "Laying and Care" },
  { id: "specification", label: "Specification" },
  { id: "faq", label: "FAQ" },
] as const;

export const productPageCopy = {
  galleryNote:
    "Current images are representative, not photographs of your actual stock. A 4–5 photo gallery will be added when verified product photos are supplied.",
  manufacture:
    "Blocks are selected at the quarry face, split by in-house artisans and machine-finished at dedicated partner units under Samyak’s QC supervision. Dry and wet lot photos are shared for approval before packing.",
  buyer: `For wholesale importers and landscaping distributors. MOQ ${company.moq}. ${company.moqNote}.`,
  planning:
    "Measure the paved area, agree your joint width and allow for cuts and wastage with your installer. Confirm actual stone area versus laid coverage before ordering. Request a laying pattern with your quotation.",
  care: "Use a qualified installer and a suitable full mortar bed rather than spot bedding. Follow the installation-system supplier’s instructions for sub-base, drainage, priming and joints. Clean with a stone-safe, pH-neutral cleaner; avoid acids and test any sealer on a spare slab first.",
};

/**
 * Central image config — every picture on the site comes from here.
 * To swap a picture, change only the `src` of its slot (any https URL or an uploaded asset's .url).
 * Layout code never needs to change: all slots are framed with object-cover.
 *
 * Current pictures are royalty-free, commercial-safe placeholders:
 * - "Generated placeholder" = made for this site, no third-party licence.
 * - Pexels URLs = free Pexels licence.
 */
import autumnDry from "@/assets/autumn-dry.jpg.asset.json";
import autumnWet from "@/assets/autumn-wet.jpg.asset.json";
import exportCrates from "@/assets/export-crates.jpg.asset.json";
import kandlaDry from "@/assets/kandla-dry.jpg.asset.json";
import kandlaWet from "@/assets/kandla-wet.jpg.asset.json";
import mandanaDry from "@/assets/mandana-dry.jpg.asset.json";
import mandanaWet from "@/assets/mandana-wet.jpg.asset.json";
import patioMixed from "@/assets/patio-mixed-sizes.jpg.asset.json";
import poolCoping from "@/assets/pool-coping.jpg.asset.json";
import heroLoop from "@/assets/sandstone-patio-loop.mp4.asset.json";
import heroPatio from "@/assets/sandstone-patio-wide.jpg.asset.json";
import thicknessCheck from "@/assets/slab-thickness-check.jpg.asset.json";
import stoneYard from "@/assets/stone-yard.jpg.asset.json";

export type ImageSlot = { src: string; alt: string };

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;

/** Optional looping background video for the home banner. Set to null to show the photo only. */
export const heroVideoSrc: string | null = heroLoop.url; // TODO: Replace with real Samyak yard / patio footage

export const images = {
  heroPatio: {
    src: heroPatio.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Garden patio laid with grey Indian sandstone paving slabs",
  },
  quarryYard: {
    src: stoneYard.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Split sandstone slabs standing on edge in an open stone yard with hand tools",
  },
  kandlaGreyDry: {
    src: kandlaDry.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Kandla Grey sandstone paving, dry surface",
  },
  kandlaGreyWet: {
    src: kandlaWet.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Kandla Grey sandstone paving, wet surface",
  },
  autumnBrownDry: {
    src: autumnDry.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Autumn Brown sandstone paving, dry surface",
  },
  autumnBrownWet: {
    src: autumnWet.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Autumn Brown sandstone paving, wet surface",
  },
  mandanaRedDry: {
    src: mandanaDry.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Mandana Red sandstone paving, dry surface",
  },
  mandanaRedWet: {
    src: mandanaWet.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Mandana Red sandstone paving, wet surface",
  },
  patioPack: {
    src: patioMixed.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Patio laid in a mixed four-size sandstone pattern",
  },
  poolCoping: {
    src: poolCoping.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Bullnose sandstone coping along a swimming pool edge",
  },
  cobbles: {
    src: pexels(9891098), // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Natural stone cobbles and setts laid in a fan pattern",
  },
  cobblesWet: {
    src: pexels(6063851), // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Wet stone setts after rain",
  },
  thicknessCheck: {
    src: thicknessCheck.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Measuring tape checking the thickness of a sandstone slab",
  },
  exportCrate: {
    src: exportCrates.url, // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Wooden export crates packed with sandstone slabs standing on edge",
  },
  containerPort: {
    src: pexels(12442888), // TODO: Replace with real Samyak Mundra / Nhava Sheva loading photo
    alt: "Shipping containers stacked at a sea port",
  },
  sampleBox: {
    src: pexels(7828186), // TODO: Replace with real Samyak sample box photo
    alt: "Small square stone sample pieces",
  },
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;

export const IMAGE_DISCLAIMER =
  "Representative natural stone imagery. Real lot photos & video shared prior to packing.";

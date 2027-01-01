/**
 * Central image config — every picture on the site comes from here.
 * The picture files live in the `public/media` folder. To swap a picture, put your file there and
 * change only the `src` of its slot (for example "/media/my-photo.jpg", or any https URL).
 * Layout code never needs to change: all slots are framed with object-cover.
 *
 * Current pictures are royalty-free, commercial-safe placeholders:
 * - "Generated placeholder" = made for this site, no third-party licence.
 * - Pexels URLs = free Pexels licence.
 */

export type ImageSlot = { src: string; alt: string };

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;

/** Optional looping background video for the home banner. Set to null to show the photo only. */
export const heroVideoSrc: string | null = "/media/sandstone-patio-loop.mp4"; // TODO: Replace with real Samyak yard / patio footage

export const images = {
  buffDry: { src: "", alt: "Buff sandstone dry surface — owner photo awaited" },
  buffWet: { src: "", alt: "Buff sandstone wet surface — owner photo awaited" },
  heroPatio: {
    src: "/media/sandstone-patio-wide.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Garden patio laid with grey Indian sandstone paving slabs",
  },
  quarryYard: {
    src: "/media/stone-yard.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Split sandstone slabs standing on edge in an open stone yard with hand tools",
  },
  kandlaGreyDry: {
    src: "/media/kandla-dry.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Kandla Grey sandstone paving, dry surface",
  },
  kandlaGreyWet: {
    src: "/media/kandla-wet.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Kandla Grey sandstone paving, wet surface",
  },
  autumnBrownDry: {
    src: "/media/autumn-dry.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Autumn Brown sandstone paving, dry surface",
  },
  autumnBrownWet: {
    src: "/media/autumn-wet.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Autumn Brown sandstone paving, wet surface",
  },
  mandanaRedDry: {
    src: "/media/mandana-dry.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Mandana Red sandstone paving, dry surface",
  },
  mandanaRedWet: {
    src: "/media/mandana-wet.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Mandana Red sandstone paving, wet surface",
  },
  patioPack: {
    src: "/media/patio-mixed-sizes.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Patio laid in a mixed four-size sandstone pattern",
  },
  poolCoping: {
    src: "/media/pool-coping.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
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
    src: "/media/slab-thickness-check.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
    alt: "Measuring tape checking the thickness of a sandstone slab",
  },
  exportCrate: {
    src: "/media/export-crates.jpg", // TODO: Replace with real Samyak Kota–Dabi daylight photo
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

/** Add owner-supplied photo slots here (up to five per stone). Never reuse another stone's photos. */
export const productGalleryKeys = {
  "kandla-grey": ["kandlaGreyDry", "kandlaGreyWet"],
  "autumn-brown": ["autumnBrownDry", "autumnBrownWet"],
  "mandana-red": ["mandanaRedDry", "mandanaRedWet"],
  buff: ["buffDry", "buffWet"],
} satisfies Record<string, ImageKey[]>;

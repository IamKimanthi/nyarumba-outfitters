export type WorkItem = {
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
};

export const workCategories = ["Handbags", "Tote bags", "School shirts", "Tracksuits"];

// To add a photo: put the .webp file in public/work/ and add one entry below.
export const work: WorkItem[] = [
  { src: "/work/hakuna-matata-handbag.webp", alt: "Tan leather-look handbag with a leopard and Hakuna Matata design", category: "Handbags", width: 960, height: 1280 },
  { src: "/work/tracksuits-shelf-1.webp", alt: "Shelves of school tracksuits folded in many colours", category: "Tracksuits", width: 1280, height: 960 },
  { src: "/work/red-classic-handbag.webp", alt: "Red textured handbag hanging in the shop", category: "Handbags", width: 960, height: 1280 },
  { src: "/work/africa-map-tote.webp", alt: "Grey tote bag with an Africa-map applique", category: "Tote bags", width: 960, height: 1280 },
  { src: "/work/school-shirts-1.webp", alt: "Folded school shirts in blue, white and yellow", category: "School shirts", width: 1280, height: 960 },
  { src: "/work/african-print-handbag.webp", alt: "Colourful African print handbag with gold rings", category: "Handbags", width: 960, height: 1280 },
  { src: "/work/kitenge-tote-bags.webp", alt: "Tote bags with kitenge print panels", category: "Tote bags", width: 960, height: 1280 },
  { src: "/work/tracksuits-shelf-2.webp", alt: "Tracksuits stacked by colour on shop shelves", category: "Tracksuits", width: 1280, height: 960 },
  { src: "/work/tan-embossed-handbag.webp", alt: "Tan embossed handbag with gold rings and tall handles", category: "Handbags", width: 960, height: 1280 },
  { src: "/work/blue-print-tote.webp", alt: "Blue tote bag with a patterned print panel", category: "Tote bags", width: 960, height: 1280 },
  { src: "/work/school-shirts-2.webp", alt: "Stacks of school shirts ready for collection", category: "School shirts", width: 1280, height: 960 },
  { src: "/work/tan-embossed-handbag-front.webp", alt: "Front view of a tan embossed handbag", category: "Handbags", width: 960, height: 1280 },
  { src: "/work/brown-and-floral-handbags.webp", alt: "Brown and floral handbags laid out on a table", category: "Handbags", width: 960, height: 1280 },
  { src: "/work/tracksuits-shelf-3.webp", alt: "A wall of school tracksuits in blue, red, green and yellow", category: "Tracksuits", width: 1280, height: 960 },
  { src: "/work/red-and-tan-handbags.webp", alt: "A bunch of red and tan handbags hanging together", category: "Handbags", width: 960, height: 1280 },
  { src: "/work/school-shirts-3.webp", alt: "School shirts in several colours, folded and tied in bundles", category: "School shirts", width: 1280, height: 960 },
  { src: "/work/school-shirts-4.webp", alt: "Blue and yellow school shirts stacked in the shop", category: "School shirts", width: 1280, height: 960 },
];

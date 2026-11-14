export type Product = {
  slug: string;
  name: string;
  description: string;
  category: string;
  image?: string;
  sizes: string[];
  /** One price that applies to every size. */
  price?: number;
  /** Use this instead when the price depends on the size. */
  sizePrices?: Record<string, number>;
  /** Extra line shown on the product page. */
  note?: string;
  /** A video shown on the product page instead of a photo. */
  video?: { src: string; poster: string };
};

export function formatKES(amount: number) {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

export function priceFor(product: Product, size: string): number | undefined {
  if (product.sizePrices) return product.sizePrices[size];
  return product.price;
}

export function lowestPrice(product: Product): number | undefined {
  if (product.sizePrices) {
    const all = Object.values(product.sizePrices);
    return all.length ? Math.min(...all) : undefined;
  }
  return product.price;
}

export function hasVariablePrice(product: Product) {
  if (!product.sizePrices) return false;
  return new Set(Object.values(product.sizePrices)).size > 1;
}

// ---------------------------------------------------------------
// PRICES (KES). Change them here and the whole shop updates.
// ---------------------------------------------------------------
const BAG_PRICE = 400; // confirm with Brian: 400 or 500?
const SHIRT_PRICE = 800;
const RETAIL_MARKUP = 100; // Brian's lists are wholesale; retail adds this

const withMarkup = (list: Record<string, number>) =>
  Object.fromEntries(Object.entries(list).map(([size, p]) => [size, p + RETAIL_MARKUP]));

// Wholesale prices from Brian's price list
const tracksuitWholesale: Record<string, number> = {
  "22": 800,
  "24": 800,
  "26": 800,
  "28": 850,
  "30": 850,
  "32": 900,
  "34": 900,
  "36": 750, // looks low compared with the sizes around it: confirm with Brian
  "38": 1000,
  "40": 1100,
  "42": 1200,
};
const shortsWholesale: Record<string, number> = { S: 170, M: 180, L: 200, XL: 220 };

const tracksuitPrices = withMarkup(tracksuitWholesale);
const shortsPrices = withMarkup(shortsWholesale);

const SHIRT_SIZES = ["S", "M", "L", "XL"]; // confirm sizes with Brian

export const products: Product[] = [
  // ---- African print shirts ----
  {
    slug: "african-print-shirt-black",
    name: "African print shirt (black)",
    description: "Black short-sleeve shirt with an African print panel down the front.",
    category: "Shirts",
    image: "/work/african-print-shirt-black.webp",
    sizes: SHIRT_SIZES,
    price: SHIRT_PRICE,
  },
  {
    slug: "african-print-shirt-blue",
    name: "African print shirt (white and blue)",
    description: "White short-sleeve shirt with blue African print shoulders and sleeves.",
    category: "Shirts",
    image: "/work/african-print-shirt-blue.webp",
    sizes: SHIRT_SIZES,
    price: SHIRT_PRICE,
  },
  {
    slug: "african-print-shirt-red",
    name: "African print shirt (white and red)",
    description: "White short-sleeve shirt with red African print panels.",
    category: "Shirts",
    image: "/work/african-print-shirt-red.webp",
    sizes: SHIRT_SIZES,
    price: SHIRT_PRICE,
  },

  // ---- Bags ----
  {
    slug: "hakuna-matata-handbag",
    name: "Hakuna Matata handbag",
    description: "Tan leather-look handbag with a leopard and Hakuna Matata design.",
    category: "Bags",
    image: "/work/hakuna-matata-handbag.webp",
    sizes: [],
    price: BAG_PRICE,
  },
  {
    slug: "red-classic-handbag",
    name: "Red classic handbag",
    description: "Red textured handbag with a flap closure.",
    category: "Bags",
    image: "/work/red-classic-handbag.webp",
    sizes: [],
    price: BAG_PRICE,
  },
  {
    slug: "african-print-handbag",
    name: "African print handbag",
    description: "Colourful African print handbag with gold ring details.",
    category: "Bags",
    image: "/work/african-print-handbag.webp",
    sizes: [],
    price: BAG_PRICE,
  },
  {
    slug: "tan-embossed-handbag",
    name: "Embossed handbag",
    description: "Embossed handbag with gold ring and chain details and tall handles.",
    category: "Bags",
    image: "/work/tan-embossed-handbag.webp",
    sizes: [],
    price: BAG_PRICE,
  },
  {
    slug: "africa-map-tote",
    name: "Africa map tote bag",
    description: "Grey tote bag with an Africa-map applique.",
    category: "Bags",
    image: "/work/africa-map-tote.webp",
    sizes: [],
    price: BAG_PRICE,
  },
  {
    slug: "blue-print-tote",
    name: "Blue print tote bag",
    description: "Blue tote bag with a patterned print panel.",
    category: "Bags",
    image: "/work/blue-print-tote.webp",
    sizes: [],
    price: BAG_PRICE,
  },
  {
    slug: "kitenge-tote-bag",
    name: "Kitenge print tote bag",
    description: "Tote bag with kitenge print panels.",
    category: "Bags",
    image: "/work/kitenge-tote-bags.webp",
    sizes: [],
    price: BAG_PRICE,
  },

  // ---- School wear ----
  {
    slug: "school-tracksuit",
    name: "School tracksuit",
    description: "Tracksuits in many school colours. The price depends on the size.",
    category: "Tracksuits",
    image: "/work/tracksuits-shelf-3.webp",
    sizes: Object.keys(tracksuitPrices),
    sizePrices: tracksuitPrices,
    note: "Available in many school colours. Add the colour you need in the order notes at checkout.",
  },
  {
    slug: "school-shorts",
    name: "School shorts",
    description: "School shorts in sizes S to XL. The price depends on the size.",
    category: "Shorts",
    image: "/video/shorts-poster.jpg",
    video: { src: "/video/shorts.mp4", poster: "/video/shorts-poster.jpg" },
    sizes: Object.keys(shortsPrices),
    sizePrices: shortsPrices,
    note: "Add the colour you need in the order notes at checkout.",
  },
];

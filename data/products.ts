export type Product = {
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  sizes: string[];
  image?: string;
};

// SAMPLE PRODUCTS: replace these with Brian's real products.
// To add a photo, put the file in the public folder (for example public/products/shirt.jpg)
// and set image: "/products/shirt.jpg".
export const products: Product[] = [
  {
    slug: "sample-product-1",
    name: "Sample product 1",
    description: "Replace this with the real product description from Brian.",
    price: 1500,
    category: "Clothing line",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    slug: "sample-product-2",
    name: "Sample product 2",
    description: "Replace this with the real product description from Brian.",
    price: 2500,
    category: "Clothing line",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    slug: "sample-product-3",
    name: "Sample product 3",
    description: "Replace this with the real product description from Brian.",
    price: 3500,
    category: "Made to order",
    sizes: [],
  },
];

export function formatKES(amount: number) {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

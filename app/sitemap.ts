import type { MetadataRoute } from "next";
import { products } from "../data/products";
import { siteUrl } from "../data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services",
    "/school-uniforms",
    "/clothing-line",
    "/shop",
    "/our-work",
    "/about",
    "/contact",
    "/returns",
    "/privacy",
    "/terms",
  ];

  return [
    ...pages.map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(),
    })),
    ...products.map((p) => ({
      url: `${siteUrl}/shop/${p.slug}`,
      lastModified: new Date(),
    })),
  ];
}

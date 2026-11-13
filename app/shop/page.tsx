import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

export const metadata: Metadata = {
  title: "Shop | Nyarumba Outfitters",
  description:
    "Buy African print shirts, bags, school tracksuits and shorts from Nyarumba Outfitters.",
};

export default function ShopPage() {
  return (
    <main>
      <PageHero
        eyebrow="SHOP"
        title="The collection"
        intro="Ready-made shirts, bags, tracksuits and shorts you can order today. Made-to-measure outfits and school uniforms are priced after we take your measurements."
      />
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
      <CtaBand
        title="Need something made to your measurements?"
        text="Request a quote for made-to-order outfits, uniforms and group wear."
      />
    </main>
  );
}

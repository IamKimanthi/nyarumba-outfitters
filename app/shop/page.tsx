import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

export const metadata: Metadata = {
  title: "Shop | Nyarumba Outfitters",
  description: "Browse the Nyarumba Outfitters collection and order online.",
};

export default function ShopPage() {
  return (
    <main>
      <PageHero
        eyebrow="SHOP"
        title="The collection"
        intro="Choose your piece and your size, and we will make it for you. We deliver countrywide."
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

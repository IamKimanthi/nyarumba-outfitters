import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CartView from "../../components/CartView";

export const metadata: Metadata = {
  title: "Your Cart | Nyarumba Outfitters",
};

export default function CartPage() {
  return (
    <main>
      <PageHero
        eyebrow="CART"
        title="Your cart"
        intro="Check your items, then continue to checkout."
      />
      <section className="mx-auto max-w-4xl px-5 py-10">
        <CartView />
      </section>
    </main>
  );
}

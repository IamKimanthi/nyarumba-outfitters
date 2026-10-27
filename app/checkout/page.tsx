import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CheckoutForm from "../../components/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout | Nyarumba Outfitters",
};

export default function CheckoutPage() {
  return (
    <main>
      <PageHero
        eyebrow="CHECKOUT"
        title="Checkout"
        intro="Add your details and we will confirm your order."
      />
      <section className="mx-auto max-w-6xl px-5 py-10">
        <CheckoutForm />
      </section>
    </main>
  );
}

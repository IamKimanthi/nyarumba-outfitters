import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";

export const metadata: Metadata = {
  title: "Clothing Line | Nyarumba Outfitters",
  description:
    "Everyday wear, custom outfits and branded wear for churches, companies and teams, made by Nyarumba Outfitters in Nairobi.",
};

const lines = [
  {
    title: "Everyday wear",
    text: "Casual and everyday pieces designed and made in small batches under the Nyarumba Outfitters name.",
  },
  {
    title: "Custom outfits",
    text: "Tell us the look you want and our tailors will make it to your measurements.",
  },
  {
    title: "Branded and group wear",
    text: "Matching outfits for churches, companies, sports teams and community groups.",
  },
];

export default function ClothingLinePage() {
  return (
    <main>
      <PageHero
        eyebrow="CLOTHING LINE"
        title="Wear the name"
        intro="Our own clothing line brings the same careful tailoring to pieces you can wear every day."
      />

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {lines.map((l) => (
            <div key={l.title} className="rounded-xl border border-gold/25 p-6">
              <h2 className="font-display text-xl text-gold">{l.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {l.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-gold/20 bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center">
          <h2 className="font-display text-3xl">Online shop coming soon</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Soon you will be able to browse the collection and order online.
            Until then, message us on WhatsApp to see what is available.
          </p>
          <a
            href="https://wa.me/254725640405?text=Hello%20Nyarumba%20Outfitters%2C%20I%27d%20like%20to%20see%20your%20clothing%20line."
            className="mt-6 inline-block rounded-full border border-gold px-8 py-3 font-semibold text-gold transition hover:bg-gold hover:text-ink"
          >
            Ask about the collection
          </a>
        </div>
      </section>

      <CtaBand
        title="Need matching wear for your group?"
        text="Tell us how many pieces and what you have in mind, and we will send you a quote."
      />
    </main>
  );
}

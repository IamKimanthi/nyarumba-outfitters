import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";

export const metadata: Metadata = {
  title: "About | Nyarumba Outfitters",
  description:
    "A tailoring team at Crescent Business Stalls, Uhuru Market, Shop B12, Nairobi, making school uniforms, made-to-order clothing and our own clothing line.",
};

const values = [
  {
    title: "Neat finishing",
    text: "Every garment is checked before it leaves the shop.",
  },
  {
    title: "Fair prices",
    text: "Clear written prices, so you always know what you are paying for.",
  },
  { title: "On time", text: "We agree a delivery date and work to it." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="ABOUT US"
        title="A tailoring team that makes what you need"
        intro="Nyarumba Outfitters is a tailoring business at Crescent Business Stalls, Uhuru Market, Shop B12, Nairobi. Our tailors make school uniforms, made-to-order clothing and our own clothing line."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Our vision</h2>
          <p className="mt-3 text-muted">
            To become a trusted tailoring name in Uhuru Market and across
            Nairobi, known for neat finishing, fair prices and delivery on time.
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl">Our mission</h2>
          <p className="mt-3 text-muted">
            To give schools, organisations and individuals well-made clothing
            made to measure, while building a clothing line customers are proud
            to wear.
          </p>
        </div>
      </section>

      <section className="border-y border-gold/20 bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl">What you can expect</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="font-semibold text-gold">{v.title}</h3>
                <p className="mt-1 text-sm text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl">Visit the workshop</h2>
        <p className="mt-3 text-muted">
          Crescent Business Stalls, Uhuru Market, Shop B12, Nairobi.
        </p>
        <p className="text-muted">Open daily, 7:00 a.m. to 7:00 p.m.</p>
        <p className="mt-3 text-muted">
          School representatives are welcome to come in, see samples and talk
          through an order.
        </p>
      </section>

      <CtaBand />
    </main>
  );
}

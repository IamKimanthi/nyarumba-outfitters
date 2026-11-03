import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";

export const metadata: Metadata = {
  title: "Services | Nyarumba Outfitters",
  description:
    "Made-to-measure tailoring, alterations, household items, group uniforms and machine hire at Crescent Business Stalls, Uhuru Market, Shop B12, Nairobi.",
};

const services = [
  {
    title: "Made-to-measure tailoring",
    text: "Dresses, skirts, shirts, suits, trousers and jackets made to your measurements.",
  },
  {
    title: "African print and occasion wear",
    text: "Traditional and African print outfits for weddings, graduations, church and other events.",
  },
  {
    title: "Uniforms and work wear",
    text: "Matching wear for churches, companies, hotels, restaurants, security firms and sports clubs.",
  },
  {
    title: "Household items",
    text: "Curtains, bedsheets, cushion covers and bags, where our team can make them.",
  },
  {
    title: "Alterations and repairs",
    text: "Resizing, repairs and adjustments, so clothes you already own fit properly again.",
  },
  {
    title: "Thread and sewing accessories",
    text: "Thread, needles and basic sewing accessories available at the shop.",
  },
];

const steps = [
  ["Enquiry", "Tell us what you need, or bring your fabric or design."],
  ["Price and deposit", "We quote the price and agree a deposit."],
  [
    "Measurements",
    "We take your measurements and, if needed, arrange a fitting.",
  ],
  ["Collection", "Collect your finished outfit, or we deliver."],
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="SERVICES"
        title="Everything you need made, fitted and repaired"
        intro="Our team of tailors makes almost anything people wear or use at home, all under one roof at Uhuru Market."
      />

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-xl border border-gold/25 p-6">
              <h2 className="font-display text-xl text-gold">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {s.text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Every job is priced per item or per order, based on the fabric, the
          design and the time it takes.
        </p>
      </section>

      <section className="border-y border-gold/20 bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl">
            How a made-to-order job works
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], idx) => (
              <div key={t}>
                <p className="font-display text-4xl text-gold">{idx + 1}</p>
                <h3 className="mt-2 font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl">Machine hire</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Independent tailors can hire a machine when our team is not using it,
          at KES 200 per 6-hour session, subject to availability. Call or
          WhatsApp us on 0725 640 405 to check which machines are free.
        </p>
      </section>

      <CtaBand />
    </main>
  );
}

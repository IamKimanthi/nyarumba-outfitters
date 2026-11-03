import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";

export const metadata: Metadata = {
  title: "School Uniforms | Nyarumba Outfitters",
  description:
    "School uniforms made to your school’s approved design, with sample approval before the full order is cut. Based at Crescent Business Stalls, Uhuru Market, Shop B12, Nairobi.",
};

const items = [
  {
    title: "Shirts and blouses",
    text: "Cut and finished to your school’s approved design and colours.",
  },
  {
    title: "Shorts, skirts and trousers",
    text: "Made to your school’s size list, with neat, consistent finishing.",
  },
  {
    title: "Sweaters",
    text: "Warm, durable sweaters in your school’s colours.",
  },
  {
    title: "Dust coats",
    text: "Practical coats for labs, workshops and art classes.",
  },
  {
    title: "Tracksuits and sports wear",
    text: "Comfortable sports kit for PE, teams and school events.",
  },
];

const reasons = [
  {
    title: "Sample approval first",
    text: "We make one sample of each item for your school to approve before the full order is cut.",
  },
  {
    title: "A clear written price",
    text: "You receive a written quotation with the price per item, so there are no surprises.",
  },
  {
    title: "Quality checked",
    text: "Every order is checked for stitching, sizing and finishing before it is packed.",
  },
  {
    title: "Delivered to your school",
    text: "We deliver the order packed by size or class, and replace or alter faulty items.",
  },
  {
    title: "Flexible and responsive",
    text: "As a small local team, we can respond quickly to changes in quantity or sizing.",
  },
  {
    title: "Easy to visit",
    text: "Our workshop is at Crescent Business Stalls, Uhuru Market, Shop B12, so school representatives can come and see samples.",
  },
];

const steps = [
  [
    "Enquiry",
    "Tell us the items, quantities, design and delivery date you need.",
  ],
  [
    "Quotation",
    "We cost the fabric and labour and send a written price per item.",
  ],
  [
    "Agreement and deposit",
    "Both sides sign the order form and the agreed deposit is paid.",
  ],
  [
    "Measurements and sizing",
    "We collect your size list or measure the learners, and confirm quantities per size.",
  ],
  [
    "Sample approval",
    "We make a sample of each item for your school to approve.",
  ],
  [
    "Production and quality check",
    "We cut, sew, finish and press every item, then check it.",
  ],
  [
    "Delivery and final payment",
    "We deliver the order and the balance is paid.",
  ],
];

export default function SchoolUniformsPage() {
  return (
    <main>
      <PageHero
        eyebrow="SCHOOL UNIFORMS"
        title="Uniforms made right, delivered on time"
        intro="We make school uniforms to your approved design for schools, nurseries and kindergartens across Nairobi."
      />

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="font-display text-3xl">What we make</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <div key={i.title} className="rounded-xl border border-gold/25 p-6">
              <h3 className="font-display text-xl text-gold">{i.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {i.text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          We also make matching wear for churches, companies, hotels,
          restaurants, security firms and sports clubs.
        </p>
      </section>

      <section className="border-y border-gold/20 bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl">Why schools choose us</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title}>
                <h3 className="font-semibold text-ivory">{r.title}</h3>
                <p className="mt-1 text-sm text-muted">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl">How an order works</h2>
        <ol className="mt-8 space-y-5">
          {steps.map(([t, d], idx) => (
            <li key={t} className="flex gap-5">
              <span className="font-display text-3xl text-gold">{idx + 1}</span>
              <div>
                <h3 className="font-semibold">{t}</h3>
                <p className="text-sm text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        title="Planning your school’s next uniform order?"
        text="Send us your items, quantities and date, and we will send you a written quote."
      />
    </main>
  );
}

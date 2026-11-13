import Image from "next/image";
import Link from "next/link";
import WorkPreview from "../components/WorkPreview";

const offers = [
  {
    title: "School Uniforms",
    text: "Shirts, trousers, skirts, sweaters and tracksuits made to your school’s approved design, with a sample approved before the full order is cut.",
    href: "/school-uniforms",
  },
  {
    title: "Made to Measure",
    text: "Suits, dresses, African wear and outfits for weddings, graduations and church, made to your measurements. Alterations and repairs too.",
    href: "/services",
  },
  {
    title: "Clothing Line",
    text: "Our own everyday and branded wear in small batches, plus matching outfits for churches, companies and teams.",
    href: "/shop",
  },
];

const steps = [
  [
    "1",
    "Tell us what you need",
    "Send an enquiry with the items, quantities and date.",
  ],
  [
    "2",
    "Get a clear quote",
    "We price every item and send you the full cost in writing.",
  ],
  [
    "3",
    "Measure and approve",
    "We take measurements and make a sample for you to approve.",
  ],
  [
    "4",
    "Delivered on time",
    "We finish, check quality and deliver to your door or school.",
  ],
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-sm tracking-[0.3em] text-gold">
            TAILORING · UNIFORMS · CLOTHING LINE
          </p>
          <h1 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">
            We outfit. <span className="text-gold">You stand out.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            Made-to-measure clothing, school uniforms and our own clothing line,
            found at Uhuru Market, Nairobi.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-gold px-7 py-3 font-semibold text-ink transition hover:bg-gold-light"
            >
              Get a Quote
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-gold px-7 py-3 font-semibold text-gold transition hover:bg-gold hover:text-ink"
            >
              Shop the collection
            </Link>
          </div>
        </div>
        <Image
          src="/logo.png"
          alt="Nyarumba Outfitters logo"
          width={1020}
          height={960}
          priority
          className="mx-auto w-full max-w-md"
        />
      </section>

      <WorkPreview />

      <section className="border-y border-gold/20 bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl">What we make</h2>
          <div className="mt-2 h-0.75 w-16 bg-linear-to-r from-gold from-70% to-brand-red to-70%" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {offers.map((o) => (
              <Link
                key={o.title}
                href={o.href}
                className="rounded-xl border border-gold/25 p-6 transition hover:border-gold"
              >
                <h3 className="font-display text-xl text-gold">{o.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {o.text}
                </p>
                <span className="mt-4 inline-block text-sm text-ivory">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl">How it works</h2>
        <div className="mt-2 h-0.75 w-16 bg-linear-to-r from-gold from-70% to-brand-red to-70%" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([n, t, d]) => (
            <div key={n}>
              <p className="font-display text-4xl text-gold">{n}</p>
              <h3 className="mt-2 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-gold/20 bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-14 text-center">
          <h2 className="font-display text-3xl">Ready to be outfitted?</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">
            Tell us what you need and we will send you a clear quote.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-light"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </main>
  );
}

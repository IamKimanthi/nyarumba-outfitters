import type { Metadata } from "next";
import QuoteForm from "../../components/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote | Nyarumba Outfitters",
  description:
    "Request a quote for school uniforms, made-to-order tailoring or our clothing line.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-5">
      <div className="md:col-span-2">
        <p className="text-sm tracking-[0.3em] text-gold">CONTACT</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">Get a quote</h1>
        <div className="mt-3 h-0.75 w-16 bg-linear-to-r from-gold from-70% to-brand-red to-70%" />
        <p className="mt-5 text-muted">
          Tell us what you need and we will send you a clear written quote on
          WhatsApp.
        </p>

        <div className="mt-8 space-y-5 text-sm">
          <div>
            <p className="font-semibold text-ivory">WhatsApp</p>
            <a
              href="https://wa.me/254725640405"
              className="text-muted hover:text-gold"
            >
              0725 640 405
            </a>
          </div>
          <div>
            <p className="font-semibold text-ivory">Visit us</p>
            <p className="text-muted">
              Crescent Business Stalls, Uhuru Market, Shop B12, Nairobi
            </p>
          </div>
          <div>
            <p className="font-semibold text-ivory">Opening hours</p>
            <p className="text-muted">Daily, 7:00 a.m. to 7:00 p.m.</p>
          </div>
          <div>
            <p className="font-semibold text-ivory">Social media</p>
            <p className="text-muted">@nyarumba_outfitters</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gold/25 bg-panel p-6 sm:p-8 md:col-span-3">
        <QuoteForm />
      </div>
    </main>
  );
}

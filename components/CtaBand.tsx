import Link from "next/link";

export default function CtaBand({
  title = "Ready to be outfitted?",
  text = "Tell us what you need and we will send you a clear quote.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="border-t border-gold/20 bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-14 text-center">
        <h2 className="font-display text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">{text}</p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-light"
        >
          Request a Quote
        </Link>
      </div>
    </section>
  );
}

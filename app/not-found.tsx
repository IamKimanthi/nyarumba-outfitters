import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="text-sm tracking-[0.3em] text-gold">404</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-muted">
        We couldn’t find that page. Try the shop or send us a quote request.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-gold px-7 py-3 font-semibold text-ink transition hover:bg-gold-light"
        >
          Go home
        </Link>
        <Link
          href="/shop"
          className="rounded-full border border-gold px-7 py-3 font-semibold text-gold transition hover:bg-gold hover:text-ink"
        >
          Visit the workshop
        </Link>
      </div>
    </main>
  );
}

import Link from "next/link";
import CartLink from "./CartLink";

const links = [
  { href: "/services", label: "Services" },
  { href: "/school-uniforms", label: "School Uniforms" },
  { href: "/clothing-line", label: "Clothing Line" },
  { href: "/shop", label: "Shop" },
  { href: "/our-work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="font-display text-lg tracking-widest text-ivory sm:text-xl"
        >
          NYARUMBA <span className="text-gold">OUTFITTERS</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-muted transition hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <CartLink className="text-gold transition hover:text-gold-light" />
          <Link
            href="/contact"
            className="rounded-full bg-gold px-5 py-2 font-semibold text-ink transition hover:bg-gold-light"
          >
            Get a Quote
          </Link>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <CartLink className="text-sm text-gold" />
          <details className="relative">
            <summary className="cursor-pointer list-none rounded border border-gold/50 px-3 py-2 text-sm text-gold [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <div className="absolute right-0 mt-3 w-56 rounded-lg border border-gold/30 bg-panel p-4 shadow-xl">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block py-2 text-ivory hover:text-gold"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-3 block rounded-full bg-gold px-4 py-2 text-center font-semibold text-ink"
              >
                Get a Quote
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

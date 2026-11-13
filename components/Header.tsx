import Link from "next/link";
import CartLink from "./CartLink";
import MobileMenu from "./MobileMenu";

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
        <Link href="/" className="font-display text-lg tracking-widest text-ivory sm:text-xl">
          NYARUMBA <span className="text-gold">OUTFITTERS</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-muted transition hover:text-gold">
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

        <div className="flex items-center gap-2 md:hidden">
          <CartLink className="rounded-full border border-gold/50 px-4 py-2 text-sm text-gold transition hover:bg-gold hover:text-ink" />
          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}

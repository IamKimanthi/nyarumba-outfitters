import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-panel">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-4">
        <div>
          <p className="font-display text-xl tracking-widest">
            NYARUMBA <span className="text-gold">OUTFITTERS</span>
          </p>
          <p className="mt-2 text-sm text-muted">We outfit. You stand out.</p>
        </div>
        <div className="text-sm text-muted">
          <p className="mb-2 font-semibold text-ivory">Visit us</p>
          <p>Crescent Business Stalls, Uhuru Market, Shop B12, Nairobi</p>
          <p>Open daily, 7:00 a.m. to 7:00 p.m.</p>
        </div>
        <div className="text-sm text-muted">
          <p className="mb-2 font-semibold text-ivory">Get in touch</p>
          <p>
            <a href="https://wa.me/254725640405" className="hover:text-gold">
              WhatsApp: 0725 640 405
            </a>
          </p>
          <p className="mt-2 flex gap-4">
            <a
              href="https://www.instagram.com/nyarumba_outfitters"
              className="hover:text-gold"
            >
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@nyarumba_outfitters"
              className="hover:text-gold"
            >
              TikTok
            </a>
            <a
              href="https://www.facebook.com/nyarumba_outfitters"
              className="hover:text-gold"
            >
              Facebook
            </a>
          </p>
        </div>
        <div className="text-sm text-muted">
          <p className="mb-2 font-semibold text-ivory">Help</p>
          <ul className="space-y-1">
            <li>
              <Link href="/shop" className="hover:text-gold">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-gold">
                Returns and refunds
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-gold">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-gold">
                Terms of service
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/20 py-4 text-center text-xs text-muted">
        © 2026 Nyarumba Outfitters. All rights reserved.
      </div>
    </footer>
  );
}

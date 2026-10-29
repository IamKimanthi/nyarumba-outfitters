import Link from "next/link";
import { LogoutButton } from "./LogoutButton";

type Current = "orders" | "password";

export default function AdminHeader({ current }: { current: Current }) {
  const tab = (key: Current) =>
    key === current ? "text-gold" : "text-muted transition hover:text-gold";

  return (
    <header className="border-b border-gold/30 bg-panel">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg tracking-widest">
            NYARUMBA <span className="text-gold">OUTFITTERS</span>
          </span>
          <span className="rounded-full border border-gold/50 px-3 py-0.5 text-xs tracking-widest text-gold">
            ADMIN
          </span>
        </div>
        <nav className="flex flex-wrap items-center gap-5 text-sm">
          <Link href="/admin" className={tab("orders")}>
            Orders
          </Link>
          <Link href="/admin/password" className={tab("password")}>
            Change password
          </Link>
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition hover:text-gold"
          >
            View website
          </Link>
          <LogoutButton />
        </nav>
      </div>
    </header>
  );
}

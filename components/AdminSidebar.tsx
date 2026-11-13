import Link from "next/link";
import { ORDER_VIEWS, PAYMENT_VIEWS, type AdminView } from "../data/adminViews";

export default function AdminSidebar({
  current,
  counts,
}: {
  current: string;
  counts: Record<string, number>;
}) {
  const item = (v: AdminView) => {
    const active = v.key === current;
    const href = v.key === "all" ? "/admin" : `/admin?view=${v.key}`;
    return (
      <Link
        key={v.key}
        href={href}
        className={`flex shrink-0 items-center justify-between gap-3 rounded-full px-4 py-2 text-sm transition ${
          active
            ? "bg-gold font-semibold text-ink"
            : "text-muted hover:bg-panel hover:text-gold"
        }`}
      >
        <span>{v.label}</span>
        <span
          className={`rounded-full px-2 text-xs ${active ? "bg-ink/20" : "bg-ink"}`}
        >
          {counts[v.key] ?? 0}
        </span>
      </Link>
    );
  };

  return (
    <aside className="md:w-56 md:shrink-0">
      <p className="mb-2 hidden text-xs tracking-widest text-muted md:block">
        ORDER STATUS
      </p>
      <nav className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:gap-1 md:overflow-visible md:pb-0">
        {ORDER_VIEWS.map(item)}
      </nav>
      <p className="mb-2 mt-6 hidden text-xs tracking-widest text-muted md:block">
        PAYMENT
      </p>
      <nav className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:gap-1 md:overflow-visible md:pb-0">
        {PAYMENT_VIEWS.map(item)}
      </nav>
    </aside>
  );
}

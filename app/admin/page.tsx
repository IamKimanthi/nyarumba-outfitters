import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getDatabase } from "@netlify/database";
import { isAdmin } from "../../lib/auth";
import { formatKES } from "../../data/products";
import { findView } from "../../data/adminViews";
import {
  type OrderRow,
  statusLabel,
  paymentLabel,
  formatWhen,
} from "../../lib/orders";
import AdminHeader from "../../components/AdminHeader";
import AdminSidebar from "../../components/AdminSidebar";

export const metadata: Metadata = {
  title: "Orders | Admin",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ view?: string }>;
type Summary = Pick<
  OrderRow,
  | "id"
  | "reference"
  | "created_at"
  | "customer_name"
  | "total"
  | "status"
  | "payment_status"
>;
type CountRow = { k: string; n: string | number };

async function Content({ searchParams }: { searchParams: SearchParams }) {
  if (!(await isAdmin())) redirect("/admin/login");

  const { view: viewKey } = await searchParams;
  const view = findView(viewKey);
  const db = getDatabase();

  const statusCounts = await db.sql<CountRow>`
    SELECT status AS k, count(*) AS n FROM orders GROUP BY status`;
  const payCounts = await db.sql<CountRow>`
    SELECT payment_status AS k, count(*) AS n FROM orders GROUP BY payment_status`;

  const counts: Record<string, number> = {};
  let total = 0;
  for (const r of statusCounts) {
    counts[r.k] = Number(r.n);
    total += Number(r.n);
  }
  for (const r of payCounts) counts[r.k] = Number(r.n);
  counts.all = total;

  const orders = await db.sql<Summary>`
    SELECT id, reference, created_at, customer_name, total, status, payment_status
    FROM orders
    WHERE ${view.kind}::text = 'all'
       OR (${view.kind}::text = 'status' AND status = ${view.value}::text)
       OR (${view.kind}::text = 'payment' AND payment_status = ${view.value}::text)
    ORDER BY created_at DESC
    LIMIT 100`;

  return (
    <div className="flex flex-col gap-8 md:flex-row">
      <AdminSidebar current={view.key} counts={counts} />

      <section className="min-w-0 flex-1">
        <h1 className="font-display text-3xl">{view.label}</h1>
        <p className="mt-1 text-muted">
          {orders.length} order{orders.length === 1 ? "" : "s"}
        </p>

        {orders.length === 0 && (
          <p className="mt-8 rounded-xl border border-gold/25 p-8 text-center text-muted">
            No orders here yet.
          </p>
        )}

        <div className="mt-6 space-y-3">
          {orders.map((o) => (
            <Link
              key={String(o.id)}
              href={`/admin/orders/${o.id}?from=${view.key}`}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/25 bg-panel p-5 transition hover:border-gold"
            >
              <div>
                <p className="font-semibold text-gold">{o.reference}</p>
                <p className="text-sm">{o.customer_name}</p>
                <p className="text-xs text-muted">{formatWhen(o.created_at)}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{formatKES(o.total)}</p>
                <p className="text-xs text-muted">
                  {statusLabel[o.status] ?? o.status} ·{" "}
                  {paymentLabel[o.payment_status] ?? o.payment_status}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function AdminPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <>
      <AdminHeader current="orders" />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <Suspense
          fallback={
            <p className="py-20 text-center text-muted">Loading orders...</p>
          }
        >
          <Content searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}

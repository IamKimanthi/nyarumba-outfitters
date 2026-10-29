import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getDatabase } from "@netlify/database";
import { isAdmin } from "../../../../lib/auth";
import { formatKES } from "../../../../data/products";
import { findView } from "../../../../data/adminViews";
import {
  type ItemRow,
  type OrderRow,
  statusLabel,
  paymentLabel,
  waLink,
  formatWhen,
} from "../../../../lib/orders";
import AdminHeader from "../../../../components/AdminHeader";
import { OrderControls } from "../../../../components/AdminControls";

export const metadata: Metadata = {
  title: "Order | Admin",
  robots: { index: false, follow: false },
};

type Params = Promise<{ id: string }>;
type SearchParams = Promise<{ from?: string }>;

async function Detail({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  if (!(await isAdmin())) redirect("/admin/login");

  const { id } = await params;
  const { from } = await searchParams;
  const orderId = Number(id);
  if (!Number.isInteger(orderId)) notFound();

  const view = findView(from);
  const backHref = view.key === "all" ? "/admin" : `/admin?view=${view.key}`;

  const db = getDatabase();
  const rows = await db.sql<OrderRow>`
    SELECT id, reference, created_at, customer_name, customer_phone, customer_email,
           delivery_zone, delivery_fee, delivery_address, notes, subtotal, total,
           status, payment_status
    FROM orders
    WHERE id = ${orderId}`;
  const o = rows[0];
  if (!o) notFound();

  const lines = await db.sql<ItemRow>`
    SELECT order_id, product_name, size, unit_price, quantity
    FROM order_items
    WHERE order_id = ${orderId}
    ORDER BY id`;

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href={backHref}
        className="inline-block rounded-full border border-gold px-5 py-2 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink"
      >
        ← Back to orders
      </Link>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-gold">{o.reference}</h1>
          <p className="mt-1 text-sm text-muted">
            Placed {formatWhen(o.created_at)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xl font-semibold">{formatKES(o.total)}</p>
          <p className="text-xs text-muted">
            {statusLabel[o.status] ?? o.status} ·{" "}
            {paymentLabel[o.payment_status] ?? o.payment_status}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-6 rounded-xl border border-gold/25 bg-panel p-6 text-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted">Customer</p>
            <p>{o.customer_name}</p>
            <a
              href={waLink(o.customer_phone)}
              className="text-gold hover:underline"
            >
              {o.customer_phone} (WhatsApp)
            </a>
            {o.customer_email && (
              <p className="text-muted">{o.customer_email}</p>
            )}
          </div>
          <div>
            <p className="text-xs text-muted">Delivery</p>
            <p>{o.delivery_zone}</p>
            {o.delivery_address && (
              <p className="text-muted">{o.delivery_address}</p>
            )}
          </div>
        </div>

        {o.notes && (
          <div>
            <p className="text-xs text-muted">Notes</p>
            <p>{o.notes}</p>
          </div>
        )}

        <div>
          <p className="mb-2 text-xs text-muted">Items</p>
          <ul className="space-y-1">
            {lines.map((l, idx) => (
              <li key={idx} className="flex justify-between gap-3">
                <span>
                  {l.product_name}
                  {l.size ? ` (${l.size})` : ""} x{l.quantity}
                </span>
                <span>{formatKES(l.unit_price * l.quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 flex justify-between border-t border-gold/20 pt-2 text-muted">
            <span>Delivery</span>
            <span>{formatKES(o.delivery_fee)}</span>
          </p>
          <p className="flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-gold">{formatKES(o.total)}</span>
          </p>
        </div>

        <OrderControls
          id={String(o.id)}
          status={o.status}
          paymentStatus={o.payment_status}
          backHref={backHref}
        />
      </div>
    </div>
  );
}

export default function OrderPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  return (
    <>
      <AdminHeader current="orders" />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <Suspense
          fallback={
            <p className="py-20 text-center text-muted">Loading order...</p>
          }
        >
          <Detail params={params} searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}

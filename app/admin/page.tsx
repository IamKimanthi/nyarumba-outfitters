import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getDatabase } from "@netlify/database";
import { isAdmin } from "../../lib/auth";
import { formatKES } from "../../data/products";
import { OrderControls, LogoutButton } from "../../components/AdminControls";

export const metadata: Metadata = {
  title: "Orders | Admin",
  robots: { index: false, follow: false },
};

type OrderRow = {
  id: string | number;
  reference: string;
  created_at: Date | string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  delivery_zone: string;
  delivery_fee: number;
  delivery_address: string | null;
  notes: string | null;
  subtotal: number;
  total: number;
  status: string;
  payment_status: string;
};
type ItemRow = {
  order_id: string | number;
  product_name: string;
  size: string | null;
  unit_price: number;
  quantity: number;
};

const statusLabel: Record<string, string> = {
  new: "New",
  confirmed: "Confirmed",
  making: "Making",
  ready: "Ready",
  delivered: "Delivered",
  cancelled: "Cancelled",
};
const paymentLabel: Record<string, string> = {
  unpaid: "Unpaid",
  deposit_paid: "Deposit paid",
  paid: "Paid",
  refunded: "Refunded",
};

function waLink(phone: string) {
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("0")) d = "254" + d.slice(1);
  else if (d.length === 9) d = "254" + d;
  return `https://wa.me/${d}`;
}

async function Orders() {
  if (!(await isAdmin())) redirect("/admin/login");

  const db = getDatabase();
  const orders = await db.sql<OrderRow>`
    SELECT id, reference, created_at, customer_name, customer_phone, customer_email,
           delivery_zone, delivery_fee, delivery_address, notes, subtotal, total,
           status, payment_status
    FROM orders
    ORDER BY created_at DESC
    LIMIT 100`;
  const items = await db.sql<ItemRow>`
    SELECT order_id, product_name, size, unit_price, quantity
    FROM order_items
    WHERE order_id IN (SELECT id FROM orders ORDER BY created_at DESC LIMIT 100)`;

  const byOrder = new Map<string, ItemRow[]>();
  for (const it of items) {
    const key = String(it.order_id);
    byOrder.set(key, [...(byOrder.get(key) ?? []), it]);
  }
  const newCount = orders.filter((o) => o.status === "new").length;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl">Orders</h1>
          <p className="mt-1 text-muted">
            {orders.length} order{orders.length === 1 ? "" : "s"} · {newCount}{" "}
            new
          </p>
        </div>
        <LogoutButton />
      </div>

      {orders.length === 0 && (
        <p className="mt-10 rounded-xl border border-gold/25 p-8 text-center text-muted">
          No orders yet.
        </p>
      )}

      <div className="mt-8 space-y-4">
        {orders.map((o) => {
          const lines = byOrder.get(String(o.id)) ?? [];
          return (
            <details
              key={String(o.id)}
              className="rounded-xl border border-gold/25 bg-panel"
            >
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="font-semibold text-gold">{o.reference}</p>
                  <p className="text-sm">{o.customer_name}</p>
                  <p className="text-xs text-muted">
                    {new Date(o.created_at).toLocaleString("en-KE", {
                      timeZone: "Africa/Nairobi",
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatKES(o.total)}</p>
                  <p className="text-xs text-muted">
                    {statusLabel[o.status] ?? o.status} ·{" "}
                    {paymentLabel[o.payment_status] ?? o.payment_status}
                  </p>
                </div>
              </summary>

              <div className="space-y-5 border-t border-gold/20 p-5 text-sm">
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
                />
              </div>
            </details>
          );
        })}
      </div>
    </>
  );
}

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10">
      <Suspense
        fallback={
          <p className="py-20 text-center text-muted">Loading orders...</p>
        }
      >
        <Orders />
      </Suspense>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useCart, cart } from "./cart";
import { formatKES } from "../data/products";

export default function CartView() {
  const { items, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-gold/25 p-10 text-center">
        <p className="text-muted">Your cart is empty.</p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-full bg-gold px-7 py-3 font-semibold text-ink transition hover:bg-gold-light"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ul className="divide-y divide-gold/20 rounded-xl border border-gold/25">
        {items.map((i) => (
          <li
            key={`${i.slug}-${i.size}`}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p className="font-semibold">{i.name}</p>
              {i.size && <p className="text-sm text-muted">Size: {i.size}</p>}
              <p className="text-sm text-gold">{formatKES(i.price)}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => cart.setQty(i.slug, i.size, i.qty - 1)}
                className="h-9 w-9 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-ink"
              >
                -
              </button>
              <span className="w-6 text-center">{i.qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => cart.setQty(i.slug, i.size, i.qty + 1)}
                className="h-9 w-9 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-ink"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => cart.remove(i.slug, i.size)}
                className="ml-2 text-sm text-muted hover:text-brand-red"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-lg">
          Subtotal: <span className="text-gold">{formatKES(total)}</span>
        </p>
        <div className="flex gap-3">
          <Link
            href="/shop"
            className="rounded-full border border-gold px-6 py-3 font-semibold text-gold transition hover:bg-gold hover:text-ink"
          >
            Keep shopping
          </Link>
          <Link
            href="/checkout"
            className="rounded-full bg-gold px-7 py-3 font-semibold text-ink transition hover:bg-gold-light"
          >
            Checkout
          </Link>
        </div>
      </div>
      <p className="mt-3 text-xs text-muted">Delivery is added at checkout.</p>
    </div>
  );
}

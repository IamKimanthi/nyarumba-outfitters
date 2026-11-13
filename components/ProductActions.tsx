"use client";

import { useState } from "react";
import Link from "next/link";
import { Product, formatKES, priceFor } from "../data/products";
import { cart } from "./cart";

const WHATSAPP = "254725640405";

export default function ProductActions({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [added, setAdded] = useState(false);
  const price = priceFor(product, size);

  if (price === undefined) {
    return (
      <div>
        <p className="text-lg text-gold">Priced by measurements</p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-light"
        >
          Request a quote
        </Link>
      </div>
    );
  }

  const lines = ["Hello Nyarumba Outfitters, I would like to order:", product.name];
  if (size) lines.push(`Size: ${size}`);
  lines.push(`Price: ${formatKES(price)}`);
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;

  function add() {
    if (price === undefined) return;
    cart.add({ slug: product.slug, name: product.name, price, size });
    setAdded(true);
  }

  return (
    <div>
      <p className="text-2xl text-gold">{formatKES(price)}</p>

      {product.sizes.length > 0 && (
        <div className="mt-5">
          <p className="mb-2 text-sm text-muted">Size</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setAdded(false);
                }}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  s === size
                    ? "border-gold bg-gold font-semibold text-ink"
                    : "border-gold/30 text-ivory hover:border-gold"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={add}
          className="rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-light"
        >
          Add to cart
        </button>
        <a
          href={url}
          className="rounded-full border border-gold px-8 py-3 font-semibold text-gold transition hover:bg-gold hover:text-ink"
        >
          Order on WhatsApp
        </a>
      </div>

      {added && (
        <p className="mt-4 text-sm text-gold">
          Added to your cart.{" "}
          <Link href="/cart" className="underline">
            View cart
          </Link>
        </p>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";

const WHATSAPP = "254725640405";

export default function ProductActions({
  name,
  price,
  sizes,
}: {
  name: string;
  price: string;
  sizes: string[];
}) {
  const [size, setSize] = useState(sizes[0] ?? "");

  const lines = ["Hello Nyarumba Outfitters, I would like to order:", name];
  if (size) lines.push(`Size: ${size}`);
  lines.push(`Price: ${price}`);
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;

  return (
    <div>
      {sizes.length > 0 && (
        <>
          <p className="mb-2 text-sm text-muted">Size</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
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
        </>
      )}
      <a
        href={url}
        className="mt-6 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-light"
      >
        Order on WhatsApp
      </a>
    </div>
  );
}

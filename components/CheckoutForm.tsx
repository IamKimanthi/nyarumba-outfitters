"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart, cart } from "./cart";
import { formatKES } from "../data/products";
import { deliveryZones } from "../data/delivery";

const WHATSAPP = "254725640405";
const field =
  "w-full rounded-lg border border-gold/30 bg-ink px-4 py-3 text-ivory scheme-dark placeholder:text-muted focus:border-gold focus:outline-none";

type Done = { reference: string; total: number; whatsappUrl: string };

export default function CheckoutForm() {
  const { items, total } = useCart();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    zone: deliveryZones[0].name,
    address: "",
    notes: "",
    website: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Done | null>(null);

  const zone =
    deliveryZones.find((z) => z.name === form.zone) ?? deliveryZones[0];
  const grandTotal = total + zone.fee;

  function update(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please add your name and phone number.");
      return;
    }
    if (zone.fee > 0 && !form.address.trim()) {
      setError("Please add your delivery town or address.");
      return;
    }
    setError("");
    setBusy(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({ slug: i.slug, size: i.size, qty: i.qty })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      const lines = [
        `Hello Nyarumba Outfitters, I have placed order ${data.reference}:`,
        "",
        ...items.map(
          (i) =>
            `- ${i.name}${i.size ? ` (size ${i.size})` : ""} x${i.qty}: ${formatKES(i.price * i.qty)}`,
        ),
        "",
        `Delivery: ${zone.name} (${formatKES(zone.fee)})`,
        `Total: ${formatKES(data.total)}`,
        "",
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
      ];
      if (form.address) lines.push(`Delivery address: ${form.address}`);
      if (form.notes) lines.push(`Notes: ${form.notes}`);

      setDone({
        reference: data.reference,
        total: data.total,
        whatsappUrl: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`,
      });
      cart.clear();
    } catch {
      setError(
        "We could not reach the server. Check your connection and try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-gold/25 bg-panel p-8 text-center">
        <p className="text-sm tracking-[0.3em] text-gold">ORDER RECEIVED</p>
        <p className="mt-3 font-display text-4xl">{done.reference}</p>
        <p className="mt-2 text-muted">Total: {formatKES(done.total)}</p>
        <p className="mt-5 text-muted">
          Thank you. Tap the button below to send your order to us on WhatsApp
          so we can confirm it and arrange payment. Keep your order number.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={done.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-light"
          >
            Send order on WhatsApp
          </a>
          <Link
            href="/shop"
            className="rounded-full border border-gold px-8 py-3 font-semibold text-gold transition hover:bg-gold hover:text-ink"
          >
            Back to the shop
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-gold/25 p-10 text-center">
        <p className="text-muted">Your cart is empty.</p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-full bg-gold px-7 py-3 font-semibold text-ink"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 md:grid-cols-5">
      <form onSubmit={submit} className="space-y-5 md:col-span-3">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Your name *</span>
            <input
              name="name"
              value={form.name}
              onChange={update}
              className={field}
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Phone number *</span>
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={update}
              placeholder="07xx xxx xxx"
              className={field}
            />
          </label>
        </div>
        <label className="block text-sm">
          <span className="mb-1 block text-muted">Email (optional)</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={update}
            className={field}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-muted">Delivery</span>
          <select
            name="zone"
            value={form.zone}
            onChange={update}
            className={field}
          >
            {deliveryZones.map((z) => (
              <option key={z.name}>{z.name}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-muted">
            Delivery town or address
          </span>
          <textarea
            name="address"
            rows={2}
            value={form.address}
            onChange={update}
            className={field}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-muted">Notes (optional)</span>
          <textarea
            name="notes"
            rows={2}
            value={form.notes}
            onChange={update}
            className={field}
          />
        </label>

        <input
          name="website"
          value={form.website}
          onChange={update}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        {error && <p className="text-sm text-brand-red">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-light disabled:opacity-60"
        >
          {busy ? "Placing your order..." : "Place order"}
        </button>
        <p className="text-center text-xs text-muted">
          Online payment with M-Pesa and card is coming soon. For now we confirm
          your order and payment on WhatsApp.
        </p>
      </form>

      <aside className="h-fit rounded-xl border border-gold/25 bg-panel p-6 md:col-span-2">
        <h2 className="font-display text-xl">Order summary</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((i) => (
            <li
              key={`${i.slug}-${i.size}`}
              className="flex justify-between gap-3"
            >
              <span className="text-muted">
                {i.name}
                {i.size ? ` (${i.size})` : ""} x{i.qty}
              </span>
              <span>{formatKES(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-2 border-t border-gold/20 pt-4 text-sm">
          <p className="flex justify-between">
            <span className="text-muted">Subtotal</span>
            <span>{formatKES(total)}</span>
          </p>
          <p className="flex justify-between">
            <span className="text-muted">Delivery</span>
            <span>{formatKES(zone.fee)}</span>
          </p>
          <p className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span className="text-gold">{formatKES(grandTotal)}</span>
          </p>
        </div>
      </aside>
    </div>
  );
}

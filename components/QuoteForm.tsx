"use client";

import { useState } from "react";

const NEEDS = [
  "School uniforms",
  "Made-to-order outfit",
  "Clothing line or branded wear",
  "Alterations or repairs",
  "Something else",
];
const WHATSAPP = "254725640405";
const field =
  "w-full rounded-lg border border-gold/30 bg-ink px-4 py-3 text-ivory [color-scheme:dark] placeholder:text-muted focus:border-gold focus:outline-none";

export default function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    need: NEEDS[0],
    quantity: "",
    date: "",
    details: "",
  });
  const [error, setError] = useState("");

  function update(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please add your name and phone number.");
      return;
    }
    setError("");
    const lines = [
      "Hello Nyarumba Outfitters, I would like a quote.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `I need: ${form.need}`,
    ];
    if (form.quantity) lines.push(`Quantity: ${form.quantity}`);
    if (form.date) lines.push(`Needed by: ${form.date}`);
    if (form.details) lines.push(`Details: ${form.details}`);
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  }

  return (
    <form onSubmit={submit} className="space-y-5">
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
        <span className="mb-1 block text-muted">What do you need?</span>
        <select
          name="need"
          value={form.need}
          onChange={update}
          className={field}
        >
          {NEEDS.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block text-muted">Quantity</span>
          <input
            name="quantity"
            value={form.quantity}
            onChange={update}
            placeholder="e.g. 120 shirts"
            className={field}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-muted">Needed by</span>
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={update}
            className={field}
          />
        </label>
      </div>

      <label className="block text-sm">
        <span className="mb-1 block text-muted">Details</span>
        <textarea
          name="details"
          rows={4}
          value={form.details}
          onChange={update}
          placeholder="School or organisation name, items, colours, sizes…"
          className={field}
        />
      </label>

      {error && <p className="text-sm text-brand-red">{error}</p>}

      <button
        type="submit"
        className="w-full rounded-full bg-gold px-8 py-3 font-semibold text-ink transition hover:bg-gold-light"
      >
        Send quote request on WhatsApp
      </button>
      <p className="text-center text-xs text-muted">
        This opens WhatsApp with your request ready to send.
      </p>
    </form>
  );
}

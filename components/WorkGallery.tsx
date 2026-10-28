"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { work, workCategories } from "../data/work";

export default function WorkGallery() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);

  const shown =
    filter === "All" ? work : work.filter((w) => w.category === filter);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (work.length === 0) {
    return (
      <div className="rounded-xl border border-gold/25 p-10 text-center">
        <p className="font-display text-2xl text-gold">Photos coming soon</p>
        <p className="mx-auto mt-3 max-w-md text-muted">
          We are putting our finished work together. In the meantime, send us a
          quote request and we will show you examples of what we can make.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-full bg-gold px-7 py-3 font-semibold text-ink transition hover:bg-gold-light"
        >
          Get a Quote
        </Link>
      </div>
    );
  }

  const filters = ["All", ...workCategories];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f);
              setOpen(null);
            }}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              f === filter
                ? "border-gold bg-gold font-semibold text-ink"
                : "border-gold/30 text-ivory hover:border-gold"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((w, idx) => (
          <button
            key={w.src}
            type="button"
            onClick={() => setOpen(idx)}
            className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-gold/25 bg-panel text-left"
            aria-label={`View photo: ${w.alt}`}
          >
            <Image
              src={w.src}
              alt={w.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {open !== null && shown[open] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="absolute right-5 top-5 rounded-full border border-gold/50 px-4 py-2 text-sm text-gold"
          >
            Close
          </button>
          <div className="relative h-[80vh] w-full max-w-3xl">
            <Image
              src={shown[open].src}
              alt={shown[open].alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

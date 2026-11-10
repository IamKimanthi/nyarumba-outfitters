"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { work, workCategories } from "../data/work";

export default function WorkGallery() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);

  const shown = filter === "All" ? work : work.filter((w) => w.category === filter);
  const current = open !== null ? shown[open] : undefined;
  const filters = ["All", ...workCategories];

  function step(by: number) {
    setOpen((i) => (i === null ? i : (i + by + shown.length) % shown.length));
  }

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, shown.length]);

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

      <div className="mt-8 columns-2 gap-3 lg:columns-3">
        {shown.map((w, idx) => (
          <button
            key={w.src}
            type="button"
            onClick={() => setOpen(idx)}
            aria-label={`View photo: ${w.alt}`}
            className="group mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl border border-gold/25 bg-panel"
          >
            <Image
              src={w.src}
              alt={w.alt}
              width={w.width}
              height={w.height}
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="h-auto w-full transition duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/90 p-4"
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
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-gold/50 bg-black/60 px-4 py-3 text-gold"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-gold/50 bg-black/60 px-4 py-3 text-gold"
          >
            ›
          </button>
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="90vw"
            className="h-auto max-h-[85vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  );
}

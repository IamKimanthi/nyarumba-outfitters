import Image from "next/image";
import Link from "next/link";
import { work } from "../data/work";
import ShowroomVideo from "./ShowroomVideo";

// The first photos in data/work.ts are shown here. Change 8 to show more or fewer.
const featured = work.slice(0, 8);

export default function WorkPreview() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl">Our work</h2>
          <div className="mt-2 h-0.75 w-16 bg-linear-to-r from-gold from-70% to-brand-red to-70%" />
        </div>
        <Link href="/our-work" className="text-sm text-gold hover:underline">
          See all photos →
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="columns-2 gap-3 lg:col-span-2">
          {featured.map((w) => (
            <Link
              key={w.src}
              href="/our-work"
              aria-label={`See more of our work: ${w.alt}`}
              className="group mb-3 block break-inside-avoid overflow-hidden rounded-xl border border-gold/25 bg-panel"
            >
              <Image
                src={w.src}
                alt={w.alt}
                width={w.width}
                height={w.height}
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="h-auto w-full transition duration-300 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>

        <div>
          <ShowroomVideo />
          <p className="mt-3 text-center text-sm text-muted">
            A short tour of our shop at Uhuru Market
          </p>
        </div>
      </div>
    </section>
  );
}

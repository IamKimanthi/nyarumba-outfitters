import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { products } from "../../../data/products";
import ProductActions from "../../../components/ProductActions";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return p
    ? { title: `${p.name} | Nyarumba Outfitters`, description: p.description }
    : {};
}

async function Details({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <div className="mt-6 grid gap-10 md:grid-cols-2">
      <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-gold/25 bg-panel">
        {p.video ? (
          <video
            controls
            playsInline
            preload="none"
            poster={p.video.poster}
            aria-label={`Video of ${p.name}`}
            className="h-full w-full bg-black object-contain"
          >
            <source src={p.video.src} type="video/mp4" />
            Your browser does not support video.
          </video>
        ) : p.image ? (
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-7xl text-gold/40">
            NO
          </div>
        )}
      </div>
      <div>
        <p className="text-xs tracking-widest text-gold">{p.category.toUpperCase()}</p>
        <h1 className="mt-2 font-display text-4xl">{p.name}</h1>
        <p className="mt-4 text-muted">{p.description}</p>
        {p.note && <p className="mt-3 text-sm text-ivory">{p.note}</p>}
        <div className="mt-6">
          <ProductActions product={p} />
        </div>
        <p className="mt-6 text-sm text-muted">
          We deliver countrywide. The delivery cost depends on your location and is confirmed
          with you before you pay.
        </p>
      </div>
    </div>
  );
}

export default function ProductPage({ params }: Props) {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <Link href="/shop" className="text-sm text-muted hover:text-gold">
        ← Back to the shop
      </Link>
      <Suspense fallback={<p className="py-24 text-center text-muted">Loading...</p>}>
        <Details params={params} />
      </Suspense>
    </main>
  );
}

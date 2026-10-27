import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, formatKES } from "../../../data/products";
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

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <Link href="/shop" className="text-sm text-muted hover:text-gold">
        ← Back to the shop
      </Link>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-gold/25 bg-panel">
          {p.image ? (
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
          <p className="text-xs tracking-widest text-gold">
            {p.category.toUpperCase()}
          </p>
          <h1 className="mt-2 font-display text-4xl">{p.name}</h1>
          <p className="mt-3 text-2xl text-gold">{formatKES(p.price)}</p>
          <p className="mt-5 text-muted">{p.description}</p>
          <div className="mt-8">
            <ProductActions
              name={p.name}
              price={formatKES(p.price)}
              sizes={p.sizes}
            />
          </div>
          <p className="mt-6 text-sm text-muted">
            We deliver countrywide. Delivery fees are confirmed when you place
            your order.
          </p>
        </div>
      </div>
    </main>
  );
}

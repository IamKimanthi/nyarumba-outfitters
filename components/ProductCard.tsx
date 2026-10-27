import Image from "next/image";
import Link from "next/link";
import { Product, formatKES } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block overflow-hidden rounded-xl border border-gold/25 transition hover:border-gold"
    >
      <div className="relative aspect-[4/5] bg-panel">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-5xl text-gold/40">
            NO
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs tracking-widest text-muted">
          {product.category.toUpperCase()}
        </p>
        <h3 className="mt-1 font-display text-lg group-hover:text-gold">
          {product.name}
        </h3>
        <p className="mt-1 text-gold">{formatKES(product.price)}</p>
      </div>
    </Link>
  );
}

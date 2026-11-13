import Image from "next/image";
import Link from "next/link";
import { Product, formatKES, hasVariablePrice, lowestPrice } from "../data/products";

function priceLabel(product: Product) {
  const low = lowestPrice(product);
  if (low === undefined) return "Request a quote";
  return hasVariablePrice(product) ? `From ${formatKES(low)}` : formatKES(low);
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block overflow-hidden rounded-xl border border-gold/25 transition hover:border-gold"
    >
      <div className="relative aspect-4/5 bg-panel">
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
        <p className="text-xs tracking-widest text-muted">{product.category.toUpperCase()}</p>
        <h3 className="mt-1 font-display text-lg group-hover:text-gold">{product.name}</h3>
        <p className="mt-1 text-gold">{priceLabel(product)}</p>
      </div>
    </Link>
  );
}

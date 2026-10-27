"use client";

import Link from "next/link";
import { useCart } from "./cart";

export default function CartLink({ className = "" }: { className?: string }) {
  const { count } = useCart();
  return (
    <Link href="/cart" className={className}>
      Cart{count > 0 ? ` (${count})` : ""}
    </Link>
  );
}

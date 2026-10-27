"use client";

import { useSyncExternalStore } from "react";

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  size: string;
  qty: number;
};

const KEY = "nyarumba-cart";
const EMPTY: CartItem[] = [];
let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    items = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY;
  } catch {
    items = EMPTY;
  }
}

function commit(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // storage unavailable: the cart still works until the page is closed
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
function getSnapshot() {
  load();
  return items;
}
function getServerSnapshot() {
  return EMPTY;
}

export const cart = {
  add(item: Omit<CartItem, "qty">) {
    load();
    const found = items.find(
      (i) => i.slug === item.slug && i.size === item.size,
    );
    if (found)
      commit(items.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i)));
    else commit([...items, { ...item, qty: 1 }]);
  },
  setQty(slug: string, size: string, qty: number) {
    load();
    if (qty <= 0) {
      commit(items.filter((i) => !(i.slug === slug && i.size === size)));
    } else {
      commit(
        items.map((i) =>
          i.slug === slug && i.size === size ? { ...i, qty } : i,
        ),
      );
    }
  },
  remove(slug: string, size: string) {
    load();
    commit(items.filter((i) => !(i.slug === slug && i.size === size)));
  },
  clear() {
    load();
    commit([]);
  },
};

export function useCart() {
  const list = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const count = list.reduce((n, i) => n + i.qty, 0);
  const total = list.reduce((n, i) => n + i.qty * i.price, 0);
  return { items: list, count, total };
}

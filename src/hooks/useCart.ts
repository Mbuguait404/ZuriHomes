"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

export type CartItem = { planSlug: string; packageId: string };
const KEY = "cart:v1";
const listeners = new Set<() => void>();

const read = () => {
  try {
    return window.localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
};
const write = (items: CartItem[]) => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable: cart simply will not persist */
  }
  listeners.forEach((l) => l());
};
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
};

function parse(raw: string): CartItem[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v)
      ? v.filter((i): i is CartItem => typeof i?.planSlug === "string" && typeof i?.packageId === "string")
      : [];
  } catch {
    return [];
  }
}

/** Cart lives in localStorage; useSyncExternalStore keeps it SSR-safe and tab-synced. Prices are never stored. */
export function useCart() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  const items = useMemo(() => parse(raw), [raw]);
  const add = useCallback((item: CartItem) => {
    const cur = parse(read());
    if (!cur.some((i) => i.planSlug === item.planSlug && i.packageId === item.packageId)) write([...cur, item]);
  }, []);
  const remove = useCallback(
    (item: CartItem) => write(parse(read()).filter((i) => !(i.planSlug === item.planSlug && i.packageId === item.packageId))),
    [],
  );
  const clear = useCallback(() => write([]), []);
  return { items, count: items.length, add, remove, clear };
}

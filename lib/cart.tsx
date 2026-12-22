"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { WATCHES } from "./catalog";

export type BagItem = { id: string; name: string; price: number; variant: string; qty: number };

const DEFAULT_BAG: BagItem[] = [
  { id: "mf-01", name: "Abyssal Diver 40mm", price: 1850, variant: "40mm · Brushed Steel", qty: 1 },
  { id: "mf-02", name: "Meridian Chronograph 41mm", price: 2450, variant: "41mm · Charcoal Leather", qty: 1 },
];

type CartCtx = {
  items: BagItem[];
  count: number;
  total: number;
  addItem: (item: Omit<BagItem, "qty">, qty?: number) => void;
  updateQty: (index: number, delta: number) => void;
  removeItem: (index: number) => void;
  clear: () => void;
  toast: string | null;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "mf_design_bag";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>(DEFAULT_BAG);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const value = useMemo<CartCtx>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
    return {
      items,
      count,
      total,
      addItem: (item, qty = 1) => {
        setItems((prev) => {
          const next = [...prev];
          const idx = next.findIndex((i) => i.id === item.id && i.variant === item.variant);
          if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          else next.push({ ...item, qty });
          return next;
        });
        setToast(`${item.name} added to bag`);
      },
      updateQty: (index, delta) => {
        setItems((prev) => {
          const next = [...prev];
          if (!next[index]) return prev;
          next[index] = { ...next[index], qty: next[index].qty + delta };
          return next.filter((i) => i.qty > 0);
        });
      },
      removeItem: (index) => setItems((prev) => prev.filter((_, i) => i !== index)),
      clear: () => setItems([]),
      toast,
    };
  }, [items, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function getWatchImage(id: string) {
  return WATCHES.find((w) => w.id === id)?.img ?? WATCHES[0].img;
}

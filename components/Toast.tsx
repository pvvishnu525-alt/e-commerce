"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-surface-container border border-outline text-on-surface px-gutter-lg py-3 rounded flex items-center gap-gutter-md">
      <span className="material-symbols-outlined text-tertiary text-[20px]" aria-hidden="true">check_circle</span>
      <span className="font-body text-body-md">{toast}</span>
      <Link href="/cart" className="font-label text-label-sm uppercase text-tertiary hover:text-on-surface">View Bag</Link>
    </div>
  );
}

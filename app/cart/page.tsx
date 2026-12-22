"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart, getWatchImage } from "@/lib/cart";
import { formatPrice } from "@/lib/catalog";

export default function CartPage() {
  const { items, total, updateQty, removeItem } = useCart();

  return (
    <main className="flex-1 py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="border-b border-outline-variant pb-gutter-lg flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-tertiary">YOUR SELECTION</span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-gutter-xs">Shopping Bag</h1>
          </div>
          <Link href="/shop" className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant hover:text-on-surface inline-flex items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
            <span>Continue Shopping</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {items.length === 0 ? (
            <div className="lg:col-span-8 bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <span className="material-symbols-outlined text-on-surface-variant text-[36px]" aria-hidden="true">shopping_bag</span>
              <h2 className="font-headline text-headline-md text-on-surface">Your bag is empty</h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">Explore our mechanical diver, chronograph, and dress timepieces to begin your collection.</p>
              <Link href="/shop" className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-lg py-3 rounded font-label text-label-lg uppercase tracking-wider">Browse Watches</Link>
            </div>
          ) : (
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              {items.map((item, idx) => (
                <article key={`${item.id}-${item.variant}-${idx}`} className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
                  <div className="flex items-center gap-gutter-lg">
                    <Link href={`/product?id=${item.id}`} className="w-24 h-20 rounded bg-surface-container overflow-hidden shrink-0 border border-outline-variant relative block">
                      <Image src={getWatchImage(item.id)} alt={item.name} fill className="object-cover" sizes="96px" />
                    </Link>
                    <div className="flex flex-col gap-gutter-xs">
                      <Link href={`/product?id=${item.id}`} className="font-headline text-headline-md text-on-surface hover:text-tertiary">{item.name}</Link>
                      <span className="font-mono text-mono-sm text-on-surface-variant">{item.variant || "Standard Edition"}</span>
                      <span className="font-mono text-mono-md text-tertiary tabular-nums">{formatPrice(item.price)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-gutter-lg self-end sm:self-center">
                    <div className="inline-flex items-center border border-outline-variant rounded bg-surface-container">
                      <button type="button" onClick={() => updateQty(idx, -1)} aria-label="Decrease quantity" className="w-9 h-9 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high">
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">remove</span>
                      </button>
                      <span className="w-10 text-center font-mono text-mono-md text-on-surface tabular-nums">{item.qty}</span>
                      <button type="button" onClick={() => updateQty(idx, 1)} aria-label="Increase quantity" className="w-9 h-9 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high">
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
                      </button>
                    </div>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums min-w-[80px] text-right">{formatPrice(item.price * item.qty)}</span>
                    <button type="button" onClick={() => removeItem(idx)} aria-label={`Remove ${item.name}`} className="inline-flex items-center justify-center w-9 h-9 rounded text-on-surface-variant hover:text-error hover:bg-surface-container transition-colors duration-state-change">
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">delete</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <aside className="lg:col-span-4 bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface border-b border-outline-variant pb-gutter-md">Order Summary</h2>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">Subtotal</span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums">{formatPrice(total)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">Insured Express Delivery</span>
                <span className="font-mono text-mono-sm text-success uppercase">Complimentary</span>
              </div>
            </div>
            <div className="border-t border-outline-variant pt-gutter-md flex items-center justify-between">
              <span className="font-title text-title-lg text-on-surface">Total</span>
              <span className="font-mono text-headline-md text-on-surface tabular-nums">{formatPrice(total)}</span>
            </div>
            <Link href="/checkout" className="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-3.5 rounded font-label text-label-sm uppercase tracking-wider hover:bg-on-surface transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
              <span>WhatsApp Checkout</span>
            </Link>
            <p className="font-body text-body-md text-on-surface-variant text-center">
              Direct concierge confirmation via WhatsApp (+91 9495969285).
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

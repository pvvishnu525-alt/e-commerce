"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/catalog";

export default function CheckoutPage() {
  const { items, total } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const message = useMemo(() => {
    const lines = [
      "Hello MF DESIGN, I would like to place an order:",
      "",
      ...items.map((i) => `- ${i.name} (${i.variant || "Standard"}) x${i.qty} — ${formatPrice(i.price * i.qty)}`),
      "",
      `Total: ${formatPrice(total)}`,
      `Name: ${name.trim() || "[Your Name]"}`,
      `Phone: ${phone.trim() || "[Your Phone]"}`,
      `Address: ${address.trim() || "[Shipping Address]"}`,
    ];
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    return lines.join("\n");
  }, [items, total, name, phone, address, notes]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/919495969285?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="flex-1 py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="border-b border-outline-variant pb-gutter-lg flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-tertiary">DIRECT CONCIERGE ORDER</span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-gutter-xs">WhatsApp Checkout</h1>
          </div>
          <Link href="/cart" className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant hover:text-on-surface inline-flex items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
            <span>Return to Bag</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <form onSubmit={onSubmit} className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">Client &amp; Delivery Details</h2>
              <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">
                Your order summary will be pre-filled in a direct WhatsApp message to our concierge (<span className="font-mono text-mono-sm text-on-surface tabular-nums">9495969285</span>).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Full Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" required placeholder="Arjun Menon" className="w-full bg-surface border border-outline-variant rounded px-gutter-md py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Phone / WhatsApp</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="numeric" required placeholder="+91 98765 43210" className="w-full bg-surface border border-outline-variant rounded px-gutter-md py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Shipping Address</span>
              <input value={address} onChange={(e) => setAddress(e.target.value)} type="text" required placeholder="House / Street, City, State, Postal Code" className="w-full bg-surface border border-outline-variant rounded px-gutter-md py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Engraving or Strap Notes (Optional)</span>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Wrist size for bracelet sizing, gift note, or preferred delivery window..." className="w-full bg-surface border border-outline-variant rounded px-gutter-md py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
            </label>

            <div className="bg-surface border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-tertiary">WhatsApp Dispatch Preview (To: 9495969285)</span>
              <pre className="font-mono text-mono-sm text-on-surface-variant whitespace-pre-wrap break-words">{message}</pre>
            </div>

            <button type="submit" className="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-md py-3.5 rounded font-label text-label-sm uppercase tracking-wider hover:bg-on-surface transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
              <span>Order via WhatsApp · 9495969285</span>
            </button>
          </form>

          <aside className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface border-b border-outline-variant pb-gutter-md">Bag Summary</h2>
            <div className="flex flex-col gap-gutter-md">
              {items.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant">Your bag is empty. <Link href="/shop" className="text-tertiary hover:text-on-surface">Browse watches</Link>.</p>
              ) : (
                items.map((item, idx) => (
                  <div key={`${item.id}-${idx}`} className="flex items-start justify-between gap-gutter-md">
                    <div>
                      <p className="font-title text-title-md text-on-surface">{item.name}</p>
                      <p className="font-mono text-mono-sm text-on-surface-variant">{item.variant || "Standard"} · Qty {item.qty}</p>
                    </div>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">{formatPrice(item.price * item.qty)}</span>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">Insured Courier</span>
                <span className="font-mono text-mono-sm text-success uppercase">Complimentary</span>
              </div>
              <div className="flex items-center justify-between pt-gutter-xs">
                <span className="font-title text-title-lg text-on-surface">Total Due</span>
                <span className="font-mono text-headline-md text-on-surface tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

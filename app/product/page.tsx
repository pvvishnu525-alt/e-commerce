"use client";
import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getWatch, HERO_IMG, WATCHES, formatPrice } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

function ProductContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart();
  const watch = getWatch(params.get("id"));
  const [mainImg, setMainImg] = useState(watch.img);
  const [size, setSize] = useState("40mm");
  const [strap, setStrap] = useState("Brushed Steel");

  useEffect(() => {
    setMainImg(watch.img);
    setSize("40mm");
    setStrap("Brushed Steel");
  }, [watch.id, watch.img]);

  const gallery = [
    { src: watch.img, alt: "Front dial view" },
    { src: HERO_IMG, alt: "Studio angle" },
    { src: WATCHES.find((w) => w.id !== watch.id && w.category === "Chronograph")?.img || WATCHES[1].img, alt: "Chronograph edition" },
    { src: WATCHES.find((w) => w.id !== watch.id && w.category === "GMT")?.img || WATCHES[3].img, alt: "GMT bracelet detail" },
  ];

  const variant = `${size} · ${strap}`;
  const handleAdd = () => addItem({ id: watch.id, name: watch.name, price: watch.price, variant });
  const handleBuy = () => { handleAdd(); router.push("/checkout"); };

  return (
    <main className="flex-1 py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div>
          <Link href="/shop" className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
            <span>Back to All Watches</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="aspect-[4/3] bg-surface-container-low border border-outline-variant rounded-md overflow-hidden relative">
              <Image src={mainImg} alt={watch.name} fill className="object-cover" sizes="(min-width:1024px) 58vw, 100vw" priority />
            </div>
            <div className="grid grid-cols-4 gap-gutter-md">
              {gallery.map((g, i) => {
                const active = mainImg === g.src;
                return (
                  <button key={i} type="button" onClick={() => setMainImg(g.src)} className={"aspect-[4/3] rounded overflow-hidden bg-surface-container-low relative " + (active ? "border-2 border-tertiary" : "border border-outline-variant hover:border-outline")}>
                    <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="15vw" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-lg bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl">
            <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-lg">
              <span className="font-mono text-mono-sm uppercase tracking-widest text-tertiary">{watch.detailRef}</span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">{watch.name}</h1>
              <div className="flex items-center gap-gutter-md pt-gutter-xs">
                <span className="font-mono text-headline-md text-on-surface tabular-nums">{formatPrice(watch.price)}</span>
                <span className="font-label text-label-sm uppercase text-success">In Stock · Insured Shipping</span>
              </div>
            </div>

            <p className="font-body text-body-md text-on-surface-variant">{watch.detailDesc}</p>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Case Diameter</span>
              <div className="flex flex-wrap gap-gutter-sm" role="group" aria-label="Case size">
                {["38mm", "40mm", "42mm"].map((s) => (
                  <button key={s} type="button" onClick={() => setSize(s)} className={"px-gutter-md py-2 rounded font-mono text-mono-sm " + (size === s ? "bg-primary text-on-primary border border-primary" : "bg-surface-container border border-outline-variant text-on-surface hover:border-outline")}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Bracelet &amp; Strap</span>
              <div className="flex flex-wrap gap-gutter-sm" role="group" aria-label="Strap option">
                {["Brushed Steel", "Midnight Leather", "Slate Rubber"].map((s) => (
                  <button key={s} type="button" onClick={() => setStrap(s)} className={"px-gutter-md py-2 rounded font-label text-label-sm uppercase tracking-wider " + (strap === s ? "bg-primary text-on-primary border border-primary" : "bg-surface-container border border-outline-variant text-on-surface hover:border-outline")}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-gutter-md pt-gutter-sm">
              <button type="button" onClick={handleAdd} className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-3.5 rounded font-label text-label-lg uppercase tracking-wider hover:bg-on-surface transition-colors duration-state-change">
                Add to Cart
              </button>
              <button type="button" onClick={handleBuy} className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-secondary text-on-secondary border border-outline px-gutter-lg py-3.5 rounded font-label text-label-lg uppercase tracking-wider hover:bg-surface-container-high transition-colors duration-state-change">
                Buy Now
              </button>
            </div>

            <div className="border-t border-outline-variant pt-gutter-lg grid grid-cols-2 gap-gutter-md">
              <div><span className="font-label text-label-sm uppercase text-on-surface-variant block">Movement</span><span className="font-mono text-mono-sm text-on-surface">Cal. 8920 Automatic</span></div>
              <div><span className="font-label text-label-sm uppercase text-on-surface-variant block">Crystal</span><span className="font-mono text-mono-sm text-on-surface">Domed Sapphire</span></div>
              <div><span className="font-label text-label-sm uppercase text-on-surface-variant block">Water Resistance</span><span className="font-mono text-mono-sm text-on-surface tabular-nums">300m / 30 ATM</span></div>
              <div><span className="font-label text-label-sm uppercase text-on-surface-variant block">Warranty</span><span className="font-mono text-mono-sm text-on-surface">5 Years International</span></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<main className="flex-1 py-section"><div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin text-on-surface-variant font-mono text-mono-sm">Loading timepiece…</div></main>}>
      <ProductContent />
    </Suspense>
  );
}

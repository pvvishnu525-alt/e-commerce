"use client";
import Link from "next/link";
import Image from "next/image";
import { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { WATCHES, formatPrice, type Watch } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

const CATS = ["All", "Diver", "Chronograph", "Dress", "GMT"] as const;
type Cat = (typeof CATS)[number];

function ShopContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart();
  const initialCat = (params.get("category") as Cat) || "All";
  const [active, setActive] = useState<Cat>(CATS.includes(initialCat) ? initialCat : "All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured");

  useEffect(() => {
    const c = params.get("category") as Cat;
    if (c && CATS.includes(c)) setActive(c);
  }, [params]);

  const filtered = useMemo(() => {
    let list = WATCHES.filter((w) => {
      const matchCat = active === "All" || w.category === active;
      const s = q.trim().toLowerCase();
      const matchQ = !s || w.name.toLowerCase().includes(s) || w.ref.toLowerCase().includes(s) || w.category.toLowerCase().includes(s);
      return matchCat && matchQ;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [active, q, sort]);

  const pickCat = (c: Cat) => {
    setActive(c);
    const sp = new URLSearchParams(Array.from(params.entries()));
    if (c === "All") sp.delete("category"); else sp.set("category", c);
    router.replace(`/shop${sp.toString() ? `?${sp}` : ""}`);
  };

  return (
    <main className="flex-1 py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="border-b border-outline-variant pb-gutter-lg flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-tertiary">CATALOGUE 2026</span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-gutter-xs">All Timepieces</h1>
          </div>
          <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            Showing {filtered.length} {filtered.length === 1 ? "watch" : "watches"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-4">
            <label className="block relative">
              <span className="sr-only">Search watches</span>
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px] pointer-events-none" aria-hidden="true">search</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search model, ref, or caliber..." className="w-full bg-surface-container-low border border-outline-variant rounded pl-10 pr-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-state-change" />
            </label>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter by category">
            {CATS.map((c) => {
              const isA = c === active;
              return (
                <button key={c} type="button" aria-pressed={isA} onClick={() => pickCat(c)} className={"inline-flex items-center px-gutter-md py-2 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change " + (isA ? "bg-primary text-on-primary border border-primary" : "bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container")}>
                  {c}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-3 flex items-center justify-start lg:justify-end gap-gutter-sm">
            <label htmlFor="shop-sort" className="font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap">Sort by</label>
            <select id="shop-sort" value={sort} onChange={(e) => setSort(e.target.value as any)} className="bg-surface-container-low border border-outline-variant rounded px-gutter-md py-2.5 text-body-md text-on-surface focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span className="material-symbols-outlined text-on-surface-variant text-[36px]" aria-hidden="true">watch</span>
            <h2 className="font-headline text-headline-md text-on-surface">No matching timepieces</h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">Try clearing your search query or selecting a different horology category.</p>
            <button type="button" onClick={() => { setActive("All"); setQ(""); }} className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-lg py-2.5 rounded font-label text-label-sm uppercase tracking-wider">Reset Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {filtered.map((w) => (
              <WatchCard key={w.id} w={w} onAdd={() => addItem({ id: w.id, name: w.name, price: w.price, variant: "Standard Edition" })} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function WatchCard({ w, onAdd }: { w: Watch; onAdd: () => void }) {
  return (
    <article className="group h-full bg-surface-container-low border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
      <Link href={`/product?id=${w.id}`} className="block aspect-[4/3] bg-surface-container overflow-hidden relative">
        <Image src={w.img} alt={w.name} fill className="object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-[1.03]" sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />
      </Link>
      <div className="p-gutter-lg flex flex-col flex-1 justify-between gap-gutter-md">
        <div>
          <p className="font-mono text-mono-sm text-tertiary mb-gutter-xs">{w.ref} · {w.category.toUpperCase()}</p>
          <Link href={`/product?id=${w.id}`} className="font-headline text-headline-md text-on-surface hover:text-tertiary transition-colors duration-state-change">{w.name}</Link>
          <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">{w.desc}</p>
        </div>
        <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-md">
          <span className="font-mono text-mono-md text-on-surface tabular-nums">{formatPrice(w.price)}</span>
          <button type="button" onClick={onAdd} className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-md py-2 rounded font-label text-label-sm uppercase tracking-wider hover:bg-on-surface transition-colors duration-state-change">
            Add to Bag
          </button>
        </footer>
      </div>
    </article>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<main className="flex-1 py-section"><div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin text-on-surface-variant font-mono text-mono-sm">Loading catalogue…</div></main>}>
      <ShopContent />
    </Suspense>
  );
}

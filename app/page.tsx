"use client";
import Link from "next/link";
import Image from "next/image";
import { WATCHES, HERO_IMG, formatPrice } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { FeaturesAndNewsletter } from "@/components/FeaturesAndNewsletter";


export default function HomePage() {
  const { addItem } = useCart();
  const featured = WATCHES.slice(0, 3);
  const best = [WATCHES[3], WATCHES[0]];

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden border-b border-outline-variant bg-surface">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg z-10">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-tertiary">CALIBRE 2026 — GENEVA &amp; KOCHI</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Precision Engineered for Quiet Permanence
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Mechanical timepieces sculpted from brushed 316L steel, sapphire crystal, and deep oceanic slate dials. Crafted in small, numbered runs.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link href="/shop" className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-3 rounded font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:bg-on-surface">
                Explore Collection
              </Link>
              <Link href="/product?id=mf-01" className="inline-flex items-center justify-center gap-gutter-sm bg-secondary text-on-secondary border border-outline px-gutter-lg py-3 rounded font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:bg-surface-container-high">
                View Flagship
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container-low aspect-[16/10]">
              <Image src={HERO_IMG} alt="MF DESIGN mechanical watch resting on dark slate stone" fill className="object-cover" priority sizes="(min-width:1024px) 50vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-section border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div>
              <span className="font-mono text-mono-sm uppercase tracking-widest text-on-surface-variant">COLLECTIONS</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-gutter-xs">Curated Categories</h2>
            </div>
            <Link href="/shop" className="font-label text-label-lg uppercase text-tertiary hover:text-on-surface transition-colors duration-state-change inline-flex items-center gap-gutter-xs">
              <span>View All Timepieces</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {[
              { cat: "Diver", meta: "300M AUTOMATIC", title: "Diver Series", desc: "Ceramic unidirectional bezels and high-contrast luminous indices." },
              { cat: "Chronograph", meta: "COLUMN-WHEEL", title: "Chronographs", desc: "Split-second precision with recessed twin sub-dials and tachymeter." },
              { cat: "Dress", meta: "ULTRA-THIN 7.4MM", title: "Dress & Heritage", desc: "Manual-wind calibers paired with hand-stitched midnight leather." },
              { cat: "GMT", meta: "DUAL TIME ZONE", title: "GMT Traveler", desc: "Independent jumping hour hand for effortless cross-continent travel." },
            ].map((c) => (
              <Link key={c.cat} href={`/shop?category=${c.cat}`} className="group h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:bg-surface-container hover:border-outline">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-tertiary">{c.meta}</span>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-on-surface transition-colors duration-state-change" aria-hidden="true">arrow_forward</span>
                </div>
                <div>
                  <h3 className="font-headline text-headline-md text-on-surface mb-gutter-xs">{c.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{c.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-on-surface-variant">ATELIER SELECTION</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-gutter-xs">Featured Timepieces</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {featured.map((w) => (
              <article key={w.id} className="group h-full bg-surface-container-low border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
                <Link href={`/product?id=${w.id}`} className="block aspect-[4/3] bg-surface-container overflow-hidden relative">
                  <Image src={w.img} alt={w.name} fill className="object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-[1.03]" sizes="(min-width:768px) 33vw, 100vw" />
                </Link>
                <div className="p-gutter-lg flex flex-col flex-1 justify-between gap-gutter-md">
                  <div>
                    <p className="font-mono text-mono-sm text-tertiary mb-gutter-xs">{w.ref} · {w.category.toUpperCase()}</p>
                    <Link href={`/product?id=${w.id}`} className="font-headline text-headline-md text-on-surface hover:text-tertiary transition-colors duration-state-change">{w.name}</Link>
                    <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">{w.desc}</p>
                  </div>
                  <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-md">
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">{formatPrice(w.price)}</span>
                    <button type="button" onClick={() => addItem({ id: w.id, name: w.name, price: w.price, variant: "Standard Edition" })} className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-md py-2 rounded font-label text-label-sm uppercase tracking-wider hover:bg-on-surface transition-colors duration-state-change">
                      Add to Bag
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div>
              <span className="font-mono text-mono-sm uppercase tracking-widest text-tertiary">COLLECTOR FAVORITES</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-gutter-xs">Best Sellers</h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Our most requested references, backed by a 5-year mechanical warranty and direct WhatsApp concierge delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {best.map((w, i) => (
              <article key={w.id + "-" + i} className="group bg-surface-container-low border border-outline-variant rounded-md overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch">
                <Link href={`/product?id=${w.id}`} className="sm:col-span-5 bg-surface-container overflow-hidden relative min-h-[220px]">
                  <Image src={w.img} alt={w.name} fill className="object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-[1.03]" sizes="(min-width:640px) 40vw, 100vw" />
                </Link>
                <div className="sm:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-md">
                  <div>
                    <span className="font-mono text-mono-sm text-tertiary">{i === 0 ? "#1 MOST REQUESTED" : "SIGNATURE EDITION"}</span>
                    <h3 className="font-headline text-headline-md text-on-surface mt-gutter-xs">{w.name}</h3>
                    <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">{w.desc}</p>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-variant">
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">{formatPrice(w.price)}</span>
                    <button type="button" onClick={() => addItem({ id: w.id, name: w.name, price: w.price, variant: "Standard Edition" })} className="inline-flex items-center justify-center bg-secondary text-on-secondary border border-outline px-gutter-md py-2 rounded font-label text-label-sm uppercase tracking-wider hover:bg-surface-container-high transition-colors duration-state-change">
                      Add to Bag
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FeaturesAndNewsletter />
    </main>

  );
}

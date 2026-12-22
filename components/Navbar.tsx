"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/product", label: "Timepieces" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <Link href="/" className="font-headline text-headline-md text-on-surface tracking-wide whitespace-nowrap">
          MF DESIGN
        </Link>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                "font-label text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change " +
                (isActive(l.href)
                  ? "text-on-surface border-b border-tertiary pb-1"
                  : "text-on-surface-variant hover:text-on-surface")
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Link
            href="/shop"
            aria-label="Search watches"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low text-on-surface border border-outline-variant transition-colors duration-state-change hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">search</span>
          </Link>
          <Link
            href="/cart"
            aria-label="Shopping bag"
            className={
              "relative inline-flex items-center justify-center w-10 h-10 rounded text-on-surface border transition-colors duration-state-change hover:bg-surface-container " +
              (pathname.startsWith("/cart") ? "bg-surface-container border-tertiary" : "bg-surface-container-low border-outline-variant")
            }
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">shopping_bag</span>
            <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-tertiary text-on-tertiary font-mono text-mono-sm flex items-center justify-center tabular-nums">
              {count}
            </span>
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low text-on-surface border border-outline-variant"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{open ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile Navigation" className="md:hidden bg-surface-container-low border-t border-outline-variant px-gutter-md py-gutter-md flex flex-col gap-gutter-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={"font-label text-label-lg uppercase py-2 " + (isActive(l.href) ? "text-on-surface" : "text-on-surface-variant")}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

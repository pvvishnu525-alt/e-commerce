import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <span className="font-headline text-headline-md text-on-surface">MF DESIGN</span>
          <p className="font-body text-body-md text-on-surface-variant max-w-sm">
            Independent horology studio crafting precision mechanical timepieces with enduring steel and sapphire architecture.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-on-surface">Navigation</span>
          <Link href="/" className="font-body text-body-md text-on-surface-variant hover:text-on-surface">Home</Link>
          <Link href="/shop" className="font-body text-body-md text-on-surface-variant hover:text-on-surface">Shop All Watches</Link>
          <Link href="/cart" className="font-body text-body-md text-on-surface-variant hover:text-on-surface">Shopping Bag</Link>
          <Link href="/checkout" className="font-body text-body-md text-on-surface-variant hover:text-on-surface">WhatsApp Checkout</Link>
          <Link href="/contact" className="font-body text-body-md text-on-surface-variant hover:text-on-surface">Contact Concierge</Link>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-on-surface">Direct Concierge</span>
          <a href="tel:9495969285" className="font-mono text-mono-md text-on-surface-variant hover:text-on-surface tabular-nums">+91 9495969285</a>
          <a href="mailto:pvvishnu525@gmail.com" className="font-body text-body-md text-on-surface-variant hover:text-on-surface">pvvishnu525@gmail.com</a>
          <a href="https://www.instagram.com/vishnupv_in_dm/" target="_blank" rel="noopener noreferrer" className="font-body text-body-md text-tertiary hover:text-on-surface">Instagram: @vishnupv_in_dm</a>
        </div>
      </div>
      <div className="border-t border-outline-variant py-gutter-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-mono text-mono-sm text-on-surface-variant">© 2026 MF DESIGN. All rights reserved.</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">WhatsApp Orders: 9495969285</span>
        </div>
      </div>
    </footer>
  );
}

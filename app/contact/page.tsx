"use client";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="flex-1 py-section">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="border-b border-outline-variant pb-gutter-lg">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-tertiary">PRIVATE CONCIERGE</span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-gutter-xs">Get in Touch</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              (e.target as HTMLFormElement).reset();
            }}
            className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">Send an Inquiry</h2>
              <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs">
                Questions about sizing, bespoke strap pairings, or collector allocations? Write to us below.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Your Name</span>
                <input type="text" required placeholder="Enter your name" className="w-full bg-surface border border-outline-variant rounded px-gutter-md py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Email Address</span>
                <input type="email" inputMode="email" required placeholder="you@example.com" className="w-full bg-surface border border-outline-variant rounded px-gutter-md py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Subject</span>
              <input type="text" required placeholder="Timepiece inquiry, servicing, or bespoke order" className="w-full bg-surface border border-outline-variant rounded px-gutter-md py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Message</span>
              <textarea rows={4} required placeholder="Share your preferred reference or question..." className="w-full bg-surface border border-outline-variant rounded px-gutter-md py-3 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
            </label>

            {sent && (
              <div className="bg-surface-container border border-tertiary rounded p-gutter-md flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-tertiary text-[20px]" aria-hidden="true">check_circle</span>
                <span className="font-body text-body-md text-on-surface">Thank you. Our concierge will respond within 24 hours.</span>
              </div>
            )}

            <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-3.5 rounded font-label text-label-lg uppercase tracking-wider hover:bg-on-surface transition-colors duration-state-change self-start">
              Send Message
            </button>
          </form>

          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-on-surface border-b border-outline-variant pb-gutter-md">Direct Channels</h2>
              <div className="flex items-start gap-gutter-md">
                <span className="material-symbols-outlined text-tertiary text-[22px] mt-0.5" aria-hidden="true">call</span>
                <div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant block">Phone &amp; WhatsApp</span>
                  <a href="tel:9495969285" className="font-mono text-mono-md text-on-surface hover:text-tertiary tabular-nums">9495969285</a>
                </div>
              </div>
              <div className="flex items-start gap-gutter-md">
                <span className="material-symbols-outlined text-tertiary text-[22px] mt-0.5" aria-hidden="true">mail</span>
                <div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant block">Email</span>
                  <a href="mailto:pvvishnu525@gmail.com" className="font-body text-body-lg text-on-surface hover:text-tertiary">pvvishnu525@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-gutter-md">
                <span className="material-symbols-outlined text-tertiary text-[22px] mt-0.5" aria-hidden="true">photo_camera</span>
                <div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant block">Instagram</span>
                  <a href="https://www.instagram.com/vishnupv_in_dm/" target="_blank" rel="noopener noreferrer" className="font-body text-body-lg text-tertiary hover:text-on-surface">@vishnupv_in_dm</a>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm uppercase text-tertiary">INSTANT ASSISTANCE</span>
              <p className="font-body text-body-md text-on-surface-variant">Prefer a live conversation about a timepiece? Message our horology desk directly on WhatsApp.</p>
              <a href="https://wa.me/919495969285" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-gutter-sm bg-secondary text-on-secondary border border-outline px-gutter-lg py-3 rounded font-label text-label-sm uppercase tracking-wider hover:bg-surface-container-high transition-colors duration-state-change mt-gutter-xs">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

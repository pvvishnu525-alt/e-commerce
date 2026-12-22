"use client";

import { useState } from "react";

const features = [
  {
    icon: "autorenew",
    title: "Easy Exchange Policy",
    desc: "Hassle-free exchanges on unworn timepieces.",
  },
  {
    icon: "verified",
    title: "7 Days Return Policy",
    desc: "Seven days to return your order, no questions asked.",
  },
  {
    icon: "support_agent",
    title: "Best Customer Support",
    desc: "Direct concierge assistance, seven days a week.",
  },
];

export function FeaturesAndNewsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="border-t border-outline-variant bg-surface">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin py-section flex flex-col gap-section">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-xl text-center">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-tertiary text-[36px]" aria-hidden="true">
                {feature.icon}
              </span>
              <p className="font-label text-label-lg uppercase tracking-wider text-on-surface">
                {feature.title}
              </p>
              <p className="font-body text-body-md text-on-surface-variant max-w-xs">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-outline-variant pt-section flex flex-col items-center gap-gutter-md text-center">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-tertiary">PRIORITY DISPATCH</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Subscribe now &amp; get 20% off
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
            Be first to receive new reference drops, atelier notes, and private allocation invitations from MF DESIGN.
          </p>

          <form onSubmit={handleSubmit} className="w-full max-w-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm sm:gap-0 bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full flex-1 bg-transparent border-0 px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
            />
            <button type="submit" className="bg-primary text-on-primary font-label text-label-sm uppercase tracking-wider px-gutter-lg py-3 rounded hover:bg-on-surface transition-colors duration-state-change">
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p role="status" className="font-mono text-mono-sm uppercase tracking-wider text-success">
              You&apos;re on the list — welcome to MF DESIGN.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

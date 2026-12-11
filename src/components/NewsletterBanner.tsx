"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";

export function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-brand-cyan py-12 text-white"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:px-8">
        <div className="text-center lg:text-left">
          <h2 id="newsletter-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Subscribe To Hear about our upcoming events
          </h2>
        </div>

        {subscribed ? (
          <div className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-navy shadow-md">
            <CheckCircle2 className="h-5 w-5 text-brand-emerald" />
            <span>Subscribed</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="relative flex-1">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full rounded-full bg-white py-3 pl-10 pr-4 text-sm text-brand-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-navy"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-brand-navy px-6 py-3 text-sm font-bold tracking-wide text-white transition hover:bg-brand-navy-light"
            >
              Subscribe Now
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

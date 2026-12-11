"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";
import { FadeInUp } from "./MotionPrimitives";

export function DonationBanner() {
  return (
    <section
      aria-labelledby="donate-banner-heading"
      className="relative overflow-hidden bg-brand-navy py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: "url('/images/Hand-Background01.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/75 to-brand-navy/90"
      />
      <FadeInUp className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-brand-gold/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-gold">
          Help Us!
        </span>
        <h2
          id="donate-banner-heading"
          className="mt-4 font-display text-3xl tracking-tight sm:text-5xl"
        >
          {SITE_INFO.donationHeadline}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
          {SITE_INFO.donationBody}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href={SITE_INFO.donateUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-brand-cyan px-9 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-brand-cyan/30 transition hover:bg-brand-cyan-dark"
          >
            <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
            DONATE NOW
          </motion.a>
        </div>
      </FadeInUp>
    </section>
  );
}

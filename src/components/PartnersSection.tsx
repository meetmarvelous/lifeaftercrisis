"use client";

import React from "react";
import Image from "next/image";
import { Users } from "lucide-react";
import { PARTNERS, type PartnerItem } from "@/data/site-data";
import { FadeInUp } from "./MotionPrimitives";

function PartnerCard({ partner }: { partner: PartnerItem }) {
  if (partner.isLogo) {
    return (
      <div
        className={`group flex h-44 w-[260px] shrink-0 flex-col items-center justify-center rounded-3xl border p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[300px] ${
          partner.darkBg
            ? "border-brand-navy bg-brand-navy text-white"
            : "border-slate-200/80 bg-white text-brand-navy"
        }`}
      >
        <div className="relative h-24 w-full">
          <Image
            src={partner.image}
            alt={partner.name}
            fill
            sizes="260px"
            className="object-contain transition duration-500 group-hover:scale-105"
          />
        </div>
        <span
          className={`mt-2.5 text-center text-[11px] font-bold uppercase tracking-wider ${
            partner.darkBg ? "text-slate-300" : "text-ink-muted"
          }`}
        >
          {partner.name}
        </span>
      </div>
    );
  }

  return (
    <div className="group flex h-44 w-[300px] shrink-0 items-center gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[340px]">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
        <Image
          src={partner.image}
          alt={partner.name}
          fill
          sizes="96px"
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>
      <h3 className="text-sm font-bold leading-snug text-brand-navy sm:text-base">
        {partner.name}
      </h3>
    </div>
  );
}

export function PartnersSection() {
  // Duplicate once for seamless infinite loop
  const trackItems = [...PARTNERS, ...PARTNERS];

  return (
    <section
      aria-labelledby="partners-heading"
      className="overflow-hidden bg-surface-muted py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-cyan/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-cyan-dark">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span id="partners-heading">OUR PARTNERS</span>
          </div>
        </FadeInUp>
      </div>

      {/* Seamless infinite scrolling carousel with edge fades */}
      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface-muted to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface-muted to-transparent sm:w-28"
        />

        <div className="animate-partner-marquee gap-6 px-3">
          {trackItems.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              aria-hidden={idx >= PARTNERS.length}
              className="py-2"
            >
              <PartnerCard partner={partner} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { CAUSES, SITE_INFO } from "@/data/site-data";
import { CauseCard } from "@/components/CauseCard";
import { DonationBanner } from "@/components/DonationBanner";
import { NewsletterBanner } from "@/components/NewsletterBanner";
import { FadeInUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Causes",
  description: SITE_INFO.causesPageHeadline,
};

export default function CausesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeInUp className="lg:col-span-7">
            <span className="inline-block rounded-full bg-brand-cyan/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-cyan">
              SUPPORT THE CAUSE
            </span>
            <h1 className="mt-4 font-display text-3xl leading-tight tracking-tight sm:text-5xl">
              {SITE_INFO.causesPageHeadline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {SITE_INFO.causesPageSubheadline}
            </p>
            <p className="mt-2 text-base font-medium text-brand-gold">
              {SITE_INFO.causesPageNote}
            </p>
          </FadeInUp>

          <FadeInUp delay={0.12} className="lg:col-span-5">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white/15 shadow-2xl">
              <Image
                src="/images/support.jpg"
                alt="SUPPORT THE CAUSE"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Causes */}
      <section aria-labelledby="active-causes-heading" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-brand-cyan/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-cyan-dark">
              OUR COURSE
            </span>
            <h2
              id="active-causes-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl"
            >
              We need your help anytime anywhere
            </h2>
          </FadeInUp>

          <StaggerGrid className="mt-12 grid gap-8 md:grid-cols-3">
            {CAUSES.map((cause) => (
              <StaggerItem key={cause.id}>
                <CauseCard cause={cause} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <DonationBanner />
      <NewsletterBanner />
    </>
  );
}

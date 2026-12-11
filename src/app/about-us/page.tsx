import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { CheckCircle2, HeartHandshake, Sparkles } from "lucide-react";
import {
  ABOUT_STATS,
  CORE_VALUES,
  SITE_INFO,
  WHAT_WE_DO_ITEMS,
  WHO_WE_ASSIST,
} from "@/data/site-data";
import { NewsletterBanner } from "@/components/NewsletterBanner";
import { TeamGrid } from "@/components/TeamGrid";
import { PartnersSection } from "@/components/PartnersSection";
import {
  AnimatedCounter,
  FadeInUp,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description: SITE_INFO.aboutIntro,
};

export default function AboutUsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden bg-brand-navy py-20 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-cyan/20 blur-3xl"
        />
        <FadeInUp className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
            ABOUT OUR organization
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {SITE_INFO.aboutIntro}
          </p>
        </FadeInUp>
      </section>

      {/* About Overview + Mission & Vision */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeInUp className="lg:col-span-5">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/abuot-us-02.jpg"
                alt="About Us"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1} className="space-y-8 lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-brand-navy">
                <HeartHandshake className="h-6 w-6 text-brand-cyan-dark" aria-hidden="true" />
                OUR MISSION
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                To assist, support, encourage, counsel and advocate for them.
              </p>
              <p className="mt-2 text-base font-medium text-brand-navy">
                We are touching lives and making a difference.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-surface-muted p-6 transition hover:shadow-md sm:p-8">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-brand-navy">
                <Sparkles className="h-6 w-6 text-brand-cyan-dark" aria-hidden="true" />
                OUR VISION
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">{SITE_INFO.vision}</p>
            </div>

            {/* 6 Core Values */}
            <StaggerGrid className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_VALUES.map((val) => (
                <StaggerItem key={val}>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-2xs transition hover:-translate-y-0.5 hover:border-brand-cyan hover:shadow-sm">
                    <span className="text-sm font-bold tracking-wide text-brand-cyan-dark">
                      {val}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </FadeInUp>
        </div>
      </section>

      {/* Impact Stats */}
      <section
        aria-label="Impact Statistics"
        className="bg-gradient-to-r from-brand-cyan to-brand-cyan-dark text-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {ABOUT_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl sm:text-5xl">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </p>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-white/90">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-brand-navy sm:text-4xl">What We Do?</h2>
            <p className="mt-3 text-base text-ink-muted">{SITE_INFO.whatWeDoIntro}</p>
          </FadeInUp>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <FadeInUp className="rounded-3xl border border-slate-200 bg-surface-muted p-6 sm:p-8">
              <ul className="space-y-3 text-sm text-ink-muted">
                {WHO_WE_ASSIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>

            <FadeInUp delay={0.1} className="rounded-3xl border border-slate-200 bg-surface-muted p-6 sm:p-8">
              <ul className="space-y-3 text-sm text-ink-muted">
                {WHAT_WE_DO_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan-dark"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>
          </div>
        </div>
      </section>

      <NewsletterBanner />

      {/* Director Spotlight + Volunteers */}
      <TeamGrid />

      {/* Partners */}
      <PartnersSection />
    </>
  );
}

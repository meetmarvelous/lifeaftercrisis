import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HandHeart } from "lucide-react";
import {
  CAUSES,
  HOME_STATS,
  SITE_INFO,
  WHAT_WE_DO_ITEMS,
  WHO_WE_ASSIST,
} from "@/data/site-data";
import { CauseCard } from "@/components/CauseCard";
import { NewsletterBanner } from "@/components/NewsletterBanner";
import { TeamGrid } from "@/components/TeamGrid";
import { DonationBanner } from "@/components/DonationBanner";
import { GallerySection } from "@/components/GallerySection";
import { PartnersSection } from "@/components/PartnersSection";
import {
  AnimatedCounter,
  FadeInUp,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/Slider-Background.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-navy/95 via-brand-navy/80 to-brand-cyan-dark/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <FadeInUp className="lg:col-span-7">
            <span className="inline-block rounded-full border border-brand-cyan/30 bg-brand-cyan/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-cyan backdrop-blur-xs">
              LIFE AFTER CRISIS · GLOBAL ORGANISATION
            </span>
            <h1 className="mt-5 font-display text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {SITE_INFO.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
              {SITE_INFO.heroSubtitle}
            </p>
            <p className="mt-2 text-base font-semibold text-brand-gold">
              {SITE_INFO.heroNote}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-brand-cyan px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-brand-cyan/30 transition hover:scale-105 hover:bg-brand-cyan-dark"
              >
                JOIN NOW
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.15} className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl">
              <Image
                src="/images/slider-02.jpg"
                alt="A helping hand for the needy during crisis"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Impact Stats Strip */}
      <section
        aria-label="Activity History"
        className="relative z-10 bg-gradient-to-r from-brand-cyan to-brand-cyan-dark text-white shadow-lg"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {HOME_STATS.map((stat) => (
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
      <section aria-labelledby="what-we-do-heading" className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeInUp className="space-y-4 lg:col-span-5">
            <div className="group relative aspect-[16/9] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/what-we-do-bottom.jpg"
                alt="What We Do"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/home-girl02.jpg"
                alt="Supporting communities through crisis"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1} className="lg:col-span-7">
            <h2
              id="what-we-do-heading"
              className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl"
            >
              What We Do?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {SITE_INFO.whatWeDoIntro}
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200/80 bg-surface-muted p-6 shadow-2xs transition hover:shadow-md">
                <div className="mb-3 inline-flex rounded-xl bg-brand-cyan/10 p-2.5 text-brand-cyan-dark">
                  <HandHeart className="h-5 w-5" aria-hidden="true" />
                </div>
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
              </div>

              <div className="rounded-3xl border border-slate-200/80 bg-surface-muted p-6 shadow-2xs transition hover:shadow-md">
                <div className="mb-3 inline-flex rounded-xl bg-brand-cyan/10 p-2.5 text-brand-cyan-dark">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <ul className="space-y-2.5 text-sm text-ink-muted">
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
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Our Causes */}
      <section aria-labelledby="causes-heading" className="bg-surface-muted py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-brand-cyan/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-cyan-dark">
              OUR COURSE
            </span>
            <h2
              id="causes-heading"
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

      {/* Survivor Testimonial (Gladys) */}
      <section aria-labelledby="testimonial-heading" className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeInUp className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-brand-navy shadow-2xl">
              <video
                controls
                preload="metadata"
                poster="/images/gladys-03.jpg"
                className="aspect-video w-full object-cover"
              >
                <source src="/media/Gladys.mp4" type="video/mp4" />
                Your browser does not support HTML5 video.
              </video>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.12} className="lg:col-span-6">
            <Image
              src="/images/quote.png"
              alt=""
              width={48}
              height={48}
              aria-hidden="true"
              className="h-11 w-11 object-contain opacity-80"
            />
            <span className="mt-4 block text-xs font-bold uppercase tracking-widest text-brand-cyan-dark">
              {SITE_INFO.testimonialTitle}
            </span>
            <h2
              id="testimonial-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl"
            >
              {SITE_INFO.testimonialAuthor}
            </h2>
            <blockquote className="mt-5 border-l-4 border-brand-cyan pl-5 text-lg italic leading-relaxed text-ink sm:text-xl">
              &ldquo;{SITE_INFO.testimonialQuote}&rdquo;
            </blockquote>
            <p className="mt-4 text-sm font-bold text-brand-navy">
              {SITE_INFO.testimonialAuthor} –
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterBanner />

      {/* Volunteers & Team */}
      <TeamGrid />

      {/* Donation CTA Banner */}
      <DonationBanner />

      {/* Community Gallery with Lightbox */}
      <GallerySection />

      {/* Partners */}
      <PartnersSection />
    </>
  );
}

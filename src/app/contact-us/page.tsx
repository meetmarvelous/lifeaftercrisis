import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";
import { ContactForm } from "@/components/ContactForm";
import { FadeInUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact Us",
  description: SITE_INFO.contactPageIntro,
};

export default function ContactUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeInUp className="lg:col-span-7">
            <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
              Support After A Crisis
            </h1>
            <p className="mt-3 text-xl font-light text-brand-cyan sm:text-2xl">
              Keep in touch with us anytime
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {SITE_INFO.contactPageIntro}
            </p>
          </FadeInUp>

          <FadeInUp delay={0.12} className="lg:col-span-5">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white/15 shadow-2xl">
              <Image
                src="/images/call-now-02.jpg"
                alt="CALL NOW"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16">
        <StaggerGrid className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <StaggerItem>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex rounded-2xl bg-brand-cyan/10 p-3 text-brand-cyan-dark">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-brand-navy">CALL NOW</h2>
              <div className="mt-2 flex flex-col gap-1 text-sm font-medium text-ink-muted">
                <a href={SITE_INFO.phonePrimaryHref} className="hover:text-brand-cyan-dark">
                  {SITE_INFO.phonePrimary}
                </a>
                <a href={SITE_INFO.phoneSecondaryHref} className="hover:text-brand-cyan-dark">
                  {SITE_INFO.phoneSecondary}
                </a>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex rounded-2xl bg-brand-cyan/10 p-3 text-brand-cyan-dark">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-brand-navy">Support Email</h2>
              <p className="mt-2 text-sm font-medium text-ink-muted">
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-brand-cyan-dark">
                  {SITE_INFO.email}
                </a>
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex rounded-2xl bg-brand-cyan/10 p-3 text-brand-cyan-dark">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-brand-navy">Office Address</h2>
              <p className="mt-2 text-sm text-ink-muted">{SITE_INFO.address}</p>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </section>

      {/* Form + Map */}
      <section id="volunteer" className="bg-surface-muted py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeInUp className="rounded-3xl border-2 border-brand-gold bg-gradient-to-br from-brand-gold/35 via-[#fff8db] to-brand-gold/25 p-6 shadow-md sm:p-8 lg:col-span-6">
            <h2 className="text-2xl font-bold text-brand-navy sm:text-3xl">
              Keep in touch with us anytime
            </h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1} className="flex flex-col lg:col-span-6">
            <h2 className="text-2xl font-bold text-brand-navy sm:text-3xl">
              OUR BASE OF OPERATIONS
            </h2>
            <div className="mt-6 flex-1 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Life After Crisis Global Organisation Office Location — 5 Castlebeck Drive, Sheffield, UK S2 1NP"
                src={SITE_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0"
              />
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}

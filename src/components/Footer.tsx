import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Heart } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/site-data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-navy text-slate-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/FootBackground-1.jpg')" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Image
              src="/images/site-logo.png"
              alt="Life After Crisis Global Organisation"
              width={180}
              height={54}
              className="h-14 w-auto rounded-lg bg-white/95 px-3 py-2 object-contain"
            />
            <p className="mt-4 max-w-md text-sm font-semibold uppercase tracking-wide text-brand-cyan">
              {SITE_INFO.mission}
            </p>
            <p className="mt-2 max-w-md text-sm text-slate-300">
              {SITE_INFO.subTagline}
            </p>
            <a
              href={SITE_INFO.donateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-cyan px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-brand-cyan-dark"
            >
              <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              Donate Now
            </a>
          </div>

          <div>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition hover:text-brand-cyan"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-slate-300 transition hover:text-brand-cyan"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                <div className="flex flex-col">
                  <a href={SITE_INFO.phonePrimaryHref} className="hover:text-brand-cyan">
                    {SITE_INFO.phonePrimary}
                  </a>
                  <a href={SITE_INFO.phoneSecondaryHref} className="hover:text-brand-cyan">
                    {SITE_INFO.phoneSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-brand-cyan">
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© Copyright {SITE_INFO.copyrightYear}. All Rights Reserved - {SITE_INFO.name}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <a
              href={SITE_INFO.donateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Donate Now
            </a>
            <Link href="/about-us" className="hover:text-white">
              About Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

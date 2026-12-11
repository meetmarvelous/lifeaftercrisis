"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Heart, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO, SOCIAL_LINKS } from "@/data/site-data";

function SocialIcon({ name, className = "h-3.5 w-3.5" }: { name: string; className?: string }) {
  switch (name) {
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1z" />
        </svg>
      );
    case "Twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.6 8.6 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.14 12.14 0 0 1 3.04 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.17a12.12 12.12 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42 1.96 1.96 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22A3.68 3.68 0 0 0 12.84 10.05V8.5H9.47V19.5H12.84V13.38C12.84 11.76 13.48 11.08 14.66 11.08 15.79 11.08 16.44 11.82 16.44 13.38V19.5H20.44V13.02Z" />
        </svg>
      );
  }
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="bg-brand-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6 sm:py-2 sm:text-xs lg:px-8">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <a
              href={SITE_INFO.phonePrimaryHref}
              className="inline-flex shrink-0 items-center gap-1.5 font-medium text-slate-200 transition hover:text-brand-cyan"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-brand-cyan" aria-hidden="true" />
              <span>
                <span className="hidden sm:inline">CALL NOW </span>
                {SITE_INFO.phonePrimary}
              </span>
            </a>
            <a
              href={SITE_INFO.phoneSecondaryHref}
              className="hidden shrink-0 items-center gap-1.5 font-medium text-slate-200 transition hover:text-brand-cyan lg:inline-flex"
            >
              <span>/ {SITE_INFO.phoneSecondary}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              aria-label={`For Support: ${SITE_INFO.email}`}
              className="inline-flex min-w-0 items-center gap-1.5 font-medium text-slate-200 transition hover:text-brand-cyan"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-brand-cyan" aria-hidden="true" />
              <span className="hidden truncate sm:inline">
                <span className="hidden md:inline">FOR SUPPORT </span>
                {SITE_INFO.email}
              </span>
            </a>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            {SOCIAL_LINKS.map((social) => {
              const isExternal = social.href.startsWith("http");
              return (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  title={social.name}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer nofollow" : undefined}
                  className="rounded-full p-1 text-slate-300 transition hover:bg-white/10 hover:text-brand-cyan"
                >
                  <SocialIcon name={social.name} className="h-3.5 w-3.5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          aria-label="Life After Crisis Global Organisation Home"
        >
          <Image
            src="/images/site-logo.png"
            alt="Life After Crisis Global Organisation"
            width={180}
            height={54}
            priority
            className="h-10 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-bold tracking-wide transition ${
                  isActive
                    ? "text-brand-cyan-dark"
                    : "text-brand-navy hover:text-brand-cyan-dark"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-brand-cyan"
                  />
                )}
              </Link>
            );
          })}
          <motion.a
            href={SITE_INFO.donateUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-brand-cyan px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-brand-cyan/25 transition hover:bg-brand-cyan-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy"
          >
            <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            DONATE NOW
          </motion.a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="rounded-lg p-2 text-brand-navy transition hover:bg-surface-muted md:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Animated Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2 px-4 pb-6 pt-3">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-bold tracking-wide transition ${
                      isActive
                        ? "bg-brand-cyan/10 text-brand-cyan-dark"
                        : "text-brand-navy hover:bg-surface-muted"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <a
                href={SITE_INFO.donateUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-cyan px-5 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-brand-cyan-dark"
              >
                <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                Donate
              </a>
              <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3 text-xs text-ink-muted">
                <a
                  href={SITE_INFO.phonePrimaryHref}
                  className="inline-flex items-center gap-2 hover:text-brand-cyan-dark"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-cyan-dark" aria-hidden="true" />
                  <span>CALL NOW {SITE_INFO.phonePrimary}</span>
                </a>
                <a
                  href={SITE_INFO.phoneSecondaryHref}
                  className="inline-flex items-center gap-2 hover:text-brand-cyan-dark"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-cyan-dark" aria-hidden="true" />
                  <span>{SITE_INFO.phoneSecondary}</span>
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-brand-cyan-dark"
                >
                  <Mail className="h-3.5 w-3.5 text-brand-cyan-dark" aria-hidden="true" />
                  <span>FOR SUPPORT {SITE_INFO.email}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

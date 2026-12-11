"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Users } from "lucide-react";
import { PARTNERS, type PartnerItem } from "@/data/site-data";
import { FadeInUp } from "./MotionPrimitives";

function PartnerCard({ partner }: { partner: PartnerItem }) {
  if (partner.isLogo) {
    return (
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25 }}
        className={`group relative flex h-52 w-[270px] shrink-0 snap-center flex-col items-center justify-center overflow-hidden rounded-3xl border p-7 shadow-sm transition-shadow hover:shadow-xl sm:w-[310px] ${
          partner.darkBg
            ? "border-brand-navy bg-gradient-to-br from-brand-navy to-brand-navy-light text-white"
            : "border-slate-200/90 bg-white text-brand-navy"
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-1 ${
            partner.darkBg
              ? "bg-gradient-to-r from-brand-cyan via-brand-gold to-brand-cyan"
              : "bg-gradient-to-r from-brand-cyan to-brand-emerald"
          }`}
        />
        <div className="relative h-24 w-full">
          <Image
            src={partner.image}
            alt={partner.name}
            fill
            sizes="280px"
            draggable={false}
            className="object-contain transition duration-500 group-hover:scale-105"
          />
        </div>
        <span
          className={`mt-4 text-center text-xs font-bold uppercase tracking-wider ${
            partner.darkBg ? "text-slate-200" : "text-brand-navy/80"
          }`}
        >
          {partner.name}
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group relative flex h-52 w-[300px] shrink-0 snap-center items-center gap-5 overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl sm:w-[360px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-cyan via-brand-emerald to-brand-gold"
      />
      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-slate-100 ring-2 ring-slate-100 transition group-hover:ring-brand-cyan/40">
        <Image
          src={partner.image}
          alt={partner.name}
          fill
          sizes="112px"
          draggable={false}
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>
      <h3 className="text-sm font-bold leading-snug text-brand-navy sm:text-base">
        {partner.name}
      </h3>
    </motion.div>
  );
}

export function PartnersSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);

  // Drag-to-scroll state for desktop mouse users
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const bounded = (index + PARTNERS.length) % PARTNERS.length;
    const child = container.children[bounded] as HTMLElement | undefined;
    if (child) {
      const targetLeft =
        child.offsetLeft - (container.clientWidth - child.clientWidth) / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      setActiveIndex(bounded);
    }
  }, []);

  // Sync active indicator with manual scroll
  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;
    Array.from(container.children).forEach((el, idx) => {
      const node = el as HTMLElement;
      const nodeCenter = node.offsetLeft + node.clientWidth / 2;
      const dist = Math.abs(center - nodeCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  // Smart auto-advance (respects prefers-reduced-motion & pauses on hover/drag/touch)
  useEffect(() => {
    if (!isAutoPlaying || isPausedByInteraction) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      scrollToIndex(activeIndex + 1);
    }, 3800);

    return () => clearInterval(timer);
  }, [activeIndex, isAutoPlaying, isPausedByInteraction, scrollToIndex]);

  const onMouseDown = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
    setIsPausedByInteraction(true);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragState.current.isDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    scrollRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    dragState.current.isDown = false;
  };

  return (
    <section
      aria-labelledby="partners-heading"
      className="relative overflow-hidden bg-gradient-to-b from-surface-muted via-white to-surface-muted py-16 sm:py-24"
    >
      {/* Subtle decorative ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-cyan/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-cyan/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-cyan-dark">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span id="partners-heading">OUR PARTNERS</span>
            </div>
          </div>

          {/* Smart Carousel Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? "Pause partner carousel" : "Play partner carousel"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy shadow-xs transition hover:border-brand-cyan hover:text-brand-cyan-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              {isAutoPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Previous partner"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy shadow-xs transition hover:border-brand-cyan hover:bg-brand-cyan hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Next partner"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy shadow-xs transition hover:border-brand-cyan hover:bg-brand-cyan hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </FadeInUp>

        {/* Scrollable & draggable carousel track */}
        <div
          className="relative mt-10"
          onMouseEnter={() => setIsPausedByInteraction(true)}
          onMouseLeave={() => {
            stopDragging();
            setIsPausedByInteraction(false);
          }}
          onTouchStart={() => setIsPausedByInteraction(true)}
          onTouchEnd={() => setIsPausedByInteraction(false)}
        >
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={stopDragging}
            role="region"
            aria-roledescription="carousel"
            aria-label="Our Partners"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") scrollToIndex(activeIndex - 1);
              if (e.key === "ArrowRight") scrollToIndex(activeIndex + 1);
            }}
            className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto px-2 py-4 active:cursor-grabbing"
          >
            {PARTNERS.map((partner) => (
              <PartnerCard key={partner.name} partner={partner} />
            ))}
          </div>
        </div>

        {/* Interactive pagination dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {PARTNERS.map((partner, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={partner.name}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`View ${partner.name}`}
                aria-current={isActive ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-8 bg-brand-cyan"
                    : "w-2.5 bg-slate-300 hover:bg-brand-navy/40"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

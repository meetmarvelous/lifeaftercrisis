"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { SITE_INFO, type CauseItem } from "@/data/site-data";
import { AnimatedProgressBar } from "./MotionPrimitives";

export function CauseCard({ cause }: { cause: CauseItem }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="relative h-60 w-full overflow-hidden bg-slate-100">
        <Image
          src={cause.image}
          alt={cause.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent" />
        <span className="absolute right-4 top-4 rounded-full bg-brand-navy/90 px-3.5 py-1.5 text-xs font-bold text-brand-gold shadow-md backdrop-blur-sm">
          {cause.progress}%
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-lg font-bold leading-snug text-brand-navy transition-colors group-hover:text-brand-cyan-dark">
          {cause.title}
        </h3>

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink-muted">
            <span>{cause.progress}%</span>
            <span className="text-brand-navy">GOAL: £{cause.goal.toLocaleString()}</span>
          </div>
          <AnimatedProgressBar
            progress={cause.progress}
            label={`${cause.title} ${cause.progress}%`}
          />
        </div>

        <motion.a
          href={SITE_INFO.donateUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-brand-cyan"
        >
          <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          DONATE NOW
        </motion.a>
      </div>
    </motion.article>
  );
}

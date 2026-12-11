"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/site-data";
import { FadeInUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function TeamGrid({ showJoinCta = true }: { showJoinCta?: boolean }) {
  return (
    <section aria-labelledby="volunteers-heading" className="bg-surface-muted py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-cyan/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-cyan-dark">
            OUR VOLUNTEERS
          </span>
          <h2
            id="volunteers-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl"
          >
            We are touching lives and making a difference
          </h2>
        </FadeInUp>

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <StaggerItem key={member.name}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-base font-bold text-brand-navy">{member.name}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-cyan-dark">
                    {member.role}
                  </p>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {showJoinCta && (
          <FadeInUp delay={0.15} className="mt-12 text-center">
            <Link
              href="/contact-us#volunteer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-md transition hover:scale-105 hover:bg-brand-cyan"
            >
              BECOME A VOLUNTEER
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeInUp>
        )}
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Expand } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/site-data";
import { StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function GallerySection() {
  const [selected, setSelected] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section aria-label="Gallery" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerGrid className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {GALLERY_IMAGES.map((img) => (
            <StaggerItem key={img.src}>
              <button
                type="button"
                onClick={() => setSelected(img)}
                aria-label={`View larger image: ${img.alt}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand-navy opacity-0 shadow-lg transition duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute right-6 top-6 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-3xl shadow-2xl"
            >
              <Image
                src={selected.src}
                alt={selected.alt}
                width={900}
                height={1100}
                className="max-h-[85vh] w-full object-contain bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

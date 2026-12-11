import type { Metadata } from "next";
import React from "react";
import { SITE_INFO } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Life After Crisis Global Organisation.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl text-brand-navy sm:text-4xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-ink-muted">
          {SITE_INFO.name} respects your privacy and is committed to protecting personal
          information shared with us when seeking crisis support, volunteering, or donating.
        </p>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted">
          <div>
            <h2 className="text-lg font-bold text-brand-navy">1. Information We Collect</h2>
            <p className="mt-2">
              We only collect contact details (such as your name, email address, and message) when
              you voluntarily submit a form, subscribe to event updates, or contact our helpline.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-brand-navy">2. How We Use Information</h2>
            <p className="mt-2">
              Information is used solely to respond to support requests, coordinate volunteer
              activities, and share community updates you have opted into. We never sell or rent
              your data.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-brand-navy">3. Contact Us</h2>
            <p className="mt-2">
              For any privacy questions or data requests, email{" "}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-semibold text-brand-cyan-dark underline"
              >
                {SITE_INFO.email}
              </a>{" "}
              or write to {SITE_INFO.address}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

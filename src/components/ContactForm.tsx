"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-brand-emerald/40 bg-white/95 p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-emerald" />
        <h3 className="mt-4 text-xl font-bold text-brand-navy">Message Received</h3>
        <p className="mt-2 text-sm text-ink-muted">
          Thank you, <strong className="text-brand-navy">{name}</strong>. Our team will respond to{" "}
          <strong className="text-brand-navy">{email}</strong> as soon as possible. If you need
          urgent support, please call{" "}
          <a
            href={SITE_INFO.phonePrimaryHref}
            className="font-bold text-brand-cyan-dark underline"
          >
            {SITE_INFO.phonePrimary}
          </a>{" "}
          or{" "}
          <a
            href={SITE_INFO.phoneSecondaryHref}
            className="font-bold text-brand-cyan-dark underline"
          >
            {SITE_INFO.phoneSecondary}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setName("");
            setEmail("");
            setSubject("");
            setMobile("");
            setMessage("");
          }}
          className="mt-6 rounded-full bg-brand-navy px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-brand-cyan"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="sr-only">
            Your Name (*)
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name (*)"
            className="w-full rounded-xl border border-brand-gold bg-white/95 px-4 py-3 text-sm text-brand-navy placeholder:text-slate-500 shadow-2xs outline-none transition focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="sr-only">
            Your Email (*)
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email (*)"
            className="w-full rounded-xl border border-brand-gold bg-white/95 px-4 py-3 text-sm text-brand-navy placeholder:text-slate-500 shadow-2xs outline-none transition focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="sr-only">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject"
          className="w-full rounded-xl border border-brand-gold bg-white/95 px-4 py-3 text-sm text-brand-navy placeholder:text-slate-500 shadow-2xs outline-none transition focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20"
        />
      </div>

      <div>
        <label htmlFor="contact-mobile" className="sr-only">
          Your Mobile
        </label>
        <input
          id="contact-mobile"
          type="tel"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Your Mobile"
          className="w-full rounded-xl border border-brand-gold bg-white/95 px-4 py-3 text-sm text-brand-navy placeholder:text-slate-500 shadow-2xs outline-none transition focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="sr-only">
          Your Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your Message"
          className="w-full rounded-xl border border-brand-gold bg-white/95 px-4 py-3 text-sm text-brand-navy placeholder:text-slate-500 shadow-2xs outline-none transition focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-navy px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-md transition hover:bg-brand-cyan sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Send Message
      </button>
    </form>
  );
}

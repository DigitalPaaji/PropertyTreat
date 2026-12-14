"use client";

import { useState } from "react";

const field = "mt-2 w-full rounded-lg border border-navy/25 bg-white px-4 py-3 text-base outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/25";

export default function ContactForm({ services }) {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending", message: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus({ state: "success", message: "Thank you. Your request has been received and we will be in touch." });
    } catch (err) {
      setStatus({ state: "error", message: err.message });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="grid gap-6 md:grid-cols-2">
      <label className="block">
        <span className="font-semibold">Full name</span>
        <input name="name" type="text" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className="font-semibold">Email</span>
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="block">
        <span className="font-semibold">Phone <span className="font-normal text-muted">(optional)</span></span>
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="block">
        <span className="font-semibold">Property type</span>
        <select name="propertyType" required defaultValue="" className={field}>
          <option value="" disabled>Select one</option>
          <option>Residential</option>
          <option>Commercial</option>
        </select>
      </label>
      <label className="block md:col-span-2">
        <span className="font-semibold">Service you are interested in</span>
        <select name="service" defaultValue="" className={field}>
          <option value="">Not sure yet</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>{s.title}</option>
          ))}
        </select>
      </label>
      <label className="block md:col-span-2">
        <span className="font-semibold">How can we help?</span>
        <textarea name="message" required rows={6} className={field} />
      </label>
      {/* Honeypot: real users never see or fill this */}
      <div aria-hidden="true" className="hidden">
        <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="min-h-12 rounded-lg bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-deep disabled:opacity-60"
        >
          {status.state === "sending" ? "Sending…" : "Send request"}
        </button>
        <p role="status" aria-live="polite" className={`mt-4 min-h-6 ${status.state === "error" ? "text-brand-deep" : "text-navy"}`}>
          {status.message}
        </p>
      </div>
    </form>
  );
}

"use client";

import { useState } from "react";

const services = [
  { value: "signature-spa", label: "Signature Spa Groom" },
  { value: "deluxe-hydro", label: "Deluxe Hydro Therapy" },
  { value: "puppy-pamper", label: "Puppy Pamper Intro" },
  { value: "express-touchup", label: "Express Touch-Up" },
];

export const BookingForm = () => {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("success");
    event.currentTarget.reset();
  };

  return (
    <section id="booking" className="section-padding">
      <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-[color:var(--color-secondary)]/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-secondary)]">
              Book Online
            </span>
            <h2 className="text-4xl font-bold sm:text-5xl">Reserve a spa day for your best friend</h2>
            <p className="text-base text-[color:var(--color-foreground)]/70">
              Choose the service that suits your pup, select a date and time, and share a few details. We will confirm your appointment within one business day.
            </p>
          </div>
          <ul className="grid gap-4 text-sm text-[color:var(--color-foreground)]/80 sm:grid-cols-2">
            <li className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-lg font-semibold text-[color:var(--color-primary)]">
                1
              </span>
              Gentle, fear-free handling philosophy
            </li>
            <li className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-lg font-semibold text-[color:var(--color-primary)]">
                2
              </span>
              Botanical shampoos tailored to coat type
            </li>
            <li className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-lg font-semibold text-[color:var(--color-primary)]">
                3
              </span>
              Personalized aftercare and coat maintenance tips
            </li>
            <li className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-lg font-semibold text-[color:var(--color-primary)]">
                4
              </span>
              Mobile text reminders and easy rebooking
            </li>
          </ul>
        </div>

        <form className="card-surface space-y-6" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
              Your Name
              <input
                type="text"
                name="clientName"
                required
                placeholder="Alex Morgan"
                className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] placeholder:text-[color:var(--color-foreground)]/40 focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
              Email
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] placeholder:text-[color:var(--color-foreground)]/40 focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
              Phone Number
              <input
                type="tel"
                name="phone"
                required
                placeholder="(541) 555-0123"
                className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] placeholder:text-[color:var(--color-foreground)]/40 focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
              Dog&apos;s Name
              <input
                type="text"
                name="dogName"
                required
                placeholder="Willow"
                className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] placeholder:text-[color:var(--color-foreground)]/40 focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
              Breed / Coat Type
              <input
                type="text"
                name="breed"
                placeholder="Australian Shepherd"
                className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] placeholder:text-[color:var(--color-foreground)]/40 focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
              Select Service
              <select
                name="service"
                required
                className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
                defaultValue=""
              >
                <option disabled value="">
                  Choose a grooming package
                </option>
                {services.map((service) => (
                  <option key={service.value} value={service.value}>
                    {service.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
              Preferred Date
              <input
                type="date"
                name="date"
                required
                className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
              Preferred Time
              <input
                type="time"
                name="time"
                required
                className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
              />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
            Notes about your pup (optional)
            <textarea
              name="notes"
              rows={4}
              placeholder="Share sensitivities, favorite treats, or special requests."
              className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] placeholder:text-[color:var(--color-foreground)]/40 focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
            />
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Submit Request
            </button>
            <p className="text-xs text-[color:var(--color-foreground)]/60">
              We&apos;ll follow up shortly with availability. Need help now? Call
              {" "}
              <a
                className="font-semibold text-[color:var(--color-primary)] hover:underline"
                href="tel:+15415550123"
              >
                (541) 555-0123
              </a>
              .
            </p>
          </div>
          {status === "success" && (
            <div
              role="status"
              className="rounded-2xl bg-[color:var(--color-secondary)]/15 px-4 py-3 text-sm font-semibold text-[color:var(--color-primary)]"
            >
              Thanks! We&apos;ll email you shortly to confirm your visit.
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

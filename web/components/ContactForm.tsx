"use client";

import { useState } from "react";

export const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card-surface space-y-5"
      aria-labelledby="contact-form-title"
    >
      <div className="space-y-1">
        <h2 id="contact-form-title" className="text-2xl font-bold text-[color:var(--color-primary)]">
          Send us a message
        </h2>
        <p className="text-sm text-[color:var(--color-foreground)]/70">
          Have questions about our services or your dog&apos;s visit? We&apos;re happy to help.
        </p>
      </div>
      <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
        Full Name
        <input
          type="text"
          name="fullName"
          required
          className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] placeholder:text-[color:var(--color-foreground)]/40 focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
          placeholder="Jordan Taylor"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
        Email
        <input
          type="email"
          name="email"
          required
          className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] placeholder:text-[color:var(--color-foreground)]/40 focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
          placeholder="hello@example.com"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-semibold text-[color:var(--color-foreground)]/80">
        Message
        <textarea
          name="message"
          rows={5}
          required
          className="rounded-2xl border border-[color:var(--color-border)]/70 bg-white px-4 py-3 text-[color:var(--color-foreground)] placeholder:text-[color:var(--color-foreground)]/40 focus:border-[color:var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]/40"
          placeholder="Share details about your dog, your question, or preferred appointment times."
        />
      </label>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send Message
      </button>
      {submitted && (
        <div
          role="status"
          className="rounded-2xl bg-[color:var(--color-secondary)]/15 px-4 py-3 text-sm font-semibold text-[color:var(--color-primary)]"
        >
          Thank you! A groomer will get back to you within one business day.
        </div>
      )}
    </form>
  );
};

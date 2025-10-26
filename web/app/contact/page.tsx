import type { Metadata } from "next";
import Link from "next/link";

import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Location | Paws & Relax",
  description:
    "Reach out to the Paws & Relax grooming team, view our hours, and find directions to our Willow Creek studio.",
};

const hours = [
  { day: "Tuesday", time: "9:00 AM – 6:00 PM" },
  { day: "Wednesday", time: "9:00 AM – 6:00 PM" },
  { day: "Thursday", time: "9:00 AM – 6:00 PM" },
  { day: "Friday", time: "9:00 AM – 6:00 PM" },
  { day: "Saturday", time: "9:00 AM – 2:00 PM" },
];

export default function ContactPage() {
  return (
    <div className="section-padding">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-[color:var(--color-secondary)]/25 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--color-secondary)]">
              Let&apos;s connect
            </span>
            <h1 className="text-4xl font-bold sm:text-5xl">
              We&apos;re here for your grooming questions
            </h1>
            <p className="text-base text-[color:var(--color-foreground)]/70">
              Call, email, or send a note anytime. We&apos;ll respond within one business day and help you design the perfect spa day for your pup.
            </p>
          </div>
          <div className="grid gap-4 rounded-[2.5rem] bg-white/90 p-8 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60">
            <div className="space-y-2 text-sm text-[color:var(--color-foreground)]/80">
              <p className="font-semibold text-[color:var(--color-primary)]">Call us</p>
              <a href="tel:+15415550123" className="hover:text-[color:var(--color-primary)]">
                (541) 555-0123
              </a>
            </div>
            <div className="space-y-2 text-sm text-[color:var(--color-foreground)]/80">
              <p className="font-semibold text-[color:var(--color-primary)]">Email</p>
              <a href="mailto:hello@pawsrelax.com" className="hover:text-[color:var(--color-primary)]">
                hello@pawsrelax.com
              </a>
            </div>
            <div className="space-y-2 text-sm text-[color:var(--color-foreground)]/80">
              <p className="font-semibold text-[color:var(--color-primary)]">Visit</p>
              <p>
                214 Evergreen Lane
                <br />
                Willow Creek, OR 97624
              </p>
              <Link
                href="https://maps.google.com/?q=214+Evergreen+Lane+Willow+Creek+OR+97624"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-[color:var(--color-primary)] transition-colors hover:text-[color:var(--color-accent)]"
              >
                Open in Google Maps ↗
              </Link>
            </div>
          </div>
          <div className="rounded-[2.5rem] bg-[color:var(--color-muted)]/80 p-8 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60">
            <h2 className="text-lg font-semibold text-[color:var(--color-primary)]">
              Hours
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[color:var(--color-foreground)]/80">
              {hours.map((item) => (
                <li key={item.day} className="flex items-center justify-between rounded-2xl bg-white/60 px-4 py-2">
                  <span>{item.day}</span>
                  <span className="text-[color:var(--color-foreground)]/60">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-6">
          <ContactForm />
          <div className="overflow-hidden rounded-[3rem] shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60">
            <iframe
              title="Paws & Relax on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2689.7321759210365!2d-122.33516742339981!3d47.60801307118692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5490154d5f5f1b1d%3A0x4a568f0b0ecfac1c!2sDowntown%20Dog%20Lounge!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              className="h-96 w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

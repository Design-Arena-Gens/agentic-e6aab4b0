import Link from "next/link";

const year = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className="border-t border-[color:var(--color-border)]/60 bg-white/70 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl space-y-4">
          <h2 className="text-2xl font-bold text-[color:var(--color-primary)]">
            Paws & Relax Grooming Studio
          </h2>
          <p className="text-sm text-[color:var(--color-foreground)]/70">
            Gentle, attentive grooming to help your best friend look and feel their absolute best. Our spa-inspired salon combines positive reinforcement, clean products, and decades of expertise.
          </p>
        </div>
        <div className="grid w-full max-w-md gap-6 text-sm sm:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[color:var(--color-secondary)]">
              Visit Us
            </h3>
            <address className="not-italic text-[color:var(--color-foreground)]/80">
              214 Evergreen Lane
              <br />
              Willow Creek, OR 97624
            </address>
            <p className="text-[color:var(--color-foreground)]/80">
              <strong>Hours</strong>
              <br />
              Tue – Fri: 9:00 AM – 6:00 PM
              <br />
              Sat: 9:00 AM – 2:00 PM
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[color:var(--color-secondary)]">
              Connect
            </h3>
            <p className="space-y-1 text-[color:var(--color-foreground)]/80">
              <a href="tel:+15415550123" className="block hover:text-[color:var(--color-primary)]">
                (541) 555-0123
              </a>
              <a
                href="mailto:hello@pawsrelax.com"
                className="block hover:text-[color:var(--color-primary)]"
              >
                hello@pawsrelax.com
              </a>
            </p>
            <div className="flex gap-4 text-[color:var(--color-foreground)]/70">
              <Link href="https://www.instagram.com" aria-label="Instagram" className="transition-transform hover:-translate-y-0.5 hover:text-[color:var(--color-primary)]">
                Instagram
              </Link>
              <Link href="https://www.facebook.com" aria-label="Facebook" className="transition-transform hover:-translate-y-0.5 hover:text-[color:var(--color-primary)]">
                Facebook
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-[color:var(--color-border)]/60 bg-white/60 py-6">
        <p className="mx-auto max-w-6xl px-4 text-xs uppercase tracking-[0.3em] text-[color:var(--color-foreground)]/50 sm:px-8">
          © {year} Paws & Relax Grooming Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

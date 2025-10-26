"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const Header = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--color-border)]/60 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-lg font-semibold text-[color:var(--color-primary)] transition-transform hover:-translate-y-0.5"
          onClick={closeMenu}
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--color-primary)]/10 text-xl font-bold text-[color:var(--color-primary)]">
            PR
          </span>
          <span className="hidden flex-col leading-tight text-sm uppercase tracking-[0.2em] text-[color:var(--color-foreground)] sm:flex">
            <span className="text-xs text-[color:var(--color-secondary)]">Paws & Relax</span>
            Grooming Studio
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative inline-flex flex-col items-center gap-1 px-1 py-2 transition-colors ${
                  isActive
                    ? "text-[color:var(--color-primary)]"
                    : "text-[color:var(--color-foreground)]/80 hover:text-[color:var(--color-primary)]"
                }`}
              >
                {link.label}
                <span
                  className={`h-0.5 w-full rounded-full bg-[color:var(--color-primary)] transition-all duration-300 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                  aria-hidden
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="#booking" className="btn-primary hidden md:inline-flex">
            Book Appointment
          </Link>
          <button
            type="button"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--color-border)] bg-white text-[color:var(--color-foreground)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[color:var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-accent)] md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <span
              className={`absolute h-0.5 w-5 transform bg-current transition-all duration-300 ${
                menuOpen ? "translate-y-0 rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 bg-current transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 transform bg-current transition-all duration-300 ${
                menuOpen ? "translate-y-0 -rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        className={`md:hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden border-t border-[color:var(--color-border)]/60 bg-white/95 px-4 transition-all duration-300 ease-out`}
      >
        <nav className="flex flex-col gap-4 py-6 text-sm font-semibold uppercase tracking-wide">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[color:var(--color-foreground)]/90 hover:text-[color:var(--color-primary)]"
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#booking"
            className="btn-primary text-center text-sm"
            onClick={closeMenu}
          >
            Book Appointment
          </Link>
        </nav>
      </div>
    </header>
  );
};

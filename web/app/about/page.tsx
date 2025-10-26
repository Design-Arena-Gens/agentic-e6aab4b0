import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Our Groomers | Paws & Relax",
  description:
    "Meet the Paws & Relax grooming team, learn about our philosophy, and see how we create calm, transparent grooming experiences.",
};

const values = [
  {
    title: "Comfort-first philosophy",
    description:
      "We follow fear-free practices, introduce equipment slowly, and reward calm cooperation with positive reinforcement treats.",
  },
  {
    title: "Transparent communication",
    description:
      "From pre-visit questionnaires to after-care tutorials, you&apos;ll always know how your pup is doing and how to support them at home.",
  },
  {
    title: "Clean, conscious products",
    description:
      "We partner with eco-friendly suppliers and choose botanical ingredients safe for sensitive skin and double coats alike.",
  },
];

export default function AboutPage() {
  return (
    <div className="section-padding space-y-16">
      <header className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full bg-[color:var(--color-secondary)]/25 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--color-secondary)]">
            Meet the groomers
          </span>
          <h1 className="text-4xl font-bold sm:text-5xl">
            Nearly two decades of compassionate styling
          </h1>
          <p className="text-base text-[color:var(--color-foreground)]/70">
            Founder and lead stylist Avery Hart launched Paws & Relax after apprenticing with show dog handlers across the Pacific Northwest. Our studio combines spa-grade amenities with a calm, earth-toned environment that feels like home.
          </p>
          <div className="grid gap-4 text-sm text-[color:var(--color-foreground)]/70 sm:grid-cols-2">
            <div className="rounded-2xl bg-white/80 p-4 shadow-sm">
              <strong className="block text-[color:var(--color-primary)]">Certifications</strong>
              International Professional Groomers, Fear-Free Certified, Pet First Aid & CPR.
            </div>
            <div className="rounded-2xl bg-white/80 p-4 shadow-sm">
              <strong className="block text-[color:var(--color-primary)]">Specialties</strong>
              Breed-standard cuts, doodle maintenance plans, double-coat deshedding, senior dog comfort care.
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[3rem] bg-[color:var(--color-muted)]/70 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60">
          <Image
            src="https://images.unsplash.com/photo-1619983081277-438330893237?q=80&w=1200&auto=format&fit=crop"
            alt="Lead groomer smiling while holding a freshly groomed dog"
            width={960}
            height={1180}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(31,42,28,0.4)] via-transparent" aria-hidden />
        </div>
      </header>

      <section className="mx-auto max-w-6xl space-y-10">
        <h2 className="text-3xl font-bold text-[color:var(--color-primary)]">
          What guides our craft
        </h2>
        <div className="grid gap-8 lg:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="card-surface flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold text-[color:var(--color-primary)]">
                {value.title}
              </h3>
              <p className="text-sm text-[color:var(--color-foreground)]/70">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl rounded-[3rem] bg-[color:var(--color-muted)]/70 p-10 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Community involvement</h2>
            <p className="text-sm text-[color:var(--color-foreground)]/70">
              We partner with Willow Creek Animal Shelter to donate monthly grooming sessions for adoptable dogs. Our quarterly workshops teach at-home coat maintenance and gentle handling techniques for families.
            </p>
            <p className="text-sm text-[color:var(--color-foreground)]/70">
              When you choose Paws & Relax, you support sustainable products, local rescues, and a team that believes every pup deserves to feel safe and celebrated.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/85 p-6 text-sm text-[color:var(--color-foreground)] shadow-sm">
              <strong className="text-[color:var(--color-primary)]">450+</strong>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[color:var(--color-foreground)]/50">
                local pups pampered since 2015
              </p>
            </div>
            <div className="rounded-3xl bg-white/85 p-6 text-sm text-[color:var(--color-foreground)] shadow-sm">
              <strong className="text-[color:var(--color-primary)]">98%</strong>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[color:var(--color-foreground)]/50">
                satisfaction from first-time clients
              </p>
            </div>
            <div className="rounded-3xl bg-white/85 p-6 text-sm text-[color:var(--color-foreground)] shadow-sm">
              <strong className="text-[color:var(--color-primary)]">Top Rated</strong>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[color:var(--color-foreground)]/50">
                on PNW Pup Parents community guide
              </p>
            </div>
            <div className="rounded-3xl bg-white/85 p-6 text-sm text-[color:var(--color-foreground)] shadow-sm">
              <strong className="text-[color:var(--color-primary)]">Eco Certified</strong>
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[color:var(--color-foreground)]/50">
                cruelty-free, biodegradable product lines
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

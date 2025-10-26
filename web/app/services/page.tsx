import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Grooming Services | Paws & Relax",
  description:
    "Explore holistic dog grooming packages, wellness upgrades, and transparent pricing crafted for every coat type.",
};

const packages = [
  {
    name: "Signature Spa Groom",
    price: "$85",
    duration: "90–120 minutes",
    description:
      "Warm herbal bath, blow dry styling, coat trim, nail shaping, paw balm, ear cleansing, and finishing spritz.",
    features: [
      "Customized coat-specific shampoo",
      "Hand-brushed blow out and styling",
      "Sanitary and paw trim with scissor finish",
      "Hydrating blueberry facial",
    ],
  },
  {
    name: "Deluxe Hydro Therapy",
    price: "$115",
    duration: "120–150 minutes",
    description:
      "Includes all Signature Spa services plus hydro-massage bath, de-shed ritual, and aromatherapy coat wrap.",
    features: [
      "High-velocity blow out with coat stretch",
      "Soothing muscle-relief paw soak",
      "Thermal-brushing for extra shine",
      "Take-home coat maintenance plan",
    ],
    featured: true,
  },
  {
    name: "Puppy Pamper Intro",
    price: "$65",
    duration: "60 minutes",
    description:
      "Gentle acclimation session for puppies under eight months to build confidence and calm routines.",
    features: [
      "Low-noise bath experience",
      "Face tidy and sanitary trim",
      "Puppy-safe nail buff",
      "Positive reinforcement play breaks",
    ],
  },
  {
    name: "Express Touch-Up",
    price: "$45",
    duration: "45 minutes",
    description:
      "Refresh between grooms with a light bath, brush-out, nail tidy, and fragrance mist.",
    features: [
      "Dry shampoo for sensitive coats",
      "Ear cleansing and tear stain wipe",
      "Light trimming around face and feet",
      "Seasonal bandana or bow",
    ],
  },
];

const upgrades = [
  "Therapeutic mud treatments",
  "Oatmeal & aloe soothing rinse",
  "Teeth polishing + fresh breath spritz",
  "Shea butter paw rejuvenation",
  "Shedding control plan (3-visit bundle)",
];

export default function ServicesPage() {
  return (
    <div className="section-padding space-y-16">
      <header className="mx-auto max-w-4xl space-y-6 text-center">
        <span className="inline-flex items-center rounded-full bg-[color:var(--color-secondary)]/25 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--color-secondary)]">
          Service Menu
        </span>
        <h1 className="text-4xl font-bold sm:text-5xl">Holistic grooming rooted in trust</h1>
        <p className="text-base text-[color:var(--color-foreground)]/70">
          Each package is tailored to your dog&apos;s coat, temperament, and health history. Transparent pricing means no surprises—only wagging tails.
        </p>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        {packages.map((pkg) => (
          <article
            key={pkg.name}
            className={`card-surface flex flex-col gap-6 transition-transform duration-300 hover:-translate-y-1 ${
              pkg.featured
                ? "border-2 border-[color:var(--color-primary)]/60 bg-white"
                : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-[color:var(--color-primary)]">
                  {pkg.name}
                </h2>
                <p className="mt-2 text-sm text-[color:var(--color-foreground)]/70">
                  {pkg.description}
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-[color:var(--color-primary)]">{pkg.price}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-foreground)]/50">
                  {pkg.duration}
                </p>
              </div>
            </div>
            <ul className="grid gap-3 text-sm text-[color:var(--color-foreground)]/80">
              {pkg.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--color-primary)]/15 text-xs font-bold text-[color:var(--color-primary)]">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-full border border-[color:var(--color-border)] bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wide text-[color:var(--color-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-foreground)]"
            >
              Reserve this package
            </Link>
          </article>
        ))}
      </div>

      <section className="mx-auto grid max-w-6xl gap-10 rounded-[3rem] bg-gradient-to-br from-white via-white/95 to-[color:var(--color-muted)]/70 p-10 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-[color:var(--color-primary)]">
            Wellness upgrades
          </h2>
          <p className="text-sm text-[color:var(--color-foreground)]/70">
            Elevate your pup&apos;s visit with restorative treatments curated by our lead groomer. Add any upgrade when booking or during check-in.
          </p>
          <ul className="grid gap-3 text-sm text-[color:var(--color-foreground)]/80 sm:grid-cols-2">
            {upgrades.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-sm">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--color-accent)]/20 text-sm font-bold text-[color:var(--color-primary)]">
                  ★
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[color:var(--color-secondary)]/30">
          <Image
            src="https://images.unsplash.com/photo-1619983081657-c3b9feac31b9?q=80&w=1200&auto=format&fit=crop"
            alt="Groomer blow drying a dog with a round brush"
            width={720}
            height={900}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[rgba(21,41,32,0.4)] via-transparent to-[rgba(21,41,32,0.25)]" aria-hidden />
        </div>
      </section>
    </div>
  );
}

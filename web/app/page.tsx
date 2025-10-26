import Image from "next/image";
import Link from "next/link";

import { BookingForm } from "@/components/BookingForm";

const highlights = [
  {
    title: "Fear-Free Certified",
    description: "Every groomer is certified in gentle handling and positive reinforcement.",
  },
  {
    title: "Spa-Level Products",
    description: "Cool-mist hydro baths, botanical shampoos, and hypoallergenic finishing sprays.",
  },
  {
    title: "Transparent Pricing",
    description: "Clear packages for every coat type with wellness upgrades available year-round.",
  },
];

const testimonials = [
  {
    quote:
      "My doodle has never looked better. The team sent progress updates and gave us custom brushing tips!",
    name: "Riley & Maple",
  },
  {
    quote:
      "Kind, patient, and thorough. They even noticed a hotspot early so we could treat it right away.",
    name: "Jasmine & Scout",
  },
];

export default function Home() {
  return (
    <>
      <section className="section-padding pt-24 lg:pt-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8 fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-secondary)]/25 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--color-secondary)]">
              Tailored grooming for calm, happy pups
            </span>
            <h1 className="text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
              A serene grooming sanctuary designed around your dog&apos;s comfort
            </h1>
            <p className="max-w-xl text-base text-[color:var(--color-foreground)]/75 sm:text-lg">
              From nail health to coat conditioning, we craft each session to your dog&apos;s personality. Discover compassionate stylists, aromatherapy-infused suites, and soft earth-toned interiors that keep tails wagging.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="#booking" className="btn-primary">
                Book Appointment
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-[color:var(--color-border)] bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wide text-[color:var(--color-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-foreground)]"
              >
                View Services
              </Link>
            </div>
            <dl className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/90 p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60">
                <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-secondary)]">
                  Returning guests
                </dt>
                <dd className="mt-3 text-3xl font-bold text-[color:var(--color-primary)]">92%</dd>
                <p className="mt-2 text-xs text-[color:var(--color-foreground)]/60">
                  of pups rebook within six weeks.
                </p>
              </div>
              <div className="rounded-3xl bg-white/90 p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60">
                <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-secondary)]">
                  Years of experience
                </dt>
                <dd className="mt-3 text-3xl font-bold text-[color:var(--color-primary)]">18+</dd>
                <p className="mt-2 text-xs text-[color:var(--color-foreground)]/60">
                  in professional styling & canine wellness.
                </p>
              </div>
              <div className="rounded-3xl bg-white/90 p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60">
                <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-secondary)]">
                  Comfort rating
                </dt>
                <dd className="mt-3 text-3xl font-bold text-[color:var(--color-primary)]">4.9/5</dd>
                <p className="mt-2 text-xs text-[color:var(--color-foreground)]/60">
                  average client review across 400+ visits.
                </p>
              </div>
            </dl>
          </div>
          <div className="relative flex justify-end lg:justify-center">
            <div className="relative w-full max-w-xl overflow-hidden rounded-[3rem] bg-[color:var(--color-muted)]/80 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/70">
              <Image
                src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1200&auto=format&fit=crop"
                alt="Freshly groomed golden retriever with a patterned bandana"
                width={960}
                height={1180}
                className="h-full w-full object-cover"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(59,111,88,0.45)] via-transparent" aria-hidden />
              <div className="absolute bottom-8 left-8 right-8 rounded-3xl bg-white/85 p-6 text-sm text-[color:var(--color-foreground)] shadow-lg">
                <p className="font-semibold text-[color:var(--color-primary)]">Featured Pup: Willow</p>
                <p className="mt-2 text-[color:var(--color-foreground)]/70">
                  Full coat tidy, blueberry facial, paw balm massage, and signature cedarwood spritz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[color:var(--color-muted)]/60">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col gap-6 text-center">
            <span className="mx-auto inline-flex items-center rounded-full bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-secondary)]">
              Why families trust us
            </span>
            <h2 className="text-4xl font-bold sm:text-5xl">
              Thoughtful touches in every appointment
            </h2>
            <p className="mx-auto max-w-3xl text-base text-[color:var(--color-foreground)]/70">
              We pair spa-grade equipment with a holistic mindset—soft lighting, textured linens, and aromatherapy diffusers create a calm experience for pups and their people.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {highlights.map((highlight) => (
              <article
                key={highlight.title}
                className="card-surface flex flex-col gap-3 transition-transform duration-300 hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-[color:var(--color-primary)]">
                  {highlight.title}
                </h3>
                <p className="text-sm text-[color:var(--color-foreground)]/70">
                  {highlight.description}
                </p>
              </article>
            ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.name}
                  className="rounded-[2.5rem] bg-white/85 p-8 text-[color:var(--color-foreground)] shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60"
                >
                  <blockquote className="text-lg font-medium leading-relaxed">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm font-semibold uppercase tracking-wide text-[color:var(--color-secondary)]">
                    {testimonial.name}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="rounded-[2.5rem] bg-gradient-to-br from-[color:var(--color-primary)] to-[color:var(--color-accent)] p-8 text-white shadow-[var(--shadow-soft)]">
              <h3 className="text-2xl font-bold">Tailored wellness add-ons</h3>
              <p className="mt-4 text-sm text-white/80">
                De-shedding rituals, pawdicures, dental refreshes, aromatherapy rinses, and more can be added at checkout or requested during your visit.
              </p>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-white/90 transition-colors hover:text-white"
              >
                Explore packages ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BookingForm />
    </>
  );
}

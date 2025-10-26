import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Grooming Gallery | Paws & Relax",
  description:
    "Browse before and after transformations from the Paws & Relax grooming team and imagine your pup's next spa day.",
};

const galleryItems = [
  {
    before: {
      src: "https://images.unsplash.com/photo-1601758125946-6ec2ef642b07?q=80&w=1200&auto=format&fit=crop",
      alt: "Curly-haired dog before grooming with shaggy coat",
    },
    after: {
      src: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop",
      alt: "Curly-haired dog after grooming with tidy trim",
    },
    name: "Finn the Goldendoodle",
    services: "Deluxe Hydro Therapy + coat stretch",
  },
  {
    before: {
      src: "https://images.unsplash.com/photo-1553323814-61c9176e2fa4?q=80&w=1200&auto=format&fit=crop",
      alt: "Small terrier with longer face hair before grooming",
    },
    after: {
      src: "https://images.unsplash.com/photo-1628009368231-7bb7f53b77b6?q=80&w=1200&auto=format&fit=crop",
      alt: "Small terrier after grooming with styled beard",
    },
    name: "Milo the Cairn Terrier",
    services: "Signature Spa Groom + dental refresh",
  },
  {
    before: {
      src: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=1200&auto=format&fit=crop",
      alt: "Fluffy dog before grooming",
    },
    after: {
      src: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?q=80&w=1200&auto=format&fit=crop",
      alt: "Fluffy dog after grooming with bow tie",
    },
    name: "Penny the Pomeranian",
    services: "Puppy Pamper Intro + pawdicure",
  },
  {
    before: {
      src: "https://images.unsplash.com/photo-1537151672343-d4b7b9b75005?q=80&w=1200&auto=format&fit=crop",
      alt: "Husky before grooming",
    },
    after: {
      src: "https://images.unsplash.com/photo-1675862380972-a46525d08552?q=80&w=1200&auto=format&fit=crop",
      alt: "Husky after grooming with bright coat",
    },
    name: "Aurora the Siberian Husky",
    services: "De-shed ritual + thermal blow out",
  },
];

export default function GalleryPage() {
  return (
    <div className="section-padding">
      <header className="mx-auto max-w-3xl space-y-6 text-center">
        <span className="inline-flex items-center rounded-full bg-[color:var(--color-secondary)]/25 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-[color:var(--color-secondary)]">
          Transformation gallery
        </span>
        <h1 className="text-4xl font-bold sm:text-5xl">Happy pups, fresh styles</h1>
        <p className="text-base text-[color:var(--color-foreground)]/70">
          Peek behind the scenes and explore some of our favorite glow-ups. Each visit is customized to enhance coat health while celebrating your dog&apos;s personality.
        </p>
      </header>

      <div className="mx-auto mt-12 grid max-w-6xl gap-10 md:grid-cols-2">
        {galleryItems.map((item) => (
          <article
            key={item.name}
            className="group rounded-[2.75rem] bg-white/90 p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-border)]/60 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="grid gap-4">
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src={item.before.src}
                  alt={item.before.alt}
                  width={720}
                  height={720}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-foreground)]/50">
                  Before
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src={item.after.src}
                  alt={item.after.alt}
                  width={720}
                  height={720}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-foreground)]/50">
                  After
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-2">
              <h2 className="text-xl font-semibold text-[color:var(--color-primary)]">
                {item.name}
              </h2>
              <p className="text-sm text-[color:var(--color-foreground)]/70">{item.services}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

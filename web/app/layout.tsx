import type { Metadata } from "next";
import { Lato, Open_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Paws & Relax Grooming Studio",
  description:
    "Professional dog grooming services with a gentle touch in a spa-inspired setting.",
  metadataBase: new URL("https://agentic-e6aab4b0.vercel.app"),
  openGraph: {
    title: "Paws & Relax Grooming Studio",
    description:
      "Pamper your pup with tailored grooming packages, online booking, and a warm, friendly team.",
    url: "https://agentic-e6aab4b0.vercel.app",
    siteName: "Paws & Relax Grooming Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paws & Relax Grooming Studio",
    description:
      "Pamper your pup with tailored grooming packages, online booking, and a warm, friendly team.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${openSans.variable} ${lato.variable} antialiased bg-[color:var(--color-background)] text-[color:var(--color-foreground)]`}
      >
        <div className="relative flex min-h-screen flex-col">
          <span className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(circle_at_top,_rgba(79,163,196,0.38),_transparent_65%)]" />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

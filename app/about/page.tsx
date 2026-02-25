import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — MountainMade Photography",
  description:
    "Learn about MountainMade — a mountain and wilderness photography brand based in New Zealand.",
};

const quickFire = [
  "We travel throughout New Zealand for shoots — and abroad",
  "We've shot over 150 mountain and wilderness sessions across 8 countries",
  "Known for our consistent moody aesthetic and dramatic alpine light",
  "Relaxed, fun, and down to earth on your adventure day",
  "We offer world-class prints and handcrafted albums",
  "We mentor emerging photographers through workshops and retreats",
];

export default function AboutPage() {
  return (
    <>
      {/* Page title */}
      <section className="bg-brand-cream pt-20 pb-10 px-6 text-center">
        <h1 className="font-display text-4xl md:text-6xl tracking-[0.08em] uppercase text-brand-charcoal">
          About MountainMade
        </h1>
      </section>

      {/* Hero image */}
      <div className="relative w-full" style={{ height: "70vh" }}>
        <Image
          src="/images/about/about-hero.jpg"
          alt="MountainMade photographer in the alpine"
          fill
          className="object-cover"
          priority
          unoptimized
        />
      </div>

      {/* Bio text */}
      <section className="bg-brand-cream py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm leading-8 text-brand-mid font-body mb-6">
            MountainMade is a mountain and wilderness photography brand based in
            New Zealand. We shoot weddings, elopements, and adventure sessions —
            from the adventurous to the elegant — while maintaining a consistent
            and unique aesthetic.
          </p>
          <p className="text-sm leading-8 text-brand-mid font-body mb-6">
            Over the years we&apos;ve gained a reputation as one of New
            Zealand&apos;s leading adventure wedding photography studios,
            producing award-winning work that is consistent, unique and bold.
          </p>
          <p className="text-sm leading-8 text-brand-mid font-body mb-12">
            On your day, we&apos;re relaxed, fun and down to earth. We put in a
            lot of work pre-shoot to plan light and locations so that on the day
            you can relax, knowing that we have everything covered.
          </p>

          {/* Quick fire list */}
          <p className="text-[11px] tracking-[0.22em] uppercase font-body text-brand-mid mb-6">
            Quick Fire
          </p>
          <ul className="space-y-3 mb-14">
            {quickFire.map((item) => (
              <li key={item} className="flex gap-3 text-sm font-body text-brand-mid leading-7">
                <span className="text-brand-charcoal mt-0.5">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="link-underline-static text-[11px] tracking-[0.22em] uppercase font-body text-brand-charcoal"
          >
            Work With Us
          </Link>
        </div>
      </section>

      {/* Photographer name */}
      <section className="bg-brand-gray py-20 px-6 text-center">
        <h2 className="font-display text-5xl md:text-7xl tracking-[0.1em] uppercase text-brand-charcoal mb-6">
          Alex Morrison
        </h2>
        <p className="text-sm font-body text-brand-mid tracking-[0.1em]">
          Lead Photographer &amp; Co-Founder, MountainMade
        </p>
      </section>

      {/* Portrait image */}
      <div className="relative w-full max-w-2xl mx-auto" style={{ height: "60vh" }}>
        <Image
          src="/images/about/about-portrait.jpg"
          alt="Alex Morrison — MountainMade photographer"
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* CTA */}
      <section className="bg-brand-cream py-20 px-6 text-center">
        <h2 className="font-display text-3xl md:text-4xl tracking-[0.06em] uppercase text-brand-charcoal mb-8">
          Let&apos;s Create Something Together
        </h2>
        <Link
          href="/contact"
          className="inline-block border border-brand-charcoal text-brand-charcoal text-[11px] tracking-[0.22em] uppercase font-body px-12 py-4 hover:bg-brand-charcoal hover:text-brand-cream transition-colors duration-300"
        >
          Get In Touch
        </Link>
      </section>
    </>
  );
}

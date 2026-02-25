import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Packages & Investment — MountainMade Photography",
  description:
    "Explore MountainMade photography packages for mountain weddings, elopements, and alpine adventures.",
};

const packages = [
  {
    name: "Adventure Elopement",
    tagline: "Just the two of you + the mountains",
    price: "From $2,400",
    description:
      "Perfect for intimate elopements in dramatic alpine settings. We hike, we explore, we capture raw and unscripted moments together.",
    includes: [
      "4 hours of photography coverage",
      "One photographer",
      "Online gallery (60+ images)",
      "Location scouting & planning",
      "Print release included",
    ],
  },
  {
    name: "Mountain Wedding",
    tagline: "Your full celebration, beautifully documented",
    price: "From $4,800",
    description:
      "Our most popular package — complete coverage of your wedding day from getting ready through to the reception, with two photographers.",
    includes: [
      "8 hours of photography coverage",
      "Two photographers",
      "Online gallery (300+ images)",
      "Engagement shoot included",
      "Location scouting & planning",
      "Print release included",
      "Complimentary consultation",
    ],
  },
  {
    name: "Expedition",
    tagline: "Multi-day. Remote. Extraordinary.",
    price: "From $7,200",
    description:
      "For those who want to go further — multi-day adventures, destination weddings, helicopter access, and remote wilderness locations.",
    includes: [
      "Custom coverage (up to 3 days)",
      "Two photographers",
      "Drone footage",
      "Online gallery (500+ images)",
      "Engagement shoot included",
      "Full trip planning support",
      "Travel worldwide",
      "Handcrafted album included",
      "Print release included",
    ],
  },
];

export default function PackagesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-brand-cream pt-20 pb-16 px-6 text-center">
        <h1 className="font-display text-4xl md:text-6xl tracking-[0.08em] uppercase text-brand-charcoal mb-6">
          Investment
        </h1>
        <p className="max-w-lg mx-auto text-sm font-body text-brand-mid leading-7">
          Every package is a starting point. We&apos;re happy to customise
          coverage to match your vision.
        </p>
      </section>

      {/* Package cards */}
      <section className="bg-brand-cream pb-24 px-6">
        <div className="max-w-screen-lg mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className="border border-brand-charcoal/15 bg-brand-cream p-10 flex flex-col"
            >
              <p className="text-[10px] tracking-[0.22em] uppercase font-body text-brand-mid mb-3">
                {pkg.tagline}
              </p>
              <h2 className="font-display text-2xl md:text-3xl tracking-[0.06em] uppercase text-brand-charcoal mb-3">
                {pkg.name}
              </h2>
              <p className="font-display text-xl text-brand-charcoal mb-6 tracking-[0.04em]">
                {pkg.price}
              </p>
              <p className="text-sm font-body text-brand-mid leading-7 mb-8">
                {pkg.description}
              </p>
              <ul className="space-y-2 mb-10 flex-1">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm font-body text-brand-mid">
                    <span className="text-brand-charcoal mt-0.5">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="block text-center border border-brand-charcoal text-brand-charcoal text-[11px] tracking-[0.22em] uppercase font-body py-3 hover:bg-brand-charcoal hover:text-brand-cream transition-colors duration-300"
              >
                Enquire
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Note */}
      <section className="bg-brand-gray py-20 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <p className="text-sm font-body text-brand-mid leading-8 mb-8">
            Packages include travel within New Zealand. International travel
            and multi-day sessions are quoted separately. Albums, prints, and
            additional hours can be added to any package.
          </p>
          <Link
            href="/faq"
            className="link-underline-static text-[11px] tracking-[0.22em] uppercase font-body text-brand-charcoal"
          >
            Read our FAQ
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mountain Weddings — MountainMade Photography",
  description:
    "Browse the MountainMade wedding and elopement portfolio — alpine weddings across New Zealand and beyond.",
};

const portfolio = [
  { img: "/images/portfolio/portfolio-1.jpg", couple: "Emma + James", location: "Aoraki // Mt Cook" },
  { img: "/images/portfolio/portfolio-2.jpg", couple: "Sophie + Tom", location: "Queenstown // Remarkables" },
  { img: "/images/portfolio/portfolio-3.jpg", couple: "Lily + Ben", location: "Franz Josef // Westland" },
  { img: "/images/portfolio/portfolio-4.jpg", couple: "Mia + Daniel", location: "Wanaka // Lake District" },
  { img: "/images/portfolio/portfolio-5.jpg", couple: "Grace + Luke", location: "Fiordland // Milford Sound" },
  { img: "/images/portfolio/portfolio-6.jpg", couple: "Clara + Owen", location: "Tongariro // Alpine Crossing" },
  { img: "/images/portfolio/portfolio-7.jpg", couple: "Isla + Finn", location: "Abel Tasman // Golden Bay" },
  { img: "/images/portfolio/portfolio-8.jpg", couple: "Zoe + Liam", location: "Marlborough // Sounds" },
  { img: "/images/portfolio/portfolio-9.jpg", couple: "Harper + Noah", location: "Coromandel // Peninsula" },
];

export default function WeddingsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-brand-cream pt-20 pb-12 px-6 text-center">
        <h1 className="font-display text-4xl md:text-6xl tracking-[0.08em] uppercase text-brand-charcoal mb-6">
          Mountain Weddings
        </h1>
        <p className="max-w-lg mx-auto text-sm font-body text-brand-mid leading-7">
          A selection of our favourite love stories — from intimate alpine
          elopements to full wedding celebrations across New Zealand and the
          world.
        </p>
      </section>

      {/* Portfolio grid */}
      <section className="bg-brand-cream pb-24 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-screen-xl mx-auto">
          {portfolio.map((card) => (
            <article key={card.couple} className="group">
              <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-brand-gray">
                <Image
                  src={card.img}
                  alt={`${card.couple} — ${card.location}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  unoptimized
                />
              </div>
              <p className="font-display text-xl tracking-[0.06em] uppercase text-brand-charcoal">
                {card.couple}
              </p>
              <p className="text-[11px] tracking-[0.14em] text-brand-mid mt-1 font-body">
                {card.location}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-gray py-24 px-6 text-center">
        <h2 className="font-display text-3xl md:text-4xl tracking-[0.06em] uppercase text-brand-charcoal mb-8">
          Ready to Create Your Story?
        </h2>
        <Link
          href="/contact"
          className="inline-block border border-brand-charcoal text-brand-charcoal text-[11px] tracking-[0.22em] uppercase font-body px-12 py-4 hover:bg-brand-charcoal hover:text-brand-cream transition-colors duration-300"
        >
          Check Availability
        </Link>
      </section>
    </>
  );
}

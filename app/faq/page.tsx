import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ — MountainMade Photography",
  description:
    "Frequently asked questions about MountainMade mountain wedding and adventure photography.",
};

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "We recommend booking as early as possible — popular dates in summer (December–March in New Zealand) are often booked 12–18 months in advance. That said, we do occasionally have last-minute availability, so it never hurts to reach out.",
  },
  {
    q: "Do you travel internationally?",
    a: "Yes! We love destination weddings and elopements. We've worked in countries across Europe, Asia, and the Americas. International travel costs are covered by the client and are quoted on a case-by-case basis.",
  },
  {
    q: "How long until we receive our photos?",
    a: "Your online gallery will be delivered within 6–8 weeks of your shoot date. We take care with every image to ensure the quality and consistency you expect from MountainMade.",
  },
  {
    q: "Do you offer engagement or pre-wedding shoots?",
    a: "Absolutely — and we highly recommend them. Engagement shoots are included in our Mountain Wedding and Expedition packages, and can be added to the Adventure Elopement package for an additional fee.",
  },
  {
    q: "What happens if it rains on our wedding day?",
    a: "We shoot in all weather — rain, mist, and moody skies can make for some of our most dramatic images. We'll always have a backup plan and work with you to find the best light whatever the conditions.",
  },
  {
    q: "Can you hike to remote locations?",
    a: "Yes — we're experienced in backcountry and alpine environments. We regularly hike into remote areas, and for truly inaccessible locations we work with helicopter operators across New Zealand.",
  },
  {
    q: "Do you offer albums and prints?",
    a: "Yes, we work with premium album and print labs. Albums start from $800 and prints from $120. These can be added to any package. Details are available upon enquiry.",
  },
  {
    q: "How do we secure our date?",
    a: "A 25% deposit and a signed agreement are required to hold your date. The remaining balance is due 30 days before your shoot. We accept bank transfer and major credit cards.",
  },
  {
    q: "Do you have backup equipment?",
    a: "Yes — we always shoot with dual camera bodies, multiple lenses, and redundant memory cards. We also carry backup lighting for reception and low-light situations.",
  },
  {
    q: "What style is your photography?",
    a: "Our style is documentary and cinematic — we focus on real, unposed moments captured in natural light. We love dramatic landscapes, moody skies, and the honest emotion of your day.",
  },
];

export default function FAQPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-brand-cream pt-20 pb-16 px-6 text-center">
        <h1 className="font-display text-4xl md:text-6xl tracking-[0.08em] uppercase text-brand-charcoal mb-6">
          FAQ
        </h1>
        <p className="max-w-lg mx-auto text-sm font-body text-brand-mid leading-7">
          Answers to the questions we hear most often. If yours isn&apos;t
          here, drop us a message — we&apos;re happy to help.
        </p>
      </section>

      {/* Accordion */}
      <section className="bg-brand-cream pb-28 px-6">
        <div className="max-w-2xl mx-auto divide-y divide-brand-charcoal/10">
          {faqs.map((faq, i) => (
            <details key={i} className="group py-6">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                <span className="font-display text-lg tracking-[0.04em] text-brand-charcoal">
                  {faq.q}
                </span>
                <span className="faq-arrow flex-shrink-0 text-brand-mid">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-sm font-body text-brand-mid leading-7 pr-8">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-gray py-20 px-6 text-center">
        <h2 className="font-display text-3xl tracking-[0.06em] uppercase text-brand-charcoal mb-6">
          Still Have Questions?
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

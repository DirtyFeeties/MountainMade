import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — MountainMade Photography",
  description:
    "Get in touch with MountainMade to check availability for your mountain wedding, elopement, or adventure shoot.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-brand-cream pt-20 pb-12 px-6 text-center">
        <h1 className="font-display text-4xl md:text-6xl tracking-[0.08em] uppercase text-brand-charcoal mb-6">
          Work With Us
        </h1>
        <p className="max-w-lg mx-auto text-sm font-body text-brand-mid leading-7">
          We&apos;d love to hear about your plans. Fill in the form below and
          we&apos;ll be in touch within 48 hours.
        </p>
      </section>

      {/* Form section */}
      <section className="bg-brand-cream pb-28 px-6">
        <div className="max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </section>

      {/* Contact details */}
      <section className="bg-brand-gray py-20 px-6">
        <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-12">
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase font-body text-brand-mid mb-4">
              Email
            </p>
            <a
              href="mailto:hello@mountainmade.com"
              className="text-sm font-body text-brand-charcoal link-underline"
            >
              hello@mountainmade.com
            </a>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase font-body text-brand-mid mb-4">
              Based In
            </p>
            <p className="text-sm font-body text-brand-charcoal">
              New Zealand — available worldwide
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase font-body text-brand-mid mb-4">
              Instagram
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-body text-brand-charcoal link-underline"
            >
              @mountainmade
            </a>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase font-body text-brand-mid mb-4">
              Response Time
            </p>
            <p className="text-sm font-body text-brand-charcoal">
              Within 48 hours
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

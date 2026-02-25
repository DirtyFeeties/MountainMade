"use client";

import { useState } from "react";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  date: string;
  details: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    date: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Replace this with your preferred form service (e.g. Formspree, Netlify Forms).
    // For now it shows a success message on submit.
    setSubmitted(true);
  };

  const inputClass =
    "w-full border-0 border-b border-brand-charcoal/30 bg-transparent py-3 text-sm font-body text-brand-charcoal placeholder:text-brand-mid/50 focus:outline-none focus:border-brand-charcoal transition-colors";

  const labelClass =
    "block text-[10px] tracking-[0.2em] uppercase font-body text-brand-mid mb-1";

  if (submitted) {
    return (
      <div className="text-center py-16">
        <p className="font-display text-2xl tracking-[0.06em] text-brand-charcoal mb-4">
          Thank you!
        </p>
        <p className="text-sm font-body text-brand-mid">
          Your message has been received. I&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <div>
          <label htmlFor="firstName" className={labelClass}>
            First Name <span className="text-brand-mid/50">(required)</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            value={form.firstName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="lastName" className={labelClass}>
            Last Name <span className="text-brand-mid/50">(required)</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            value={form.lastName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      {/* Email */}
      <div className="mb-8">
        <label htmlFor="email" className={labelClass}>
          Email <span className="text-brand-mid/50">(required)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* Date */}
      <div className="mb-8">
        <label htmlFor="date" className={labelClass}>
          Your shoot / wedding date/s <span className="text-brand-mid/50">(required)</span>
        </label>
        <input
          id="date"
          name="date"
          type="text"
          required
          placeholder="e.g. 14 February 2026"
          value={form.date}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* Details */}
      <div className="mb-12">
        <label htmlFor="details" className={labelClass}>
          Tell me about you and your plans <span className="text-brand-mid/50">(required)</span>
        </label>
        <textarea
          id="details"
          name="details"
          required
          rows={5}
          value={form.details}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Submit */}
      <div className="text-center">
        <button
          type="submit"
          className="border border-brand-charcoal text-brand-charcoal text-[11px] tracking-[0.22em] uppercase font-body px-16 py-4 hover:bg-brand-charcoal hover:text-brand-cream transition-colors duration-300"
        >
          Check Availability
        </button>
      </div>
    </form>
  );
}

import Image from "next/image";
import Link from "next/link";
import HeroSlideshow from "@/components/HeroSlideshow";
import ContactForm from "@/components/ContactForm";

const weddingStories = [
  {
    img: "/images/portfolio/portfolio-2.jpg",
    couple: "Emma + James",
    location: "Aoraki // Mt Cook",
  },
  {
    img: "/images/portfolio/portfolio-3.jpg",
    couple: "Sophie + Tom",
    location: "Queenstown // Remarkables",
  },
  {
    img: "/images/portfolio/portfolio-4.jpg",
    couple: "Lily + Ben",
    location: "Franz Josef // Westland",
  },
  {
    img: "/images/portfolio/portfolio-5.jpg",
    couple: "Mia + Daniel",
    location: "Wanaka // Lake District",
  },
  {
    img: "/images/portfolio/portfolio-6.jpg",
    couple: "Grace + Luke",
    location: "Fiordland // Milford",
  },
  {
    img: "/images/portfolio/portfolio-7.jpg",
    couple: "Clara + Owen",
    location: "Tongariro // Alpine Crossing",
  },
];

export default function Home() {
  return (
    <>
      {/* ── Section 1: Hero Slideshow ── */}
      <HeroSlideshow />

      {/* ── Section 2: Tagline ── */}
      <section className="bg-brand-cream py-28 px-6 text-center">
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-[0.06em] uppercase leading-tight mb-10 text-brand-charcoal">
          Moment Seekers
          <br />
          &amp; Storytellers
        </h1>
        <p className="max-w-xl mx-auto text-sm leading-8 text-brand-mid font-body">
          Mountain and wilderness photography by MountainMade — documenting love
          stories, adventures, and unforgettable moments across New Zealand and
          around the world.
        </p>
      </section>

      {/* ── Section 3: Portfolio Preview (split layout) ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[65vh]">
        {/* Left: B&W photo */}
        <div className="relative min-h-[420px]">
          <Image
            src="/images/portfolio/portfolio-1.jpg"
            alt="Mountain photography portfolio preview"
            fill
            className="object-cover grayscale"
            unoptimized
          />
        </div>
        {/* Right: text box */}
        <div className="bg-brand-gray flex flex-col items-start justify-center px-12 md:px-20 py-20">
          <p className="text-[10px] tracking-[0.22em] uppercase font-body text-brand-mid mb-6">
            Our Work
          </p>
          <h2 className="font-display text-3xl md:text-4xl tracking-[0.06em] uppercase leading-snug mb-10 text-brand-charcoal">
            Natural Moments
            <br />
            in Amazing Light
          </h2>
          <Link href="/weddings" className="link-underline-static text-[11px] tracking-[0.22em] uppercase font-body text-brand-charcoal">
            Portfolio
          </Link>
        </div>
      </section>

      {/* ── Section 4: Full Mountain Stories grid ── */}
      <section className="bg-brand-cream py-24 px-6">
        <h2 className="font-display text-3xl md:text-4xl tracking-[0.06em] uppercase text-center mb-16 text-brand-charcoal">
          Full Mountain Stories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-screen-xl mx-auto">
          {weddingStories.map((card) => (
            <Link
              key={card.couple}
              href="/weddings"
              className="group block"
            >
              <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-brand-gray">
                <Image
                  src={card.img}
                  alt={card.couple}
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
            </Link>
          ))}
        </div>
      </section>

      {/* ── Section 5: What I Do ── */}
      <section className="bg-brand-gray py-28 px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.22em] uppercase font-body text-brand-mid mb-5">
            What I Do
          </p>
          <h2 className="font-display text-4xl md:text-5xl tracking-[0.06em] uppercase leading-tight mb-8 text-brand-charcoal">
            Mountain + Wilderness
            <br />
            Photography
          </h2>
          <p className="text-sm leading-8 text-brand-mid font-body mb-10">
            With intention and style, I look to capture the most meaningful
            moments of your celebration or adventure. I photograph weddings,
            elopements, and alpine expeditions across New Zealand and beyond —
            a timeless illustration of emotion, place, depth, and connection.
          </p>
          <Link href="/contact" className="link-underline-static text-[11px] tracking-[0.22em] uppercase font-body text-brand-charcoal">
            Contact
          </Link>
        </div>
      </section>

      {/* ── Section 6: Kind Words (Testimonial) ── */}
      <section className="bg-brand-cream py-28 px-6">
        <p className="text-[10px] tracking-[0.22em] uppercase font-body text-brand-mid text-center mb-16">
          Kind Words
        </p>
        <div className="max-w-screen-lg mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Quote */}
          <div>
            <p className="font-display text-2xl md:text-3xl italic leading-relaxed text-brand-charcoal mb-8">
              &ldquo;MountainMade captured our elopement on the Remarkables
              perfectly. Every image is a piece of art we&apos;ll treasure
              forever. Working with them felt like having a best friend
              alongside us all day.&rdquo;
            </p>
            <p className="text-[11px] tracking-[0.22em] uppercase font-body text-brand-mid">
              Emma and James
            </p>
          </div>
          {/* Photo */}
          <div className="relative aspect-[4/5] bg-brand-gray">
            <Image
              src="/images/testimonials/testimonial-1.jpg"
              alt="Happy couple at their mountain wedding"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* ── Section 7: Contact Form ── */}
      <section className="bg-brand-cream py-28 px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.22em] uppercase font-body text-brand-mid text-center mb-4">
            Get In Touch
          </p>
          <h2 className="font-display text-4xl md:text-5xl tracking-[0.06em] uppercase text-center mb-16 text-brand-charcoal">
            Let&apos;s Start Planning
          </h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

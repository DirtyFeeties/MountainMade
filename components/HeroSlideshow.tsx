"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
  { src: "/images/hero/hero-1.jpg", alt: "Alpine meadow at golden hour" },
  { src: "/images/hero/hero-2.jpg", alt: "Misty mountain peaks at sunrise" },
  { src: "/images/hero/hero-3.jpg", alt: "Wedding couple on mountain summit" },
  { src: "/images/hero/hero-4.jpg", alt: "Snow-capped peaks reflected in lake" },
  { src: "/images/hero/hero-5.jpg", alt: "Alpine wildflowers in summer light" },
  { src: "/images/hero/hero-6.jpg", alt: "Couple eloping in the Southern Alps" },
];

const SLIDE_DURATION = 5000;

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [progressKey, setProgressKey] = useState(0);

  const goToSlide = useCallback((index: number) => {
    setCurrent(index);
    setProgressKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      goToSlide((current + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [current, goToSlide]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-brand-dark">
      {/* Slide images */}
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={i === 0}
            unoptimized
          />
        </div>
      ))}

      {/* Dark gradient at bottom for indicator readability */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-end gap-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className="flex flex-col items-center gap-2 group"
            aria-label={`Go to slide ${i + 1}`}
          >
            <span
              className={`block text-xs tracking-[0.18em] transition-colors ${
                i === current ? "text-white" : "text-white/40 group-hover:text-white/70"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            {/* Progress track */}
            <div className="w-10 h-px bg-white/25 relative overflow-hidden">
              {i === current && (
                <div
                  key={progressKey}
                  className="hero-progress-bar absolute inset-y-0 left-0 bg-white h-full"
                />
              )}
              {i < current && (
                <div className="absolute inset-0 bg-white/60" />
              )}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

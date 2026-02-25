import Link from "next/link";
import Image from "next/image";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/weddings", label: "Wedding Portfolio" },
  { href: "/packages", label: "Packages & Investment" },
  { href: "/about", label: "About MountainMade" },
  { href: "/contact", label: "Check My Available Dates" },
  { href: "/blog", label: "Journal" },
  { href: "/faq", label: "FAQ" },
];

const recentWork = [
  { href: "/weddings", label: "Emma + James — Mt Cook" },
  { href: "/weddings", label: "Sophie + Tom — Remarkables" },
  { href: "/weddings", label: "Lily + Ben — Franz Josef" },
  { href: "/weddings", label: "Mia + Daniel — Wanaka" },
  { href: "/weddings", label: "Grace + Luke — Fiordland" },
  { href: "/weddings", label: "Clara + Owen — Aoraki" },
];

const igImages = Array.from({ length: 9 }, (_, i) => ({
  src: `/images/instagram/ig-${i + 1}.jpg`,
  alt: `Instagram photo ${i + 1}`,
}));

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-white pt-16 pb-10">
      <div className="max-w-screen-xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Column 1 — Explore links */}
        <div>
          <p className="text-[10px] tracking-[0.22em] uppercase mb-6 text-white/40 font-body">
            Explore
          </p>
          <ul className="space-y-3">
            {exploreLinks.map((l) => (
              <li key={l.href + l.label}>
                <Link
                  href={l.href}
                  className="link-underline text-sm text-white/80 hover:text-white transition-colors font-body"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2 — Recent Work */}
        <div>
          <p className="text-[10px] tracking-[0.22em] uppercase mb-6 text-white/40 font-body">
            Recent Work
          </p>
          <ul className="space-y-3">
            {recentWork.map((w) => (
              <li key={w.label}>
                <Link
                  href={w.href}
                  className="link-underline text-sm text-white/80 hover:text-white transition-colors font-body"
                >
                  {w.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Instagram grid */}
        <div>
          <p className="text-[10px] tracking-[0.22em] uppercase mb-6 text-white/40 font-body">
            Instagram
          </p>
          <div className="grid grid-cols-3 gap-1">
            {igImages.map((img) => (
              <div key={img.src} className="relative aspect-square overflow-hidden bg-brand-mid/30">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-14 text-center">
        {/* Monogram */}
        <p className="font-display text-5xl tracking-[0.15em] text-white/90 mb-6">MM</p>

        {/* Social icons */}
        <div className="flex justify-center gap-7 mb-8">
          {/* Facebook */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-white/60 hover:text-white transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/60 hover:text-white transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          {/* Pinterest */}
          <a
            href="https://pinterest.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pinterest"
            className="text-white/60 hover:text-white transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
            </svg>
          </a>
        </div>

        <p className="text-[11px] text-white/40 font-body tracking-[0.1em]">
          © {year} MountainMade. All rights reserved.
        </p>
        <p className="text-[10px] text-white/25 font-body mt-1">
          Any use of images without written permission is prohibited.
        </p>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Journal — MountainMade Photography",
  description:
    "Stories, tips, and inspiration from MountainMade — mountain weddings, alpine elopements, and adventure shoots.",
};

const posts = [
  {
    img: "/images/blog/blog-1.jpg",
    title: "Emma + James — An Elopement at Aoraki/Mt Cook",
    date: "15 November 2024",
    excerpt:
      "When Emma and James asked us to document their elopement at the base of New Zealand's highest peak, we knew this would be something extraordinary.",
  },
  {
    img: "/images/blog/blog-2.jpg",
    title: "Why We Love Shooting in Winter Light",
    date: "3 August 2024",
    excerpt:
      "Winter in the Southern Alps is dramatic, moody, and utterly cinematic. Here's why the cold months are our favourite time to shoot alpine weddings.",
  },
  {
    img: "/images/blog/blog-3.jpg",
    title: "5 Tips for Planning a Queenstown Elopement",
    date: "20 June 2024",
    excerpt:
      "Queenstown is one of the most spectacular elopement destinations in the world. Here's everything you need to know to plan yours perfectly.",
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-brand-cream pt-20 pb-16 px-6 text-center">
        <h1 className="font-display text-4xl md:text-6xl tracking-[0.08em] uppercase text-brand-charcoal mb-6">
          Journal
        </h1>
        <p className="max-w-lg mx-auto text-sm font-body text-brand-mid leading-7">
          Stories, inspiration, and behind-the-scenes from our adventures
          across New Zealand and the world.
        </p>
      </section>

      {/* Posts grid */}
      <section className="bg-brand-cream pb-28 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-screen-xl mx-auto">
          {posts.map((post) => (
            <article key={post.title} className="group">
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-brand-gray">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  unoptimized
                />
              </div>

              {/* Meta */}
              <p className="text-[10px] tracking-[0.2em] uppercase font-body text-brand-mid mb-3">
                {post.date}
              </p>

              {/* Title */}
              <h2 className="font-display text-2xl tracking-[0.04em] uppercase text-brand-charcoal mb-4 leading-snug">
                {post.title}
              </h2>

              {/* Excerpt */}
              <p className="text-sm font-body text-brand-mid leading-7 mb-6">
                {post.excerpt}
              </p>

              {/* Read more */}
              <span className="link-underline-static text-[11px] tracking-[0.22em] uppercase font-body text-brand-charcoal cursor-pointer">
                Read More
              </span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

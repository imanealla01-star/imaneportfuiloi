import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, formatPostDate } from "@/data/blog-posts";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles, retours d'expérience et missions d'Imane Alla : travail social, développement, politiques publiques et intelligence artificielle.",
};

export default function BlogPage() {
  const [featured, ...others] = blogPosts;

  return (
    <div className="pt-28 pb-24">
      <section className="relative py-16 md:py-20 gradient-hero overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Blog & Missions"
              subtitle="Retours d'expérience, missions et réflexions sur le travail social, le développement et l'innovation."
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col gap-16">
        <ScrollReveal>
          <article className="group relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-500">
            <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full min-h-64 overflow-hidden">
              <Image
                src={featured.thumbnail}
                alt={featured.title}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 lg:pr-12 flex flex-col gap-4">
              <span className="self-start px-3 py-1 rounded-full bg-ocean/10 text-xs font-semibold text-deep-ocean">
                {featured.category}
              </span>
              <h2 className="text-2xl md:text-3xl font-heading font-semibold text-navy leading-tight text-balance group-hover:text-deep-ocean transition-colors">
                {featured.title}
              </h2>
              <p className="text-gray-600 leading-relaxed text-pretty">
                {featured.excerpt}
              </p>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                <time dateTime={featured.date}>{formatPostDate(featured.date)}</time>
                {featured.location ? ` · ${featured.location}` : ""}
              </p>
              <span className="text-sm font-semibold text-ocean group-hover:text-deep-ocean">
                {"Lire l'article →"}
              </span>
            </div>
            <Link
              href={`/blog/${featured.slug}`}
              className="absolute inset-0"
              aria-label={`Lire : ${featured.title}`}
            />
          </article>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {others.map((post, index) => (
            <ScrollReveal key={post.id} delay={index * 120}>
              <article className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <time
                    dateTime={post.date}
                    className="text-xs text-gray-500 font-medium uppercase tracking-wider"
                  >
                    {formatPostDate(post.date)}
                  </time>
                  <h3 className="text-lg font-heading font-semibold text-navy leading-snug group-hover:text-deep-ocean transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="absolute inset-0"
                  aria-label={`Lire : ${post.title}`}
                />
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}

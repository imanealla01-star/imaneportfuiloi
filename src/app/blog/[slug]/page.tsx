import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, formatPostDate } from "@/data/blog-posts";
import ArticleBody from "@/components/ArticleBody";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.thumbnail] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="pt-28 pb-24">
      <header className="max-w-3xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-5">
        <Link
          href="/blog"
          className="self-start text-sm font-medium text-ocean hover:text-deep-ocean transition-colors"
        >
          ← Retour au blog
        </Link>
        <span className="self-start px-3 py-1 rounded-full bg-ocean/10 text-xs font-semibold text-deep-ocean">
          {post.category}
        </span>
        <h1 className="text-3xl md:text-5xl font-heading font-semibold text-navy leading-tight text-balance">
          {post.title}
        </h1>
        <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {post.location ? ` · ${post.location}` : ""}
        </p>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-xl">
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12">
        <ArticleBody post={post} />
      </div>
    </article>
  );
}

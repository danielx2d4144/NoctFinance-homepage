import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogMarkdown } from "../../blog-markdown";
import { getBlogPost, getBlogPosts } from "../../blog-content";
import { GlassPointer } from "../../glass-pointer";
import { Interactions } from "../../interactions";
import { SiteFooter } from "../../site-footer";
import { WaitlistSection } from "../../waitlist-section";

type BlogArticleProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return {
    title: `${post.title} — NoctFinance`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogArticlePage({ params }: BlogArticleProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <div className="ambient" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>
      <main className="blog-article-wrap">
        <article className="blog-article">
          <header className="blog-article-heading reveal">
            <Link className="blog-back" href="/blog">
              <span aria-hidden="true">← </span>Back to Blog
            </Link>
            <span className="blog-tag">{post.tag}</span>
            <h1>{post.title}</h1>
          </header>
          {post.coverImage && (
            <img className="blog-cover blog-article-cover" src={post.coverImage} alt={post.title} />
          )}
          <BlogMarkdown source={post.body} />
        </article>
      </main>
      <WaitlistSection />
      <SiteFooter />
      <Interactions />
      <GlassPointer />
    </>
  );
}

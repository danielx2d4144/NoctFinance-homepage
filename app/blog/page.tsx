import type { Metadata } from "next";
import { BlogCards } from "../blog-cards";
import { getBlogPosts } from "../blog-content";
import { GlassPointer } from "../glass-pointer";
import { Interactions } from "../interactions";
import { SiteFooter } from "../site-footer";

export const metadata: Metadata = {
  title: "Blog — NoctFinance",
  description: "Updates, explainers and announcements from NoctFinance.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <div className="ambient" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>
      <main className="section blog-page">
        <header className="blog-page-heading reveal">
          <h1>Blog</h1>
          <p className="blog-intro">
            Updates, explainers and announcements from NoctFinance.
          </p>
        </header>
        <BlogCards posts={getBlogPosts()} className="reveal" />
      </main>
      <SiteFooter />
      <Interactions />
      <GlassPointer />
    </>
  );
}

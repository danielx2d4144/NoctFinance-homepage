import Link from "next/link";
import { BlogCards } from "./blog-cards";
import { getFeaturedBlogPosts } from "./blog-content";

export function BlogSection() {
  return (
    <section className="section blog-home" id="blog">
      <h2 className="reveal">Latest from NoctFinance.</h2>
      <BlogCards posts={getFeaturedBlogPosts()} className="reveal" />
      <div className="blog-more reveal">
        <Link className="btn btn-gradient" href="/blog">
          Read more
        </Link>
      </div>
    </section>
  );
}

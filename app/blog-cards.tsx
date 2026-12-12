import Link from "next/link";
import type { BlogPost } from "./blog-content";

export function BlogCards({
  posts,
  className = "",
}: {
  posts: BlogPost[];
  className?: string;
}) {
  return (
    <div className={`blog-grid ${className}`.trim()}>
      {posts.map((post) => (
        <Link
          className="card glass glass-react blog-card"
          href={`/blog/${post.slug}`}
          key={post.slug}
        >
          {post.coverImage && (
            <img className="blog-cover" src={post.coverImage} alt={post.title} />
          )}
          <div className="blog-card-content">
            <span className="blog-tag">{post.tag}</span>
            <h3>{post.title}</h3>
            <p className="blog-excerpt">{post.excerpt}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

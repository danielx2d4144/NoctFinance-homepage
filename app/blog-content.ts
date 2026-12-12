import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type BlogPost = {
  title: string;
  slug: string;
  tag: string;
  excerpt: string;
  order: number;
  featured: boolean;
  coverImage?: string;
  body: string;
};

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");

function parsePost(fileName: string): BlogPost {
  const filePath = path.join(BLOG_DIRECTORY, fileName);
  const source = readFileSync(filePath, "utf8");
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`Missing frontmatter in ${fileName}`);

  const fields = new Map<string, string>();
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator < 1) throw new Error(`Invalid frontmatter in ${fileName}: ${line}`);
    fields.set(line.slice(0, separator).trim(), line.slice(separator + 1).trim());
  }

  const requiredString = (key: string) => {
    const value = fields.get(key);
    if (!value) throw new Error(`Missing ${key} in ${fileName}`);
    return value.startsWith('"') ? (JSON.parse(value) as string) : value;
  };
  const rawOrder = fields.get("order");
  const order = rawOrder === undefined ? Number.MAX_SAFE_INTEGER : Number(rawOrder);
  if (!Number.isInteger(order) || order < 1) {
    throw new Error(`Invalid order in ${fileName}`);
  }

  const slug = requiredString("slug");
  if (!/^[a-z0-9-]+$/.test(slug) || fileName !== `${slug}.md`) {
    throw new Error(`Invalid slug in ${fileName}`);
  }
  const tag = requiredString("tag");
  if (!/^[A-Z]+$/.test(tag)) throw new Error(`Invalid tag in ${fileName}`);
  const featuredValue = fields.get("featured");
  if (featuredValue !== undefined && featuredValue !== "true" && featuredValue !== "false") {
    throw new Error(`Invalid featured value in ${fileName}`);
  }

  const coverImage = fields.get("coverImage");
  if (coverImage && (!coverImage.startsWith("/blog/") || coverImage.includes(".."))) {
    throw new Error(`Cover images must use a local /blog/ path in ${fileName}`);
  }

  const body = match[2].trim();
  if (!body) throw new Error(`Missing article body in ${fileName}`);

  return {
    title: requiredString("title"),
    slug,
    tag,
    excerpt: requiredString("excerpt"),
    order,
    featured: featuredValue === "true",
    coverImage,
    body,
  };
}

export function getBlogPosts(): BlogPost[] {
  return readdirSync(BLOG_DIRECTORY)
    .filter((fileName) => fileName.endsWith(".md"))
    .map(parsePost)
    .sort((a, b) => a.order - b.order);
}

export function getFeaturedBlogPosts(): BlogPost[] {
  return getBlogPosts()
    .filter((post) => post.featured)
    .slice(0, 3);
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((post) => post.slug === slug);
}

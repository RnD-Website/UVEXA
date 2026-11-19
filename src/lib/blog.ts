import { posts } from "./site";

export const formatDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/* Reading time from the word count, at 200 words a minute. */
export const readTime = (post: (typeof posts)[number]) => {
  const words = [post.excerpt, ...post.body].join(" ").split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
};

/* Each post gets one of the four line drawings as its cover. */
export const coverIndex = (slug: string) => [1, 0, 3, 2][Math.max(0, posts.findIndex((p) => p.slug === slug)) % 4];

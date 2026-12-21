import type { CollectionEntry } from "astro:content";

export function getSeriesPosts(posts: CollectionEntry<"posts">[], series: string) {
  return posts
    .filter(post => post.data.series === series)
    .sort((a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity));
}

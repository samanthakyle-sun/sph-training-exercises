"use client";

import PostFilters from "@/components/PostFilters";
import PostCard from "@/components/PostCard";
import { usePostFilters } from "@/hooks/usePostFilters";

export default function PostFiltersClient({ posts }) {
  const { query, setQuery, tag, setTag, tags, filtered } = usePostFilters(posts);

  return (
    <>
      <PostFilters
        query={query}
        setQuery={setQuery}
        tag={tag}
        setTag={setTag}
        tags={tags}
      />

      <section className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </section>
    </>
  );
}

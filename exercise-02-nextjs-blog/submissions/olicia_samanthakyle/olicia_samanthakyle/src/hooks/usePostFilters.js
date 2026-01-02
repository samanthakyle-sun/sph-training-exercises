"use client";

import { useMemo, useState } from "react";
import { filterPosts, getUniqueTags } from "@/utils/postFilter";

export function usePostFilters(posts) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("all");

  const tags = useMemo(() => getUniqueTags(posts), [posts]);
  const filtered = useMemo(() => filterPosts(posts, query, tag), [posts, query, tag]);

  return { query, setQuery, tag, setTag, tags, filtered };
}

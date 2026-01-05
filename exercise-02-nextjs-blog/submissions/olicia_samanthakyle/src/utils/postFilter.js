export function filterPosts(posts, query, selectedTag) {
  const q = query.trim().toLowerCase();

  return posts.filter((p) => {
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q);

    const matchesTag = selectedTag === "all" || (p.tags || []).includes(selectedTag);

    return matchesQuery && matchesTag;
  });
}

export function getUniqueTags(posts) {
  const set = new Set();
  posts.forEach((p) => (p.tags || []).forEach((t) => set.add(t)));
  return ["all", ...Array.from(set)];
}

import { getAllPostsMeta } from "@/lib/posts";
import PostFiltersClient from "./postFiltersClient";

export default function HomePage() {
  const posts = getAllPostsMeta();

  return (
    <main className="mx-auto max-w-6xl px-6 pb-20">
      <PostFiltersClient posts={posts} />
    </main>
  );
}

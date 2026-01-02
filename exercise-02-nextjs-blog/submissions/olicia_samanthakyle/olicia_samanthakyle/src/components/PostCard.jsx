import Link from "next/link";
import Image from "next/image";

export default function PostCard({ post }) {
  if (!post?.slug) return null;

  return (
    <Link href={`/posts/${post.slug}`} className="block overflow-hidden bg-blue-100">
      <div className="relative h-56 w-full bg-neutral-300">
        <Image src={post.image} alt={post.title} fill className="object-cover" />
      </div>

      <div className="px-6 py-5">
        <h3 className="text-center text-lg font-bold tracking-wide">{post.title}</h3>
        <div className="mx-auto my-3 h-px w-full bg-neutral-700/30" />
        <p className="text-base font-semibold">{post.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(post.tags || []).slice(0, 3).map((t) => (
            <span key={t} className="rounded-full border border-neutral-600 px-2 py-1 text-xs">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

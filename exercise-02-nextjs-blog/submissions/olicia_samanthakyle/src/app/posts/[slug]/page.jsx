import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllPostsMeta, getPostBySlug } from "@/lib/posts";

export function generateStaticParams() {
  const posts = getAllPostsMeta();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  try {
    const { slug } = await params;
    if (!slug) return {};

    const post = await getPostBySlug(slug);
    return {
      title: `${post.title} | The Casual Archive`,
      description: post.description,
    };
  } catch {
    return {
      title: "The Casual Archive",
      description: "Simple blog archive",
    };
  }
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PostDetailPage({ params }) {
  const { slug } = await params;
  if (!slug) notFound();

  let post;
  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-6 pb-20">
      <div className="mt-8 bg-blue-50 text-neutral-900">
        <div className="grid min-h-[520px] grid-cols-1 md:grid-cols-2">
          <div className="relative min-h-[360px] bg-neutral-300 md:min-h-[520px]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="px-8 py-10">
            <h1 className="text-2xl font-extrabold tracking-wide">
              {post.title}
            </h1>

            {post.date ? (
              <p className="mt-2 text-sm font-medium text-neutral-700">
                {formatDate(post.date)}
              </p>
            ) : null}

            <div className="my-4 h-px w-full bg-neutral-700/40" />

            <p className="text-lg font-semibold">{post.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {(post.tags || []).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-neutral-600 px-3 py-1 text-xs"
                >
                  {t}
                </span>
              ))}
            </div>

            <article
              className="md-content mt-8"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

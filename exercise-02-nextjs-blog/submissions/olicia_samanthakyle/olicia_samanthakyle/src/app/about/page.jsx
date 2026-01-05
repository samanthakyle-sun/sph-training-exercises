import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 pb-20">
      <div className="mt-8 grid gap-10 bg-blue-100 p-10 lg:grid-cols-2">
        <div className="relative min-h-[520px] w-full bg-neutral-300">
          <Image
            src="/images/posts/mara.jpeg"
            alt="Author"
            fill
            className="object-cover"
            priority
          />
        </div>

            <div className="flex flex-col justify-start pt-10">
            <h2 className="text-center text-xl font-bold">Mara Alonzo</h2>
                <p className="mt-6 text-center text-lg font-semibold">
                Mara is a journal keeper and casual writer who collects small stories from everyday life.
                </p>

                <div className="mt-8 space-y-4 text-base leading-7">
                <p>
                    She created <span className="font-semibold">The Casual Archive</span> as a simple space to
                    compile short notes, personal reflections, and light lifestyle posts.
                </p>
                <p>
                    When she is not writing, she enjoys running, organizing playlists, and taking slow walks with
                    coffee in hand.
                </p>
                </div>
            </div>
        </div>
    </main>
  );
}

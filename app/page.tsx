import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/post-card";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <div>
      <section className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Welcome to my-blog
        </h1>
        <p className="mt-2 text-lg text-zinc-500 dark:text-zinc-400">
          Thoughts, stories and ideas.
        </p>
      </section>

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
          <p className="text-lg">No posts yet.</p>
          <p className="mt-1 text-sm">Create your first post in content/posts/</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

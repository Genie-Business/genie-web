import Link from "next/link";
import { Plus } from "lucide-react";
import { getBlogPosts } from "@/lib/server/store";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Blog — Admin" };

export default async function AdminBlogPage() {
  const posts = await getBlogPosts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-heading">Blog</h1>
          <p className="mt-1 text-[14.5px] text-slate">{posts.length} published posts.</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="flex items-center gap-1.5 rounded-full bg-teal-400 px-5 py-2.5 text-[14px] font-semibold text-ink"
        >
          <Plus className="size-4" /> New post
        </Link>
      </div>

      <div className="mt-8 divide-y divide-slate-heading/8 rounded-xl2 border border-slate-heading/8 bg-white shadow-card">
        {posts.map((post) => (
          <Link key={post.slug} href={`/admin/blog/${post.slug}`} className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-paper">
            <div className="min-w-0">
              <p className="truncate text-[14.5px] font-semibold text-slate-heading">{post.title}</p>
              <p className="mt-0.5 text-[12.5px] text-slate-heading/50">
                {post.category} &middot; {formatDate(post.date)} &middot; {post.readingMinutes} min read
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-slate-heading/15 px-3 py-1 text-[12px] font-semibold text-slate-heading/60">
              Edit
            </span>
          </Link>
        ))}
        {posts.length === 0 && <p className="px-6 py-8 text-center text-[14px] text-slate">No posts yet.</p>}
      </div>
    </div>
  );
}

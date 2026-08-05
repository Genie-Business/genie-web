import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBlogPost } from "@/lib/server/store";
import { BlogPostForm } from "@/components/admin/BlogPostForm";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function AdminEditBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  return (
    <div>
      <Link href="/admin/blog" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-teal-600">
        <ArrowLeft className="size-3.5" /> All posts
      </Link>
      <h1 className="mt-3 font-display text-2xl font-bold text-slate-heading">Edit post</h1>
      <p className="mt-1 text-[14.5px] text-slate">Changes go live on /blog/{post.slug} immediately after saving.</p>
      <div className="mt-8">
        <BlogPostForm mode="edit" initial={post} />
      </div>
    </div>
  );
}

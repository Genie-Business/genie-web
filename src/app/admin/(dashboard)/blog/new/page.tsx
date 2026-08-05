import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BlogPostForm } from "@/components/admin/BlogPostForm";

export const metadata = { title: "New Post — Admin" };

export default function AdminNewBlogPostPage() {
  return (
    <div>
      <Link href="/admin/blog" className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-teal-600">
        <ArrowLeft className="size-3.5" /> All posts
      </Link>
      <h1 className="mt-3 font-display text-2xl font-bold text-slate-heading">New blog post</h1>
      <div className="mt-8">
        <BlogPostForm mode="create" />
      </div>
    </div>
  );
}

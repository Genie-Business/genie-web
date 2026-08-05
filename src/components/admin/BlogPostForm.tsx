"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Save, Loader2, Trash2, Plus, X } from "lucide-react";
import type { BlogPost } from "@/types";
import { slugify } from "@/lib/utils";
import { createBlogPostAction, updateBlogPostAction, deleteBlogPostAction } from "@/lib/server/actions";
import { Field, TextInput, TextArea } from "@/components/admin/AdminFormPrimitives";

const EMPTY: BlogPost = {
  slug: "",
  title: "",
  excerpt: "",
  category: "Facilities",
  author: "GenieApps Editorial",
  authorRole: "Product & Insights",
  date: new Date().toISOString().slice(0, 10),
  readingMinutes: 5,
  content: [""],
};

export function BlogPostForm({ initial, mode }: { initial?: BlogPost; mode: "create" | "edit" }) {
  const [data, setData] = useState<BlogPost>(initial ?? EMPTY);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function set<K extends keyof BlogPost>(key: K, value: BlogPost[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave() {
    setError(null);
    startTransition(async () => {
      try {
        const payload = { ...data, slug: data.slug || slugify(data.title) };
        if (mode === "create") {
          await createBlogPostAction(payload);
          router.push(`/admin/blog/${payload.slug}`);
        } else {
          await updateBlogPostAction(initial!.slug, payload);
          router.refresh();
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong.");
      }
    });
  }

  function handleDelete() {
    if (!initial) return;
    if (!confirm(`Delete "${initial.title}"? This can't be undone.`)) return;
    startTransition(async () => {
      await deleteBlogPostAction(initial.slug);
      router.push("/admin/blog");
    });
  }

  return (
    <div className="space-y-6 pb-24">
      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Title">
              <TextInput value={data.title} onChange={(e) => set("title", e.target.value)} />
            </Field>
          </div>
          <Field label="Slug" hint="Used in the URL: /blog/your-slug">
            <TextInput
              value={data.slug}
              onChange={(e) => set("slug", slugify(e.target.value))}
              placeholder={data.title ? slugify(data.title) : "auto-generated from title"}
              disabled={mode === "edit"}
            />
          </Field>
          <Field label="Category">
            <TextInput value={data.category} onChange={(e) => set("category", e.target.value)} />
          </Field>
          <Field label="Author">
            <TextInput value={data.author} onChange={(e) => set("author", e.target.value)} />
          </Field>
          <Field label="Author role">
            <TextInput value={data.authorRole} onChange={(e) => set("authorRole", e.target.value)} />
          </Field>
          <Field label="Date">
            <TextInput type="date" value={data.date} onChange={(e) => set("date", e.target.value)} />
          </Field>
          <Field label="Reading time (minutes)">
            <TextInput
              type="number"
              min={1}
              value={data.readingMinutes}
              onChange={(e) => set("readingMinutes", Number(e.target.value))}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Excerpt">
              <TextArea rows={2} value={data.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
            </Field>
          </div>
        </div>
      </section>

      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">Body</h2>
        <p className="mt-1 text-[13px] text-slate-heading/50">Each box is one paragraph.</p>
        <div className="mt-4 space-y-3">
          {data.content.map((paragraph, index) => (
            <div key={index} className="flex items-start gap-2">
              <TextArea
                rows={3}
                value={paragraph}
                onChange={(e) => {
                  const next = [...data.content];
                  next[index] = e.target.value;
                  set("content", next);
                }}
              />
              <button
                type="button"
                onClick={() => set("content", data.content.filter((_, i) => i !== index))}
                className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full text-slate-heading/30 hover:bg-red-50 hover:text-red-600"
                aria-label="Remove paragraph"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => set("content", [...data.content, ""])}
            className="flex items-center gap-1.5 rounded-full border border-dashed border-slate-heading/25 px-4 py-2 text-[13px] font-semibold text-slate-heading/60 hover:border-teal-400 hover:text-teal-600"
          >
            <Plus className="size-3.5" /> Add paragraph
          </button>
        </div>
      </section>

      {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-[13.5px] text-red-700">{error}</p>}

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-heading/10 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-8 py-4">
          {mode === "edit" ? (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isPending}
              className="flex items-center gap-1.5 text-[13.5px] font-semibold text-red-600 hover:text-red-700"
            >
              <Trash2 className="size-4" /> Delete post
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={isPending || !data.title}
            className="flex items-center gap-2 rounded-full bg-teal-400 px-6 py-2.5 text-[14px] font-semibold text-ink transition-transform hover:scale-[1.01] disabled:opacity-60"
          >
            {isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            {mode === "create" ? "Publish post" : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

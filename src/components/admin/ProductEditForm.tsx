"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Save, Loader2, CheckCircle2 } from "lucide-react";
import type { ProductPageContent } from "@/types";
import { updateProductAction } from "@/lib/server/actions";
import { Field, TextInput, TextArea, RepeatingList } from "@/components/admin/AdminFormPrimitives";

export function ProductEditForm({ initial }: { initial: ProductPageContent }) {
  const [data, setData] = useState<ProductPageContent>(initial);
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  function set<K extends keyof ProductPageContent>(key: K, value: ProductPageContent[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  function handleSave() {
    startTransition(async () => {
      await updateProductAction(data.slug, data);
      setSaved(true);
      router.refresh();
    });
  }

  return (
    <div className="space-y-8 pb-24">
      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">Overview</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Name">
            <TextInput value={data.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field label="Eyebrow label">
            <TextInput value={data.eyebrow} onChange={(e) => set("eyebrow", e.target.value)} />
          </Field>
          <Field label="Accent colour">
            <select
              value={data.accent}
              onChange={(e) => set("accent", e.target.value as ProductPageContent["accent"])}
              className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-3.5 py-2.5 text-[14px] text-slate-heading focus:border-teal-400 focus:bg-white focus:outline-none"
            >
              <option value="teal">Teal</option>
              <option value="gold">Gold</option>
            </select>
          </Field>
        </div>
        <div className="mt-5">
          <Field label="Tagline (hero H1)">
            <TextArea rows={2} value={data.tagline} onChange={(e) => set("tagline", e.target.value)} />
          </Field>
        </div>
        <div className="mt-5">
          <Field label="Value proposition">
            <TextArea rows={4} value={data.valueProposition} onChange={(e) => set("valueProposition", e.target.value)} />
          </Field>
        </div>
      </section>

      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">Hero stats</h2>
        <div className="mt-4">
          <RepeatingList
            items={data.heroStats}
            onChange={(v) => set("heroStats", v)}
            newItem={() => ({ label: "New stat", value: "0" })}
            addLabel="Add stat"
            renderItem={(item, update) => (
              <div className="grid grid-cols-2 gap-3">
                <TextInput value={item.value} onChange={(e) => update({ ...item, value: e.target.value })} placeholder="Value (e.g. 63%)" />
                <TextInput value={item.label} onChange={(e) => update({ ...item, label: e.target.value })} placeholder="Label" />
              </div>
            )}
          />
        </div>
      </section>

      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">Features</h2>
        <div className="mt-4">
          <RepeatingList
            items={data.features}
            onChange={(v) => set("features", v)}
            newItem={() => ({ title: "New feature", description: "" })}
            addLabel="Add feature"
            renderItem={(item, update) => (
              <div className="space-y-2">
                <TextInput value={item.title} onChange={(e) => update({ ...item, title: e.target.value })} placeholder="Title" />
                <TextArea rows={2} value={item.description} onChange={(e) => update({ ...item, description: e.target.value })} placeholder="Description" />
              </div>
            )}
          />
        </div>
      </section>

      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">How it works (architecture / process)</h2>
        <div className="mt-4">
          <RepeatingList
            items={data.architecture}
            onChange={(v) => set("architecture", v)}
            newItem={() => ({ title: "New step", description: "" })}
            addLabel="Add step"
            renderItem={(item, update) => (
              <div className="space-y-2">
                <TextInput value={item.title} onChange={(e) => update({ ...item, title: e.target.value })} placeholder="Step title" />
                <TextArea rows={2} value={item.description} onChange={(e) => update({ ...item, description: e.target.value })} placeholder="Description" />
              </div>
            )}
          />
        </div>
      </section>

      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">Benefits</h2>
        <div className="mt-4">
          <RepeatingList
            items={data.benefits}
            onChange={(v) => set("benefits", v)}
            newItem={() => "New benefit"}
            addLabel="Add benefit"
            renderItem={(item, update) => (
              <TextInput value={item} onChange={(e) => update(e.target.value)} placeholder="Benefit" />
            )}
          />
        </div>
      </section>

      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">Industries served</h2>
        <div className="mt-4">
          <RepeatingList
            items={data.industries}
            onChange={(v) => set("industries", v)}
            newItem={() => "New industry"}
            addLabel="Add industry"
            renderItem={(item, update) => (
              <TextInput value={item} onChange={(e) => update(e.target.value)} placeholder="Industry" />
            )}
          />
        </div>
      </section>

      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">FAQs</h2>
        <div className="mt-4">
          <RepeatingList
            items={data.faqs}
            onChange={(v) => set("faqs", v)}
            newItem={() => ({ question: "New question", answer: "" })}
            addLabel="Add FAQ"
            renderItem={(item, update) => (
              <div className="space-y-2">
                <TextInput value={item.question} onChange={(e) => update({ ...item, question: e.target.value })} placeholder="Question" />
                <TextArea rows={2} value={item.answer} onChange={(e) => update({ ...item, answer: e.target.value })} placeholder="Answer" />
              </div>
            )}
          />
        </div>
      </section>

      <section className="rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
        <h2 className="font-display text-[15px] font-bold text-slate-heading">Testimonial</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Quote">
              <TextArea rows={3} value={data.testimonial.quote} onChange={(e) => set("testimonial", { ...data.testimonial, quote: e.target.value })} />
            </Field>
          </div>
          <Field label="Name">
            <TextInput value={data.testimonial.name} onChange={(e) => set("testimonial", { ...data.testimonial, name: e.target.value })} />
          </Field>
          <Field label="Role">
            <TextInput value={data.testimonial.role} onChange={(e) => set("testimonial", { ...data.testimonial, role: e.target.value })} />
          </Field>
          <Field label="Company">
            <TextInput value={data.testimonial.company} onChange={(e) => set("testimonial", { ...data.testimonial, company: e.target.value })} />
          </Field>
        </div>
      </section>

      {/* Sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-heading/10 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-8 py-4">
          <p className="text-[13px] text-slate-heading/50">
            Editing <span className="font-semibold text-slate-heading">{data.name}</span>
          </p>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="flex items-center gap-1.5 text-[13px] font-medium text-teal-600">
                <CheckCircle2 className="size-4" /> Saved
              </span>
            )}
            <button
              type="button"
              onClick={handleSave}
              disabled={isPending}
              className="flex items-center gap-2 rounded-full bg-teal-400 px-6 py-2.5 text-[14px] font-semibold text-ink transition-transform hover:scale-[1.01] disabled:opacity-60"
            >
              {isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

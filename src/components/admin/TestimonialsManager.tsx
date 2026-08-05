"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Loader2, Star } from "lucide-react";
import type { TestimonialRecord } from "@/lib/server/store";
import {
  createTestimonialAction,
  updateTestimonialAction,
  deleteTestimonialAction,
} from "@/lib/server/actions";
import { Field, TextInput, TextArea } from "@/components/admin/AdminFormPrimitives";

type Draft = Omit<TestimonialRecord, "id">;

const EMPTY: Draft = { quote: "", name: "", role: "", company: "", isFeatured: true };

function TestimonialFields({
  draft,
  onChange,
}: {
  draft: Draft;
  onChange: (next: Draft) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field label="Quote">
          <TextArea rows={3} value={draft.quote} onChange={(e) => onChange({ ...draft, quote: e.target.value })} />
        </Field>
      </div>
      <Field label="Name">
        <TextInput value={draft.name} onChange={(e) => onChange({ ...draft, name: e.target.value })} />
      </Field>
      <Field label="Role">
        <TextInput value={draft.role} onChange={(e) => onChange({ ...draft, role: e.target.value })} />
      </Field>
      <Field label="Company">
        <TextInput value={draft.company} onChange={(e) => onChange({ ...draft, company: e.target.value })} />
      </Field>
      <label className="mt-6 flex items-center gap-2 text-[13.5px] font-medium text-slate-heading">
        <input
          type="checkbox"
          checked={draft.isFeatured}
          onChange={(e) => onChange({ ...draft, isFeatured: e.target.checked })}
          className="size-4 rounded border-slate-heading/30 text-teal-500 focus:ring-teal-400"
        />
        Featured on homepage
      </label>
    </div>
  );
}

export function TestimonialsManager({ initial }: { initial: TestimonialRecord[] }) {
  const [items, setItems] = useState(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Draft | null>(null);
  const [newDraft, setNewDraft] = useState<Draft | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function startEdit(item: TestimonialRecord) {
    setEditingId(item.id);
    setEditDraft({ quote: item.quote, name: item.name, role: item.role, company: item.company, isFeatured: item.isFeatured });
  }

  function saveEdit(id: string) {
    if (!editDraft) return;
    startTransition(async () => {
      await updateTestimonialAction(id, editDraft);
      setItems((prev) => prev.map((t) => (t.id === id ? { ...editDraft, id } : t)));
      setEditingId(null);
      router.refresh();
    });
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    startTransition(async () => {
      await deleteTestimonialAction(id);
      setItems((prev) => prev.filter((t) => t.id !== id));
      router.refresh();
    });
  }

  function saveNew() {
    if (!newDraft) return;
    startTransition(async () => {
      await createTestimonialAction(newDraft);
      router.refresh();
      setNewDraft(null);
      // Optimistically show it with a temp id until refresh replaces the list
      setItems((prev) => [{ ...newDraft, id: `temp_${Date.now()}` }, ...prev]);
    });
  }

  return (
    <div className="space-y-4">
      {newDraft ? (
        <div className="rounded-xl2 border border-teal-300 bg-teal-50/40 p-6">
          <TestimonialFields draft={newDraft} onChange={setNewDraft} />
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={saveNew}
              disabled={isPending || !newDraft.quote || !newDraft.name}
              className="flex items-center gap-2 rounded-full bg-teal-400 px-5 py-2 text-[13.5px] font-semibold text-ink disabled:opacity-60"
            >
              {isPending && <Loader2 className="size-3.5 animate-spin" />}
              Add testimonial
            </button>
            <button
              type="button"
              onClick={() => setNewDraft(null)}
              className="rounded-full px-5 py-2 text-[13.5px] font-semibold text-slate-heading/60"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setNewDraft(EMPTY)}
          className="flex items-center gap-1.5 rounded-full border border-dashed border-slate-heading/25 px-4 py-2 text-[13px] font-semibold text-slate-heading/60 hover:border-teal-400 hover:text-teal-600"
        >
          <Plus className="size-3.5" /> Add testimonial
        </button>
      )}

      <div className="divide-y divide-slate-heading/8 rounded-xl2 border border-slate-heading/8 bg-white shadow-card">
        {items.map((item) => (
          <div key={item.id} className="p-6">
            {editingId === item.id && editDraft ? (
              <div>
                <TestimonialFields draft={editDraft} onChange={setEditDraft} />
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => saveEdit(item.id)}
                    disabled={isPending}
                    className="flex items-center gap-2 rounded-full bg-teal-400 px-5 py-2 text-[13.5px] font-semibold text-ink disabled:opacity-60"
                  >
                    {isPending && <Loader2 className="size-3.5 animate-spin" />}
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="rounded-full px-5 py-2 text-[13.5px] font-semibold text-slate-heading/60"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <button type="button" onClick={() => startEdit(item)} className="min-w-0 flex-1 text-left">
                  <p className="line-clamp-2 text-[14.5px] italic text-slate-heading/85">&ldquo;{item.quote}&rdquo;</p>
                  <p className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-slate-heading">
                    {item.isFeatured && <Star className="size-3 fill-gold text-gold" />}
                    {item.name} &middot; {item.role}, {item.company}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete testimonial"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-slate-heading/30 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

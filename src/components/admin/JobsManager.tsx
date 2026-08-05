"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Loader2 } from "lucide-react";
import type { JobRecord } from "@/lib/server/store";
import { createJobAction, updateJobAction, deleteJobAction } from "@/lib/server/actions";
import { Field, TextInput, TextArea } from "@/components/admin/AdminFormPrimitives";
import { cn } from "@/lib/utils";

type Draft = Omit<JobRecord, "id">;

const EMPTY: Draft = {
  title: "",
  department: "Engineering",
  location: "Lagos, Nigeria",
  type: "Full-time",
  summary: "",
  status: "OPEN",
};

function JobFields({ draft, onChange }: { draft: Draft; onChange: (next: Draft) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Title">
        <TextInput value={draft.title} onChange={(e) => onChange({ ...draft, title: e.target.value })} />
      </Field>
      <Field label="Department">
        <TextInput value={draft.department} onChange={(e) => onChange({ ...draft, department: e.target.value })} />
      </Field>
      <Field label="Location">
        <TextInput value={draft.location} onChange={(e) => onChange({ ...draft, location: e.target.value })} />
      </Field>
      <Field label="Type">
        <select
          value={draft.type}
          onChange={(e) => onChange({ ...draft, type: e.target.value as Draft["type"] })}
          className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-3.5 py-2.5 text-[14px] text-slate-heading focus:border-teal-400 focus:bg-white focus:outline-none"
        >
          <option>Full-time</option>
          <option>Contract</option>
          <option>Internship</option>
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field label="Summary">
          <TextArea rows={2} value={draft.summary} onChange={(e) => onChange({ ...draft, summary: e.target.value })} />
        </Field>
      </div>
      <Field label="Status">
        <select
          value={draft.status}
          onChange={(e) => onChange({ ...draft, status: e.target.value as Draft["status"] })}
          className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-3.5 py-2.5 text-[14px] text-slate-heading focus:border-teal-400 focus:bg-white focus:outline-none"
        >
          <option value="OPEN">Open</option>
          <option value="CLOSED">Closed</option>
        </select>
      </Field>
    </div>
  );
}

export function JobsManager({ initial }: { initial: JobRecord[] }) {
  const [items, setItems] = useState(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Draft | null>(null);
  const [newDraft, setNewDraft] = useState<Draft | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function startEdit(job: JobRecord) {
    setEditingId(job.id);
    const { id, ...rest } = job;
    void id;
    setEditDraft(rest);
  }

  function saveEdit(id: string) {
    if (!editDraft) return;
    startTransition(async () => {
      await updateJobAction(id, editDraft);
      setItems((prev) => prev.map((j) => (j.id === id ? { ...editDraft, id } : j)));
      setEditingId(null);
      router.refresh();
    });
  }

  function handleDelete(id: string) {
    if (!confirm("Remove this role?")) return;
    startTransition(async () => {
      await deleteJobAction(id);
      setItems((prev) => prev.filter((j) => j.id !== id));
      router.refresh();
    });
  }

  function saveNew() {
    if (!newDraft) return;
    startTransition(async () => {
      await createJobAction(newDraft);
      router.refresh();
      setNewDraft(null);
      setItems((prev) => [{ ...newDraft, id: `temp_${Date.now()}` }, ...prev]);
    });
  }

  return (
    <div className="space-y-4">
      {newDraft ? (
        <div className="rounded-xl2 border border-teal-300 bg-teal-50/40 p-6">
          <JobFields draft={newDraft} onChange={setNewDraft} />
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={saveNew}
              disabled={isPending || !newDraft.title}
              className="flex items-center gap-2 rounded-full bg-teal-400 px-5 py-2 text-[13.5px] font-semibold text-ink disabled:opacity-60"
            >
              {isPending && <Loader2 className="size-3.5 animate-spin" />}
              Post role
            </button>
            <button type="button" onClick={() => setNewDraft(null)} className="rounded-full px-5 py-2 text-[13.5px] font-semibold text-slate-heading/60">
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
          <Plus className="size-3.5" /> Post a role
        </button>
      )}

      <div className="divide-y divide-slate-heading/8 rounded-xl2 border border-slate-heading/8 bg-white shadow-card">
        {items.map((job) => (
          <div key={job.id} className="p-6">
            {editingId === job.id && editDraft ? (
              <div>
                <JobFields draft={editDraft} onChange={setEditDraft} />
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => saveEdit(job.id)}
                    disabled={isPending}
                    className="flex items-center gap-2 rounded-full bg-teal-400 px-5 py-2 text-[13.5px] font-semibold text-ink disabled:opacity-60"
                  >
                    {isPending && <Loader2 className="size-3.5 animate-spin" />}
                    Save
                  </button>
                  <button type="button" onClick={() => setEditingId(null)} className="rounded-full px-5 py-2 text-[13.5px] font-semibold text-slate-heading/60">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <button type="button" onClick={() => startEdit(job)} className="min-w-0 flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <p className="text-[14.5px] font-semibold text-slate-heading">{job.title}</p>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px] font-bold uppercase",
                        job.status === "OPEN" ? "bg-teal-50 text-teal-600" : "bg-slate-heading/8 text-slate-heading/50"
                      )}
                    >
                      {job.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-slate">
                    {job.department} &middot; {job.location} &middot; {job.type}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(job.id)}
                  aria-label="Delete role"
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

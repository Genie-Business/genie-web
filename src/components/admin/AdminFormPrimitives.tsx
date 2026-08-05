"use client";

import type { ReactNode, InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { Plus, Trash2 } from "lucide-react";

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label className="text-[13px] font-semibold text-slate-heading">{label}</label>
      {children}
      {hint && <p className="mt-1 text-[12px] text-slate-heading/45">{hint}</p>}
    </div>
  );
}

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-3.5 py-2.5 text-[14px] text-slate-heading focus:border-teal-400 focus:bg-white focus:outline-none";

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={inputClass} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={inputClass} />;
}

/** Generic add/remove list editor — used for feature grids, FAQs,
 *  benefits, industries, and career-listing bullet-style fields across
 *  every admin CRUD screen, so the interaction pattern is identical
 *  everywhere rather than reinvented per entity. */
export function RepeatingList<T>({
  items,
  onChange,
  renderItem,
  newItem,
  addLabel,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  renderItem: (item: T, update: (next: T) => void, index: number) => ReactNode;
  newItem: () => T;
  addLabel: string;
}) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-2 rounded-lg border border-slate-heading/10 bg-white p-3.5">
          <div className="flex-1">
            {renderItem(item, (next) => {
              const copy = [...items];
              copy[index] = next;
              onChange(copy);
            }, index)}
          </div>
          <button
            type="button"
            onClick={() => onChange(items.filter((_, i) => i !== index))}
            aria-label="Remove"
            className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full text-slate-heading/30 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, newItem()])}
        className="flex items-center gap-1.5 rounded-full border border-dashed border-slate-heading/25 px-4 py-2 text-[13px] font-semibold text-slate-heading/60 hover:border-teal-400 hover:text-teal-600"
      >
        <Plus className="size-3.5" /> {addLabel}
      </button>
    </div>
  );
}

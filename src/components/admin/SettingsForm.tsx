"use client";

import { useState, useTransition } from "react";
import { Save, Loader2, CheckCircle2 } from "lucide-react";
import { updateSettingsAction } from "@/lib/server/actions";
import { Field, TextInput } from "@/components/admin/AdminFormPrimitives";

const FIELDS: { key: string; label: string }[] = [
  { key: "site.email", label: "Contact email" },
  { key: "site.phone", label: "Phone number" },
  { key: "site.address", label: "Office address" },
  { key: "social.linkedin", label: "LinkedIn URL" },
  { key: "social.twitter", label: "X (Twitter) URL" },
  { key: "social.instagram", label: "Instagram URL" },
];

export function SettingsForm({ initial }: { initial: Record<string, string> }) {
  const [values, setValues] = useState(initial);
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    startTransition(async () => {
      await updateSettingsAction(values);
      setSaved(true);
    });
  }

  return (
    <div className="max-w-xl rounded-xl2 border border-slate-heading/8 bg-white p-6 shadow-card">
      <div className="space-y-4">
        {FIELDS.map((field) => (
          <Field key={field.key} label={field.label}>
            <TextInput
              value={values[field.key] ?? ""}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, [field.key]: e.target.value }));
                setSaved(false);
              }}
            />
          </Field>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={isPending}
          className="flex items-center gap-2 rounded-full bg-teal-400 px-6 py-2.5 text-[14px] font-semibold text-ink disabled:opacity-60"
        >
          {isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          Save settings
        </button>
        {saved && (
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-teal-600">
            <CheckCircle2 className="size-4" /> Saved
          </span>
        )}
      </div>
    </div>
  );
}

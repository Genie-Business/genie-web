"use client";

import { useState, useTransition } from "react";
import { Mail } from "lucide-react";
import type { ContactMessageRecord } from "@/lib/server/store";
import { updateContactMessageStatusAction } from "@/lib/server/actions";
import { cn, formatDate } from "@/lib/utils";

const STATUS_STYLES: Record<ContactMessageRecord["status"], string> = {
  NEW: "bg-teal-50 text-teal-600",
  IN_PROGRESS: "bg-gold/15 text-gold-deep",
  RESOLVED: "bg-slate-heading/8 text-slate-heading/50",
};

export function MessagesManager({ initial }: { initial: ContactMessageRecord[] }) {
  const [messages, setMessages] = useState(initial);
  const [filter, setFilter] = useState<"ALL" | ContactMessageRecord["status"]>("ALL");
  const [isPending, startTransition] = useTransition();

  function updateStatus(id: string, status: ContactMessageRecord["status"]) {
    startTransition(async () => {
      await updateContactMessageStatusAction(id, status);
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    });
  }

  const filtered = filter === "ALL" ? messages : messages.filter((m) => m.status === filter);

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl2 border border-dashed border-slate-heading/15 bg-white py-16 text-center">
        <Mail className="size-8 text-slate-heading/25" />
        <p className="mt-3 text-[14.5px] text-slate">No messages yet.</p>
        <p className="mt-1 text-[13px] text-slate-heading/45">Submissions from /contact will appear here.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2">
        {(["ALL", "NEW", "IN_PROGRESS", "RESOLVED"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold",
              filter === s ? "bg-slate-heading text-white" : "bg-white text-slate-heading/60 border border-slate-heading/12"
            )}
          >
            {s === "ALL" ? "All" : s.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="mt-4 divide-y divide-slate-heading/8 rounded-xl2 border border-slate-heading/8 bg-white shadow-card">
        {filtered.map((message) => (
          <div key={message.id} className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-[14.5px] font-semibold text-slate-heading">{message.name}</p>
                  <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", STATUS_STYLES[message.status])}>
                    {message.status.replace("_", " ")}
                  </span>
                </div>
                <p className="text-[13px] text-slate">
                  {message.email}
                  {message.company ? ` · ${message.company}` : ""} · {message.service}
                </p>
              </div>
              <span className="text-[12px] text-slate-heading/40">{formatDate(message.createdAt)}</span>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-slate-heading/80">{message.message}</p>
            <div className="mt-4 flex gap-2">
              {(["NEW", "IN_PROGRESS", "RESOLVED"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={isPending || message.status === s}
                  onClick={() => updateStatus(message.id, s)}
                  className="rounded-full border border-slate-heading/15 px-3 py-1.5 text-[12px] font-semibold text-slate-heading/60 hover:border-teal-400 hover:text-teal-600 disabled:cursor-default disabled:opacity-40"
                >
                  Mark {s.replace("_", " ").toLowerCase()}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

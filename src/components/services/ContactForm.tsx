"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";

const SERVICE_OPTIONS = [
  "Facilit8",
  "AssetPro",
  "Genie",
  "Solar",
  "Consulting",
  "General enquiry",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrors({});
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          company: formData.get("company") || undefined,
          service: formData.get("service"),
          message: formData.get("message"),
        }),
      });

      if (response.status === 422) {
        const body = await response.json();
        setErrors(body.issues ?? {});
        setStatus("error");
        return;
      }
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-xl3 border border-slate-heading/8 bg-white p-12 text-center shadow-card">
        <CheckCircle2 className="size-12 text-teal-500" strokeWidth={1.5} />
        <h3 className="mt-4 font-display text-xl font-bold text-slate-heading">Message sent</h3>
        <p className="mt-2 max-w-sm text-[14.5px] text-slate">
          Thanks — someone from the right team will reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl3 border border-slate-heading/8 bg-white p-8 shadow-card md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-[13px] font-semibold text-slate-heading">
            Full name
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-4 py-2.5 text-[14.5px] text-slate-heading placeholder:text-slate-heading/35 focus:border-teal-400 focus:bg-white focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-[12.5px] text-red-600">{errors.name[0]}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-[13px] font-semibold text-slate-heading">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-4 py-2.5 text-[14.5px] text-slate-heading placeholder:text-slate-heading/35 focus:border-teal-400 focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-[12.5px] text-red-600">{errors.email[0]}</p>}
        </div>
        <div>
          <label htmlFor="company" className="text-[13px] font-semibold text-slate-heading">
            Company
          </label>
          <input
            id="company"
            name="company"
            className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-4 py-2.5 text-[14.5px] text-slate-heading placeholder:text-slate-heading/35 focus:border-teal-400 focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="service" className="text-[13px] font-semibold text-slate-heading">
            What&apos;s this about?
          </label>
          <select
            id="service"
            name="service"
            defaultValue="General enquiry"
            className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-4 py-2.5 text-[14.5px] text-slate-heading focus:border-teal-400 focus:bg-white focus:outline-none"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="text-[13px] font-semibold text-slate-heading">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us what you're trying to solve..."
          className="mt-1.5 w-full rounded-lg border border-slate-heading/15 bg-paper px-4 py-2.5 text-[14.5px] text-slate-heading placeholder:text-slate-heading/35 focus:border-teal-400 focus:bg-white focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-[12.5px] text-red-600">{errors.message[0]}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-teal-400 px-6 py-3.5 text-[15px] font-semibold text-ink transition-transform hover:scale-[1.01] disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" && <Loader2 className="size-4 animate-spin" />}
        Send message
      </button>
    </form>
  );
}

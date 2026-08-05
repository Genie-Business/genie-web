"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const PROPERTY_TYPES = ["Commercial", "Industrial", "Residential"] as const;

export function SolarEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [propertyType, setPropertyType] = useState<(typeof PROPERTY_TYPES)[number]>("Commercial");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          company: formData.get("company") || undefined,
          service: `Solar — ${propertyType}`,
          message: `Property type: ${propertyType}. Estimated monthly bill: ${formData.get("bill") || "not provided"}. ${formData.get("message") ?? ""}`,
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-xl3 bg-white p-10 text-center shadow-card">
        <CheckCircle2 className="size-12 text-teal-500" strokeWidth={1.5} />
        <h3 className="mt-4 font-display text-xl font-bold text-slate-heading">Enquiry received</h3>
        <p className="mt-2 max-w-sm text-[14.5px] text-slate">
          A solar design engineer will get back to you within one business day with next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl3 bg-white p-8 shadow-card md:p-10">
      <div className="grid gap-3 sm:grid-cols-3">
        {PROPERTY_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setPropertyType(type)}
            className={cn(
              "rounded-xl border px-4 py-3 text-[14px] font-semibold transition-colors",
              propertyType === type
                ? "border-gold bg-gold/10 text-gold-deep"
                : "border-slate-heading/12 text-slate hover:border-slate-heading/25"
            )}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="solar-name" className="text-[13px] font-semibold text-slate-heading">
            Full name
          </label>
          <input
            id="solar-name"
            name="name"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-heading/15 px-4 py-2.5 text-[14.5px] focus:border-teal-400 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="solar-email" className="text-[13px] font-semibold text-slate-heading">
            Email
          </label>
          <input
            id="solar-email"
            type="email"
            name="email"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-heading/15 px-4 py-2.5 text-[14.5px] focus:border-teal-400 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="solar-company" className="text-[13px] font-semibold text-slate-heading">
            Company / property name
          </label>
          <input
            id="solar-company"
            name="company"
            className="mt-1.5 w-full rounded-lg border border-slate-heading/15 px-4 py-2.5 text-[14.5px] focus:border-teal-400 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="solar-bill" className="text-[13px] font-semibold text-slate-heading">
            Estimated monthly power bill
          </label>
          <input
            id="solar-bill"
            name="bill"
            placeholder="e.g. ₦800,000"
            className="mt-1.5 w-full rounded-lg border border-slate-heading/15 px-4 py-2.5 text-[14.5px] focus:border-teal-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="solar-message" className="text-[13px] font-semibold text-slate-heading">
          Anything else worth knowing about the site?
        </label>
        <textarea
          id="solar-message"
          name="message"
          rows={3}
          className="mt-1.5 w-full rounded-lg border border-slate-heading/15 px-4 py-2.5 text-[14.5px] focus:border-teal-400 focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p className="mt-4 text-[13.5px] text-red-600">Something went wrong — please try again or email us directly.</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[15px] font-semibold text-ink transition-transform hover:scale-[1.01] disabled:opacity-60"
      >
        {status === "loading" && <Loader2 className="size-4 animate-spin" />}
        Request a site assessment
      </button>
    </form>
  );
}

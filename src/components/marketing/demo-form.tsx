"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const fields = [
  { id: "name", label: "Full name", type: "text", placeholder: "Alex Morgan" },
  { id: "email", label: "Work email", type: "email", placeholder: "alex@company.com" },
  { id: "company", label: "Company", type: "text", placeholder: "Northbeam Media" },
  { id: "team", label: "Team size", type: "text", placeholder: "12-25" }
];

export function DemoForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.id} className="block">
            <span className="mb-2 block text-sm font-medium text-white">{field.label}</span>
            <input
              type={field.type}
              placeholder={field.placeholder}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-[var(--text-tertiary)] focus:border-emerald-300/40 focus:outline-none"
            />
          </label>
        ))}
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium text-white">What are you solving for?</span>
          <textarea
            rows={5}
            placeholder="We need revenue attribution, approvals, and a better reporting workflow for our social team."
            className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-[var(--text-tertiary)] focus:border-emerald-300/40 focus:outline-none"
          />
        </label>
      </div>
      <button
        onClick={() => setSubmitted(true)}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
      >
        Request demo
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-4 text-sm text-[var(--text-tertiary)]">
        {submitted
          ? "Demo request captured. A revenue systems specialist will follow up within one business day."
          : "No pressure. We tailor demos to your reporting model, workflows, and current stack."}
      </p>
    </div>
  );
}

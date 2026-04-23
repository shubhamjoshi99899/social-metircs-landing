"use client";

import { useState } from "react";
import { PricingCard } from "@/components/marketing/marketing-cards";
import { pricingPlans } from "@/lib/site";

export function PricingToggle() {
  const [yearlyMode, setYearlyMode] = useState(true);

  return (
    <div>
      <div className="mb-8 inline-flex rounded-full border border-white/10 bg-white/4 p-1">
        {[
          { label: "Yearly", value: true },
          { label: "Monthly", value: false }
        ].map((option) => (
          <button
            key={option.label}
            onClick={() => setYearlyMode(option.value)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              yearlyMode === option.value
                ? "bg-white text-slate-950"
                : "text-[var(--text-secondary)]"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.name} yearlyMode={yearlyMode} {...plan} />
        ))}
      </div>
    </div>
  );
}

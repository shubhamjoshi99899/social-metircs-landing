import { createMetadata, pricingMatrix } from "@/lib/site";
import { PricingToggle } from "@/components/marketing/pricing-toggle";
import { SectionShell } from "@/components/marketing/section-shell";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Pricing | SocialMetrics",
  description:
    "See SocialMetrics pricing for Starter, Pro, and Enterprise plans. Compare plans for social analytics, scheduling, inbox, approvals, automation, AI workflows, and revenue attribution.",
  path: "/pricing"
});

export default function PricingPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Pricing
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Enterprise-grade capability at a price mid-market teams can justify.
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">
            The ROI is simple: fewer tools, less reporting overhead, faster approvals, and a
            clearer view of which social work creates revenue.
          </p>
        </div>
      </div>

      <SectionShell
        eyebrow="Plans"
        title="Choose the operating model that fits your team."
      >
        <PricingToggle />
      </SectionShell>

      <SectionShell
        eyebrow="Compare Plans"
        title="Feature matrix"
      >
        <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/4">
          <div className="grid grid-cols-4 border-b border-white/8 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
            <div>Capability</div>
            <div className="text-center">Starter</div>
            <div className="text-center">Pro</div>
            <div className="text-center">Enterprise</div>
          </div>
          {pricingMatrix.map((row) => (
            <div
              key={row[0]}
              className="grid grid-cols-4 border-b border-white/8 px-6 py-4 text-sm text-[var(--text-secondary)] last:border-b-0"
            >
              <div className="text-white">{row[0]}</div>
              <div className="text-center">{row[1]}</div>
              <div className="text-center text-emerald-300">{row[2]}</div>
              <div className="text-center">{row[3]}</div>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="FAQ"
        title="Common pricing questions"
      >
        <div className="grid gap-4">
          {[
            [
              "Is onboarding included?",
              "Yes. Every plan includes guided setup. Enterprise includes a dedicated rollout plan."
            ],
            [
              "Can we start small and upgrade later?",
              "Yes. Teams often begin with one workspace and expand once revenue reporting and approvals are in place."
            ],
            [
              "Do you support custom enterprise requirements?",
              "Yes. Enterprise plans can include procurement support, security reviews, custom reporting layers, and contractual SLAs."
            ]
          ].map(([question, answer]) => (
            <div key={question} className="rounded-[1.5rem] border border-white/10 bg-white/4 p-6">
              <h3 className="text-lg font-semibold text-white">{question}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{answer}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <section className="mx-auto mb-20 max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(56,189,248,0.14),rgba(139,92,246,0.12))] p-8 sm:p-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-4xl font-semibold text-white">Need enterprise pricing or migration guidance?</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-secondary)]">
              We can map your current stack, required governance, and reporting model into a rollout plan that gets value quickly without a messy transition.
            </p>
          </div>
          <Button href="/contact">Contact Sales</Button>
        </div>
      </section>
    </div>
  );
}

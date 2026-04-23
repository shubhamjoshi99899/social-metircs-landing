import { createMetadata, productSections } from "@/lib/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { FeatureCard } from "@/components/marketing/marketing-cards";
import { Button } from "@/components/ui/button";
import { UiShowcase } from "@/components/marketing/ui-showcase";

export const metadata = createMetadata({
  title: "Product | SocialMetrics",
  description:
    "Explore the SocialMetrics platform for social analytics, revenue attribution, scheduling, inbox, campaigns, approvals, alerts, automation, and AI operations.",
  path: "/product"
});

export default function ProductPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Product
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            A complete social operations and revenue intelligence platform.
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">
            SocialMetrics is not just an analytics dashboard. It is the operating layer for
            teams running campaigns, approvals, reporting, inbox workflows, alerts, and
            revenue accountability across social.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <UiShowcase
            eyebrow="Command center"
            title="Run launches, content, and reporting from one place"
            accent="sky"
            items={[
              "Campaign scorecards with revenue influence and launch readiness",
              "Executive summaries generated automatically every reporting cycle",
              "Approval routing and inbox ownership tied to actual team workflows"
            ]}
          />
          <UiShowcase
            eyebrow="Why it wins"
            title="Better than stitching together partial tools"
            accent="emerald"
            items={[
              "No more context switching between scheduler, inbox, BI exports, and status docs",
              "One data model for channel performance, campaign delivery, and commercial outcome",
              "Fewer reporting delays and stronger trust with leadership"
            ]}
          />
          <UiShowcase
            eyebrow="Immediate value"
            title="Designed for fast onboarding and visible impact"
            accent="violet"
            items={[
              "Useful dashboards in days, not quarters",
              "AI guidance without forcing teams into black-box automation",
              "Flexible enough for agencies, publishers, brands, and enterprise programs"
            ]}
          />
        </div>
      </div>

      <SectionShell
        eyebrow="Platform Modules"
        title="Each workflow is strong on its own. Together they create leverage."
        description="Every module is designed to make the team faster, clearer, and more commercially aligned."
        className="pb-0"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {productSections.map((section) => (
            <div key={section.title} className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6">
              <section.icon className="h-6 w-6 text-emerald-300" />
              <h3 className="mt-5 text-2xl font-semibold text-white">{section.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{section.copy}</p>
              <div className="mt-6 grid gap-3">
                {section.callouts.map((callout) => (
                  <div
                    key={callout}
                    className="rounded-2xl border border-white/8 bg-black/20 px-4 py-3 text-sm text-[var(--text-secondary)]"
                  >
                    {callout}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionShell>

      <section className="mx-auto mt-18 max-w-7xl rounded-[2rem] border border-white/10 bg-white/4 p-8 sm:p-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-4xl font-semibold text-white">
              Replace fragmented tools with one clearer system.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-secondary)]">
              If your team is tired of manual reporting, workflow sprawl, and weak revenue
              visibility, SocialMetrics gives you a cleaner operating model without sacrificing power.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact">Book Demo</Button>
            <Button href="/pricing" variant="secondary">
              See Pricing
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

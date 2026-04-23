import { createMetadata, compareTable } from "@/lib/site";
import { ComparisonTable } from "@/components/marketing/marketing-cards";
import { SectionShell } from "@/components/marketing/section-shell";
import { Button } from "@/components/ui/button";

const competitorCards = [
  {
    name: "Hootsuite alternative",
    summary:
      "Better for teams that need revenue attribution and one operating layer beyond publishing and monitoring."
  },
  {
    name: "Sprout Social alternative",
    summary:
      "Stronger for teams that want reporting depth plus workflows, approvals, and clearer social ROI."
  },
  {
    name: "Buffer alternative",
    summary:
      "Built for teams that have outgrown lightweight scheduling and need operational rigor."
  },
  {
    name: "Later alternative",
    summary:
      "Better when content planning must connect to campaigns, reporting, inbox, and attribution."
  },
  {
    name: "Brandwatch alternative",
    summary:
      "A better fit for marketing teams that need insight and execution in the same product."
  }
];

export const metadata = createMetadata({
  title: "Compare SocialMetrics | Alternatives to Hootsuite, Sprout Social, Buffer, Later, and Brandwatch",
  description:
    "Compare SocialMetrics with Hootsuite, Sprout Social, Buffer, Later, and Brandwatch. See why teams choose social analytics with revenue tracking, approvals, AI workflows, and one unified platform.",
  path: "/compare"
});

export default function ComparePage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Compare / Alternatives
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            A premium alternative to legacy social media management tools.
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">
            SocialMetrics combines analytics, scheduling, inbox, campaigns, approvals,
            automation, and AI-native workflows with a signature differentiator: revenue
            attribution tied directly to social performance.
          </p>
        </div>
      </div>

      <SectionShell
        eyebrow="Feature Coverage"
        title="Why teams outgrow legacy dashboards"
        description="The problem is rarely one missing feature. It is the lack of a unified operating model that links social work to business outcomes."
      >
        <ComparisonTable rows={compareTable} />
      </SectionShell>

      <SectionShell
        eyebrow="Why It Converts"
        title="Revenue attribution changes how social is funded, defended, and improved."
        description="When you can connect campaigns and content to pipeline or purchases, social moves from a reporting function to a decision-making function."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            "Show leadership how social contributes to revenue, not just reach.",
            "Replace 4 disconnected tools with 1 clearer platform and reduce operational overhead.",
            "Make budget shifts based on commercial performance, not whichever chart got attention."
          ].map((point) => (
            <div key={point} className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6 text-lg leading-8 text-white">
              {point}
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="SEO Landing Blocks"
        title="Comparison pages buyers actually want to skim."
      >
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {competitorCards.map((card) => (
            <div key={card.name} className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6">
              <h3 className="text-2xl font-semibold text-white">{card.name}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{card.summary}</p>
              <Button href="/contact" variant="secondary" className="mt-6">
                Book a comparison demo
              </Button>
            </div>
          ))}
        </div>
      </SectionShell>
    </div>
  );
}

import { createMetadata, solutionGroups } from "@/lib/site";
import { SectionShell } from "@/components/marketing/section-shell";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Solutions | SocialMetrics",
  description:
    "See how SocialMetrics supports agencies, publishers, e-commerce brands, creator economy studios, and enterprise social teams.",
  path: "/solutions"
});

export default function SolutionsPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Solutions
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Built for the teams carrying the real weight of social operations.
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">
            SocialMetrics adapts to different team structures and business models without
            turning into a maze of dashboards. The goal stays consistent: clearer revenue
            visibility and less operational drag.
          </p>
        </div>
      </div>

      <SectionShell
        eyebrow="Use Cases"
        title="Tailored workflows for different kinds of social complexity."
      >
        <div className="space-y-6">
          {solutionGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/4 p-8 lg:grid-cols-[0.85fr_1.15fr]"
            >
              <div>
                <group.icon className="h-8 w-8 text-emerald-300" />
                <h2 className="mt-5 text-3xl font-semibold text-white">{group.title}</h2>
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
                  Core pain
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{group.pain}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-300">
                  How SocialMetrics solves it
                </p>
                <p className="mt-3 text-base leading-8 text-white">{group.outcome}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {group.combos.map((combo) => (
                    <span
                      key={combo}
                      className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-[var(--text-secondary)]"
                    >
                      {combo}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex gap-4">
                  <Button href="/contact">Book Demo</Button>
                  <Button href="/product" variant="secondary">
                    Explore Product
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionShell>
    </div>
  );
}

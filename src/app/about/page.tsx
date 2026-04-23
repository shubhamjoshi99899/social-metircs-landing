import { createMetadata, aboutPoints, companyPrinciples } from "@/lib/site";
import { SectionShell } from "@/components/marketing/section-shell";

export const metadata = createMetadata({
  title: "About | SocialMetrics",
  description:
    "Learn about the SocialMetrics mission, product vision, principles, and why the company is building the next-generation operating system for social teams.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
            About
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Building the operating system for modern social teams.
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">
            SocialMetrics exists because social teams outgrew vanity metrics, fragmented tools,
            and dashboard clutter. We believe social deserves a platform designed around
            clarity, execution, and measurable business value.
          </p>
        </div>
      </div>

      <SectionShell
        eyebrow="Mission"
        title="Social should be easy to understand, easy to operate, and easy to defend."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6">
            <h3 className="text-2xl font-semibold text-white">Product vision</h3>
            <p className="mt-4 text-base leading-8 text-[var(--text-secondary)]">
              We are building a next-generation social operations platform that replaces
              disconnected dashboards with one intelligent layer for revenue visibility,
              workflow execution, and cross-functional alignment.
            </p>
            <div className="mt-6 space-y-3">
              {aboutPoints.map((point) => (
                <div key={point} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-[var(--text-secondary)]">
                  {point}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6">
            <h3 className="text-2xl font-semibold text-white">Principles</h3>
            <div className="mt-6 space-y-4">
              {companyPrinciples.map((principle) => (
                <div key={principle} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-5 text-lg text-white">
                  {principle}
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Company"
        title="Built for trust from day one."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            "Leadership reporting that stands up in executive conversations",
            "Operational workflows designed for growing and distributed teams",
            "A product philosophy focused on clarity, speed, and commercial relevance"
          ].map((item) => (
            <div key={item} className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6 text-lg leading-8 text-white">
              {item}
            </div>
          ))}
        </div>
      </SectionShell>
    </div>
  );
}

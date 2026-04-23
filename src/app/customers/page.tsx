import { createMetadata, caseStudies, testimonials } from "@/lib/site";
import { CaseStudyCard, TestimonialCard } from "@/components/marketing/marketing-cards";
import { SectionShell } from "@/components/marketing/section-shell";

export const metadata = createMetadata({
  title: "Customers | SocialMetrics",
  description:
    "Read customer stories and case studies showing how SocialMetrics reduces reporting overhead, improves revenue visibility, and modernizes social operations.",
  path: "/customers"
});

export default function CustomersPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Customers / Case Studies
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Operational transformation, not just positive quotes.
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">
            Teams choose SocialMetrics when they need faster execution, fewer tools, and a
            more credible way to explain what social contributes to revenue.
          </p>
        </div>
      </div>

      <SectionShell
        eyebrow="Case Studies"
        title="What changed after consolidation"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {caseStudies.map((caseStudy) => (
            <CaseStudyCard key={caseStudy.company} {...caseStudy} />
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Before / After"
        title="The workflow difference is visible."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[1.75rem] border border-rose-300/16 bg-rose-300/6 p-6">
            <h3 className="text-2xl font-semibold text-white">Before SocialMetrics</h3>
            <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--text-secondary)]">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                Reporting spread across exports, screenshots, and multiple dashboards
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                Slow approvals and unclear ownership during launches
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                Leadership sees engagement but not business impact
              </div>
            </div>
          </div>
          <div className="rounded-[1.75rem] border border-emerald-300/20 bg-emerald-300/7 p-6">
            <h3 className="text-2xl font-semibold text-white">After SocialMetrics</h3>
            <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--text-secondary)]">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                One reporting layer for channels, campaigns, inbox, and revenue influence
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                Cleaner approvals, clearer ownership, and fewer status meetings
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                Executive-ready visibility into what social is actually worth
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Testimonials"
        title="Proof from teams under real pressure"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.author} {...testimonial} />
          ))}
        </div>
      </SectionShell>
    </div>
  );
}

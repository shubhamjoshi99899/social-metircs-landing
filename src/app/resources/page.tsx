import { createMetadata } from "@/lib/site";
import { ResourceFilter } from "@/components/marketing/resource-filter";
import { SectionShell } from "@/components/marketing/section-shell";

export const metadata = createMetadata({
  title: "Resources | SocialMetrics",
  description:
    "Explore SocialMetrics resources including social revenue benchmarks, comparison guides, product updates, strategy content, and AI workflow articles.",
  path: "/resources"
});

export default function ResourcesPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Resources / Blog
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            A content hub for teams modernizing how social is measured and operated.
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">
            Build search visibility and buyer trust with benchmark reports, comparison content,
            social strategy guides, product updates, and AI operations playbooks.
          </p>
        </div>
      </div>

      <SectionShell
        eyebrow="Featured Resources"
        title="Thought leadership with commercial relevance"
      >
        <ResourceFilter />
      </SectionShell>
    </div>
  );
}

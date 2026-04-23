import { createMetadata, contactReasons } from "@/lib/site";
import { DemoForm } from "@/components/marketing/demo-form";

export const metadata = createMetadata({
  title: "Contact | Book a Demo | SocialMetrics",
  description:
    "Book a SocialMetrics demo, contact sales, or discuss enterprise requirements for social analytics, scheduling, approvals, inbox, automation, and revenue attribution.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Contact / Book Demo
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            See how SocialMetrics fits your team.
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">
            Request a live walkthrough, discuss enterprise needs, or review how SocialMetrics
            can replace your current reporting and operations stack with less friction.
          </p>
          <div className="mt-8 space-y-3">
            {contactReasons.map((reason) => (
              <div key={reason} className="rounded-2xl border border-white/10 bg-white/4 px-4 py-4 text-sm text-[var(--text-secondary)]">
                {reason}
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-[linear-gradient(135deg,rgba(74,222,128,0.14),rgba(56,189,248,0.08))] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-100">
              Sales and enterprise inquiries
            </p>
            <p className="mt-4 text-base leading-8 text-white">
              Typical buyers include heads of marketing, social leads, agency operators, and
              revenue teams that need better attribution from social channels.
            </p>
            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
              <p className="text-sm text-[var(--text-secondary)]">Demo calendar preview</p>
              <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs text-[var(--text-tertiary)]">
                {["M", "T", "W", "T", "F", "S", "S"].map((day) => (
                  <div key={day}>{day}</div>
                ))}
                {Array.from({ length: 14 }).map((_, index) => (
                  <div
                    key={index}
                    className={`rounded-lg px-2 py-3 ${
                      index === 3 || index === 9
                        ? "bg-emerald-300 text-slate-950"
                        : "bg-white/6"
                    }`}
                  >
                    {index + 12}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <DemoForm />
      </div>
    </div>
  );
}

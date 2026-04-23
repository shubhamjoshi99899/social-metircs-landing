import Link from "next/link";
import { footerGroups } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-[var(--surface-0)]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div className="max-w-sm">
            <h3 className="text-2xl font-semibold text-white">SocialMetrics</h3>
            <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
              The AI-native social operations platform for analytics, scheduling, inbox,
              campaigns, approvals, alerts, automation, and revenue attribution.
            </p>
          </div>
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white">{group.title}</h4>
              <div className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block text-sm text-[var(--text-secondary)] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/8 pt-6 text-sm text-[var(--text-tertiary)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SocialMetrics. Built for serious social teams.</p>
          <p>Fast onboarding. High-trust workflows. Revenue clarity.</p>
        </div>
      </div>
    </footer>
  );
}

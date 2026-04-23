import { ArrowRight, CircleDollarSign, Layers3, Sparkles, Zap } from "lucide-react";
import {
  capabilities,
  comparisons,
  coreValues,
  faqItems,
  heroStats,
  homeMeta,
  logos,
  platformCoverage,
  testimonials,
  legacyPain
} from "@/lib/site";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "@/components/marketing/hero-visual";
import { SectionShell } from "@/components/marketing/section-shell";
import {
  ComparisonTable,
  FeatureCard,
  MetricStrip,
  PricingCard,
  TestimonialCard
} from "@/components/marketing/marketing-cards";
import { pricingPlans, compareTable, solutionGroups } from "@/lib/site";
import { UiShowcase } from "@/components/marketing/ui-showcase";

export const metadata = homeMeta;

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden px-6 pb-18 pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/18 bg-emerald-300/10 px-4 py-2 text-sm font-medium text-emerald-200">
              <Sparkles className="h-4 w-4" />
              AI-native social operations for revenue-focused teams
            </div>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Understand what social performance is actually worth.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
              SocialMetrics unifies analytics, revenue attribution, scheduling, inbox,
              campaigns, approvals, alerts, automation, and AI workflows in one premium
              platform for modern marketing teams.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/contact" size="lg" className="gap-2">
                Book a Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/pricing" variant="secondary" size="lg">
                Start Free
              </Button>
            </div>
            <div className="mt-10 max-w-3xl">
              <MetricStrip items={heroStats} />
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="section-divider px-6 py-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-tertiary)]">
            Trusted by teams modernizing their social operating model
          </p>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((logo) => (
              <div
                key={logo}
                className="rounded-2xl border border-white/8 bg-white/4 px-4 py-4 text-center text-sm font-medium text-[var(--text-secondary)]"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionShell
        eyebrow="Core Value"
        title="One operating platform for social performance, execution, and revenue clarity."
        description="Most teams are still stitching together point solutions. SocialMetrics gives leadership, managers, and specialists one clear system to run social with more confidence."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {coreValues.map((value) => (
            <FeatureCard key={value.title} {...value} />
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Why Teams Switch"
        title="Legacy social stacks create noise, slowdowns, and weak business visibility."
        description="When analytics, scheduling, approvals, reporting, and inbox workflows live in separate tools, the team spends more time reconciling than improving performance."
      >
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6">
            <div className="space-y-4">
              {legacyPain.map((point) => (
                <div key={point} className="rounded-2xl border border-white/8 bg-black/20 p-4 text-sm leading-7 text-[var(--text-secondary)]">
                  {point}
                </div>
              ))}
            </div>
          </div>
          <UiShowcase
            eyebrow="Revenue attribution explainer"
            title="Instead of asking which post got attention, ask which content generated outcomes."
            accent="sky"
            items={[
              "Map posts, campaigns, creators, and channels to purchases, leads, and influenced pipeline.",
              "Find the formats that create commercial lift instead of just temporary engagement spikes.",
              "Give leadership one reporting layer for social’s contribution to growth."
            ]}
          />
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Platform Capabilities"
        title="Everything required to operate social at a serious level."
        description="Each capability is designed to stand on its own and work better together. The result is less tool sprawl and faster decision-making."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {capabilities.map((capability) => (
            <FeatureCard key={capability.title} {...capability} />
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Industry Fit"
        title="Built for teams managing real complexity."
        description="Different teams need different combinations of speed, governance, reporting depth, and campaign coordination. SocialMetrics adapts without becoming bloated."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {solutionGroups.map((group) => (
            <div key={group.title} className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6">
              <group.icon className="h-6 w-6 text-emerald-300" />
              <h3 className="mt-5 text-2xl font-semibold text-white">{group.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{group.outcome}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.combos.map((combo) => (
                  <span
                    key={combo}
                    className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs text-[var(--text-tertiary)]"
                  >
                    {combo}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Platform Coverage"
        title="One layer across the channels your team already runs."
        description="Normalize reporting, coordination, and execution across every major social surface without forcing teams into channel-by-channel workarounds."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platformCoverage.map((platform) => (
            <div
              key={platform}
              className="rounded-2xl border border-white/10 bg-white/4 px-5 py-5 text-center text-lg font-medium text-white"
            >
              {platform}
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Compare"
        title="Why teams outgrow legacy dashboards and point tools."
        description="SocialMetrics is built to replace fragmented workflows with one clearer system of record for execution and commercial insight."
      >
        <div className="space-y-8">
          <ComparisonTable rows={compareTable} />
          <div className="grid gap-6 lg:grid-cols-3">
            {comparisons.map((item) => (
              <div key={item.competitor} className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  {item.competitor} alternative
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{item.summary}</p>
                <Button href="/compare" variant="secondary" className="mt-6">
                  {item.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Pricing Preview"
        title="Enterprise-grade capability without enterprise-only pricing."
        description="Get the reporting depth, controls, and operating leverage your team needs without stacking multiple subscriptions."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} {...plan} yearlyMode={true} />
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Proof"
        title="Teams switch when they need cleaner decisions and better leverage."
        description="The value is not just in nicer dashboards. It is in clearer priorities, faster coordination, and stronger commercial reporting."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.author} {...testimonial} />
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="FAQ"
        title="Questions buyers ask before replacing their social stack."
      >
        <div className="grid gap-4">
          {faqItems.map((item) => (
            <div key={item.question} className="rounded-[1.5rem] border border-white/10 bg-white/4 p-6">
              <h3 className="text-lg font-semibold text-white">{item.question}</h3>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-[var(--text-secondary)]">{item.answer}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(74,222,128,0.16),rgba(56,189,248,0.08),rgba(139,92,246,0.1))] p-8 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-100">
                Final CTA
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Replace reporting sprawl with a clearer social operating system.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-emerald-50/82">
                See how SocialMetrics helps your team measure revenue impact, move faster, and operate with less friction from day one.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button href="/contact" size="lg">
                Book a Demo
              </Button>
              <Button href="/pricing" size="lg" variant="secondary">
                Start Free
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
